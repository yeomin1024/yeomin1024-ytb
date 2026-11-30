#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.2 — 2026-11-30 — 11-23 은 시가가 위로 뛰어 열린 날이라 일봉 몸통은 작음 (+39.9% = 11-20 종가 30.88 → 11-23 종가 43.21) → 봉을 키우지 않고 종가 → 종가 빨간 빛 화살표로 (실제 그대로).
# 이전 v1.1 — 2026-11-30 — 첫 그림 점검: 11-23 큰 봉을 굵고 빛나게(일봉 3px 라 안 보임) · 꼬리표 자리 — +39.9% 는 봉 오른쪽 · -90.5%/-89.7% 는 점선 아래 · 진짜 반등은 화살표 끝 위 · 아래 글자 칸 596부터.
# 이전 v1.0 — 2026-11-30 — 최초. 사용자 지시 2026-11-30 "썸네일 이미지를 반 나눠서 왼쪽에는 2022, 오른쪽에는 2026으로 현재를 나타내고
#          진짜 반등 차트, 현재 최고점에서 현재 반등한 차트에서 현재 시점에서 물음표 나오도록 너가 그림 그려서 보여줘봐".
#          ※ 썸네일 규칙(그림 = ChatGPT)의 예외 — 사용자가 'Claude 가 그려서' 라고 직접 지시 · 차트라 실제 종가로 그리는 게 정확함.
#   실제 SOXL 시가·고가·저가·종가 (calc/data/SOXL_ohlc.csv — Yahoo) 로 캔들 차트 SVG 를 그린다 (글자 없음 — 글자는 thumb.mjs).
#   왼쪽 = 2022 (주봉 2021-11 ~ 2023-06: 꼭대기 → −90.5% 바닥 10-14 → 진짜 반등) · 오른쪽 = 2026 (일봉 2026-05 ~ 11-27: 꼭대기 06-22 → −89.7% 저점 11-20 → 11-23 +39.9% → '?').
#   한국 앱 색: 오르는 봉 빨강 · 내리는 봉 파랑 · 기준(저점) = 노란 점선.
#   출력: ../images/TH7-CODE.svg · ../thumbnails/thumbnail_4.json (글자 자리 = 차트 좌표에서 계산)
#   연구·교육용 — 투자 권유가 아님.
import csv, json, math, logging, datetime as dt
from pathlib import Path

HERE = Path(__file__).resolve().parent
EP = HERE.parent
W, H = 1280, 720
VERSION = "v1.2"
logging.basicConfig(level=logging.INFO, format="%(message)s")
log = lambda st, **kv: logging.info(f"[{st}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()))

UP, DOWN, YEL = "#FF2E3F", "#2F7DFF", "#FFD400"


def load():
    rows = list(csv.DictReader((HERE / "data" / "SOXL_ohlc.csv").open(encoding="utf-8")))
    out = [(r["date"], float(r["open"]), float(r["high"]), float(r["low"]), float(r["close"])) for r in rows]
    log("LOAD", rows=len(out), first=out[0][0], last=out[-1][0], src="calc/data/SOXL_ohlc.csv")
    return out


def weekly(rows, a, b):
    wk = {}
    for d, o, h, l, c in rows:
        if not (a <= d <= b):
            continue
        y, w, _ = dt.date.fromisoformat(d).isocalendar()
        k = (y, w)
        if k not in wk:
            wk[k] = [d, o, h, l, c]
        else:
            x = wk[k]; x[2] = max(x[2], h); x[3] = min(x[3], l); x[4] = c
    return [tuple(v) for _, v in sorted(wk.items())]


def daily(rows, a, b):
    return [r for r in rows if a <= r[0] <= b]


class Panel:
    def __init__(self, bars, x0, x1, y0, y1, xpad_right=0.0):
        self.b, self.x0, self.x1, self.y0, self.y1 = bars, x0, x1, y0, y1
        lo = min(r[3] for r in bars); hi = max(r[2] for r in bars)
        self.lo, self.hi = math.log(lo * 0.9), math.log(hi * 1.06)
        self.n = len(bars) / (1 - xpad_right)
        self.cw = (x1 - x0) / self.n

    def X(self, i):
        return self.x0 + (i + 0.5) * self.cw

    def Y(self, v):
        return self.y1 - (math.log(v) - self.lo) / (self.hi - self.lo) * (self.y1 - self.y0)

    def candles(self, big=None):
        s = []
        bw = max(2.2, self.cw * 0.72)
        for i, (d, o, h, l, c) in enumerate(self.b):
            col = UP if c >= o else DOWN
            x = self.X(i)
            w = bw * (4.2 if i == big else 1)                      # v1.1 11-23 큰 봉 — 굵게·빛나게 (자리는 그날 그대로)
            flt = ' filter="url(#glow2)"' if i == big else ""
            s.append(f'<line x1="{x:.1f}" y1="{self.Y(h):.1f}" x2="{x:.1f}" y2="{self.Y(l):.1f}" stroke="{col}" stroke-width="{max(1.2, w*0.2):.1f}"{flt}/>')
            yt, yb = self.Y(max(o, c)), self.Y(min(o, c))
            s.append(f'<rect x="{x-w/2:.1f}" y="{yt:.1f}" width="{w:.1f}" height="{max(1.2, yb-yt):.1f}" fill="{col}"{flt}/>')
        return "\n".join(s)

    def idx(self, date):
        return max(i for i, r in enumerate(self.b) if r[0] <= date)


def main():
    rows = load()
    L = Panel(weekly(rows, "2021-11-15", "2023-06-30"), 34, 612, 150, 548)
    R = Panel(daily(rows, "2026-05-18", "2026-11-27"), 668, 1250, 150, 548, xpad_right=0.30)
    log("PANELS", left_weeks=len(L.b), right_days=len(R.b), left_cw=round(L.cw, 1), right_cw=round(R.cw, 1))

    # 왼쪽 표시점: 꼭대기(2021-12-27 주) · 바닥(2022-10-14 주) · 진짜 반등 새 꼭대기(2023-06-12 주)
    lp, lb, lt = L.idx("2021-12-27"), L.idx("2022-10-14"), L.idx("2023-06-12")
    # 오른쪽: 꼭대기 06-22 · 저점 11-20 · 11-23 큰 봉 · 마지막 11-27
    rp, rb, rj, rl = R.idx("2026-06-22"), R.idx("2026-11-20"), R.idx("2026-11-23"), len(R.b) - 1
    lb_low = L.b[lb][3]; rb_low = R.b[rb][3]
    pts = {"L_peak": (L.X(lp), L.Y(L.b[lp][2])), "L_bottom": (L.X(lb), L.Y(lb_low)), "L_top": (L.X(lt), L.Y(L.b[lt][2])),
           "R_peak": (R.X(rp), R.Y(R.b[rp][2])), "R_bottom": (R.X(rb), R.Y(rb_low)), "R_jump": (R.X(rj), R.Y(R.b[rj][2])),
           "R_last": (R.X(rl), R.Y(R.b[rl][4]))}
    log("POINTS", **{k: f"{x:.0f},{y:.0f}" for k, (x, y) in pts.items()})

    qx, qy = 1185, 300                                                     # 물음표 자리 (글자는 thumb.mjs)
    lx0, ly0 = pts["L_bottom"]; lx1, ly1 = pts["L_top"]
    rx0, ry0 = pts["R_last"]
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
 <radialGradient id="redglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff2e3f" stop-opacity="0.55"/><stop offset="1" stop-color="#ff2e3f" stop-opacity="0"/></radialGradient>
 <radialGradient id="yelglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd400" stop-opacity="0.45"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <marker id="arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="{YEL}"/></marker>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect x="640" width="640" height="{H}" fill="#1a0006" opacity="0.35"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(150, 560, 50))}
{''.join(f'<line x1="{x}" y1="140" x2="{x}" y2="560" stroke="#141a24" stroke-width="1"/>' for x in range(40, 1280, 80))}
<!-- 기준 = 노란 점선 (각 폭락의 저점) -->
<line x1="34" y1="{ly0:.1f}" x2="612" y2="{ly0:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.8"/>
<line x1="668" y1="{pts['R_bottom'][1]:.1f}" x2="1250" y2="{pts['R_bottom'][1]:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.8"/>
<!-- 왼쪽: 진짜 반등 빛 -->
<ellipse cx="{(lx0+lx1)/2:.0f}" cy="{(ly0+ly1)/2:.0f}" rx="150" ry="190" fill="url(#yelglow)"/>
<!-- 오른쪽: 11-23 큰 봉 빛 · 지금 자리 -->
<ellipse cx="{pts['R_jump'][0]:.0f}" cy="{pts['R_jump'][1]+30:.0f}" rx="70" ry="90" fill="url(#redglow)"/>
<g>{L.candles()}</g>
<g>{R.candles()}</g>
<!-- 왼쪽 진짜 반등 화살표 -->
<path d="M{lx0+4:.1f},{ly0-14:.1f} C{lx0+40:.1f},{ly0-60:.1f} {lx1-60:.1f},{ly1+70:.1f} {lx1-8:.1f},{ly1+14:.1f}" fill="none" stroke="{YEL}" stroke-width="6" stroke-linecap="round" filter="url(#glow)" marker-end="url(#arr)"/>
<circle cx="{lx0:.1f}" cy="{ly0:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<circle cx="{pts['R_bottom'][0]:.1f}" cy="{pts['R_bottom'][1]:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<!-- 오른쪽: 11-20 종가 → 11-23 종가 (+39.9%) 빨간 빛 화살표 -->
<marker id="arrR" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="8" refY="13" orient="auto"><path d="M0,0 L26,13 L0,26 z" fill="{UP}"/></marker>
<line x1="{R.X(rb):.1f}" y1="{R.Y(R.b[rb][4]):.1f}" x2="{R.X(rj):.1f}" y2="{R.Y(R.b[rj][4])+4:.1f}" stroke="{UP}" stroke-width="9" stroke-linecap="round" filter="url(#glow2)" marker-end="url(#arrR)"/>
<!-- 오른쪽: 지금 → 물음표 점선 -->
<line x1="{rx0+6:.1f}" y1="{ry0:.1f}" x2="{qx-46}" y2="{qy+40}" stroke="{YEL}" stroke-width="3" stroke-dasharray="6 6" filter="url(#glow)"/>
<circle cx="{rx0:.1f}" cy="{ry0:.1f}" r="7" fill="{YEL}" filter="url(#glow2)"/>
<circle cx="{qx}" cy="{qy}" r="92" fill="url(#yelglow)"/>
<!-- 가운데 나눔 줄 -->
<line x1="640" y1="0" x2="640" y2="{H}" stroke="#ffffff" stroke-width="3" opacity="0.85" filter="url(#glow2)"/>
</svg>'''
    out_svg = EP / "images" / "TH7-CODE.svg"
    out_svg.parent.mkdir(exist_ok=True)
    out_svg.write_text(svg, encoding="utf-8")
    log("WRITE", svg=str(out_svg.relative_to(EP)), kb=round(len(svg) / 1024, 1))

    # 글자 자리 (thumb.mjs) — 숫자 = 계산 v1.18 (2022 −90.5% · 진짜 반등 +255% · 2026 −89.7% · 11-23 +39.9%)
    ltx, lty = pts["L_top"]; rjx, rjy = pts["R_jump"]
    spec = {
        "_설명": f"thumb_chart.py {VERSION} 2026-11-30 — 사용자 지시 \"썸네일 이미지를 반 나눠서 왼쪽에는 2022, 오른쪽에는 2026 … 현재 시점에서 물음표 … 너가 그림 그려서\" · 차트 = 실제 SOXL 시가·고가·저가·종가 (왼쪽 주봉 2021-11~2023-06 · 오른쪽 일봉 2026-05~11-27) · 썸네일 그림 규칙(ChatGPT)의 예외 — 사용자 직접 지시 · 숫자 = 계산 v1.18",
        "out": "thumbnail_4.jpg", "size": [W, H],
        "images": [{"src": "../images/TH7-CODE.svg", "box": [0, 0, W, H]}],
        "blocks": [
            {"kind": "lines", "box": [40, 14, 300, 112], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2022", "W"]]]},
            {"kind": "lines", "box": [676, 14, 420, 112], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2026 ", "Y"], ["지금", "W"]]]},
            {"kind": "tag", "x": int(ltx) - 245, "y": int(lty) - 150, "w": 230, "h": 76, "bg": "Y", "color": "K", "text": "진짜 반등", "radius": 16, "fill": [0.86, 0.66], "_": "화살표 끝 위 (v1.1)"},
            {"kind": "tag", "x": int(pts["L_bottom"][0]) + 22, "y": int(pts["L_bottom"][1]) + 8, "w": 140, "h": 50, "bg": "#2F7DFF", "color": "W", "text": "-90.5%", "radius": 12, "fill": [0.86, 0.64], "_": "2022 바닥 오른쪽 · 점선 아래 (계산 episodes 2022 dd)"},
            {"kind": "tag", "x": int(pts["R_bottom"][0]) - 175, "y": int(pts["R_bottom"][1]) + 8, "w": 140, "h": 50, "bg": "#2F7DFF", "color": "W", "text": "-89.7%", "radius": 12, "fill": [0.86, 0.64], "_": "2026 저점 11-20 왼쪽 · 점선 아래"},
            {"kind": "tag", "x": int(rjx) - 200, "y": int(R.Y(R.b[rj][4])) - 40, "w": 150, "h": 54, "bg": "R", "color": "W", "text": "+39.9%", "radius": 12, "fill": [0.86, 0.64], "_": "11-23 하루 (종가→종가) — 빨간 화살표 왼쪽 (물음표·봉 안 가림)"},
            {"kind": "lines", "box": [qx - 85, qy - 150, 170, 300], "align": "center", "valign": "center", "stroke": 5, "lines": [[["?", "Y"]]], "_": "지금 자리 → 물음표"},
            {"kind": "lines", "box": [36, 598, 1000, 112], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["40% 반등해도 ", "W"], ["더 폭락?", "R"]]], "_": "제목 줄임 · 오른쪽 아래 18% 비움"},
        ]}
    out_js = EP / "thumbnails" / "thumbnail_4.json"
    out_js.write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding="utf-8")
    log("WRITE", spec=str(out_js.relative_to(EP)))


if __name__ == "__main__":
    main()
