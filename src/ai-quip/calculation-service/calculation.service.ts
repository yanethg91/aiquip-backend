import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LaborCostRule } from '../labor-cost-rule/entities/labor-cost-rule.entity';
import { SocialChargeRule } from '../social-charge-rule/entities/social-charge-rule.entity';
import { TaxRule } from '../tax-rule/entities/tax-rule.entity';
import { RepairRule } from '../repair-rule/entities/repair-rule.entity';
import { FuelCostRule } from '../fuel-cost-rule/entities/fuel-cost-rule.entity';
import { OilCostRule } from '../oil-cost-rule/entities/oil-cost-rule.entity';
import { GreaseCostRule } from '../grease-cost-rule/entities/grease-cost-rule.entity';
import { DepreciationRule } from '../depreciation-rule/entities/depreciation-rule.entity';
import { CapitalCostRule } from '../capital-cost-rule/entities/capital-cost-rule.entity';
import { ProfitRule } from '../profit-rule/entities/profit-rule.entity';
import { Equipment } from '../equipment/entities/equipment.entity';
import { EquipmentClassifier } from '../equipment-classifier/entities/equipment-classifier.entity';
import { EquipmentEngine } from '../equipment-content/equipment-engine/entities/equipment-engine.entity';
import { FuelConsumption } from '../fuel-consumption/entities/fuel-consumption.entity';
import { OilConsumptionTable } from '../oil-consumption/entities/oil-consumption-table.entity';
import { OilConsumptionRange } from '../oil-consumption/entities/oil-consumption-range.entity';
import { GreaseConsumption } from '../grease-consumption/entities/grease-consumption.entity';
import {
  HourlyRateCalculationInput,
  HourlyRateCalculationResult,
  HourlyRateCalculationDetail,
  PartidaCalculationResult,
  SubtotalesType,
  NomencladorRef,
  ManualOverrideInput,
  PartidaOrigenEnum,
} from './dto/calculation.dto';

interface PartidaDefinition {
  grupo: number;
  numero: number;
  nombre: string;
  formula: string;
  origenDefault: PartidaOrigenEnum;
  editable: boolean;
  getValorDato1: (ctx: CalculationContext) => number | undefined;
  getValorDato2: (ctx: CalculationContext) => number | undefined;
  getImporteHora: (ctx: CalculationContext) => number;
  getNomencladorRef: (ctx: CalculationContext) => NomencladorRef | undefined;
}

interface CalculationContext {
  // Costos calculados
  laborCostPerHour: number;
  socialChargeCostPerHour: number;
  taxCostPerHour: number;
  repairCostPerHour: number;
  fuelCostPerHour: number;
  oilCostPerHour: number;
  greaseCostPerHour: number;
  depreciationCostPerHour: number;
  capitalCostPerHour: number;
  profitPerHour: number;
  utilidad: number;
  // Subtotales
  subtotalPosesion: number;
  subtotalOperacion: number;
  subtotalMantenimiento: number;
  subtotalEspecial: number;
  subtotalManoDeObra: number;
  costoDirecto: number;
  gastosIndirectos: number;
  costoParada: number;
  // Inputs
  input: HourlyRateCalculationInput;
  // Reglas resueltas
  rules: ResolvedRules;
  // Nomencladores
  nomencladores: ResolvedNomencladores;
  // Overrides manuales
  overrides: Map<number, ManualOverrideInput>;
}

interface ResolvedRules {
  laborCostRule?: LaborCostRule;
  socialChargeRule?: SocialChargeRule;
  taxRule?: TaxRule;
  repairRule?: RepairRule;
  fuelCostRule?: FuelCostRule;
  oilCostRule?: OilCostRule;
  greaseCostRule?: GreaseCostRule;
  depreciationRule?: DepreciationRule;
  capitalCostRule?: CapitalCostRule;
  profitRule?: ProfitRule;
}

interface ResolvedNomencladores {
  fuel?: {
    consumoHora: number;
    precioUnitario: number;
    nombre: string;
    id: string;
    um: string;
  };
  oil?: {
    consumoHora: number;
    precioUnitario: number;
    nombre: string;
    id: string;
    um: string;
  };
  grease?: {
    consumoHora: number;
    precioUnitario: number;
    nombre: string;
    id: string;
    um: string;
  };
}

@Injectable()
export class CalculationService {
  constructor(
    @InjectRepository(LaborCostRule)
    private laborCostRuleRepository: Repository<LaborCostRule>,
    @InjectRepository(SocialChargeRule)
    private socialChargeRuleRepository: Repository<SocialChargeRule>,
    @InjectRepository(TaxRule)
    private taxRuleRepository: Repository<TaxRule>,
    @InjectRepository(RepairRule)
    private repairRuleRepository: Repository<RepairRule>,
    @InjectRepository(FuelCostRule)
    private fuelCostRuleRepository: Repository<FuelCostRule>,
    @InjectRepository(OilCostRule)
    private oilCostRuleRepository: Repository<OilCostRule>,
    @InjectRepository(GreaseCostRule)
    private greaseCostRuleRepository: Repository<GreaseCostRule>,
    @InjectRepository(DepreciationRule)
    private depreciationRuleRepository: Repository<DepreciationRule>,
    @InjectRepository(CapitalCostRule)
    private capitalCostRuleRepository: Repository<CapitalCostRule>,
    @InjectRepository(ProfitRule)
    private profitRuleRepository: Repository<ProfitRule>,
    @InjectRepository(Equipment)
    private equipmentRepository: Repository<Equipment>,
    @InjectRepository(EquipmentClassifier)
    private equipmentClassifierRepository: Repository<EquipmentClassifier>,
    @InjectRepository(EquipmentEngine)
    private equipmentEngineRepository: Repository<EquipmentEngine>,
    @InjectRepository(FuelConsumption)
    private fuelConsumptionRepository: Repository<FuelConsumption>,
    @InjectRepository(OilConsumptionTable)
    private oilConsumptionRepository: Repository<OilConsumptionTable>,
    @InjectRepository(OilConsumptionRange)
    private oilConsumptionRangeRepository: Repository<OilConsumptionRange>,
    @InjectRepository(GreaseConsumption)
    private greaseConsumptionRepository: Repository<GreaseConsumption>,
  ) {}

  /**
   * Calcula la tarifa horaria basada en las reglas PRECONS II (21 partidas, 6 grupos).
   * Retorna estructura completa con partidas, subtotales y detalles.
   */
  async calculateHourlyRate(
    input: HourlyRateCalculationInput,
  ): Promise<HourlyRateCalculationResult> {
    // 1. Resolver reglas y nomencladores
    const rules = await this.resolveRules(input);
    const nomencladores = await this.resolveNomencladores(input);
    const overrides = new Map(
      input.manualOverrides?.map((o) => [o.partidaNumero, o]) || [],
    );

    // 2. Calcular costos base (10 componentes)
    const ctx = await this.calculateBaseCosts(input, rules, nomencladores);

    // 3. Construir 21 partidas PRECONS II
    const partidas = this.buildPartidas(ctx, overrides);

    // 4. Calcular subtotales
    const subtotales = this.calculateSubtotales(partidas, ctx);

    // 5. Total final
    const totalHourlyRate =
      subtotales.costoDirecto +
      subtotales.gastosIndirectos +
      subtotales.utilidad +
      subtotales.costoParada;

    // 6. Detalles legacy (compatibilidad)
    const calculationDetails = this.buildLegacyDetails(ctx, rules);

    return {
      laborCostPerHour: ctx.laborCostPerHour,
      socialChargeCostPerHour: ctx.socialChargeCostPerHour,
      taxCostPerHour: ctx.taxCostPerHour,
      repairCostPerHour: ctx.repairCostPerHour,
      fuelCostPerHour: ctx.fuelCostPerHour,
      oilCostPerHour: ctx.oilCostPerHour,
      greaseCostPerHour: ctx.greaseCostPerHour,
      depreciationCostPerHour: ctx.depreciationCostPerHour,
      capitalCostPerHour: ctx.capitalCostPerHour,
      profitPerHour: ctx.profitPerHour,
      totalHourlyRate,
      calculationDetails,
      partidas,
      subtotales,
    };
  }

  private async resolveRules(
    input: HourlyRateCalculationInput,
  ): Promise<ResolvedRules> {
    const rules: ResolvedRules = {};
    if (input.laborCostRuleId)
      rules.laborCostRule = await this.laborCostRuleRepository.findOne({
        where: { id: input.laborCostRuleId },
      });
    if (input.socialChargeRuleId)
      rules.socialChargeRule = await this.socialChargeRuleRepository.findOne({
        where: { id: input.socialChargeRuleId },
      });
    if (input.taxRuleId)
      rules.taxRule = await this.taxRuleRepository.findOne({
        where: { id: input.taxRuleId },
      });
    if (input.repairRuleId)
      rules.repairRule = await this.repairRuleRepository.findOne({
        where: { id: input.repairRuleId },
      });
    if (input.fuelCostRuleId)
      rules.fuelCostRule = await this.fuelCostRuleRepository.findOne({
        where: { id: input.fuelCostRuleId },
      });
    if (input.oilCostRuleId)
      rules.oilCostRule = await this.oilCostRuleRepository.findOne({
        where: { id: input.oilCostRuleId },
      });
    if (input.greaseCostRuleId)
      rules.greaseCostRule = await this.greaseCostRuleRepository.findOne({
        where: { id: input.greaseCostRuleId },
      });
    if (input.depreciationRuleId)
      rules.depreciationRule = await this.depreciationRuleRepository.findOne({
        where: { id: input.depreciationRuleId },
      });
    if (input.capitalCostRuleId)
      rules.capitalCostRule = await this.capitalCostRuleRepository.findOne({
        where: { id: input.capitalCostRuleId },
      });
    if (input.profitRuleId)
      rules.profitRule = await this.profitRuleRepository.findOne({
        where: { id: input.profitRuleId },
      });
    return rules;
  }

  private async resolveNomencladores(
    input: HourlyRateCalculationInput,
  ): Promise<ResolvedNomencladores> {
    // Obtener equipo con classifier y equipmentType
    const equipment = await this.equipmentRepository.findOne({
      where: { id: input.equipmentId },
      relations: ['classifier', 'classifier.equipmentType', 'equipmentEngine'],
    });

    if (!equipment) {
      return {};
    }

    // Obtener tipo de equipo desde classifier
    const equipmentType = equipment.classifier?.equipmentType?.name || '';
    const period = input.period || new Date().getFullYear().toString();
    const powerKw = equipment.equipmentEngine?.[0]?.power || 0;

    const nomencladores: ResolvedNomencladores = {};

    // Combustible
    const fuelConsumption = await this.fuelConsumptionRepository.findOne({
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    });
    if (fuelConsumption) {
      nomencladores.fuel = {
        consumoHora: fuelConsumption.consumptionValue || 0,
        precioUnitario: 0, // No hay precio en esta entidad
        nombre: fuelConsumption.description || 'Combustible',
        id: fuelConsumption.id,
        um: 'L/h',
      };
    }

    // Aceite - buscar tabla por tipo de equipo y rango de potencia
    const oilTable = await this.oilConsumptionRepository
      .createQueryBuilder('oct')
      .leftJoinAndSelect('oct.ranges', 'ranges')
      .where('oct.name ILIKE :equipmentType', {
        equipmentType: `%${equipmentType}%`,
      })
      .andWhere(
        'ranges.powerInferior <= :power AND ranges.powerSuperior >= :power',
        { power: powerKw },
      )
      .getOne();

    if (oilTable?.ranges?.[0]) {
      nomencladores.oil = {
        consumoHora: oilTable.ranges[0].consumptionValue || 0,
        precioUnitario: 0, // No hay precio en esta entidad
        nombre: oilTable.name || 'Aceite',
        id: oilTable.id,
        um: 'L/h',
      };
    }

    // Grasa - buscar por tipo de equipo
    const greaseConsumption = await this.greaseConsumptionRepository.findOne({
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    });
    if (greaseConsumption) {
      // Seleccionar consumo según potencia
      let consumoHora = 0;
      if (powerKw < 75) {
        // ~100 HP
        consumoHora = greaseConsumption.consumptionUnder100 || 0;
      } else if (powerKw < 112) {
        // ~150 HP
        consumoHora = greaseConsumption.consumption100to150 || 0;
      } else if (powerKw < 149) {
        // ~200 HP
        consumoHora = greaseConsumption.consumption150to200 || 0;
      } else {
        consumoHora = greaseConsumption.consumptionOver200 || 0;
      }

      nomencladores.grease = {
        consumoHora,
        precioUnitario: 0, // No hay precio en esta entidad
        nombre: 'Grasa',
        id: greaseConsumption.id,
        um: 'kg/h',
      };
    }

    return nomencladores;
  }

  private async calculateBaseCosts(
    input: HourlyRateCalculationInput,
    rules: ResolvedRules,
    nomencladores: ResolvedNomencladores,
  ): Promise<CalculationContext> {
    // 1. Mano de obra
    let laborCostPerHour = input.laborCostPerHour ?? 0;
    if (rules.laborCostRule) {
      laborCostPerHour = rules.laborCostRule.value;
    }

    // 2. Cargas sociales
    let socialChargeCostPerHour = input.socialChargeCostPerHour ?? 0;
    if (rules.socialChargeRule) {
      socialChargeCostPerHour =
        laborCostPerHour * (rules.socialChargeRule.percentage || 0);
    }

    // 3. Impuestos
    let taxCostPerHour = input.taxCostPerHour ?? 0;
    if (rules.taxRule) {
      taxCostPerHour = (rules.taxRule.annualAmount || 0) / input.annualHours;
    }

    // 4. Reparaciones
    let repairCostPerHour = input.repairCostPerHour ?? 0;
    if (rules.repairRule) {
      repairCostPerHour = rules.repairRule.coefficient || 0;
    }

    // 5. Combustible
    let fuelCostPerHour = input.fuelCostPerHour ?? 0;
    if (rules.fuelCostRule) {
      fuelCostPerHour =
        (rules.fuelCostRule.consumptionPerHour || 0) *
        (rules.fuelCostRule.pricePerUnit || 0);
    } else if (nomencladores.fuel) {
      // Si no hay regla, usar nomenclador pero el precio debe venir de somewhere
      fuelCostPerHour =
        nomencladores.fuel.consumoHora *
        (nomencladores.fuel.precioUnitario || 1.5); // default
    }

    // 6. Aceite
    let oilCostPerHour = input.oilCostPerHour ?? 0;
    if (rules.oilCostRule) {
      oilCostPerHour =
        (rules.oilCostRule.consumptionPerHour || 0) *
        (rules.oilCostRule.pricePerUnit || 0);
    } else if (nomencladores.oil) {
      oilCostPerHour =
        nomencladores.oil.consumoHora *
        (nomencladores.oil.precioUnitario || 3.2); // default
    }

    // 7. Grasa
    let greaseCostPerHour = input.greaseCostPerHour ?? 0;
    if (rules.greaseCostRule) {
      greaseCostPerHour =
        (rules.greaseCostRule.consumptionPerHour || 0) *
        (rules.greaseCostRule.pricePerUnit || 0);
    } else if (nomencladores.grease) {
      greaseCostPerHour =
        nomencladores.grease.consumoHora *
        (nomencladores.grease.precioUnitario || 5.8); // default
    }

    // 8. Depreciación
    let depreciationCostPerHour = input.depreciationCostPerHour ?? 0;
    if (rules.depreciationRule) {
      depreciationCostPerHour =
        input.annualHours > 0 &&
        (rules.depreciationRule.usefulLifeYears || 0) > 0
          ? 1 / (rules.depreciationRule.usefulLifeYears * input.annualHours)
          : 0;
    }

    // 9. Capital
    let capitalCostPerHour = input.capitalCostPerHour ?? 0;
    if (rules.capitalCostRule) {
      const equipmentValue = input.equipmentValue ?? 1;
      capitalCostPerHour =
        input.annualHours > 0
          ? (equipmentValue *
              (rules.capitalCostRule.annualInterestRate || 0) *
              (rules.capitalCostRule.financedPercentage || 0)) /
            input.annualHours
          : 0;
    }

    // 10. Utilidad (se calcula después del subtotal directo)
    const subtotalDirectoPreUtilidad =
      laborCostPerHour +
      socialChargeCostPerHour +
      taxCostPerHour +
      repairCostPerHour +
      fuelCostPerHour +
      oilCostPerHour +
      greaseCostPerHour +
      depreciationCostPerHour +
      capitalCostPerHour;

    let profitPerHour = input.profitPerHour ?? 0;
    if (rules.profitRule) {
      profitPerHour =
        subtotalDirectoPreUtilidad *
        ((rules.profitRule.profitMarginPercentage || 0) / 100);
    }

    const ctx: CalculationContext = {
      laborCostPerHour,
      socialChargeCostPerHour,
      taxCostPerHour,
      repairCostPerHour,
      fuelCostPerHour,
      oilCostPerHour,
      greaseCostPerHour,
      depreciationCostPerHour,
      capitalCostPerHour,
      profitPerHour,
      utilidad: profitPerHour,
      subtotalPosesion: 0,
      subtotalOperacion: 0,
      subtotalMantenimiento: 0,
      subtotalEspecial: 0,
      subtotalManoDeObra: 0,
      costoDirecto: 0,
      gastosIndirectos: 0,
      costoParada: 0,
      input,
      rules,
      nomencladores,
      overrides: new Map(),
    };

    return ctx;
  }

  private buildPartidas(
    ctx: CalculationContext,
    overrides: Map<number, ManualOverrideInput>,
  ): PartidaCalculationResult[] {
    const partidas: PartidaCalculationResult[] = [];

    // DEFINICIÓN DE LAS 21 PARTIDAS PRECONS II (basado en mockups)
    const defs: PartidaDefinition[] = [
      // GRUPO I: POSESIÓN (1-3)
      {
        grupo: 1,
        numero: 1,
        nombre: 'Depreciación',
        formula: '(VA - VR) / (VU × HAO)',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => ctx.input.equipmentValue,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.depreciationCostPerHour,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 1,
        numero: 2,
        nombre: 'Seguros',
        formula: 'VA × TasaSeguro / HAO',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => ctx.input.equipmentValue,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.taxCostPerHour,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 1,
        numero: 3,
        nombre: 'Impuestos',
        formula: 'VA × TasaImpuestos / HAO',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => ctx.input.equipmentValue,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.taxCostPerHour,
        getNomencladorRef: () => undefined,
      },
      // GRUPO II: OPERACIÓN (4-9)
      {
        grupo: 2,
        numero: 4,
        nombre: 'Combustible',
        formula: 'PotHP × FC × PrecioComb × FCarga',
        origenDefault: PartidaOrigenEnum.AUTO,
        editable: false,
        getValorDato1: () => ctx.nomencladores.fuel?.consumoHora,
        getValorDato2: () => ctx.nomencladores.fuel?.precioUnitario,
        getImporteHora: () => ctx.fuelCostPerHour,
        getNomencladorRef: () =>
          ctx.nomencladores.fuel
            ? {
                id: ctx.nomencladores.fuel.id,
                nombre: ctx.nomencladores.fuel.nombre,
                tipo: 'fuel',
                consumoHora: ctx.nomencladores.fuel.consumoHora,
                precioUnitario: ctx.nomencladores.fuel.precioUnitario,
                unidadMedida: ctx.nomencladores.fuel.um,
              }
            : undefined,
      },
      {
        grupo: 2,
        numero: 5,
        nombre: 'Aceite Hidráulico',
        formula: '(PotKW × 0.002 × PrecioLub) / 1000',
        origenDefault: PartidaOrigenEnum.AUTO,
        editable: false,
        getValorDato1: () => ctx.nomencladores.oil?.consumoHora,
        getValorDato2: () => ctx.nomencladores.oil?.precioUnitario,
        getImporteHora: () => ctx.oilCostPerHour,
        getNomencladorRef: () =>
          ctx.nomencladores.oil
            ? {
                id: ctx.nomencladores.oil.id,
                nombre: ctx.nomencladores.oil.nombre,
                tipo: 'lubricant',
                consumoHora: ctx.nomencladores.oil.consumoHora,
                precioUnitario: ctx.nomencladores.oil.precioUnitario,
                unidadMedida: ctx.nomencladores.oil.um,
              }
            : undefined,
      },
      {
        grupo: 2,
        numero: 6,
        nombre: 'Aceite de Transmisión',
        formula: '(PotKW × 0.001 × PrecioLub) / 1000',
        origenDefault: PartidaOrigenEnum.AUTO,
        editable: false,
        getValorDato1: () => ctx.nomencladores.oil?.consumoHora,
        getValorDato2: () => ctx.nomencladores.oil?.precioUnitario,
        getImporteHora: () => ctx.oilCostPerHour * 0.5,
        getNomencladorRef: () =>
          ctx.nomencladores.oil
            ? {
                id: ctx.nomencladores.oil.id,
                nombre: ctx.nomencladores.oil.nombre,
                tipo: 'lubricant',
                consumoHora: ctx.nomencladores.oil.consumoHora,
                precioUnitario: ctx.nomencladores.oil.precioUnitario,
                unidadMedida: ctx.nomencladores.oil.um,
              }
            : undefined,
      },
      {
        grupo: 2,
        numero: 7,
        nombre: 'Grasas',
        formula: 'ConsumoGrasa(PotHP, Tipo) × PrecioGrasa',
        origenDefault: PartidaOrigenEnum.AUTO,
        editable: false,
        getValorDato1: () => ctx.nomencladores.grease?.consumoHora,
        getValorDato2: () => ctx.nomencladores.grease?.precioUnitario,
        getImporteHora: () => ctx.greaseCostPerHour,
        getNomencladorRef: () =>
          ctx.nomencladores.grease
            ? {
                id: ctx.nomencladores.grease.id,
                nombre: ctx.nomencladores.grease.nombre,
                tipo: 'grease',
                consumoHora: ctx.nomencladores.grease.consumoHora,
                precioUnitario: ctx.nomencladores.grease.precioUnitario,
                unidadMedida: ctx.nomencladores.grease.um,
              }
            : undefined,
      },
      {
        grupo: 2,
        numero: 8,
        nombre: 'Filtros',
        formula: '% sobre Combustible (P4)',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0.05,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.fuelCostPerHour * 0.05,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 2,
        numero: 9,
        nombre: 'Neumáticos',
        formula: '(CantNeum × PrecioNeum × CantRep) / (VidUtilNeum × HAO)',
        origenDefault: PartidaOrigenEnum.MIX,
        editable: true,
        getValorDato1: () => 6,
        getValorDato2: () => undefined,
        getImporteHora: () => 0,
        getNomencladorRef: () => undefined,
      },
      // GRUPO III: MANTENIMIENTO (10-12)
      {
        grupo: 3,
        numero: 10,
        nombre: 'Repuestos',
        formula: '% de P4 (según GrupoMantenimiento)',
        origenDefault: PartidaOrigenEnum.MIX,
        editable: true,
        getValorDato1: () => 0.5,
        getValorDato2: () => 1.2,
        getImporteHora: () => ctx.fuelCostPerHour * 0.5 * 1.2,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 3,
        numero: 11,
        nombre: 'Mano de obra mantenimiento',
        formula: '% de P4 (según GrupoMantenimiento)',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => 0.3,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.fuelCostPerHour * 0.3,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 3,
        numero: 12,
        nombre: 'Insumos de mantenimiento',
        formula: '% de P11',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0.15,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.fuelCostPerHour * 0.3 * 0.15,
        getNomencladorRef: () => undefined,
      },
      // GRUPO IV: ESPECIAL (13-14)
      {
        grupo: 4,
        numero: 13,
        nombre: 'Gastos especiales',
        formula: 'Monto fijo mensual / HAO',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0,
        getValorDato2: () => undefined,
        getImporteHora: () => 0,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 4,
        numero: 14,
        nombre: 'Transporte del equipo',
        formula: 'Monto fijo mensual / HAO',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0,
        getValorDato2: () => undefined,
        getImporteHora: () => 0,
        getNomencladorRef: () => undefined,
      },
      // GRUPO V: MANO DE OBRA (15)
      {
        grupo: 5,
        numero: 15,
        nombre: 'Salario del operador',
        formula: 'SalarioMensual × (1 + %Utilidad) / HAO × (1 + %Parada)',
        origenDefault: PartidaOrigenEnum.MIX,
        editable: true,
        getValorDato1: () => ctx.laborCostPerHour,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.laborCostPerHour,
        getNomencladorRef: () => undefined,
      },
      // GRUPO VI: CÁLCULOS (16-21)
      {
        grupo: 6,
        numero: 16,
        nombre: 'Subtotal Posesión + Operación',
        formula: 'P1+P2+P3 + P4+P5+P6+P7+P8+P9',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => undefined,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.subtotalPosesion + ctx.subtotalOperacion,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 6,
        numero: 17,
        nombre: 'Subtotal Mantenimiento',
        formula: 'P10+P11+P12',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => undefined,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.subtotalMantenimiento,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 6,
        numero: 18,
        nombre: 'Costo total directo',
        formula: 'P16 + P17 + P13 + P14 + P15',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => undefined,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.costoDirecto,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 6,
        numero: 19,
        nombre: 'Gastos indirectos',
        formula: 'P18 × %GastosIndirectos',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0.05,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.gastosIndirectos,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 6,
        numero: 20,
        nombre: 'Utilidad',
        formula: '(P18 + P19) × %Utilidad',
        origenDefault: PartidaOrigenEnum.MANUAL,
        editable: true,
        getValorDato1: () => 0.1,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.utilidad,
        getNomencladorRef: () => undefined,
      },
      {
        grupo: 6,
        numero: 21,
        nombre: 'Costo por parada',
        formula: '(P18 + P19 + P20) × %Parada',
        origenDefault: PartidaOrigenEnum.CALC,
        editable: false,
        getValorDato1: () => 0.1,
        getValorDato2: () => undefined,
        getImporteHora: () => ctx.costoParada,
        getNomencladorRef: () => undefined,
      },
    ];

    for (const def of defs) {
      const override = overrides.get(def.numero);
      const importeHora = def.getImporteHora(ctx);
      let valorDato1 = def.getValorDato1(ctx);
      let valorDato2 = def.getValorDato2(ctx);
      let origen = def.origenDefault;
      let editable = def.editable;

      // Aplicar override manual
      if (override) {
        if (override.valorDato1 !== undefined) valorDato1 = override.valorDato1;
        if (override.valorDato2 !== undefined) valorDato2 = override.valorDato2;
        origen = PartidaOrigenEnum.MANUAL;
        editable = true;
      }

      partidas.push({
        grupo: def.grupo,
        numero: def.numero,
        nombre: def.nombre,
        formula: def.formula,
        origen,
        valorDato1,
        valorDato2,
        importeHora,
        editable,
        nomencladorRef: def.getNomencladorRef(ctx),
      });
    }

    // Actualizar subtotales en ctx para uso posterior
    ctx.subtotalPosesion = partidas
      .filter((p) => p.grupo === 1)
      .reduce((s, p) => s + p.importeHora, 0);
    ctx.subtotalOperacion = partidas
      .filter((p) => p.grupo === 2)
      .reduce((s, p) => s + p.importeHora, 0);
    ctx.subtotalMantenimiento = partidas
      .filter((p) => p.grupo === 3)
      .reduce((s, p) => s + p.importeHora, 0);
    ctx.subtotalEspecial = partidas
      .filter((p) => p.grupo === 4)
      .reduce((s, p) => s + p.importeHora, 0);
    ctx.subtotalManoDeObra = partidas
      .filter((p) => p.grupo === 5)
      .reduce((s, p) => s + p.importeHora, 0);
    ctx.costoDirecto =
      ctx.subtotalPosesion +
      ctx.subtotalOperacion +
      ctx.subtotalMantenimiento +
      ctx.subtotalEspecial +
      ctx.subtotalManoDeObra;
    ctx.gastosIndirectos = ctx.costoDirecto * 0.05;
    ctx.utilidad = (ctx.costoDirecto + ctx.gastosIndirectos) * 0.1;
    ctx.costoParada =
      (ctx.costoDirecto + ctx.gastosIndirectos + ctx.utilidad) * 0.1;

    return partidas;
  }

  private calculateSubtotales(
    partidas: PartidaCalculationResult[],
    ctx: CalculationContext,
  ): SubtotalesType {
    return {
      posesion: ctx.subtotalPosesion,
      operacion: ctx.subtotalOperacion,
      mantenimiento: ctx.subtotalMantenimiento,
      especial: ctx.subtotalEspecial,
      manoDeObra: ctx.subtotalManoDeObra,
      costoDirecto: ctx.costoDirecto,
      gastosIndirectos: ctx.gastosIndirectos,
      utilidad: ctx.utilidad,
      costoParada: ctx.costoParada,
    };
  }

  private buildLegacyDetails(
    ctx: CalculationContext,
    rules: ResolvedRules,
  ): HourlyRateCalculationDetail[] {
    const details: HourlyRateCalculationDetail[] = [];

    details.push({
      concept: 'Mano de obra',
      value: ctx.laborCostPerHour,
      formula: rules.laborCostRule
        ? `Regla: ${rules.laborCostRule.name} = ${rules.laborCostRule.value}`
        : 'Valor directo',
    });
    details.push({
      concept: 'Cargas sociales',
      value: ctx.socialChargeCostPerHour,
      formula: rules.socialChargeRule
        ? `${ctx.laborCostPerHour} × ${rules.socialChargeRule.percentage} (regla: ${rules.socialChargeRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Impuestos',
      value: ctx.taxCostPerHour,
      formula: rules.taxRule
        ? `${rules.taxRule.annualAmount} / ${ctx.input.annualHours} horas (regla: ${rules.taxRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Reparaciones',
      value: ctx.repairCostPerHour,
      formula: rules.repairRule
        ? `Coeficiente: ${rules.repairRule.coefficient} (regla: ${rules.repairRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Combustible',
      value: ctx.fuelCostPerHour,
      formula: rules.fuelCostRule
        ? `${rules.fuelCostRule.consumptionPerHour} L/h × ${rules.fuelCostRule.pricePerUnit} (regla: ${rules.fuelCostRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Aceite',
      value: ctx.oilCostPerHour,
      formula: rules.oilCostRule
        ? `${rules.oilCostRule.consumptionPerHour} L/h × ${rules.oilCostRule.pricePerUnit} (regla: ${rules.oilCostRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Grasa',
      value: ctx.greaseCostPerHour,
      formula: rules.greaseCostRule
        ? `${rules.greaseCostRule.consumptionPerHour} kg/h × ${rules.greaseCostRule.pricePerUnit} (regla: ${rules.greaseCostRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Depreciación',
      value: ctx.depreciationCostPerHour,
      formula: rules.depreciationRule
        ? `Fórmula PRECONS (regla: ${rules.depreciationRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Costo de capital',
      value: ctx.capitalCostPerHour,
      formula: rules.capitalCostRule
        ? `Valor × ${rules.capitalCostRule.annualInterestRate} × ${rules.capitalCostRule.financedPercentage} / ${ctx.input.annualHours} (regla: ${rules.capitalCostRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'Utilidad',
      value: ctx.profitPerHour,
      formula: rules.profitRule
        ? `${ctx.costoDirecto.toFixed(4)} × ${
            rules.profitRule.profitMarginPercentage
          }% (regla: ${rules.profitRule.name})`
        : 'Valor directo',
    });
    details.push({
      concept: 'TOTAL TARIFA HORARIA',
      value:
        ctx.costoDirecto +
        ctx.gastosIndirectos +
        ctx.utilidad +
        ctx.costoParada,
      formula: 'Suma de todos los componentes',
    });

    return details;
  }

  // ============ NUEVAS QUERIES PARA NOMENCLADORES ============

  async getFuelConsumptionByEquipmentType(
    equipmentType: string,
    period: string,
  ): Promise<any[]> {
    return this.fuelConsumptionRepository.find({
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    });
  }

  async getOilConsumptionByEquipmentType(
    equipmentType: string,
    period: string,
  ): Promise<any[]> {
    return this.oilConsumptionRepository
      .createQueryBuilder('oct')
      .leftJoinAndSelect('oct.ranges', 'ranges')
      .where('oct.name ILIKE :equipmentType', {
        equipmentType: `%${equipmentType}%`,
      })
      .getMany();
  }

  async getGreaseConsumptionByEquipmentType(
    equipmentType: string,
    period: string,
  ): Promise<any[]> {
    return this.greaseConsumptionRepository.find({
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    });
  }
}
