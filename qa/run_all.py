"""Orquestador de la suite QA/E2E aiQuip. Ejecuta todas las fases y emite reportes."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from qa_lib import GqlClient, TestRunner
import qa_flow1
import qa_flow2
import qa_flow3


def main():
    anon = GqlClient()
    R = TestRunner()

    qa_flow1.phase0_auth(R, anon)
    qa_flow1.phase1_nomenclators(R, anon)
    qa_flow1.phase2_inventario(R, anon)
    qa_flow2.phase3_explotacion(R, anon)
    qa_flow2.phase4_mantenimiento(R, anon)
    qa_flow3.phase5_balance(R, anon)
    qa_flow3.phase6_bajas(R, anon)
    qa_flow3.phase7_reportes_infra(R, anon)
    qa_flow3.phase8_negativos(R, anon)
    qa_flow3.phase9_limpieza(R, anon)

    s = R.summary()
    report = {
        "sistema": "aiQuip (backend NestJS+GraphQL / frontend Angular)",
        "fecha": __import__("datetime").datetime.now().isoformat(timespec="seconds"),
        "resumen": {"total": s["total"], "pasados": s["passed"], "fallidos": s["failed"],
                    "tasa_exito_pct": round(100 * s["passed"] / max(1, s["total"]), 1)},
        "por_fase": s["phases"],
        "pruebas": R.results,
    }
    out_dir = "/home/z/my-project/download"
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "aiquip_qa_e2e_report.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    # Markdown
    md = []
    md.append("# Informe QA / E2E — aiQuip\n")
    md.append(f"Fecha: {report['fecha']}  \nTotal: **{s['total']}** · Pasados: **{s['passed']}** · Fallidos: **{s['failed']}** · Tasa de éxito: **{report['resumen']['tasa_exito_pct']}%**\n")
    md.append("## Resumen por fase\n")
    md.append("| Fase | Pruebas | Fallidas |")
    md.append("| --- | --- | --- |")
    for ph, v in s["phases"].items():
        md.append(f"| {ph} | {v['total']} | {v['fails']} |")
    md.append("")
    if s["failures"]:
        md.append("## Fallas detectadas\n")
        for f_ in s["failures"]:
            md.append(f"- **{f_['id']}** ({f_['phase']}) — {f_['desc']}\n  - `{f_['detail']}`")
        md.append("")
    md.append("## Detalle completo\n")
    md.append("| ID | Fase | Prueba | Estado | Detalle |")
    md.append("| --- | --- | --- | --- | --- |")
    for r in R.results:
        det = (r["detail"] or "").replace("|", "/")[:120]
        md.append(f"| {r['id']} | {r['phase'].split(' ·')[0]} | {r['desc']} | {r['status']} | {det} |")
    with open(os.path.join(out_dir, "aiquip_qa_e2e_report.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(md))

    print(f"\n{'=' * 70}\nRESUMEN: {s['passed']}/{s['total']} pasadas, {s['failed']} fallidas")
    for f_ in s["failures"]:
        print(f"  FALLA {f_['id']}: {f_['desc']}\n    -> {f_['detail'][:200]}")
    print(f"Reportes: {out_dir}/aiquip_qa_e2e_report.json / .md")
    return 0 if s["failed"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
