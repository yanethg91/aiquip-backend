"""aiQuip — QA / E2E test harness.
Cliente GraphQL + runner de pruebas funcionales (casos de uso SICONS).
"""
import json
import os
import time
import urllib.request
import urllib.error

BASE_URL = os.environ.get("QA_BACKEND_URL", "http://localhost:8888/graphql")

GRAPHQL_ERRORS_ATTR = "errors"


class GqlError(Exception):
    def __init__(self, errors, raw):
        self.errors = errors
        self.raw = raw
        msg = "; ".join((e.get("message", "") if isinstance(e, dict) else str(e)) for e in (errors or []))
        super().__init__(msg)


class GqlClient:
    def __init__(self, url=BASE_URL, token=None, timeout=30):
        self.url = url
        self.token = token
        self.timeout = timeout
        self.calls = 0

    def _payload(self, query, variables):
        return json.dumps({"query": query, "variables": variables or {}}).encode("utf-8")

    def request(self, query, variables=None, token=None, timeout=None):
        body = self._payload(query, variables)
        headers = {"Content-Type": "application/json", "Accept": "application/json"}
        tok = token if token is not None else self.token
        if tok:
            headers["Authorization"] = f"Bearer {tok}"
        req = urllib.request.Request(self.url, data=body, headers=headers, method="POST")
        self.calls += 1
        try:
            with urllib.request.urlopen(req, timeout=timeout or self.timeout) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            # Apollo responde 400 cuando hay errores de GraphQL: parsear el cuerpo
            raw = e.read().decode("utf-8", errors="replace")
            try:
                data = json.loads(raw)
            except Exception:
                raise GqlError([{"message": f"HTTP {e.code}: {raw[:200]}"}], {"httpCode": e.code, "body": raw[:500]})
        return data

    def gql(self, query, variables=None):
        """Request that raises GqlError on GraphQL errors."""
        data = self.request(query, variables)
        if data.get(GRAPHQL_ERRORS_ATTR):
            raise GqlError(data[GRAPHQL_ERRORS_ATTR], data)
        return data.get("data")

    def try_gql(self, query, variables=None):
        """Request that returns (data, errors) without raising."""
        data = self.request(query, variables)
        return data.get("data"), data.get(GRAPHQL_ERRORS_ATTR)


class TestRunner:
    def __init__(self):
        self.results = []
        self.current_phase = ""
        self.ctx = {}

    def phase(self, name):
        self.current_phase = name
        print(f"\n{'=' * 70}\nFASE: {name}\n{'=' * 70}")

    def run(self, test_id, description, fn):
        t0 = time.time()
        rec = {"id": test_id, "phase": self.current_phase, "desc": description, "status": "PASS", "detail": "", "duration_s": 0.0}
        try:
            detail = fn()
            rec["detail"] = detail or ""
            print(f"  [PASS] {test_id} — {description}" + (f"  ({detail})" if detail else ""))
        except (GqlError, AssertionError, Exception) as e:
            rec["status"] = "FAIL"
            rec["detail"] = f"{type(e).__name__}: {e}"
            print(f"  [FAIL] {test_id} — {description}\n         -> {type(e).__name__}: {e}")
        rec["duration_s"] = round(time.time() - t0, 3)
        self.results.append(rec)
        return rec

    def expect(self, cond, msg):
        if not cond:
            raise AssertionError(msg)
        return None

    def summary(self):
        total = len(self.results)
        fails = [r for r in self.results if r["status"] != "PASS"]
        phases = {}
        for r in self.results:
            phases.setdefault(r["phase"], {"total": 0, "fails": 0})
            phases[r["phase"]]["total"] += 1
            if r["status"] != "PASS":
                phases[r["phase"]]["fails"] += 1
        return {"total": total, "passed": total - len(fails), "failed": len(fails), "phases": phases, "failures": fails}


def fnum(v):
    """float coercion helper for assertions."""
    return float(v) if v is not None else 0.0
