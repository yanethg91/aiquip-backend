"""E2E UI de las 6 pantallas de las iteraciones con API verificado.

Pantallas: RF-INV-07 GPS, RF-EXP-12 km, RF-REP-12 SIE-C, RF-BAL-12
mecanización, RF-MNT-13 avisos MTP-10 y RF-EXP-04/05/08 C-32A causales.
Criterios: la ruta carga sin errores de consola y renderiza contenido
(título o tabla), con captura de pantalla por página.
"""
import json
import os
import re
import time

from playwright.sync_api import sync_playwright

BASE = os.environ.get("QA_FRONTEND_URL", "http://localhost:9911")
SHOT_DIR = "/home/z/my-project/download"

SCREENS = [
    ("/inv-gps-link/list", "RF-INV-07 — Vinculación GPS de equipos"),
    ("/exp/km-record/list", "RF-EXP-12 — Kilometraje diario"),
    ("/reports/sie-c-workshops", "RF-REP-12 — Estadística de talleres SIE-C"),
    ("/bal/mechanization/list", "RF-BAL-12 — Trabajos mecanizados"),
    ("/mnt/mtp10/list", "RF-MNT-13 — Avisos MTP-10 (contexto RG)"),
    ("/exp/work-order-c32a/list", "RF-EXP-04/05/08 — Registro diario C-32A"),
]


def new_console_catcher():
    errors = []

    def on_console(msg):
        if msg.type == "error":
            text = msg.text or ""
            if "favicon" in text.lower():
                return
            errors.append(text[:300])

    return errors, on_console


def main():
    results = []
    overall_ok = True
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()

        # ---------- login ----------
        page.goto(f"{BASE}/login", wait_until="networkidle", timeout=45000)
        page.fill('input[autocomplete="username"]', "admin")
        page.fill('input[autocomplete="current-password"]', "admin123")
        page.click('button[type="submit"]')
        try:
            page.wait_for_url(lambda u: "/login" not in u, timeout=20000)
            login_ok = True
        except Exception:
            login_ok = False
        results.append({
            "id": "UI6-00", "page": "/login",
            "desc": "Login admin/admin123",
            "status": "PASS" if login_ok else "FAIL",
            "detail": f"url_final={page.url}",
        })
        overall_ok = overall_ok and login_ok
        if not login_ok:
            browser.close()
            _finish(results, overall_ok)
            return

        # ---------- 6 pantallas ----------
        for i, (route, desc) in enumerate(SCREENS, start=1):
            cons_err, on_console = new_console_catcher()
            page.on("console", on_console)
            page.on("pageerror", lambda e: cons_err.append(f"pageerror: {e}"))
            t0 = time.time()
            ok = True
            detail = ""
            try:
                page.goto(f"{BASE}{route}", wait_until="networkidle", timeout=45000)
                time.sleep(1.2)
                body_text = re.sub(r"\s+", " ", page.locator("body").inner_text(timeout=4000))[:200]
                rows = page.locator("mat-table .mat-mdc-row, table tbody tr, mat-list-item").count()
                has_title = bool(body_text.strip())
                # La app no debe volver al login (guard)
                back_to_login = "/login" in page.url
                ok = has_title and not back_to_login and not cons_err
                detail = f"filas={rows} texto='{body_text[:80]}' errores_consola={cons_err[:2]}"
                shot = f"{SHOT_DIR}/qa_ui6_{i:02d}_{route.replace('/', '_').strip('_')}.png"
                page.screenshot(path=shot)
            except Exception as e:
                ok = False
                detail = f"excepción: {str(e)[:180]} consola={cons_err[:2]}"
            results.append({
                "id": f"UI6-{i:02d}", "page": route,
                "desc": desc,
                "status": "PASS" if ok else "FAIL",
                "detail": detail,
                "duration_s": round(time.time() - t0, 1),
            })
            overall_ok = overall_ok and ok

        # ---------- interacción extra en C-32A: diálogo FHE por equipo ----------
        cons_err, on_console = new_console_catcher()
        page.on("console", on_console)
        t0 = time.time()
        ok = False
        try:
            page.goto(f"{BASE}/exp/work-order-c32a/list", wait_until="networkidle", timeout=45000)
            page.click('button:has-text("FHE por equipo")', timeout=8000)
            page.wait_for_selector("mat-dialog-container", timeout=10000)
            time.sleep(1.0)
            dialog_text = re.sub(r"\s+", " ", page.locator("mat-dialog-container").inner_text(timeout=4000))[:160]
            page.keyboard.press("Escape")
            time.sleep(0.6)
            ok = "FHE por equipo" in dialog_text and not cons_err
            detail = f"dialogo='{dialog_text[:90]}' errores_consola={cons_err[:2]}"
        except Exception as e:
            detail = f"excepción: {str(e)[:180]}"
        results.append({
            "id": "UI6-07", "page": "/exp/work-order-c32a/list (FHE)",
            "desc": "RF-EXP-08 — diálogo FHE por equipo del C-34",
            "status": "PASS" if ok else "FAIL",
            "detail": detail,
            "duration_s": round(time.time() - t0, 1),
        })
        overall_ok = overall_ok and ok

        browser.close()
    _finish(results, overall_ok)


def _finish(results, overall_ok):
    out = os.path.join(SHOT_DIR, "aiquip_qa_ui6_report.json")
    with open(out, "w") as f:
        json.dump({"overall": "PASS" if overall_ok else "FAIL", "results": results}, f, indent=2, ensure_ascii=False)
    print("=" * 70)
    for r in results:
        print(f"[{r['status']}] {r['id']} — {r['desc']}  ({r['detail'][:110]})")
    passed = sum(1 for r in results if r["status"] == "PASS")
    print(f"RESUMEN UI-6: {passed}/{len(results)} pasadas — {'OK' if overall_ok else 'CON FALLAS'}")


if __name__ == "__main__":
    main()
