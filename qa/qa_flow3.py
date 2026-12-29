"""Fases 5-9: Balance (CU-06), Bajas/Traslados (CU-07), Reportes/Infra (CU-08), negativos y limpieza."""
from qa_lib import fnum
import qa_flow1


def phase5_balance(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F5 · Balance anual (CU-06)")

    def t_analysis_c35():
        d = C.gql('mutation{ createAnalysisC35(input:{year:"2026",month:"12",brigade:"QA-1",tariffApplied:99.5,chargeableTimeByEquipment:{QA:145},chargeableTimeByWork:{obraNorte:145},horizontalBalancing:{total:145},verticalBalancing:{equipos:1}}){ id year month tariffApplied } }')
        R.ctx["c35_id"] = d["createAnalysisC35"]["id"]
        R.expect(abs(fnum(d["createAnalysisC35"]["tariffApplied"]) - 99.5) < 1e-9, "tarifa aplicada C35")
        lst = C.gql('query($dto:PaginateDTO){ analysisC35Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["analysisC35Records"]["count"] >= 1, "C35 listado")
        return "análisis C35 creado y listado"
    R.run("QA-05-01", "CU-06: análisis C-35 (tiempo cargable, balances h/v) — CRUD", t_analysis_c35)

    def t_analysis_c37():
        d = C.gql('mutation{ createAnalysisC37(input:{year:"2026",month:"12",brigade:"QA-1",data:{resumen:{horas:145,importe:14427}}}){ id year } }')
        R.ctx["c37_id"] = d["createAnalysisC37"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ analysisC37Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["analysisC37Records"]["count"] >= 1, "C37 listado")
        return "análisis C37 creado"
    R.run("QA-05-02", "CU-06: análisis C-37 — CRUD", t_analysis_c37)

    def t_analysis_c38():
        d1 = C.gql('mutation{ createAnalysisC38_1(input:{year:"2026",month:"12",brigade:"QA-1",data:{balance:{disponible:176,efectivo:145}}}){ id year } }')
        R.ctx["c381_id"] = d1["createAnalysisC38_1"]["id"]
        d2 = C.gql('mutation{ createAnalysisC38_2(input:{year:"2026",month:"12",brigade:"QA-1",data:{indicadores:{disponibilidad:0.87}}}){ id year } }')
        R.ctx["c382_id"] = d2["createAnalysisC38_2"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ analysisC38_1Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        lst2 = C.gql('query($dto:PaginateDTO){ analysisC38_2Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["analysisC38_1Records"]["count"] >= 1, "C38-1 listado")
        R.expect(lst2["analysisC38_2Records"]["count"] >= 1, "C38-2 listado")
        return "análisis C38-1 y C38-2 creados"
    R.run("QA-05-03", "CU-06: análisis C-38-1 (capacidad real) y C-38-2 (indicadores) — CRUD", t_analysis_c38)

    def t_balance_models():
        d1 = C.gql('mutation{ createBalanceModel1(input:{data:{year:"2026",entidad:"QAE",capacidad:{real:5400,normada:6000}}}){ id } }')
        R.ctx["bm1_id"] = d1["createBalanceModel1"]["id"]
        d2 = C.gql('mutation{ createBalanceModel2(input:{data:{year:"2026",entidad:"QAE",tecnologia:{paralizado:2,total:10}}}){ id } }')
        R.ctx["bm2_id"] = d2["createBalanceModel2"]["id"]
        lst1 = C.gql('query($dto:PaginateDTO){ balanceModel1Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        lst2 = C.gql('query($dto:PaginateDTO){ balanceModel2Records(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst1["balanceModel1Records"]["count"] >= 1, "modelo 1 listado")
        R.expect(lst2["balanceModel2Records"]["count"] >= 1, "modelo 2 listado")
        return "balance modelos 1 y 2 creados"
    R.run("QA-05-04", "CU-06: balance anual modelos 1 y 2 (C-39-01/02) — CRUD", t_balance_models)

    def t_balance_c39():
        d = C.gql('mutation{ createBalanceC39(input:{data:{year:"2026",entidad:"QAE",tecnologico:{nuevos:1,bajas:0,existentes:9}}}){ id } }')
        R.ctx["c39_id"] = d["createBalanceC39"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ balanceC3901(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["balanceC3901"]["count"] >= 1, "C39 listado")
        return "balance tecnológico C-39-03 creado"
    R.run("QA-05-05", "CU-06: balance tecnológico C-39-03 — CRUD", t_balance_c39)

    def t_balance_validation():
        d = C.gql('mutation{ createBalanceValidation(input:{data:{year:"2026",entidad:"QAE",validacion:{c39vsc38:true,cuadratura:"OK"}}}){ id } }')
        R.ctx["bval_id"] = d["createBalanceValidation"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ balanceValidations(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["balanceValidations"]["count"] >= 1, "validaciones listadas")
        return "validación de balance creada"
    R.run("QA-05-06", "CU-06: validación de cuadratura del balance — CRUD", t_balance_validation)

    def t_dep_by_lp():
        d = C.gql('query($ids:[String!]!){ getDepreciationByLegalPersonIds(legalPersonIds:$ids,includeChildrens:true,paginationDto:{take:100}){ count items{ id initialValue bookValue } } }', {"ids": [R.ctx["osde_id"]]})
        count = d["getDepreciationByLegalPersonIds"]["count"]
        R.expect(count >= 1, f"depreciaciones en alcance={count}")
        return f"{count} depreciación(es) consolidada(s) por jerarquía"
    R.run("QA-05-07", "CU-06: depreciación consolidada por entidades (getDepreciationByLegalPersonIds)", t_dep_by_lp)

    def t_balance_calcs_model1():
        parque = [
            {"marcaModelo": "QA-YTO-C", "inventarioTotal": 10, "paralizado": 2, "valorInventarioBase": 500000,
             "mbBase": 8, "necesarioPlan": 9, "aRepararPlan": 3, "valorInventarioPlan": 480000,
             "sobrantes": 1, "bajas": 2, "reposicion": 1, "ampliacion": 0,
             "edadesMotor": {"0-3": 4, "4-7": 4, "8+": 2}, "edadesEquipo": {"0-3": 5, "4-7": 3, "8+": 2}},
            {"marcaModelo": "QA-KAM-55", "inventarioTotal": 6, "paralizado": 1, "valorInventarioBase": 300000,
             "mbBase": 5, "necesarioPlan": 5, "aRepararPlan": 2, "valorInventarioPlan": 290000,
             "sobrantes": 0, "bajas": 1, "reposicion": 1, "ampliacion": 0},
        ]
        d = C.gql('mutation($data:JSON){ createBalanceModel1(input:{data:$data}){ id } }',
                  {"data": {"year": "2026", "entidad": "QAE", "parque": parque}})
        R.ctx["bm1_calc_id"] = d["createBalanceModel1"]["id"]
        t = C.gql('query{ balanceModel1Totals(year:"2026", entidad:"QAE"){ total{ inventarioTotal paralizado activo mbBase valorInventarioBase necesarioPlan aRepararPlan valorInventarioPlan } edadesMotor{ rango cantidad } } }')
        tot = t["balanceModel1Totals"]["total"]
        R.expect(tot["inventarioTotal"] == 16, f"C8 total={tot['inventarioTotal']} (esperado 16)")
        R.expect(tot["paralizado"] == 3, f"C9 total={tot['paralizado']}")
        R.expect(abs(tot["activo"] - 13) < 1e-9, f"RF-BAL-02: C10 activo = C8-C9 = {tot['activo']}")
        R.expect(tot["mbBase"] == 13, f"C11 MB base={tot['mbBase']}")
        R.expect(tot["valorInventarioBase"] == 800000, f"C12={tot['valorInventarioBase']}")
        R.expect(tot["necesarioPlan"] == 14, f"C17={tot['necesarioPlan']}")
        R.expect(tot["aRepararPlan"] == 5, f"C18={tot['aRepararPlan']}")
        R.expect(tot["valorInventarioPlan"] == 770000, f"C23={tot['valorInventarioPlan']}")
        motores = {e["rango"]: e["cantidad"] for e in t["balanceModel1Totals"]["edadesMotor"]}
        R.expect(motores.get("0-3") == 4, f"RF-BAL-10 edades motor={motores}")
        return f"totals C8-C23 ok: activo={tot['activo']}, C17={tot['necesarioPlan']}"
    R.run("QA-05-08", "RF-BAL-02/03/08/09/10: totales recalculados del Modelo 1 (C8-C23 y edades)", t_balance_calcs_model1)

    def t_balance_calcs_projection():
        # Modelo 2 con base y plan (fila 1 VP plan 1.2M, EEMB base 100000 con +10%, EEHP base 250 con +8%,
        # UP base 0.8 con +5%, causales %MTP 12, %RG 8, %ROT 5)
        d = C.gql('mutation($data:JSON){ createBalanceModel2(input:{data:$data}){ id } }',
                  {"data": {"year": "2026", "entidad": "QAE",
                            "base": {"valorProduccion": 1000000, "valorInventario": 700000, "maquinasBasicas": 12,
                                     "eemb": 100000, "eehp": 250, "up": 0.8},
                            "plan": {}}})
        R.ctx["bm2_calc_id"] = d["createBalanceModel2"]["id"]
        q = ('query{ balanceModel2Projection(year:"2026", entidad:"QAE", plan:{valorProduccionPlan:1200000, '
             'incrementoEEHP:8, incrementoEEMB:10, incrementoUP:5, pctMTP:12, pctRG:8, pctROT:5, '
             'valorMecanizadoPlan:480000}){ filas{ numero plan base diferencia relacionPct formula } '
             'disponibilidadTecnicaPct totalMaquinasBasicas maquinasBasicasCalculadas gradoMecanizacionPct valorMecanizado } }')
        pr = C.gql(q)["balanceModel2Projection"]
        R.expect(abs(pr["disponibilidadTecnicaPct"] - 75) < 1e-6, f"RF-BAL-07: disponibilidad={pr['disponibilidadTecnicaPct']} (100-12-8-5=75)")
        R.expect(abs(pr["gradoMecanizacionPct"] - 40) < 1e-6, f"RF-BAL-12: GM={pr['gradoMecanizacionPct']} (480000/1200000*100=40)")
        eemb = 100000 * 1.10
        mb_calc = 1200000 / eemb
        R.expect(abs(pr["maquinasBasicasCalculadas"] - mb_calc) < 0.01, f"RF-BAL-04: MB calc={pr['maquinasBasicasCalculadas']} (VP/EEMB={round(mb_calc,4)})")
        fila1 = [f for f in pr["filas"] if f["numero"] == 1][0]
        R.expect(fila1["plan"] == 1200000 and fila1["diferencia"] == 200000 and fila1["relacionPct"] == 120, f"RF-BAL-11: fila1 plan/dif/rel={fila1['plan']}/{fila1['diferencia']}/{fila1['relacionPct']}")
        f24 = [f for f in pr["filas"] if f["numero"] == 24][0]
        R.expect(f24["formula"].startswith("F24"), f"fórmula fila24={f24['formula']}")
        return f"proyección ok: disp={pr['disponibilidadTecnicaPct']}%, GM={pr['gradoMecanizacionPct']}%"
    R.run("QA-05-09", "RF-BAL-04/05/07/11/12: proyección del Modelo 2 (MB=EEMB/VP, disponibilidad 100-(MTP+RG+ROT))", t_balance_calcs_projection)

    def t_balance_calcs_validations():
        # V1: C11 (13) = fila9 base (12) -> descuadre; V2: C12 800000 = 700000 -> descuadre;
        # V3: C17 (14) vs plan.maquinasBasicas ausente -> false; completamos plan para cuadrar
        d = C.gql('mutation($input:UpdateBalanceModel2Input!){ updateBalanceModel2(input:$input){ id } }',
                  {"input": {"id": R.ctx["bm2_calc_id"], "data": {"year": "2026", "entidad": "QAE", "base": {"valorProduccion": 1000000, "valorInventario": 700000, "maquinasBasicas": 12, "eemb": 100000, "eehp": 250, "up": 0.8}, "plan": {"maquinasBasicas": 14, "valorInventario": 770000}}}})
        v = C.gql('query{ balanceCrossValidations(year:"2026", entidad:"QAE"){ allOk validaciones{ codigo ok modelo1 modelo2 detalle } } }')["balanceCrossValidations"]
        byc = {x["codigo"]: x for x in v["validaciones"]}
        R.expect(len(v["validaciones"]) == 4, f"V1-V4 presentes={len(v['validaciones'])}")
        R.expect(byc["V3"]["ok"] is True and byc["V3"]["modelo1"] == 14, f"V3 MB plan={byc['V3']['modelo1']}={byc['V3']['modelo2']}")
        R.expect(byc["V4"]["ok"] is True and byc["V4"]["modelo2"] == 770000, f"V4 inventario plan={byc['V4']['modelo2']}")
        R.expect(byc["V1"]["ok"] is False, f"RF-BAL-14: V1 detecta descuadre (C11=13 vs fila9=12)")
        saved = C.gql('mutation{ saveBalanceValidations(year:"2026", entidad:"QAE"){ allOk validaciones{ codigo ok } } }')["saveBalanceValidations"]
        R.expect(saved["allOk"] is False, "saveBalanceValidations persiste y reporta allOk=false con descuadre")
        return f"V1-V4 ok: V1 descuadre detectado, V3/V4 cuadran; allOk={saved['allOk']}"
    R.run("QA-05-10", "RF-BAL-14: validaciones cruzadas V1-V4 y persistencia del resultado", t_balance_calcs_validations)

    def t_balance_freeze():
        fr = C.gql('mutation{ freezeBalance(year:"2026", entidad:"QAE", motivo:"QA certificación"){ frozen year } }')["freezeBalance"]
        R.expect(fr["frozen"] is True, "freezeBalance=true")
        blocked, err1 = C.try_gql('mutation($data:JSON){ createBalanceModel1(input:{data:$data}){ id } }',
                                  {"data": {"year": "2026", "entidad": "QAE", "inventarioTotal": 1}})
        R.expect(blocked is None and "congelado" in str(err1), f"create con balance congelado rechazado: {str(err1)[:80]}")
        blocked2, err2 = C.try_gql('mutation($input:UpdateBalanceModel2Input!){ updateBalanceModel2(input:$input){ id } }',
                                   {"input": {"id": R.ctx["bm2_calc_id"], "data": {}}})
        R.expect(blocked2 is None and "congelado" in str(err2), "update con balance congelado rechazado")
        st = C.gql('query{ balanceFreezeState(year:"2026", entidad:"QAE"){ frozen frozenAt motivo } }')["balanceFreezeState"]
        R.expect(st["frozen"] is True and st["frozenAt"], f"freezeState={st['frozen']} frozenAt={st['frozenAt'][:10]}")
        un = C.gql('mutation{ unfreezeBalance(year:"2026", entidad:"QAE"){ frozen } }')["unfreezeBalance"]
        R.expect(un["frozen"] is False, "unfreezeBalance=false")
        ok_create = C.gql('mutation($data:JSON){ createBalanceModel1(input:{data:$data}){ id } }',
                          {"data": {"year": "2026", "entidad": "QAE-POST", "inventarioTotal": 1}})
        R.expect("id" in ok_create.get("createBalanceModel1", {}), "create tras descongelar permitido")
        C.gql('mutation($id:[ID!]!){ deleteBalanceModel1(id:$id) }', {"id": [ok_create["createBalanceModel1"]["id"]]})
        return "freeze bloquea create/update, unfreeze habilita (RF-BAL-14)"
    R.run("QA-05-11", "RF-BAL-14: congelado/descongelado del balance certificado", t_balance_freeze)


def phase6_bajas(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F6 · Bajas técnicas y traslados (CU-07)")

    def t_create_second_equipment():
        q = ('mutation($cl:String!,$lp:String!,$ts:String!,$cs:String!) { createEquipment(createEquipment:{'
             'noInventary:"QA-INV-' + sfx + '-002",sNumber:"SN-' + sfx + '-002",tuition:"QAT-' + sfx + 'B",'
             'adqValue:80000,price:80000,initialValue:"80000",useLife:8,manofactureYear:2020,startUp:2022,'
             'fundamental:1,isDecommissioned:false,original:true,'
             'classifier:$cl,legalPerson:$lp,technicalState:$ts,currentSituation:$cs}) { id noInventary } }')
        d = C.gql(q, {"cl": R.ctx["classifier_id"], "lp": R.ctx["ueb_id"], "ts": R.ctx["tech_state_id"], "cs": R.ctx["current_situation_id"]})
        R.ctx["equipment2_id"] = d["createEquipment"]["id"]
        return "equipo 2 creado para flujo de baja"
    R.run("QA-06-01", "CU-07: equipo adicional para el flujo de baja/traslado", t_create_second_equipment)

    def t_create_tech_request():
        q = ('mutation($eq:String!){ createRequestForTechnicalDowngrade(createRequestForTechnicalDowngradeInput:{'
             'equipmentId:$eq,requestDate:"2026-12-01",stoppageDate:"2026-12-05",repairsNumber:3,'
             'estimatedRepairCost:45000,techEvaluation:"Daño mayor al 60%",economicEvaluation:"Reparación no rentable",'
             'commissionConclusions:"Procede la baja técnica",destination:"Almacenamiento",'
             'attBasicParams:{motor:"Dañado"},techParams:{presion:0},otherBasicParams:{observacion:"QA"}}){ id requestDate description equipment{ id noInventary } } }')
        d = C.gql(q, {"eq": R.ctx["equipment2_id"]})
        R.ctx["tech_request_id"] = d["createRequestForTechnicalDowngrade"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ getRequestsForTechnicalDowngrades(paginationDto:$dto){ count items{ id state{ id name } equipment{ id } } } }', {"dto": {"take": 50}})
        found = [i for i in lst["getRequestsForTechnicalDowngrades"]["items"] if i["id"] == R.ctx["tech_request_id"]]
        R.expect(len(found) == 1, "solicitud en listado")
        return f"solicitud de baja técnica creada id={R.ctx['tech_request_id'][:8]}"
    R.run("QA-06-02", "CU-07/RF-INV-16: crear solicitud de baja técnica con evaluación", t_create_tech_request)

    def t_approve_tech():
        d = C.gql('mutation($ids:[String!]!){ approveRequestForTechnicalDowngrades(requestForTechnicalDowngrades:{ids:$ids,securityUserData:{fullName:"QA Admin",roles:[{name:"ADMIN"}]}}) }', {"ids": [R.ctx["tech_request_id"]]})
        R.expect(d["approveRequestForTechnicalDowngrades"] is True, "aprobación devuelta true")
        lst = C.gql('query($dto:PaginateDTO){ getRequestsForTechnicalDowngrades(paginationDto:$dto){ items{ id approvalDate state{ name } approvedByName } } }', {"dto": {"take": 50}})
        item = [i for i in lst["getRequestsForTechnicalDowngrades"]["items"] if i["id"] == R.ctx["tech_request_id"]][0]
        st_name = (item.get("state") or {}).get("name") if item.get("state") else None
        R.expect(item["approvalDate"] is not None, "fecha de aprobación registrada")
        return f"aprobada: estado={st_name}, responsable={item['approvedByName']}"
    R.run("QA-06-03", "CU-07/RF-INV-16: aprobar baja técnica (fecha + responsable + estado)", t_approve_tech)

    def t_equipment_decommissioned():
        d = C.gql('query($id:ID!){ getEquipmentById(id:$id){ id noInventary isDecommissioned downgradeType downgradeDate } }', {"id": R.ctx["equipment2_id"]})
        eq = d["getEquipmentById"]
        R.expect(eq.get("isDecommissioned") is True, f"RF-INV-16: isDecommissioned={eq.get('isDecommissioned')}")
        R.ctx["equipment2_decommissioned"] = True
        return "RF-INV-16 ok: equipo marcado de baja (isDecommissioned=true)"
    R.run("QA-06-04", "CU-07: estado del equipo tras baja técnica (isDecommissioned)", t_equipment_decommissioned)

    def t_create_transfer_request():
        q = ('mutation($eq:String!,$emisora:String!,$receptora:String!,$prov:String!,$dt:String!){ createRequestForTransferDowngrade(createRequestForTransferDowngradeInput:{'
             'equipmentId:$eq,issuingLegalPersonId:$emisora,receivingLegalPersonId:$receptora,provinceId:$prov,downgradeTypeId:$dt,'
             'requestDate:"2026-12-10",reason:"Reasignación por obra",replacement:true,capRepair:false,saleValue:45000,'
             'applicantContRol:"QA Contable",applicantDirectorRol:"QA Director",interestedContRol:"QA Int Cont",interestedDirectorRol:"QA Int Dir"}){ id requestDate reason issuingLegalPerson{ id } receivingLegalPerson{ id } state{ id name } } }')
        d = C.gql(q, {"eq": R.ctx["equipment_id"], "emisora": R.ctx["ueb_id"], "receptora": R.ctx["empresa_id"],
                      "prov": R.ctx["province_id"], "dt": (R.ctx["transfer_types"][0]["id"] if R.ctx.get("transfer_types") else None)})
        R.ctx["transfer_request_id"] = d["createRequestForTransferDowngrade"]["id"]
        return f"solicitud de traslado creada id={R.ctx['transfer_request_id'][:8]}"
    R.run("QA-06-05", "CU-07/RF-INV-15: crear solicitud de traslado entre entidades", t_create_transfer_request)

    def t_approve_transfer():
        d = C.gql('mutation($ids:[String!]!){ approveTransfersRequestForTransfersDowngrades(requestForTransfersDowngrades:{ids:$ids,securityUserData:{fullName:"QA Admin"}}) }', {"ids": [R.ctx["transfer_request_id"]]})
        R.expect(d["approveTransfersRequestForTransfersDowngrades"] is True, "aprobación de traslado")
        lst = C.gql('query($dto:PaginateDTO){ getRequestsForTransfersDowngrades(paginationDto:$dto){ items{ id approvalDate state{ name } receivingLegalPerson{ id } } } }', {"dto": {"take": 50}})
        item = [i for i in lst["getRequestsForTransfersDowngrades"]["items"] if i["id"] == R.ctx["transfer_request_id"]][0]
        R.expect(item["approvalDate"] is not None, "fecha de aprobación del traslado")
        # RF-INV-15: el equipo debe quedar en la entidad receptora
        eq = C.gql('query($id:ID!){ getEquipmentById(id:$id){ id legalPerson{ id name } } }', {"id": R.ctx["equipment_id"]})
        R.expect(eq["getEquipmentById"]["legalPerson"]["id"] == R.ctx["empresa_id"], f"equipo en entidad receptora={eq['getEquipmentById']['legalPerson']['id']}")
        return f"traslado aprobado; equipo reubicado a {(eq['getEquipmentById']['legalPerson'] or {}).get('name')}"
    R.run("QA-06-06", "CU-07/RF-INV-15: aprobar traslado y reubicar el equipo", t_approve_transfer)

    def t_late_requests_report():
        d = C.gql('query($ids:[String!]!){ findAllTransferDischargeRequests(legalPersonIds:$ids,includeChildren:true,requestType:"transfer",paginationDto:{take:50}){ count items{ id requestDate } } }', {"ids": [R.ctx["osde_id"]]})
        R.expect(d["findAllTransferDischargeRequests"] is not None, "reporte de solicitudes consultable")
        return f"solicitudes (todas las fechas)={d['findAllTransferDischargeRequests']['count']}"
    R.run("QA-06-07", "CU-07/RF-INF-01: reporte de solicitudes de baja/traslado por rama", t_late_requests_report)

    def t_create_deny_tech_request():
        # tercer equipo para denegación
        q = ('mutation($cl:String!,$lp:String!,$ts:String!,$cs:String!) { createEquipment(createEquipment:{'
             'noInventary:"QA-INV-' + sfx + '-003",sNumber:"SN-' + sfx + '-003",adqValue:60000,price:60000,initialValue:"60000",useLife:10,'
             'isDecommissioned:false,original:true,classifier:$cl,legalPerson:$lp,technicalState:$ts,currentSituation:$cs}) { id } }')
        d = C.gql(q, {"cl": R.ctx["classifier_id"], "lp": R.ctx["ueb_id"], "ts": R.ctx["tech_state_id"], "cs": R.ctx["current_situation_id"]})
        eq3 = d["createEquipment"]["id"]
        q2 = 'mutation($eq:String!){ createRequestForTechnicalDowngrade(createRequestForTechnicalDowngradeInput:{equipmentId:$eq,requestDate:"2026-12-02",repairsNumber:1,estimatedRepairCost:1000,techEvaluation:"Daño menor",economicEvaluation:"Reparable"}){ id } }'
        d2 = C.gql(q2, {"eq": eq3})
        rid = d2["createRequestForTechnicalDowngrade"]["id"]
        d3 = C.gql('mutation($ids:[String!]!){ denyRequestForTechnicalDowngrades(requestForTechnicalDowngrades:{ids:$ids,securityUserData:{fullName:"QA Admin"}}) }', {"ids": [rid]})
        R.expect(d3["denyRequestForTechnicalDowngrades"] is True, "denegación devuelta true")
        lst = C.gql('query($dto:PaginateDTO){ getRequestsForTechnicalDowngrades(paginationDto:$dto){ items{ id state{ name } } } }', {"dto": {"take": 50}})
        item = [i for i in lst["getRequestsForTechnicalDowngrades"]["items"] if i["id"] == rid][0]
        st = (item.get("state") or {}).get("name") if item.get("state") else "(sin estado)"
        R.ctx["deny_equipment_id"] = eq3
        return f"solicitud denegada, estado={st}"
    R.run("QA-06-08", "CU-07/RF-INV-16: denegar solicitud de baja técnica (flujo alternativo)", t_create_deny_tech_request)

    def t_downgrade_states_list():
        d = C.gql('query($dto:PaginateDTO){ getRequestForDowngradeState(paginationDto:$dto){ count items{ id name } } }', {"dto": {"take": 50}})
        names = [i["name"] for i in d["getRequestForDowngradeState"]["items"]]
        return f"estados disponibles: {', '.join(names[:6])}"
    R.run("QA-06-09", "CU-07: catálogo de estados de solicitudes de baja", t_downgrade_states_list)


def phase7_reportes_infra(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F7 · Reportes e infraestructura (CU-08)")

    def t_generate_report():
        d = C.gql('mutation{ generateReport(input:{fileName:"reporte_qa_' + sfx + '",data:"[{noInventario:\'QA-INV-001\',valor:120000}]"}){ pdf xls } }')
        out = d["generateReport"]
        has_pdf = bool(out.get("pdf"))
        has_xls = bool(out.get("xls"))
        R.expect(has_pdf or has_xls, "reporte generado en algún formato")
        return f"pdf={has_pdf}, xls={has_xls}"
    R.run("QA-07-01", "CU-08/RF-INF: generación de reporte (PDF/Excel) con datos", t_generate_report)

    def t_favorites():
        d = C.gql('mutation{ createFavorite(createFavoriteInput:{name:"QA Favorito ' + sfx + '",default:true,public:false,filterBy:{entidad:"QAE"}}){ id name } }')
        fid = d["createFavorite"]["id"]
        upd = C.gql('mutation($id:ID!){ updateFavorite(updateFavoriteInput:{id:$id,name:"QA Favorito v2"}){ id name } }', {"id": fid})
        R.expect(upd["updateFavorite"]["name"] == "QA Favorito v2", "favorito actualizado")
        lst = C.gql('query($dto:PaginateDTO){ findAllFavoriteDto(paginationDto:$dto){ count items{ id name } } }', {"dto": {"take": 20}})
        R.expect(lst["findAllFavoriteDto"]["count"] >= 1, "favoritos listados")
        del_ = C.gql('mutation($id:ID!){ removeFavorite(id:$id) }', {"id": fid})
        R.expect(del_["removeFavorite"] is True, "favorito eliminado")
        return "favorito: create+update+list+delete"
    R.run("QA-07-02", "CU-08/RF-INF: favoritos de reportes — CRUD completo", t_favorites)

    def t_report_config():
        d = C.gql('mutation{ createReportConfig(createReportConfig:{reportName:"QA Reporte ' + sfx + '",reportType:"INVENTARIO",entityCode:"QAE",isActive:true}){ id reportName } }')
        R.ctx["report_config_id"] = d["createReportConfig"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ reportConfigs(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["reportConfigs"]["count"] >= 1, "configs listadas")
        return "configuración de reporte creada"
    R.run("QA-07-03", "CU-08/RF-INF: configuración de reportes — create + listado", t_report_config)

    def t_audit_log():
        d = C.gql('mutation{ createAuditLog(createAuditLog:{action:"CREATE",entityCode:"QAE",tableName:"equipment",recordId:"qa-1",newValues:{estado:"nuevo"},userId:"qa"}){ id action tableName } }')
        R.ctx["audit_id"] = d["createAuditLog"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ auditLogs(paginationDto:$dto){ count items{ id action } } }', {"dto": {"take": 20}})
        R.expect(lst["auditLogs"]["count"] >= 1, "auditoría listada")
        return "log de auditoría creado y listado"
    R.run("QA-07-04", "CU-08/RF-INF-04: log de auditoría — create + listado", t_audit_log)

    def t_notifications():
        d = C.gql('mutation{ createNotification(createNotification:{title:"QA Notificación",message:"Prueba QA",type:"INFO",read:false}){ id title } }')
        nid = d["createNotification"]["id"]
        upd = C.gql('mutation($id:ID!){ updateNotification(updateNotification:{id:$id,read:true}){ id read } }', {"id": nid})
        R.expect(upd["updateNotification"]["read"] is True, "notificación marcada leída")
        lst = C.gql('query($dto:PaginateDTO){ notifications(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["notifications"]["count"] >= 1, "notificaciones listadas")
        dele = C.gql('mutation($id:ID!){ deleteNotification(id:[$id]) }', {"id": nid})
        R.expect(dele["deleteNotification"] is True, "notificación eliminada")
        return "notificación: create+update+list+delete"
    R.run("QA-07-05", "CU-08/RF-INF: notificaciones — CRUD completo", t_notifications)

    def t_user_roles():
        d = C.gql('mutation{ createUserRole(createUserRole:{userName:"qa_user_' + sfx + '",role:"OPERADOR",entityCode:"QAE",isActive:true}){ id userName } }')
        R.ctx["user_role_id"] = d["createUserRole"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ userRoles(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 20}})
        R.expect(lst["userRoles"]["count"] >= 1, "roles listados")
        return "rol de usuario creado"
    R.run("QA-07-06", "CU-08/RF-INF: roles de usuario por entidad — create + listado", t_user_roles)

    def t_insumos():
        d = C.gql('mutation{ createInsumosFromNomenclators(input:{items:[{description:"QA Aceite motor",classification:"ACEITE_MOTOR",price:5.2,startDate:"2026-01-01"},{description:"QA Diésel",classification:"COMBUSTIBLE",price:1.35,startDate:"2026-01-01"}]}){ id description classification currentPrice } }')
        items = d["createInsumosFromNomenclators"] or []
        R.expect(len(items) >= 2, f"insumos creados={len(items)}")
        R.ctx["insumo_ids"] = [i["id"] for i in items]
        lst = C.gql('query($dto:PaginateDTO){ getInsumo(paginateDto:$dto){ count items{ id description } } }', {"dto": {"take": 50}})
        R.expect(lst["getInsumo"]["count"] >= 2, "insumos listados")
        prices = C.gql('query($id:String!){ getInsumoPrices(insumoId:$id){ id price startDate } }', {"id": items[0]["id"]})
        R.expect(len(prices["getInsumoPrices"]) >= 1, "histórico de precios")
        return f"insumos creados={len(items)} con histórico de precios"
    R.run("QA-07-07", "CU-02/08: nomenclador de insumos con histórico de precios", t_insumos)

    def t_equipment_standard():
        d = C.gql('mutation($u:String!,$eq:String!){ createEquipmentStandard(createEquipmentStandardInput:{code:"QA-STD-' + sfx + '",operationDescription:"Movimiento de tierra QA",capacity:"500 m3/h",type:"MOVIMIENTO",uomId:$u,selectedEquipments:[$eq]}) }', {"u": R.ctx["uom_id"], "eq": R.ctx["equipment_id"]})
        R.expect(d["createEquipmentStandard"] in (True, None), "estándar creado")
        lst = C.gql('query($dto:PaginateDTO){ findAllEquipmentStandardPagination(paginationDto:$dto){ count items{ id code } } }', {"dto": {"take": 20}})
        R.expect(lst["findAllEquipmentStandardPagination"]["count"] >= 1, "estándares listados")
        return "rendimiento estándar creado con equipo seleccionado"
    R.run("QA-07-08", "CU-02: rendimiento estándar por operación (equipmentStandard)", t_equipment_standard)


def phase8_negativos(R, anon):
    C = R.ctx["admin"]
    R.phase("F8 · Pruebas negativas y de robustez")

    def t_bad_syntax():
        data, errors = anon.try_gql("{ syntax invalid {{{")
        R.expect(errors is not None, "GraphQL devuelve error de sintaxis")
        return "error de sintaxis gestionado"
    R.run("QA-08-01", "Robustez: sintaxis GraphQL inválida → error controlado", t_bad_syntax)

    def t_unknown_field():
        data, errors = anon.try_gql("{ getUom(paginationDto:{take:5}){ items{ id campoQueNoExiste } } }")
        R.expect(errors is not None, "error por campo inexistente")
        return "validación de esquema activa"
    R.run("QA-08-02", "Robustez: campo inexistente → error de validación de esquema", t_unknown_field)

    def t_nonexistent_equipment():
        d = C.gql('query{ getEquipmentById(id:"00000000-0000-0000-0000-000000000000"){ id noInventary } }')
        R.expect(d["getEquipmentById"] is None, "equipo inexistente → null")
        return "null sin crash"
    R.run("QA-08-03", "Robustez: equipo inexistente por ID → null (sin crash)", t_nonexistent_equipment)

    def t_nonexistent_eq_calc():
        data, errors = C.try_gql('mutation{ calculateHourlyRate(input:{equipmentId:"00000000-0000-0000-0000-000000000000",annualHours:2496}){ totalHourlyRate } }')
        R.expect(errors is not None and len(errors) > 0, "error esperado en cálculo sin equipo")
        return "error: " + str(errors[0].get("message", ""))[:60]
    R.run("QA-08-04", "Robustez: tarifa horaria de equipo inexistente → NotFoundException", t_nonexistent_eq_calc)

    def t_bad_pagination():
        d = C.gql('query($dto:PaginateDTO){ getCountry(paginationDto:$dto){ count items{ id } } }', {"dto": {"take": 0}})
        R.expect(d["getCountry"] is not None, "paginación take=0 gestionada")
        d2 = C.gql('query($dto:PaginateDTO){ getCountry(paginationDto:$dto){ count items{ id } } }', {"dto": {"skip": 9999, "take": 10}})
        R.expect(d2["getCountry"]["count"] == 0 or len(d2["getCountry"]["items"]) == 0, "skip fuera de rango → vacío")
        return "paginación extrema gestionada"
    R.run("QA-08-05", "Robustez: paginación extrema (take=0, skip fuera de rango)", t_bad_pagination)

    def t_filter_pagination():
        d = C.gql('query($dto:PaginateDTO){ getCountry(paginationDto:$dto){ count items{ id name } } }',
                  {"dto": {"take": 50, "searchFields": [{"field": "name", "operation": "CONTAINS", "values": ["Cuba"]}]}})
        found = d["getCountry"]["count"]
        R.expect(found >= 1, f"filtro CONTAINS Cuba → {found}")
        return f"filtro por nombre funciona ({found} resultado)"
    R.run("QA-08-06", "Filtrado: PaginateDTO con SearchField CONTAINS sobre name", t_filter_pagination)

    def t_delete_nonexistent():
        data, errors = C.try_gql('mutation{ deleteCountry(id:["00000000-0000-0000-0000-000000000000"]) }')
        R.expect(errors is None or data.get("deleteCountry") in (True, False), "borrado de id inexistente sin crash")
        return "sin crash al borrar id inexistente"
    R.run("QA-08-07", "Robustez: borrado de ID inexistente no debe romper el sistema", t_delete_nonexistent)

    def t_nested_filter():
        d = C.gql('query($dto:PaginateDTO){ getModel(paginationDto:$dto){ count items{ id name brand{ name } } } }',
                  {"dto": {"take": 50, "searchFields": [{"field": "brand.name", "operation": "CONTAINS", "values": ["QA Brand"]}]}})
        R.expect(d["getModel"] is not None, "query con filtro anidado")
        return f"filtro anidado brand.name → {d['getModel']['count']} resultados"
    R.run("QA-08-08", "Filtrado avanzado: filtros por relaciones anidadas (brand.name)", t_nested_filter)


def phase9_limpieza(R, anon):
    C = R.ctx["admin"]
    sfx = qa_flow1.TS
    R.phase("F9 · Limpieza y verificación de borrado (CRUD)")

    def t_delete_equipment():
        # RF-INV-20: solo se eliminan equipos con baja aprobada
        deletable = R.ctx.get("equipment2_id") if R.ctx.get("equipment2_decommissioned") else None
        blocked = [i for i in (R.ctx.get("equipment_id"), R.ctx.get("deny_equipment_id")) if i]
        rejected_ok = False
        for bid in blocked:
            data, errors = C.try_gql('mutation($ids:[ID!]!){ removeEquipment(ids:$ids) }', {"ids": [bid]})
            if errors and "RF-INV-20" in str(errors[0].get("message", "")):
                rejected_ok = True
        R.expect(rejected_ok or not blocked, "RF-INV-20: rechaza eliminar equipo activo sin baja aprobada")
        deleted = 0
        if deletable:
            d = C.gql('mutation($ids:[ID!]!){ removeEquipment(ids:$ids) }', {"ids": [deletable]})
            R.expect(d["removeEquipment"] is True, "equipo de baja eliminado")
            deleted = 1
        return f"RF-INV-20 validado ({len(blocked)} rechazados), {deleted} equipo(s) de baja eliminado(s)"
    if R.ctx.get("equipment2_id"):
        R.run("QA-09-01", "CRUD/RF-INV-20: eliminación solo con baja aprobada", t_delete_equipment)
    else:
        R.run("QA-09-01", "CRUD/RF-INV-20: eliminación solo con baja aprobada", lambda: "sin equipos que borrar")

    def t_delete_lp():
        ids = [i for i in (R.ctx.get("ueb_id"), R.ctx.get("empresa_id"), R.ctx.get("osde_id")) if i]
        if not ids:
            return "sin entidades que borrar"
        data, errors = C.try_gql('mutation($ids:[ID!]){ deleteLegalPerson(ids:$ids) }', {"ids": ids})
        if errors:
            # La integridad referencial protege entidades con equipos/hijos aún enlazados
            msg = str(errors[0].get("message", ""))
            R.expect("FOREIGN KEY" in msg or "constraint" in msg.lower(), f"error esperado de integridad: {msg[:80]}")
            return "integridad referencial activa: la entidad conserva registros enlazados"
        R.expect(data["deleteLegalPerson"] is True, "entidades borradas")
        return "jerarquía de entidades de prueba eliminada"
    R.run("QA-09-02", "CRUD: integridad referencial al eliminar entidades legales", t_delete_lp)

    def t_delete_nomenclators():
        n = 0
        for key, mut in [("model_id", 'mutation($id:[ID!]){ removeModel(ids:$id) }'),
                         ("brand_id", 'mutation($id:[ID!]){ removeBrand(ids:$id) }'),
                         ("eq_type_id", 'mutation($id:[ID!]){ removeEquipmentType(ids:$id) }'),
                         ("eq_group_id", 'mutation($id:[ID!]){ removeEquipmentGroup(ids:$id) }'),
                         ("machinery_id", 'mutation($id:[ID!]){ removeMachineryType(ids:$id) }'),
                         ("engine_type_id", 'mutation($id:[ID!]){ removeEngineType(ids:$id) }'),
                         ("tech_state_id", 'mutation($id:[ID!]){ removeTechnicalState(ids:$id) }'),
                         ("current_situation_id", 'mutation($id:[ID!]){ removeCurrentSituation(ids:$id) }'),
                         ("coef_id", 'mutation($id:[ID!]){ removeCoefficient(ids:$id) }'),
                         ("salary_id", 'mutation($id:[ID!]){ removeSalaryScale(ids:$id) }'),
                         ("uom_id", 'mutation($id:[ID!]){ deleteUom(ids:$id) }'),
                         ("fuel_id", 'mutation($id:[ID!]){ removeFuel(ids:$id) }'),
                         ("fuel_type_id", 'mutation($id:[ID!]){ removeFuelType(ids:$id) }'),
                         ("oil_id", 'mutation($id:[ID!]){ removeOil(ids:$id) }'),
                         ("oil_type_id", 'mutation($id:[ID!]){ removeOilType(ids:$id) }'),
                         ("grease_id", 'mutation($id:[ID!]){ removeGrease(ids:$id) }'),
                         ("grease_type_id", 'mutation($id:[ID!]){ removeGreaseType(ids:$id) }'),
                         ("operation_id", 'mutation($id:[ID!]){ deleteOperation(ids:$id) }'),
                         ("fuel_consumption_id", 'mutation($id:[ID!]){ deleteFuelConsumption(ids:$id) }'),
                         ("grease_consumption_id", 'mutation($id:[ID!]){ removeGreaseConsumption(ids:$id) }'),
                         ("downgrade_component_id", 'mutation($id:[ID!]){ removeDowngradeComponent(ids:$id) }'),
                         ("downgrade_component_state_id", 'mutation($id:[ID!]){ removeDowngradeComponentState(ids:$id) }')]:
            rid = R.ctx.get(key)
            if rid:
                try:
                    d = C.gql(mut, {"id": [rid]})
                    if d and any(v is True for v in d.values()):
                        n += 1
                except Exception:
                    pass  # protegido por integridad referencial (registros enlazados)
        R.expect(n >= 10, f"borrados={n}/22 nomencladores")
        return f"{n} nomencladores de prueba eliminados (los enlazados quedan protegidos por integridad referencial)"
    R.run("QA-09-03", "CRUD: limpieza masiva de nomencladores de prueba", t_delete_nomenclators)

    def t_delete_user_role():
        rid = R.ctx.get("user_role_id")
        if rid:
            d = C.gql('mutation($id:ID!){ deleteUserRole(id:[$id]) }', {"id": rid})
            R.expect(d["deleteUserRole"] is True, "rol borrado")
        return "rol de usuario de prueba eliminado"
    R.run("QA-09-04", "CRUD: eliminación de rol de usuario de prueba", t_delete_user_role)
