import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { ReportFavorite } from './report-favorite/report-favorite.entity';
import { EquipmentService } from '../equipment/equipment.service';
import { DepreciationService } from '../depreciation/depreciation.service';
import { LegalPersonService } from '../legal-person/legal-person.service';

/**
 * Servicio de reportes (RF-INF-01/02/08): consultas de inventario por
 * entidad, depreciación, equipos con datos faltantes y duplicados.
 */
@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(ReportFavorite) private readonly favoriteRepo: Repository<ReportFavorite>,
    @Inject(EquipmentService) private readonly equipmentService: EquipmentService,
    @Inject(DepreciationService) private readonly depreciationService: DepreciationService,
    @Inject(LegalPersonService) private readonly legalPersonService: LegalPersonService,
  ) {}

  // ---------- Favoritos de reportes filtrados (RF-INF-08) ----------
  async favoritesPaginated(dto?: PaginateDTO) {
    const qb = this.favoriteRepo.createQueryBuilder('reportFavorite');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  createFavorite(input: any) {
    return this.favoriteRepo.save(this.favoriteRepo.create(input));
  }

  async updateFavorite(input: any) {
    const { id, ...rest } = input;
    await this.favoriteRepo.update(id, rest);
    return this.favoriteRepo.findOne({ where: { id } });
  }

  async removeFavorite(id: string) {
    await this.favoriteRepo.delete(id);
    return true;
  }

  // ---------- RF-INF-13: consolidación jerárquica UEB→empresa→OSDE→organismo ----------
  /**
   * Consolidación jerárquica de inventario: para cada nodo del alcance
   * (legalPersonIds + descendientes) consolida el número de equipos y el
   * valor de adquisición con roll-up por el árbol UEB→empresa→OSDE→organismo.
   * El total global se cuenta una sola vez sobre el alcance completo.
   */
  async consolidadoJerarquico(legalPersonIds: string[], includeChildrens = true) {
    const scopeIds = includeChildrens
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    const personas: any[] = (await this.legalPersonService['repo'].find()) as any[];
    const nombreDe = new Map<string, string>(personas.map((p: any) => [String(p.id), String(p.name ?? '')] as [string, string]));
    const equipos = await this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
      .getMany();
    const nodos: {
      legalPersonId: string;
      nombre: string | null;
      equipos: number;
      valorAdquisicion: number;
      esAlcanceDirecto: boolean;
    }[] = [];
    for (const id of scopeIds) {
      const sub = await this.legalPersonService.collectSelfAndDescendants([id]);
      const enSub = equipos.filter((e) => sub.includes((e as any).legalPersonId));
      const adq = enSub.reduce((s, e) => s + (Number((e as any).adqValue) || 0), 0);
      nodos.push({
        legalPersonId: id,
        nombre: nombreDe.get(id) ?? null,
        equipos: enSub.length,
        valorAdquisicion: Math.round(adq * 100) / 100,
        esAlcanceDirecto: legalPersonIds.includes(id),
      });
    }
    const totalAdq = equipos.reduce((s, e) => s + (Number((e as any).adqValue) || 0), 0);
    return {
      nodos: nodos.sort((a, b) => b.equipos - a.equipos),
      totalNodos: nodos.length,
      totalEquipos: equipos.length,
      totalValorAdquisicion: Math.round(totalAdq * 100) / 100,
    };
  }

  // ---------- Equipos por entidades (con descendientes) ----------
  async findAllEquipmentsByLegalPerson(dto: PaginateDTO, legalPersonIds: string[], includeChilds: boolean) {
    const scopeIds = includeChilds
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    return this.equipmentService.findPaginated(dto, null, (qb: any) => {
      qb.andWhere('equipment.legalPersonId IN (:...ids)', { ids: scopeIds });
    });
  }

  async getDepreciationByLegalPersonIds(dto: PaginateDTO, legalPersonIds: string[], includeChildrens: boolean) {
    const scopeIds = includeChildrens
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    const items = await this.depreciationService['repo']
      .createQueryBuilder('depreciation')
      .innerJoinAndMapOne('depreciation.equipment', 'Equipment', 'equipment', 'equipment.depreciationId = depreciation.id')
      .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
      .getMany();
    return { count: items.length, items };
  }

  /** Equipos con motor sin número de serie (RF-INF-01). */
  async getEquipmentsEmptyEngineSerialNumber(legalPersonIds: string[], includeChildrens: boolean) {
    const scopeIds = includeChildrens
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    const items = await this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.equipmentEngine', 'engine')
      .leftJoinAndSelect('equipment.province', 'province')
      .leftJoinAndSelect('province.country', 'country')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
      .getMany();
    return items.filter((eq: any) => !eq.equipmentEngine?.some((eng: any) => eng.serialNumber && eng.serialNumber.trim() !== ''));
  }

  /** Equipos con número de inventario (chapilla) repetido por entidad. */
  async getEquipmentsWithRepeatedInventoryNumber(legalPersonIds: string[]) {
    const rows = await this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .where('equipment.legalPersonId IN (:...ids)', { ids: legalPersonIds })
      .getMany();
    const seen = new Map<string, any[]>();
    for (const eq of rows) {
      const key = `${eq.legalPerson?.id ?? ''}|${eq.noInventary ?? ''}`;
      if (!eq.noInventary) continue;
      if (!seen.has(key)) seen.set(key, []);
      seen.get(key).push(eq);
    }
    return [...seen.values()].filter((arr) => arr.length > 1).flat();
  }

  /** Equipos sin matrícula (RF-INF-01). */
  async getEquipmentsWithoutTuition(legalPersonIds: string[], includeChildrens: boolean) {
    const scopeIds = includeChildrens
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    const items = await this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
      .getMany();
    return items.filter((eq: any) => !eq.tuition || eq.tuition.trim() === '');
  }

  /** Equipos sin número de serie. */
  async getEquipmentsWithoutSerialNumber(legalPersonIds: string[], includeChildrens: boolean) {
    const scopeIds = includeChildrens
      ? await this.legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    const items = await this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .where('equipment.legalPersonId IN (:...ids)', { ids: scopeIds })
      .getMany();
    return items.filter((eq: any) => !eq.sNumber || eq.sNumber.trim() === '');
  }

  /** Equipos con motor sin serie (variante del reporte de motores). */
  async getEquipmentsWithEngineWithoutSerialNumber(legalPersonIds: string[], includeChildrens: boolean) {
    return this.getEquipmentsEmptyEngineSerialNumber(legalPersonIds, includeChildrens);
  }

  /** Motores sin número de serie (reporte de motores). */
  async getMotorsWithoutSerialNumber(legalPersonIds: string[], includeChildrens: boolean) {
    const equipment = await this.getEquipmentsEmptyEngineSerialNumber(legalPersonIds, includeChildrens);
    return equipment.flatMap((eq: any) => eq.equipmentEngine ?? []);
  }

  /** Equipos por tipo de equipo (RF-INF-01, tablas 406/411/415). */
  async getEquipmentsByEquipmentType(legalPersonIds: string[]) {
    return this.equipmentService['repo']
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('equipment.currentSituation', 'currentSituation')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .where('equipment.legalPersonId IN (:...ids)', { ids: legalPersonIds })
      .getMany();
  }

  /** Equipos por entidad y marca (reporte combinado). */
  async getEquipmentsReport415(legalPersonIds: string[]) {
    return this.getEquipmentsByEquipmentType(legalPersonIds);
  }
}
