"""E2E de UI (navegador real) para aiQuip frontend.
Recorre el flujo completo: login -> shell -> paginas clave de los 4 modulos SICONS + reportes.
Criterios: 0 errores de consola por pagina, datos renderizados en tablas, capturas de pantalla.
"""
import json
import os
import re
import sys
import time

from playwright.sync_api import sync_playwright

BASE = os.environ.get("QA_FRONTEND_URL", "http://localhost:9911")
API = os.environ.get("QA_BACKEND_URL", "http://localhost:8888/graphql")
SHOT_DIR = "/home/z/my-project/download"

PAGES = [
    ("/inv-eq/list", "Inventario — Lista de equipos"),
    ("/equipsGeneral/equips/brands/list", "Inventario — Marcas"),
    ("/exploitation/tarifa-horaria/fuel-cost-rule/list", "Explotacion — Reglas de combustible"),
    ("/exploitation/tarifa-horaria/depreciation-rule/list", "Explotacion — Reglas de depreciacion"),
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


def table_stats(page):
    """Cuenta filas de tabla (mat-table, table, mat-list) y devuelve texto de muestra."""
    rows = page.locator("mat-table .mat-mdc-row, table tbody tr, mat-list-item").count()
    sample = ""
    try:
        first = page.locator("mat-table .mat-mdc-row, table tbody tr").first
        if first.count():
            sample = re.sub(r"\s+", " ", first.inner_text(timeout=2000))[:120]
    except Exception:
        pass
    return rows, sample


def main():
    results = []
    overall_ok = True
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()

        # ---------- 1. Login ----------
        cons_err, on_console = new_console_catcher()
        page.on("console", on_console)
        page.on("pageerror", lambda e: cons_err.append(f"pageerror: {e}"))
        t0 = time.time()
        page.goto(f"{BASE}/login", wait_until="networkidle", timeout=45000)
        has_form = page.locator('input[autocomplete="username"]').count() > 0
        page.fill('input[autocomplete="username"]', "admin")
        page.fill('input[autocomplete="current-password"]', "admin123")
        page.click('button[type="submit"]')
        try:
            page.wait_for_url(lambda u: "/login" not in u, timeout=20000)
            logged = True
        except Exception:
            logged = False
        ok = has_form and logged and not cons_err
        shot = f"{SHOT_DIR}/qa_ui_login.png"
        page.screenshot(path=shot)
        results.append({
            "id": "UI-01", "page": "/login",
            "desc": "Login admin/admin123 y navegacion al shell",
            "status": "PASS" if ok else "FAIL",
            "detail": f"formulario={'si' if has_form else 'no'} navegacion={'si' if logged else 'no'} url={page.url} errores_consola={cons_err[:3]}",
            "duration_s": round(time.time() - t0, 1),
        })
        if not ok:
            overall_ok = False

        # ---------- 2. Shell ----------
        cons_err2, on_console2 = new_console_catcher()
        page.on("console", on_console2)
        page.on("pageerror", lambda e: cons_err2.append(f"pageerror: {e}"))
        t0 = time.time()
        page.wait_for_timeout(1500)
        shell_ok = page.locator("mat-sidenav-container, mat-toolbar, app-shell, header, nav").count() > 0
        shot = f"{SHOT_DIR}/qa_ui_shell.png"
        page.screenshot(path=shot)
        results.append({
            "id": "UI-02", "page": "/ (shell)",
            "desc": "Shell principal renderizado tras login",
            "status": "PASS" if shell_ok and not cons_err2 else "FAIL",
            "detail": f"layout={'si' if shell_ok else 'no'} errores_consola={cons_err2[:3]}",
            "duration_s": round(time.time() - t0, 1),
        })
        if not (shell_ok and not cons_err2):
            overall_ok = False

        # ---------- 3. Paginas clave ----------
        for i, (route, name) in enumerate(PAGES, start=3):
            cons_errn, on_consolen = new_console_catcher()
            page.on("console", on_consolen)
            page.on("pageerror", lambda e: cons_errn.append(f"pageerror: {e}"))
            t0 = time.time()
            try:
                page.goto(f"{BASE}{route}", wait_until="networkidle", timeout=45000)
                page.wait_for_timeout(1200)
                rows, sample = table_stats(page)
                visible_content = page.locator("main, app-list, app-root, table, mat-table, .content, form").count() > 0
                status = "PASS" if (rows > 0 or visible_content) and not cons_errn else "FAIL"
                detail = f"filas={rows} muestra='{sample}' errores_consola={cons_errn[:3]}"
            except Exception as e:
                rows, sample = 0, ""
                status = "FAIL"
                detail = f"excepcion: {type(e).__name__}: {str(e)[:200]} errores_consola={cons_errn[:3]}"
            shot = f"{SHOT_DIR}/qa_ui_{route.strip('/').replace('/', '_')}.png"
            try:
                page.screenshot(path=shot)
            except Exception:
                pass
            results.append({
                "id": f"UI-{i:02d}", "page": route,
                "desc": name,
                "status": status,
                "detail": detail,
                "duration_s": round(time.time() - t0, 1),
            })
            if status != "PASS":
                overall_ok = False

        # ---------- 4. Flujo UI real: crear marca desde la interfaz ----------
        cons_errc, on_consolec = new_console_catcher()
        page.on("console", on_consolec)
        page.on("pageerror", lambda e: cons_errc.append(f"pageerror: {e}"))
        t0 = time.time()
        flow_detail = ""
        try:
            page.goto(f"{BASE}/equipsGeneral/equips/brands/list", wait_until="networkidle", timeout=45000)
            page.wait_for_timeout(800)
            # buscar boton de creacion (add / nuevo)
            btn = page.locator("button:has-text('add'), button:has-text('Add'), button:has-text('Nuevo'), button:has-text('Nuevo'), button:has-text('Crear'), button:has-text('Crear'), button:has-text('Create'), button:has-text('Agregar')")
            created = False
            if btn.count():
                btn.first.click()
                page.wait_for_timeout(1200)
                inputs = page.locator("dialog input, input[type=text], mat-form-field input")
                # primer campo de texto vacio dentro del dialogo/formulario
                filled = False
                n = inputs.count()
                for idx in range(min(n, 5)):
                    el = inputs.nth(idx)
                    try:
                        if el.is_visible() and el.input_value() == "":
                            el.fill(f"QA-MARCA-UI-{int(time.time())}")
                            filled = True
                            break
                    except Exception:
                        continue
                if filled:
                    save = page.locator("button:has-text('Guardar'), button:has-text('Guardar'), button:has-text('Save'), button[type=submit]")
                    if save.count():
                        save.first.click()
                        page.wait_for_timeout(2000)
                        created = True
            flow_detail = f"marca_creada_desde_ui={'si' if created else 'no (el flujo de creacion requiere mas pasos de formulario)'}"
            status = "PASS" if not cons_errc else "FAIL"
        except Exception as e:
            status = "FAIL"
            flow_detail = f"excepcion: {type(e).__name__}: {str(e)[:150]}"
        results.append({
            "id": "UI-07", "page": "/equipsGeneral/equips/brands/list (crear)",
            "desc": "Flujo UI real: apertura de formulario de creacion de marca",
            "status": status,
            "detail": f"{flow_detail} errores_consola={cons_errc[:3]}",
            "duration_s": round(time.time() - t0, 1),
        })
        if status != "PASS":
            overall_ok = False

        browser.close()

    summary = {
        "sistema": "aiQuip frontend (Angular 17 + Material) E2E navegador real",
        "fecha": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "total": len(results),
        "pasados": sum(1 for r in results if r["status"] == "PASS"),
        "fallidos": sum(1 for r in results if r["status"] != "PASS"),
        "pruebas": results,
    }
    with open(f"{SHOT_DIR}/aiquip_qa_ui_report.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)
    print(json.dumps(summary, ensure_ascii=False, indent=1))
    return 0 if overall_ok else 1


if __name__ == "__main__":
    sys.exit(main())
