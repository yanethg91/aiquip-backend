import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Mtp12Norm } from '../mtp12/entities/mtp12.entity';
import { Mtp42Record } from '../mtp4-2/entities/mtp4-2.entity';
import { Mtp5Aggregate } from '../mtp5/entities/mtp5.entity';
import { Mtp6DailyControl } from '../mtp6/entities/mtp6.entity';
import {
  Mtp1AnnualPlan,
  YearConsumption,
  MonthlyConsumption,
  MonthlyPlan,
  PendingRG,
} from './entities/mtp1.entity';

export interface PlanEstimateInput {
  sigla: string;
  planYear: string;
  previousTwoYears: YearConsumption[];
  firstSemesterCurrent: MonthlyConsumption[];
  utilizationIndex: number;
  consumptionIndex: number;
  theoreticalConsumption: number;
}

export interface PlannedServiceCalculation {
  serviceCode: string;
  month: number;
  count: number;
}

@Injectable()
export class MtpPlanService {
  constructor(
    @InjectRepository(Mtp12Norm)
    private readonly mtp12Repo: Repository<Mtp12Norm>,
    @InjectRepository(Mtp42Record)
    private readonly mtp42Repo: Repository<Mtp42Record>,
    @InjectRepository(Mtp5Aggregate)
    private readonly mtp5Repo: Repository<Mtp5Aggregate>,
    @InjectRepository(Mtp6DailyControl)
    private readonly mtp6Repo: Repository<Mtp6DailyControl>,
  ) {}

  /**
   * Calculate annual estimates for current year and plan year
   */
  async calculateEstimates(
    input: PlanEstimateInput,
  ): Promise<{ currentYear: MonthlyPlan[]; planYear: MonthlyPlan[] }> {
    // Calculate average monthly consumption from previous 2 years
    const monthlyAverages: { month: number; avgConsumption: number }[] = [];
    for (let month = 1; month <= 12; month++) {
      let sum = 0;
      let count = 0;
      for (const yearData of input.previousTwoYears) {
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
    const currentYear: MonthlyPlan[] = monthlyAverages.map((avg) => {
      const realData = input.firstSemesterCurrent.find(
        (m) => m.month === avg.month,
      );
      if (realData) {
        return {
          month: avg.month,
          estimatedConsumption: realData.consumption,
          utilizationIndex: input.utilizationIndex,
          consumptionIndex: input.consumptionIndex,
        };
      } else {
        // Estimate for second semester using average adjusted by indices
        return {
          month: avg.month,
          estimatedConsumption: Math.round(
            avg.avgConsumption *
              (input.utilizationIndex / 100) *
              (input.consumptionIndex / 100),
          ),
          utilizationIndex: input.utilizationIndex,
          consumptionIndex: input.consumptionIndex,
        };
      }
    });

    // Plan year: project from current year
    const currentYearTotal = currentYear.reduce(
      (sum, m) => sum + m.estimatedConsumption,
      0,
    );
    const planYearTotal = Math.round(
      currentYearTotal *
        (input.utilizationIndex / 100) *
        (input.consumptionIndex / 100),
    );

    // Distribute plan year total across months proportionally to historical averages
    const totalAvg = monthlyAverages.reduce(
      (sum, m) => sum + m.avgConsumption,
      0,
    );
    const planYear: MonthlyPlan[] = monthlyAverages.map((avg) => ({
      month: avg.month,
      estimatedConsumption:
        totalAvg > 0
          ? Math.round((avg.avgConsumption / totalAvg) * planYearTotal)
          : 0,
      utilizationIndex: input.utilizationIndex,
      consumptionIndex: input.consumptionIndex,
    }));

    return { currentYear, planYear };
  }

  /**
   * Calculate planned services based on estimated annual consumption and MTP-12 norms
   */
  async calculatePlannedServices(
    sigla: string,
    estimatedAnnualConsumption: number,
    brandModel: string,
    theoreticalConsumption: number,
  ): Promise<PlannedServiceCalculation[]> {
    const norms = await this.mtp12Repo.find({
      where: {
        brandModel,
        isActive: true,
      },
    });

    const results: PlannedServiceCalculation[] = [];

    for (const norm of norms) {
      let intervalInLiters: number;
      if (norm.intervalUnit === 'LITERS') {
        intervalInLiters = norm.intervalValue;
      } else if (norm.intervalUnit === 'HOURS') {
        intervalInLiters = norm.intervalValue * theoreticalConsumption;
      } else if (norm.intervalUnit === 'KM') {
        if (theoreticalConsumption <= 0) continue;
        intervalInLiters = norm.intervalValue / theoreticalConsumption;
      } else {
        continue;
      }

      if (intervalInLiters <= 0) continue;

      const count = Math.floor(estimatedAnnualConsumption / intervalInLiters);
      if (count > 0) {
        // Distribute across months (evenly across year)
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

  /**
   * Get pending RG services that need to be carried over to plan year
   */
  async getPendingRGs(
    sigla: string,
    currentYear: string,
  ): Promise<PendingRG[]> {
    // Get MTP-1 plan for current year
    const currentPlan = await this.getPlanBySiglaAndYear(sigla, currentYear);
    if (!currentPlan) return [];

    // Get MTP-6 records to check which RG services were executed
    const startDate = new Date(parseInt(currentYear), 0, 1);
    const endDate = new Date(parseInt(currentYear), 11, 31, 23, 59, 59);

    const mtp6Records = await this.mtp6Repo.find({
      where: { sigla, date: Between(startDate, endDate) },
    });

    const executedRGCodes = new Set(
      mtp6Records
        .filter((r) => r.executedServiceCode === 'RG')
        .map((r) => r.executedServiceCode),
    );

    // Get planned RG services from current plan
    const plannedRGServices =
      currentPlan.plannedServices?.filter((s) => s.serviceCode === 'RG') || [];

    const pending: PendingRG[] = [];
    for (const planned of plannedRGServices) {
      if (!executedRGCodes.has(planned.serviceCode)) {
        pending.push({
          originalDueDate: new Date(
            parseInt(currentYear),
            planned.month - 1,
            15,
          ),
          plannedMonth: planned.month,
          reason: 'RG no ejecutada en el año en curso, trasladada al plan',
        });
      }
    }

    return pending;
  }

  /**
   * Get brand-model for a sigla from equipment (placeholder)
   */
  async getBrandModelForSigla(sigla: string): Promise<string> {
    // This would come from the equipment entity
    // For now extract from sigla pattern
    return sigla.split('-')[0] || 'DEFAULT';
  }

  /**
   * Get theoretical consumption for sigla
   */
  async getTheoreticalConsumption(sigla: string): Promise<number> {
    const mtp42 = await this.mtp42Repo.findOne({ where: { sigla } });
    if (!mtp42 || !mtp42.consumptionEquivalences?.length) return 0;

    const validEquiv = mtp42.consumptionEquivalences
      .filter((e) => new Date(e.date) <= new Date())
      .sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      )[0];

    return validEquiv?.theoreticalConsumption || 0;
  }

  /**
   * Get MTP-1 plan by sigla and year
   */
  async getPlanBySiglaAndYear(sigla: string, planYear: string) {
    // This would be from Mtp1Service, imported to avoid circular dependency
    return null;
  }

  /**
   * Generate complete MTP-1 annual plan
   */
  async generateAnnualPlan(
    sigla: string,
    planYear: string,
    previousTwoYears: YearConsumption[],
    firstSemesterCurrent: MonthlyConsumption[],
    utilizationIndex: number,
    consumptionIndex: number,
  ): Promise<Partial<Mtp1AnnualPlan>> {
    const theoreticalConsumption = await this.getTheoreticalConsumption(sigla);
    const brandModel = await this.getBrandModelForSigla(sigla);

    // Calculate estimates
    const { currentYear, planYear: estimatedPlanYear } =
      await this.calculateEstimates({
        sigla,
        planYear,
        previousTwoYears,
        firstSemesterCurrent,
        utilizationIndex,
        consumptionIndex,
        theoreticalConsumption,
      });

    // Calculate total estimated consumption for plan year
    const estimatedAnnualConsumption = estimatedPlanYear.reduce(
      (sum, m) => sum + m.estimatedConsumption,
      0,
    );

    // Calculate planned services
    const plannedServices = await this.calculatePlannedServices(
      sigla,
      estimatedAnnualConsumption,
      brandModel,
      theoreticalConsumption,
    );

    // Get pending RGs
    const pendingRGs = await this.getPendingRGs(
      sigla,
      String(parseInt(planYear) - 1),
    );

    return {
      sigla,
      planYear,
      previousTwoYears,
      firstSemesterCurrent,
      estimatedCurrentYear: currentYear,
      estimatedPlanYear: estimatedPlanYear,
      plannedServices,
      pendingRGs,
      status: 'DRAFT',
    };
  }
}
