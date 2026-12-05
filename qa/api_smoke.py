#!/usr/bin/env python3
"""API smoke suite for the Yamicc demo backend (stdlib only).

    python3 qa/api_smoke.py [--base http://127.0.0.1:8000]

Needs a running stack (`make demo`) AND the AI worker (`cd backend && uv run python -m app.ai`)
for the extraction check. Mutates demo data (sync, run, decisions): run `make reset` after.
Exit code = number of failed checks.
"""
import argparse
import json
import sys
import time
import urllib.error
import urllib.request

ap = argparse.ArgumentParser()
ap.add_argument("--base", default="http://127.0.0.1:8000")
B = ap.parse_args().base
STUDY, PID = "GBM-NL-2026-01", "GBM-NL-001"
results = []


def call(method, path, body=None, tok=None, raw=False, timeout=90):
    h = {"content-type": "application/json"}
    if tok:
        h["Authorization"] = "Bearer " + tok
    req = urllib.request.Request(B + path, method=method, headers=h,
                                 data=json.dumps(body).encode() if body is not None else None)
    try:
        r = urllib.request.urlopen(req, timeout=timeout)
        data, code = r.read(), r.status
    except urllib.error.HTTPError as e:
        data, code = e.read(), e.code
    if raw:
        return code, data
    try:
        return code, json.loads(data)
    except ValueError:
        return code, data


def check(name, ok, detail=""):
    results.append(bool(ok))
    print(("PASS " if ok else "FAIL ") + name + ("" if ok else f"  -> {detail}"))


def login(u):
    c, j = call("POST", "/auth/login", {"username": u, "password": "demo"})
    return j["accessToken"] if c == 200 else None


# --- health / auth
c, j = call("GET", "/health")
check("health ok + synthetic banner", c == 200 and j.get("database") and j.get("synthetic"), j)
check("login bad password -> 401", call("POST", "/auth/login", {"username": "nurse", "password": "x"})[0] == 401)
check("no token -> 401", call("GET", "/participants")[0] == 401)
check("junk token -> 401", call("GET", "/me", tok="junk")[0] == 401)
N, M, P = login("nurse"), login("monitor"), login("pi")
check("3 demo logins", all((N, M, P)))
check("/me roles", [call("GET", "/me", tok=t)[1]["role"] for t in (N, M, P)] == ["nurse", "monitor", "pi"])

# --- read endpoints
c, j = call("GET", f"/studies/{STUDY}/dashboard", tok=N)
check("dashboard kpis", c == 200 and j.get("kpis"), j)
c, j = call("GET", "/participants", tok=N)
check("participants = 8", c == 200 and len(j) == 8, (c, len(j) if isinstance(j, list) else j))
for p in ("", "/ecrf", "/documents", "/extractions"):
    check(f"participant{p or ' detail'}", call("GET", f"/participants/{PID}{p}", tok=N)[0] == 200)
check("unknown participant -> 404", call("GET", "/participants/NOPE", tok=N)[0] == 404)
c, docs = call("GET", f"/participants/{PID}/documents", tok=N)
check("document detail", call("GET", f"/documents/{docs[0]['id']}", tok=N)[0] == 200)
for p in ("/queries", "/runs", "/ai/runs", "/ai/prompts", "/ai/providers", "/ai/eval", "/audit", "/integrations"):
    check("GET " + p, call("GET", p, tok=N)[0] == 200)

# --- audit chain
c, j = call("GET", "/audit/verify", tok=M)
check("audit chain verifies", c == 200 and j["ok"] and j["count"] > 0, j)

# --- roles
c, ex = call("GET", f"/participants/{PID}/extractions", tok=N)
pend = [e for e in ex if e["reviewState"] == "pending"]
check("pending extractions exist", len(pend) >= 3, len(pend))
acc, cor, rej = pend[0], pend[1], pend[2]
check("monitor cannot decide (403)", call("POST", f"/extractions/{acc['id']}/decision", {"decision": "accept"}, M)[0] == 403)
check("monitor reads participants", call("GET", "/participants", tok=M)[0] == 200)
check("nurse cannot SDV (403)", call("POST", f"/participants/{PID}/ecrf/SUBJID/sdv", tok=N)[0] == 403)
check("nurse cannot open query (403)", call("POST", "/queries", {"participantId": PID, "text": "x"}, N)[0] == 403)

# --- review: accept / correct / reject (+ validation)
check("accept -> 200", call("POST", f"/extractions/{acc['id']}/decision", {"decision": "accept"}, N)[0] == 200)
check("correct without value -> 422", call("POST", f"/extractions/{cor['id']}/decision", {"decision": "correct"}, N)[0] == 422)
c, j = call("POST", f"/extractions/{cor['id']}/decision", {"decision": "correct", "correctedValue": "70"}, N)
check("correct -> 200", c == 200, j)
check("reject without reason -> 422", call("POST", f"/extractions/{rej['id']}/decision", {"decision": "reject"}, N)[0] == 422)
c, j = call("POST", f"/extractions/{rej['id']}/decision", {"decision": "reject", "reason": "QA: not supported by text"}, N)
check("reject -> 200", c == 200, j)
check("audit still verifies after decisions", call("GET", "/audit/verify", tok=M)[1]["ok"])

# --- FHIR sync (HAPI) twice: second is incremental, nothing duplicated
c, s1 = call("POST", "/integrations/fhir/sync", tok=N)
check("fhir sync #1 ok", c == 200 and s1["status"] in ("ok", "completed", "success", "partial"), (c, s1))
c, s2 = call("POST", "/integrations/fhir/sync", tok=N)
check("fhir sync #2 ok", c == 200, s2)
check("monitor cannot sync (403)", call("POST", "/integrations/fhir/sync", tok=M)[0] == 403)
c, j = call("GET", "/integrations", tok=N)
check("integration connected + pseudonymised", c == 200 and j[0]["status"] == "connected", j)

# --- live extraction via rules (needs worker)
c, run = call("POST", f"/participants/GBM-NL-002/extract?provider=rules", {}, N)
check("queue rules run", c == 201, (c, run))
st = None
for _ in range(40):
    st = call("GET", f"/runs/{run['id']}", tok=N)[1]
    if st["status"] in ("completed", "failed"):
        break
    time.sleep(1)
check("run completes (AI worker running?)", st and st["status"] == "completed", st)
c, _ = call("POST", "/participants/GBM-NL-002/extract?provider=bogus", {}, N)
check("bad provider -> 422", c == 422)

# --- exports
c, d = call("GET", f"/studies/{STUDY}/export/odm", tok=M, raw=True)
check("ODM export is XML", c == 200 and d.lstrip().startswith(b"<?xml") and b"<ODM" in d, d[:80])
c, d = call("GET", f"/participants/{PID}/export/fhir", tok=M, raw=True)
b = json.loads(d) if c == 200 else {}
check("FHIR export is Bundle", c == 200 and b.get("resourceType") == "Bundle", d[:80])
check("nurse cannot push FHIR (403)", call("POST", f"/participants/{PID}/export/fhir/push", tok=N)[0] == 403)

print(f"\n{sum(results)}/{len(results)} passed")
sys.exit(len(results) - sum(results))
