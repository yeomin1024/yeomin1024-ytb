#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.4 — 2026-11-30 — 사용자 지시 "SOXL -90% 폭락 후 40% 반등해도 더 폭락? / 진짜 반등과 다른 3가지로 문구 넣고 2022년은 더 높이 올라가는 걸 보여줘야지 그리고 노란색 화살표는 차트 가리않도록 얇게 만들어 2026은 하락 여부도 표현해야지":
#          아래 글 2줄 (줄 1 = 가로 전체 · 줄 2 = 오른쪽 아래 18% 비움) · 왼쪽 = 2021-11 ~ 2024-07 주봉 (진짜 반등이 2024-07-10 종가 68.59 까지 — 바닥 종가 6.93 의 약 10배) ·
#          노란 화살표 = 얇게(3px) · 봉 아래로 (주봉 저가 아래 띠를 따라 — 봉보다 먼저 그려 봉을 가리지 않음) · 오른쪽 = 지금 자리에서 두 갈래 점선 (위 빨강 · 아래 파랑 — 저점 점선을 뚫고 아래로) + 그 사이 '?' ·
#          빛(filter) 범위 = 화면 전체 (짧은 화살표의 머리·빛이 잘리던 것 고침) · 저점 점선 = 종가 기준 (대본 '11월 20일 저점' = 종가 30.88 · 2022 바닥 = 10-14 종가 6.93 — v1.3 은 장중 저가였음) · 오른쪽 아래 칸을 늘려(lo_pad) 하락 갈래 자리.
# 이전 v1.3 — 2026-11-30 — 사용자 지시 "일단 문구는 2022, 2026만 쓰고 차트 이미지만 그려 그리고 하단에 2줄 문구 넣을 거니까 자리는 남겨놓고": 글 = 2022 · 2026 만 (꼬리표·아래 글 뺌 · 물음표는 지금 자리 표시로 남김) · 차트를 위 64% 로 (y 128~432) · 아래 36% (y 461~720) 비움.
# 이전 v1.2 — 2026-11-30 — 11-23 은 시가가 위로 뛰어 열린 날이라 일봉 몸통은 작음 (+39.9% = 11-20 종가 30.88 → 11-23 종가 43.21) → 봉을 키우지 않고 종가 → 종가 빨간 빛 화살표로 (실제 그대로).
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
VERSION = "v1.4"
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
    def __init__(self, bars, x0, x1, y0, y1, xpad_right=0.0, lo_pad=0.9):
        self.b, self.x0, self.x1, self.y0, self.y1 = bars, x0, x1, y0, y1
        lo = min(r[3] for r in bars); hi = max(r[2] for r in bars)
        self.lo, self.hi = math.log(lo * lo_pad), math.log(hi * 1.06)   # v1.4 lo_pad — 아래 빈자리 (하락 갈래)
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


def under_path(P, a, b, gap=16, win=4):
    """v1.4 — 봉 아래를 따라가는 얇은 화살표 길: 주마다 앞뒤 win 주 저가 중 가장 낮은 곳(화면 y 가 가장 큰 곳) + gap.
    봉보다 먼저 그리고 늘 저가 아래에 있어 봉을 가리지 않음 (사용자 지시 '노란색 화살표는 차트 가리지 않도록 얇게')."""
    ys = []
    for i in range(a, b + 1):
        js = range(max(a, i - win), min(len(P.b) - 1, i + win) + 1)
        ys.append(max(P.Y(P.b[j][3]) for j in js) + gap)
    sm = [sum(ys[max(0, k - 3):k + 4]) / len(ys[max(0, k - 3):k + 4]) for k in range(len(ys))]
    out = []
    for k, i in enumerate(range(a, b + 1)):
        floor = max(P.Y(P.b[j][3]) for j in range(max(a, i - 1), min(len(P.b) - 1, i + 1) + 1)) + 10
        out.append((P.X(i), max(sm[k], floor)))
    return out


def smooth_d(pts):
    """점 → 부드러운 SVG 길 (Catmull-Rom → 베지어)."""
    d = [f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"]
    for k in range(len(pts) - 1):
        p0 = pts[max(0, k - 1)]; p1 = pts[k]; p2 = pts[k + 1]; p3 = pts[min(len(pts) - 1, k + 2)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f"C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}")
    return " ".join(d)


def main():
    rows = load()
    # v1.4 왼쪽 = 2024-07 까지 (진짜 반등이 얼마나 높이 갔는지) · 오른쪽 = 아래 빈자리 늘림 (하락 갈래)
    L = Panel(weekly(rows, "2021-11-15", "2024-07-31"), 34, 612, 128, 432)
    R = Panel(daily(rows, "2026-05-18", "2026-11-27"), 668, 1250, 128, 432, xpad_right=0.30, lo_pad=0.5)
    log("PANELS", left_weeks=len(L.b), left_range=f"{L.b[0][0]}~{L.b[-1][0]}", right_days=len(R.b), right_range=f"{R.b[0][0]}~{R.b[-1][0]}",
        left_cw=round(L.cw, 1), right_cw=round(R.cw, 1))

    # 왼쪽 표시점: 꼭대기(2021-12-27 주) · 바닥(2022-10-14 주, 종가 6.93) · 진짜 반등 뒤 꼭대기(2024-07-10 주, 종가 68.59)
    lp, lb, lt = L.idx("2021-12-27"), L.idx("2022-10-14"), L.idx("2024-07-12")
    # 오른쪽: 꼭대기 06-22 · 저점 11-20 (종가 30.88) · 11-23 (종가 43.21, +39.9%) · 마지막 11-27 (종가 36.57)
    rp, rb, rj, rl = R.idx("2026-06-22"), R.idx("2026-11-20"), R.idx("2026-11-23"), len(R.b) - 1
    lb_c = L.b[lb][4]; rb_c = R.b[rb][4]                                     # v1.4 기준 = 종가 (대본과 같음)
    pts = {"L_peak": (L.X(lp), L.Y(L.b[lp][2])), "L_bottom": (L.X(lb), L.Y(lb_c)), "L_top": (L.X(lt), L.Y(L.b[lt][2])),
           "R_peak": (R.X(rp), R.Y(R.b[rp][2])), "R_bottom": (R.X(rb), R.Y(rb_c)), "R_jump": (R.X(rj), R.Y(R.b[rj][4])),
           "R_last": (R.X(rl), R.Y(R.b[rl][4]))}
    log("POINTS", **{k: f"{x:.0f},{y:.0f}" for k, (x, y) in pts.items()})
    log("VALUES", L_bottom_close=lb_c, L_top_week=L.b[lt][0], L_top_close=L.b[lt][4], L_rise_x=round(L.b[lt][4] / lb_c, 2),
        R_low_close=rb_c, R_jump_close=R.b[rj][4], R_jump_pct=round((R.b[rj][4] / rb_c - 1) * 100, 1),
        R_last_close=R.b[rl][4], R_last_vs_low_pct=round((R.b[rl][4] / rb_c - 1) * 100, 1),
        R_min_low_after=min(r[3] for r in R.b[rb:]), note="11-24·11-25 장중 저가는 점선 아래 — 종가는 위 (실제 그대로)")

    # 왼쪽 노란 화살표 — 봉 아래 띠 (바닥 주 → 꼭대기 3주 전) · 얇게
    up_pts = under_path(L, lb + 2, lt - 3, gap=14, win=3)   # v1.4 바닥 동그라미 오른쪽에서 시작
    up_d = smooth_d(up_pts)
    # 오른쪽 두 갈래 (지금 → 위 빨강 · 아래 파랑) — 값이 아니라 '어느 쪽?' 표시
    lx0, ly0 = pts["L_bottom"]
    rx0, ry0 = pts["R_last"]; low_y = pts["R_bottom"][1]
    fx = 1238
    up_end, dn_end = (fx, ry0 - 118), (fx, 426)
    up_fork = f"M{rx0+5:.1f},{ry0-3:.1f} C{rx0+60:.1f},{ry0-8:.1f} {fx-70:.1f},{up_end[1]+30:.1f} {up_end[0]:.1f},{up_end[1]:.1f}"
    dn_fork = f"M{rx0+5:.1f},{ry0+3:.1f} C{rx0+60:.1f},{ry0+8:.1f} {fx-70:.1f},{dn_end[1]-40:.1f} {dn_end[0]:.1f},{dn_end[1]:.1f}"
    log("FORK", start=f"{rx0:.0f},{ry0:.0f}", up_end=f"{up_end[0]},{up_end[1]:.0f}", down_end=f"{dn_end[0]},{dn_end[1]}", low_line_y=round(low_y),
        down_crosses_low=dn_end[1] > low_y)
    qx, qy = 1196, round((up_end[1] + dn_end[1]) / 2 + 6)                   # 물음표 = 두 갈래 사이

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
 <radialGradient id="redglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff2e3f" stop-opacity="0.55"/><stop offset="1" stop-color="#ff2e3f" stop-opacity="0"/></radialGradient>
 <radialGradient id="yelglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd400" stop-opacity="0.40"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>
 <filter id="glow1" filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow2" filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <marker id="arrY" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="6" refY="8" orient="auto"><path d="M0,0 L16,8 L0,16 z" fill="{YEL}"/></marker>
 <marker id="arrR" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="8" refY="13" orient="auto"><path d="M0,0 L26,13 L0,26 z" fill="{UP}"/></marker>
 <marker id="arrU" markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" refX="6" refY="11" orient="auto"><path d="M0,0 L22,11 L0,22 z" fill="{UP}"/></marker>
 <marker id="arrD" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="6" refY="13" orient="auto"><path d="M0,0 L26,13 L0,26 z" fill="{DOWN}"/></marker>
 <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.96"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect x="640" width="640" height="{H}" fill="#1a0006" opacity="0.35"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(130, 440, 50))}
{''.join(f'<line x1="{x}" y1="120" x2="{x}" y2="440" stroke="#141a24" stroke-width="1"/>' for x in range(40, 1280, 80))}
<!-- 기준 = 노란 점선 (각 폭락의 종가 저점) -->
<line x1="34" y1="{ly0:.1f}" x2="612" y2="{ly0:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.8"/>
<line x1="668" y1="{low_y:.1f}" x2="1252" y2="{low_y:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.85"/>
<!-- 왼쪽 진짜 반등 화살표 — 얇게 · 봉 아래 · 봉보다 먼저 (v1.4) -->
<path d="{up_d}" fill="none" stroke="{YEL}" stroke-width="3" stroke-linecap="round" filter="url(#glow1)" marker-end="url(#arrY)"/>
<!-- 오른쪽 11-23 빛 -->
<ellipse cx="{pts['R_jump'][0]:.0f}" cy="{pts['R_jump'][1]+14:.0f}" rx="60" ry="70" fill="url(#redglow)"/>
<g>{L.candles()}</g>
<g>{R.candles()}</g>
<circle cx="{lx0:.1f}" cy="{ly0:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<circle cx="{pts['R_bottom'][0]:.1f}" cy="{low_y:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<!-- 오른쪽: 11-20 종가 → 11-23 종가 (+39.9%) 빨간 빛 화살표 -->
<line x1="{R.X(rb):.1f}" y1="{low_y:.1f}" x2="{R.X(rj):.1f}" y2="{pts['R_jump'][1]+4:.1f}" stroke="{UP}" stroke-width="8" stroke-linecap="round" filter="url(#glow2)" marker-end="url(#arrR)"/>
<!-- 오른쪽: 지금 → 두 갈래 (위 = 진짜 반등? 빨강 · 아래 = 저점을 뚫고 더 폭락? 파랑) (v1.4) -->
<path d="{up_fork}" fill="none" stroke="{UP}" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.9" filter="url(#glow1)" marker-end="url(#arrU)"/>
<path d="{dn_fork}" fill="none" stroke="{DOWN}" stroke-width="6" stroke-dasharray="12 8" stroke-linecap="round" filter="url(#glow)" marker-end="url(#arrD)"/>
<circle cx="{rx0:.1f}" cy="{ry0:.1f}" r="7" fill="{YEL}" filter="url(#glow2)"/>
<circle cx="{qx}" cy="{qy}" r="62" fill="url(#yelglow)"/>
<!-- 아래 36% = 글 2줄 자리 -->
<rect x="0" y="436" width="{W}" height="30" fill="url(#fade)"/>
<rect x="0" y="465" width="{W}" height="{H-465}" fill="#000" opacity="0.96"/>
<!-- 가운데 나눔 줄 -->
<line x1="640" y1="0" x2="640" y2="452" stroke="#ffffff" stroke-width="3" opacity="0.85" filter="url(#glow2)"/>
</svg>'''
    out_svg = EP / "images" / "TH7-CODE.svg"
    out_svg.parent.mkdir(exist_ok=True)
    out_svg.write_text(svg, encoding="utf-8")
    log("WRITE", svg=str(out_svg.relative_to(EP)), kb=round(len(svg) / 1024, 1))

    # 글자 (thumb.mjs) — 아래 2줄 = 사용자 문구 그대로 (2026-11-30) · 숫자 = 계산 v1.18 (−89.7% ≈ 90% · +39.9% ≈ 40%)
    spec = {
        "_설명": f"thumb_chart.py {VERSION} 2026-11-30 — 위 = 2022 · 2026 · '?' · 아래 2줄 = 사용자 문구 \"SOXL -90% 폭락 후 40% 반등해도 더 폭락? / 진짜 반등과 다른 3가지\" (줄 2 는 오른쪽 아래 18% 비움 — 영상 길이 표시) · 차트 = 실제 SOXL 시가·고가·저가·종가 (왼쪽 주봉 2021-11~2024-07 · 오른쪽 일봉 2026-05~11-27 + 두 갈래 점선 = 값이 아닌 '어느 쪽?' 표시) · 썸네일 그림 규칙(ChatGPT)의 예외 — 사용자 직접 지시 '너가 그림 그려서' · 숫자 = 계산 v1.18",
        "out": "thumbnail_4.jpg", "size": [W, H],
        "images": [{"src": "../images/TH7-CODE.svg", "box": [0, 0, W, H]}],
        "blocks": [
            {"kind": "lines", "box": [40, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2022", "W"]]]},
            {"kind": "lines", "box": [676, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2026", "Y"]]]},
            {"kind": "lines", "box": [qx - 40, qy - 62, 80, 124], "align": "center", "valign": "center", "stroke": 5, "lines": [[["?", "Y"]]], "_": "지금 자리 — 두 갈래 사이 (사용자 지시 '현재 시점에서 물음표')"},
            {"kind": "lines", "box": [28, 470, 1224, 118], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["SOXL ", "W"], ["-90% 폭락", "#3E8BFF"], [" 후 ", "W"], ["40% 반등", "R"], ["해도 ", "W"], ["더 폭락?", "Y"]]], "_": "줄 1 — 가로 전체"},
            {"kind": "lines", "box": [28, 592, 1010, 120], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["진짜 반등과 다른 ", "W"], ["3가지", "Y"]]], "_": "줄 2 — 오른쪽 아래 18% (x 1050~, y 590~) 비움"},
        ]}
    out_js = EP / "thumbnails" / "thumbnail_4.json"
    out_js.write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding="utf-8")
    log("WRITE", spec=str(out_js.relative_to(EP)))


if __name__ == "__main__":
    main()
