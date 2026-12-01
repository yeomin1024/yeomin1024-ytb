#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.7 — 2026-12-01 — monthly(): 올해 하루 ±3% 날의 20거래일 평균 · 과거 20거래일 구간 중 12일 이상 횟수(겹치지 않게 센 묶음) — 반론 1회차 '한 달과 1년 비교'.
# 이전 v1.6 — 2026-12-01 — technicals(): 200일 평균과의 거리 · 상대강도지수(14일, 단순 평균) — research.md 4번 (stock/guides/timely_script.md).
# 이전 v1.5 — 2026-12-01 — years(): 해마다 반도체 지수·SOXL 수익·변동성 (전부) · month(): 11월 한 달 · toy 이틀 숫자 — 대본 근거.
# 이전 v1.4 — 2026-12-01 — swings(): 반도체 지수 하루 ±3% 넘은 날 수(최근 20거래일 vs 제자리 해 변동성 갈래별 20일 평균) · 1년 +30% 넘은 구간의 변동성 가운데값·SOXL>3×지수 몫 · 11월 SOXL 큰 날 — 대본 결론 '지금은 레버리지 하지 않기' 근거 (사용자 지시 "…결론을 현재는 변동성 장세이니 … 레버리지 관련은 하지 않는게 좋다 … 대본 써서 파일로").
# 이전 v1.3 — 2026-12-01 — market(): SPY(주식시장) 1년 최고가(직전 252거래일 최고 종가) 대비 · 본전 상승률 · 1년 최대 하락 + toy(): ±10% 10번 되풀이 1배 vs 3배 — 사용자 지시 "반도체 말고 SPY로 계산해 그냥 내말대로 주식시장으로 변경해".
# 이전 v1.2 — 2026-12-01 — '지금' 절에 SOXL 본전 상승률(지수 고점 날 값까지)과 지수 회복 때 SOXL 상한의 고점 대비 % — 사용자 제목 꼴 "주식시장 폭락 ~% 상승하면 복구, SOXL는 ~%? …" 숫자.
# 이전 v1.1 — 2026-12-01 — regimes(): 지수가 1년 제자리(±10%)일 때 변동성 세 갈래별 SOXL 결과 + 지수 수익 구간별 (SOXL − 3×지수) — 제목 '변동성 장세에서 레버리지가 최악' 근거 (사용자 지시 "…지금 같은 변동성 장세에서 레버리지가 최악인 이유 이런식으로 해야될 것 같은데…").
# 이전 v1.0 — 2026-12-01 — 최초. 반도체 지수(^SOX)가 고점에서 N% 넘게 빠졌다가 그 고점을 되찾은 날, SOXL 은 지수 고점 날 값보다 얼마였나 (과거 전부).
#   사용자 지시 2026-12-01 "그럼 그 주제로 제목을 지어봐 …" — 제목 숫자('과거 7번')를 계산 코드 출력으로 (CLAUDE.md '숫자는 계산 코드 출력만').
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
# | v1.6 | 2026-12-01 | 200일 평균 거리 · RSI14 | technicals · main |
# | v1.5 | 2026-12-01 | 해마다 표 · 11월 한 달 · toy 이틀 | years · month · toy · main |
# | v1.4 | 2026-12-01 | 하루 ±3% 날 수 · 상승 구간 변동성 · 11월 큰 날 | swings · main |
# | v1.3 | 2026-12-01 | SPY 1년 고점 대비·본전 상승률 · SOXL 같은 기준 · ±10% 되풀이 예 | market · toy · main |
# | v1.2 | 2026-12-01 | 지금 절: SOXL 본전 상승률 · 상한의 고점 대비 % | main |
# | v1.1 | 2026-12-01 | 변동성·국면별 1년 구간 표 | regimes · main |
# | v1.0 | 2026-12-01 | 최초 — fetch(Yahoo 일별 수정 종가) · cases(하락 기준별 회복 사례) · windows(1년 구간 전부) · bound(지수 고점 회복 때 SOXL 상한) | 전부 |
"""
  python3 calc/recovery_cases.py [--out calc/recovery_cases.md]
자료: Yahoo Finance 차트 API 일별 adjclose (분할·분배금 반영) — ^SOX · SOXL. 키 없음.
조건: 지수 종가가 직전 고점보다 TH 넘게 낮은 날이 있었고, 그 뒤 종가가 그 고점 이상인 첫날 = '회복한 날'.
     SOXL 비교 = 회복한 날 SOXL ÷ 지수 고점 날 SOXL − 1. (그날 지수 고점에서 SOXL 을 산 사람의 손익)
미래 정보: 각 사례는 고점 날·회복한 날 종가만 씀 (그 뒤 값 안 씀).
한계: SOXL 의 공식 기준 지수는 필라델피아 반도체 지수(^SOX)가 아님 — 하루 차이 표준편차를 함께 출력.
※ 연구·교육용 — 투자 조언이 아님.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import logging
import statistics
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

VERSION = "v1.7"
import math
HERE = Path(__file__).resolve().parent
LOG = logging.getLogger("recovery_cases")
THRESHOLDS = (0.20, 0.25, 0.30, 0.40)   # 지수 고점 대비 하락 기준
WINDOW = 252                              # 1년 = 252 거래일


def fetch(sym: str) -> dict[str, float]:
    """Yahoo 일별 수정 종가 {날짜: 값}. 실패하면 단계·입력·다음 할 일을 남기고 멈춤."""
    q = urllib.parse.quote(sym)
    url = (f"https://query1.finance.yahoo.com/v8/finance/chart/{q}?period1=1262304000&period2={int(time.time())}"
           "&interval=1d&events=split")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        r = json.load(urllib.request.urlopen(req, timeout=30))["chart"]["result"][0]
    except Exception as e:  # noqa: BLE001
        LOG.error("[LOAD] stage=fetch symbol=%s error=%s next='query1.finance.yahoo.com 허용 여부 확인 뒤 다시'", sym, e)
        raise SystemExit(2)
    ts, adj = r["timestamp"], r["indicators"]["adjclose"][0]["adjclose"]
    out = {dt.datetime.fromtimestamp(t, dt.timezone.utc).date().isoformat(): a for t, a in zip(ts, adj) if a}
    LOG.info("[LOAD] [%s] symbol=%s rows=%d first=%s last=%s", dt.datetime.now().isoformat(timespec="seconds"),
             sym, len(out), min(out), max(out))
    return out


def validate(sox: dict, soxl: dict) -> list[str]:
    days = sorted(set(sox) & set(soxl))
    bad = [d for d in days if sox[d] <= 0 or soxl[d] <= 0]
    if bad:
        LOG.warning("[CHECK] non_positive=%d first=%s", len(bad), bad[:3])
    gaps = [(a, b) for a, b in zip(days, days[1:])
            if (dt.date.fromisoformat(b) - dt.date.fromisoformat(a)).days > 5]
    LOG.info("[CHECK] common_days=%d gaps_over_5d=%d sox_only=%d soxl_only=%d", len(days), len(gaps),
             len(set(sox) - set(soxl)), len(set(soxl) - set(sox)))
    return days


def cases(days, sox, soxl, th):
    peak_i, low, out = 0, 1.0, []
    for i, d in enumerate(days):
        v = sox[d]
        if v >= sox[days[peak_i]]:
            if low < 1 - th:
                p = days[peak_i]
                out.append({"peak": p, "regain": d, "sox_dd": 1 - low, "soxl": soxl[d] / soxl[p] - 1})
            peak_i, low = i, 1.0
        else:
            low = min(low, v / sox[days[peak_i]])
    return out


def regimes(days, sox, soxl):
    """1년(252일) 구간마다 (지수 수익, SOXL 수익, 지수 실현 변동성 연율). 구간 끝 날까지 값만 씀 (미래 정보 없음)."""
    lr = [math.log(sox[days[k]] / sox[days[k - 1]]) for k in range(1, len(days))]
    rows = []
    for i in range(WINDOW, len(days)):
        s = sox[days[i]] / sox[days[i - WINDOW]] - 1; x = soxl[days[i]] / soxl[days[i - WINDOW]] - 1
        v = statistics.pstdev(lr[i - WINDOW:i]) * math.sqrt(252)
        rows.append((s, x, v))
    flat = [r for r in rows if abs(r[0]) < 0.10]
    vs = sorted(r[2] for r in flat); t1, t2 = vs[len(vs) // 3], vs[2 * len(vs) // 3]
    out = ["## 지수가 1년 동안 제자리(±10% 안)일 때 — 변동성 세 갈래 (구간 수 같게)", "",
           "| 지수 변동성 (연율) | 구간 | 지수 가운데 | SOXL 가운데 | SOXL 손실 구간 |", "|---|---|---|---|---|"]
    for lab, f in (("낮음", lambda r: r[2] < t1), ("중간", lambda r: t1 <= r[2] < t2), ("높음", lambda r: r[2] >= t2)):
        g = [r for r in flat if f(r)]
        med = lambda k: statistics.median(r[k] for r in g)
        out.append(f"| {lab} {100*min(r[2] for r in g):.0f}~{100*max(r[2] for r in g):.0f}% | {len(g)} | {100*med(0):+.1f}% | {100*med(1):+.1f}% | {100*sum(r[1]<0 for r in g)/len(g):.0f}% |")
        LOG.info("[SIGNAL] flat_vol=%s n=%d soxl_median=%.3f loss_share=%.2f", lab, len(g), med(1), sum(r[1] < 0 for r in g) / len(g))
    out += ["", "## 지수 1년 수익 구간별 — SOXL 과 '지수 × 3' 의 차이", "",
            "| 지수 1년 | 구간 | SOXL 가운데 | SOXL − 3×지수 (가운데) |", "|---|---|---|---|"]
    for lo, hi, lab in ((-9, -0.2, "−20% 아래"), (-0.2, -0.1, "−20~−10%"), (-0.1, 0.1, "−10~+10% 제자리"), (0.1, 0.3, "+10~+30%"), (0.3, 99, "+30% 넘게")):
        g = [r for r in rows if lo <= r[0] < hi]
        out.append(f"| {lab} | {len(g)} | {100*statistics.median(r[1] for r in g):+.1f}% | {100*statistics.median(r[1]-3*r[0] for r in g):+.1f}%p |")
    v60 = statistics.pstdev(lr[-60:]) * math.sqrt(252); v20 = statistics.pstdev(lr[-20:]) * math.sqrt(252)
    LOG.info("[FEATURE] vol_now_60d=%.3f vol_now_20d=%.3f", v60, v20)
    out += ["", f"- 지금 지수 변동성 (연율): 최근 60거래일 {100*v60:.0f}% · 최근 20거래일 {100*v20:.0f}% — 위 '높음' 갈래의 맨 위({100*max(r[2] for r in flat):.0f}%)보다 높음", ""]
    return out


def high252(series: dict, days: list[str]) -> tuple[str, float]:
    """1년 최고가 = 마지막 날까지 직전 252거래일 최고 종가 (stock/guides/timely_script.md 2번)."""
    win = days[-WINDOW:]
    d = max(win, key=lambda x: series[x])
    return d, series[d]


def market(spy: dict, soxl: dict) -> list[str]:
    sd = sorted(spy); ld = sorted(soxl)
    h_d, h = high252(spy, sd); last = sd[-1]; now = spy[last]
    peak, mdd, mdd_d = 0.0, 0.0, None
    for d in sd[-WINDOW:]:
        peak = max(peak, spy[d]); dd = spy[d] / peak - 1
        if dd < mdd: mdd, mdd_d = dd, d
    xh_d, xh = high252(soxl, ld); xl = ld[-1]
    LOG.info("[SIGNAL] spy_high=%s spy_now=%s dd=%.4f need=%.4f spy_mdd_1y=%.4f@%s soxl_high=%s need=%.4f",
             h_d, last, now / h - 1, h / now - 1, mdd, mdd_d, xh_d, xh / soxl[xl] - 1)
    return ["## 주식시장(SPY) vs SOXL — 각자 1년 최고가(직전 252거래일 최고 종가) 기준", "",
            "| | 1년 최고가 날 | 최고가 | 지금 | 최고가 대비 | 본전까지 필요한 상승 |", "|---|---|---|---|---|---|",
            f"| SPY | {h_d} | {h:.2f} | {now:.2f} ({last}) | {100*(now/h-1):.1f}% | +{100*(h/now-1):.1f}% |",
            f"| SOXL | {xh_d} | {xh:.2f} | {soxl[xl]:.2f} ({xl}) | {100*(soxl[xl]/xh-1):.1f}% | +{100*(xh/soxl[xl]-1):.1f}% |", "",
            f"- SPY 1년 안 가장 크게 빠졌던 때: {mdd_d} 최고가 대비 {100*mdd:.1f}% (수정 종가 — 분배금 포함)", ""]


def toy() -> list[str]:
    one = three = 1.0
    for _ in range(10):
        one *= 1.10 * 0.90; three *= 1.30 * 0.70
    LOG.info("[FEATURE] toy_one=%.4f toy_three=%.4f", one, three)
    return ["## 예: 하루 +10% · 다음 날 −10% 를 10번 (20일)", "",
            f"- 100만 원 이틀: 1배 100 → 110 → {110*0.9:.0f}만 원 · 3배 100 → 130 → {130*0.7:.0f}만 원",
            f"- 1배: {100*(one-1):.1f}% · 3배(하루 +30% · −30%): {100*(three-1):.1f}%", ""]


def swings(days, sox, soxl) -> list[str]:
    """출렁임을 시청자가 볼 수 있는 숫자로: 반도체 지수가 하루 3% 넘게 움직인 날 수 (20거래일마다)."""
    r = {days[k]: sox[days[k]] / sox[days[k - 1]] - 1 for k in range(1, len(days))}
    lr = [math.log(1 + r[days[k]]) for k in range(1, len(days))]
    big = lambda ds: sum(abs(r[d]) > 0.03 for d in ds)
    now20 = days[-20:]
    rows = []
    for i in range(WINDOW, len(days)):
        s = sox[days[i]] / sox[days[i - WINDOW]] - 1; x = soxl[days[i]] / soxl[days[i - WINDOW]] - 1
        v = statistics.pstdev(lr[i - WINDOW:i]) * math.sqrt(252)
        rows.append((i, s, x, v, big(days[i - WINDOW + 1:i + 1]) * 20 / WINDOW))
    flat = [q for q in rows if abs(q[1]) < 0.10]
    vs = sorted(q[3] for q in flat); t1, t2 = vs[len(vs) // 3], vs[2 * len(vs) // 3]
    lo = [q for q in flat if q[3] < t1]; hi = [q for q in flat if q[3] >= t2]
    up = [q for q in rows if q[1] >= 0.30]
    n_now = big(now20)
    LOG.info("[SIGNAL] big3_now20=%d flat_low_per20=%.2f flat_high_per20=%.2f up30_vol_med=%.3f up30_beat3x=%.2f",
             n_now, statistics.mean(q[4] for q in lo), statistics.mean(q[4] for q in hi),
             statistics.median(q[3] for q in up), sum(q[2] > 3 * q[1] for q in up) / len(up))
    out = ["## 출렁임을 날 수로 — 반도체 지수가 하루 3% 넘게 오르거나 내린 날", "",
           f"- 최근 20거래일 ({now20[0]} ~ {now20[-1]}): {n_now}일",
           f"- 지수 1년 제자리 + 덜 출렁인 해(연 {100*min(q[3] for q in lo):.0f}~{100*max(q[3] for q in lo):.0f}%): 20거래일마다 평균 {statistics.mean(q[4] for q in lo):.1f}일",
           f"- 지수 1년 제자리 + 많이 출렁인 해(연 {100*min(q[3] for q in hi):.0f}~{100*max(q[3] for q in hi):.0f}%): 20거래일마다 평균 {statistics.mean(q[4] for q in hi):.1f}일",
           f"- 지수 1년 +30% 넘게 오른 구간 {len(up)}개: 변동성 가운데 연 {100*statistics.median(q[3] for q in up):.0f}% · SOXL 이 지수×3 보다 더 번 몫 {100*sum(q[2] > 3*q[1] for q in up)/len(up):.0f}%", "",
           "## 11월 SOXL 하루 움직임 (±20% 넘은 날)", ""]
    for d in days[-25:]:
        ch = soxl[d] / soxl[days[days.index(d) - 1]] - 1
        if abs(ch) > 0.20:
            out.append(f"- {d}: SOXL {100*ch:+.1f}% · 반도체 지수 {100*r[d]:+.1f}%")
    return out + [""]


def years(days, sox, soxl) -> list[str]:
    """해마다 (전년 마지막 거래일 → 그해 마지막 거래일). 첫해(2010)는 SOXL 첫날부터 — 표에 표시. 올해는 11-30 까지."""
    by = {}
    for d in days:
        by.setdefault(d[:4], []).append(d)
    rows = []
    ys = sorted(by); out = ["## 해마다 — 반도체 지수 vs SOXL (전부)", "",
                            "| 해 | 기간 | 반도체 지수 | SOXL | 지수×3 | SOXL − 지수×3 | 지수 변동성(연율) | 하루 ±3% 넘은 날 |", "|---|---|---|---|---|---|---|---|"]
    for k, y in enumerate(ys):
        a = by[ys[k - 1]][-1] if k else by[y][0]; b = by[y][-1]
        seg = [d for d in days if a <= d <= b]
        lr = [math.log(sox[seg[j]] / sox[seg[j - 1]]) for j in range(1, len(seg))]
        v = statistics.pstdev(lr) * math.sqrt(252)
        big = sum(abs(math.exp(x) - 1) > 0.03 for x in lr)
        s_ = sox[b] / sox[a] - 1; x_ = soxl[b] / soxl[a] - 1
        rows.append((y, s_, x_, big))
        out.append(f"| {y} | {a} ~ {b} | {100*s_:+.1f}% | {100*x_:+.1f}% | {300*s_:+.1f}% | {100*(x_-3*s_):+.1f}%p | {100*v:.0f}% | {big} |")
        LOG.info("[SIGNAL] year=%s sox=%.3f soxl=%.3f vol=%.3f big3=%d", y, s_, x_, v, big)
    full = [r for r in rows if r[0] not in (ys[0], ys[-1]) and r[1] >= 0.30]
    beat = [r for r in full if r[2] > 3 * r[1]]; under = [r for r in full if r[2] <= 3 * r[1]]
    LOG.info("[SIGNAL] up30_full_years=%d beat=%d under=%d beat_big_max=%d under_big_min=%d", len(full), len(beat), len(under),
             max(r[3] for r in beat), min(r[3] for r in under))
    return out + ["", "- 2010 은 SOXL 첫 거래일(2010-03-11)부터 · 2026 은 마감 기준일까지 (한 해가 다 차지 않음).",
                  f"- 다 찬 해(2011~2025) 중 지수 +30% 넘은 해 {len(full)}번: SOXL 이 지수×3 보다 더 번 해 {len(beat)}번 ({', '.join(r[0] for r in beat)} · 하루 ±3% 날 {min(r[3] for r in beat)}~{max(r[3] for r in beat)}일) · 못 미친 해 {len(under)}번 ({', '.join(r[0] for r in under)} · {min(r[3] for r in under)}~{max(r[3] for r in under)}일)",
                  f"- 하루 ±3% 넘은 날이 가장 많은 해: " + " · ".join(f"{r[0]} {r[3]}일" for r in sorted(rows, key=lambda r: -r[3])[:3]), ""]


def month(days, sox, soxl, start="2026-10-30") -> list[str]:
    a = max(d for d in days if d <= start); b = days[-1]
    LOG.info("[SIGNAL] month %s→%s sox=%.4f soxl=%.4f", a, b, sox[b] / sox[a] - 1, soxl[b] / soxl[a] - 1)
    return [f"## 11월 한 달 ({a} 종가 → {b} 종가)", "",
            f"- 반도체 지수 {100*(sox[b]/sox[a]-1):+.1f}% · SOXL {100*(soxl[b]/soxl[a]-1):+.1f}% (지수×3 = {300*(sox[b]/sox[a]-1):+.1f}%)", ""]


def technicals(series: dict, name: str) -> str:
    d = sorted(series); v = [series[x] for x in d]
    ma200 = statistics.mean(v[-200:])
    ch = [v[i] - v[i - 1] for i in range(len(v) - 14, len(v))]
    up = sum(c for c in ch if c > 0) / 14; dn = -sum(c for c in ch if c < 0) / 14
    rsi = 100.0 if dn == 0 else 100 - 100 / (1 + up / dn)
    LOG.info("[FEATURE] %s ma200_gap=%.4f rsi14=%.1f", name, v[-1] / ma200 - 1, rsi)
    return f"- {name} ({d[-1]}): 200일 평균 {ma200:.2f} 대비 {100*(v[-1]/ma200-1):+.1f}% · 상대강도지수(14일) {rsi:.0f}"


def monthly(days, sox) -> list[str]:
    r = [abs(sox[days[k]] / sox[days[k - 1]] - 1) > 0.03 for k in range(1, len(days))]
    dd = days[1:]
    ytd = [i for i, d in enumerate(dd) if d >= "2026-01-01"]
    per20 = sum(r[i] for i in ytd) / len(ytd) * 20
    hits, i, ep = [], 19, []
    while i < len(r):
        if sum(r[i - 19:i + 1]) >= 12:
            ep.append(dd[i]); i += 20
        else:
            i += 1
    LOG.info("[SIGNAL] ytd_days=%d per20=%.2f episodes12=%d %s", len(ytd), per20, len(ep), ep)
    return ["## 같은 길이로 — 하루 ±3% 날", "", f"- 올해({len(ytd)}거래일): 20거래일마다 평균 {per20:.1f}일",
            f"- 2010~지금 20거래일 구간 중 12일 이상 (겹치지 않게): {len(ep)}번 — 끝난 날 {', '.join(ep)}", ""]


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "recovery_cases.md"))
    ap.add_argument("--log", default="INFO")
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log, format="%(message)s")
    sox, soxl, spy = fetch("^SOX"), fetch("SOXL"), fetch("SPY")
    days = validate(sox, soxl)
    res = [(soxl[days[i]] / soxl[days[i - 1]] - 1) - 3 * (sox[days[i]] / sox[days[i - 1]] - 1) for i in range(1, len(days))]
    track = statistics.pstdev(res)
    LOG.info("[FEATURE] tracking_daily_sd=%.4f (SOXL 하루 − 3×SOX 하루)", track)
    L = [f"# 반도체 지수가 고점을 되찾은 날, SOXL 은? — `calc/recovery_cases.py` {VERSION}", "",
         f"자료 Yahoo 일별 수정 종가 · ^SOX · SOXL · {days[0]} ~ {days[-1]} ({len(days)}거래일) · 만든 때 {dt.datetime.now().isoformat(timespec='minutes')}",
         f"SOXL 하루 수익 − 3 × 지수 하루 수익: 표준편차 {100*track:.2f}%p (SOXL 공식 기준 지수 ≠ ^SOX — 근사)", "",
         "※ 연구·교육용 — 투자 조언이 아님.", ""]
    for th in THRESHOLDS:
        cs = cases(days, sox, soxl, th)
        allneg = all(c["soxl"] < 0 for c in cs)
        LOG.info("[SIGNAL] threshold=%.0f%% cases=%d all_soxl_below=%s", 100 * th, len(cs), allneg)
        L += [f"## 지수 고점 대비 {100*th:.0f}% 넘게 하락 → 고점 회복: {len(cs)}번 · SOXL 이 지수 고점 날보다 낮았던 회복 = {sum(c['soxl']<0 for c in cs)}번", "",
              "| 지수 고점 날 | 지수 최대 하락 | 지수가 고점 되찾은 날 | 그날 SOXL (지수 고점 날 대비) |", "|---|---|---|---|"]
        L += [f"| {c['peak']} | −{100*c['sox_dd']:.1f}% | {c['regain']} | {100*c['soxl']:+.1f}% |" for c in cs] + [""]
    n = a1 = b1 = 0
    for i in range(WINDOW, len(days)):
        s = sox[days[i]] / sox[days[i - WINDOW]]; x = soxl[days[i]] / soxl[days[i - WINDOW]]
        n += 1; a1 += s > 1 > x; b1 += x < s
    LOG.info("[SIGNAL] windows_1y=%d sox_up_soxl_down=%d soxl_below_sox=%d", n, a1, b1)
    L += [f"## 1년(252거래일) 구간 전부 {n}개", "",
          f"- 지수는 올랐는데 SOXL 은 내린 구간: {a1}개 ({100*a1/n:.1f}%)",
          f"- SOXL 수익률이 지수(1배)보다 낮은 구간: {b1}개 ({100*b1/n:.1f}%)", ""]
    L += market(spy, soxl) + toy()
    L += ["## 기술적 지표 (research.md 4번)", "", technicals(sox, "반도체 지수 ^SOX"), technicals(soxl, "SOXL"), technicals(spy, "SPY"), ""]
    L += regimes(days, sox, soxl) + swings(days, sox, soxl) + years(days, sox, soxl) + monthly(days, sox) + month(days, sox, soxl)
    # 지금: 지수 1년 고점 대비, 그 고점을 되찾을 때 SOXL 상한 (하루 1+3r ≤ (1+r)^3 → SOXL 배수 ≤ 지수 배수^3, 수수료 전)
    last = days[-1]; yr = [d for d in days if d > (dt.date.fromisoformat(last) - dt.timedelta(days=365)).isoformat()]
    hi = max(yr, key=lambda d: sox[d]); m = sox[hi] / sox[last]; cap = soxl[last] * m ** 3
    LOG.info("[SIGNAL] last=%s sox_1y_high=%s need=x%.3f soxl_cap=%.2f soxl_at_high=%.2f soxl_need=%.4f", last, hi, m, cap, soxl[hi], soxl[hi] / soxl[last] - 1)
    L += [f"## 지금 ({last})", "",
          f"- 지수 1년 고점 {hi} · 지금 고점 대비 {100*(1/m-1):.1f}% · 고점까지 ×{m:.3f}",
          f"- 지수 본전 상승률 +{100*(m-1):.1f}% · SOXL 지금 {soxl[last]:.2f} = 지수 고점 날 SOXL 대비 {100*(soxl[last]/soxl[hi]-1):.1f}% · SOXL 본전 상승률 +{100*(soxl[hi]/soxl[last]-1):.1f}%",
          f"- 지수가 그 고점을 되찾을 때 SOXL 상한(수수료 전) = 지금 × {m**3:.3f} = {cap:.2f} · 지수 고점 날 SOXL {soxl[hi]:.2f} 의 {100*cap/soxl[hi]:.1f}% (= 여전히 {100*(cap/soxl[hi]-1):.1f}%) · 그동안 SOXL 많아야 +{100*(m**3-1):.0f}%",
          "- 까닭: 하루 수익 r 일 때 1+3r ≤ (1+r)³ (차이 r²(3+r) ≥ 0) → 기간 SOXL 배수 ≤ (지수 배수)³", ""]
    Path(a.out).write_text("\n".join(L), encoding="utf-8")
    LOG.info("[DONE] out=%s", a.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
