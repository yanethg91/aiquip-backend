import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Mtp12Norm } from '../mtp12/entities/mtp12.entity';
import { Mtp42Record } from '../mtp4-2/entities/mtp4-2.entity';
import { Mtp6DailyControl, CycleService } from '../mtp6/entities/mtp6.entity';
import { Mtp10Warning } from '../mtp10/entities/mtp10.entity';
import { Mtp11FuelLogbook } from '../mtp11/entities/mtp11.entity';

export interface NextServiceInfo {
  service: CycleService | null;
  daysToTarget: number;
  estimatedWarningDate: Date | null;
}

export interface CoincidentLubricationInfo {
  targetAccumulated: number;
  coincidentServices: string[];
}

@Injectable()
export class MtpCycleService {
  constructor(
    @InjectRepository(Mtp12Norm)
    private readonly mtp12Repo: Repository<Mtp12Norm>,
    @InjectRepository(Mtp42Record)
    private readonly mtp42Repo: Repository<Mtp42Record>,
    @InjectRepository(Mtp6DailyControl)
    private readonly mtp6Repo: Repository<Mtp6DailyControl>,
    @InjectRepository(Mtp10Warning)
    private readonly mtp10Repo: Repository<Mtp10Warning>,
    @InjectRepository(Mtp11FuelLogbook)
    private readonly mtp11Repo: Repository<Mtp11FuelLogbook>,
  ) {}

  /**
   * Convert norm value from hours/km to liters using theoretical consumption
   */
  convertNormToLiters(
    normValue: number,
    normUnit: string,
    theoreticalConsumption: number,
  ): number {
    if (normUnit === 'LITERS') return normValue;
    if (normUnit === 'HOURS') return normValue * theoreticalConsumption;
    if (normUnit === 'KM') {
      if (theoreticalConsumption <= 0) return 0;
      return normValue / theoreticalConsumption;
    }
    return 0;
  }

  /**
   * Get theoretical consumption for a sigla on a specific date
   */
  async getTheoreticalConsumption(
    sigla: string,
    date: Date = new Date(),
  ): Promise<number> {
    const mtp42 = await this.mtp42Repo.findOne({ where: { sigla } });
    if (!mtp42 || !mtp42.consumptionEquivalences?.length) return 0;

    const validEquiv = mtp42.consumptionEquivalences
      .filter((e) => new Date(e.date) <= date)
      .sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      )[0];

    return validEquiv?.theoreticalConsumption || 0;
  }

  /**
   * Calculate daily accumulated and check if reset needed after MTL
   */
  calculateDailyAccumulated(
    previousAccumulated: number,
    dailyConsumption: number,
    executedServiceCode?: string,
    isMTL?: boolean,
  ): { newAccumulated: number; shouldReset: boolean } {
    let newAccumulated = previousAccumulated + dailyConsumption;
    let shouldReset = false;

    if (isMTL && executedServiceCode) {
      newAccumulated = 0;
      shouldReset = true;
    }

    return { newAccumulated, shouldReset };
  }

  /**
   * Determine next service to execute based on current accumulated
   */
  getNextService(
    cycleServices: CycleService[],
    currentAccumulated: number,
  ): CycleService | null {
    const upcoming = cycleServices
      .filter((s) => s.targetAccumulated > currentAccumulated)
      .sort((a, b) => a.targetAccumulated - b.targetAccumulated);
    return upcoming[0] || null;
  }

  /**
   * Estimate warning date (2-3 days before target)
   */
  estimateWarningDate(
    targetAccumulated: number,
    currentAccumulated: number,
    avgDailyConsumption: number,
  ): Date | null {
    if (avgDailyConsumption <= 0) return null;
    const remaining = targetAccumulated - currentAccumulated;
    if (remaining <= 0) return new Date(); // Already past target
    const daysToTarget = remaining / avgDailyConsumption;
    const warningDaysBefore = 2.5; // 2-3 days
    const estimatedDate = new Date();
    estimatedDate.setDate(
      estimatedDate.getDate() + Math.ceil(daysToTarget - warningDaysBefore),
    );
    return estimatedDate;
  }

  /**
   * Get coincident lubrication services for a target accumulated value
   */
  getCoincidentLubrications(
    cycleServices: CycleService[],
    targetAccumulated: number,
  ): string[] {
    return cycleServices
      .filter(
        (s) => s.isLubrication && targetAccumulated % s.targetAccumulated === 0,
      )
      .map((s) => s.serviceCode);
  }

  /**
   * Calculate average daily consumption for a sigla over recent period
   */
  async calculateAvgDailyConsumption(
    sigla: string,
    days = 30,
  ): Promise<number> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const records = await this.mtp11Repo.find({
      where: {
        sigla,
        date: Between(startDate, endDate),
      },
    });

    if (records.length === 0) return 0;

    const totalLiters = records.reduce((sum, r) => sum + r.fuelSupplied, 0);
    return totalLiters / days;
  }

  /**
   * Get cycle services for a sigla from MTP-6 or MTP-12
   */
  async getCycleServicesForSigla(
    sigla: string,
    year: string,
    semester: '1' | '2',
  ): Promise<CycleService[]> {
    // First try to get from MTP-6
    const mtp6 = await this.mtp6Repo.findOne({
      where: { sigla, year, semester },
      order: { date: 'DESC' },
    });

    if (mtp6?.cycleServices?.length) {
      return mtp6.cycleServices;
    }

    // Fallback: build from MTP-12 norms
    const theoreticalConsumption = await this.getTheoreticalConsumption(sigla);
    const norms = await this.mtp12Repo.find({
      where: {
        brandModel: await this.getBrandModelForSigla(sigla),
        isActive: true,
      },
    });

    return this.buildCycleFromNorms(norms, theoreticalConsumption);
  }

  /**
   * Build cycle services from MTP-12 norms
   */
  private buildCycleFromNorms(
    norms: Mtp12Norm[],
    theoreticalConsumption: number,
  ): CycleService[] {
    const lubricationNorms = norms
      .filter((n) => n.serviceCode.match(/^[A-G]$/))
      .sort((a, b) => a.intervalValue - b.intervalValue);
    const maintenanceNorms = norms.filter((n) =>
      ['MTL', 'MTPD', 'RG'].includes(n.serviceCode),
    );

    const cycleServices: CycleService[] = [];
    let order = 0;
    let accumulatedBase = 0;

    // Add lubrication services
    for (const norm of lubricationNorms) {
      order++;
      const intervalLiters = this.convertNormToLiters(
        norm.intervalValue,
        norm.intervalUnit,
        theoreticalConsumption,
      );
      accumulatedBase += intervalLiters;

      // Find coincident lubrications (those that divide evenly into this accumulated)
      const coincidentServices = lubricationNorms
        .filter(
          (n) =>
            n.intervalValue !== norm.intervalValue &&
            accumulatedBase %
              this.convertNormToLiters(
                n.intervalValue,
                n.intervalUnit,
                theoreticalConsumption,
              ) ===
              0,
        )
        .map((n) => n.serviceCode);

      cycleServices.push({
        order,
        serviceCode: norm.serviceCode,
        serviceName: norm.serviceName,
        targetAccumulated: Math.round(accumulatedBase),
        intervalFromPrevious: Math.round(intervalLiters),
        isLubrication: true,
        isMaintenance: false,
        isRG: false,
        coincidentServices,
      });
    }

    // Add maintenance services (MTL, MTPD, RG)
    for (const norm of maintenanceNorms) {
      order++;
      const intervalLiters = this.convertNormToLiters(
        norm.intervalValue,
        norm.intervalUnit,
        theoreticalConsumption,
      );
      accumulatedBase += intervalLiters;

      const coincidentServices = this.getCoincidentLubrications(
        cycleServices,
        Math.round(accumulatedBase),
      );

      cycleServices.push({
        order,
        serviceCode: norm.serviceCode,
        serviceName: norm.serviceName,
        targetAccumulated: Math.round(accumulatedBase),
        intervalFromPrevious: Math.round(intervalLiters),
        isLubrication: false,
        isMaintenance: ['MTL', 'MTPD'].includes(norm.serviceCode),
        isRG: norm.serviceCode === 'RG',
        coincidentServices,
      });
    }

    return cycleServices;
  }

  /**
   * Get brand-model for a sigla (placeholder - would need equipment entity)
   */
  private async getBrandModelForSigla(sigla: string): Promise<string> {
    // This would typically come from the equipment entity
    // For now return a default pattern
    return sigla.split('-')[0] || 'DEFAULT';
  }

  /**
   * Calculate RG accumulated for current semester
   */
  async calculateRGAccumulated(
    sigla: string,
    year: string,
    semester: '1' | '2',
  ): Promise<number> {
    // Get MTP-6 records for current semester
    const startMonth = semester === '1' ? 1 : 7;
    const endMonth = semester === '1' ? 6 : 12;
    const startDate = new Date(parseInt(year), startMonth - 1, 1);
    const endDate = new Date(parseInt(year), endMonth, 0, 23, 59, 59);

    const records = await this.mtp6Repo.find({
      where: { sigla, date: Between(startDate, endDate) },
      order: { date: 'ASC' },
    });

    if (records.length === 0) return 0;

    // Sum daily consumption for the semester
    return records.reduce((sum, r) => sum + r.dailyConsumption, 0);
  }

  /**
   * Check if warnings need to be generated for upcoming services
   */
  async checkAndGenerateWarnings(): Promise<Mtp10Warning[]> {
    // Get all active MTP-6 records with cycle services
    const mtp6Records = await this.mtp6Repo.find({
      where: { cycleServices: NotNull() }, // Would need proper query
    });

    const warnings: Mtp10Warning[] = [];

    for (const record of mtp6Records) {
      const theoreticalConsumption = await this.getTheoreticalConsumption(
        record.sigla,
      );
      const avgDailyConsumption = await this.calculateAvgDailyConsumption(
        record.sigla,
      );

      const nextService = this.getNextService(
        record.cycleServices || [],
        record.accumulatedSinceLastMTL,
      );

      if (nextService && avgDailyConsumption > 0) {
        const estimatedDate = this.estimateWarningDate(
          nextService.targetAccumulated,
          record.accumulatedSinceLastMTL,
          avgDailyConsumption,
        );

        // If warning date is today or past, and no warning exists
        if (estimatedDate && estimatedDate <= new Date()) {
          const existingWarning = await this.mtp10Repo.findOne({
            where: {
              sigla: record.sigla,
              serviceToExecute: nextService.serviceCode,
              status: 'PENDING',
            },
          });

          if (!existingWarning) {
            const warning = this.mtp10Repo.create({
              sigla: record.sigla,
              workshop: 'PENDING_ASSIGNMENT', // Would be determined by equipment location
              plannedDate: estimatedDate,
              workOrderNumber: `AUTO-${record.sigla}-${Date.now()}`,
              serviceToExecute: nextService.isRG
                ? 'REPAIR'
                : nextService.isMaintenance
                ? 'MTL'
                : 'MTL',
              kmCycle: record.semester === '1' ? 0 : undefined, // Would come from equipment
              coincidentLubrications: nextService.coincidentServices,
              previousRGCount: nextService.isRG ? 1 : 0, // Would come from history
              accumulatedSinceLastRG: record.accumulatedForRG,
              lastRGDate: undefined, // Would come from history
              lastMotorDate: undefined, // Would come from MTP-5
              sentToEnterprise30Days: nextService.isRG,
              status: 'PENDING',
            } as any);

            const saved = await this.mtp10Repo.save(warning);
            warnings.push(saved);
          }
        }
      }
    }

    return warnings;
  }
}

// Helper for TypeORM NotNull (would need proper import)
function NotNull() {
  return { $notNull: true };
}
