#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v2.3 — 2026-12-01 — 마감 기준일 2026-11-30 고정 (12-01 종가가 들어와 숫자가 제목·영상과 달라졌음).
# 이전 v2.2 — 2026-12-01 — 아래 2줄 = v2.0 '지금 레버리지가 / 최악인 이유'로 되돌림 (사용자가 그 그림을 붙이며 "썸네일 이걸로하고 업로드 준비해").
# 이전 v2.1 — 2026-12-01 — 아래 2줄 = 제목 그대로 두 줄 (사용자 지시 "주식시장 6.3%면 복구 SOXL은 659%? / 지금 레버리지가 최악인 이유 이걸 두줄로 하라고").
# 이전 v2.0 — 2026-12-01 — 사용자 지시 "주식시장 6.3%면 복구 SOXL은 659%? / 지금 레버리지가 최악인 이유 이렇게하고 왼쪽 주식시장, 오른쪽 SOXL로 다시해":
#   앞 편 thumbnail_4 꼴 반 나눔 — 왼쪽 주식시장(SPY · 10-06 고점 = 100) · 오른쪽 SOXL(06-22 고점 = 100) · 같은 기간 06-22 ~ 11-30 실제 수정 종가 선 ·
#   두 칸 같은 눈금(0~104) · 고점 = 노란 점선 · 지금 = 노란 점 · 차트 밑 띠 (주식시장 -6% → +6.3%면 복구 · SOXL -87% → +659%?) · 아래 2줄 = 제목 뒷부분 '지금 레버리지가 / 최악인 이유'.
# 이전 v1.1 — 2026-12-01 — 한 칸 차트 (SOXX·SOXL · 예상 점선 · '반도체 다 회복하면 / 3배 SOXL은?').
#   출력 ../images/TH-CODE2.svg · ../thumbnails/thumbnail_1.json → node video/render/thumb.mjs → thumbnail_1.jpg. ※ 연구·교육용 — 투자 권유 아님.
import json, time, urllib.request, urllib.parse, datetime as dt, logging
from pathlib import Path
EP = Path(__file__).resolve().parents[1]; LOG = logging.getLogger("thumb"); logging.basicConfig(level="INFO", format="%(message)s")
W, H = 1280, 720; UP, DOWN, YEL = "#FF2A2A", "#2F7BFF", "#FFD400"
def fetch(sym):
    u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=1735689600&period2={int(time.time())}&interval=1d"
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30))["chart"]["result"][0]
    return {dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(): a for t, a in zip(r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"]) if a}
spy, sx = fetch("SPY"), fetch("SOXL")
d_all = [k for k in sorted(set(spy) & set(sx)) if k <= "2026-11-30"]; win = d_all[-252:]   # 마감 기준일 = 영상·제목과 같은 11-30
hs = max(win, key=lambda k: spy[k]); hx = max(win, key=lambda k: sx[k]); last = d_all[-1]
d = [k for k in d_all if "2026-06-22" <= k <= last]
ps = [100 * spy[k] / spy[hs] for k in d]; px = [100 * sx[k] / sx[hx] for k in d]
dd_s, need_s = spy[last] / spy[hs] - 1, spy[hs] / spy[last] - 1; dd_x, need_x = sx[last] / sx[hx] - 1, sx[hx] / sx[last] - 1
LOG.info("[DATA] spy_high=%s dd=%.4f need=%.4f soxl_high=%s dd=%.4f need=%.4f days=%d", hs, dd_s, need_s, hx, dd_x, need_x, len(d))
class Panel:
    def __init__(s, x0, x1, lo, hi): s.x0, s.x1, s.lo, s.hi, s.yt, s.yb = x0, x1, lo, hi, 105, 345
    def X(s, i): return s.x0 + i * (s.x1 - s.x0) / (len(d) - 1)
    def Y(s, v): return s.yb - (v - s.lo) * (s.yb - s.yt) / (s.hi - s.lo)
    def pts(s, v, a, b): return " ".join(f"{s.X(i):.1f},{s.Y(v[i]):.1f}" for i in range(a, b + 1))
L, R = Panel(50, 600, 0, 104), Panel(690, 1230, 0, 104)   # 같은 눈금 — 왼쪽만 늘리면 6% 하락이 폭락처럼 보임
def colored(P, v):   # 오르면 빨강 · 내리면 파랑 — 구간을 같은 방향끼리 묶어서
    out, a = [], 0
    for i in range(1, len(v)):
        up = v[i] >= v[i - 1]
        if i == len(v) - 1 or (v[i + 1] >= v[i]) != up:
            out.append(f'<polyline points="{P.pts(v, a, i)}" fill="none" stroke="{UP if up else DOWN}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'); a = i
    return "".join(out)
def panel_svg(P, v, hi_i):
    return f'''<line x1="{P.x0}" y1="{P.Y(100):.1f}" x2="{P.x1}" y2="{P.Y(100):.1f}" stroke="{YEL}" stroke-width="3" stroke-dasharray="10 8"/>
{colored(P, v)}<circle cx="{P.X(len(v)-1):.1f}" cy="{P.Y(v[-1]):.1f}" r="9" fill="{YEL}" stroke="#000" stroke-width="2"/>'''
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
<filter id="g2" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.96"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/><rect x="640" width="640" height="{H}" fill="#1a0006" opacity="0.35"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(105, 350, 48))}
{panel_svg(L, ps, d.index(hs) if hs in d else 0)}
{panel_svg(R, px, 0)}
<rect x="40" y="362" width="570" height="74" rx="12" fill="#121824" stroke="#26303f" stroke-width="1.5"/>
<rect x="680" y="362" width="560" height="74" rx="12" fill="#121824" stroke="#26303f" stroke-width="1.5"/>
<rect x="0" y="440" width="{W}" height="26" fill="url(#fade)"/><rect x="0" y="465" width="{W}" height="{H-465}" fill="#000" opacity="0.96"/>
<line x1="640" y1="0" x2="640" y2="446" stroke="#ffffff" stroke-width="3" opacity="0.85" filter="url(#g2)"/>
</svg>'''
(EP / "images" / "TH-CODE2.svg").write_text(svg, encoding="utf-8")
blk = lambda box, lines, al="left", st=4, _="": {"kind": "lines", "box": box, "align": al, "valign": "center", "stroke": st, "lines": lines, "_": _}
r = lambda v: f"{abs(v) * 100:.0f}"
cfg = {"_설명": "calc/thumb_chart.py v2.0 — 왼쪽 주식시장(SPY 10-06 고점=100) · 오른쪽 SOXL(06-22 고점=100) · 06-22~11-30 실제 수정 종가 · 띠 숫자 = 계산 · 아래 2줄 = 제목 뒷부분",
       "out": "thumbnail_1.jpg", "size": [W, H], "images": [{"src": "../images/TH-CODE2.svg", "box": [0, 0, W, H]}],
       "blocks": [blk([40, 8, 400, 82], [[["주식시장", "W"]]], _="왼쪽 머리"),
                  blk([680, 8, 300, 82], [[["SOXL", "Y"]]], _="오른쪽 머리"),
                  blk([52, 368, 546, 62], [[[f"-{r(dd_s)}%", "#2F7BFF"], [" → ", "W"], [f"+{need_s*100:.1f}%", "R"], ["면 복구", "W"]]], al="center", st=0),
                  blk([692, 368, 536, 62], [[[f"-{r(dd_x)}%", "#2F7BFF"], [" → ", "W"], [f"+{need_x*100:.0f}%", "R"], ["?", "Y"]]], al="center", st=0),
                  blk([28, 470, 1224, 118], [[["지금 ", "W"], ["레버리지", "Y"], ["가", "W"]]], st=6, _="줄 1 — 제목 뒷부분"),
                  blk([28, 592, 1010, 120], [[["최악", "R"], ["인 이유", "W"]]], st=6, _="줄 2 · 오른쪽 아래 18% 비움")]}
(EP / "thumbnails" / "thumbnail_1.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding="utf-8")
LOG.info("[DONE] svg=images/TH-CODE2.svg spy=-%.1f%% need=+%.1f%% soxl=-%.1f%% need=+%.1f%%", -dd_s * 100, need_s * 100, -dd_x * 100, need_x * 100)
