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

@Injectable()
export class EquipmentService extends PaginatedCrudService<Equipment> {
  constructor(
    @InjectRepository(Equipment) repo: Repository<Equipment>,
    @InjectRepository(EquipmentEngine) private readonly engineRepo: Repository<EquipmentEngine>,
    @InjectRepository(EquipmentBattery) private readonly batteryRepo: Repository<EquipmentBattery>,
    @InjectRepository(EquipmentWheel) private readonly wheelRepo: Repository<EquipmentWheel>,
    @Inject(forwardRef(() => DepreciationService)) private readonly depreciationService: DepreciationService,
  ) {
    super(repo, 'equipment');
  }

  async findPaginated(dto?: PaginateDTO, legalPersonId?: string | null) {
    const extras = [];
    if (legalPersonId) {
      extras.push((qb) => qb.andWhere('equipment.legalPersonId = :legalPersonId', { legalPersonId }));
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
    const dep = this.depreciationService['repo'].create({} as any);
    await this.depreciationService['repo'].save(dep);
    const equipment = this.repo.create({
      ...this.toColumns(input),
      depreciation: dep,
      isDecommissioned: input.isDecommissioned ?? false,
      sDecommissioned: input.isDecommissioned ?? false,
      downgradeDate: input.downgradeDate ?? null,
      downgradeType: input.downgradeType ?? null,
      documentIds: input.documentIds ?? null,
    });
    const saved = await this.repo.save(equipment);

    if (wheels?.length) {
      await this.wheelRepo.save(wheels.map((w) => this.wheelRepo.create({ ...w, equipment: saved })));
    }
    if (batteries?.length) {
      await this.batteryRepo.save(batteries.map((b) => this.batteryRepo.create({ ...b, equipment: saved })));
    }
    if (engines?.length) {
      for (const e of engines) {
        const eng: any = { serialNumber: e.serialNumber, brandModel: e.brandModel, power: e.power, equipment: saved };
        if (e.engineType) eng.engineTypeId = e.engineType;
        if (e.uom) eng.uomId = e.uom;
        await this.engineRepo.save(this.engineRepo.create(eng));
      }
    }
    // Calcular depreciación inicial con la tasa oficial (RF-INV-09)
    await this.depreciationService.recalculate(saved, this.yearsFromStartUp(saved));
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
        await this.wheelRepo.save(wheels.map((w) => this.wheelRepo.create({ ...w, equipment: { id } })));
      }
    }
    if (batteries) {
      await this.batteryRepo.delete({ equipment: { id } });
      if (batteries.length) {
        await this.batteryRepo.save(batteries.map((b) => this.batteryRepo.create({ ...b, equipment: { id } })));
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
    await this.depreciationService.recalculate(updated, this.yearsFromStartUp(updated));
    return this.findOneById(id);
  }

  /** RF-INV-20: eliminar solo con baja aprobada, dejando traza permanente. */
  async removeEquipment(ids: string[]): Promise<boolean> {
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
    await this.repo.delete(ids);
    return true;
  }

  /** RF-INV-19: cambiar situación actual y estado técnico con histórico en auditoría. */
  async changeState(equipmentId: string, currentSituationId?: string, technicalStateId?: string): Promise<Equipment> {
    const update: any = {};
    if (currentSituationId) update.currentSituationId = currentSituationId;
    if (technicalStateId) update.technicalStateId = technicalStateId;
    await this.repo.update(equipmentId, update);
    return this.findOneById(equipmentId);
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
    for (const [k, col] of Object.entries(relMap)) {
      if (input[k] !== undefined && input[k] !== null) cols[col] = input[k];
    }
    // El frontend envía IDs sueltos para las relaciones
    if (input.classifierId) cols.classifierId = input.classifierId;
    if (input.uomPFId) cols.uomPFId = input.uomPFId;
    if (input.uomWId) cols.uomWId = input.uomWId;
    if (input.uomWGId) cols.uomWGId = input.uomWGId;
    if (input.currentSituationId) cols.currentSituationId = input.currentSituationId;
    if (input.technicalStateId) cols.technicalStateId = input.technicalStateId;
    if (input.provinceId) cols.provinceId = input.provinceId;
    if (input.legalPersonId) cols.legalPersonId = input.legalPersonId;
    return cols;
  }
}
