#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.1 — 2026-12-01 — 글 자리: '6월 고점'·'고점 회복' 을 노란 점선 위 오른쪽 칸으로 (위 보조 문구·예상 점선과 겹침).
# 이전 v1.0 — 2026-12-01 — 최초. 사용자 지시 2026-12-01 "썸네일도 전 영상처럼 만들어봐" — 앞 SOXL 편 thumbnail_4 꼴(calc/thumb_chart.py → SVG 차트, 글자는 thumb.mjs).
#   실제 SOXX·SOXL 수정 종가 (6-22 = 100 · Yahoo) 선 · 6월 고점 노란 점선 · 예상 점선(값이 아닌 그림): SOXX 는 고점까지 · SOXL 은 위로 가다 '?' (영상의 답 '절반 정도'는 글로 쓰지 않음).
#   글: 위 왼쪽 보조 '6월 고점에 물렸는데…' · 선 끝 'SOXX -37%' 'SOXL -87%' · 아래 2줄 = package.json thumb_main '반도체 다 회복하면 / 3배 SOXL은?'.
#   출력 ../images/TH-CODE.svg · ../thumbnails/thumbnail_1.json → node video/render/thumb.mjs → thumbnail_1.jpg. ※ 연구·교육용 — 투자 권유 아님.
import json, time, urllib.request, urllib.parse, datetime as dt, logging
from pathlib import Path
EP = Path(__file__).resolve().parents[1]; LOG = logging.getLogger("thumb"); logging.basicConfig(level="INFO", format="%(message)s")
W, H = 1280, 720; X0, X1, XP = 50, 1220, 800; YT, YB = 95, 425; UP, DOWN, YEL, TEAL = "#FF2A2A", "#2F7BFF", "#FFD400", "#22C7B0"
def fetch(sym):
    u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=1767225600&period2={int(time.time())}&interval=1d"
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30))["chart"]["result"][0]
    return {dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(): a for t, a in zip(r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"]) if a}
x, l = fetch("SOXX"), fetch("SOXL"); d = [k for k in sorted(set(x) & set(l)) if "2026-06-22" <= k <= "2026-11-30"]
sx = [100 * x[k] / x[d[0]] for k in d]; sl = [100 * l[k] / l[d[0]] for k in d]
X = lambda i: X0 + i * (XP - X0) / (len(d) - 1); Y = lambda v: YB - v * (YB - YT) / 105
pts = lambda s, a, b: " ".join(f"{X(i):.1f},{Y(s[i]):.1f}" for i in range(a, b + 1))
i20, i23 = d.index("2026-11-20"), d.index("2026-11-23")
ex, el_ = sx[-1], sl[-1]
LOG.info("[DATA] days=%d soxx_now=%.1f soxl_now=%.1f low=%.1f", len(d), ex, el_, min(sl))
# 예상 점선 (그림): SOXX 는 고점 100 까지 · SOXL 은 위로 가다 멈춤 — 오르내리는 모양 (값 아님)
def wav(y0, y1, n, amp):
    out = []
    for k in range(n + 1):
        f = k / n; xx = XP + f * (X1 - 70 - XP); yy = y0 + (y1 - y0) * f + (amp if k % 2 else -amp) * (1 - f * 0.3) * (0 if k in (0, n) else 1)
        out.append(f"{xx:.1f},{yy:.1f}")
    return " ".join(out)
px = wav(Y(ex), Y(100), 10, 10); pl = wav(Y(el_), Y(50), 10, 26)
qx, qy = X1 - 70, Y(50)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="aB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{DOWN}" stop-opacity="0.25"/><stop offset="1" stop-color="{DOWN}" stop-opacity="0"/></linearGradient>
<filter id="g1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.96"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect x="{XP}" width="{W-XP}" height="440" fill="#1a0006" opacity="0.3"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(100, 430, 45))}
<line x1="{X0}" y1="{Y(100):.1f}" x2="{X1}" y2="{Y(100):.1f}" stroke="{YEL}" stroke-width="3" stroke-dasharray="10 8"/>
<line x1="{XP}" y1="80" x2="{XP}" y2="430" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 6" opacity="0.5"/>
<path d="M{X0},{Y(sl[0]):.1f} L{pts(sl,0,len(d)-1).replace(' ',' L')} L{XP},{YB} L{X0},{YB} Z" fill="url(#aB)"/>
<polyline points="{pts(sx,0,len(d)-1)}" fill="none" stroke="{TEAL}" stroke-width="5" stroke-linejoin="round" filter="url(#g1)"/>
<polyline points="{pts(sl,0,i20)}" fill="none" stroke="{DOWN}" stroke-width="7" stroke-linejoin="round" filter="url(#g1)"/>
<polyline points="{pts(sl,i20,i23)}" fill="none" stroke="{UP}" stroke-width="7" stroke-linejoin="round" filter="url(#g1)"/>
<polyline points="{pts(sl,i23,len(d)-1)}" fill="none" stroke="{DOWN}" stroke-width="7" stroke-linejoin="round" filter="url(#g1)"/>
<polyline points="{px}" fill="none" stroke="{TEAL}" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>
<polyline points="{pl}" fill="none" stroke="{UP}" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
<circle cx="{XP}" cy="{Y(el_):.1f}" r="9" fill="{YEL}" stroke="#000" stroke-width="2"/>
<circle cx="{XP}" cy="{Y(ex):.1f}" r="7" fill="{YEL}" stroke="#000" stroke-width="2"/>
<rect x="0" y="440" width="{W}" height="26" fill="url(#fade)"/><rect x="0" y="465" width="{W}" height="{H-465}" fill="#000" opacity="0.96"/>
</svg>'''
(EP / "images" / "TH-CODE.svg").write_text(svg, encoding="utf-8")
blk = lambda box, lines, al="left", st=4, _="": {"kind": "lines", "box": box, "align": al, "valign": "center", "stroke": st, "lines": lines, "_": _}
cfg = {"_설명": "calc/thumb_chart.py v1.0 — 실제 SOXX·SOXL 수정 종가 6-22=100 · 예상 점선 = 그림 · 아래 2줄 = package thumb_main", "out": "thumbnail_1.jpg", "size": [W, H],
       "images": [{"src": "../images/TH-CODE.svg", "box": [0, 0, W, H]}],
       "blocks": [blk([30, 8, 560, 74], [[["6월 고점에 물렸는데…", "W"]]], _="보조 문구"),
                  blk([XP + 16, int(Y(100)) - 54, 200, 46], [[["6월 고점", "Y"]]], st=3),
                  blk([560, int(Y(ex)) - 78, 230, 56], [[["SOXX ", "G"], [f"-{100-ex:.0f}%", "W"]]], st=3),
                  blk([560, int(Y(el_)) - 84, 230, 56], [[["SOXL ", "#2F7BFF"], [f"-{100-el_:.0f}%", "W"]]], st=3),
                  blk([X1 - 230, int(Y(100)) - 54, 210, 46], [[["고점 회복", "G"]]], al="right", st=3),
                  blk([int(qx) - 10, int(qy) - 70, 90, 110], [[["?", "Y"]]], al="center", st=5),
                  blk([28, 470, 1224, 118], [[["반도체 ", "W"], ["다 회복하면", "Y"]]], st=6, _="줄 1"),
                  blk([28, 592, 1010, 120], [[["3배 SOXL", "R"], ["은?", "W"]]], st=6, _="줄 2 · 오른쪽 아래 18% 비움")]}
(EP / "thumbnails" / "thumbnail_1.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding="utf-8")
LOG.info("[DONE] svg=images/TH-CODE.svg json=thumbnails/thumbnail_1.json soxx=-%.1f%% soxl=-%.1f%%", 100 - ex, 100 - el_)
