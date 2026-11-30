#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.5 — 2026-11-30 — 사용자 지시 "문구 윗줄을 SOXL 폭락은 끝나지 않았다? 로 변경하고 2022는 상승이 더 높도록 보여야해 지금은 거의 똑같잖아 그리고 캔들로 하지말고 선으로 분명하게 보이도록 해 노란 화살표는 곡선으로 하지말고 직선으로 추세를 보여준다는 식으로 수정해봐":
#          캔들 → 종가 선 (굵게 · 떨어지는 구간 파랑 · 바닥 뒤 빨강 · 아래 옅은 면) · 윗줄 글 = 'SOXL 폭락은 끝나지 않았다?' ·
#          왼쪽 2022 = 2022-06 (8-4 가짜 반등 직전 · 종가 23.93) ~ 2024-07 주봉 종가 — 2021 꼭대기(종가 72.99)부터 그리면 진짜 반등 끝(2024-07-10 종가 68.59)이
#            꼭대기와 거의 같은 높이라 '더 높이'가 안 보임 (실제로 2021 꼭대기 종가를 처음 넘은 날 = 2026-04-10, 2025 폭락 뒤) → 시작을 대본 1장 장면(2022-08-04 가짜 반등) 앞으로 옮김 ·
#          노란 화살표 = 직선 추세선 (왼쪽: 바닥에서 그 뒤 모든 종가 아래를 지나는 오름 받침선 · 오른쪽: 꼭대기에서 그 뒤 모든 종가 위를 지나는 내림 저항선 — 선을 가리지 않게 조금 띄움).
# 이전 v1.4 — 2026-11-30 — 아래 2줄 글 · 왼쪽 2021-11 ~ 2024-07 · 얇은 노란 곡선 화살표(봉 아래) · 오른쪽 두 갈래 + ? · 저점 점선 = 종가 · 빛 범위 화면 전체.
# 이전 v1.3 — 2026-11-30 — 글 = 2022 · 2026 만 · 아래 36% 비움.
# 이전 v1.2 — 2026-11-30 — 11-23 = 종가 → 종가 빨간 화살표 (그날은 시가부터 뛰어 일봉 몸통이 작음).
# 이전 v1.1 — 2026-11-30 — 첫 그림 점검 (큰 봉 · 꼬리표 자리).
# 이전 v1.0 — 2026-11-30 — 최초. 사용자 지시 2026-11-30 "썸네일 이미지를 반 나눠서 왼쪽에는 2022, 오른쪽에는 2026으로 현재를 나타내고
#          진짜 반등 차트, 현재 최고점에서 현재 반등한 차트에서 현재 시점에서 물음표 나오도록 너가 그림 그려서 보여줘봐".
#          ※ 썸네일 규칙(그림 = ChatGPT)의 예외 — 사용자가 'Claude 가 그려서' 라고 직접 지시 · 차트라 실제 종가로 그리는 게 정확함.
#   실제 SOXL 종가 (calc/data/SOXL_ohlc.csv — Yahoo) 로 선 차트 SVG 를 그린다 (글자 없음 — 글자는 thumb.mjs).
#   왼쪽 = 2022 (주봉 종가 2022-06 ~ 2024-07: 가짜 반등 → 바닥 10-14 → 진짜 반등) · 오른쪽 = 2026 (일봉 종가 2026-05 ~ 11-27: 꼭대기 06-22 → 저점 11-20 → 11-23 +39.9% → '?').
#   한국 앱 색: 오름 빨강 · 내림 파랑 · 기준(저점) = 노란 점선 · 추세 = 노란 직선 화살표.
#   출력: ../images/TH7-CODE.svg · ../thumbnails/thumbnail_4.json (글자 자리 = 차트 좌표에서 계산)
#   연구·교육용 — 투자 권유가 아님.
import csv, json, math, logging, datetime as dt
from pathlib import Path

HERE = Path(__file__).resolve().parent
EP = HERE.parent
W, H = 1280, 720
VERSION = "v1.5"
logging.basicConfig(level=logging.INFO, format="%(message)s")
log = lambda st, **kv: logging.info(f"[{st}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()))

UP, DOWN, YEL = "#FF2E3F", "#2F7DFF", "#FFD400"


def load():
    rows = list(csv.DictReader((HERE / "data" / "SOXL_ohlc.csv").open(encoding="utf-8")))
    out = [(r["date"], float(r["close"])) for r in rows]
    log("LOAD", rows=len(out), first=out[0][0], last=out[-1][0], src="calc/data/SOXL_ohlc.csv", use="close")
    return out


def weekly(rows, a, b):
    """주봉 종가 = 그 주 마지막 거래일 종가 (날짜도 그날)."""
    wk = {}
    for d, c in rows:
        if a <= d <= b:
            wk[dt.date.fromisoformat(d).isocalendar()[:2]] = (d, c)
    return [v for _, v in sorted(wk.items())]


def daily(rows, a, b):
    return [r for r in rows if a <= r[0] <= b]


class Panel:
    """종가 선 칸 — 세로 = 로그 눈금 (같은 % = 같은 높이)."""
    def __init__(self, pts, x0, x1, y0, y1, xpad_right=0.0, lo_pad=0.9):
        self.p, self.x0, self.x1, self.y0, self.y1 = pts, x0, x1, y0, y1
        lo = min(c for _, c in pts); hi = max(c for _, c in pts)
        self.lo, self.hi = math.log(lo * lo_pad), math.log(hi * 1.06)
        self.cw = (x1 - x0) / ((len(pts) - 1) / (1 - xpad_right))

    def X(self, i):
        return self.x0 + i * self.cw

    def Y(self, v):
        return self.y1 - (math.log(v) - self.lo) / (self.hi - self.lo) * (self.y1 - self.y0)

    def xy(self, i):
        return self.X(i), self.Y(self.p[i][1])

    def idx(self, date):
        return max(i for i, (d, _) in enumerate(self.p) if d <= date)

    def path(self, a, b):
        return "M" + " L".join(f"{self.X(i):.1f},{self.Y(self.p[i][1]):.1f}" for i in range(a, b + 1))

    def area(self, a, b):
        return self.path(a, b) + f" L{self.X(b):.1f},{self.y1 + 4:.1f} L{self.X(a):.1f},{self.y1 + 4:.1f} Z"


def trend(P, i0, side):
    """직선 추세선 — i0 에서 시작해 그 뒤 모든 종가의 아래(side='under', 받침선) 또는 위(side='over', 저항선)를 지나는 가장 가까운 직선.
    기울기 = 화면 px 당 px (위로 오를수록 +). 닿는 점 날짜도 돌려줌 (사용자 지시 '직선으로 추세를 보여준다')."""
    x0, y0 = P.xy(i0)
    best = None
    for i in range(i0 + 1, len(P.p)):
        x, y = P.xy(i)
        u = (y0 - y) / (x - x0)                                            # 그 점까지 오르는 기울기
        if best is None or (u < best[0] if side == "under" else u > best[0]):
            best = (u, i)
    return best[0], P.p[best[1]][0]


def main():
    rows = load()
    # 왼쪽 = 2022-06 (가짜 반등 직전) ~ 2024-07 주봉 종가 · 오른쪽 = 2026-05 ~ 11-27 일봉 종가 (아래 빈자리 = 하락 갈래)
    L = Panel(weekly(rows, "2022-05-30", "2024-07-31"), 40, 606, 128, 432)
    R = Panel(daily(rows, "2026-05-18", "2026-11-27"), 668, 1250, 128, 432, xpad_right=0.30, lo_pad=0.5)
    log("PANELS", left=f"{L.p[0][0]}~{L.p[-1][0]} ({len(L.p)}주)", right=f"{R.p[0][0]}~{R.p[-1][0]} ({len(R.p)}일)",
        left_cw=round(L.cw, 2), right_cw=round(R.cw, 2))

    lb, lt = L.idx("2022-10-14"), L.idx("2024-07-12")                     # 바닥 주 (10-14 종가 6.93) · 진짜 반등 끝 (2024-07 둘째 주)
    lf = L.idx("2022-08-05")                                               # 8-4 가짜 반등 주 (대본 1장)
    rp, rb, rj, rl = R.idx("2026-06-22"), R.idx("2026-11-20"), R.idx("2026-11-23"), len(R.p) - 1
    pts = {"L_start": L.xy(0), "L_fake": L.xy(lf), "L_bottom": L.xy(lb), "L_top": L.xy(lt),
           "R_peak": R.xy(rp), "R_bottom": R.xy(rb), "R_jump": R.xy(rj), "R_last": R.xy(rl)}
    log("POINTS", **{k: f"{x:.0f},{y:.0f}" for k, (x, y) in pts.items()})
    log("VALUES", L_start=f"{L.p[0][0]} {L.p[0][1]}", L_fake=f"{L.p[lf][0]} {L.p[lf][1]}", L_bottom=f"{L.p[lb][0]} {L.p[lb][1]}",
        L_top=f"{L.p[lt][0]} {L.p[lt][1]}", L_top_vs_start_x=round(L.p[lt][1] / L.p[0][1], 2), L_top_vs_bottom_x=round(L.p[lt][1] / L.p[lb][1], 2),
        R_peak=f"{R.p[rp][0]} {R.p[rp][1]}", R_low=f"{R.p[rb][0]} {R.p[rb][1]}", R_jump_pct=round((R.p[rj][1] / R.p[rb][1] - 1) * 100, 1),
        R_last=f"{R.p[rl][0]} {R.p[rl][1]}", R_last_vs_peak_pct=round((R.p[rl][1] / R.p[rp][1] - 1) * 100, 1))

    # 노란 직선 추세선 — 왼쪽 받침선 (바닥 → 위) · 오른쪽 저항선 (꼭대기 → 아래) · 선에서 GAP px 띄움
    GAP = 12
    su, su_touch = trend(L, lb, "under")
    so, so_touch = trend(R, rp, "over")
    lx0, ly0 = pts["L_bottom"]; lx1 = L.X(lt) - 4
    l_tr = (lx0 + 10, ly0 + GAP - su * 10, lx1, ly0 + GAP - su * (lx1 - lx0))
    rx0p, ry0p = pts["R_peak"]; rx1 = pts["R_last"][0] + 46
    r_tr = (rx0p + 10, ry0p - GAP - so * 10, rx1, ry0p - GAP - so * (rx1 - rx0p))
    log("TREND", left_slope=round(su, 3), left_touch=su_touch, left_line=",".join(f"{v:.0f}" for v in l_tr),
        right_slope=round(so, 3), right_touch=so_touch, right_line=",".join(f"{v:.0f}" for v in r_tr),
        now_below_right_trend_px=round(ry0p - GAP - so * (pts["R_last"][0] - rx0p) - pts["R_last"][1], 0))

    # 오른쪽 두 갈래 (지금 → 위 빨강 · 아래 파랑) — 값이 아니라 '어느 쪽?' 표시
    rx0, ry0 = pts["R_last"]; low_y = pts["R_bottom"][1]
    fx = 1238
    up_end, dn_end = (fx, ry0 - 118), (fx, 426)
    up_fork = f"M{rx0+5:.1f},{ry0-3:.1f} C{rx0+60:.1f},{ry0-8:.1f} {fx-70:.1f},{up_end[1]+30:.1f} {up_end[0]:.1f},{up_end[1]:.1f}"
    dn_fork = f"M{rx0+5:.1f},{ry0+3:.1f} C{rx0+60:.1f},{ry0+8:.1f} {fx-70:.1f},{dn_end[1]-40:.1f} {dn_end[0]:.1f},{dn_end[1]:.1f}"
    log("FORK", start=f"{rx0:.0f},{ry0:.0f}", up_end=f"{up_end[0]},{up_end[1]:.0f}", down_end=f"{dn_end[0]},{dn_end[1]}", low_line_y=round(low_y),
        down_crosses_low=dn_end[1] > low_y)
    qx, qy = 1196, round((up_end[1] + dn_end[1]) / 2 + 6)                   # 물음표 = 두 갈래 사이

    def line(P, a, b, col, w=5):
        return f'<path d="{P.path(a, b)}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" filter="url(#glow1)"/>'

    FU = f'filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
 <linearGradient id="areaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{DOWN}" stop-opacity="0.22"/><stop offset="1" stop-color="{DOWN}" stop-opacity="0"/></linearGradient>
 <linearGradient id="areaR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{UP}" stop-opacity="0.24"/><stop offset="1" stop-color="{UP}" stop-opacity="0"/></linearGradient>
 <radialGradient id="redglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff2e3f" stop-opacity="0.50"/><stop offset="1" stop-color="#ff2e3f" stop-opacity="0"/></radialGradient>
 <radialGradient id="yelglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd400" stop-opacity="0.40"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient>
 <filter id="glow1" {FU}><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow" {FU}><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow2" {FU}><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <marker id="arrY" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="6" refY="9" orient="auto"><path d="M0,0 L18,9 L0,18 z" fill="{YEL}"/></marker>
 <marker id="arrU" markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" refX="6" refY="11" orient="auto"><path d="M0,0 L22,11 L0,22 z" fill="{UP}"/></marker>
 <marker id="arrD" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="6" refY="13" orient="auto"><path d="M0,0 L26,13 L0,26 z" fill="{DOWN}"/></marker>
 <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.96"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect x="640" width="640" height="{H}" fill="#1a0006" opacity="0.35"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(130, 440, 50))}
{''.join(f'<line x1="{x}" y1="120" x2="{x}" y2="440" stroke="#141a24" stroke-width="1"/>' for x in range(40, 1280, 80))}
<!-- 선 아래 옅은 면 (떨어지는 구간 파랑 · 바닥 뒤 빨강) -->
<path d="{L.area(0, lb)}" fill="url(#areaB)"/><path d="{L.area(lb, len(L.p)-1)}" fill="url(#areaR)"/>
<path d="{R.area(0, rb)}" fill="url(#areaB)"/><path d="{R.area(rb, rl)}" fill="url(#areaR)"/>
<!-- 기준 = 노란 점선 (각 폭락의 종가 저점) -->
<line x1="40" y1="{ly0:.1f}" x2="606" y2="{ly0:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.8"/>
<line x1="668" y1="{low_y:.1f}" x2="1252" y2="{low_y:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.85"/>
<!-- 노란 직선 추세선 (선보다 먼저 · 선에서 띄움) -->
<line x1="{l_tr[0]:.1f}" y1="{l_tr[1]:.1f}" x2="{l_tr[2]:.1f}" y2="{l_tr[3]:.1f}" stroke="{YEL}" stroke-width="3.5" stroke-linecap="round" filter="url(#glow1)" marker-end="url(#arrY)"/>
<line x1="{r_tr[0]:.1f}" y1="{r_tr[1]:.1f}" x2="{r_tr[2]:.1f}" y2="{r_tr[3]:.1f}" stroke="{YEL}" stroke-width="3.5" stroke-linecap="round" filter="url(#glow1)" marker-end="url(#arrY)"/>
<!-- 11-23 반등 빛 -->
<ellipse cx="{pts['R_jump'][0]:.0f}" cy="{pts['R_jump'][1]+10:.0f}" rx="46" ry="56" fill="url(#redglow)"/>
<!-- 종가 선 -->
{line(L, 0, lb, DOWN)}{line(L, lb, len(L.p)-1, UP)}
{line(R, 0, rb, DOWN)}{line(R, rb, rl, UP)}
<circle cx="{lx0:.1f}" cy="{ly0:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<circle cx="{pts['R_bottom'][0]:.1f}" cy="{low_y:.1f}" r="9" fill="none" stroke="{YEL}" stroke-width="3" filter="url(#glow)"/>
<!-- 오른쪽: 지금 → 두 갈래 (위 = 진짜 반등? 빨강 · 아래 = 저점을 뚫고 더 폭락? 파랑) -->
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

    # 글자 (thumb.mjs) — 아래 2줄 = 사용자 문구 그대로 (2026-11-30)
    spec = {
        "_설명": f"thumb_chart.py {VERSION} 2026-11-30 — 위 = 2022 · 2026 · '?' · 아래 2줄 = 사용자 문구 \"SOXL 폭락은 끝나지 않았다? / 진짜 반등과 다른 3가지\" (줄 2 는 오른쪽 아래 18% 비움 — 영상 길이 표시) · 차트 = 실제 SOXL 종가 선 (왼쪽 주봉 종가 2022-06~2024-07 · 오른쪽 일봉 종가 2026-05~11-27) · 노란 직선 = 추세선 (받침 · 저항) · 두 갈래 점선 = 값이 아닌 '어느 쪽?' 표시 · 썸네일 그림 규칙(ChatGPT)의 예외 — 사용자 직접 지시 '너가 그림 그려서'",
        "out": "thumbnail_4.jpg", "size": [W, H],
        "images": [{"src": "../images/TH7-CODE.svg", "box": [0, 0, W, H]}],
        "blocks": [
            {"kind": "lines", "box": [40, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2022", "W"]]]},
            {"kind": "lines", "box": [676, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2026", "Y"]]]},
            {"kind": "lines", "box": [qx - 40, qy - 62, 80, 124], "align": "center", "valign": "center", "stroke": 5, "lines": [[["?", "Y"]]], "_": "지금 자리 — 두 갈래 사이 (사용자 지시 '현재 시점에서 물음표')"},
            {"kind": "lines", "box": [28, 470, 1224, 118], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["SOXL 폭락은 ", "W"], ["끝나지 않았다?", "R"]]], "_": "줄 1 — 사용자 문구 (2026-11-30) · 나쁜 상황 = 빨강"},
            {"kind": "lines", "box": [28, 592, 1010, 120], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["진짜 반등과 다른 ", "W"], ["3가지", "Y"]]], "_": "줄 2 — 오른쪽 아래 18% (x 1050~, y 590~) 비움"},
        ]}
    out_js = EP / "thumbnails" / "thumbnail_4.json"
    out_js.write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding="utf-8")
    log("WRITE", spec=str(out_js.relative_to(EP)))


if __name__ == "__main__":
    main()
