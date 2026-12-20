import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  BalanceValidation,
  ValidationResult,
  ValidationDetail,
} from './entities/balance-validation.entity';
import { BalanceModel1 } from '../model1/entities/balance-model1.entity';
import { BalanceModel2 } from '../model2/entities/balance-model2.entity';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';

@Injectable()
export class BalanceValidationService {
  constructor(
    @InjectRepository(BalanceValidation)
    private readonly validationRepo: Repository<BalanceValidation>,
    @InjectRepository(BalanceModel1)
    private readonly model1Repo: Repository<BalanceModel1>,
    @InjectRepository(BalanceModel2)
    private readonly model2Repo: Repository<BalanceModel2>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async validateCrossChecks(
    entityCode: string,
    year: string,
  ): Promise<ValidationResult> {
    const errors: string[] = [];
    const details: ValidationDetail[] = [];

    const model1Base = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'BASE' },
    });
    const model1Plan = await this.model1Repo.find({
      where: { entityCode, year, periodType: 'PLAN' },
    });

    const model2Base = await this.model2Repo.findOne({
      where: { entityCode, year, columnType: 'BASE' },
    });
    const model2Plan = await this.model2Repo.findOne({
      where: { entityCode, year, columnType: 'PLAN' },
    });

    // V1
    const model1BaseMB = model1Base.reduce((sum, m) => sum + m.activePark, 0);
    const model2BaseMB = model2Base?.f9 || 0;
    const v1Passed = model1BaseMB === model2BaseMB;
    details.push({
      code: 'V1',
      description:
        'Cantidad MB año base coincide entre Modelo 1 (col 11) y Modelo 2 (f9 col 5)',
      model1Value: model1BaseMB,
      model2Value: model2BaseMB,
      diff: Math.abs(model1BaseMB - model2BaseMB),
      passed: v1Passed,
    });
    if (!v1Passed)
      errors.push(
        `V1 FALLA: MB año base Modelo 1 (${model1BaseMB}) ≠ Modelo 2 f9 (${model2BaseMB})`,
      );

    // V2
    const model1BaseValue = model1Base.reduce(
      (sum, m) => sum + m.baseYearValue,
      0,
    );
    const model2BaseValue = model2Base?.f2 || 0;
    const v2Passed = Math.abs(model1BaseValue - model2BaseValue) <= 0.01;
    details.push({
      code: 'V2',
      description:
        'Valor inventario año base coincide entre Modelo 1 (col 12) y Modelo 2 (f2 col 5)',
      model1Value: model1BaseValue,
      model2Value: model2BaseValue,
      diff: Math.abs(model1BaseValue - model2BaseValue),
      passed: v2Passed,
    });
    if (!v2Passed)
      errors.push(
        `V2 FALLA: Valor inventario base Modelo 1 (${model1BaseValue}) ≠ Modelo 2 f2 (${model2BaseValue})`,
      );

    // V3
    const model1PlanMB = model1Plan.reduce(
      (sum, m) => sum + m.planYearTotalNeed,
      0,
    );
    const model2PlanMB = model2Plan?.f9 || 0;
    const v3Passed = model1PlanMB === model2PlanMB;
    details.push({
      code: 'V3',
      description:
        'Cantidad MB año plan coincide entre Modelo 1 (col 17) y Modelo 2 (f9 col 6)',
      model1Value: model1PlanMB,
      model2Value: model2PlanMB,
      diff: Math.abs(model1PlanMB - model2PlanMB),
      passed: v3Passed,
    });
    if (!v3Passed)
      errors.push(
        `V3 FALLA: MB año plan Modelo 1 (${model1PlanMB}) ≠ Modelo 2 f9 (${model2PlanMB})`,
      );

    // V4
    const model1PlanValue = model1Plan.reduce(
      (sum, m) => sum + m.planInventoryValue,
      0,
    );
    const model2PlanValue = model2Plan?.f2 || 0;
    const v4Passed = Math.abs(model1PlanValue - model2PlanValue) <= 0.01;
    details.push({
      code: 'V4',
      description:
        'Valor inventario año plan coincide entre Modelo 1 (col 23) y Modelo 2 (f2 col 6)',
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

  async getValidations(entityCode: string, year: string) {
    return this.validationRepo.find({
      where: { entityCode, year },
      order: { validationType: 'ASC' },
    });
  }
}
