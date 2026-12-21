import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BalanceModel1 } from './entities/balance-model1.entity';
import { BalanceModel1Dto } from './dto/balance-model1.dto';
import { CreateBalanceModel1Input } from './dto/create-balance-model1.input';
import { UpdateBalanceModel1Input } from './dto/update-balance-model1.input';
import { PaginationBalanceModel1Dto } from './dto/pagination-balance-model1.dto';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { BalanceModel1DtoPaginateOutDto } from './dto/balancemodel1dto-paginate-out.dto';

@Injectable()
export class BalanceModel1Service {
  constructor(
    @InjectRepository(BalanceModel1)
    private readonly repository: Repository<BalanceModel1>,
    @InjectRepository(Equipment)
    private readonly equipmentRepo: Repository<Equipment>,
  ) {}

  async create(input: CreateBalanceModel1Input): Promise<BalanceModel1Dto> {
    const activePark =
      input.activePark ??
      (input.totalInventory || 0) - (input.paralyzedInventory || 0);

    const entity = this.repository.create({
      ...input,
      activePark,
    } as BalanceModel1);
    const saved = (await this.repository.save(entity)) as unknown as BalanceModel1;
    return BalanceModel1Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationBalanceModel1Dto,
  ): Promise<BalanceModel1DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('bm1');

    if (args.entityCode) {
      qb.andWhere('bm1.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.provinceCode) {
      qb.andWhere('bm1.provinceCode = :provinceCode', {
        provinceCode: args.provinceCode,
      });
    }
    if (args.year) {
      qb.andWhere('bm1.year = :year', { year: args.year });
    }
    if (args.periodType) {
      qb.andWhere('bm1.periodType = :periodType', {
        periodType: args.periodType,
      });
    }
    if (args.brandModel) {
      qb.andWhere('bm1.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.isFrozen !== undefined) {
      qb.andWhere('bm1.isFrozen = :isFrozen', { isFrozen: args.isFrozen });
    }

    qb.orderBy('bm1.year', 'DESC')
      .addOrderBy('bm1.entityCode', 'ASC')
      .addOrderBy('bm1.brandModel', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => BalanceModel1Dto.fromEntity(item));

    return new BalanceModel1DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<BalanceModel1Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Balance Model 1 con ID ${id} no encontrado`);
    return BalanceModel1Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
    periodType: 'BASE' | 'PLAN',
  ): Promise<BalanceModel1Dto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year, periodType },
      order: { brandModel: 'ASC' },
    });
    return entities.map((entity) => BalanceModel1Dto.fromEntity(entity));
  }

  async findByEntityYearPeriod(
    entityCode: string,
    year: string,
    periodType: 'BASE' | 'PLAN',
  ): Promise<BalanceModel1Dto[]> {
    return this.findByEntityAndYear(entityCode, year, periodType);
  }

  async calculateActivePark(
    entityCode: string,
    year: string,
    periodType: 'BASE' | 'PLAN',
  ): Promise<void> {
    const records = await this.repository.find({
      where: { entityCode, year, periodType },
    });

    for (const record of records) {
      record.activePark = record.totalInventory - record.paralyzedInventory;
      await this.repository.save(record);
    }
  }

  async calculateInventoryValue(
    entityCode: string,
    year: string,
    periodType: 'BASE' | 'PLAN',
  ): Promise<void> {
    const records = await this.repository.find({
      where: { entityCode, year, periodType },
    });

    const brandModelValues = new Map<string, number>();
    for (const record of records) {
      const current = brandModelValues.get(record.brandModel) || 0;
      brandModelValues.set(
        record.brandModel,
        current + record.totalInventory * record.unitPrice,
      );
    }

    if (periodType === 'PLAN') {
      for (const record of records) {
        const totalValue = brandModelValues.get(record.brandModel) || 0;
        record.planInventoryValue = totalValue;
        await this.repository.save(record);
      }
    }
  }

  async generateBaseModel1(
    entityCode: string,
    year: string,
  ): Promise<BalanceModel1Dto[]> {
    const equipments = await this.equipmentRepo.find({
      where: {
        legalPerson: { id: entityCode },
      },
      relations: ['classifier', 'legalPerson'],
    });

    const results: BalanceModel1Dto[] = [];
    for (const eq of equipments) {
      const existing = await this.repository.findOne({
        where: {
          entityCode,
          year,
          periodType: 'BASE',
          equipmentCode: eq.noInventary.toString(),
        },
      });

      const activePark = eq.isDecommissioned ? 0 : 1;
      const paralyzedInventory = eq.isDecommissioned ? 1 : 0;

      const input = {
        entityCode,
        provinceCode: eq.province?.id?.toString() || '0',
        year,
        periodType: 'BASE' as const,
        equipmentCode: eq.noInventary.toString(),
        equipmentType: eq.classifier?.equipmentType?.code || '',
        brandModel: eq.classifier?.brand || '',
        country: eq.classifier?.country || '',
        technicalParams: {},
        unitPrice: eq.price || 0,
        consumptionIndex: 0,
        totalInventory: 1,
        paralyzedInventory,
        activePark,
        baseYearQuantity: 1,
        baseYearValue: eq.initialValue || 0,
        surplus: 0,
        writeOffs: eq.isDecommissioned ? 1 : 0,
        replacement: 0,
        expansion: 0,
        planYearTotalNeed: 0,
        planYearToRepair: 0,
        age0_4: 0,
        age5_9: 0,
        age10_14: 0,
        age15plus: 0,
        planInventoryValue: eq.initialValue || 0,
        isFrozen: false,
      };

      if (existing) {
        Object.assign(existing, input);
        const saved = (await this.repository.save(existing)) as unknown as BalanceModel1;
        results.push(BalanceModel1Dto.fromEntity(saved));
      } else {
        const entity = this.repository.create(input as BalanceModel1);
        const saved = (await this.repository.save(entity)) as unknown as BalanceModel1;
        results.push(BalanceModel1Dto.fromEntity(saved));
      }
    }

    return results;
  }

  async update(input: UpdateBalanceModel1Input): Promise<BalanceModel1Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Balance Model 1 con ID ${input.id} no encontrado`,
      );

    if (
      input.totalInventory !== undefined ||
      input.paralyzedInventory !== undefined
    ) {
      const total = input.totalInventory ?? entity.totalInventory;
      const paralyzed = input.paralyzedInventory ?? entity.paralyzedInventory;
      input.activePark = total - paralyzed;
    }

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as BalanceModel1;
    return BalanceModel1Dto.fromEntity(saved);
  }

  async freeze(id: string, certifiedBy: string): Promise<BalanceModel1Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Balance Model 1 con ID ${id} no encontrado`);
    entity.isFrozen = true;
    entity.certifiedBy = certifiedBy;
    entity.certifiedDate = new Date();
    const saved = (await this.repository.save(entity)) as unknown as BalanceModel1;
    return BalanceModel1Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
