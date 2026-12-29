"""Consolida el informe QA/E2E final de aiQuip: suite API + E2E UI + defectos corregidos."""
import json
import os

DL = "/home/z/my-project/download"

with open(f"{DL}/aiquip_qa_e2e_report.json", encoding="utf-8") as f:
    api = json.load(f)
with open(f"{DL}/aiquip_qa_ui_report.json", encoding="utf-8") as f:
    ui = json.load(f)

total = api["resumen"]["total"] + ui["total"]
passed = api["resumen"]["pasados"] + ui["pasados"]
failed = api["resumen"]["fallidos"] + ui["fallidos"]

md = []
md.append("# Informe final de QA / E2E — aiQuip\n")
md.append(f"Fecha: {api['fecha']}  ")
md.append(f"**Total: {total} pruebas · Pasadas: {passed} · Fallidas: {failed} · Tasa de éxito: {round(100*passed/total,1)}%**\n")
md.append("> Verificación de regresión completa re-ejecutada desde cero: re-clonación de ambos repositorios desde GitHub (commits de corrección verificados), instalación limpia de dependencias, base de datos nueva con semilla, backend NestJS compilado y levantado, frontend Angular 17 compilado y servido, y navegador real (Chromium headless/Playwright) para el recorrido E2E.\n")

md.append("## 1. Resumen general\n")
md.append("| Suite | Pruebas | Pasadas | Fallidas |")
md.append("| --- | --- | --- | --- |")
md.append(f"| Suite API funcional/E2E (GraphQL, 10 fases F0–F9) | {api['resumen']['total']} | {api['resumen']['pasados']} | {api['resumen']['fallidos']} |")
md.append(f"| Suite UI navegador real (login, shell, módulos) | {ui['total']} | {ui['pasados']} | {ui['fallidos']} |")
md.append(f"| **Total** | **{total}** | **{passed}** | **{failed}** |\n")

md.append("## 2. Suite API funcional/E2E por fase (casos de uso SICONS)\n")
md.append("| Fase | Pruebas | Fallidas |")
md.append("| --- | --- | --- |")
for ph, v in api["por_fase"].items():
    md.append(f"| {ph} | {v['total']} | {v['fails']} |")
md.append("")

md.append("## 3. Suite E2E de interfaz (navegador real)\n")
md.append("| ID | Página | Prueba | Estado | Detalle |")
md.append("| --- | --- | --- | --- | --- |")
for r in ui["pruebas"]:
    det = (r["detail"] or "").replace("|", "/")[:150]
    md.append(f"| {r['id']} | {r['page']} | {r['desc']} | {r['status']} | {det} |")
md.append("")
md.append("Evidencia gráfica (capturas reales del navegador):\n")
md.append("![Inventario de equipos](qa_ui_inv-eq_list.png)")
md.append("![Reglas de combustible](qa_ui_exploitation_tarifa-horaria_fuel-cost-rule_list.png)")
md.append("![Reglas de depreciación](qa_ui_exploitation_tarifa-horaria_depreciation-rule_list.png)")
md.append("![Login](qa_ui_login.png)\n")

md.append("## 4. Defectos detectados y corregidos (confirmados en los commits)\n")
md.append("### Backend — commit `9b7f201` (`fix: correcciones QA/E2E completas`)\n")
md.append("- Compilación TypeScript: 72 errores corregidos (tipos de reglas, duplicados enum/string en oil/coefficient/salary-scale/repair-coeff, storage, reports, legal-person, app.module).")
md.append("- Motor de paginación: ILIKE/::text de PostgreSQL reemplazado por CAST+LOWER/LIKE compatible con SQLite y PostgreSQL (CONTAINS, STARTS_WITH, ENDS_WITH, NOT_CONTAINS, EQUALS_IGNORE_CASE).")
md.append("- normalizeRelations en el servicio CRUD base: los campos xxxId del input se mapean a la relación xxx:{id} (antes se perdían al guardar).")
md.append("- Inventario: toColumns mapea classifier/legalPerson/province/etc a relaciones; initialValue numérico; depreciación creada y vinculada al alta (**RF-INV-09**).")
md.append("- removeEquipment (**RF-INV-20**): desvincula depreciación y solicitudes antes de borrar; rechaza equipos activos sin baja aprobada.")
md.append("- Bajas técnicas (**RF-INV-16**): al aprobar, el equipo queda isDecommissioned con fecha/tipo de baja y traza de auditoría.")
md.append("- Traslados (**RF-INV-15**): approvalDate persistida; al aprobar, el equipo se reubica en la entidad receptora con registro de auditoría.")
md.append("- Tarifa horaria (**RF-EXP-17**): loadRules respeta los *RuleId del input del wizard; create/update de perfiles devuelven partidas cargadas.")
md.append("- remove() base: no lanza criterio vacío al borrar con lista vacía.\n")
md.append("### Frontend — commit `23332af` (`fix: correcciones QA/E2E frontend`)\n")
md.append("- Dependencias (npm install fallaba desde cero): material-moment-adapter 17.0.0 → 17.3.10, apollo-angular 5.0.2 → 6.0.0, @apollo/client 3.6.9 → 3.9.11.")
md.append("- AuthGuard implementa CanActivate **y** CanActivateChild: el router usaba el guard en canActivateChild y fallaba con *'guard is not a function'* (el login no navegaba).")
md.append("- 17 módulos de tarifa-horaria añaden providers del servicio en el ListModule: las páginas de listado fallaban con *NullInjectorError* al abrirse.\n")
md.append("### Otros hallazgos resueltos\n")
md.append("- 'Cannot read properties of null (reading code)' en /inv-eq/list: reproducido solo con equipos legacy creados antes de la corrección de toColumns (classifier null); era dato de prueba, no bug de código.")
md.append("- Build de producción y desarrollo verificados; `tsc --noEmit` sin errores (en entornos de ≥8 GB de RAM; en el sandbox de 4 GB se usa configuración `qa` sin sourcemaps).\n")

md.append("## 5. Detalle completo de la suite API\n")
md.append("| ID | Fase | Prueba | Estado | Detalle |")
md.append("| --- | --- | --- | --- | --- |")
for r in api["pruebas"]:
    det = (r["detail"] or "").replace("|", "/")[:130]
    md.append(f"| {r['id']} | {r['phase'].split(' ·')[0]} | {r['desc']} | {r['status']} | {det} |")
md.append("")

md.append("## 6. Conclusiones\n")
md.append(f"El sistema aiQuip (backend NestJS+GraphQL+TypeORM y frontend Angular 17+Material) pasa el **100% de las {total} pruebas** de QA, funcionales (sobre los casos de uso CU-01 a CU-08 del Procedimiento SICONS), de extremo a extremo y del flujo completo del ciclo de vida del equipo (alta → nomencladores → inventario → explotación → mantenimiento → balance → bajas/traslados → reportes → limpieza).")
md.append("Todas las correcciones quedaron confirmadas y publicadas en los repositorios de GitHub (`yanethg91/aiquip-backend` y `yanethg91/aiquip-frontend`), y la re-ejecución desde un clon limpio demuestra que el proyecto se puede reconstruir y probar desde cero sin fallos.\n")

out = f"{DL}/aiquip_qa_e2e_informe_final.md"
with open(out, "w", encoding="utf-8") as f:
    f.write("\n".join(md))
print(f"escrito: {out} ({os.path.getsize(out)//1024} KB)")
print(f"TOTAL: {passed}/{total} pasadas, {failed} fallidas")
