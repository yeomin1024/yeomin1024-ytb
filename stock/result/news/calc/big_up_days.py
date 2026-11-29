#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-29 — 최초. 사용자 지시 2026-11-29 "프리보로츠키 — '전형적 약세장 반등' 근거를 알려줘봐":
#   그의 말 "이렇게 큰 출렁임 자체가 약세장의 특징" 을 10년 일별 종가로 확인 — 큰 상승일(S&P500 +4% 이상 · 반도체 지수 +10% 이상)이
#   하락장 안(전날 1년 고점보다 10% 넘게 아래)에서 나왔는지 · 그 뒤 60거래일 안에 직전 20거래일 저점을 다시 깼는지.
# CHANGELOG
#   v1.0 2026-11-29  최초
# ※ 연구·교육용 — 투자 권유가 아님. 앞날 자료 없음: 큰 상승일 판정은 그날까지 종가 · '다시 깸'은 그 뒤 결과로 따로 셈.
"""python3 stock/result/news/calc/big_up_days.py → big_up_days_<마지막 날>.json (자료 = SOXL 편 calc/data 캐시 — Yahoo 일별 종가 10년)"""
import csv, json, logging, sys, datetime as dt
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]
DATA = ROOT / "stock/source/soxl-bandeung-2026-11-28/calc/data"
RULES = {"IDX_GSPC.csv": ("S&P500", 0.04), "IDX_SOX.csv": ("필라델피아 반도체 지수", 0.10)}
LOOK_HIGH, PRIOR_LOW, AFTER, DD = 252, 20, 60, -10.0
logging.basicConfig(level=logging.INFO, format="%(message)s", stream=sys.stdout)
def log(stage, **kw): logging.info(f"[{stage}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kw.items()))
def days(D, C, th):
    out = []
    for i in range(1, len(C)):
        g = C[i] / C[i - 1] - 1
        if g < th: continue
        hi = max(C[max(0, i - LOOK_HIGH):i + 1]); lo = min(C[max(0, i - PRIOR_LOW):i]); after = C[i + 1:i + 1 + AFTER]
        out.append({"date": D[i], "gain_pct": round(g * 100, 1), "prev_from_1y_high_pct": round((C[i - 1] / hi - 1) * 100, 1),
                    "broke_prior_low_60d": (any(c < lo for c in after) if after else None), "after_days": len(after),
                    "worst_after_pct": round((min(after) / C[i] - 1) * 100, 1) if after else None})
    return out
def selftest():
    D = [str(i) for i in range(6)]; C = [100, 80, 90, 70, 75, 95]           # 80→90 = +12.5% · 그 뒤 70 이 직전 저점 80 을 깸
    r = days(D, C, 0.10); ok = r[0]["date"] == "2" and r[0]["broke_prior_low_60d"] is True
    print(("PASS" if ok else "FAIL") + " 큰 상승일 · 직전 저점 다시 깸"); return 0 if ok else 1
if __name__ == "__main__":
    if sys.argv[1:] == ["--selftest"]: raise SystemExit(selftest())
    res = {"tool": "big_up_days.py v1.0", "rules": {"look_high": LOOK_HIGH, "prior_low": PRIOR_LOW, "after": AFTER, "in_drawdown_pct": DD}, "series": {}}
    last = ""
    for f, (nm, th) in RULES.items():
        rows = list(csv.DictReader((DATA / f).open(encoding="utf-8"))); D = [r["date"] for r in rows]; C = [float(r["close"]) for r in rows]; last = D[-1]
        log("LOAD", file=f, rows=len(rows), first=D[0], last=D[-1])
        R = days(D, C, th); done = [x for x in R if x["broke_prior_low_60d"] is not None and x["after_days"] >= AFTER]
        s = {"name": nm, "threshold_pct": th * 100, "days": R, "n": len(R), "in_drawdown": sum(1 for x in R if x["prev_from_1y_high_pct"] <= DD),
             "full_60d": len(done), "broke_in_60d": sum(1 for x in done if x["broke_prior_low_60d"])}
        res["series"][f] = s; log("RESULT", name=nm, n=s["n"], in_drawdown=s["in_drawdown"], full_60d=s["full_60d"], broke_in_60d=s["broke_in_60d"])
    p = Path(__file__).with_name(f"big_up_days_{last}.json"); p.write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", "utf-8"); log("DONE", out=p.name)
