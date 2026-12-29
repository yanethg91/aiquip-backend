"""Fases 0-2: Autenticación, Nomencladores e Inventario (CU-01 a CU-03)."""
from qa_lib import fnum

TS = str(int(__import__("time").time()) % 100000)  # sufijo único por ejecución


def phase0_auth(R, anon):
    R.phase("F0 · Salud y Autenticación (CU-01)")

    def t_health():
        data = anon.gql("{ __typename }")
        return data["__typename"]
    R.run("QA-00-01", "Endpoint GraphQL operativo (health check __typename)", t_health)

    def t_login():
        data = anon.gql("mutation($u:String!,$p:String!){ login(input:{username:$u,password:$p}){ token user{ id username role fullName } } }",
                        {"u": "admin", "p": "admin123"})
        R.expect(data["login"] and data["login"]["token"], "login sin token")
        R.expect(data["login"]["user"]["role"] == "ADMIN", f"rol={data['login']['user']['role']}")
        R.ctx["admin_token"] = data["login"]["token"]
        R.ctx["admin"] = anon
        R.ctx["admin"].token = data["login"]["token"]
        return f"rol={data['login']['user']['role']}, user={data['login']['user']['username']}"
    R.run("QA-00-02", "CU-01: login con credenciales válidas (admin/admin123) devuelve JWT", t_login)

    def t_login_bad():
        data, errors = anon.try_gql("mutation{ login(input:{username:\"admin\",password:\"WRONG\"}){ token } }")
        R.expect(errors is not None and len(errors) > 0, "se esperaba error de credenciales inválidas")
        return "error esperado: " + str(errors[0].get("message", ""))[:60]
    R.run("QA-00-03", "CU-01 negativo: contraseña incorrecta → UnauthorizedException", t_login_bad)

    def t_login_nouser():
        data, errors = anon.try_gql("mutation{ login(input:{username:\"noexiste_" + TS + "\",password:\"x\"}){ token } }")
        R.expect(errors is not None and len(errors) > 0, "se esperaba error de usuario inexistente")
        return "error esperado recibido"
    R.run("QA-00-04", "CU-01 negativo: usuario inexistente → error", t_login_nouser)

    def t_register():
        data = anon.gql("mutation{ registerUser(input:{username:\"qa_user_" + TS + "\",password:\"qa123456\",fullName:\"QA Tester\",role:\"OPERADOR\"}){ id username role isActive } }")
        R.expect(data["registerUser"]["username"] == "qa_user_" + TS, "usuario registrado")
        R.ctx["qa_user_id"] = data["registerUser"]["id"]
        return "id=" + data["registerUser"]["id"][:8]
    R.run("QA-00-05", "CU-01: registro de usuario nuevo (registerUser)", t_register)

    def t_users():
        d = R.ctx["admin"].gql("query($dto:PaginateDTO){ users(paginationDto:$dto){ count items{ id username role } } }", {"dto": {"take": 50}})
        R.expect(d["users"]["count"] >= 2, f"count={d['users']['count']}")
        R.ctx["users_count_before"] = d["users"]["count"]
        return f"count={d['users']['count']}"
    R.run("QA-00-06", "CU-01: listado paginado de usuarios", t_users)


def phase1_nomenclators(R, anon):
    C = R.ctx["admin"]
    R.phase("F1 · Nomencladores / Datos maestros (CU-02)")
    sfx = TS

    # Geografía
    def t_country():
        d = C.gql('mutation{ createCountry(createCountry:{name:"QA País ' + sfx + '",code:"QP",codeM49:"999",codeIsoAlpha3:"QPA"}){ id name code } }')
        R.ctx["country_id"] = d["createCountry"]["id"]
        d2 = C.gql('query($dto:PaginateDTO){ getCountry(paginationDto:$dto){ count items{ id name code } } }', {"dto": {"take": 100}})
        R.expect(d2["getCountry"]["count"] >= 5, f"count={d2['getCountry']['count']}")
        return f"país creado, total={d2['getCountry']['count']}"
    R.run("QA-01-01", "CU-02: país — create + listado", t_country)

    def t_province():
        d = C.gql('mutation($c:String!){ createProvince(createProvince:{name:"QA Provincia ' + sfx + '",countryId:$c}){ id name country{ id } } }', {"c": R.ctx["country_id"]})
        R.ctx["province_id"] = d["createProvince"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ getProvince(paginationDto:$dto){ count items{ id name } } }', {"dto": {"take": 50}})
        R.expect(lst["getProvince"]["count"] >= 6, "provincia creada y listada")
        return "provincia id=" + d["createProvince"]["id"][:8]
    R.run("QA-01-02", "CU-02: provincia con relación a país", t_province)

    def t_municipality():
        d = C.gql('mutation($p:String!){ createMunicipality(createMunicipality:{name:"QA Municipio ' + sfx + '",provinceId:$p}){ id name province{ id } } }', {"p": R.ctx["province_id"]})
        R.ctx["municipality_id"] = d["createMunicipality"]["id"]
        return "municipio creado"
    R.run("QA-01-03", "CU-02: municipio con relación a provincia", t_municipality)

    # Marca / modelo
    def t_brand_model():
        b = C.gql('mutation{ createBrand(createBrand:{name:"QA Brand ' + sfx + '"}){ id name } }')
        R.ctx["brand_id"] = b["createBrand"]["id"]
        m = C.gql('mutation($b:String!){ createModel(createModel:{name:"QA Model ' + sfx + '",brandId:$b}){ id name brand{ id } } }', {"b": R.ctx["brand_id"]})
        R.ctx["model_id"] = m["createModel"]["id"]
        ml = C.gql('query($dto:PaginateDTO){ getModel(paginationDto:$dto){ count items{ id name brand{ id } } } }', {"dto": {"take": 50}})
        R.expect(ml["getModel"]["count"] >= 1, "modelo listado")
        return "marca+modelo creados"
    R.run("QA-01-04", "CU-02: marca y modelo con relación", t_brand_model)

    # Tipos de equipo / grupo / maquinaria / motor
    def t_equipment_types():
        t = C.gql('mutation{ createEquipmentType(createEquipmentType:{name:"QA TipoEq ' + sfx + '",code:"QA' + sfx + '"}){ id name } }')
        R.ctx["eq_type_id"] = t["createEquipmentType"]["id"]
        g = C.gql('mutation{ createEquipmentGroup(createEquipmentGroup:{name:"QA Grupo ' + sfx + '"}){ id name } }')
        R.ctx["eq_group_id"] = g["createEquipmentGroup"]["id"]
        m = C.gql('mutation{ createMachineryType(createMachineryType:{name:"QA Maquinaria ' + sfx + '"}){ id name } }')
        R.ctx["machinery_id"] = m["createMachineryType"]["id"]
        e = C.gql('mutation{ createEngineType(createEngineType:{name:"QA MotorType ' + sfx + '"}){ id name } }')
        R.ctx["engine_type_id"] = e["createEngineType"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ getEquipmentType(paginationDto:$dto){ count items{ id name } } }', {"dto": {"take": 50}})
        R.expect(lst["getEquipmentType"]["count"] >= 1, "tipo equipo listado")
        return "tipo/grupo/maquinaria/tipo-motor creados"
    R.run("QA-01-05", "CU-02: tipos de equipo, grupo, maquinaria y tipo de motor", t_equipment_types)

    # Estados técnicos y situaciones
    def t_states():
        ts_ = C.gql('mutation{ createTechnicalState(createTechnicalState:{name:"QA EstadoTec ' + sfx + '"}){ id name } }')
        R.ctx["tech_state_id"] = ts_["createTechnicalState"]["id"]
        cs = C.gql('mutation{ createCurrentSituation(createCurrentSituation:{name:"QA Situación ' + sfx + '"}){ id name } }')
        R.ctx["current_situation_id"] = cs["createCurrentSituation"]["id"]
        return "estado técnico + situación actual"
    R.run("QA-01-06", "CU-02: estado técnico y situación actual", t_states)

    # UOM
    def t_uom():
        d = C.gql('mutation{ createUom(input:{name:"QA UOM ' + sfx + '",symbol:"qa' + sfx + '"}){ id name symbol } }')
        R.ctx["uom_id"] = d["createUom"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ getUom(paginationDto:$dto){ count items{ id name } } }', {"dto": {"take": 50}})
        R.expect(lst["getUom"]["count"] >= 8, f"uom count={lst['getUom']['count']}")
        return "UOM creada, total=" + str(lst["getUom"]["count"])
    R.run("QA-01-07", "CU-02: unidades de medida (UOM) — create + listado", t_uom)

    # Combustibles / aceites / grasas
    def t_fuels():
        ft = C.gql('mutation{ createFuelType(createFuelType:{name:"QA FuelType ' + sfx + '"}){ id name } }')
        R.ctx["fuel_type_id"] = ft["createFuelType"]["id"]
        f = C.gql('mutation($t:String!){ createFuel(createFuel:{name:"QA Diésel ' + sfx + '",fuelTypeId:$t}){ id name fuelType{ id } } }', {"t": R.ctx["fuel_type_id"]})
        R.ctx["fuel_id"] = f["createFuel"]["id"]
        return "tipo combustible + combustible"
    R.run("QA-01-08", "CU-02: nomenclador de combustibles (tipo + combustible)", t_fuels)

    def t_oils():
        ot = C.gql('mutation{ createOilType(createOilType:{name:"QA OilType ' + sfx + '"}){ id name } }')
        R.ctx["oil_type_id"] = ot["createOilType"]["id"]
        o = C.gql('mutation($t:String!){ createOil(createOil:{name:"QA Aceite 15W40 ' + sfx + '",oilTypeId:$t,applicationType:"MOTOR"}){ id name oilType{ id } } }', {"t": R.ctx["oil_type_id"]})
        R.ctx["oil_id"] = o["createOil"]["id"]
        ol = C.gql('query($dto:PaginateDTO){ getOil(paginateDto:$dto){ count items{ id name applicationType } } }', {"dto": {"take": 50}})
        R.expect(ol["getOil"]["count"] >= 1, "aceite listado")
        return "tipo aceite + aceite creado"
    R.run("QA-01-09", "CU-02: nomenclador de aceites (tipo + aceite + applicationType)", t_oils)

    def t_greases():
        gt = C.gql('mutation{ createGreaseType(createGreaseType:{name:"QA GreaseType ' + sfx + '"}){ id name } }')
        R.ctx["grease_type_id"] = gt["createGreaseType"]["id"]
        g = C.gql('mutation($t:String!){ createGrease(createGrease:{name:"QA Grasa litio ' + sfx + '",greaseTypeId:$t}){ id name greaseType{ id } } }', {"t": R.ctx["grease_type_id"]})
        R.ctx["grease_id"] = g["createGrease"]["id"]
        return "tipo grasa + grasa"
    R.run("QA-01-10", "CU-02: nomenclador de grasas (tipo + grasa)", t_greases)

    # Coeficientes y escala salarial
    def t_coefficients():
        d = C.gql('mutation{ createCoefficient(createCoefficient:{type:"MAINTENANCE_REPAIR",name:"QA Coef ' + sfx + '",value:0.9,description:"coef QA"}){ id type name value } }')
        R.ctx["coef_id"] = d["createCoefficient"]["id"]
        R.expect(fnum(d["createCoefficient"]["value"]) == 0.9, "valor coeficiente")
        ss = C.gql('mutation{ createSalaryScale(createSalaryScale:{code:"QA' + sfx + '",name:"QA Escala ' + sfx + '",grade:"V",hourlyRate:12.5,includesCharges:true}){ id grade hourlyRate } }')
        R.ctx["salary_id"] = ss["createSalaryScale"]["id"]
        R.expect(fnum(ss["createSalaryScale"]["hourlyRate"]) == 12.5, "tarifa horaria escala salarial")
        return "coeficiente + escala salarial"
    R.run("QA-01-11", "CU-02: coeficientes y escala salarial (valores numéricos)", t_coefficients)

    # Operaciones y puestos
    def t_operations():
        d = C.gql('mutation($u:String!){ createOperation(createOperationInput:{name:"QA Operación ' + sfx + '",code:"QAOP' + sfx + '",uomId:$u}){ id name code uom{ id } } }', {"u": R.ctx["uom_id"]})
        R.ctx["operation_id"] = d["createOperation"]["id"]
        return "operación creada"
    R.run("QA-01-12", "CU-02: operaciones estándar con UOM", t_operations)

    def t_workflow():
        ws = C.gql('mutation{ createWorkflowStatus(createWorkflowStatusInput:{name:"QA_PENDIENTE_' + sfx + '",typeId:1}) }')
        R.expect(ws["createWorkflowStatus"] in (True, None) or ws["createWorkflowStatus"] is True, "createWorkflowStatus ejecutado")
        st = C.gql('query{ findAllPaginatedWorkflowStatus(paginationDto:{take:50}){ count items{ id name typeId } } }')
        R.expect(st["findAllPaginatedWorkflowStatus"]["count"] >= 1, "workflow status listado")
        R.ctx["workflow_statuses"] = st["findAllPaginatedWorkflowStatus"]["items"]
        return f"estados flujo={st['findAllPaginatedWorkflowStatus']['count']}"
    R.run("QA-01-13", "CU-02: estados del flujo de trabajo (workflow status)", t_workflow)

    def t_downgrade_nomenclators():
        dc = C.gql('mutation{ createDowngradeComponent(createDowngradeComponent:{name:"QA Componente ' + sfx + '"}){ id name } }')
        R.ctx["downgrade_component_id"] = dc["createDowngradeComponent"]["id"]
        ds = C.gql('mutation{ createDowngradeComponentState(createDowngradeComponentState:{name:"QA EstadoComp ' + sfx + '"}){ id name } }')
        R.ctx["downgrade_component_state_id"] = ds["createDowngradeComponentState"]["id"]
        tlt = C.gql("query{ findAllTechLowType{ id name typeId } }")
        R.ctx["tech_low_types"] = tlt["findAllTechLowType"] or []
        rds = C.gql("query($dto:PaginateDTO){ getRequestForDowngradeState(paginationDto:$dto){ count items{ id name } } }", {"dto": {"take": 50}})
        R.ctx["downgrade_states"] = rds["getRequestForDowngradeState"]["items"]
        tdt = C.gql("query($dto:PaginateDTO){ getTransferDowngradeType(paginationDto:$dto){ count items{ id name } } }", {"dto": {"take": 50}})
        R.ctx["transfer_types"] = tdt["getTransferDowngradeType"]["items"]
        return f"tipos baja técnica={len(R.ctx['tech_low_types'])}, estados={len(R.ctx['downgrade_states'])}, tipos traslado={len(R.ctx['transfer_types'])}"
    R.run("QA-01-14", "CU-02/07: nomencladores de bajas (componentes, estados, tipos)", t_downgrade_nomenclators)


def phase2_inventario(R, anon):
    C = R.ctx["admin"]
    sfx = TS
    R.phase("F2 · Inventario (CU-03)")

    def t_lp_hierarchy():
        osde = C.gql('mutation{ createLegalPerson(input:{name:"QA OSDE ' + sfx + '",registryCode:"QA-OSDE-' + sfx + '",initials:"QAO",parentId:null,titular:"Presidenta QA"}){ id name parentId } }')
        R.ctx["osde_id"] = osde["createLegalPerson"]["id"]
        emp = C.gql('mutation($p:String!){ createLegalPerson(input:{name:"QA Empresa ECM ' + sfx + '",registryCode:"QA-EMP-' + sfx + '",initials:"QAE",parentId:$p}){ id name parentId } }', {"p": R.ctx["osde_id"]})
        R.ctx["empresa_id"] = emp["createLegalPerson"]["id"]
        ueb = C.gql('mutation($p:String!){ createLegalPerson(input:{name:"QA UEB Obra ' + sfx + '",registryCode:"QA-UEB-' + sfx + '",initials:"QAU",parentId:$p}){ id name parentId } }', {"p": R.ctx["empresa_id"]})
        R.ctx["ueb_id"] = ueb["createLegalPerson"]["id"]
        R.expect(ueb["createLegalPerson"]["parentId"] == R.ctx["empresa_id"], "jerarquía UEB→Empresa")
        childs = C.gql('query($id:String!){ findLegalPersonInmediateChilds(legalPersonId:$id){ id name } }', {"id": R.ctx["empresa_id"]})
        R.expect(len(childs["findLegalPersonInmediateChilds"]) >= 1, "hijos de empresa")
        return "jerarquía OSDE→Empresa→UEB creada (3 entidades)"
    R.run("QA-02-01", "CU-03: jerarquía de entidades legales OSDE→Empresa→UEB + hijos", t_lp_hierarchy)

    def t_structures():
        st = C.gql('mutation($lp:String!){ createStructure(createStructure:{name:"QA Estructura Empresa ' + sfx + '",legalPersonId:$lp}){ id name legalPerson{ id } } }', {"lp": R.ctx["empresa_id"]})
        R.ctx["structure_empresa"] = st["createStructure"]["id"]
        st2 = C.gql('mutation($lp:String!,$p:String!){ createStructure(createStructure:{name:"QA Estructura UEB ' + sfx + '",legalPersonId:$lp,parentId:$p}){ id name parentId } }', {"lp": R.ctx["ueb_id"], "p": R.ctx["structure_empresa"]})
        R.ctx["structure_ueb"] = st2["createStructure"]["id"]
        allst = C.gql('query($page:IPaginateDTO){ findAllPaginationStructure(page:$page){ meta{ totalItems } items{ id name legalPerson{ id } } } }', {"page": {"take": 50, "skip": 0}})
        st_count = allst["findAllPaginationStructure"]["meta"]["totalItems"]
        R.expect(st_count >= 2, f"estructuras={st_count}")
        return "2 estructuras creadas y listadas"
    R.run("QA-02-02", "CU-03: estructuras organizativas por entidad legal", t_structures)

    def t_classifier():
        d = C.gql('mutation($b:String!,$m:String!,$t:String!,$c:String!){ createEquipmentClassifier(input:{brandId:$b,modelId:$m,equipmentTypeId:$t,countryId:$c,serial:"CLS-' + sfx + '",tuition:"QAT-001",c32:true,rutePaper:false,simpleRutePaper:true}){ id brand{ id } model{ id } equipmentType{ id } } }',
                  {"b": R.ctx["brand_id"], "m": R.ctx["model_id"], "t": R.ctx["eq_type_id"], "c": R.ctx["country_id"]})
        R.ctx["classifier_id"] = d["createEquipmentClassifier"]["id"]
        return "clasificador creado"
    R.run("QA-02-03", "CU-03: clasificador de equipo (marca+modelo+tipo+país)", t_classifier)

    def t_create_equipment():
        q = ('mutation($cl:String!,$lp:String!,$p:String!,$ts:String!,$cs:String!,$uom:String!,$et:String!) { createEquipment(createEquipment:{'
             'noInventary:"QA-INV-' + sfx + '-001",sNumber:"SN-' + sfx + '-001",tuition:"QAT-' + sfx + 'A",'
             'adqValue:120000,price:120000,initialValue:"120000",useLife:10,manofactureYear:2018,startUp:2020,'
             'fundamental:1,weigth:12.5,weigthG:14.0,vin:"VINQA' + sfx + '001",tankCapacity:"150",observation:"Equipo QA de prueba",'
             'isBlocked:false,isDecommissioned:false,original:true,'
             'classifier:$cl,legalPerson:$lp,province:$p,technicalState:$ts,currentSituation:$cs},'
             'equipmentEngine:[{serialNumber:"ENG-' + sfx + '-001",brandModel:"D6 QA",power:150,uom:$uom,engineType:$et}],'
             'equipmentWheel:[{amount:6,measure:"12.00R20",rin:"20"},{amount:2,measure:"12.00R20",rin:"20"}],'
             'equipmentBattery:[{amount:2,amperage:"100",voltage:"12"}]) { id noInventary sNumber adqValue useLife '
             'equipmentEngine{ id serialNumber power } equipmentWheel{ id amount } equipmentBattery{ id amount } depreciation{ id initialValue rateDepreciation } } }')
        d = C.gql(q, {"cl": R.ctx["classifier_id"], "lp": R.ctx["ueb_id"], "p": R.ctx["province_id"],
                      "ts": R.ctx["tech_state_id"], "cs": R.ctx["current_situation_id"],
                      "uom": R.ctx["uom_id"], "et": R.ctx["engine_type_id"]})
        eq = d["createEquipment"]
        R.expect(eq["noInventary"].startswith("QA-INV-"), "no. inventario")
        R.expect(len(eq["equipmentEngine"]) == 1, f"motores={len(eq['equipmentEngine'])}")
        R.expect(len(eq["equipmentWheel"]) == 2, f"ruedas={len(eq['equipmentWheel'])}")
        R.expect(len(eq["equipmentBattery"]) == 1, f"baterías={len(eq['equipmentBattery'])}")
        R.ctx["equipment_id"] = eq["id"]
        return f"equipo id={eq['id'][:8]}, 1 motor + 2 ruedas + 1 batería"
    R.run("QA-02-04", "CU-03: alta completa de equipo con motor, ruedas y baterías", t_create_equipment)

    def t_depreciation():
        d = C.gql('query($id:ID!){ getEquipmentById(id:$id){ id noInventary adqValue useLife depreciation{ id initialValue rateDepreciation accumulatedDepreciation bookValue residualValue } } }',
                  {"id": R.ctx["equipment_id"]})
        eq = d["getEquipmentById"]
        dep = eq["depreciation"]
        R.expect(dep is not None, "el equipo debe tener depreciación calculada al alta (RF-INV-09)")
        initial = fnum(dep["initialValue"])
        R.expect(initial > 0, f"initialValue={initial}")
        rate = fnum(dep["rateDepreciation"])
        R.expect(rate > 0, f"rateDepreciation={rate}")
        R.ctx["dep_initial"] = initial
        return f"depreciación: valor inicial={initial}, tasa={rate}"
    R.run("QA-02-05", "CU-03/RF-INV-09: depreciación calculada automáticamente al crear equipo", t_depreciation)

    def t_update_equipment():
        q = 'mutation($id:ID!){ updateEquipment(updateEquipment:{id:$id,observation:"Equipo QA modificado",weigth:13.5}) { id observation weigth } }'
        d = C.gql(q, {"id": R.ctx["equipment_id"]})
        R.expect("modificado" in (d["updateEquipment"]["observation"] or ""), "observación actualizada")
        R.expect(fnum(d["updateEquipment"]["weigth"]) == 13.5, "peso actualizado")
        return "update ok"
    R.run("QA-02-06", "CU-03: modificación de datos del equipo (updateEquipment)", t_update_equipment)

    def t_find_by_lp():
        d = C.gql('query($ids:[String!]!){ findAllEquipmentsByLegalPerson(legalPersonIds:$ids,includeChilds:true,paginationDto:{take:100}){ count items{ id noInventary legalPerson{ id name } } } }',
                  {"ids": [R.ctx["osde_id"]]})
        count = d["findAllEquipmentsByLegalPerson"]["count"]
        R.expect(count >= 1, f"equipos visibles desde OSDE con descendientes={count}")
        R.ctx["equipments_in_scope"] = count
        return f"{count} equipo(s) visible(s) vía jerarquía"
    R.run("QA-02-07", "CU-03/RF-INF: consulta de equipos por entidad legal con descendientes", t_find_by_lp)

    def t_repeated_inventory():
        d = C.gql('query($ids:[String!]!){ getEquipmentsWithRepeatedInventoryNumber(legalPersonIds:$ids){ id noInventary } }', {"ids": [R.ctx["osde_id"]]})
        R.expect(d["getEquipmentsWithRepeatedInventoryNumber"] == [] or d["getEquipmentsWithRepeatedInventoryNumber"] is None, "sin duplicados")
        return "0 duplicados detectados"
    R.run("QA-02-08", "CU-03: control de números de inventario duplicados", t_repeated_inventory)

    def t_missing_serial_reports():
        d1 = C.gql('query($ids:[String!]!){ getEquipmentsWithoutSerialNumber(legalPersonIds:$ids,includeChildrens:true){ count items{ id } } }', {"ids": [R.ctx["osde_id"]]})
        d2 = C.gql('query($ids:[String!]!){ getEquipmentsWithoutTuition(legalPersonIds:$ids,includeChildrens:true){ count items{ id } } }', {"ids": [R.ctx["osde_id"]]})
        n1 = d1["getEquipmentsWithoutSerialNumber"]["count"] if d1["getEquipmentsWithoutSerialNumber"] else 0
        n2 = d2["getEquipmentsWithoutTuition"]["count"] if d2["getEquipmentsWithoutTuition"] else 0
        return f"sin serie={n1}, sin matrícula={n2}"
    R.run("QA-02-09", "CU-03: reportes de equipos sin número de serie / matrícula", t_missing_serial_reports)

    def t_exp():
        d = C.gql('mutation{ createDigitalExpediente(createDigitalExpediente:{documentNumber:"EXP-' + sfx + '-001",documentType:"CERTIFICADO",entityCode:"QAE",year:"2026",filePath:"/qa/exp001.pdf"}){ id documentNumber documentType } }')
        R.ctx["expediente_id"] = d["createDigitalExpediente"]["id"]
        lst = C.gql('query($dto:PaginateDTO){ digitalExpedientes(paginationDto:$dto){ count items{ id documentNumber } } }', {"dto": {"take": 20}})
        R.expect(lst["digitalExpedientes"]["count"] >= 1, "expedientes listados")
        return "expediente digital creado y listado"
    R.run("QA-02-10", "CU-03: expediente digital del equipo (documentación)", t_exp)

    def t_inv_equipment():
        d = C.gql('mutation{ createInvEquipment(input:{entityCode:"QAE",sigla:"EQQA' + sfx + '",inventoryNumber:"QA-INV-' + sfx + '-001",serialNumber:"SN-' + sfx + '-001",chassisNumber:"CH-' + sfx + '",motorSerial:"ENG-' + sfx + '-001",data:{modelo:"QA"}}){ id sigla inventoryNumber } }')
        R.ctx["inv_equipment_id"] = d["createInvEquipment"]["id"]
        return "registro de inventario técnico creado"
    R.run("QA-02-11", "CU-03: registro de equipo en inventario técnico (invEquipment)", t_inv_equipment)

    def t_inv_sheet():
        d = C.gql('mutation{ createInvTechnicalSheet(input:{entityCode:"QAE",sigla:"EQQA' + sfx + '",motorBrand:"D6 QA",motorModel:"QA-150",motorPower:150,motorSerial:"ENG-' + sfx + '-001",baseParameters:{potencia:"150 kW"},data:{nota:"hoja técnica QA"}}){ id sigla motorSerial } }')
        R.ctx["sheet_id"] = d["createInvTechnicalSheet"]["id"]
        return "hoja técnica creada"
    R.run("QA-02-12", "CU-03: hoja técnica del equipo (invTechnicalSheet)", t_inv_sheet)

    def t_inv_component():
        d = C.gql('mutation{ createInvComponent(input:{entityCode:"QAE",sigla:"EQQA' + sfx + '",data:{componente:"Motor",estado:"Bueno"}}){ id sigla } }')
        R.ctx["component_id"] = d["createInvComponent"]["id"]
        return "componente registrado"
    R.run("QA-02-13", "CU-03: componentes del equipo (invComponent)", t_inv_component)

    def t_inv_transfer():
        d = C.gql('mutation{ createInvTransfer(input:{entityCode:"QAE",sigla:"EQQA' + sfx + '",fromCompany:"QA Empresa",toCompany:"QA UEB Obra",fromUeb:"Central",toUeb:"Obra Norte",transferType:"TRASLADO",data:{motivo:"reasignación QA"}}){ id sigla transferType } }')
        R.ctx["inv_transfer_id"] = d["createInvTransfer"]["id"]
        return "traslado registrado"
    R.run("QA-02-14", "CU-03: traslado interno entre empresas/UEB (invTransfer)", t_inv_transfer)

    def t_inv_operator():
        d = C.gql('mutation{ createInvOperatorAssignment(input:{entityCode:"QAE",operatorName:"Juan Pérez",laborFile:"EXP-QA",data:{ci:"12345678",equipo:"EQQA' + sfx + '"}}){ id operatorName } }')
        R.ctx["operator_id"] = d["createInvOperatorAssignment"]["id"]
        return "operador asignado"
    R.run("QA-02-15", "CU-03: asignación de operador al equipo (invOperatorAssignment)", t_inv_operator)

    def t_inv_weekly_paralysis():
        d = C.gql('mutation{ createInvWeeklyParalysis(input:{entityCode:"QAE",weekNumber:51,year:"2026",data:{dias:2,causa:"avería",equipo:"EQQA' + sfx + '"}}){ id weekNumber } }')
        R.ctx["paralysis_id"] = d["createInvWeeklyParalysis"]["id"]
        return "parálisis semanal registrada"
    R.run("QA-02-16", "CU-03: parálisis semanal del equipo (invWeeklyParalysis)", t_inv_weekly_paralysis)

    def t_inv_depreciation_record():
        d = C.gql('mutation{ createInvDepreciation(input:{entityCode:"QAE",sigla:"EQQA' + sfx + '",data:{anio:"2026",valor:"120000",depreciacion:"10800"}}){ id sigla } }')
        R.ctx["inv_dep_id"] = d["createInvDepreciation"]["id"]
        return "registro de depreciación anual creado"
    R.run("QA-02-17", "CU-03: registro de depreciación del inventario (invDepreciation)", t_inv_depreciation_record)
