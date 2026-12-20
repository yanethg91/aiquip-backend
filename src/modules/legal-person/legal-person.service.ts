import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { LegalPerson, LegalPersonWithEquipmentCount } from './legal-person.entity';

@Injectable()
export class LegalPersonService extends PaginatedCrudService<LegalPerson> {
  constructor(@InjectRepository(LegalPerson) repo: Repository<LegalPerson>) {
    super(repo, 'legalPerson');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  async findOneLegalPersonById(id: string): Promise<LegalPerson | null> {
    return this.repo.findOne({ where: { id }, relations: ['municipality', 'municipality.province'] });
  }

  /** Entidad padre inmediata según el campo parentId (organismo al que reporta). */
  async findLegalPersonOrganismParent(legalPersonId: string): Promise<LegalPerson | null> {
    const lp = await this.repo.findOne({ where: { id: legalPersonId } });
    if (!lp?.parentId) return null;
    return this.repo.findOne({
      where: { id: lp.parentId },
      relations: ['municipality', 'municipality.province'],
    });
  }

  /**
   * Determina si la entidad es el hijo directo de «Nación» recorriendo la
   * cadena de parentId y verificando el nivel superior.
   */
  async findDirectChildNacionFromBranch(id: string): Promise<LegalPerson | null> {
    const lp = await this.repo.findOne({ where: { id }, relations: ['municipality'] });
    if (!lp) return null;
    const parent = lp.parentId ? await this.repo.findOne({ where: { id: lp.parentId } }) : null;
    // Si no tiene padre, o el padre es la raíz «Nación» (sin parentId), es hijo directo.
    if (!parent || (!parent.parentId && parent.name.toLowerCase().includes('nacion'))) {
      return lp;
    }
    return null;
  }

  async checkDirectChildNacionById(id: string): Promise<boolean> {
    const child = await this.findDirectChildNacionFromBranch(id);
    return !!child;
  }

  /** Hijos inmediatos por parentId. */
  async findLegalPersonInmediateChilds(legalPersonId: string): Promise<LegalPerson[]> {
    return this.repo.find({ where: { parentId: legalPersonId } });
  }

  /** Descendientes en toda la jerarquía (incluida la propia entidad). */
  async collectSelfAndDescendants(ids: string[]): Promise<string[]> {
    const result = new Set<string>(ids);
    let frontier = [...ids];
    while (frontier.length) {
      const children = await this.repo.find({ where: { parentId: In(frontier) } });
      const newIds = children.map((c) => c.id).filter((id) => !result.has(id));
      newIds.forEach((id) => result.add(id));
      frontier = newIds;
    }
    return [...result];
  }

  async findAllExceptNation(dto?: PaginateDTO): Promise<{ count: number; items: LegalPerson[] }> {
    return this.findAllPagination(dto, [
      (qb) => {
        // Excluir la entidad raíz «Nación» (sin parentId y con nombre Nación)
        qb.andWhere(
          `(legalPerson.parentId IS NOT NULL OR LOWER(legalPerson.name) NOT LIKE '%nacion%')`,
        );
      },
    ]);
  }

  async getManyLegalPeopleNames(ids: string[]): Promise<string[]> {
    if (!ids?.length) return [];
    const rows = await this.repo.find({ where: { id: In(ids) } });
    return rows.map((r) => r.name);
  }

  /** Total de equipos por entidad, con opción de incluir descendientes. */
  async legalPersonsWithEquipmentCount(
    ids: string[],
    includeChilds: boolean,
    equipmentRepo: Repository<any>,
  ): Promise<LegalPersonWithEquipmentCount[]> {
    const out: LegalPersonWithEquipmentCount[] = [];
    const targetIds = includeChilds ? await this.collectSelfAndDescendants(ids) : ids;
    for (const id of ids) {
      const lp = await this.repo.findOne({ where: { id } });
      if (!lp) continue;
      let scopeIds = [id];
      if (includeChilds) {
        scopeIds = await this.collectSelfAndDescendants([id]);
      }
      const count = await equipmentRepo
        .createQueryBuilder('equipment')
        .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
        .getCount();
      let parentName: string | null = null;
      if (lp.parentId) {
        const parent = await this.repo.findOne({ where: { id: lp.parentId } });
        parentName = parent?.name ?? null;
      }
      out.push({ id: lp.id, name: lp.name, equipmentCount: count, parentName });
    }
    return out;
  }
}
