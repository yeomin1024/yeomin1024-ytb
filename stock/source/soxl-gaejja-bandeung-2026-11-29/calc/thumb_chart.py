#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.7 — 2026-11-30 — 사용자 지시 "2022 하락 차트가 더 보여야 그 밑에 텍스트를 넣지 좀 보이도록 하고 90% 아니였어? 왜 68%야 수정하고 우상향도 -90%로 랑 같은 선상에서 아래에 있어야지 그리고 그런건 색 배경 박스에 하안 글씨로 넣고 2026는 예상 차트는 점선으로 하라고 구분되게 그리고 수치는 반올림 하자 반등 40%는 최저점에서 표시해서 달아놓자":
#          왼쪽 시작 = 2021-12-27 꼭대기 (종가 72.99) → 바닥 10-14 6.93 = −90.5% (계산 dd_pct) — 하락 구간이 칸의 약 3분의 1 · 끝 2024-07 은 꼭대기보다 낮음 (실제 값) ·
#          표시 = 색 상자 + 흰 글 (파랑 = 내림 · 빨강 = 오름) · 2022 '-91%'·'우상향'·2026 '-90%' 같은 줄 · '+40%' = 11-20 최저점에 줄로 매달기 · 반올림 (0.5 는 올림 — −90.5 → −91) ·
#          예상 = 가는 점선(7-7) · 빛 없음 · 이틀마다 한 점 · 지금 자리 흐린 세로 점선 (실제와 구분).
# 이전 v1.6 — 2026-11-30 — 사용자 지시 "2026 노란 화살표는 지우고 노란 동그라미도 지워 그리고 2022 파란색 곡선에 -~%, 빨간 곡선에는 우상향 2026 파란곡선에 -~% 반등한 빨간 곡선에 +~% 표시하고
#          2026 반등한게 좀 더 보이도록 하고 예상을 점선 화살표로 하지말고 실제 차트처럼 점선 차트로 그려봐 빨강, 파랑으로":
#          오른쪽 노란 저항선 · 노란 동그라미(양쪽 저점 · 지금 점) · '?' 뒤 노란 빛 지움 · 글 표시 -68.6% (2022 파랑) · 우상향 (2022 빨강) · -89.7% (2026 파랑) · +39.9% (2026 빨강) — 숫자 = 계산 출력 ·
#          2026 반등 = 빨간 선 굵게(10px)·빛 · 오른쪽 기간 2026-06-01 부터 (하루 폭 넓힘) · 예상 = 점선 '가짜 차트' 두 줄 (빨강 위 · 파랑 아래 — 저점 점선을 뚫음) —
#          값이 아닌 그림 (브라운 다리, 씨앗 SEED 고정 — 다시 그려도 같음) · 왼쪽 시작 = 2022-08-04 (가짜 반등 꼭대기 종가 22.07 — 그 뒤 주봉 종가) → 파랑 = −68.6% (계산 top_to_later_low_pct · 대본 1장 '68.6% 빠졌죠').
# 이전 v1.5 — 2026-11-30 — 캔들 → 종가 선 · 윗줄 'SOXL 폭락은 끝나지 않았다?' · 왼쪽 2022-06 ~ 2024-07 (2021 꼭대기부터면 끝이 꼭대기와 거의 같은 높이) · 노란 직선 추세선 (받침 · 저항).
# 이전 v1.4 — 2026-11-30 — 아래 2줄 글 · 얇은 노란 곡선 화살표 · 두 갈래 + ? · 저점 점선 = 종가 · 빛 범위 화면 전체.
# 이전 v1.3 — 2026-11-30 — 글 = 2022 · 2026 만 · 아래 36% 비움.  이전 v1.2 — 11-23 종가 → 종가 빨간 화살표.  이전 v1.1 — 첫 그림 점검.
# 이전 v1.0 — 2026-11-30 — 최초. 사용자 지시 2026-11-30 "썸네일 이미지를 반 나눠서 왼쪽에는 2022, 오른쪽에는 2026으로 현재를 나타내고
#          진짜 반등 차트, 현재 최고점에서 현재 반등한 차트에서 현재 시점에서 물음표 나오도록 너가 그림 그려서 보여줘봐".
#          ※ 썸네일 규칙(그림 = ChatGPT)의 예외 — 사용자가 'Claude 가 그려서' 라고 직접 지시 · 차트라 실제 종가로 그리는 게 정확함.
#   실제 SOXL 종가 (calc/data/SOXL_ohlc.csv — Yahoo) 로 선 차트 SVG 를 그린다 (글자 없음 — 글자는 thumb.mjs).
#   왼쪽 = 2022 (2022-08-04 가짜 반등 꼭대기 → 바닥 10-14 → 진짜 반등 2024-07, 주봉 종가) · 오른쪽 = 2026 (일봉 종가 2026-06-01 ~ 11-27: 꼭대기 06-22 → 저점 11-20 → 11-23 +39.9% → 예상 두 줄 + '?').
#   한국 앱 색: 오름 빨강 · 내림 파랑 · 기준(저점) = 노란 점선 · 추세 = 노란 직선 화살표 (왼쪽만).
#   출력: ../images/TH7-CODE.svg · ../thumbnails/thumbnail_4.json (글자 자리 = 차트 좌표에서 계산)
#   연구·교육용 — 투자 권유가 아님. 예상 점선은 값·전망이 아닌 '어느 쪽?' 그림.
import csv, json, math, random, logging, datetime as dt
from pathlib import Path

HERE = Path(__file__).resolve().parent
EP = HERE.parent
W, H = 1280, 720
VERSION = "v1.7"
SEED = 20261130                                                            # 예상 점선 모양 씨앗 (고정 — 다시 그려도 같은 그림)
logging.basicConfig(level=logging.INFO, format="%(message)s")
log = lambda st, **kv: logging.info(f"[{st}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()))

UP, DOWN, YEL = "#FF2E3F", "#2F7DFF", "#FFD400"
DOWN_TXT = "#3E8BFF"                                                       # 글자용 파랑 (검정 바탕에서 조금 밝게)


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
    def __init__(self, pts, x0, x1, y0, y1, xpad_right=0.0, lo_pad=0.9, hi_pad=1.06):
        self.p, self.x0, self.x1, self.y0, self.y1 = pts, x0, x1, y0, y1
        lo = min(c for _, c in pts); hi = max(c for _, c in pts)
        self.lo, self.hi = math.log(lo * lo_pad), math.log(hi * hi_pad)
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


def trend_under(P, i0):
    """오름 받침선 — i0 에서 그 뒤 모든 종가 아래를 지나는 가장 가파른 직선 (기울기 = 화면 px 당 오르는 px) · 닿는 날."""
    x0, y0 = P.xy(i0)
    u, i = min(((y0 - P.xy(i)[1]) / (P.xy(i)[0] - x0), i) for i in range(i0 + 1, len(P.p)))
    return u, P.p[i][0]


def bridge(x0, y0, x1, y1, n, sd, rng):
    """예상 점선 모양 — 시작·끝을 잇는 브라운 다리 (실제 차트처럼 들쭉날쭉 · 값이 아닌 그림)."""
    w = [0.0]
    for _ in range(n):
        w.append(w[-1] + rng.gauss(0, sd))
    return [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n + w[k] - w[n] * k / n) for k in range(n + 1)]


def main():
    rows = load()
    # v1.7 왼쪽 = 2021-12-27 꼭대기 (종가 72.99) + 그 뒤 주봉 종가 ~ 2024-07 (사용자 '90% 아니였어?' — 꼭대기 → 바닥 −90.5%) · 오른쪽 = 2026-06-01 ~ 11-27 일봉 종가
    cpk = dict(rows)["2021-12-27"]
    L = Panel([("2021-12-27", cpk)] + weekly(rows, "2022-01-03", "2024-07-31"), 40, 606, 128, 432)
    R = Panel(daily(rows, "2026-06-01", "2026-11-27"), 668, 1250, 124, 436, xpad_right=0.30, lo_pad=0.56, hi_pad=1.03)
    log("PANELS", left=f"{L.p[0][0]}~{L.p[-1][0]} ({len(L.p)}점)", right=f"{R.p[0][0]}~{R.p[-1][0]} ({len(R.p)}일)",
        left_cw=round(L.cw, 2), right_cw=round(R.cw, 2))

    lb, lt = L.idx("2022-10-14"), L.idx("2024-07-12")                     # 바닥 주 (10-14 종가 6.93) · 진짜 반등 끝 (2024-07 둘째 주)
    rp, rb, rj, rl = R.idx("2026-06-22"), R.idx("2026-11-20"), R.idx("2026-11-23"), len(R.p) - 1
    pts = {"L_peak": L.xy(0), "L_bottom": L.xy(lb), "L_top": L.xy(lt),
           "R_peak": R.xy(rp), "R_bottom": R.xy(rb), "R_jump": R.xy(rj), "R_last": R.xy(rl)}
    log("POINTS", **{k: f"{x:.0f},{y:.0f}" for k, (x, y) in pts.items()})
    pct = lambda a, b: round((b / a - 1) * 100, 1)
    lab = {"L_down": pct(L.p[0][1], L.p[lb][1]), "R_down": pct(R.p[rp][1], R.p[rb][1]), "R_up": pct(R.p[rb][1], R.p[rj][1])}
    assert (lab["L_down"], lab["R_down"], lab["R_up"]) == (-90.5, -89.7, 39.9), f"글 숫자가 계산과 다름 {lab}"
    rnd = lambda v: int(math.floor(abs(v) + 0.5)) * (1 if v > 0 else -1)   # v1.7 반올림 (사용자 지시 '수치는 반올림') — 0.5 는 올림
    txt = {k: f"{'+' if v > 0 else ''}{rnd(v)}%" for k, v in lab.items()}
    log("LABELS", L_down=f"{lab['L_down']}% → {txt['L_down']} ({L.p[0][0]} {L.p[0][1]} → {L.p[lb][0]} {L.p[lb][1]})",
        R_down=f"{lab['R_down']}% → {txt['R_down']} ({R.p[rp][0]} {R.p[rp][1]} → {R.p[rb][0]} {R.p[rb][1]})",
        R_up=f"+{lab['R_up']}% → {txt['R_up']} ({R.p[rb][0]} → {R.p[rj][0]} {R.p[rj][1]})",
        L_end_vs_peak_pct=pct(L.p[0][1], L.p[lt][1]), check="계산 v1.18 dd_pct −90.5 · −89.7 · +39.9")

    # 왼쪽 노란 직선 추세선 (받침선 — 선에서 GAP px 띄움)
    GAP = 12
    su, su_touch = trend_under(L, lb)
    lx0, ly0 = pts["L_bottom"]; lx1 = L.X(lt) - 4
    l_tr = (lx0 + 10, ly0 + GAP - su * 10, lx1, ly0 + GAP - su * (lx1 - lx0))
    log("TREND", left_slope=round(su, 3), left_touch=su_touch, left_line=",".join(f"{v:.0f}" for v in l_tr))

    # 예상 점선 두 줄 — 지금(11-27 종가)에서 이틀 폭마다 한 점 · 위 = 빨강 · 아래 = 파랑 (저점 점선을 뚫음) · 실제 선과 구분 (가는 점선 · 빛 없음 · 지금 세로 줄)
    rx0, ry0 = pts["R_last"]; low_y = pts["R_bottom"][1]
    fx = 1242; n = int((fx - rx0) / (R.cw * 2))
    up_end, dn_end = ry0 - 125, 428
    for s in range(SEED, SEED + 200):                                     # 두 줄이 3번째 점 뒤로 겹치지 않는 첫 씨앗
        rng = random.Random(s)
        up = bridge(rx0, ry0, fx, up_end, n, 3.0, rng)
        dn = bridge(rx0, ry0, fx, dn_end, n, 3.0, rng)
        if all(up[k][1] < dn[k][1] - 8 for k in range(3, n + 1)) and max(y for _, y in dn) < 434 and min(y for _, y in up) > R.y0:
            break
    log("FORECAST", seed=s, points=n, step_days=2, up_end=f"{fx},{up[-1][1]:.0f}", down_end=f"{fx},{dn[-1][1]:.0f}", low_line_y=round(low_y),
        down_below_low=dn[-1][1] > low_y, note="값이 아닌 그림 (브라운 다리)")
    poly = lambda P_: "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in P_)
    k_mid = int(n * 0.72)
    qx, qy = round(up[k_mid][0]), round((up[k_mid][1] + dn[k_mid][1]) / 2)   # 물음표 = 두 줄 사이

    def line(P, a, b, col, w=5, flt="glow1"):
        return f'<path d="{P.path(a, b)}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" filter="url(#{flt})"/>'

    # 표시 상자 자리 — 2022 두 개 + 2026 '-90%' 는 같은 줄 (사용자 '우상향도 -90%랑 같은 선상에서 아래에') · '+40%' 는 최저점에 매달기
    TAG_Y, TAG_H = 362, 52
    jx_low, jy_low = pts["R_bottom"]
    tag_up = (round(jx_low) - 128, round(jy_low) + 18, 112, 46)            # 최저점 왼쪽 아래 (예상 파랑 점선을 피함)
    FU = f'filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
 <linearGradient id="areaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{DOWN}" stop-opacity="0.22"/><stop offset="1" stop-color="{DOWN}" stop-opacity="0"/></linearGradient>
 <linearGradient id="areaR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{UP}" stop-opacity="0.24"/><stop offset="1" stop-color="{UP}" stop-opacity="0"/></linearGradient>
 <radialGradient id="redglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff2e3f" stop-opacity="0.60"/><stop offset="1" stop-color="#ff2e3f" stop-opacity="0"/></radialGradient>
 <filter id="glow1" {FU}><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow" {FU}><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow2" {FU}><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <marker id="arrY" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="6" refY="9" orient="auto"><path d="M0,0 L18,9 L0,18 z" fill="{YEL}"/></marker>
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
<!-- 왼쪽 노란 직선 추세선 (선보다 먼저 · 선에서 띄움) -->
<line x1="{l_tr[0]:.1f}" y1="{l_tr[1]:.1f}" x2="{l_tr[2]:.1f}" y2="{l_tr[3]:.1f}" stroke="{YEL}" stroke-width="3.5" stroke-linecap="round" filter="url(#glow1)" marker-end="url(#arrY)"/>
<!-- 11-23 반등 빛 -->
<ellipse cx="{pts['R_jump'][0]:.0f}" cy="{(pts['R_jump'][1]+low_y)/2:.0f}" rx="56" ry="76" fill="url(#redglow)"/>
<!-- 지금 = 실제 | 예상 나눔 (흐린 세로 점선) -->
<line x1="{rx0+3:.1f}" y1="128" x2="{rx0+3:.1f}" y2="436" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 6" opacity="0.35"/>
<!-- 종가 선 -->
{line(L, 0, lb, DOWN)}{line(L, lb, len(L.p)-1, UP)}
{line(R, 0, rb, DOWN)}{line(R, rb, rl, UP, w=10, flt="glow")}
<!-- 예상 점선 차트 (값이 아닌 그림) — 위 빨강 · 아래 파랑 · 실제 선과 구분 (가는 점선 · 빛 없음) -->
<path d="{poly(up)}" fill="none" stroke="{UP}" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
<path d="{poly(dn)}" fill="none" stroke="{DOWN}" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
<!-- +40% 를 최저점에 매달기 (빨간 점 + 줄) -->
<line x1="{jx_low:.1f}" y1="{jy_low:.1f}" x2="{tag_up[0]+tag_up[2]-14}" y2="{tag_up[1]+4}" stroke="#ffffff" stroke-width="2.5"/>
<circle cx="{jx_low:.1f}" cy="{jy_low:.1f}" r="6.5" fill="{UP}" stroke="#ffffff" stroke-width="2.5"/>
<!-- 아래 36% = 글 2줄 자리 -->
<rect x="0" y="438" width="{W}" height="28" fill="url(#fade)"/>
<rect x="0" y="465" width="{W}" height="{H-465}" fill="#000" opacity="0.96"/>
<!-- 가운데 나눔 줄 -->
<line x1="640" y1="0" x2="640" y2="452" stroke="#ffffff" stroke-width="3" opacity="0.85" filter="url(#glow2)"/>
</svg>'''
    out_svg = EP / "images" / "TH7-CODE.svg"
    out_svg.parent.mkdir(exist_ok=True)
    out_svg.write_text(svg, encoding="utf-8")
    log("WRITE", svg=str(out_svg.relative_to(EP)), kb=round(len(svg) / 1024, 1))

    # 글자 (thumb.mjs) — 차트 표시 = 색 상자 + 흰 글 (사용자 지시) · 숫자 = 계산 출력 반올림 · 아래 2줄 = 사용자 문구 그대로
    tag = lambda x, y, w, h, bg, text, why: {"kind": "tag", "x": x, "y": y, "w": w, "h": h, "bg": bg, "color": "W", "text": text, "radius": 10, "fill": [0.86, 0.7], "_": why}
    spec = {
        "_설명": f"thumb_chart.py {VERSION} 2026-11-30 — 위 = 2022 · 2026 · 차트 표시 색 상자 ({txt['L_down']} = 2021-12-27→2022-10-14 {lab['L_down']}% · 우상향 · {txt['R_down']} = 2026-06-22→11-20 {lab['R_down']}% · {txt['R_up']} = 11-20→11-23 +{lab['R_up']}% — 계산 v1.18 반올림) · '?' · 아래 2줄 = 사용자 문구 \"SOXL 폭락은 끝나지 않았다? / 진짜 반등과 다른 3가지\" (줄 2 는 오른쪽 아래 18% 비움 — 영상 길이 표시) · 차트 = 실제 SOXL 종가 선 · 예상 점선 = 값이 아닌 그림 (씨앗 {s}) · 썸네일 그림 규칙(ChatGPT)의 예외 — 사용자 직접 지시 '너가 그림 그려서'",
        "out": "thumbnail_4.jpg", "size": [W, H],
        "images": [{"src": "../images/TH7-CODE.svg", "box": [0, 0, W, H]}],
        "blocks": [
            {"kind": "lines", "box": [40, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2022", "W"]]]},
            {"kind": "lines", "box": [676, 10, 300, 104], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2026", "Y"]]]},
            tag(48, TAG_Y, 124, TAG_H, DOWN, txt["L_down"], "2022 파랑 아래 (꼭대기 → 바닥)"),
            tag(450, TAG_Y, 140, TAG_H, "R", "우상향", "2022 빨강 아래 — '-91%' 와 같은 줄"),
            tag(684, TAG_Y, 124, TAG_H, DOWN, txt["R_down"], "2026 파랑 아래 — 같은 줄"),
            tag(*tag_up, "R", txt["R_up"], "2026 반등 — 최저점(11-20)에 매달기"),
            {"kind": "lines", "box": [qx - 38, qy - 56, 76, 112], "align": "center", "valign": "center", "stroke": 5, "lines": [[["?", "Y"]]], "_": "예상 두 줄 사이 (사용자 지시 '현재 시점에서 물음표')"},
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
