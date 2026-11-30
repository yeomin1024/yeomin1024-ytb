#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.11 — 2026-11-30 — 사용자 지시 "반등 글씨도 빼고 > 이렇게만 하지말고 진짜 화살표 모양처럼해": 띠 '+40% 반등' → '+40%' · 사이 '>' → 줄기 + 세모 머리 흰 화살표 (길이 62px).
# 이전 v1.10 — 2026-11-30 — 사용자 지시 "2022 그냥 노란점 없애고 2026은 왜저래 반등했는데 왜 최저점이랑 같아? 그냥 데이터대로 하면 되잖아 다시 수정해 그리고 2026 분기점 위에 물음표 넣고 수치 다시 하얀색 글씨로 하고 폭락 단어 빼 그리고 차트 밑에 글씨 크기 다 키워 잘보이게":
#          2022 노란 점 지움 · 2026 저점 뒤 = 실제 종가 그대로 (11-20 30.88 → 11-23 43.21 → 11-24 32.60 → 11-25 32.02 → 11-27 36.57 — 이틀 만에 반등을 거의 되돌려 저점 가까이 갔다가 다시 오름; 그린 값 = 데이터, 고치지 않음) ·
#          분기점(지금 노란 점) 위 노란 '?' · 띠 글 = 흰색 · '폭락' 뺌 (-91% · -90%) · 띠 높이 66 → 86, 글 약 39 → 50px+.
# 이전 v1.9 — 2026-11-30 — 사용자 지시 "2022도 노란점 표시하고 2026 반등 부분 곡선 왜저래 좀 이상한데 수정하고 점선도 같은 굵기로 해" + "그리고 윗줄 문구 모두 빨간색으로 하고 진짜 반등 노란색으로 해 계속 진행해 그리고 퍼샌트 수치 노란색으로 해":
#          2022 노란 점 = 2022-10-25 (종가 9.26 · 바닥보다 33.6% — 대본 '10월 25일에 샀다면' · 2026 지금 자리와 같은 때) · 2026 저점 뒤 하루 31 → 14px (꺾은선이 어색하던 것) ·
#          선 굵기 모두 5px (실제·예상 점선 같게) · 윗줄 글 모두 빨강 · 아랫줄 '진짜 반등' 노랑 ('3가지' 노랑 그대로) · 띠 상자 = SVG 바탕 + 색 글 조각 (퍼센트 노랑 · 나머지 흰색).
# 이전 v1.8 — 2026-11-30 — 사용자 지시 "2022, 2026 둘다 하락, 상승 50대50 비율로 설정하고 -91% 폭락 -> 우상향, -90% 폭락 -> +40% 반등 ->  ? 이렇게 차트 밑에 똑같이 공간 따로 만들어서 넣어봐"
#          + "2022는 더 축소해서 상승한게 더 크게 보이도록 하고 2026은 반등한게 보이도록 확대해서 보여주고 반등지점에 빨간색 이팩트는 삭제 현재 시점에 노란 점만 넣어 계속 진행해":
#          가로 = 구간마다 따로 (Panel segs) — 왼쪽: 하락(42주) 반 · 상승(2022-10-14 ~ 2024-07-10 종가 68.59) 반 → 상승이 가로로 줄어 가파르게 ·
#          오른쪽: 하락(06-22 ~ 11-20, 107일) 반 · 저점 뒤 실제 4일 = 오른쪽 반의 42% (하루 약 30px — 확대) · 나머지 = 예상 점선 ·
#          반등 빨간 빛·최저점 점·매단 줄·지금 세로 줄·'?' 글 지움 → 지금 = 노란 점 하나 · 표시 = 차트 밑 띠 (두 칸 같은 꼴, 색 상자 + 흰 글, 반 칸 가운데, 사이 화살표).
# 이전 v1.7 — 2026-11-30 — 사용자 지시 "2022 하락 차트가 더 보여야 그 밑에 텍스트를 넣지 좀 보이도록 하고 90% 아니였어? 왜 68%야 수정하고 우상향도 -90%로 랑 같은 선상에서 아래에 있어야지 그리고 그런건 색 배경 박스에 하안 글씨로 넣고 2026는 예상 차트는 점선으로 하라고 구분되게 그리고 수치는 반올림 하자 반등 40%는 최저점에서 표시해서 달아놓자":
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
VERSION = "v1.11"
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
    """종가 선 칸 — 세로 = 로그 눈금 (같은 % = 같은 높이) · 가로 = 구간마다 따로 (v1.8 사용자 지시 '하락, 상승 50대50 비율').
    segs = [(i 시작, i 끝, x 시작, x 끝), …] — 구간 안에서는 점 사이 폭이 같음 (구간끼리는 날짜 폭이 다름 — 날짜 눈금은 그리지 않음)."""
    def __init__(self, pts, segs, y0, y1, lo_pad=0.9, hi_pad=1.06):
        self.p, self.segs, self.y0, self.y1 = pts, segs, y0, y1
        lo = min(c for _, c in pts); hi = max(c for _, c in pts)
        self.lo, self.hi = math.log(lo * lo_pad), math.log(hi * hi_pad)

    def X(self, i):
        for a, b, xa, xb in self.segs:
            if a <= i <= b:
                return xa + (xb - xa) * (i - a) / max(1, b - a)
        raise IndexError(i)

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


def trend_under(P, i0, i1):
    """오름 받침선 — i0 에서 i1 까지 모든 종가 아래를 지나는 가장 가파른 직선 (화면 기울기) · 닿는 날."""
    x0, y0 = P.xy(i0)
    u, i = min(((y0 - P.xy(i)[1]) / (P.xy(i)[0] - x0), i) for i in range(i0 + 1, i1 + 1))
    return u, P.p[i][0]


def bridge(x0, y0, x1, y1, n, sd, rng):
    """예상 점선 모양 — 시작·끝을 잇는 브라운 다리 (실제 차트처럼 들쭉날쭉 · 값이 아닌 그림)."""
    w = [0.0]
    for _ in range(n):
        w.append(w[-1] + rng.gauss(0, sd))
    return [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n + w[k] - w[n] * k / n) for k in range(n + 1)]


def main():
    rows = load()
    close = dict(rows)
    CY0, CY1 = 92, 348                                                     # 차트 세로 (위 = 연도 글 · 아래 = 표시 띠)
    # 왼쪽 2022 = 2021-12-27 꼭대기 72.99 → 바닥 2022-10-14 6.93 → 2024-07-10 종가 68.59 (진짜 반등 끝 — 그날 종가로 끝냄) · 주봉 종가
    lp = sorted([("2021-12-27", close["2021-12-27"])] + weekly(rows, "2022-01-03", "2024-07-05") + [("2022-10-25", close["2022-10-25"]), ("2024-07-10", close["2024-07-10"])])   # v1.9 10-25 = 노란 점 자리 (바닥보다 33.6% — 대본)
    lb = max(i for i, (d, _) in enumerate(lp) if d <= "2022-10-14"); le = len(lp) - 1
    ln_ = [d for d, _ in lp].index("2022-10-25")                         # v1.9 2022 노란 점
    LX0, LX1 = 40, 606; LXM = (LX0 + LX1) / 2
    L = Panel(lp, [(0, lb, LX0, LXM), (lb, le, LXM, LX1)], CY0, CY1, lo_pad=0.9, hi_pad=1.05)
    # 오른쪽 2026 = 06-22 꼭대기 300.77 → 11-20 저점 30.88 (왼쪽 반) · 11-20 ~ 11-27 실제 (오른쪽 반의 42% — 확대) · 나머지 = 예상 점선
    rp_ = daily(rows, "2026-06-22", "2026-11-27")
    rb = max(i for i, (d, _) in enumerate(rp_) if d <= "2026-11-20"); rl = len(rp_) - 1
    RX0, RX1 = 668, 1250; RXM = (RX0 + RX1) / 2; RXN = RXM + 14 * (len(daily(rows, "2026-11-20", "2026-11-27")) - 1)   # v1.9 저점 뒤 하루 14px (v1.8 31px 는 꺾은선이 어색)
    R = Panel(rp_, [(0, rb, RX0, RXM), (rb, rl, RXM, RXN)], CY0, CY1, lo_pad=0.62, hi_pad=1.03)
    rj = R.idx("2026-11-23")
    log("PANELS", left=f"{lp[0][0]}~{lp[-1][0]} ({len(lp)}점 · 하락 {lb}주 = 칸 50% · 상승 {le-lb}점 = 50%)",
        right=f"{rp_[0][0]}~{rp_[-1][0]} (하락 {rb}일 = 칸 50% · 저점 뒤 {rl-rb}일 = 하루 14px · 나머지 예상)",
        right_px_per_day_down=round((RXM - RX0) / rb, 1), right_px_per_day_after=round((RXN - RXM) / (rl - rb), 1))

    pts = {"L_peak": L.xy(0), "L_bottom": L.xy(lb), "L_end": L.xy(le), "R_peak": R.xy(0), "R_bottom": R.xy(rb), "R_jump": R.xy(rj), "R_now": R.xy(rl)}
    log("POINTS", **{k: f"{x:.0f},{y:.0f}" for k, (x, y) in pts.items()})
    pct = lambda a, b: round((b / a - 1) * 100, 1)
    lab = {"L_down": pct(lp[0][1], lp[lb][1]), "R_down": pct(rp_[0][1], rp_[rb][1]), "R_up": pct(rp_[rb][1], rp_[rj][1])}
    assert (lab["L_down"], lab["R_down"], lab["R_up"]) == (-90.5, -89.7, 39.9), f"글 숫자가 계산과 다름 {lab}"
    rnd = lambda v: int(math.floor(abs(v) + 0.5)) * (1 if v > 0 else -1)   # 반올림 (0.5 는 올림)
    txt = {k: f"{'+' if v > 0 else ''}{rnd(v)}%" for k, v in lab.items()}
    log("LABELS", L_down=f"{lab['L_down']}% → {txt['L_down']}", R_down=f"{lab['R_down']}% → {txt['R_down']}", R_up=f"+{lab['R_up']}% → {txt['R_up']}",
        L_end_vs_peak_pct=pct(lp[0][1], lp[le][1]), check="계산 v1.18 dd_pct −90.5 · −89.7 · +39.9")

    # 왼쪽 노란 직선 추세선 (받침선 — 선에서 GAP px 띄움)
    GAP = 10
    su, su_touch = trend_under(L, lb, le)
    lx0, ly0 = pts["L_bottom"]; lx1 = pts["L_end"][0] - 6
    l_tr = (lx0 + 8, ly0 + GAP - su * 8, lx1, ly0 + GAP - su * (lx1 - lx0))
    log("TREND", left_slope=round(su, 3), left_touch=su_touch, left_line=",".join(f"{v:.0f}" for v in l_tr))

    # 예상 점선 두 줄 — 지금(11-27 종가)에서 · 위 = 빨강 · 아래 = 파랑 (저점 점선을 뚫음)
    rx0, ry0 = pts["R_now"]; low_y = pts["R_bottom"][1]
    fx = 1244; n = 14
    up_end, dn_end = ry0 - 92, CY1 - 2
    for s in range(SEED, SEED + 300):                                     # 두 줄이 2번째 점 뒤로 겹치지 않는 첫 씨앗
        rng = random.Random(s)
        up = bridge(rx0, ry0, fx, up_end, n, 5.0, rng)
        dn = bridge(rx0, ry0, fx, dn_end, n, 5.0, rng)
        if all(up[k][1] < dn[k][1] - 10 for k in range(2, n + 1)) and max(y for _, y in dn) <= CY1 + 2 and min(y for _, y in up) > CY0 + 10:
            break
    log("FORECAST", seed=s, points=n, up_end=f"{fx},{up[-1][1]:.0f}", down_end=f"{fx},{dn[-1][1]:.0f}", low_line_y=round(low_y),
        down_below_low=dn[-1][1] > low_y, note="값이 아닌 그림 (브라운 다리)")
    poly = lambda P_: "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in P_)

    def line(P, a, b, col, w=5):
        return f'<path d="{P.path(a, b)}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" filter="url(#glow1)"/>'

    # 표시 띠 (차트 밑 따로 — 두 칸 같은 꼴) · 상자 = 반 칸 가운데
    SY, SH = 358, 86                                                       # 띠 세로 (v1.10 글 키움)
    BY, BH = SY + 7, SH - 14
    tagL = [(LX0 + LXM) / 2, (LXM + LX1) / 2]
    tagR = [704 + 75, 704 + 150 + 70 + 75, 704 + 150 + 70 + 150 + 70 + 35]   # v1.11 오른쪽은 차례로 · 사이 화살표 70px (가운데 맞춤)
    boxes = [  # (가운데 x, 너비, 바탕, 글 조각 [(글, 색)], 왜) — v1.10 글 흰색 · '폭락' 뺌 · 크게 (사용자 지시)
        (tagL[0], 150, DOWN, [(txt['L_down'], "W")], "2022 하락 반 (꼭대기 → 바닥)"),
        (tagL[1], 180, "#FF2A2A", [("우상향", "W")], "2022 상승 반"),
        (tagR[0], 150, DOWN, [(txt['R_down'], "W")], "2026 하락 반 (꼭대기 → 11-20 저점)"),
        (tagR[1], 150, "#FF2A2A", [(txt['R_up'], "W")], "2026 저점 뒤 (11-20 → 11-23) — v1.11 '반등' 뺌"),
        (tagR[2], 70, YEL, [("?", "K")], "2026 예상"),
    ]
    rects = [(round(cx - w / 2), w) for cx, w, *_ in boxes]
    def chev(xa, xb, L_=62):
        """v1.11 진짜 화살표 꼴 (줄기 + 세모 머리) — 사이 가운데, 길이 L_ (사용자 지시 '> 이렇게만 하지말고 진짜 화살표 모양처럼')."""
        c, cy = (xa + xb) / 2, SY + SH / 2
        L_ = min(L_, (xb - xa) - 24)                                       # 상자와 12px 씩 띄움
        a, b = c - L_ / 2, c + L_ / 2
        return (f'<line x1="{a:.0f}" y1="{cy:.0f}" x2="{b-20:.0f}" y2="{cy:.0f}" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>'
                f'<path d="M{b-26:.0f},{cy-17:.0f} L{b:.0f},{cy:.0f} L{b-26:.0f},{cy+17:.0f} Z" fill="#ffffff" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>')
    arrows = chev(rects[0][0] + rects[0][1], rects[1][0]) + chev(rects[2][0] + rects[2][1], rects[3][0]) + chev(rects[3][0] + rects[3][1], rects[4][0])
    log("STRIP", y=f"{SY}~{SY+SH}", boxes=" | ".join(f"{''.join(t for t, _ in b[3])}@{r[0]}~{r[0]+r[1]}" for b, r in zip(boxes, rects)))
    box_svg = "".join(f'<rect x="{r[0]}" y="{BY}" width="{r[1]}" height="{BH}" rx="9" fill="{b[2]}"/>' for b, r in zip(boxes, rects))

    FU = f'filterUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f17"/><stop offset="1" stop-color="#000"/></linearGradient>
 <linearGradient id="areaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{DOWN}" stop-opacity="0.22"/><stop offset="1" stop-color="{DOWN}" stop-opacity="0"/></linearGradient>
 <linearGradient id="areaR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{UP}" stop-opacity="0.24"/><stop offset="1" stop-color="{UP}" stop-opacity="0"/></linearGradient>
 <filter id="glow1" {FU}><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="glow2" {FU}><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <marker id="arrY" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="6" refY="9" orient="auto"><path d="M0,0 L18,9 L0,18 z" fill="{YEL}"/></marker>
 <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.96"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect x="640" width="640" height="{H}" fill="#1a0006" opacity="0.35"/>
{''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#1d2432" stroke-width="1"/>' for y in range(95, 352, 45))}
{''.join(f'<line x1="{x}" y1="88" x2="{x}" y2="350" stroke="#141a24" stroke-width="1"/>' for x in range(40, 1280, 80))}
<!-- 선 아래 옅은 면 (하락 파랑 · 저점 뒤 빨강) -->
<path d="{L.area(0, lb)}" fill="url(#areaB)"/><path d="{L.area(lb, le)}" fill="url(#areaR)"/>
<path d="{R.area(0, rb)}" fill="url(#areaB)"/>   <!-- 2026 저점 뒤 빨간 면 없음 (v1.8 — 반등 빨간 효과 삭제) -->
<!-- 기준 = 노란 점선 (각 폭락의 종가 저점) -->
<line x1="{LX0}" y1="{ly0:.1f}" x2="{LX1}" y2="{ly0:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.8"/>
<line x1="{RX0}" y1="{low_y:.1f}" x2="{RX1+2}" y2="{low_y:.1f}" stroke="{YEL}" stroke-width="2" stroke-dasharray="8 7" opacity="0.85"/>
<!-- 왼쪽 노란 직선 추세선 (선보다 먼저 · 선에서 띄움) -->
<line x1="{l_tr[0]:.1f}" y1="{l_tr[1]:.1f}" x2="{l_tr[2]:.1f}" y2="{l_tr[3]:.1f}" stroke="{YEL}" stroke-width="3.5" stroke-linecap="round" filter="url(#glow1)" marker-end="url(#arrY)"/>
<!-- 종가 선 (반등 빨간 빛 효과 없음 — v1.8) -->
{line(L, 0, lb, DOWN)}{line(L, lb, le, UP)}
{line(R, 0, rb, DOWN)}{line(R, rb, rl, UP)}
<!-- 예상 점선 차트 (값이 아닌 그림) — 위 빨강 · 아래 파랑 · 가는 점선 · 빛 없음 -->
<path d="{poly(up)}" fill="none" stroke="{UP}" stroke-width="5" stroke-dasharray="7 7" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
<path d="{poly(dn)}" fill="none" stroke="{DOWN}" stroke-width="5" stroke-dasharray="7 7" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
<!-- 지금 = 노란 점 하나 -->
<circle cx="{rx0:.1f}" cy="{ry0:.1f}" r="8" fill="{YEL}" stroke="#000" stroke-width="2"/>
<!-- 표시 띠 (차트 밑 · 두 칸 같은 꼴) -->
<rect x="{LX0-6}" y="{SY}" width="{LX1-LX0+12}" height="{SH}" rx="12" fill="#121824" stroke="#26303f" stroke-width="1.5"/>
<rect x="{RX0-6}" y="{SY}" width="{RX1-RX0+12}" height="{SH}" rx="12" fill="#121824" stroke="#26303f" stroke-width="1.5"/>
{arrows}
{box_svg}
<!-- 아래 36% = 글 2줄 자리 -->
<rect x="0" y="440" width="{W}" height="26" fill="url(#fade)"/>
<rect x="0" y="465" width="{W}" height="{H-465}" fill="#000" opacity="0.96"/>
<!-- 가운데 나눔 줄 -->
<line x1="640" y1="0" x2="640" y2="446" stroke="#ffffff" stroke-width="3" opacity="0.85" filter="url(#glow2)"/>
</svg>'''
    out_svg = EP / "images" / "TH7-CODE.svg"
    out_svg.parent.mkdir(exist_ok=True)
    out_svg.write_text(svg, encoding="utf-8")
    log("WRITE", svg=str(out_svg.relative_to(EP)), kb=round(len(svg) / 1024, 1))

    boxtxt = lambda x, w, segs, why: {"kind": "lines", "box": [x + 8, BY + 5, w - 16, BH - 10], "align": "center", "valign": "center", "stroke": 0, "lines": [[[t, c] for t, c in segs]], "_": why}
    spec = {
        "_설명": f"thumb_chart.py {VERSION} 2026-11-30 — 위 = 2022 · 2026 · 차트 = 실제 SOXL 종가 선 (가로 = 하락 반 · 저점 뒤 반 — 구간마다 날짜 폭이 다름, 날짜 눈금 없음) · 표시 띠 (2022: {txt['L_down']} 폭락 → 우상향 · 2026: {txt['R_down']} 폭락 → {txt['R_up']} 반등 → ? — 계산 v1.18 반올림) · 예상 점선 = 값이 아닌 그림 (씨앗 {s}) · 아래 2줄 = 사용자 문구 \"SOXL 폭락은 끝나지 않았다? / 진짜 반등과 다른 3가지\" (줄 2 는 오른쪽 아래 18% 비움) · 썸네일 그림 규칙(ChatGPT)의 예외 — 사용자 직접 지시 '너가 그림 그려서'",
        "out": "thumbnail_4.jpg", "size": [W, H],
        "images": [{"src": "../images/TH7-CODE.svg", "box": [0, 0, W, H]}],
        "blocks": [
            {"kind": "lines", "box": [40, 6, 260, 80], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2022", "W"]]]},
            {"kind": "lines", "box": [676, 6, 260, 80], "align": "left", "valign": "center", "stroke": 4, "lines": [[["2026", "Y"]]]},
            *[boxtxt(r[0], r[1], b[3], b[4]) for b, r in zip(boxes, rects)],
            {"kind": "lines", "box": [round(rx0) - 32, round(ry0) - 104, 64, 88], "align": "center", "valign": "center", "stroke": 5, "lines": [[["?", "Y"]]], "_": "v1.10 2026 분기점(지금 노란 점) 위 물음표 (사용자 지시)"},
            {"kind": "lines", "box": [28, 470, 1224, 118], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["SOXL 폭락은 끝나지 않았다?", "R"]]], "_": "줄 1 — 사용자 문구 (2026-11-30) · v1.9 모두 빨강 (사용자 지시)"},
            {"kind": "lines", "box": [28, 592, 1010, 120], "align": "left", "valign": "center", "stroke": 6,
             "lines": [[["진짜 반등", "Y"], ["과 다른 ", "W"], ["3가지", "Y"]]], "_": "줄 2 — v1.9 '진짜 반등' 노랑 (사용자 지시) · 오른쪽 아래 18% (x 1050~, y 590~) 비움"},
        ]}
    out_js = EP / "thumbnails" / "thumbnail_4.json"
    out_js.write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding="utf-8")
    log("WRITE", spec=str(out_js.relative_to(EP)))


if __name__ == "__main__":
    main()
