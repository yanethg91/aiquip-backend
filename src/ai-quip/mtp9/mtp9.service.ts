import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp9MonthlyReport } from './entities/mtp9.entity';
import { Mtp9Dto } from './dto/mtp9.dto';
import { CreateMtp9Input } from './dto/create-mtp9.input';
import { UpdateMtp9Input } from './dto/update-mtp9.input';
import { PaginationMtp9Dto } from './dto/pagination-mtp9.dto';
import { Mtp1AnnualPlan } from '../mtp1/entities/mtp1.entity';
import { Mtp6DailyControl } from '../mtp6/entities/mtp6.entity';
import { Mtp10Warning } from '../mtp10/entities/mtp10.entity';
import { Mtp9DtoPaginateOutDto } from './dto/mtp9dto-paginate-out.dto';

@Injectable()
export class Mtp9Service {
  constructor(
    @InjectRepository(Mtp9MonthlyReport)
    private readonly repository: Repository<Mtp9MonthlyReport>,
    @InjectRepository(Mtp1AnnualPlan)
    private readonly mtp1Repo: Repository<Mtp1AnnualPlan>,
    @InjectRepository(Mtp6DailyControl)
    private readonly mtp6Repo: Repository<Mtp6DailyControl>,
    @InjectRepository(Mtp10Warning)
    private readonly mtp10Repo: Repository<Mtp10Warning>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp9Input): Promise<Mtp9Dto> {
    const entity = this.repository.create({
      ...input,
      planCompliance:
        input.monthlyPlan > 0
          ? ((input.executed || 0) / input.monthlyPlan) * 100
          : 0,
      needResponse:
        (input.realNeed || 0) > 0
          ? ((input.executed || 0) / (input.realNeed || 1)) * 100
          : 0,
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp9MonthlyReport;
    return this.mapper.map(saved, Mtp9MonthlyReport, Mtp9Dto);
  }

  async findAll(args: PaginationMtp9Dto): Promise<Mtp9DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp9');

    if (args.brandModel) {
      qb.andWhere('mtp9.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.serviceType) {
      qb.andWhere('mtp9.serviceType = :serviceType', {
        serviceType: args.serviceType,
      });
    }
    if (args.year) {
      qb.andWhere('mtp9.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('mtp9.month = :month', { month: args.month });
    }

    qb.orderBy('mtp9.year', 'DESC')
      .addOrderBy('mtp9.month', 'DESC')
      .addOrderBy('mtp9.brandModel', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp9MonthlyReport, Mtp9Dto);

    return new Mtp9DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp9Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-9 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp9MonthlyReport, Mtp9Dto);
  }

  async findByBrandModelAndService(
    brandModel: string,
    serviceType: string,
    year: string,
    month: string,
  ): Promise<Mtp9Dto | null> {
    const entity = await this.repository.findOne({
      where: { brandModel, serviceType: serviceType as any, year, month },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp9MonthlyReport, Mtp9Dto);
  }

  /**
   * Consolidate monthly MTP-9 report from MTP-1 (plan) and MTP-6/MTP-10 (real need and executed)
   */
  async consolidateMonthlyReport(
    year: string,
    month: string,
  ): Promise<Mtp9Dto[]> {
    const monthNum = parseInt(month);
    const startDate = new Date(parseInt(year), monthNum - 1, 1);
    const endDate = new Date(parseInt(year), monthNum, 0, 23, 59, 59);

    // Get all MTP-1 plans for this year
    const mtp1Plans = await this.mtp1Repo.find({
      where: { planYear: year, status: 'APPROVED' },
    });

    // Get all MTP-6 records for this month
    const mtp6Records = await this.mtp6Repo.find({
      where: { date: Between(startDate, endDate) },
    });

    // Get all MTP-10 warnings for this month
    const mtp10Warnings = await this.mtp10Repo.find({
      where: { plannedDate: Between(startDate, endDate) },
    });

    // Get unique brand-model/service combinations from MTP-1
    const planServices = new Map<
      string,
      { brandModel: string; serviceType: string; planCount: number }
    >();

    for (const plan of mtp1Plans) {
      if (plan.plannedServices) {
        for (const service of plan.plannedServices) {
          if (service.month === monthNum) {
            const key = `${plan.sigla}-${service.serviceCode}`;
            if (!planServices.has(key)) {
              planServices.set(key, {
                brandModel: await this.getBrandModelForSigla(plan.sigla),
                serviceType: this.mapServiceCodeToType(service.serviceCode),
                planCount: 0,
              });
            }
            const existing = planServices.get(key)!;
            existing.planCount += service.count;
          }
        }
      }
    }

    // Count real need from MTP-10 warnings
    const realNeedMap = new Map<string, number>();
    for (const warning of mtp10Warnings) {
      const key = `${warning.sigla}-${this.mapServiceToType(
        warning.serviceToExecute,
      )}`;
      realNeedMap.set(key, (realNeedMap.get(key) || 0) + 1);
    }

    // Count executed from MTP-6 (services with executionDate in this month and executedServiceCode)
    const executedMap = new Map<string, number>();
    for (const record of mtp6Records) {
      if (record.executedServiceCode && record.executionDate) {
        const execMonth = record.executionDate.getMonth() + 1;
        const execYear = record.executionDate.getFullYear().toString();
        if (execYear === year && execMonth === monthNum) {
          const key = `${record.sigla}-${this.mapServiceCodeToType(
            record.executedServiceCode,
          )}`;
          executedMap.set(key, (executedMap.get(key) || 0) + 1);
        }
      }
    }

    // Create or update MTP-9 records
    const results: Mtp9Dto[] = [];
    for (const [key, planData] of planServices) {
      const realNeed = realNeedMap.get(key) || 0;
      const executed = executedMap.get(key) || 0;
      const planCount = planData.planCount;

      const planCompliance = planCount > 0 ? (executed / planCount) * 100 : 0;
      const needResponse = realNeed > 0 ? (executed / realNeed) * 100 : 0;

      let entity = await this.repository.findOne({
        where: {
          brandModel: planData.brandModel,
          serviceType: planData.serviceType as any,
          year,
          month,
        },
      });

      if (!entity) {
        entity = this.repository.create({
          brandModel: planData.brandModel,
          serviceType: planData.serviceType as any,
          year,
          month,
          monthlyPlan: planCount,
          realNeed,
          executed,
          planCompliance: Math.round(planCompliance * 100) / 100,
          needResponse: Math.round(needResponse * 100) / 100,
        });
      } else {
        entity.monthlyPlan = planCount;
        entity.realNeed = realNeed;
        entity.executed = executed;
        entity.planCompliance = Math.round(planCompliance * 100) / 100;
        entity.needResponse = Math.round(needResponse * 100) / 100;
      }

      const saved = (await this.repository.save(entity)) as unknown as Mtp9MonthlyReport;
      results.push(this.mapper.map(saved, Mtp9MonthlyReport, Mtp9Dto));
    }

    return results;
  }

  private async getBrandModelForSigla(sigla: string): Promise<string> {
    // This would come from the equipment entity
    // For now extract from sigla pattern
    return sigla.split('-')[0] || 'DEFAULT';
  }

  private mapServiceCodeToType(
    serviceCode: string,
  ): 'MTL' | 'MTPD' | 'MEDIUM_REPAIR' | 'RG' {
    if (serviceCode === 'RG') return 'RG';
    if (serviceCode === 'MTL' || serviceCode === 'MTPD') return serviceCode;
    if (
      ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'AB', 'ABC', 'ABCD'].includes(
        serviceCode,
      )
    )
      return 'MTL';
    return 'MEDIUM_REPAIR';
  }

  private mapServiceToType(
    serviceToExecute: string,
  ): 'MTL' | 'MTPD' | 'MEDIUM_REPAIR' | 'RG' {
    if (serviceToExecute === 'REPAIR' || serviceToExecute === 'BREAKDOWN')
      return 'MEDIUM_REPAIR';
    if (serviceToExecute === 'MTL') return 'MTL';
    if (serviceToExecute === 'MTPD') return 'MTPD';
    return 'MTL';
  }

  async update(input: UpdateMtp9Input): Promise<Mtp9Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-9 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp9MonthlyReport;
    return this.mapper.map(saved, Mtp9MonthlyReport, Mtp9Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
