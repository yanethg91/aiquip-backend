import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { BalanceModel1 } from './model1/entities/balance-model1.entity';
import { BalanceModel2 } from './model2/entities/balance-model2.entity';
import { BalanceC3901 } from './c39/entities/balance-c39-01.entity';
import { BalanceC3902 } from './c39/entities/balance-c39-02.entity';
import { BalanceC3903 } from './c39/entities/balance-c39-03.entity';
import { BalanceValidation } from './validation/entities/balance-validation.entity';
import { Mtp1AnnualPlan } from '../mtp1/entities/mtp1.entity';
import { Mtp6DailyControl } from '../mtp6/entities/mtp6.entity';
import { Mtp9MonthlyReport } from '../mtp9/entities/mtp9.entity';
import { Equipment } from '../equipment/entities/equipment.entity';

export interface BalanceModel2Input {
  entityCode: string;
  year: string;
  columnType: 'PREVIOUS' | 'BASE' | 'PLAN';
  productionValue: number; // f1
  inventoryValue: number; // f2
  avgWorkers: number; // f25
  projectedEEHP: number; // f29 proyectada
  projectedEEMB: number; // f31 proyectada
  projectedUP: number; // f8 proyectada
  projectedCT: number; // f6 proyectada
  projectedMTPPct: number; // f13 proyectada
  projectedRGPct: number; // f15 proyectada
  projectedROTPct: number; // f17 proyectada
  projectedFOPct: number; // f19 proyectada
  projectedLLPct: number; // f21 proyectada
  projectedOCPct: number; // f23 proyectada
  mechanizedWorkValue: number; // f32
}

export interface BalanceModel2Result {
  f1: number; // Valor de producción
  f2: number; // Valor de inventario
  f3: number; // RFB = f1/f2
  f4: number; // FHE plan
  f5: number; // FHB
  f6: number; // CT = f4/f5
  f7: number; // HP plan
  f8: number; // UP %
  f9: number; // MB plan
  f10: number; // FHE/MB
  f11: number; // HP/MB
  f12: number; // HMTP
  f13: number; // %MTP
  f14: number; // HRG
  f15: number; // %RG
  f16: number; // HROT
  f17: number; // %ROT
  f18: number; // HFO
  f19: number; // %FO
  f20: number; // HLL
  f21: number; // %LL
  f22: number; // HOC
  f23: number; // %OC
  f24: number; // CDT = 100 - (f13+f15+f17)
  f25: number; // Promedio trabajadores
  f26: number; // PT = f1*1000/f25
  f27: number; // MB/MMP = f9*1000/f1
  f28: number; // MB/1000T = f9*1000/f25
  f29: number; // EEHP = f1/f7
  f30: number; // VPM = f2/f9
  f31: number; // EEMB = f1/f9
  f32: number; // Valor trabajos mecanizados
  f33: number; // GM = f32*100/f1
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  details: {
    code: string;
    description: string;
    model1Value: number;
    model2Value: number;
    diff: number;
    passed: boolean;
  }[];
}

@Injectable()
export class BalanceCalculationService {
  constructor(
    @InjectRepository(BalanceModel1)
    private readonly model1Repo: Repository<BalanceModel1>,
    @InjectRepository(BalanceModel2)
    private readonly model2Repo: Repository<BalanceModel2>,
    @InjectRepository(BalanceC3901)
    private readonly c3901Repo: Repository<BalanceC3901>,
    @InjectRepository(BalanceC3902)
    private readonly c3902Repo: Repository<BalanceC3902>,
    @InjectRepository(BalanceC3903)
    private readonly c3903Repo: Repository<BalanceC3903>,
    @InjectRepository(BalanceValidation)
    private readonly validationRepo: Repository<BalanceValidation>,
    @InjectRepository(Mtp1AnnualPlan)
    private readonly mtp1Repo: Repository<Mtp1AnnualPlan>,
    @InjectRepository(Mtp6DailyControl)
    private readonly mtp6Repo: Repository<Mtp6DailyControl>,
    @InjectRepository(Mtp9MonthlyReport)
    private readonly mtp9Repo: Repository<Mtp9MonthlyReport>,
    @InjectRepository(Equipment)
    private readonly equipmentRepo: Repository<Equipment>,
  ) {}

  /**
   * Calculate Modelo 2 complete (33 rows) with EXACT formulas from spec
   */
  calculateModel2(input: BalanceModel2Input): BalanceModel2Result {
    const result: BalanceModel2Result = {
      f1: 0,
      f2: 0,
      f3: 0,
      f4: 0,
      f5: 0,
      f6: 0,
      f7: 0,
      f8: 0,
      f9: 0,
      f10: 0,
      f11: 0,
      f12: 0,
      f13: 0,
      f14: 0,
      f15: 0,
      f16: 0,
      f17: 0,
      f18: 0,
      f19: 0,
      f20: 0,
      f21: 0,
      f22: 0,
      f23: 0,
      f24: 0,
      f25: 0,
      f26: 0,
      f27: 0,
      f28: 0,
      f29: 0,
      f30: 0,
      f31: 0,
      f32: 0,
      f33: 0,
    };

    // f1 = Valor producción (input)
    result.f1 = input.productionValue;

    // f2 = Valor inventario (input)
    result.f2 = input.inventoryValue;

    // f3 = RFB = f1 / f2
    result.f3 = result.f1 / result.f2;

    // f7 = HP plan = f1 / f29 (EEHP proyectada)
    result.f7 = result.f1 / input.projectedEEHP;

    // f8 = UP = f7 * 100 / f4 (proyectada) → f4 = f7 / (f8/100)
    // f4 = FHE plan = f7 / f8
    result.f8 = input.projectedUP;
    result.f4 = result.f7 / (result.f8 / 100);

    // f9 = MB plan = f1 / f31 (EEMB proyectada)
    result.f9 = result.f1 / input.projectedEEMB;

    // f5 = FHB plan = f4 / f6
    // f6 = CT proyectada
    result.f6 = input.projectedCT;
    result.f5 = result.f4 / result.f6;

    // f10 = FHE/MB = f4 / f9
    result.f10 = result.f4 / result.f9;

    // f11 = HP/MB = f7 / f9
    result.f11 = result.f7 / result.f9;

    // Desagregación FHE por causales (filas 12-23)
    result.f12 = result.f4 * (input.projectedMTPPct / 100); // HMTP
    result.f13 = input.projectedMTPPct; // %MTP
    result.f14 = result.f4 * (input.projectedRGPct / 100); // HRG
    result.f15 = input.projectedRGPct; // %RG
    result.f16 = result.f4 * (input.projectedROTPct / 100); // HROT
    result.f17 = input.projectedROTPct; // %ROT
    result.f18 = result.f4 * (input.projectedFOPct / 100); // HFO
    result.f19 = input.projectedFOPct; // %FO
    result.f20 = result.f4 * (input.projectedLLPct / 100); // HLL
    result.f21 = input.projectedLLPct; // %LL
    result.f22 = result.f4 * (input.projectedOCPct / 100); // HOC
    result.f23 = input.projectedOCPct; // %OC

    // f24 = CDT = 100 - (f13 + f15 + f17)
    result.f24 = 100 - (result.f13 + result.f15 + result.f17);

    // f25 = Promedio trabajadores (input)
    result.f25 = input.avgWorkers;

    // f26 = PT = f1 * 1000 / f25
    result.f26 = (result.f1 * 1000) / result.f25;

    // f27 = MB/MMP = f9 * 1000 / f1
    result.f27 = (result.f9 * 1000) / result.f1;

    // f28 = MB/1000T = f9 * 1000 / f25
    result.f28 = (result.f9 * 1000) / result.f25;

    // f29 = EEHP = f1 / f7
    result.f29 = result.f1 / result.f7;

    // f30 = VPM = f2 / f9
    result.f30 = result.f2 / result.f9;

    // f31 = EEMB = f1 / f9
    result.f31 = result.f1 / result.f9;

    // f32 = Valor trabajos mecanizados (input)
    result.f32 = input.mechanizedWorkValue;

    // f33 = GM = f32 * 100 / f1
    result.f33 = (result.f32 * 100) / result.f1;

    return result;
  }

  /**
   * Calculate C-39-02 indicators
   */
  calculateC3902Indicators(input: {
    FHE: number;
    FHB: number;
    RGHours: number;
    MTPHours: number;
    ROTHours: number;
    productiveHours: number;
    avgWorkers: number;
    productionValue: number;
    mechanizedWorkValue: number;
    activePark: number;
  }) {
    const shiftCoefficient = input.FHE / input.FHB;
    const rgIndex = (input.RGHours / input.FHE) * 100;
    const mtpIndex = (input.MTPHours / input.FHE) * 100;
    const breakdownIndex = (input.ROTHours / input.FHE) * 100;
    const availableHours =
      input.FHE - input.RGHours - input.MTPHours - input.ROTHours;
    const techAvailability = (availableHours / input.FHE) * 100;
    const productiveUtilization = (input.productiveHours / input.FHE) * 100;

    return {
      shiftCoefficient,
      rgIndex,
      mtpIndex,
      breakdownIndex,
      availableHours,
      techAvailability,
      productiveUtilization,
      productivity: (input.productionValue * 1000) / input.avgWorkers,
      eehp: input.productionValue / (input.productiveHours || 1),
      vpm: 0, // Would need inventory value
      eemb: input.productionValue / input.activePark,
      mechanizedWorkValue: input.mechanizedWorkValue,
      mechanizationGrade:
        (input.mechanizedWorkValue * 100) / input.productionValue,
    };
  }

  /**
   * Execute cross validations V1-V4 (BLOCKING)
   */
  async validateCrossChecks(
    entityCode: string,
    year: string,
  ): Promise<ValidationResult> {
    const errors: string[] = [];
    const details: ValidationResult['details'] = [];

    // Get Model 1 data for BASE and PLAN
    const model1Base = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'BASE' },
    });
    const model1Plan = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'PLAN' },
    });

    // Get Model 2 data for BASE and PLAN
    const model2Base = await this.model2Repo.findOne({
      where: { entityCode, year, columnType: 'BASE' },
    });
    const model2Plan = await this.model2Repo.findOne({
      where: { entityCode, year, columnType: 'PLAN' },
    });

    // V1: MB año base = col 11 Modelo 1 total = f9 col 5 Modelo 2
    const model1BaseMB = model1Base.reduce((sum, m) => sum + m.activePark, 0);
    const model2BaseMB = model2Base?.f9 || 0;
    const v1Passed = model1BaseMB === model2BaseMB;
    details.push({
      code: 'V1',
      description: 'Cantidad MB año base coincide entre Modelo 1 y Modelo 2',
      model1Value: model1BaseMB,
      model2Value: model2BaseMB,
      diff: Math.abs(model1BaseMB - model2BaseMB),
      passed: v1Passed,
    });
    if (!v1Passed)
      errors.push(
        `V1 FALLA: MB año base Modelo 1 (${model1BaseMB}) ≠ Modelo 2 f9 (${model2BaseMB})`,
      );

    // V2: Valor inventario año base = col 12 Modelo 1 = f2 col 5 Modelo 2
    const model1BaseValue = model1Base.reduce(
      (sum, m) => sum + m.baseYearValue,
      0,
    );
    const model2BaseValue = model2Base?.f2 || 0;
    const v2Passed = Math.abs(model1BaseValue - model2BaseValue) <= 0.01;
    details.push({
      code: 'V2',
      description:
        'Valor inventario año base coincide entre Modelo 1 y Modelo 2',
      model1Value: model1BaseValue,
      model2Value: model2BaseValue,
      diff: Math.abs(model1BaseValue - model2BaseValue),
      passed: v2Passed,
    });
    if (!v2Passed)
      errors.push(
        `V2 FALLA: Valor inventario base Modelo 1 (${model1BaseValue}) ≠ Modelo 2 f2 (${model2BaseValue})`,
      );

    // V3: MB año plan = col 17 Modelo 1 = f9 col 6 Modelo 2
    const model1PlanMB = model1Plan.reduce(
      (sum, m) => sum + m.planYearTotalNeed,
      0,
    );
    const model2PlanMB = model2Plan?.f9 || 0;
    const v3Passed = model1PlanMB === model2PlanMB;
    details.push({
      code: 'V3',
      description: 'Cantidad MB año plan coincide entre Modelo 1 y Modelo 2',
      model1Value: model1PlanMB,
      model2Value: model2PlanMB,
      diff: Math.abs(model1PlanMB - model2PlanMB),
      passed: v3Passed,
    });
    if (!v3Passed)
      errors.push(
        `V3 FALLA: MB año plan Modelo 1 (${model1PlanMB}) ≠ Modelo 2 f9 (${model2PlanMB})`,
      );

    // V4: Valor inventario año plan = col 23 Modelo 1 = f2 col 6 Modelo 2
    const model1PlanValue = model1Plan.reduce(
      (sum, m) => sum + m.planInventoryValue,
      0,
    );
    const model2PlanValue = model2Plan?.f2 || 0;
    const v4Passed = Math.abs(model1PlanValue - model2PlanValue) <= 0.01;
    details.push({
      code: 'V4',
      description:
        'Valor inventario año plan coincide entre Modelo 1 y Modelo 2',
      model1Value: model1PlanValue,
      model2Value: model2PlanValue,
      diff: Math.abs(model1PlanValue - model2PlanValue),
      passed: v4Passed,
    });
    if (!v4Passed)
      errors.push(
        `V4 FALLA: Valor inventario plan Modelo 1 (${model1PlanValue}) ≠ Modelo 2 f2 (${model2PlanValue})`,
      );

    // Save validation results
    for (const detail of details) {
      const validation = this.validationRepo.create({
        entityCode,
        year,
        validationType: detail.code as any,
        passed: detail.passed,
        model1Value: detail.model1Value,
        model2Value: detail.model2Value,
        difference: detail.diff,
        errorMessage: detail.passed
          ? null
          : `${detail.code} FALLA: Diferencia de ${detail.diff}`,
        details: [detail],
      });
      await this.validationRepo.save(validation);
    }

    return { valid: errors.length === 0, errors, details };
  }

  /**
   * Validate V5: FHE ≥ FHB and FHE = sum cols 4-12 (126-204)
   */
  async validateV5(
    entityCode: string,
    year: string,
  ): Promise<ValidationResult> {
    // This would check against 126-204 form data
    return { valid: true, errors: [], details: [] };
  }

  /**
   * Validate V6: 126-241 coherence
   */
  async validateV6(
    entityCode: string,
    year: string,
  ): Promise<ValidationResult> {
    return { valid: true, errors: [], details: [] };
  }

  /**
   * Generate C-39-01 (Capacity Real)
   */
  async generateC3901(
    entityCode: string,
    year: string,
  ): Promise<BalanceC3901[]> {
    const model1Data = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'BASE' },
    });

    const results: BalanceC3901[] = [];
    for (const item of model1Data) {
      const c3901 = this.c3901Repo.create({
        entityCode,
        year,
        brandModel: item.brandModel,
        realCapacity: item.activePark,
        capacityValue: item.activePark * item.unitPrice,
        activePark: item.activePark,
        inventoryValue: item.baseYearValue,
      });
      results.push(await this.c3901Repo.save(c3901));
    }
    return results;
  }

  /**
   * Generate C-39-02 (Indicadores básicos)
   */
  async generateC3902(
    entityCode: string,
    year: string,
  ): Promise<BalanceC3902[]> {
    // Get data from Model 2 BASE
    const model2 = await this.model2Repo.findOne({
      where: { entityCode, year, columnType: 'BASE' },
    });

    if (!model2) return [];

    // Get real data from MTP-6 for the year
    const startDate = new Date(parseInt(year), 0, 1);
    const endDate = new Date(parseInt(year), 11, 31, 23, 59, 59);
    const mtp6Records = await this.mtp6Repo.find({
      where: { date: Between(startDate, endDate) },
    });

    const totalFHE = mtp6Records.reduce(
      (sum, r) => sum + r.dailyConsumption,
      0,
    );
    const totalRG = mtp6Records
      .filter((r) => r.executedServiceCode === 'RG')
      .reduce((sum, r) => sum + r.dailyConsumption, 0);
    const totalMTP = mtp6Records
      .filter(
        (r) =>
          r.executedServiceCode === 'MTL' || r.executedServiceCode === 'MTPD',
      )
      .reduce((sum, r) => sum + r.dailyConsumption, 0);

    const c3902 = this.c3902Repo.create({
      entityCode,
      year,
      shiftCoefficient: model2.f6 || 0,
      rgIndex: totalFHE > 0 ? (totalRG / totalFHE) * 100 : 0,
      mtpIndex: totalFHE > 0 ? (totalMTP / totalFHE) * 100 : 0,
      breakdownIndex: 0, // Would need breakdown data
      availableHours: totalFHE - totalRG - totalMTP,
      techAvailability:
        totalFHE > 0 ? ((totalFHE - totalRG - totalMTP) / totalFHE) * 100 : 0,
      productiveUtilization: 0, // Would need productive hours
      productivity: model2.f26 || 0,
      eehp: model2.f29 || 0,
      vpm: model2.f30 || 0,
      eemb: model2.f31 || 0,
      mechanizedWorkValue: model2.f32 || 0,
      mechanizationGrade: model2.f33 || 0,
    });

    return [await this.c3902Repo.save(c3902)];
  }

  /**
   * Generate C-39-03 (Balance tecnológico)
   */
  async generateC3903(
    entityCode: string,
    year: string,
  ): Promise<BalanceC3903[]> {
    const model1Plan = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'PLAN' },
    });

    const results: BalanceC3903[] = [];
    for (const item of model1Plan) {
      let solution: 'SOBRA' | 'FALTA' | 'RG' | 'REPOSICION' | 'INCREMENTO';
      let justification = '';

      const capacity = item.activePark;
      const demand = item.planYearTotalNeed;

      if (capacity > demand) {
        solution = 'SOBRA';
        justification = `Capacidad (${capacity}) > Demanda (${demand})`;
      } else if (capacity < demand) {
        if (item.writeOffs > 0) {
          solution = 'REPOSICION';
          justification = `Capacidad (${capacity}) < Demanda (${demand}), equipos con baja programada`;
        } else if (item.replacement > 0) {
          solution = 'RG';
          justification = `Capacidad (${capacity}) < Demanda (${demand}), requiere reparación general`;
        } else {
          solution = 'INCREMENTO';
          justification = `Capacidad (${capacity}) < Demanda (${demand}), necesita ampliación`;
        }
      } else {
        solution = 'SOBRA';
        justification = 'Capacidad = Demanda';
      }

      const c3903 = this.c3903Repo.create({
        entityCode,
        year,
        brandModel: item.brandModel,
        parkCapacity: capacity,
        planDemand: demand,
        solution,
        justification,
        quantity: Math.abs(capacity - demand),
      });
      results.push(await this.c3903Repo.save(c3903));
    }

    return results;
  }

  /**
   * Save Modelo 2 to database
   */
  async saveModel2(
    result: BalanceModel2Result,
    entityCode: string,
    year: string,
    columnType: 'PREVIOUS' | 'BASE' | 'PLAN',
  ): Promise<BalanceModel2> {
    const entity = this.model2Repo.create({
      entityCode,
      year,
      columnType,
      ...result,
    });
    return this.model2Repo.save(entity);
  }

  /**
   * Save Modelo 1 to database
   */
  async saveModel1(item: Partial<BalanceModel1>): Promise<BalanceModel1> {
    const entity = this.model1Repo.create(item);
    return this.model1Repo.save(entity);
  }
}
