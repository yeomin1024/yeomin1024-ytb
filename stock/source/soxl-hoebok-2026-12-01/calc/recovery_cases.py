#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-12-01 — 최초. 반도체 지수(^SOX)가 고점에서 N% 넘게 빠졌다가 그 고점을 되찾은 날, SOXL 은 지수 고점 날 값보다 얼마였나 (과거 전부).
#   사용자 지시 2026-12-01 "그럼 그 주제로 제목을 지어봐 …" — 제목 숫자('과거 7번')를 계산 코드 출력으로 (CLAUDE.md '숫자는 계산 코드 출력만').
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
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

VERSION = "v1.0"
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


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "recovery_cases.md"))
    ap.add_argument("--log", default="INFO")
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log, format="%(message)s")
    sox, soxl = fetch("^SOX"), fetch("SOXL")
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
    # 지금: 지수 1년 고점 대비, 그 고점을 되찾을 때 SOXL 상한 (하루 1+3r ≤ (1+r)^3 → SOXL 배수 ≤ 지수 배수^3, 수수료 전)
    last = days[-1]; yr = [d for d in days if d > (dt.date.fromisoformat(last) - dt.timedelta(days=365)).isoformat()]
    hi = max(yr, key=lambda d: sox[d]); m = sox[hi] / sox[last]; cap = soxl[last] * m ** 3
    LOG.info("[SIGNAL] last=%s sox_1y_high=%s need=x%.3f soxl_cap=%.2f soxl_at_high=%.2f", last, hi, m, cap, soxl[hi])
    L += [f"## 지금 ({last})", "",
          f"- 지수 1년 고점 {hi} · 지금 고점 대비 {100*(1/m-1):.1f}% · 고점까지 ×{m:.3f}",
          f"- 지수가 그 고점을 되찾을 때 SOXL 상한(수수료 전) = 지금 × {m**3:.3f} = {cap:.2f} · 지수 고점 날 SOXL {soxl[hi]:.2f} 의 {100*cap/soxl[hi]:.1f}%",
          "- 까닭: 하루 수익 r 일 때 1+3r ≤ (1+r)³ (차이 r²(3+r) ≥ 0) → 기간 SOXL 배수 ≤ (지수 배수)³", ""]
    Path(a.out).write_text("\n".join(L), encoding="utf-8")
    LOG.info("[DONE] out=%s", a.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
