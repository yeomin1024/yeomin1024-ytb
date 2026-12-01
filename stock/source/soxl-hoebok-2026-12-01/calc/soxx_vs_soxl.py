#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.2.1 — 2026-12-01 — 마감 기준일 2026-11-30 고정 (12-01 종가가 들어와 숫자가 바뀌던 것) · 이틀 예시 SOXL 300원.
# 이전 v1.2 — 2026-12-01 — 이틀 예시를 사용자 뼈대 숫자(SOXL 300원)로 되돌림 — 사용자 지시 "내가 수정해서 준 대본 그대로 안했어".
# 이전 v1.1 — 2026-12-01 — 이틀 예시를 SOXL 100원에서 시작 (반론 6회차 — 300원이면 가격이 세 배로 오해) · 실제 사흘 · 고점·바닥·상한 줄.
# 이전 v1.0 — 2026-12-01 — 최초. 대본 v2 숫자 — SOXX(1배, SOXL 과 같은 지수를 따라감) vs SOXL: 1년 고점 대비·본전 상승률 ·
#   이틀 예시(±10%·±20%, SOXX 100원·SOXL 300원·1000만 원) · 월별 하루 ±3% 날·월간 고저 폭·SOXL−3×SOXX (2026 vs 2011~2025 평균) ·
#   잔잔하게 오른 해. 사용자 지시 2026-12-01 "내가 필요없는 부분은 다 없앴으니 다시 보완해 … 핵심만".
# ※ 연구·교육용 — 투자 조언이 아님. Yahoo 일별 수정 종가.
from __future__ import annotations
import datetime as dt, json, logging, statistics, sys, time, urllib.parse, urllib.request
from pathlib import Path
VERSION = "v1.2"; HERE = Path(__file__).resolve().parent; LOG = logging.getLogger("soxx_vs_soxl")

def fetch(sym):
    u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=1262304000&period2={int(time.time())}&interval=1d&events=split"
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30))["chart"]["result"][0]
    except Exception as e:
        LOG.error("[LOAD] symbol=%s error=%s next='Yahoo 허용 확인'", sym, e); raise SystemExit(2)
    out = {dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(): a for t, a in zip(r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"]) if a}
    LOG.info("[LOAD] symbol=%s rows=%d first=%s last=%s", sym, len(out), min(out), max(out)); return out

def main():
    logging.basicConfig(level="INFO", format="%(message)s")
    x, l = fetch("SOXX"), fetch("SOXL")
    d = [k for k in sorted(set(x) & set(l)) if k <= "2026-11-30"]; last = d[-1]; win = d[-252:]   # 마감 기준일 = 대본·영상·제목 11-30
    L = [f"# SOXX vs SOXL — `calc/soxx_vs_soxl.py` {VERSION} · 마감 {last}", "", "※ 연구·교육용 — 투자 조언이 아님.", ""]
    res = [(l[d[i]]/l[d[i-1]]-1) - 3*(x[d[i]]/x[d[i-1]]-1) for i in range(1, len(d))]
    L.append(f"- 하루 SOXL − 3×SOXX 차이 표준편차 {100*statistics.pstdev(res):.2f}%p (같은 지수 — SOXX 보수·분배금 차이)")
    for n, s in (("SOXX", x), ("SOXL", l)):
        hd = max(win, key=lambda k: s[k]); L.append(f"- {n}: 1년 고점 {hd} {s[hd]:.2f} → {last} {s[last]:.2f} · {100*(s[last]/s[hd]-1):.1f}% · 본전까지 +{100*(s[hd]/s[last]-1):.1f}%")
        LOG.info("[SIGNAL] %s high=%s dd=%.4f need=%.4f", n, hd, s[last]/s[hd]-1, s[hd]/s[last]-1)
    hx = max(win, key=lambda k: x[k]); hl = max(win, key=lambda k: l[k]); after = [k for k in d if k > hl]
    lo = min(after, key=lambda k: l[k]); nxt = d[d.index(lo)+1]; m = x[hx]/x[last]; cap = l[last]*m**3
    L += [f"- SOXL 고점 {hl} → 가장 낮은 종가 {lo} {l[lo]:.2f} ({100*(l[lo]/l[hl]-1):.1f}%) → 다음 거래일 {nxt} {100*(l[nxt]/l[lo]-1):+.1f}%",
          f"- SOXX 가 고점까지 ×{m:.3f} 오르면 SOXL 상한(수수료 전) = {l[last]:.2f} × {m**3:.3f} = {cap:.2f} = SOXL 고점의 {100*cap/l[hl]:.1f}% (하루 1+3r ≤ (1+r)³)"]
    LOG.info("[SIGNAL] soxl_low=%s drop=%.4f next=%.4f cap_share=%.4f", lo, l[lo]/l[hl]-1, l[nxt]/l[lo]-1, cap/l[hl])
    seq = ["2026-11-19", "2026-11-20", "2026-11-23", "2026-11-24"]
    L.append("- 실제 사흘: " + " · ".join(f"{seq[i]} SOXX {100*(x[seq[i]]/x[seq[i-1]]-1):+.1f}% SOXL {100*(l[seq[i]]/l[seq[i-1]]-1):+.1f}%" for i in range(1, 4))
             + f" → 사흘 합 SOXX {100*(x[seq[3]]/x[seq[0]]-1):+.1f}% · SOXL {100*(l[seq[3]]/l[seq[0]]-1):+.1f}% (SOXX×3 = {300*(x[seq[3]]/x[seq[0]]-1):+.1f}%)")
    L += ["", "## 이틀 예시 (SOXX 100원 · SOXL 300원 · SOXL 1000만 원 — 사용자 뼈대 숫자)", ""]
    for up in (0.10, 0.20):
        down = 1/(1+up) - 1; m1 = 1+3*up; m2 = m1*(1+3*down)
        L.append(f"- SOXX +{100*up:.0f}% → 원래 자리({100*down:.2f}%): SOXX 100→{100*(1+up):.0f}→100 · SOXL 300→{300*m1:.0f}→{300*m2:.1f}원 · 1000만→{1000*m1:.0f}만→{1000*m2:.1f}만 원 ({100*(m2-1):+.1f}%)")
        LOG.info("[FEATURE] toy up=%.2f soxl=%.4f", up, m2-1)
    # 월별
    mon = {}
    for i in range(1, len(d)):
        mon.setdefault(d[i][:7], []).append(i)
    def mstat(ix):
        rx = [x[d[i]]/x[d[i-1]]-1 for i in ix]; big = sum(abs(r) > 0.03 for r in rx)
        px = [x[d[i]] for i in ix]; rng = max(px)/min(px)-1
        a, b = d[ix[0]-1], d[ix[-1]]; sx = x[b]/x[a]-1; sl = l[b]/l[a]-1
        return big, rng, sx, sl
    past = [mstat(v) for k, v in mon.items() if "2011" <= k[:4] <= "2025"]
    pb = statistics.mean(p[0] for p in past); pr = statistics.median(p[1] for p in past); pg = statistics.median(p[3]-3*p[2] for p in past)
    L += ["", "## 월별 — 2026 vs 2011~2025 (한 달 평균·가운데 값)", "", "| 달 | 하루 ±3% 날 | 한 달 고저 폭 | SOXX | SOXL | SOXL − 3×SOXX |", "|---|---|---|---|---|---|"]
    for k, v in mon.items():
        if k.startswith("2026"):
            b_, r_, sx, sl = mstat(v); L.append(f"| {k} | {b_} | {100*r_:.1f}% | {100*sx:+.1f}% | {100*sl:+.1f}% | {100*(sl-3*sx):+.1f}%p |")
    y26 = [mstat(v) for k, v in mon.items() if k.startswith("2026")]
    L.append(f"| 2011~2025 평균 | {pb:.1f} | {100*pr:.1f}% (가운데) | | | {100*pg:+.1f}%p (가운데) |")
    L.append(f"| 2026 1~11월 평균 | {statistics.mean(p[0] for p in y26):.1f} | {100*statistics.median(p[1] for p in y26):.1f}% (가운데) | | | {100*statistics.median(p[3]-3*p[2] for p in y26):+.1f}%p (가운데) |")
    LOG.info("[SIGNAL] monthly past_big=%.2f y26_big=%.2f past_rng=%.3f y26_rng=%.3f", pb, statistics.mean(p[0] for p in y26), pr, statistics.median(p[1] for p in y26))
    # 해마다
    L += ["", "## 해마다 SOXX vs SOXL", "", "| 해 | SOXX | SOXL | SOXX×3 | 하루 ±3% 날 |", "|---|---|---|---|---|"]
    yrs = sorted({k[:4] for k in d})
    for j, y in enumerate(yrs):
        ys = [k for k in d if k[:4] == y]; a = [k for k in d if k[:4] == yrs[j-1]][-1] if j else ys[0]; b = ys[-1]
        seg = [k for k in d if a <= k <= b]; big = sum(abs(x[seg[i]]/x[seg[i-1]]-1) > 0.03 for i in range(1, len(seg)))
        L.append(f"| {y} | {100*(x[b]/x[a]-1):+.1f}% | {100*(l[b]/l[a]-1):+.1f}% | {300*(x[b]/x[a]-1):+.1f}% | {big} |")
    out = HERE / "soxx_vs_soxl.md"; out.write_text("\n".join(L) + "\n", encoding="utf-8"); LOG.info("[DONE] out=%s", out)

if __name__ == "__main__":
    sys.exit(main())
