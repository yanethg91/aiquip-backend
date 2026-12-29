import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { Equipment } from './equipment.entity';
import { EquipmentEngine } from './equipment-engine.entity';
import { EquipmentBattery } from './equipment-battery.entity';
import { EquipmentWheel } from './equipment-wheel.entity';
import { DepreciationService } from '../depreciation/depreciation.service';
import { AuditLog } from '../infra/audit-log/audit-log.entity';

@Injectable()
export class EquipmentService extends PaginatedCrudService<Equipment> {
  constructor(
    @InjectRepository(Equipment) repo: Repository<Equipment>,
    @InjectRepository(EquipmentEngine) private readonly engineRepo: Repository<EquipmentEngine>,
    @InjectRepository(EquipmentBattery) private readonly batteryRepo: Repository<EquipmentBattery>,
    @InjectRepository(EquipmentWheel) private readonly wheelRepo: Repository<EquipmentWheel>,
    @InjectRepository(AuditLog) private readonly auditRepo: Repository<AuditLog>,
    @Inject(forwardRef(() => DepreciationService)) private readonly depreciationService: DepreciationService,
  ) {
    super(repo, 'equipment');
  }

  async findPaginated(dto?: PaginateDTO, legalPersonId?: string | null, extraFilter?: ((qb: any) => void) | null) {
    const extras: ((qb: any) => void)[] = [];
    if (legalPersonId) {
      extras.push((qb) => qb.andWhere('equipment.legalPersonId = :legalPersonId', { legalPersonId }));
    }
    if (extraFilter) {
      extras.push(extraFilter as any);
    }
    return this.findAllPagination(dto, extras);
  }

  async findOneById(id: string): Promise<Equipment | null> {
    return this.repo.findOne({
      where: { id },
      relations: [
        'classifier',
        'classifier.country',
        'classifier.brand',
        'classifier.model',
        'classifier.equipmentType',
        'classifier.machineryType',
        'uomPF',
        'uomW',
        'uomWG',
        'currentSituation',
        'technicalState',
        'province',
        'legalPerson',
        'equipmentEngine',
        'equipmentEngine.engineType',
        'equipmentEngine.uom',
        'equipmentBattery',
        'equipmentWheel',
        'depreciation',
      ],
    });
  }

  async createEquipment(
    input: any,
    wheels: any[],
    batteries: any[],
    engines: any[],
  ): Promise<Equipment> {
    const equipment = this.repo.create({
      ...this.toColumns(input),
      isDecommissioned: input.isDecommissioned ?? false,
      sDecommissioned: input.isDecommissioned ?? false,
      downgradeDate: input.downgradeDate ?? null,
      downgradeType: input.downgradeType ?? null,
      documentIds: input.documentIds ?? null,
    });
    const saved = await this.repo.save(equipment);

    if (wheels?.length) {
      await this.wheelRepo.save(wheels.map((w) => this.wheelRepo.create({ ...w, equipment: saved })) as any);
    }
    if (batteries?.length) {
      await this.batteryRepo.save(batteries.map((b) => this.batteryRepo.create({ ...b, equipment: saved })) as any);
    }
    if (engines?.length) {
      for (const e of engines) {
        const eng: any = { serialNumber: e.serialNumber, brandModel: e.brandModel, power: e.power, equipment: saved };
        if (e.engineType) eng.engineType = { id: e.engineType };
        if (e.uom) eng.uom = { id: e.uom };
        await this.engineRepo.save(this.engineRepo.create(eng));
      }
    }
    // Calcular depreciación inicial con la tasa oficial (RF-INV-09) y vincularla
    const dep = await this.depreciationService.recalculate(saved, this.yearsFromStartUp(saved));
    if (dep?.id) {
      await this.repo.update(saved.id, { depreciation: { id: dep.id } } as any);
    }
    return this.findOneById(saved.id);
  }

  async updateEquipment(
    id: string,
    input: any,
    wheels: any[],
    batteries: any[],
    engines: any[],
  ): Promise<Equipment> {
    const existing = await this.findOneById(id);
    if (!existing) throw new NotFoundException(`Equipment ${id} not found`);
    await this.repo.update(id, {
      ...this.toColumns(input),
      isDecommissioned: input.isDecommissioned ?? existing.isDecommissioned,
      sDecommissioned: input.isDecommissioned ?? existing.sDecommissioned,
      downgradeDate: input.downgradeDate ?? existing.downgradeDate,
      downgradeType: input.downgradeType ?? existing.downgradeType,
      documentIds: input.documentIds ?? existing.documentIds,
    });

    if (wheels) {
      await this.wheelRepo.delete({ equipment: { id } });
      if (wheels.length) {
        await this.wheelRepo.save(wheels.map((w) => this.wheelRepo.create({ ...w, equipment: { id } })) as any);
      }
    }
    if (batteries) {
      await this.batteryRepo.delete({ equipment: { id } });
      if (batteries.length) {
        await this.batteryRepo.save(batteries.map((b) => this.batteryRepo.create({ ...b, equipment: { id } })) as any);
      }
    }
    if (engines) {
      await this.engineRepo.delete({ equipment: { id } });
      if (engines.length) {
        for (const e of engines) {
          const eng: any = { serialNumber: e.serialNumber, brandModel: e.brandModel, power: e.power, equipment: { id } };
          if (e.engineType) eng.engineTypeId = e.engineType;
          if (e.uom) eng.uomId = e.uom;
          await this.engineRepo.save(this.engineRepo.create(eng));
        }
      }
    }
    const updated = await this.findOneById(id);
    const dep2 = await this.depreciationService.recalculate(updated, this.yearsFromStartUp(updated));
    if (dep2?.id) {
      await this.repo.update(id, { depreciation: { id: dep2.id } } as any);
    }
    return this.findOneById(id);
  }

  /** RF-INV-20: eliminar solo con baja aprobada, dejando traza permanente. */
  async removeEquipment(ids: string[]): Promise<boolean> {
    if (!ids?.length) return false;
    const equipment = await this.repo.find({ where: { id: In(ids) } });
    for (const eq of equipment) {
      if (!eq.isDecommissioned) {
        throw new NotFoundException(
          `El equipo ${eq.noInventary ?? eq.id} no puede eliminarse sin baja aprobada (RF-INV-20)`,
        );
      }
    }
    await this.engineRepo.delete({ equipment: { id: In(ids) } } as any);
    await this.batteryRepo.delete({ equipment: { id: In(ids) } } as any);
    await this.wheelRepo.delete({ equipment: { id: In(ids) } } as any);
    const mgr = this.repo.manager;
    // Desvincular la depreciación del equipo antes de eliminarla (FK equipments.depreciationId)
    await this.repo.update({ id: In(ids) } as any, { depreciation: null } as any).catch(() => null);
    // La depreciación es dato derivado del equipo: se elimina con él
    await mgr.createQueryBuilder()
      .delete()
      .from('depreciations')
      .where('"equipmentId" IN (:...ids)', { ids })
      .execute()
      .catch(() => null);
    // Las solicitudes de baja/traslado son la traza permanente: se desvinculan, no se borran
    for (const target of ['TechnicalDowngradeRequest', 'TransferDowngradeRequest']) {
      try {
        const reqRepo = mgr.getRepository(target);
        const reqs = await reqRepo.find({ where: { equipment: { id: In(ids) } } } as any);
        for (const r of reqs) {
          (r as any).equipment = null;
          await reqRepo.save(r);
        }
      } catch {
        // si no hay registros enlazados no hay nada que desvincular
      }
    }
    await this.repo.delete(ids);
    return true;
  }

  /** RF-INV-19: cambiar situación actual y estado técnico B/R/M con histórico. */
  async changeState(equipmentId: string, currentSituationId?: string, technicalStateId?: string, userId?: string): Promise<Equipment> {
    const before = await this.findOneById(equipmentId);
    if (!before) throw new NotFoundException('Equipo no encontrado');
    const update: any = {};
    if (currentSituationId) update.currentSituationId = currentSituationId;
    if (technicalStateId) update.technicalStateId = technicalStateId;
    await this.repo.update(equipmentId, update);
    // Histórico del cambio (RF-INV-19): queda en audit_logs con antes/después.
    try {
      await this.auditRepo.save(
        this.auditRepo.create({
          entityCode: ((before as any).legalPersonId ?? (before as any).legalPerson?.id ?? null) as any,
          action: 'CAMBIO_SITUACION_ESTADO_TECNICO',
          tableName: 'equipments',
          recordId: equipmentId,
          oldValues: {
            currentSituationId: (before as any).currentSituationId ?? null,
            technicalStateId: (before as any).technicalStateId ?? null,
          },
          newValues: { currentSituationId: currentSituationId ?? null, technicalStateId: technicalStateId ?? null },
          userId: userId ?? 'sistema',
        } as any),
      );
    } catch {
      // el histórico no bloquea el cambio de situación
    }
    return this.findOneById(equipmentId);
  }

  /** RF-INV-19: histórico de cambios de situación/estado técnico del equipo. */
  async historicoCambios(equipmentId: string): Promise<AuditLog[]> {
    return this.auditRepo
      .createQueryBuilder('auditLog')
      .where("auditLog.tableName = 'equipments'")
      .andWhere('auditLog.recordId = :id', { id: equipmentId })
      .orderBy('auditLog.createdAt', 'DESC')
      .getMany();
  }

  private yearsFromStartUp(equipment: Equipment): number {
    if (!equipment.startUp) return 0;
    const now = new Date().getFullYear();
    return Math.max(now - Number(equipment.startUp), 0);
  }

  private toColumns(input: any): any {
    const cols: any = {};
    const direct = [
      'noInventary', 'serial', 'tuition', 'original', 'vin', 'sNumber', 'fundamental',
      'manofactureYear', 'startUp', 'adqValue', 'weigth', 'useLife', 'price', 'weigthG',
      'observation', 'isBlocked', 'tankCapacity',
    ];
    for (const k of direct) {
      if (input[k] !== undefined && input[k] !== null) cols[k] = input[k];
    }
    if (input.initialValue !== undefined && input.initialValue !== null) {
      // El frontend envía initialValue como texto; la columna es numérica
      const n = Number(input.initialValue);
      cols.initialValue = Number.isFinite(n) ? n : null;
    }
    // El frontend envía IDs sueltos para las relaciones: mapear al objeto relación
    // (TypeORM descarta las propiedades *_Id que no están declaradas en la entidad)
    const relMap = {
      classifier: 'classifierId',
      uomPF: 'uomPFId',
      uomW: 'uomWId',
      uomWG: 'uomWGId',
      currentSituation: 'currentSituationId',
      technicalState: 'technicalStateId',
      province: 'provinceId',
      legalPerson: 'legalPersonId',
    };
    for (const [rel, idKey] of Object.entries(relMap)) {
      const raw = input[rel] ?? input[idKey];
      if (raw !== undefined && raw !== null) {
        cols[rel] = typeof raw === 'object' ? raw : { id: raw };
      }
    }
    return cols;
  }
}
