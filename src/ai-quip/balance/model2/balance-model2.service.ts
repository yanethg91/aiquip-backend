import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BalanceModel2 } from './entities/balance-model2.entity';
import { BalanceModel2Dto } from './dto/balance-model2.dto';
import { CreateBalanceModel2Input } from './dto/create-balance-model2.input';
import { UpdateBalanceModel2Input } from './dto/update-balance-model2.input';
import { PaginationBalanceModel2Dto } from './dto/pagination-balance-model2.dto';
import { BalanceModel2DtoPaginateOutDto } from './dto/balancemodel2dto-paginate-out.dto';

@Injectable()
export class BalanceModel2Service {
  constructor(
    @InjectRepository(BalanceModel2)
    private readonly repository: Repository<BalanceModel2>,
  ) {}

  async create(input: CreateBalanceModel2Input): Promise<BalanceModel2Dto> {
    const entity = this.repository.create(input as BalanceModel2);
    const saved = (await this.repository.save(entity)) as unknown as BalanceModel2;
    return BalanceModel2Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationBalanceModel2Dto,
  ): Promise<BalanceModel2DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('bm2');

    if (args.entityCode) {
      qb.andWhere('bm2.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('bm2.year = :year', { year: args.year });
    }
    if (args.columnType) {
      qb.andWhere('bm2.columnType = :columnType', {
        columnType: args.columnType,
      });
    }

    qb.orderBy('bm2.year', 'DESC')
      .addOrderBy('bm2.entityCode', 'ASC')
      .addOrderBy('bm2.columnType', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => BalanceModel2Dto.fromEntity(item));

    return new BalanceModel2DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<BalanceModel2Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Balance Model 2 con ID ${id} no encontrado`);
    return BalanceModel2Dto.fromEntity(entity);
  }

  async findByEntityYearColumnType(
    entityCode: string,
    year: string,
    columnType: 'PREVIOUS' | 'BASE' | 'PLAN',
  ): Promise<BalanceModel2Dto | null> {
    const entity = await this.repository.findOne({
      where: { entityCode, year, columnType },
    });
    if (!entity) return null;
    return BalanceModel2Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<BalanceModel2Dto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { columnType: 'ASC' },
    });
    return entities.map((entity) => BalanceModel2Dto.fromEntity(entity));
  }

  async calculateDiffAndRatio(entityCode: string, year: string): Promise<void> {
    const base = await this.repository.findOne({
      where: { entityCode, year, columnType: 'BASE' },
    });
    const plan = await this.repository.findOne({
      where: { entityCode, year, columnType: 'PLAN' },
    });

    if (base && plan) {
      plan.diffPlanBase = (plan.f1 || 0) - (base.f1 || 0);
      plan.ratioPlanBase = base.f1 !== 0 ? (plan.f1 || 0) / (base.f1 || 1) : 0;
      await this.repository.save(plan);
    }
  }

  async update(input: UpdateBalanceModel2Input): Promise<BalanceModel2Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Balance Model 2 con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as BalanceModel2;
    return BalanceModel2Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
