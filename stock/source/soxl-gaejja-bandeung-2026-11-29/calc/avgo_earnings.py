#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-30 — 사용자 지시 "추가로 주의할 점은 브로드컴은 저번 실적은 좋았지만 어닝콜 ~ 발언으로 주가가 크게 하락한 전적이 있다":
#   브로드컴(AVGO) 실적 발표 다음 날 주가 변화 — 2025-12-11 (장 뒤 발표 · 실적 예상 웃돎 · 콜에서 'AI 매출 비중이 커져 다음 분기 총이익률 약 1%p 낮아짐') ·
#   2026-09-02 (장 뒤 발표 · 실적 예상 웃돎 · 다음 분기 매출 전망이 예상보다 낮음). 종가 = Yahoo (data/AVGO_daily.csv 에 저장 — 다시 받지 않음).
#   연구·교육용 — 투자 권유가 아님.
import csv, json, logging, urllib.request, datetime as dt
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "data" / "AVGO_daily.csv"
logging.basicConfig(level=logging.INFO, format="%(message)s")
log = lambda st, **kv: logging.info(f"[{st}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()))
EVENTS = [("2025-12-11", "AI 매출 비중 ↑ → 다음 분기 총이익률 약 1%p ↓ (CFO 발언)"), ("2026-09-02", "다음 분기 매출 전망이 예상보다 낮음")]


def fetch():
    if OUT.exists():
        rows = list(csv.DictReader(OUT.open(encoding="utf-8")))
        log("LOAD", src=str(OUT.name), rows=len(rows), first=rows[0]["date"], last=rows[-1]["date"], note="저장본 사용")
        return {r["date"]: (float(r["open"]), float(r["close"])) for r in rows}
    url = "https://query1.finance.yahoo.com/v8/finance/chart/AVGO?period1=%d&period2=%d&interval=1d" % (
        int(dt.datetime(2025, 11, 20).timestamp()), int(dt.datetime(2026, 9, 20).timestamp()))
    try:
        d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30))
    except Exception as e:
        log("ERROR", stage="fetch", src="Yahoo AVGO", err=e, next="네트워크·허용 host 확인 뒤 다시")
        raise
    r = d["chart"]["result"][0]; q = r["indicators"]["quote"][0]
    rows = [(dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(), o, c) for t, o, c in zip(r["timestamp"], q["open"], q["close"]) if o and c]
    with OUT.open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f); w.writerow(["date", "open", "close"]); w.writerows([(a, round(b, 4), round(c, 4)) for a, b, c in rows])
    log("FETCH", src="Yahoo AVGO", rows=len(rows), first=rows[0][0], last=rows[-1][0], saved=OUT.name)
    return {a: (b, c) for a, b, c in rows}


def main():
    px = fetch(); days = sorted(px)
    res = []
    for day, why in EVENTS:
        i = days.index(day); d1 = days[i + 1]; d4 = days[min(i + 4, len(days) - 1)]
        c0 = px[day][1]
        r = {"report": day, "why": why, "next_day": d1, "next_open_pct": round((px[d1][0] / c0 - 1) * 100, 1),
             "next_close_pct": round((px[d1][1] / c0 - 1) * 100, 1), "to_day4": d4, "day4_close_pct": round((px[d4][1] / c0 - 1) * 100, 1)}
        res.append(r); log("EVENT", **r)
    (HERE / "avgo_earnings_out.json").write_text(json.dumps({"tool": "avgo_earnings.py v1.0", "events": res}, ensure_ascii=False, indent=1), encoding="utf-8")
    log("WRITE", out="avgo_earnings_out.json")


if __name__ == "__main__":
    main()
