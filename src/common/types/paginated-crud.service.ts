import { SelectQueryBuilder, WhereExpressionBuilder } from 'typeorm';
import { PaginateDTO, SearchFilter, AllowedOperation } from '../dto/paginate.dto';

/**
 * Servicio base con el motor de paginación/filtrado que respeta el contrato
 * `PaginateDTO -> { count, items }` usado por todo el frontend aiQuip.
 *
 * Soporta:
 *  - filtros anidados por relaciones (`classifier.brand.name`) con JOINs automáticos
 *  - operaciones CONTAINS / NOT_CONTAINS / STARTS_WITH / ENDS_WITH /
 *    EQUALS_IGNORE_CASE / = / <> / > / >= / < / <= / in / NOT_IN / IS
 *  - searchFields (AND) y orSearchFields (OR)
 *  - orden por rutas anidadas, selección con alias y DISTINCT
 */
export abstract class PaginatedCrudService<T extends { id?: any }> {
  protected readonly alias: string;

  constructor(protected readonly repo: any, alias?: string) {
    this.alias = alias ?? repo.metadata.name.charAt(0).toLowerCase() + repo.metadata.name.slice(1);
  }

  protected rootAlias(): string {
    return this.alias;
  }

  /**
   * Resuelve una ruta `a.b.c` a una columna SQL `[alias_final].[c]`,
   * creando los LEFT JOIN necesarios para cada relación intermedia.
   */
  private resolvePath(qb: SelectQueryBuilder<T>, path: string): { column: string; lastAlias: string } {
    const parts = path.split('.');
    let currentAlias = this.rootAlias();
    let metadata = this.repo.metadata;
    for (let i = 0; i < parts.length - 1; i++) {
      const relName = parts[i];
      const relation = metadata.relations?.find((r: any) => r.propertyName === relName);
      if (!relation) break; // no es relación: el resto se interpreta como columna
      const joinAlias = `${currentAlias}_${relName}`;
      if (!qb.expressionMap.joinAttributes.some((j: any) => j.alias.name === joinAlias)) {
        qb.leftJoin(`${currentAlias}.${relName}`, joinAlias);
      }
      currentAlias = joinAlias;
      metadata = relation.inverseEntityMetadata;
    }
    return { column: `${currentAlias}.${parts[parts.length - 1]}`, lastAlias: currentAlias };
  }

  /** Aplica un filtro SearchFilter al builder y devuelve el parámetro usado. */
  protected applyFilter(qb: WhereExpressionBuilder & SelectQueryBuilder<T>, f: SearchFilter, paramIdx: number, connector: 'and' | 'or' = 'and'): string {
    const path = (f.field ?? '').replace(/\[(.+)\]/, '$1');
    const { column } = this.resolvePath(qb, path);
    const op = (f.operation as AllowedOperation) ?? AllowedOperation.EQ;
    const values = f.values;
    const pname = `p${paramIdx}`;
    const isList = Array.isArray(values);
    const first = isList ? (values as any[])[0] : values;
    const where = connector === 'and' ? (c, s, p) => qb.andWhere(c, p) : (c, s, p) => qb.orWhere(c, p);

    switch (op) {
      case AllowedOperation.CONTAINS:
        where(`LOWER(CAST(${column} AS VARCHAR)) LIKE LOWER(:${pname})`, null, { [pname]: `%${first}%` });
        break;
      case AllowedOperation.NOT_CONTAINS:
        where(`COALESCE(LOWER(CAST(${column} AS VARCHAR)), '') NOT LIKE LOWER(:${pname})`, null, { [pname]: `%${first}%` });
        break;
      case AllowedOperation.STARTS_WITH:
        where(`LOWER(CAST(${column} AS VARCHAR)) LIKE LOWER(:${pname})`, null, { [pname]: `${first}%` });
        break;
      case AllowedOperation.ENDS_WITH:
        where(`LOWER(CAST(${column} AS VARCHAR)) LIKE LOWER(:${pname})`, null, { [pname]: `%${first}` });
        break;
      case AllowedOperation.EQUALS_IGNORE_CASE:
        where(`LOWER(CAST(${column} AS VARCHAR)) = LOWER(:${pname})`, null, { [pname]: first });
        break;
      case AllowedOperation.EQ:
        where(`${column} = :${pname}`, null, { [pname]: first });
        break;
      case AllowedOperation.NEQ:
        where(`(${column} <> :${pname} OR ${column} IS NULL)`, null, { [pname]: first });
        break;
      case AllowedOperation.GT:
        where(`${column} > :${pname}`, null, { [pname]: first });
        break;
      case AllowedOperation.GTE:
        where(`${column} >= :${pname}`, null, { [pname]: first });
        break;
      case AllowedOperation.LT:
        where(`${column} < :${pname}`, null, { [pname]: first });
        break;
      case AllowedOperation.LTE:
        where(`${column} <= :${pname}`, null, { [pname]: first });
        break;
      case AllowedOperation.IN:
        where(`${column} IN (:...${pname})`, null, { [pname]: values as any[] });
        break;
      case AllowedOperation.NOT_IN:
        where(`(${column} NOT IN (:...${pname}) OR ${column} IS NULL)`, null, { [pname]: values as any[] });
        break;
      case AllowedOperation.IS: {
        const isNull = first === true || first === 'null' || first === 'NULL' || first === null;
        where(`${column} IS ${isNull ? 'NULL' : 'NOT NULL'}`, null, {});
        break;
      }
      default:
        where(`${column} = :${pname}`, null, { [pname]: first });
    }
    return pname;
  }

  /** Construye la consulta base con filtros, orden y paginación. */
  buildQuery(dto?: PaginateDTO, extraFilters?: ((qb: SelectQueryBuilder<T>) => void)[]): SelectQueryBuilder<T> {
    const qb = this.repo.createQueryBuilder(this.rootAlias());
    let paramIdx = 0;

    (extraFilters ?? []).forEach((fn) => fn(qb));

    if (dto?.searchFields?.length) {
      for (const f of dto.searchFields) {
        this.applyFilter(qb, f, paramIdx++, 'and');
      }
    }
    if (dto?.orSearchFields?.length) {
      for (const f of dto.orSearchFields) {
        this.applyFilter(qb, f, paramIdx++, 'or');
      }
    }

    // Orden
    if (dto?.sortField?.selector) {
      const { column } = this.resolvePath(qb, dto.sortField.selector);
      qb.orderBy(column, dto.sortField.desc ? 'DESC' : 'ASC');
    } else {
      qb.orderBy(`${this.rootAlias()}.id`, 'DESC');
    }

    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    return qb;
  }

  /**
   * Carga las relaciones to-one de primer nivel y sus to-one de segundo nivel
   * para que GraphQL pueda serializar los objetos anidados que muestran las
   * pantallas del frontend (ej. classifier.brand.name, municipality.province).
   */
  protected loadRelations(qb: SelectQueryBuilder<T>): void {
    const meta = this.repo.metadata;
    for (const rel of meta.relations ?? []) {
      if (!(rel.isManyToOne || rel.isOneToOne)) continue;
      const parentAlias = this.rootAlias();
      const alias = `${parentAlias}_${rel.propertyName}`;
      if (!qb.expressionMap.joinAttributes.some((j: any) => j.alias.name === alias)) {
        qb.leftJoinAndSelect(`${parentAlias}.${rel.propertyName}`, alias);
      }
      for (const sub of rel.inverseEntityMetadata.relations ?? []) {
        if (!(sub.isManyToOne || sub.isOneToOne)) continue;
        const subAlias = `${alias}_${sub.propertyName}`;
        if (!qb.expressionMap.joinAttributes.some((j: any) => j.alias.name === subAlias)) {
          qb.leftJoinAndSelect(`${alias}.${sub.propertyName}`, subAlias);
        }
      }
    }
    // Relaciones to-many de primer nivel (motores, baterías, ruedas…)
    for (const rel of meta.relations ?? []) {
      if (!(rel.isOneToMany || rel.isManyToMany)) continue;
      const alias = `${this.rootAlias()}_${rel.propertyName}`;
      if (!qb.expressionMap.joinAttributes.some((j: any) => j.alias.name === alias)) {
        qb.leftJoinAndSelect(`${this.rootAlias()}.${rel.propertyName}`, alias);
      }
    }
  }

  /** Consulta principal que devuelve entidades completas: { count, items }. */
  async findAllPagination(dto?: PaginateDTO, extraFilters?: ((qb: SelectQueryBuilder<T>) => void)[]): Promise<{ count: number; items: T[] }> {
    const qb = this.buildQuery(dto, extraFilters);
    this.loadRelations(qb);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  async findOneById(id: any): Promise<T | null> {
    return this.repo.findOne({ where: { id } });
  }

  async create(input: Partial<T>): Promise<T> {
    const entity = this.repo.create(this.normalizeRelations(input as any) as any);
    return this.repo.save(entity);
  }

  async update(input: any): Promise<T> {
    const { id, ...rest } = input;
    await this.repo.update(id, this.normalizeRelations(rest) as any);
    return this.repo.findOne({ where: { id } });
  }

  async remove(ids: any[]): Promise<boolean> {
    if (!ids || (Array.isArray(ids) && ids.length === 0)) return false;
    await this.repo.delete(ids as any);
    return true;
  }

  /**
   * Convierte campos `xxxId` del input en la relación `xxx: { id }` cuando la
   * entidad declara `@ManyToOne` con `@JoinColumn({ name: 'xxxId' })`.
   * Sin esto, los ids de relación se pierden al guardar (bug detectado en QA).
   */
  protected normalizeRelations(input: Record<string, any>): Record<string, any> {
    if (!input || typeof input !== 'object' || Array.isArray(input)) return input;
    const out: Record<string, any> = { ...input };
    const relations: any[] = (this.repo?.metadata?.relations as any[]) ?? [];
    for (const rel of relations) {
      const keyId = `${rel.propertyName}Id`;
      if (out[keyId] !== undefined) {
        const val = out[keyId];
        if (val !== null) {
          out[rel.propertyName] = typeof val === 'object' ? val : { id: val };
        }
        delete out[keyId];
      }
    }
    return out;
  }
}
