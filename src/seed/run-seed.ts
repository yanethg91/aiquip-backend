/**
 * Semilla de datos maestros aiQuip (SICONS):
 * países, provincias, municipios, UOM, entidades legales (Nación/OSDE/empresa/UEB),
 * nomencladores de equipos, consumos, flujos de baja, salarios y usuario admin.
 * Ejecutar con: npm run seed
 */
import 'reflect-metadata';
import { DataSource } from 'typeorm';

/**
 * La semilla se ejecuta contra la misma base que la aplicación:
 *  - DB_TYPE=postgres (por defecto; PostgreSQL 16)
 *  - DB_TYPE=sqlite (desarrollo rápido sin dependencias)
 */
const dbType = (process.env.DB_TYPE ?? 'postgres').toLowerCase();
const sqlitePath = process.env.DB_DATABASE ?? './data/aiquip.sqlite';

if (dbType === 'postgres') {
  // El driver pg entrega numeric/decimal (OID 1700) y bigint (OID 20) como texto.
  const pg = require('pg');
  pg.types.setTypeParser(1700, (val: string) => (val === null ? null : parseFloat(val)));
  pg.types.setTypeParser(20, (val: string) => (val === null ? null : parseInt(val, 10)));
} else {
  require('fs').mkdirSync(require('path').dirname(sqlitePath), { recursive: true });
}

const ds = new DataSource(
  dbType === 'postgres'
    ? {
        type: 'postgres',
        host: process.env.DB_HOST ?? 'localhost',
        port: Number(process.env.DB_PORT ?? 5432),
        username: process.env.DB_USERNAME ?? 'aiquip',
        password: process.env.DB_PASSWORD ?? 'aiquip',
        database: process.env.DB_NAME ?? 'aiquip',
        entities: ['dist/**/*.entity.js'],
        synchronize: true,
      }
    : {
        type: 'sqlite',
        database: sqlitePath,
        entities: ['dist/**/*.entity.js'],
        synchronize: true,
      } as any,
);

async function main() {
  await ds.initialize();
  const mgr = ds.manager;

  const countOf = async (t: string) => await mgr.count(t).catch(() => 0);

  // ---------- Geografía ----------
  if ((await countOf('Country')) === 0) {
    await mgr.save('Country', [
      { name: 'Cuba', code: 'CU', codeM49: '192', codeIsoAlpha3: 'CUB' },
      { name: 'España', code: 'ES', codeM49: '724', codeIsoAlpha3: 'ESP' },
      { name: 'China', code: 'CN', codeM49: '156', codeIsoAlpha3: 'CHN' },
      { name: 'Rusia', code: 'RU', codeM49: '643', codeIsoAlpha3: 'RUS' },
      { name: 'Japón', code: 'JP', codeM49: '392', codeIsoAlpha3: 'JPN' },
    ]);
    console.log('Países insertados');
  }
  const cuba = await mgr.findOne('Country', { where: { code: 'CU' } });
  if (cuba && (await countOf('Province')) === 0) {
    const provinces = ['La Habana', 'Matanzas', 'Villa Clara', 'Camagüey', 'Santiago de Cuba', 'Holguín'].map((name) => ({
      name,
      country: { id: (cuba as any).id },
    }));
    await mgr.save('Province', provinces);
    console.log('Provincias insertadas');
  }
  const habana = await mgr.findOne('Province', { where: { name: 'La Habana' } });
  if (habana && (await countOf('Municipality')) === 0) {
    await mgr.save('Municipality', [
      { name: 'Playa', province: { id: (habana as any).id } },
      { name: 'Centro Habana', province: { id: (habana as any).id } },
      { name: 'Boyeros', province: { id: (habana as any).id } },
    ]);
    console.log('Municipios insertados');
  }

  // ---------- UOM ----------
  if ((await countOf('Uom')) === 0) {
    const systems = [
      { name: 'Sistema Internacional', initials: 'SI' },
      { name: 'Sistema Técnico', initials: 'ST' },
    ];
    await mgr.save('UomSystem', systems);
    const si = await mgr.findOne('UomSystem', { where: { initials: 'SI' } });
    await mgr.save('Uom', [
      { name: 'Metro', symbol: 'm', uomSystem: { id: (si as any).id } },
      { name: 'Kilómetro', symbol: 'km', uomSystem: { id: (si as any).id } },
      { name: 'Metro cúbico', symbol: 'm3', uomSystem: { id: (si as any).id } },
      { name: 'Hora', symbol: 'h', uomSystem: { id: (si as any).id } },
      { name: 'Litro', symbol: 'L', uomSystem: { id: (si as any).id } },
      { name: 'Kilogramo', symbol: 'kg', uomSystem: { id: (si as any).id } },
      { name: 'Tonelada', symbol: 't', uomSystem: { id: (si as any).id } },
      { name: 'Kilovatio', symbol: 'kW', uomSystem: { id: (si as any).id } },
    ]);
    console.log('UOM insertadas');
  }

  // ---------- Entidades legales (jerarquía Nación → OSDE → Empresa → UEB) ----------
  if ((await countOf('LegalPerson')) === 0) {
    const nacion = await mgr.save('LegalPerson', { name: 'Nacion', registryCode: 'NAT-000', initials: 'NAC' });
    const osde = await mgr.save('LegalPerson', { name: 'OSDE Construcción y Montaje', registryCode: 'OSDE-001', initials: 'CM', parentId: (nacion as any).id });
    const empresa = await mgr.save('LegalPerson', {
      name: 'Empresa de Construcción y Montaje de Obras Técnicas (ECMOT)',
      registryCode: 'EMP-1001',
      initials: 'ECMOT',
      parentId: (osde as any).id,
    });
    const ueb = await mgr.save('LegalPerson', {
      name: 'UEB Obras Técnicas Occidente',
      registryCode: 'UEB-2001',
      initials: 'OTO',
      parentId: (empresa as any).id,
    });
    await mgr.save('LegalPerson', {
      name: 'Cooperativa La Casona de 17',
      registryCode: 'COP-3001',
      initials: 'CASONA',
      parentId: (empresa as any).id,
    });
    console.log('Entidades legales insertadas');

    // ---------- Personas y cargos ----------
    await mgr.save('PersonPosition', [
      { name: 'Juan Pérez García', position: 'Jefe de equipos', legalPerson: { id: (empresa as any).id } },
      { name: 'María Rodríguez', position: 'Equipera', legalPerson: { id: (ueb as any).id } },
      { name: 'Luis Ángel Llull Céspedes', position: 'Director general', legalPerson: { id: (empresa as any).id } },
    ]);
  }

  // ---------- Nomencladores de equipos ----------
  if ((await countOf('EquipmentGroup')) === 0) {
    await mgr.save('EquipmentGroup', [
      { code: '01', name: 'Maquinaria de construcción', initials: 'MC' },
      { code: '02', name: 'Transporte automotor', initials: 'TA' },
      { code: '03', name: 'Equipos complementarios', initials: 'EC' },
    ]);
    const g1 = await mgr.findOne('EquipmentGroup', { where: { code: '01' } });
    const g2 = await mgr.findOne('EquipmentGroup', { where: { code: '02' } });
    await mgr.save('EquipmentType', [
      { name: 'Excavadora', initials: 'EXC', code: 'EXC', selectedToBalance: true, equipmentGroup: { id: (g1 as any).id } },
      { name: 'Cargador frontal', initials: 'CFR', code: 'CFR', selectedToBalance: true, equipmentGroup: { id: (g1 as any).id } },
      { name: 'Tractor con CCT', initials: 'CCT', code: 'CCT', selectedToBalance: true, equipmentGroup: { id: (g1 as any).id } },
      { name: 'Camión volquete', initials: 'VOL', code: 'VOL', selectedToBalance: true, equipmentGroup: { id: (g2 as any).id } },
      { name: 'Camión malacate', initials: 'MAL', code: 'MAL', selectedToBalance: false, equipmentGroup: { id: (g2 as any).id } },
    ]);
    await mgr.save('MachineryType', [{ name: 'Maquinaria pesada' }, { name: 'Transporte' }]);
    await mgr.save('EngineType', [{ name: 'Diesel', initials: 'D' }, { name: 'Gasolina', initials: 'G' }]);
    await mgr.save('CurrentSituation', [
      { name: 'Activo', initials: 'A' },
      { name: 'Paralizado', initials: 'P' },
      { name: 'En reparación', initials: 'R' },
    ]);
    await mgr.save('TechnicalState', [
      { name: 'Bueno', initials: 'B' },
      { name: 'Regular', initials: 'R' },
      { name: 'Malo', initials: 'M' },
    ]);
    console.log('Nomencladores de equipos insertados');
  }

  if ((await countOf('Brand')) === 0) {
    await mgr.save('Brand', [{ name: 'KAMAZ' }, { name: 'MTZ' }, { name: 'Komatsu' }, { name: 'Shantui' }, { name: 'ZIL' }]);
    const brands = await mgr.find('Brand');
    const byName = (n: string) => brands.find((b: any) => b.name === n);
    await mgr.save('Model', [
      { name: '65115', code: '65115', brand: { id: (byName('KAMAZ') as any).id } },
      { name: 'BELARUS 82', code: 'MTZ82', brand: { id: (byName('MTZ') as any).id } },
      { name: 'PC200-8', code: 'PC200', brand: { id: (byName('Komatsu') as any).id } },
      { name: 'SD16', code: 'SD16', brand: { id: (byName('Shantui') as any).id } },
    ]);
    console.log('Marcas y modelos insertados');
  }

  // ---------- Clasificadores ----------
  if ((await countOf('EquipmentClassifier')) === 0) {
    const cuba = await mgr.findOne('Country', { where: { code: 'CU' } });
    const brand = await mgr.findOne('Brand', { where: { name: 'KAMAZ' } });
    const model = await mgr.findOne('Model', { where: { code: '65115' } });
    const etype = await mgr.findOne('EquipmentType', { where: { code: 'VOL' } });
    const mtype = await mgr.findOne('MachineryType', { where: { name: 'Transporte' } });
    const classifier = await mgr.save('EquipmentClassifier', {
      code: 'VOL-KAMAZ-65115',
      country: { id: (cuba as any).id },
      brand: { id: (brand as any).id },
      model: { id: (model as any).id },
      equipmentType: { id: (etype as any).id },
      machineryType: { id: (mtype as any).id },
      c32: false,
    });
    const company = await mgr.findOne('LegalPerson', { where: { registryCode: 'EMP-1001' } });
    const ueb = await mgr.findOne('LegalPerson', { where: { registryCode: 'UEB-2001' } });
    const active = await mgr.findOne('CurrentSituation', { where: { initials: 'A' } });
    const good = await mgr.findOne('TechnicalState', { where: { initials: 'B' } });
    await mgr.save('Equipment', [
      {
        noInventary: 'INV-0001',
        tuition: 'P-123456',
        sNumber: 'SN-65115-001',
        serial: 'SN-65115-001',
        original: true,
        vin: 'X65115A001',
        fundamental: 1,
        manofactureYear: 2018,
        startUp: 2018,
        adqValue: 5170294.08,
        price: 5170294.08,
        initialValue: 5170294.08,
        weigth: 15200,
        weigthG: 15200,
        useLife: 5,
        classifier: { id: (classifier as any).id },
        legalPerson: { id: (company as any).id },
        currentSituation: { id: (active as any).id },
        technicalState: { id: (good as any).id },
        tankCapacity: '350',
      },
    ]);
    const equipment = await mgr.findOne('Equipment', { where: { noInventary: 'INV-0001' } });
    await mgr.save('EquipmentEngine', [
      {
        serialNumber: 'ENG-740-001',
        brandModel: 'KAMAZ 740.63',
        power: 191,
        equipment: { id: (equipment as any).id },
      },
    ]);
    await mgr.save('EquipmentBattery', [{ voltage: '12V', amperage: '190Ah', amount: 2, equipment: { id: (equipment as any).id } }]);
    await mgr.save('EquipmentWheel', [{ measure: '10.00R20', rin: '7.00-20', amount: 6, equipment: { id: (equipment as any).id } }]);

    // UEB también posee un equipo
    const brand2 = await mgr.findOne('Brand', { where: { name: 'Komatsu' } });
    const model2 = await mgr.findOne('Model', { where: { code: 'PC200' } });
    const etype2 = await mgr.findOne('EquipmentType', { where: { code: 'EXC' } });
    const cls2 = await mgr.save('EquipmentClassifier', {
      code: 'EXC-KOMATSU-PC200',
      country: { id: (cuba as any).id },
      brand: { id: (brand2 as any).id },
      model: { id: (model2 as any).id },
      equipmentType: { id: (etype2 as any).id },
      c32: false,
    });
    await mgr.save('Equipment', [
      {
        noInventary: 'INV-0002',
        tuition: 'P-234567',
        sNumber: 'SN-PC200-002',
        serial: 'SN-PC200-002',
        original: true,
        vin: 'PC2008B002',
        fundamental: 1,
        manofactureYear: 2020,
        startUp: 2020,
        adqValue: 12500000,
        price: 12500000,
        initialValue: 12500000,
        weigth: 20000,
        weigthG: 20000,
        useLife: 5,
        classifier: { id: (cls2 as any).id },
        legalPerson: { id: (ueb as any).id },
        currentSituation: { id: (active as any).id },
        technicalState: { id: (good as any).id },
        tankCapacity: '400',
      },
    ]);
    console.log('Equipos demo insertados');
  }

  // ---------- Flujos de trabajo de bajas (RF-NOM-11, RF-INV-14/15/16) ----------
  if ((await countOf('WorkflowStatus')) === 0) {
    await mgr.save('WorkflowStatus', [
      { name: 'Solicitada', typeId: 1 },
      { name: 'Aprobada Empresa', typeId: 2 },
      { name: 'Denegada Empresa', typeId: 3 },
      { name: 'Aprobada Grupo', typeId: 4 },
      { name: 'Denegada Grupo', typeId: 5 },
      { name: 'Aprobada MICONS', typeId: 6 },
      { name: 'Denegada MICONS', typeId: 7 },
      { name: 'Aprobada', typeId: 8 },
      { name: 'Denegada', typeId: 9 },
    ]);
    await mgr.save('TechLowType', [
      { name: 'Baja técnica', typeId: 1 },
      { name: 'Baja por traslado', typeId: 2 },
    ]);
    await mgr.save('TransferDowngradeType', [
      { name: 'Traslado entre UEB de la misma empresa', typeId: 1 },
      { name: 'Traslado a empresa del mismo grupo', typeId: 2 },
      { name: 'Traslado a empresa externa u otro grupo (MICONS)', typeId: 3 },
      { name: 'Traslado interno de empresa', typeId: 4 },
    ]);
    const aprobada = await mgr.findOne('WorkflowStatus', { where: { typeId: 8 } });
    const denegada = await mgr.findOne('WorkflowStatus', { where: { typeId: 9 } });
    const transferType = await mgr.findOne('TransferDowngradeType', { where: { typeId: 1 } });
    await mgr.save('RequestForDowngradeState', [
      { name: 'Solicitada', state: { id: (aprobada as any).id } },
      { name: 'Aprobada', state: { id: (aprobada as any).id }, downgradeType: { id: (transferType as any).id } },
      { name: 'Denegada', state: { id: (denegada as any).id }, downgradeType: { id: (transferType as any).id } },
    ]);
    console.log('Flujos de trabajo de baja insertados');
  }

  // ---------- Índices de consumo ----------
  if ((await countOf('FuelConsumption')) === 0) {
    const etype = await mgr.findOne('EquipmentType', { where: { code: 'VOL' } });
    const etype2 = await mgr.findOne('EquipmentType', { where: { code: 'EXC' } });
    await mgr.save('FuelConsumption', [
      { description: 'Diesel camión volquete', equipmentType: { id: (etype as any).id }, consumptionValue: 20.5 },
      { description: 'Diesel excavadora', equipmentType: { id: (etype2 as any).id }, consumptionValue: 18.0 },
    ]);
    const etype3 = await mgr.findOne('EquipmentType', { where: { code: 'CCT' } });
    await mgr.save('GreaseConsumption', [
      { equipmentType: { id: (etype3 as any).id }, consumptionUnder100: 0.05, consumption100to150: 0.08, consumption150to200: 0.11, consumptionOver200: 0.14 },
    ]);
    const tableH = await mgr.save('OilConsumptionTable', { type: 'HIDRAULICO' });
    const tableT = await mgr.save('OilConsumptionTable', { type: 'TRANSMISION' });
    await mgr.save('OilConsumptionRange', [
      { oilConsumptionTable: { id: (tableH as any).id }, powerInferior: 0, powerSuperior: 100, consumptionValue: 0.4 },
      { oilConsumptionTable: { id: (tableH as any).id }, powerInferior: 100, powerSuperior: 200, consumptionValue: 0.7 },
      { oilConsumptionTable: { id: (tableT as any).id }, powerInferior: 0, powerSuperior: 150, consumptionValue: 0.3 },
    ]);
    console.log('Índices de consumo insertados');
  }

  // ---------- Tipos de combustible, aceites y grasas ----------
  if ((await countOf('FuelType')) === 0) {
    const ft1 = await mgr.save('FuelType', [{ name: 'Diesel' }, { name: 'Gasolina' }]);
    await mgr.save('Fuel', [
      { name: 'Diesel ', fuelType: { id: (ft1[0] as any).id }, description: 'Diesel nacional', octaneRating: 'D' },
    ]);
    const ot1 = await mgr.save('OilType', [
      { name: 'Aceite de motor', description: 'SAE 15W-40' },
      { name: 'Aceite hidráulico', description: 'ISO 46' },
      { name: 'Aceite de transmisión', description: 'SAE 90' },
    ]);
    await mgr.save('Oil', [
      { name: 'Motor oil 15W-40', applicationType: 'MOTOR', oilType: { id: (ot1[0] as any).id }, viscosityGrade: '15W-40' },
      { name: 'Hydraulic oil ISO 46', applicationType: 'HYDRAULIC', oilType: { id: (ot1[1] as any).id } },
      { name: 'Transmision oil SAE 90', applicationType: 'TRANSMISSION', oilType: { id: (ot1[2] as any).id } },
    ]);
    const gt1 = await mgr.save('GreaseType', [{ name: 'Grasa litio', description: 'EP-2' }]);
    await mgr.save('Grease', [{ name: 'Litol-24', greaseType: { id: (gt1[0] as any).id }, manufacturer: 'Chimax' }]);
    await mgr.save('FuelConsumption', []);
    console.log('Combustibles, aceites y grasas insertados');
  }

  // ---------- Tarifa horaria: reglas y escalas (RF-EXP-17) ----------
  if ((await countOf('SalaryScale')) === 0) {
    const year = new Date().getFullYear();
    const eff = `${year}-01-01`;
    await mgr.save('SalaryGroup', [{ code: 'G1', name: 'Grupo salarial 1', level: 1, description: 'Operadores básicos' }]);
    await mgr.save('SalaryScale', [
      { code: 'E-II', name: 'Escala II operador', grade: 'II', hourlyRate: 28.5, includesCharges: false, effectiveDate: eff },
      { code: 'E-VI', name: 'Escala VI operador calificado', grade: 'VI', hourlyRate: 45.75, includesCharges: false, effectiveDate: eff },
    ]);
    await mgr.save('InsuranceRate', [{ code: 'SEG-01', name: 'Seguro contra incendios', rate: 0.004, effectiveDate: eff }]);
    await mgr.save('TaxType', [{ code: 'IMP-01', name: 'Impuesto de circulación', annualAmount: 12000, description: 'Somatón, licencia e inspección técnica' }]);
    await mgr.save('RepairCoeff', [
      { code: 'RC-01', name: 'Coeficiente reparación y mantenimiento', value: 0.9, category: 'TERRESTRE' },
    ]);
    await mgr.save('PriceParameter', [
      { code: 'kw', name: 'Precio del kilovatio', value: 4.25, unit: 'kWh', effectiveDate: eff, source: 'UNE' },
      { code: 'tire', name: 'Precio del neumático 10.00R20', value: 3156.48, unit: 'CUP', effectiveDate: eff, source: 'ETIASA' },
    ]);
    await mgr.save('CapitalCostRule', [{ code: 'CAP-01', name: 'Costo de capital', annualInterestRate: 0.06, effectiveDate: eff, isActive: true }]);
    await mgr.save('DepreciationRule', [{ code: 'DEP-01', name: 'Depreciación maquinaria', annualRate: 0.06, effectiveDate: eff, isActive: true }]);
    await mgr.save('FuelCostRule', [{ code: 'FC-01', name: 'Diesel', pricePerUnit: 138.5, currency: 'CUP', consumptionPerHour: 20.5, effectiveDate: eff, isActive: true }]);
    await mgr.save('OilCostRule', [{ code: 'OC-01', name: 'Aceite motor 15W-40', pricePerUnit: 320, currency: 'CUP', consumptionPerHour: 0.35, effectiveDate: eff, isActive: true }]);
    await mgr.save('GreaseCostRule', [{ code: 'GC-01', name: 'Grasa Litol-24', pricePerUnit: 210, currency: 'CUP', consumptionPerHour: 0.05, effectiveDate: eff, isActive: true }]);
    await mgr.save('LaborCostRule', [{ code: 'LC-01', name: 'Salario operador promedio', value: 42.5, currency: 'CUP', effectiveDate: eff, isActive: true }]);
    await mgr.save('SocialChargeRule', [{ code: 'SC-01', name: 'Carga social', percentage: 32.5, effectiveDate: eff, isActive: true }]);
    await mgr.save('TaxRule', [{ code: 'TR-01', name: 'Impuestos anuales del equipo', annualAmount: 12000, effectiveDate: eff, isActive: true }]);
    await mgr.save('RepairRule', [{ code: 'RR-01', name: 'Coeficiente RyM oficial', coefficient: 0.9, effectiveDate: eff, isActive: true }]);
    await mgr.save('ProfitRule', [{ code: 'PR-01', name: 'Utilidad del modelo oficial', profitMarginPercentage: 4, effectiveDate: eff, isActive: true }]);
    console.log('Reglas de tarifa horaria insertadas');
  }

  // ---------- Conceptos 126-254 ----------
  if ((await countOf('Model126254')) === 0) {
    const uomH = await mgr.findOne('Uom', { where: { symbol: 'h' } });
    await mgr.save('Model126254', [
      { item: '1', description: 'Valor de producción', uom: { id: (uomH as any).id } },
      { item: '2', description: 'Valor de inventario', uom: { id: (uomH as any).id } },
      { item: '3', description: 'Rendimiento de fondos básicos', uom: { id: (uomH as any).id } },
      { item: '4', description: 'Fondo horario de explotación', uom: { id: (uomH as any).id } },
    ]);
    console.log('Conceptos 126-254 insertados');
  }

  // ---------- Insumos ----------
  if ((await countOf('Insumo')) === 0) {
    await mgr.save('Insumo', [
      { description: 'Diesel nacional', classification: 'COMBUSTIBLE', currentPrice: 138.5 },
      { description: 'Aceite motor 15W-40', classification: 'ACEITE_MOTOR', currentPrice: 320 },
      { description: 'Aceite hidráulico ISO 46', classification: 'ACEITE_HIDRAULICO', currentPrice: 280 },
      { description: 'Aceite transmisión SAE 90', classification: 'ACEITE_TRANSMISION', currentPrice: 265 },
      { description: 'Grasa Litol-24', classification: 'GRASA', currentPrice: 210 },
    ]);
    console.log('Insumos insertados');
  }

  // ---------- Operaciones (normas de rendimiento) ----------
  if ((await countOf('Operation')) === 0) {
    const uomM3 = await mgr.findOne('Uom', { where: { symbol: 'm3' } });
    await mgr.save('Operation', [
      { name: 'Excavación de fosos', code: 'EXC-01', description: 'Excavación en material tipo II', uom: { id: (uomM3 as any).id } },
      { name: 'Transporte de material', code: 'TRA-01', description: 'Transporte horizontal con volquete', uom: { id: (uomM3 as any).id } },
      { name: 'Carga con CCT', code: 'CCT-01', description: 'Carga con tractor de cucharilla', uom: { id: (uomM3 as any).id } },
    ]);
    console.log('Operaciones insertadas');
  }

  // ---------- Usuario administrador ----------
  if ((await countOf('User')) === 0) {
    const bcrypt = require('bcryptjs');
    const adminUser = process.env.ADMIN_USER ?? 'admin';
    await mgr.save('User', {
      username: adminUser,
      email: process.env.ADMIN_EMAIL ?? 'admin@aiquip.cu',
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD ?? 'admin123', 10),
      fullName: 'Administrador del sistema',
      role: 'ADMIN',
      isActive: true,
      createdAt: new Date(),
    });
    console.log(`Usuario admin creado (${adminUser})`);
  }

  console.log('Seed completado correctamente');
  await ds.destroy();
}

main().catch((err) => {
  console.error('Error en seed:', err);
  process.exit(1);
});
