"""Fases 3-4: Explotación (tarifa horaria, consumos, modelos SICON) y Mantenimiento (MTP/NT)."""
import math
import qa_flow1
from qa_lib import fnum, GqlError


def phase3_explotacion(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F3 · Explotación (CU-04)")

    # --- Reglas de tarifa horaria ---
    def t_cost_rules():
        fuel = C.gql('mutation{ createFuelCostRule(createFuelCostRule:{code:"FUEL-QA",name:"Diésel QA",pricePerUnit:1.35,consumptionPerHour:14,currency:"USD",effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id pricePerUnit consumptionPerHour } }')
        R.ctx["fuel_rule"] = fuel["createFuelCostRule"]
        oil = C.gql('mutation{ createOilCostRule(createOilCostRule:{code:"OIL-QA",name:"Aceite motor QA",pricePerUnit:5.2,consumptionPerHour:0.6,currency:"USD",effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id pricePerUnit consumptionPerHour } }')
        R.ctx["oil_rule"] = oil["createOilCostRule"]
        grease = C.gql('mutation{ createGreaseCostRule(createGreaseCostRule:{code:"GRS-QA",name:"Grasa QA",pricePerUnit:8.0,consumptionPerHour:0.05,currency:"USD",effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id pricePerUnit consumptionPerHour } }')
        R.ctx["grease_rule"] = grease["createGreaseCostRule"]
        labor = C.gql('mutation{ createLaborCostRule(createLaborCostRule:{code:"LAB-QA",name:"Salario operador QA",value:6.25,currency:"USD",effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id value } }')
        R.ctx["labor_rule"] = labor["createLaborCostRule"]
        social = C.gql('mutation{ createSocialChargeRule(createSocialChargeRule:{code:"SOC-QA",name:"Carga social QA",percentage:35,effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id percentage } }')
        R.ctx["social_rule"] = social["createSocialChargeRule"]
        tax = C.gql('mutation{ createTaxRule(createTaxRule:{code:"TAX-QA",name:"Impuestos QA",annualAmount:950,effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id annualAmount } }')
        R.ctx["tax_rule"] = tax["createTaxRule"]
        capital = C.gql('mutation{ createCapitalCostRule(createCapitalCostRule:{code:"CAP-QA",name:"Costo capital QA",annualInterestRate:0.08,effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id annualInterestRate } }')
        R.ctx["capital_rule"] = capital["createCapitalCostRule"]
        profit = C.gql('mutation{ createProfitRule(createProfitRule:{code:"PRF-QA",name:"Utilidad QA",profitMarginPercentage:4,effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id profitMarginPercentage } }')
        R.ctx["profit_rule"] = profit["createProfitRule"]
        repair = C.gql('mutation{ createRepairRule(createRepairRule:{code:"REP-QA",name:"RyM QA",coefficient:0.9,effectiveDate:"2026-01-01T00:00:00Z",isActive:true}){ id coefficient } }')
        R.ctx["repair_rule"] = repair["createRepairRule"]
        ins = C.gql('mutation{ createInsuranceRate(createInsuranceRate:{code:"INS-QA",name:"Seguro QA",rate:0.015,effectiveDate:"2026-01-01T00:00:00Z"}){ id rate } }')
        R.ctx["insurance_rule"] = ins["createInsuranceRate"]
        pp1 = C.gql('mutation{ createPriceParameter(createPriceParameter:{code:"kw",name:"kw",value:0.18}){ id code value } }')
        pp2 = C.gql('mutation{ createPriceParameter(createPriceParameter:{code:"tire",name:"tire",value:420}){ id code value } }')
        R.expect(fnum(pp1["createPriceParameter"]["value"]) == 0.18, "parámetro kw")
        R.expect(fnum(pp2["createPriceParameter"]["value"]) == 420, "parámetro tire")
        return "10 reglas + 2 parámetros de precio creados"
    R.run("QA-03-01", "CU-04/RF-EXP: nomencladores de reglas de tarifa horaria (10 reglas)", t_cost_rules)

    def t_hourly_rate():
        q = ('mutation($eq:ID!,$ah:Float!,$fr:String,$or_:String,$gr:String,$lr:String,$sr:String,$tr:String,$rr:String,$cr:String,$pr:String){ calculateHourlyRate(input:{equipmentId:$eq,annualHours:$ah,'
             'fuelCostRuleId:$fr,oilCostRuleId:$or_,greaseCostRuleId:$gr,laborCostRuleId:$lr,socialChargeRuleId:$sr,'
             'taxRuleId:$tr,repairRuleId:$rr,capitalCostRuleId:$cr,profitRuleId:$pr}) { '
             'depreciationCostPerHour taxCostPerHour fuelCostPerHour oilCostPerHour greaseCostPerHour '
             'laborCostPerHour socialChargeCostPerHour capitalCostPerHour repairCostPerHour profitPerHour totalHourlyRate '
             'calculationDetails{ concept value formula } partidas{ grupo numero nombre formula origen importeHora editable valorDato1 valorDato2 } '
             'subtotales{ posesion operacion mantenimiento especial manoDeObra costoDirecto gastosIndirectos utilidad costoParada } } }')
        ctxv = R.ctx
        d = C.gql(q, {"eq": R.ctx["equipment_id"], "ah": 2496,
                      "fr": ctxv["fuel_rule"]["id"], "or_": ctxv["oil_rule"]["id"], "gr": ctxv["grease_rule"]["id"],
                      "lr": ctxv["labor_rule"]["id"], "sr": ctxv["social_rule"]["id"], "tr": ctxv["tax_rule"]["id"],
                      "rr": ctxv["repair_rule"]["id"], "cr": ctxv["capital_rule"]["id"], "pr": ctxv["profit_rule"]["id"]})
        res = d["calculateHourlyRate"]
        R.ctx["tarifa"] = res
        details = res["calculationDetails"]
        R.expect(len(details) >= 15, f"conceptos={len(details)} (esperados ≥15, modelo oficial)")
        R.expect(len(res["partidas"]) >= 21, f"partidas={len(res['partidas'])} (esperadas 21 PRECONS II)")
        return f"{len(details)} conceptos, {len(res['partidas'])} partidas, tarifa={res['totalHourlyRate']}"
    R.run("QA-03-02", "CU-04/RF-EXP-17: cálculo de tarifa horaria (15 conceptos + 21 partidas)", t_hourly_rate)

    def t_hourly_rate_math():
        res = R.ctx["tarifa"]
        ah = 2496.0
        eq_value = 120000.0

        dep = fnum(res["depreciationCostPerHour"])
        tax = fnum(res["taxCostPerHour"])
        fuel = fnum(res["fuelCostPerHour"])
        oil = fnum(res["oilCostPerHour"])
        grs = fnum(res["greaseCostPerHour"])
        lab = fnum(res["laborCostPerHour"])
        soc = fnum(res["socialChargeCostPerHour"])
        cap = fnum(res["capitalCostPerHour"])
        rep = fnum(res["repairCostPerHour"])
        total = fnum(res["totalHourlyRate"])
        sub = res["subtotales"]

        # --- fórmulas del modelo oficial con las reglas explícitas del wizard ---
        dep_expected = eq_value * 0.9 / (10 * ah)  # valor depreciable 90% ÷ vida útil en horas
        tax_expected = fnum(R.ctx["tax_rule"]["annualAmount"]) / ah
        fuel_expected = fnum(R.ctx["fuel_rule"]["pricePerUnit"]) * fnum(R.ctx["fuel_rule"]["consumptionPerHour"])
        oil_expected = fnum(R.ctx["oil_rule"]["pricePerUnit"]) * fnum(R.ctx["oil_rule"]["consumptionPerHour"])
        grs_expected = fnum(R.ctx["grease_rule"]["pricePerUnit"]) * fnum(R.ctx["grease_rule"]["consumptionPerHour"])
        lab_expected = fnum(R.ctx["labor_rule"]["value"])
        soc_expected = lab_expected * fnum(R.ctx["social_rule"]["percentage"]) / 100
        cap_expected = eq_value * fnum(R.ctx["capital_rule"]["annualInterestRate"]) / ah  # tasa en fracción (convención del seed)
        rep_expected = fnum(R.ctx["repair_rule"]["coefficient"]) * dep_expected

        checks = [("Dep/h", dep, dep_expected), ("Impuestos/h", tax, tax_expected), ("Fuel/h", fuel, fuel_expected),
                  ("Oil/h", oil, oil_expected), ("Grasa/h", grs, grs_expected), ("Labor/h", lab, lab_expected),
                  ("Social/h", soc, soc_expected), ("Capital/h", cap, cap_expected), ("RyM/h", rep, rep_expected)]
        for name, got, exp in checks:
            R.expect(abs(got - exp) < max(1e-6, abs(exp) * 0.01), f"{name}: esperado≈{exp:.4f}, obtenido={got:.4f}")
        # subtotal mano de obra = labor + carga social
        sub_lab = fnum(sub["manoDeObra"])
        R.expect(abs(sub_lab - (lab + soc)) < max(1e-6, sub_lab * 0.01), f"subtotal mano de obra: {sub_lab} vs {lab + soc}")
        R.expect(total > dep + fuel + lab, "tarifa total mayor que componentes")
        R.expect(abs(fnum(sub["costoParada"]) - total) < max(1e-4, total * 0.01), "costoParada == tarifa total")
        return "9 fórmulas verificadas con precisión <1%: Dep, Imp, Fuel, Oil, Grasa, Labor, Social, Capital, RyM"
    R.run("QA-03-03", "CU-04/RF-EXP-17: validación matemática de las fórmulas de tarifa horaria", t_hourly_rate_math)

    def t_hourly_rate_override():
        q = 'mutation($eq:ID!){ calculateHourlyRate(input:{equipmentId:$eq,annualHours:2496,laborCostPerHour:10.0}) { laborCostPerHour totalHourlyRate } }'
        d = C.gql(q, {"eq": R.ctx["equipment_id"]})
        R.expect(abs(fnum(d["calculateHourlyRate"]["laborCostPerHour"]) - 10.0) < 1e-9, "override manual respetado")
        return "override labor=10.0 aplicado"
    R.run("QA-03-04", "CU-04: overrides manuales en el cálculo de tarifa", t_hourly_rate_override)

    def t_profile_crud():
        d = C.gql('mutation{ createEquipmentHourlyCostProfile(createEquipmentHourlyCostProfile:{code:"QAPROF-' + sfx + '",name:"Perfil QA",equipmentType:"QA TipoEq ' + sfx + '",annualHours:2496,laborCostPerHour:6.25,partidas:[{grupo:1,numero:1,nombre:"Depreciación",formula:"V÷horas",importeHora:43.2},{grupo:2,numero:5,nombre:"Combustible",importeHora:18.9}]}){ id name annualHours partidas{ id numero importeHora } } }')
        prof = d["createEquipmentHourlyCostProfile"]
        R.expect(len(prof["partidas"]) == 2, f"partidas={len(prof['partidas'])}")
        R.ctx["profile_id"] = prof["id"]
        lst = C.gql('query($dto:PaginateDTO){ getEquipmentHourlyCostProfile(paginateDto:$dto){ count items{ id partidas{ numero } } } }', {"dto": {"take": 20}})
        R.expect(lst["getEquipmentHourlyCostProfile"]["count"] >= 1, "perfil listado con partidas")
        return "perfil de tarifa creado con 2 partidas"
    R.run("QA-03-05", "CU-04: perfil de tarifa horaria por equipo con partidas (CRUD)", t_profile_crud)

    # --- Consumos por tipo de equipo ---
    def t_fuel_consumption():
        d = C.gql('mutation($t:String!){ createFuelConsumption(createFuelConsumption:{description:"QA Consumo combustible",consumptionValue:12.5,equipmentTypeId:$t}){ id description consumptionValue equipmentType{ id } } }', {"t": R.ctx["eq_type_id"]})
        R.ctx["fuel_consumption_id"] = d["createFuelConsumption"]["id"]
        byt = C.gql('query($t:String!){ fuelConsumptionByEquipmentType(equipmentType:$t){ id nombre tipo consumoHora equipmentType } }', {"t": "QA TipoEq " + sfx})
        R.expect(len(byt["fuelConsumptionByEquipmentType"]) >= 1, "consumo por tipo de equipo")
        return "consumo combustible + consulta por tipo"
    R.run("QA-03-06", "CU-04: nomenclador de consumo de combustible + consulta por tipo de equipo", t_fuel_consumption)

    def t_oil_consumption():
        tables = C.gql('query{ getOilConsumptionTables{ id type ranges{ id powerInferior powerSuperior consumptionValue } } }')
        R.expect(tables["getOilConsumptionTables"] is not None, "tablas de consumo de aceite consultables")
        byt = C.gql('query($t:String!){ oilConsumptionByEquipmentType(equipmentType:$t){ id nombre tipo consumoHora ranges{ minPower maxPower consumptionPerHour } } }', {"t": "QA TipoEq " + sfx})
        R.expect(byt["oilConsumptionByEquipmentType"] is not None, "consumo aceite por tipo")
        return f"{len(tables['getOilConsumptionTables'] or [])} tablas de consumo de aceite"
    R.run("QA-03-07", "CU-04: tabla de consumo de aceites (hidráulico/transmisión) con rangos", t_oil_consumption)

    def t_grease_consumption():
        d = C.gql('mutation($t:String!){ createGreaseConsumption(createGreaseConsumption:{consumptionUnder100:0.04,consumption100to150:0.06,consumption150to200:0.08,consumptionOver200:0.1,equipmentTypeId:$t}){ id consumptionUnder100 consumption100to150 } }', {"t": R.ctx["eq_type_id"]})
        R.ctx["grease_consumption_id"] = d["createGreaseConsumption"]["id"]
        byt = C.gql('query($t:String!){ greaseConsumptionByEquipmentType(equipmentType:$t){ id ranges{ minPower maxPower consumptionPerHour } } }', {"t": "QA TipoEq " + sfx})
        R.expect(byt["greaseConsumptionByEquipmentType"] and len(byt["greaseConsumptionByEquipmentType"]) >= 1, "grasas por tipo con rangos de potencia")
        return "consumo grasas con 4 rangos de potencia"
    R.run("QA-03-08", "CU-04: consumo de grasas por rangos de potencia", t_grease_consumption)

    # --- Formularios / modelos SICON ---
    def t_form_126204():
        d = C.gql('mutation{ createForm126_204(input:{year:"2026",month:"12",brigade:"QA-1",data:{equipos:[{noInventario:"QA-INV-001",horasNorma:160,horasReales:145,porcentaje:90.6}]}}){ id year month brigade } }')
        R.ctx["form204_id"] = d["createForm126_204"]["id"]
        upd = C.gql('mutation($id:ID!){ updateForm126_204(input:{id:$id,brigade:"QA-2"}){ id brigade } }', {"id": R.ctx["form204_id"]})
        R.expect(upd["updateForm126_204"]["brigade"] == "QA-2", "update 126-204")
        lst = C.gql('query($dto:PaginateDTO){ form126_204Records(paginationDto:$dto){ count items{ id year month } } }', {"dto": {"take": 20}})
        R.expect(lst["form126_204Records"]["count"] >= 1, "126-204 listado")
        return "modelo 126-204: create+update+list"
    R.run("QA-03-09", "CU-04: modelo 126-204 (acumulado por trimestre) — CRUD", t_form_126204)

    def t_form_126241():
        d = C.gql('mutation{ createForm126_241(input:{year:"2026",month:"12",brigade:"QA-1",data:{totales:{norma:160,real:145}}}){ id year month } }')
        R.ctx["form241_id"] = d["createForm126_241"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ form126_241Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["form126_241Records"]["count"] >= 1, "126-241 listado")
        return "modelo 126-241 creado"
    R.run("QA-03-10", "CU-04: modelo 126-241 (explotación mensual) — CRUD", t_form_126241)

    def t_form_126254():
        d = C.gql('mutation{ createForm126_254(input:{year:"2026",month:"12",brigade:"QA-1",data:{conceptos:[{nombre:"combustible",importe:1890}]}}){ id year month } }')
        R.ctx["form254_id"] = d["createForm126_254"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ form126_254Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["form126_254Records"]["count"] >= 1, "126-254 listado")
        return "modelo 126-254 creado"
    R.run("QA-03-11", "CU-04: modelo 126-254 (conceptos de gastos) — CRUD", t_form_126254)

    def t_production_c33():
        d = C.gql('mutation{ createProductionC33(input:{year:"2026",month:"12",brigade:"QA-1",data:{produccion:[{equipo:"QA-INV-001",m2:5400,horas:145,rendimiento:37.24}]}}){ id year month brigade } }')
        R.ctx["c33_id"] = d["createProductionC33"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ productionC33Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["productionC33Records"]["count"] >= 1, "C33 listado")
        return "producción C33 creada"
    R.run("QA-03-12", "CU-04: producción C33 por brigada — CRUD", t_production_c33)

    def t_utilization_c34():
        d = C.gql('mutation{ createUtilizationC34(input:{year:"2026",month:"12",brigade:"QA-1",data:{utilizacion:[{equipo:"QA-INV-001",fhb:176,ftr:145,coef:0.82}]}}){ id year month } }')
        R.ctx["c34_id"] = d["createUtilizationC34"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ utilizationC34Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["utilizationC34Records"]["count"] >= 1, "C34 listado")
        return "utilización C34 creada"
    R.run("QA-03-13", "CU-04: utilización C34 (coeficiente FTR/FHB) — CRUD", t_utilization_c34)

    def t_work_order_c32a():
        d = C.gql('mutation{ createWorkOrderC32A(input:{year:"2026",month:"12",brigade:"QA-1",entityCode:"QAE",data:{orden:"OT-001",trabajo:"mantenimiento 250h",estado:"ABIERTA"}}){ id entityCode } }')
        R.ctx["c32a_id"] = d["createWorkOrderC32A"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ workOrderC32ARecords(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["workOrderC32ARecords"]["count"] >= 1, "C32A listado")
        return "orden de trabajo C32-A creada"
    R.run("QA-03-14", "CU-04/MANT: orden de trabajo C32-A — CRUD", t_work_order_c32a)

    def t_tariff_record():
        d = C.gql('mutation{ createTariff(input:{year:"2026",month:"12",brigade:"QA-1",data:{tarifa:[{equipo:"QA-INV-001",importeHora:99.5}]}}){ id year } }')
        R.ctx["tariff_id"] = d["createTariff"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ tariffRecords(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["tariffRecords"]["count"] >= 1, "tarifas listadas")
        return "tarifa registrada"
    R.run("QA-03-15", "CU-04: registro de tarifas aplicadas (tariff) — CRUD", t_tariff_record)

    def t_historical_series():
        d = C.gql('mutation{ createHistoricalSeries(input:{entityCode:"QAE",indicator:"DISPONIBILIDAD",year:"2025",value:0.87,data:{fuente:"balance"}}){ id indicator value year } }')
        R.ctx["hist_id"] = d["createHistoricalSeries"]["id"]
        R.expect(abs(fnum(d["createHistoricalSeries"]["value"]) - 0.87) < 1e-9, "valor histórico")
        lst = C.gql('query($dto:PaginateDTO){ historicalSeries(paginationDto:$dto){ count items{ id indicator } } }', {"dto": {"take": 20}})
        R.expect(lst["historicalSeries"]["count"] >= 1, "series listadas")
        return "serie histórica de indicador creada"
    R.run("QA-03-16", "CU-04/RF-BAL: serie histórica de indicadores — CRUD", t_historical_series)

    def t_indicator_dashboard():
        d = C.gql('mutation{ createIndicatorDashboard(input:{entityCode:"QAE",data:{disponibilidad:0.87,utilizacion:0.82,costoHora:99.5}}){ id entityCode } }')
        R.ctx["dashboard_id"] = d["createIndicatorDashboard"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ indicatorDashboards(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["indicatorDashboards"]["count"] >= 1, "dashboards listados")
        return "dashboard de indicadores creado"
    R.run("QA-03-17", "CU-04: dashboard de indicadores de explotación — CRUD", t_indicator_dashboard)


def phase4_mantenimiento(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F4 · Mantenimiento y Reparaciones (CU-05)")

    def t_mtp1():
        d = C.gql('mutation{ createMtp1(input:{planYear:"2026",sigla:"EQQA' + sfx + '",status:DRAFT,estimatedPlanYear:{servicios:[{tipo:"250h",cantidad:2}]},estimatedCurrentYear:{ejecutado:1}}){ id planYear sigla } }')
        R.ctx["mtp1_id"] = d["createMtp1"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp1Plans(paginationDto:$dto){ count items{ id planYear } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp1Plans"]["count"] >= 1, "MTP-1 listado")
        return "plan MTP-1 creado"
    R.run("QA-04-01", "CU-05: plan anual de mantenimiento MTP-1 — create + listado", t_mtp1)

    def t_mtp42():
        d = C.gql('mutation{ createMtp42(input:{data:{sigla:"EQQA' + sfx + '",recepcion:{equipo:"QA-INV-001",fecha:"2026-12-01",kms:1500}}}){ id } }')
        R.ctx["mtp42_id"] = d["createMtp42"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp42Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp42Records"]["count"] >= 1, "MTP4-2 listado")
        return "recepción MTP4-2 registrada"
    R.run("QA-04-02", "CU-05: recepción de equipo MTP4-2 — create + listado", t_mtp42)

    def t_mtp5():
        d = C.gql('mutation{ createMtp5(input:{data:{sigla:"EQQA' + sfx + '",agregado:{nombre:"Motor D6",estado:"Bueno"}}}){ id } }')
        R.ctx["mtp5_id"] = d["createMtp5"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp5Aggregates(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp5Aggregates"]["count"] >= 1, "MTP5 listado")
        return "agregados MTP5 registrados"
    R.run("QA-04-03", "CU-05: estado de agregados MTP-5 — create + listado", t_mtp5)

    def t_mtp6():
        d = C.gql('mutation{ createMtp6(input:{data:{sigla:"EQQA' + sfx + '",registro:{fecha:"2026-12-15",horometro:1450,actividad:"transporte"}}}){ id } }')
        R.ctx["mtp6_id"] = d["createMtp6"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp6Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp6Records"]["count"] >= 1, "MTP6 listado")
        return "registro MTP6 creado"
    R.run("QA-04-04", "CU-05: registro de explotación diario MTP-6 — create + listado", t_mtp6)

    def t_mtp8():
        d = C.gql('mutation{ createMtp8(input:{data:{sigla:"EQQA' + sfx + '",pieza:{nombre:"filtro aceite",cantidad:3,precio:12.5}}}){ id } }')
        R.ctx["mtp8_id"] = d["createMtp8"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp8SpareParts(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp8SpareParts"]["count"] >= 1, "MTP8 listado")
        return "piezas de repuesto MTP8 registradas"
    R.run("QA-04-05", "CU-05: piezas de repuesto MTP-8 — create + listado", t_mtp8)

    def t_mtp9():
        d = C.gql('mutation{ createMtp9(input:{data:{sigla:"EQQA' + sfx + '",incidencia:{tipo:"avería",fecha:"2026-12-10",descripcion:"fuga hidráulica"}}}){ id } }')
        R.ctx["mtp9_id"] = d["createMtp9"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp9Reports(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp9Reports"]["count"] >= 1, "MTP9 listado")
        return "informe de avería MTP9 creado"
    R.run("QA-04-06", "CU-05: informe de averías MTP-9 — create + listado", t_mtp9)

    def t_mtp10():
        d = C.gql('mutation{ createMtp10(input:{data:{sigla:"EQQA' + sfx + '",alerta:{fecha:"2026-12-11",mensaje:"mantenimiento próximo"}}}){ id } }')
        R.ctx["mtp10_id"] = d["createMtp10"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp10Warnings(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp10Warnings"]["count"] >= 1, "MTP10 listado")
        return "alerta MTP10 creada"
    R.run("QA-04-07", "CU-05: alertas/avisos MTP-10 — create + listado", t_mtp10)

    def t_mtp11():
        d = C.gql('mutation{ createMtp11(input:{data:{sigla:"EQQA' + sfx + '",bitacora:{fecha:"2026-12-14",horas:8,actividad:"operación normal"}}}){ id } }')
        R.ctx["mtp11_id"] = d["createMtp11"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp11Logbook(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp11Logbook"]["count"] >= 1, "MTP11 listado")
        return "bitácora MTP11 creada"
    R.run("QA-04-08", "CU-05: bitácora del equipo MTP-11 — create + listado", t_mtp11)

    def t_mtp12():
        d = C.gql('mutation{ createMtp12(input:{data:{sigla:"EQQA' + sfx + '",norma:{tipo:"250h",horas:250}}}){ id } }')
        R.ctx["mtp12_id"] = d["createMtp12"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp12Norms(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp12Norms"]["count"] >= 1, "MTP12 listado")
        return "normas MTP12 registradas"
    R.run("QA-04-09", "CU-05: normas de mantenimiento MTP-12 — create + listado", t_mtp12)

    def t_mtp13():
        d = C.gql('mutation{ createMtp13(input:{data:{sigla:"EQQA' + sfx + '",registro:{fecha:"2026-12-16",concepto:"reparación",importe:850}}}){ id } }')
        R.ctx["mtp13_id"] = d["createMtp13"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ mtp13Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["mtp13Records"]["count"] >= 1, "MTP13 listado")
        return "registro MTP13 creado"
    R.run("QA-04-10", "CU-05: registro de reparaciones MTP-13 — create + listado", t_mtp13)

    def t_nt1():
        d = C.gql('mutation{ createNt1(input:{data:{recepcion:{fecha:"2026-12-01",equipo:"QA-INV-001",estado:"Completo"}}}){ id } }')
        R.ctx["nt1_id"] = d["createNt1"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ nt1Receptions(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["nt1Receptions"]["count"] >= 1, "NT1 listado")
        return "NT1 creado"
    R.run("QA-04-11", "CU-05: recepción NT-1 — create + listado", t_nt1)

    def t_nt2():
        d = C.gql('mutation{ createNt2(input:{data:{orden:{numero:"OT-2026-001",trabajo:"cambio de aceite",estado:"PLANIFICADA"}}}){ id } }')
        R.ctx["nt2_id"] = d["createNt2"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ nt2WorkOrders(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["nt2WorkOrders"]["count"] >= 1, "NT2 listado")
        return "NT2 creado"
    R.run("QA-04-12", "CU-05: órdenes de trabajo NT-2 — create + listado", t_nt2)

    def t_nt3():
        d = C.gql('mutation{ createNt3(input:{data:{registro:{fecha:"2026-12-05",actividad:"mantenimiento 250h",ejecutado:true}}}){ id } }')
        R.ctx["nt3_id"] = d["createNt3"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ nt3Registers(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["nt3Registers"]["count"] >= 1, "NT3 listado")
        return "NT3 creado"
    R.run("QA-04-13", "CU-05: registro de mantenimiento NT-3 — create + listado", t_nt3)

    def t_nt4():
        d = C.gql('mutation{ createNt4(input:{data:{orden:{fecha:"2026-12-08",produccion:"movimiento de tierra",volumen:5400}}}){ id } }')
        R.ctx["nt4_id"] = d["createNt4"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ nt4ProductionOrders(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["nt4ProductionOrders"]["count"] >= 1, "NT4 listado")
        return "NT4 creado"
    R.run("QA-04-14", "CU-05: órdenes de producción NT-4 — create + listado", t_nt4)

    def t_t4():
        d = C.gql('mutation{ createT4(input:{data:{etiqueta:{equipo:"QA-INV-001",fecha:"2026-12-01"}}}){ id } }')
        R.ctx["t4_id"] = d["createT4"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ t4Tags(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["t4Tags"]["count"] >= 1, "T4 listado")
        return "T4 creado"
    R.run("QA-04-15", "CU-05: etiquetas T-4 — create + listado", t_t4)

    def t_tire_battery():
        d = C.gql('mutation{ createTireBattery(input:{entityCode:"QAE",data:{sigla:"EQQA' + sfx + '",neumatico:{medida:"12.00R20",cantidad:8,precio:420}}}){ id } }')
        R.ctx["tire_id"] = d["createTireBattery"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ tireBatteryRecords(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["tireBatteryRecords"]["count"] >= 1, "neumáticos listados")
        return "registro de neumáticos creado"
    R.run("QA-04-16", "CU-05: registro de neumáticos/baterías — create + listado", t_tire_battery)
