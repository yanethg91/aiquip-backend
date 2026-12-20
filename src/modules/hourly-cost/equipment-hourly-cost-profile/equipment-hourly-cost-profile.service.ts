import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import {
  EquipmentHourlyCostProfile,
  EquipmentHourlyCostProfilePartida,
  HourlyRateCalculationInput,
  HourlyRateCalculationResult,
  PartidaCalculationResult,
  SubtotalesType,
  HourlyRateCalculationDetail,
  NomencladorConsumo,
} from './equipment-hourly-cost-profile.entity';
import { EquipmentService } from '../../equipment/equipment.service';

/**
 * Servicio de tarifa horaria (RF-EXP-17).
 * Reproduce los quince conceptos encadenados del modelo oficial de tarifa
 * como cálculo paramétrico por equipo:
 *   (1) Depreciación por hora: Valor depreciable ÷ Vida útil en horas
 *   (2) Impuestos y gastos particulares prorrateados por horas anuales de vida útil
 *   (3) Seguros prorrateados sobre el valor medio del equipo
 *   (4) Electricidad: potencia media (kW) × precio del kW × factor de utilización
 *   (5) Aceite de motor: precio × capacidad del cárter ÷ intervalo de cambio
 *   (6) Aceite hidráulico / (7) transmisión: precio × factor de consumo
 *   (8) Grasas
 *   (9) Neumáticos: precio × cantidad ÷ horas de vida útil del neumático
 *   (10) Reparación y mantenimiento: coeficiente (0,9) × Dep/h (75 % piezas, 25 % MO)
 *   (11) Salarios del operador según escala salarial
 *   (12) Total de gastos = Σ conceptos 1..11
 *   (13) Gastos de operación = 6 % × Total
 *   (14) Utilidad = 4 % × Total
 *   (15) Tarifa horaria = Total + GOp + Utilidad
 */
@Injectable()
export class EquipmentHourlyCostProfileService extends PaginatedCrudService<EquipmentHourlyCostProfile> {
  constructor(
    @InjectRepository(EquipmentHourlyCostProfile) repo: Repository<EquipmentHourlyCostProfile>,
    @InjectRepository(EquipmentHourlyCostProfilePartida) private readonly partidaRepo: Repository<EquipmentHourlyCostProfilePartida>,
    private readonly equipmentService: EquipmentService,
  ) {
    super(repo, 'equipmentHourlyCostProfile');
  }

  async findPaginated(dto?: PaginateDTO) {
    const res = await this.findAllPagination(dto);
    for (const item of res.items) {
      item.partidas = await this.partidaRepo.find({ where: { profile: { id: item.id } }, order: { orden: 'ASC' } });
    }
    return res;
  }

  async createProfile(input: any): Promise<EquipmentHourlyCostProfile> {
    const { partidas, effectiveDate, ...rest } = input;
    const profile = this.repo.create({
      ...rest,
      effectiveDate: effectiveDate ? new Date(effectiveDate) : null,
    });
    const saved = await this.repo.save(profile);
    if (partidas?.length) await this.savePartidas(saved.id, partidas);
    saved.partidas = (await this.partidaRepo.find({ where: { profile: { id: saved.id } }, order: { orden: 'ASC' } })) ?? [];
    return saved;
  }

  async updateProfile(input: any): Promise<EquipmentHourlyCostProfile> {
    const { id, partidas, effectiveDate, ...rest } = input;
    await this.repo.update(id, { ...rest, effectiveDate: effectiveDate ? new Date(effectiveDate) : null });
    if (partidas) {
      await this.partidaRepo.delete({ profile: { id } });
      await this.savePartidas(id, partidas);
    }
    const profile = await this.repo.findOne({ where: { id } });
    if (profile) {
      profile.partidas = (await this.partidaRepo.find({ where: { profile: { id } }, order: { orden: 'ASC' } })) ?? [];
    }
    return profile;
  }

  private async savePartidas(profileId: string, partidas: any[]) {
    for (const p of partidas) {
      await this.partidaRepo.save(
        this.partidaRepo.create({
          ...p,
          profile: { id: profileId },
          valorCalculado: p.valorCalculado ?? p.importeHora ?? 0,
          importeHora: p.importeHora ?? p.valorCalculado ?? 0,
        }),
      );
    }
  }

  /**
   * Cálculo completo de la tarifa horaria PRECONS II.
   * Usa las reglas de los nomencladores (*-rule) salvo que se envíe un valor
   * manual; los manualOverrides sustituyen los datos de partidas concretas.
   */
  async calculateHourlyRate(input: HourlyRateCalculationInput): Promise<HourlyRateCalculationResult> {
    const equipment = await this.equipmentService.findOneById(input.equipmentId);
    if (!equipment) throw new NotFoundException(`Equipment ${input.equipmentId} not found`);

    const annualHours = input.annualHours > 0 ? input.annualHours : 2496; // 2240 h FHB base + margen
    const rules = await this.loadRules(input);

    // ===== Datos de entrada =====
    const equipmentValue = input.equipmentValue ?? equipment.price ?? equipment.adqValue ?? 0;
    const useLifeYears = equipment.useLife ?? 5;
    const useLifeHours = useLifeYears * annualHours; // vida útil en horas
    const residualPct = 0.1; // residual ≈ 10 % (modelo oficial)

    // (1) Depreciación por hora
    const depreciable = equipmentValue * (1 - residualPct);
    const depreciationPerHour =
      input.depreciationCostPerHour ??
      (useLifeHours > 0 ? depreciable / useLifeHours : 0);

    // (2) Impuestos y gastos particulares (somatón, licencia, inspección técnica)
    const taxPerHour = input.taxCostPerHour ?? (rules.tax ? rules.tax.annualAmount / annualHours : 0);

    // (3) Seguros sobre el valor medio del equipo
    const insurancePerHour = rules.insurance ? ((equipmentValue * rules.insurance.rate) / annualHours) : 0;

    // (4) Electricidad: potencia media (kW) × precio del kW × factor de utilización
    const powerKw = equipment.equipmentEngine?.[0]?.power ?? 0;
    const kwPrice = rules.priceParams['kw'] ?? 0;
    const utilization = input.utilizationFactor ?? 0.85;
    const electricityPerHour = powerKw > 0 ? powerKw * kwPrice * utilization : 0;

    // (5) Aceite de motor; (6) hidráulico; (7) transmisión; (8) grasas
    const oilPerHour = input.oilCostPerHour ?? (rules.oil ? rules.oil.pricePerUnit * rules.oil.consumptionPerHour : 0);
    const greasePerHour = input.greaseCostPerHour ?? (rules.grease ? rules.grease.pricePerUnit * rules.grease.consumptionPerHour : 0);
    const fuelPerHour = input.fuelCostPerHour ?? (rules.fuel ? rules.fuel.pricePerUnit * rules.fuel.consumptionPerHour : 0);

    // (9) Neumáticos: precio × cantidad ÷ horas de vida útil del neumático
    const tirePerHour = (rules.priceParams['tire'] ?? 0) * (equipment.equipmentWheel?.reduce((a, w) => a + (w.amount ?? 0), 0) || 0) / 2500;

    // (10) Reparación y mantenimiento: coeficiente × Dep/h (75 % piezas, 25 % MO)
    const rmCoeff = rules.repair?.coefficient ?? 0.9;
    const rmPerHour = input.repairCostPerHour ?? rmCoeff * depreciationPerHour;
    const rmPartsPerHour = rmPerHour * 0.75;
    const rmLaborPerHour = rmPerHour * 0.25;

    // (11) Salarios del operador
    const laborPerHour = input.laborCostPerHour ?? rules.labor?.value ?? 0;
    const socialPerHour = input.socialChargeCostPerHour ?? laborPerHour * ((rules.social?.percentage ?? 0) / 100);
    const capitalPerHour = input.capitalCostPerHour ?? ((equipmentValue * (rules.capital?.annualInterestRate ?? 0)) / annualHours);

    // (12) Total de gastos
    const total = depreciationPerHour + taxPerHour + insurancePerHour + electricityPerHour +
      oilPerHour + greasePerHour + tirePerHour + rmPerHour + laborPerHour + socialPerHour + capitalPerHour + fuelPerHour;

    // (13) Gastos de operación 6 %; (14) utilidad 4 %; (15) tarifa
    const opCost = total * 0.06;
    const profit = input.profitPerHour ?? total * ((rules.profit?.profitMarginPercentage ?? 4) / 100);
    const tariff = total + opCost + profit;

    const details: HourlyRateCalculationDetail[] = [
      { concept: 'Depreciación por hora', value: depreciationPerHour, formula: 'Valor depreciable ÷ Vida útil en horas' },
      { concept: 'Impuestos y gastos particulares', value: taxPerHour, formula: 'Gastos anuales ÷ horas anuales' },
      { concept: 'Seguros', value: insurancePerHour, formula: 'Valor medio × tasa ÷ horas anuales' },
      { concept: 'Electricidad', value: electricityPerHour, formula: 'Potencia (kW) × precio kW × factor utilización' },
      { concept: 'Aceite de motor / hidráulico / transmisión', value: oilPerHour, formula: 'Precio × consumo (L/h)' },
      { concept: 'Grasas', value: greasePerHour, formula: 'Precio × consumo (kg/h)' },
      { concept: 'Combustible', value: fuelPerHour, formula: 'Precio × consumo (L/h)' },
      { concept: 'Neumáticos', value: tirePerHour, formula: 'Precio × cantidad ÷ horas vida útil neumático' },
      { concept: 'Reparación y mantenimiento', value: rmPerHour, formula: 'Coeficiente (0,9) × Dep/h (75 % piezas + 25 % MO)' },
      { concept: 'Salarios del operador', value: laborPerHour, formula: 'Escala salarial ÷ horas anuales' },
      { concept: 'Carga social', value: socialPerHour, formula: 'Salarios × % carga social' },
      { concept: 'Costo de capital', value: capitalPerHour, formula: 'Valor del equipo × tasa anual ÷ horas anuales' },
      { concept: 'Total de gastos', value: total, formula: 'Σ conceptos 1 a 11' },
      { concept: 'Gastos de operación (6 %)', value: opCost, formula: '6 % × Total' },
      { concept: 'Utilidad (4 %)', value: profit, formula: '4 % × Total' },
      { concept: 'Tarifa horaria', value: tariff, formula: 'Total + Gastos de operación + Utilidad' },
    ];

    // ===== 21 partidas PRECONS II =====
    const overrides = new Map<number, { valorDato1?: number; valorDato2?: number }>();
    (input.manualOverrides ?? []).forEach((o) => overrides.set(o.partidaNumero, { valorDato1: o.valorDato1, valorDato2: o.valorDato2 }));
    const ov = (n: number, d1: number, d2?: number) => {
      const o = overrides.get(n);
      return { valorDato1: o?.valorDato1 ?? d1, valorDato2: o?.valorDato2 ?? d2 };
    };

    const P = (grupo: number, numero: number, nombre: string, formula: string, origen: string, importeHora: number, editable: boolean, datos: { valorDato1?: number; valorDato2?: number } = {}, nomencladorRef?: any): PartidaCalculationResult => ({
      grupo,
      numero,
      nombre,
      formula,
      origen,
      valorDato1: datos.valorDato1,
      valorDato2: datos.valorDato2,
      importeHora,
      editable,
      nomencladorRef,
    });

    const partidas: PartidaCalculationResult[] = [
      // Grupo 1 — Posesión
      P(1, 1, 'Depreciación por hora', 'Valor depreciable ÷ Vida útil en horas', 'CALC', depreciationPerHour, false, ov(1, equipmentValue, useLifeHours)),
      P(1, 2, 'Capital inmovilizado', 'Valor del equipo × tasa anual ÷ horas anuales', 'CALC', capitalPerHour, true, ov(2, equipmentValue, rules.capital?.annualInterestRate ?? 0)),
      P(1, 3, 'Seguros', 'Valor medio × tasa de seguro ÷ horas anuales', 'CALC', insurancePerHour, true, ov(3, equipmentValue, rules.insurance?.rate ?? 0)),
      P(1, 4, 'Impuestos y gastos particulares', 'Gastos anuales ÷ horas anuales', 'CALC', taxPerHour, true, ov(4, rules.tax?.annualAmount ?? 0, annualHours)),
    ];
    // Grupo 2 — Operación
    partidas.push(
      P(2, 5, 'Combustible', 'Precio × consumo (L/h)', 'MIX', fuelPerHour, true, ov(5, rules.fuel?.consumptionPerHour ?? 0, rules.fuel?.pricePerUnit ?? 0), {
        id: rules.fuel?.id,
        nombre: 'Combustible',
        tipo: 'fuel',
        consumoHora: rules.fuel?.consumptionPerHour ?? 0,
        precioUnitario: rules.fuel?.pricePerUnit ?? 0,
        unidadMedida: 'L/h',
      }),
      P(2, 6, 'Aceite de motor', 'Precio × consumo (L/h)', 'MIX', oilPerHour * 0.6, true, ov(6, (rules.oil?.consumptionPerHour ?? 0) * 0.6, rules.oil?.pricePerUnit ?? 0), {
        id: rules.oil?.id,
        nombre: 'Aceite motor',
        tipo: 'lubricant',
        consumoHora: (rules.oil?.consumptionPerHour ?? 0) * 0.6,
        precioUnitario: rules.oil?.pricePerUnit ?? 0,
        unidadMedida: 'L/h',
      }),
      P(2, 7, 'Aceite hidráulico', 'Precio × consumo (L/h)', 'MIX', oilPerHour * 0.25, true, ov(7, (rules.oil?.consumptionPerHour ?? 0) * 0.25, rules.oil?.pricePerUnit ?? 0)),
      P(2, 8, 'Aceite de transmisión', 'Precio × consumo (L/h)', 'MIX', oilPerHour * 0.15, true, ov(8, (rules.oil?.consumptionPerHour ?? 0) * 0.15, rules.oil?.pricePerUnit ?? 0)),
      P(2, 9, 'Grasas', 'Precio × consumo (kg/h)', 'MIX', greasePerHour, true, ov(9, rules.grease?.consumptionPerHour ?? 0, rules.grease?.pricePerUnit ?? 0), {
        id: rules.grease?.id,
        nombre: 'Grasa',
        tipo: 'grease',
        consumoHora: rules.grease?.consumptionPerHour ?? 0,
        precioUnitario: rules.grease?.pricePerUnit ?? 0,
        unidadMedida: 'kg/h',
      }),
      P(2, 10, 'Electricidad', 'Potencia (kW) × precio kW × factor utilización', 'CALC', electricityPerHour, true, ov(10, powerKw, kwPrice)),
    );
    // Grupo 3 — Mantenimiento
    partidas.push(
      P(3, 11, 'Neumáticos', 'Precio × cantidad ÷ horas vida útil neumático', 'CALC', tirePerHour, true, ov(11, (rules.priceParams['tire'] ?? 0), 2500)),
      P(3, 12, 'Piezas de repuesto (RyM)', '75 % × Coeficiente × Dep/h', 'CALC', rmPartsPerHour, false, ov(12, rmCoeff, depreciationPerHour)),
      P(3, 13, 'Mano de obra del taller (RyM)', '25 % × Coeficiente × Dep/h', 'CALC', rmLaborPerHour, false, ov(13, rmCoeff, depreciationPerHour)),
    );
    // Grupo 4 — Conceptos especiales
    partidas.push(
      P(4, 14, 'Conceptos especiales', 'Según modelo del equipo', 'MANUAL', 0, true, ov(14, 0, 0)),
    );
    // Grupo 5 — Mano de obra
    partidas.push(
      P(5, 15, 'Salario del operador', 'Escala salarial ÷ horas anuales', 'CALC', laborPerHour, true, ov(15, rules.labor?.value ?? 0, annualHours)),
      P(5, 16, 'Carga social', 'Salarios × % carga social', 'CALC', socialPerHour, true, ov(16, rules.social?.percentage ?? 0, laborPerHour)),
    );
    // Grupo 6 — Resultado
    partidas.push(
      P(6, 17, 'Total de gastos', 'Σ partidas 1..16', 'CALC', total, false),
      P(6, 18, 'Gastos de operación', '6 % × Total', 'CALC', opCost, false),
      P(6, 19, 'Utilidad', '4 % × Total', 'CALC', profit, true, ov(19, rules.profit?.profitMarginPercentage ?? 4, total)),
      P(6, 20, 'Tarifa horaria', 'Total + Gastos de operación + Utilidad', 'CALC', tariff, false),
      P(6, 21, 'Tarifa sin operador', 'Tarifa − salarios − carga social', 'CALC', tariff - laborPerHour - socialPerHour, false),
    );

    const subtotales: SubtotalesType = {
      posesion: depreciationPerHour + capitalPerHour + insurancePerHour + taxPerHour,
      operacion: fuelPerHour + oilPerHour + greasePerHour + electricityPerHour,
      mantenimiento: tirePerHour + rmPerHour,
      especial: 0,
      manoDeObra: laborPerHour + socialPerHour,
      costoDirecto: total,
      gastosIndirectos: opCost,
      utilidad: profit,
      costoParada: tariff,
    };

    return {
      laborCostPerHour: laborPerHour,
      socialChargeCostPerHour: socialPerHour,
      taxCostPerHour: taxPerHour,
      repairCostPerHour: rmPerHour,
      fuelCostPerHour: fuelPerHour,
      oilCostPerHour: oilPerHour,
      greaseCostPerHour: greasePerHour,
      depreciationCostPerHour: depreciationPerHour,
      capitalCostPerHour: capitalPerHour,
      profitPerHour: profit,
      totalHourlyRate: tariff,
      calculationDetails: details,
      partidas,
      subtotales,
    };
  }

  /** Carga las reglas vigentes de los nomencladores de tarifa horaria.
   *  Si el input indica una regla concreta (*RuleId), se usa esa; si no, la última vigente. */
  private async loadRules(input?: any) {
    const mgr = this.repo.manager;
    const latest = (rows: any[]): any =>
      rows && rows.length
        ? rows
            .filter((r: any) => r.isActive !== false)
            .sort((a: any, b: any) => new Date(b.effectiveDate ?? 0).getTime() - new Date(a.effectiveDate ?? 0).getTime())[0] ?? rows[0]
        : null;
    const pick = async (entity: string, idKey?: string) => {
      if (idKey && input?.[idKey]) {
        const found = await mgr.findOne(entity, { where: { id: input[idKey] } });
        if (found) return found;
      }
      return latest(await mgr.find(entity));
    };
    const fuel = await pick('FuelCostRule', 'fuelCostRuleId');
    const oil = await pick('OilCostRule', 'oilCostRuleId');
    const grease = await pick('GreaseCostRule', 'greaseCostRuleId');
    const labor = await pick('LaborCostRule', 'laborCostRuleId');
    const social = await pick('SocialChargeRule', 'socialChargeRuleId');
    const tax = await pick('TaxRule', 'taxRuleId');
    const repair = await pick('RepairRule', 'repairRuleId');
    const capital = await pick('CapitalCostRule', 'capitalCostRuleId');
    const profit = await pick('ProfitRule', 'profitRuleId');
    const insurance = await pick('InsuranceRate', 'insuranceRateId');
    const priceParamsRows = await mgr.find('PriceParameter');
    const priceParams: Record<string, number> = {};
    for (const p of priceParamsRows as any[]) {
      if (p?.code) priceParams[String(p.code).toLowerCase()] = Number(p.value ?? 0);
      if (p?.name) priceParams[String(p.name).toLowerCase()] = Number(p.value ?? 0);
    }
    return { fuel, oil, grease, labor, social, tax, repair, capital, profit, insurance, priceParams };
  }

  /** Nomencladores de consumo por tipo de equipo para el wizard PRECONS II. */
  async fuelConsumptionByEquipmentType(equipmentType: string, period?: string): Promise<NomencladorConsumo[]> {
    const rows = await this.repo.manager.find('FuelConsumption', {
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    } as any);
    return (rows as any[]).map((r) => ({
      id: r.id,
      nombre: r.description,
      tipo: 'fuel',
      consumoHora: Number(r.consumptionValue ?? 0),
      precioUnitario: 0,
      unidadMedida: 'L/h',
      equipmentType: r.equipmentType?.name ?? equipmentType,
      ranges: [],
    }));
  }

  async oilConsumptionByEquipmentType(equipmentType: string, period?: string): Promise<NomencladorConsumo[]> {
    const rows = await this.repo.manager.find('OilConsumptionTable', {
      relations: ['ranges'],
    } as any);
    return (rows as any[]).map((r) => ({
      id: r.id,
      nombre: r.type === 'HIDRAULICO' ? 'Aceite hidráulico' : 'Aceite de transmisión',
      tipo: 'lubricant',
      consumoHora: r.ranges?.[0]?.consumptionValue ?? 0,
      precioUnitario: 0,
      unidadMedida: 'L/h',
      equipmentType,
      ranges: (r.ranges ?? []).map((g: any) => ({
        minPower: Number(g.powerInferior ?? 0),
        maxPower: Number(g.powerSuperior ?? 0),
        consumptionPerHour: Number(g.consumptionValue ?? 0),
      })),
    }));
  }

  async greaseConsumptionByEquipmentType(equipmentType: string, period?: string): Promise<NomencladorConsumo[]> {
    const rows = await this.repo.manager.find('GreaseConsumption', {
      where: { equipmentType: { name: equipmentType } },
      relations: ['equipmentType'],
    } as any);
    return (rows as any[]).map((r) => ({
      id: r.id,
      nombre: 'Grasa',
      tipo: 'grease',
      consumoHora: Number(r.consumptionUnder100 ?? 0),
      precioUnitario: 0,
      unidadMedida: 'kg/h',
      equipmentType: r.equipmentType?.name ?? equipmentType,
      ranges: [
        { minPower: 0, maxPower: 100, consumptionPerHour: Number(r.consumptionUnder100 ?? 0) },
        { minPower: 100, maxPower: 150, consumptionPerHour: Number(r.consumption100to150 ?? 0) },
        { minPower: 150, maxPower: 200, consumptionPerHour: Number(r.consumption150to200 ?? 0) },
        { minPower: 200, maxPower: 100000, consumptionPerHour: Number(r.consumptionOver200 ?? 0) },
      ],
    }));
  }
}
