import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp1AnnualPlan } from './entities/mtp1.entity';
import { Mtp1Dto } from './dto/mtp1.dto';
import { CreateMtp1Input } from './dto/create-mtp1.input';
import { UpdateMtp1Input } from './dto/update-mtp1.input';
import { PaginationMtp1Dto } from './dto/pagination-mtp1.dto';
import { Mtp1DtoPaginateOutDto } from './dto/mtp1dto-paginate-out.dto';

@Injectable()
export class Mtp1Service {
  constructor(
    @InjectRepository(Mtp1AnnualPlan)
    private readonly repository: Repository<Mtp1AnnualPlan>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp1Input): Promise<Mtp1Dto> {
    const entity = this.repository.create({
      ...input,
      previousTwoYears: input.previousTwoYears?.map((y) => ({
        ...y,
        monthly: y.monthly?.map((m) => ({ ...m })),
      })),
      firstSemesterCurrent: input.firstSemesterCurrent?.map((m) => ({ ...m })),
      estimatedCurrentYear: input.estimatedCurrentYear?.map((m) => ({ ...m })),
      estimatedPlanYear: input.estimatedPlanYear?.map((m) => ({ ...m })),
      plannedServices: input.plannedServices?.map((s) => ({ ...s })),
      pendingRGs: input.pendingRGs?.map((r) => ({
        ...r,
        originalDueDate: new Date(r.originalDueDate),
      })),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp1AnnualPlan;
    return this.mapper.map(saved, Mtp1AnnualPlan as any, Mtp1Dto as any);
  }

  async findAll(args: PaginationMtp1Dto): Promise<Mtp1DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp1');

    if (args.sigla) {
      qb.andWhere('mtp1.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.planYear) {
      qb.andWhere('mtp1.planYear = :planYear', { planYear: args.planYear });
    }
    if (args.status) {
      qb.andWhere('mtp1.status = :status', { status: args.status });
    }

    qb.orderBy('mtp1.planYear', 'DESC')
      .addOrderBy('mtp1.sigla', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(
      items,
      Mtp1AnnualPlan as any,
      Mtp1Dto as any,
    ) as Mtp1Dto[];

    return new Mtp1DtoPaginateOutDto(dtoItems, total, args.skip ?? 0, args.take ?? 10);
  }

  async findById(id: string): Promise<Mtp1Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-1 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp1AnnualPlan, Mtp1Dto);
  }

  async findBySiglaAndYear(
    sigla: string,
    planYear: string,
  ): Promise<Mtp1Dto | null> {
    const entity = await this.repository.findOne({
      where: { sigla, planYear },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp1AnnualPlan, Mtp1Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp1Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { planYear: 'DESC' },
    });
    return this.mapper.mapArray(entities, Mtp1AnnualPlan, Mtp1Dto);
  }

  // Calculate annual estimates based on historical data
  calculateEstimates(
    previousTwoYears: {
      year: string;
      monthly: { month: number; consumption: number }[];
    }[],
    firstSemesterCurrent: { month: number; consumption: number }[],
    utilizationIndex: number,
    consumptionIndex: number,
  ): {
    currentYear: {
      month: number;
      estimatedConsumption: number;
      utilizationIndex: number;
      consumptionIndex: number;
    }[];
    planYear: {
      month: number;
      estimatedConsumption: number;
      utilizationIndex: number;
      consumptionIndex: number;
    }[];
  } {
    // Calculate average monthly consumption from previous 2 years
    const monthlyAverages: { month: number; avgConsumption: number }[] = [];
    for (let month = 1; month <= 12; month++) {
      let sum = 0;
      let count = 0;
      for (const yearData of previousTwoYears) {
        const monthData = yearData.monthly.find((m) => m.month === month);
        if (monthData) {
          sum += monthData.consumption;
          count++;
        }
      }
      if (count > 0) {
        monthlyAverages.push({ month, avgConsumption: sum / count });
      }
    }

    // Current year: real data for first semester, estimated for second
    const currentYear = monthlyAverages.map((avg) => {
      const realData = firstSemesterCurrent.find((m) => m.month === avg.month);
      if (realData) {
        return {
          month: avg.month,
          estimatedConsumption: realData.consumption,
          utilizationIndex,
          consumptionIndex,
        };
      } else {
        // Estimate for second semester using average adjusted by indices
        return {
          month: avg.month,
          estimatedConsumption: Math.round(
            avg.avgConsumption *
              (utilizationIndex / 100) *
              (consumptionIndex / 100),
          ),
          utilizationIndex,
          consumptionIndex,
        };
      }
    });

    // Plan year: project from current year
    const currentYearTotal = currentYear.reduce(
      (sum, m) => sum + m.estimatedConsumption,
      0,
    );
    const planYearTotal = Math.round(
      currentYearTotal * (utilizationIndex / 100) * (consumptionIndex / 100),
    );

    // Distribute plan year total across months proportionally
    const totalAvg = monthlyAverages.reduce(
      (sum, m) => sum + m.avgConsumption,
      0,
    );
    const planYear = monthlyAverages.map((avg) => ({
      month: avg.month,
      estimatedConsumption:
        totalAvg > 0
          ? Math.round((avg.avgConsumption / totalAvg) * planYearTotal)
          : 0,
      utilizationIndex,
      consumptionIndex,
    }));

    return { currentYear, planYear };
  }

  // Calculate planned services based on estimated consumption and MTP-12 norms
  calculatePlannedServices(
    estimatedAnnualConsumption: number,
    mtp12Norms: {
      serviceCode: string;
      intervalValue: number;
      intervalUnit: string;
      isLubrication: boolean;
      isMaintenance: boolean;
      isRG: boolean;
    }[],
    theoreticalConsumption: number,
  ): { serviceCode: string; month: number; count: number }[] {
    const results: { serviceCode: string; month: number; count: number }[] = [];

    for (const norm of mtp12Norms) {
      let intervalInLiters: number;
      if (norm.intervalUnit === 'LITERS') {
        intervalInLiters = norm.intervalValue;
      } else if (norm.intervalUnit === 'HOURS') {
        intervalInLiters = norm.intervalValue * theoreticalConsumption;
      } else if (norm.intervalUnit === 'KM') {
        intervalInLiters = norm.intervalValue / theoreticalConsumption;
      } else {
        continue;
      }

      if (intervalInLiters <= 0) continue;

      const count = Math.floor(estimatedAnnualConsumption / intervalInLiters);
      if (count > 0) {
        // Distribute across months (simplified: evenly across year)
        const perMonth = Math.ceil(count / 12);
        for (let month = 1; month <= 12; month++) {
          results.push({
            serviceCode: norm.serviceCode,
            month,
            count: perMonth,
          });
        }
      }
    }

    return results;
  }

  async update(input: UpdateMtp1Input): Promise<Mtp1Dto> {
    const entity = await this.repository.findOne({
      where: { id: input.id as any },
    });
    if (!entity)
      throw new NotFoundException(`MTP-1 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp1AnnualPlan;
    return this.mapper.map(saved, Mtp1AnnualPlan as any, Mtp1Dto as any);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
