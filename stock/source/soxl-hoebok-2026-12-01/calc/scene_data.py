#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0.1 — 2026-12-01 — 월별도 11-30 까지 (12-01 종가가 들어와 12월 0일 막대가 생기던 것).
# 이전 v1.0 — 2026-12-01 — 장면 자료: 문장 시각(tts_narration.json) · 자막(SRT) · SOXX/SOXL 일별(6-22=100) · 11월 20~24일 · 2026 월별 하루 ±3% 날
#   → video/episodes/soxl-hoebok-2026-12-01/data.js. 사용자 지시 2026-12-01 "음성, 이미지 확인해서 영상 렌더해". 숫자는 calc/soxx_vs_soxl.py 와 같은 Yahoo 수정 종가.
# ※ 연구·교육용 — 투자 조언이 아님.
import json, re, sys, time, logging, datetime as dt, urllib.request, urllib.parse
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]; SRC = ROOT / "stock/source/soxl-hoebok-2026-12-01"; ID = "soxl-hoebok-2026-12-01"
logging.basicConfig(level="INFO", format="%(message)s"); LOG = logging.getLogger("scene_data")
def fetch(sym):
    u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=1735689600&period2={int(time.time())}&interval=1d"
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30))["chart"]["result"][0]
    return {dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(): a for t, a in zip(r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"]) if a}
def ts(x):
    h, m, s = x.replace(",", ".").split(":"); return round(int(h) * 3600 + int(m) * 60 + float(s), 3)
meta = json.loads((SRC / "tts_narration.json").read_text("utf-8"))
sent = [{"n": i["n"], "s": i["start"], "e": i["end"], "text": i["text"]} for i in meta["items"]]
subs = []
for blk in re.split(r"\n\s*\n", (SRC / f"{ID}.srt").read_text("utf-8").strip()):
    ln = blk.strip().split("\n")
    a, b = ln[1].split(" --> "); subs.append({"s": ts(a), "e": ts(b), "text": " ".join(ln[2:])})
x, l = fetch("SOXX"), fetch("SOXL"); d = sorted(set(x) & set(l))
seg = [k for k in d if "2026-06-22" <= k <= "2026-11-30"]
ser = [[k, round(100 * x[k] / x[seg[0]], 2), round(100 * l[k] / l[seg[0]], 2)] for k in seg]
mon = {}
for i in range(1, len(d)):
    if "2026-01-01" <= d[i] <= "2026-11-30": mon.setdefault(d[i][:7], 0); mon[d[i][:7]] += abs(x[d[i]] / x[d[i-1]] - 1) > 0.03
out = {"sent": sent, "subs": subs, "seconds": meta["seconds"], "ser": ser, "months": sorted(mon.items()), "past_avg": 2.0}
(ROOT / f"video/episodes/{ID}/data.js").write_text("// 자동 — calc/scene_data.py v1.0\nwindow.SCENE_DATA=" + json.dumps(out, ensure_ascii=False) + ";\n", "utf-8")
LOG.info("[DONE] sent=%d subs=%d ser=%d months=%s last=%s soxx=%.1f soxl=%.1f", len(sent), len(subs), len(ser), dict(mon), ser[-1][0], ser[-1][1], ser[-1][2])
