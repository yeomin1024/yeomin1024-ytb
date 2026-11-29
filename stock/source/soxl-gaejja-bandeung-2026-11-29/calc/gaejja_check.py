#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.18 — 2026-11-29 — 반론 28회차 '주요 악재 고르는 규칙': 반등 저점마다 그 앞 30거래일 반도체 지수(^SOX)가 가장 크게 빠진 날 셋 (separate.worst_days_before_low) — 대본 '바닥 직전 지수가 크게 빠진 날들에 나온 소식'의 근거 (까닭은 research 사건 표 · 2022 진짜 = 09-13 물가 −6.2% · 10-07 수출 규제 −6.1% 둘 다).
# 이전 v1.17 — 2026-11-29 — 반론 27회차 '꼭대기 손실은 지금 사는 사람에겐 과장': 과거 가짜 반등 여섯 번에서 '저점보다 지금만큼(+18.4%) 오른 값'에 샀다면 그 폭락의 바닥까지 몇 % (separate.buy_now_like).
# 이전 v1.16 — 2026-11-29 — 반론 26회차 '확인하고 사면 늦는다': 2022 진짜 반등 확인일 → 12월 결정 날 → 8월 4일 가짜 꼭대기 값을 넘은 날 (separate.wait_2022) · 8월 4일 값을 되찾는 데 걸린 달.
# 이전 v1.15 — 2026-11-29 — 반론 25회차 '주요 악재를 결과 보고 바꿔 끼움': 주요 악재 = 그 반등 저점 바로 앞에서 시장을 끌어내린 악재 (그때 알 수 있는 기준) 로 이름표를 맞춤 · 지금 = AI 투자 의심 (11-20 반도체 지수 −10.7% · 바탕에 금리·유가) · 2022 진짜 = '보도 → 그다음 결정이 같음'으로 확인.
# 이전 v1.14 — 2026-11-29 — 사용자 대본 흐름 "…2022년 ~월 ~한 후 다시 전고점을 넘어…": 진짜 반등이 '바로 앞 가짜 반등 꼭대기(없으면 폭락 전 최고가)'를 처음 넘은 날 (separate.true_pass) — 2022·2025 는 폭락 전 최고가를 못 되찾아 '전고점' 대신 이 값을 씀.
# 이전 v1.13 — 2026-11-29 — 사용자 지시 "…진짜 반등을 위해 필요한 건 폭락을 이끈 주요 악재 해소 여부 이게 맞는지 확인하고…": 큰 반등마다 '그 폭락의 주요 악재가 풀렸나' (CAUSE_CHECK — research.md 2·2-1번 표 사건만 · 저점 ~ 확인일 뒤 5거래일) → 진짜·가짜별 셈 (separate.cause_check) · 지금 주요 악재 셋의 상태 (NOW_BAD).
# 이전 v1.12 — 2026-11-29 — 반론 검토 13회차 '저점 깨지면 다음 날 판다 — 이번 11월 20일 뒤엔 39.9% 올랐잖아': 저점 깬 날 다음 거래일 장 시작 값 (break_next_open — SOXL_ohlc.csv 시가) · 이번 폭락 가짜 반등 공포 지수 (vix_confirm_fake_now_episode 로그).
# 이전 v1.11 — 2026-11-29 — 반론 검토 12회차 '지금 깊이는 2022 바닥과 같은데 가짜는 얕은 저점': 반등마다 시작 저점이 1년 최고 종가보다 몇 % 아래 (low_from_1y_high_pct) · 진짜·가짜·지금 깊이 (separate.depth).
# 이전 v1.10 — 2026-11-29 — 반론 검토 8회차 '조금씩이 몇 %인지': sell_ladder (지금 값과 가짜 반등 최소 높이 값 사이를 셋으로 — 예시일 뿐, 예측 아님).
# 이전 v1.9 — 2026-11-29 — 이탈 검토 6회차 '값이 깎이는 숫자 예': decay_example (지수 −10% 뒤 다음 날 제자리 → 세 배 상품은 어디에).
# 이전 v1.8 — 2026-11-29 — 사용자 지시 "네 가지 조사해서 고치고 검증 더 돌려": 11-23 그날 (엔비디아·나스닥·반도체 지수·SOXL 와 10년 금리·브렌트유·달러·공포 지수 — nov23) ·
#          가짜 반등이 바닥보다 오른 폭 (fake_top_from_low · 이번 바닥 기준 값) · 저점 깬 날 종가 → 그 뒤 가장 낮을 때 (break_to_later_low) · 큰 반등 문턱 25%·35% 더함.
# 이전 v1.7 — 2026-11-29 — 반론 검토 4회차 '같은 구간으로': 가짜 6번도 큰 반등 확인 뒤 20거래일 금리·달러 (fake_after20) · 큰 반등 확인 뒤 더 오른 꼭대기 (confirm_to_top — 가짜 6번 전부).
# 이전 v1.6 — 2026-11-29 — 반론 검토 3회차: 진짜 반등 확인 뒤 20거래일 10년 금리·달러 (rate_after) · 가짜 6번 꼭대기→깬 날 금리·달러 오른 수 (전부) · 큰 반등 문턱 40%·50% 로 바꿔도 (sensitivity) ·
#          한도 = 잃어도 되는 돈 그대로 (다 잃는 경우 — plan_total) 와 그 절반이 과거 최악 86.4% 일 때.
# 이전 v1.5 — 2026-11-29 — 반론 검토 1회차 '같은 신호가 가짜 앞에서도 나왔나': 2022 여름 가짜 반등 중 신호 날(07-27 파월 속도 조절 시사 · 08-10 7월 물가 예상보다 낮음)에 샀다면 그 뒤 가장 낮을 때 (failed_signals) ·
#          원인이 풀린 날에 2022-12-14 (실제로 0.5%포인트로 덜 올림) 더함.
# 이전 v1.4 — 2026-11-29 — 반론 검토 1회차: 비중 한도 하나로 (잃어도 되는 돈 ÷ 과거 가짜 반등 6번 최악 하락) · 지금 = 한도의 절반 · 신호 뒤 = 한도까지 (sizing.plan) ·
#          원인이 풀린 날 → 새 1년 최고가까지 개월 수 (waits.months_to_new_high) · 공포 지수 진짜 최저와 가짜 최고 차이 (separate.vix_gap) · 가짜 6번 꼭대기 뒤 하락 전부 (separate.fake_drops_all).
# 이전 v1.3 — 2026-11-29 — 대본 이탈 검토 1회차 ('%포인트' 모름): drivers 에 10년 금리 고점·바닥 값 (tnx_peak·tnx_trough) · 가짜 반등 꼭대기·깬 날 앞날 금리 값 (tnx_top·tnx_before_break) · 원인이 풀린 날 뒤 가장 깊은 하락 (sizing.event_dip_worst_pct) 과 그 기준 비중.
# 이전 v1.2 — 2026-11-29 — 비중 예시 (sizing.examples): 비중 5%·15% 일 때 최악 하락이면 전체 투자금이 몇 % 줄었나 — 대본 숫자를 계산 출력으로만.
# 이전 v1.1 — 2026-11-29 — ① 비슷한 정도를 '폭락하는 동안(고점→바닥) 원인 지표가 움직인 방향'으로 (바닥 날 1년 변화만으로는 2022 도 2/4 — 원인을 못 봄) ·
#          진짜·가짜 반등을 가른 것 요약 (공포 지수 시작일 값 · 가짜 반등 꼭대기→깬 날 금리·달러 방향) · 지금 반등 확인일 뒤 변화 · 진짜 반등 뒤 한때 하락 기준 비중.
# 이전 v1.0 — 2026-11-29 — 최초. 대본 「SOXL 폭락 후 반등은 개미 꼬시기?」 숫자 (사용자 구성 2026-11-29):
#   ① 지금과 가장 비슷한 과거 폭락 — 폭락 바닥 때 '원인 지표'(10년 금리·브렌트유·달러 지수의 1년 변화 · 공포 지수 · S&P500 하락)를 같은 기준으로 견줌
#   ② 그 사례의 큰 반등 전부 — 확인일(그날까지 자료만) · 꼭대기 · 저점 깬 날의 지표 → 진짜 반등과 가짜 반등 때 상황
#   ③ 지금(마지막 거래일)의 같은 지표 → 진짜·가짜 어느 쪽 값에 가까운지 (지표마다)
#   ④ 대응 — 실패 반등 꼭대기 뒤 가장 깊은 하락 · 진짜 반등이었어도 확인일 뒤 한때 빠진 폭 · 원인이 풀린 날까지 기다렸을 때 놓친 몫 → 비중 셈
#   사용자 지시 2026-11-29 "현재 상황과 가장 비슷한 과거 사레에서 가짜 반등이 몇 번, 폭락 후 진짜 반등 어떤 상황 … 가짜 반등 사례에서 재폭락 전 어떤 상황
#   … 비교해봤을 때 현재 상황은 어떤쪽에 더 가까운지 … 간단한 대응 방법(어느 시기에, 비중 얼마나?)".
# CHANGELOG
#   v1.10 2026-11-29  sell_ladder
#   v1.9 2026-11-29  decay_example
#   v1.8 2026-11-29  nov23 · fake_top_from_low · break_to_later_low · sensitivity 0.25·0.35 · SYMS NVDA·IXIC
#   v1.7 2026-11-29  fake_after20 · fake_confirm_to_top
#   v1.6 2026-11-29  rate_after · fake_up_all · sensitivity · plan_total
#   v1.5 2026-11-29  FAILED_SIGNALS · failed_signals · CAUSE_EVENTS 2022-12-14
#   v1.4 2026-11-29  sizing.plan · waits.months_to_new_high · separate.vix_gap · separate.fake_drops_all
#   v1.3 2026-11-29  drivers.tnx_peak/trough · rally tnx_top/tnx_before_break · sizing.event_dip_worst_pct · weight_after_event_*
#   v1.2 2026-11-29  sizing.examples
#   v1.1 2026-11-29  drivers()·sim_drivers · separators · now_since_confirm · sizing weight_after_true_*  (build)
#   v1.0 2026-11-29  build · selftest. 하락 구간 = soxl_check.py v1.7 출력(episodes_soxl_check_v1.7_2026-11-27.json) · 큰 반등 판정 = market_check.py v1.3
#                    rallies() 를 그대로 옮김 (30% 문턱 · 새 저점 뒤에만 다음 반등). 자료 = calc/data (soxl-bandeung-2026-11-28 에서 복사 — 다시 받지 않음).
# ※ 연구·교육용 — 투자 권유가 아님. 앞날 자료 없음: '그날 지표'는 그날 종가까지의 값만 씀. 진짜/가짜(저점을 깼는지)와 '꼭대기 뒤 하락'은 그 뒤 결과로 따로 셈.
"""python3 gaejja_check.py [--selftest] → gaejja_check_<마지막 거래일>.json"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import logging
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
VERSION = "v1.18"
RALLY_UP = 0.30            # 큰 반등 = 그 구간의 그때까지 가장 낮은 종가보다 30% 넘게 (market_check v1.3 와 같음)
YEAR = 252                 # 1년 = 252 거래일
M1 = 21                    # 1개월
M3 = 63                    # 3개월
SYMS = {"NVDA": "NVDA", "^IXIC": "IDX_IXIC", "SOXL": "SOXL", "^SOX": "IDX_SOX", "^TNX": "IDX_TNX", "BZ=F": "BZ_F", "DX-Y.NYB": "DX-Y_NYB", "^VIX": "IDX_VIX", "^GSPC": "IDX_GSPC"}
NAMES = {"^TNX": "10년 국채 금리(%)", "BZ=F": "브렌트유(달러)", "DX-Y.NYB": "달러 지수", "^VIX": "공포 지수", "^GSPC": "S&P500", "^SOX": "반도체 지수", "SOXL": "SOXL"}
# 원인이 풀린 날 (research.md 2번 표 — 출처 확인한 날짜만 씀). SOXL 값 찾기에만 씀.
CAUSE_EVENTS = {
    "2020": [("2020-03-23", "연준 무제한 자산 매입 발표")],
    "2022": [("2022-11-02", "연준 '인상 속도 늦출 수 있다'"), ("2022-11-10", "10월 물가 예상보다 낮음"), ("2022-12-14", "실제로 0.5%포인트로 덜 올림")],
    "2025": [("2025-04-09", "관세 90일 유예")],
}

# v1.5 가짜 반등 안에서 나온 '좋은 신호' (research.md 2번 표) — 그날 샀다면 그 뒤 (그 폭락의 바닥까지) 가장 낮을 때
FAILED_SIGNALS = [("2022", "2022-07-27", "파월 '언젠가 인상 속도를 늦출 수 있다' (검색 요약 여러 곳)"), ("2022", "2022-08-10", "7월 물가 8.5% — 예상 8.7%보다 낮음")]

# v1.13 큰 반등마다 그 폭락의 '주요 악재'가 풀렸나 — 사건은 research.md 2·2-1번 표 (출처 확인한 것만) · 보는 때 = 반등 저점 ~ 확인일 뒤 5거래일
#   kind: main = 주요 악재를 누그러뜨리는 실제 정책·결정 · words = 말·좋은 숫자뿐 (결정은 반대) · side = 주요 악재가 아닌 다른 악재가 풀림 · none = 풀린 것 없음
#   (분류는 사람이 사건 표로 정함 — 결과를 본 뒤 고른 것이라 표본 9번의 '설명'이지 검증된 신호가 아님)
CAUSE_CHECK = {
    ("2020", "2020-03-20"): ("코로나 공황 · 돈이 마름", "main", "03-23 연준 '필요한 만큼' 자산 매입 → 다음 날 확인"),
    ("2022", "2022-01-27"): ("물가 · 금리 인상", "none", "첫 인상(03-16) 전 · 풀린 것 없음"),
    ("2022", "2022-03-14"): ("물가 · 금리 인상", "none", "확인일 03-16 = 첫 금리 인상 날 (악재가 예정대로 나옴)"),
    ("2022", "2022-05-24"): ("물가 · 금리 인상", "none", "풀린 것 없음 → 06-10 5월 물가 8.6% 날 저점 깸"),
    ("2022", "2022-07-01"): ("물가 · 금리 인상", "words", "07-27 '늦출 수 있다' 말 · 08-10 물가 예상보다 낮음 → 09-21 또 +0.75%p 날 저점 깸"),
    ("2022", "2022-10-14"): ("물가 · 금리 인상 (바닥 직전 10-13 물가 · 10-07 수출 규제)", "main", "10-21 인상 폭 줄이는 논의 보도 → 11-02 늦출 수 있다 → 12-14 그다음 결정이 보도대로 덜 올림"),
    ("2025", "2024-08-07"): ("엔 캐리 청산 급락 · AI 수요 의구심", "none", "풀린 것 없음 → 09-03 AI 투자 의구심 급락 뒤 09-06 저점 깸"),
    ("2025", "2024-09-06"): ("AI 수요 의구심 (바닥 직전 09-03 급락)", "side", "09-18 연준 0.5%p 인하 (금리는 이 폭락의 주요 악재 아님) → 2025-01-27 딥시크 충격 날 저점 깸"),
    ("2025", "2025-04-08"): ("관세 (바닥 직전 4월 급락 — 그 전엔 AI 수요 의구심)", "main", "04-09 관세 90일 유예 발표 → 같은 날 확인"),
    ("now", "2026-10-22"): ("금리 인상 · 유가(이란 전쟁) · AI 투자 의구심", "words", "확인일 10-28 = 연준 동결 날 — 더 올리자는 반대 2표 · '쉬어 간 동결' 분석 → 10-30 저점 깸"),
}
# v1.13 지금 주요 악재 셋 (research.md 3·3-2번) — 상태는 사람이 사건 표로 정함 · 숫자는 계산 출력
NOW_BAD = [("AI 투자 의심 (바닥 직전 — 11-20 반도체 지수 −10.7%, 계산 nov23)", "안 풀림", "11-05 반도체 지수 −12.2% · 11-12 엔비디아 최고경영자 사임 · 다음 확인 12-09 브로드컴 · 12-17 마이크론 실적 (과거 세 번은 정책으로 풀림 — 회사 숫자로 풀린 사례는 비교에 없음)"),
           ("금리 인상 (바탕)", "안 풀림", "9월 인상 · 10월 동결(반대 2) · 12월 인상 확률 95% 넘게 · 다음 확인 12-09 → 2027-01-27"),
           ("유가 · 이란 전쟁 (바탕)", "안 풀림 — 유가는 1년 꼭대기보다 내려왔지만 1년 전보다 여전히 비싸고, 11-23 뒤 다시 오름 (숫자 = now.state_last · since_confirm)", "협상 중(카타르·오만·파키스탄 중재) · 일정 없음"),
]

logging.basicConfig(level=logging.INFO, format="%(message)s")


def log(stage, level=logging.INFO, **kv):
    logging.log(level, f"[{stage}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()))


def load(sym: str) -> dict[str, float]:
    p = HERE / "data" / f"{SYMS[sym]}.csv"
    if not p.is_file():
        raise SystemExit(f"[LOAD] {p} 없음 — soxl-bandeung-2026-11-28/calc/data 에서 복사할 것")
    rows = [(r["date"], float(r["close"])) for r in csv.DictReader(p.open(encoding="utf-8")) if r.get("close")]
    dates = [d for d, _ in rows]
    if len(set(dates)) != len(dates):
        log("CHECK", logging.WARNING, sym=sym, problem="같은 날짜 두 번", n=len(dates) - len(set(dates)))
    bad = [d for d, c in rows if not (c > 0)]
    if bad:
        log("CHECK", logging.WARNING, sym=sym, problem="0 이하 값", first=bad[0], n=len(bad))
    log("LOAD", sym=sym, rows=len(rows), first=rows[0][0], last=rows[-1][0], source=p.name)
    return dict(rows)


def rallies(dates, C, start, end, up=RALLY_UP):
    """market_check.py v1.3 rallies() 그대로 (selftest 로 같은 결과 확인)."""
    out, low_i, armed = [], start, True
    for k in range(start, end + 1):
        if C[k] < C[low_i]:
            low_i, armed = k, True
            if out and out[-1]["broken"] is None:
                out[-1]["broken"] = dates[k]
        elif armed and C[k] >= C[low_i] * (1 + up):
            out.append({"low_date": dates[low_i], "low": round(C[low_i], 2), "confirm_date": dates[k],
                        "confirm_gain_pct": round((C[k] / C[low_i] - 1) * 100, 1), "broken": None, "_low_i": low_i, "_k": k})
            armed = False
    for r in out:
        stop = dates.index(r["broken"]) if r["broken"] else end
        top_i = max(range(r["_k"], stop + 1), key=lambda k: C[k])
        r["top_date"], r["top_gain_pct"] = dates[top_i], round((C[top_i] / C[r["_low_i"]] - 1) * 100, 1)
        if r["broken"]:
            b = dates.index(r["broken"])
            r["days_to_break"] = b - r["_low_i"]
            later = min(range(top_i, end + 1), key=lambda k: C[k])
            r["later_low_date"], r["top_to_later_low_pct"] = dates[later], round((C[later] / C[top_i] - 1) * 100, 1)
        r["confirm_to_top_pct"] = round((C[top_i] / C[r["_k"]] - 1) * 100, 1)
        r["result"] = "가짜 (저점 깸)" if r["broken"] else "진짜 (끝까지 안 깸)"
        del r["_low_i"], r["_k"]
    return out


class Series:
    """한 지표의 날짜 → 값. at(day) = 그날까지 가장 가까운 지난 값 (앞날 값 안 씀)."""

    def __init__(self, sym, data):
        self.sym, self.d = sym, sorted(data)
        self.v = [data[x] for x in self.d]

    def idx(self, day):
        lo, hi = 0, len(self.d) - 1
        if day < self.d[0]:
            return None
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.d[mid] <= day:
                lo = mid
            else:
                hi = mid - 1
        return lo

    def at(self, day):
        i = self.idx(day)
        return None if i is None else self.v[i]

    def chg(self, day, n, kind="pct"):
        """그날 값과 n 거래일 앞 값의 변화 (pct = %, pp = 차이)."""
        i = self.idx(day)
        if i is None or i - n < 0:
            return None
        a, b = self.v[i - n], self.v[i]
        return round((b / a - 1) * 100, 1) if kind == "pct" else round(b - a, 2)

    def from_high(self, day, n=YEAR, kind="pct"):
        """그날까지 n 거래일 최고값보다 (pct = %, pp = 차이)."""
        i = self.idx(day)
        if i is None:
            return None
        hi = max(self.v[max(0, i - n + 1): i + 1])
        return round((self.v[i] / hi - 1) * 100, 1) if kind == "pct" else round(self.v[i] - hi, 2)

    def from_max(self, day, n):
        """그날까지 n 거래일 최고값 대비 % (공포 지수가 꼭대기에서 얼마나 내려왔나)."""
        return self.from_high(day, n, "pct")

    def vs_ma(self, day, n=200):
        i = self.idx(day)
        if i is None or i - n + 1 < 0:
            return None
        ma = sum(self.v[i - n + 1: i + 1]) / n
        return round((self.v[i] / ma - 1) * 100, 1)


def state(S: dict, day: str) -> dict:
    """그날(종가까지)의 원인 지표 — 앞날 자료 없음."""
    t, b, x, v, g, s = S["^TNX"], S["BZ=F"], S["DX-Y.NYB"], S["^VIX"], S["^GSPC"], S["^SOX"]
    return {
        "date": day,
        "tnx": t.at(day), "tnx_1y_pp": t.chg(day, YEAR, "pp"), "tnx_1m_pp": t.chg(day, M1, "pp"), "tnx_from_1y_high_pp": t.from_high(day, YEAR, "pp"),
        "brent": b.at(day), "brent_1y_pct": b.chg(day, YEAR), "brent_1m_pct": b.chg(day, M1), "brent_from_1y_high_pct": b.from_high(day),
        "dxy_1y_pct": x.chg(day, YEAR), "dxy_1m_pct": x.chg(day, M1), "dxy_from_1y_high_pct": x.from_high(day),
        "vix": v.at(day), "vix_from_3m_max_pct": v.from_max(day, M3),
        "spx_from_1y_high_pct": g.from_high(day), "sox_from_1y_high_pct": s.from_high(day), "sox_vs_200d_pct": s.vs_ma(day, 200),
    }


# 비슷한 정도 — 폭락 '원인' 쪽 지표만 (값의 방향이 같은가). 기준 = 지금. 지표마다 같은 방향이면 1점.
SIM_KEYS = [("tnx_1y_pp", "10년 금리 1년 변화", 0.25), ("brent_1y_pct", "브렌트유 1년 변화", 10.0),
            ("dxy_1y_pct", "달러 지수 1년 변화", 2.0), ("tnx_1m_pp", "10년 금리 1개월 변화", 0.10)]


def direction(x, band):
    if x is None:
        return None
    return "오름" if x > band else ("내림" if x < -band else "거의 그대로")


def similarity(now: dict, past: dict) -> dict:
    rows, score = [], 0
    for k, nm, band in SIM_KEYS:
        a, b = direction(now.get(k), band), direction(past.get(k), band)
        same = a is not None and a == b
        score += same
        rows.append({"key": k, "name": nm, "band": band, "now": now.get(k), "now_dir": a, "past": past.get(k), "past_dir": b, "same": same})
    return {"score": score, "of": len(SIM_KEYS), "rows": rows}


# 진짜 반등 vs 가짜 반등 견줌 지표 (확인일 그날까지) — 지금 값이 어느 쪽 범위에 드나
CMP_KEYS = [("tnx_1m_pp", "10년 금리 1개월 변화(%p)"), ("tnx_from_1y_high_pp", "10년 금리 1년 최고보다(%p)"),
            ("brent_1m_pct", "브렌트유 1개월 변화(%)"), ("dxy_1m_pct", "달러 지수 1개월 변화(%)"),
            ("dxy_from_1y_high_pct", "달러 지수 1년 최고보다(%)"), ("vix", "공포 지수"), ("vix_from_3m_max_pct", "공포 지수 3개월 꼭대기보다(%)")]


def closer(now_v, true_vals, fake_vals):
    """지금 값이 진짜 반등 값들의 범위·가짜 반등 값들의 범위 중 어디에 드나 — 둘 다/둘 다 아님이면 가까운 쪽 평균과의 거리."""
    if now_v is None or not true_vals or not fake_vals:
        return None
    tlo, thi, flo, fhi = min(true_vals), max(true_vals), min(fake_vals), max(fake_vals)
    in_t, in_f = tlo <= now_v <= thi, flo <= now_v <= fhi
    if in_t and not in_f:
        return "진짜 쪽"
    if in_f and not in_t:
        return "가짜 쪽"
    tm, fm = sum(true_vals) / len(true_vals), sum(fake_vals) / len(fake_vals)
    side = "진짜 쪽" if abs(now_v - tm) < abs(now_v - fm) else "가짜 쪽"
    return side + (" (두 범위에 다 듦)" if in_t and in_f else " (두 범위 밖 — 평균에 가까운 쪽)")


def drivers(S: dict, peak: str, trough: str) -> dict:
    """v1.1 폭락하는 동안(고점 → 바닥) 원인 지표 변화 + 그 사이 브렌트유 1년 변화의 가장 큰 값 (유가 충격)."""
    tn, br, dx = S["^TNX"], S["BZ=F"], S["DX-Y.NYB"]
    i0, i1 = br.idx(peak), br.idx(trough)
    return {"tnx_peak": tn.at(peak), "tnx_trough": tn.at(trough), "tnx_pp": round(tn.at(trough) - tn.at(peak), 2), "brent_pct": round((br.at(trough) / br.at(peak) - 1) * 100, 1),
            "dxy_pct": round((dx.at(trough) / dx.at(peak) - 1) * 100, 1),
            "brent_1y_max_pct": max(x for x in (br.chg(br.d[i], YEAR) for i in range(i0, i1 + 1)) if x is not None)}


DRV_KEYS = [("tnx_pp", "폭락하는 동안 10년 금리", 0.25), ("brent_pct", "폭락하는 동안 브렌트유", 10.0), ("dxy_pct", "폭락하는 동안 달러 지수", 2.0)]


def sim_drivers(now: dict, past: dict) -> dict:
    rows, score = [], 0
    for k, nm, band in DRV_KEYS:
        a, b = direction(now[k], band), direction(past[k], band)
        score += a == b
        rows.append({"key": k, "name": nm, "now": now[k], "now_dir": a, "past": past[k], "past_dir": b, "same": a == b})
    shock_now, shock_past = now["brent_1y_max_pct"] >= 50, past["brent_1y_max_pct"] >= 50      # 유가 충격 = 1년 변화가 +50% 넘은 적
    score += shock_now == shock_past
    rows.append({"key": "brent_1y_max_pct", "name": "그 사이 유가 1년 변화 +50% 넘은 적", "now": now["brent_1y_max_pct"], "past": past["brent_1y_max_pct"],
                 "same": shock_now == shock_past})
    return {"score": score, "of": len(DRV_KEYS) + 1, "rows": rows}


def build() -> dict:
    S = {sym: Series(sym, load(sym)) for sym in SYMS}
    soxl = S["SOXL"]
    D, C = soxl.d, soxl.v
    last = D[-1]
    eps_in = json.loads((HERE / "episodes_soxl_check_v1.7_2026-11-27.json").read_text("utf-8"))["episodes"]
    eps = []
    for e in eps_in:
        s, t = D.index(e["peak"]), D.index(e["trough"])
        end = D.index(e["recovered"]) if e.get("recovered") else len(D) - 1
        R = rallies(D, C, s, end)
        for r in R:                                         # 반등마다 확인일·꼭대기·(깬 날 앞날) 지표
            r["state_confirm"] = state(S, r["confirm_date"])
            r["state_top"] = state(S, r["top_date"])
            r["low_from_1y_high_pct"] = soxl.from_high(r["low_date"])          # v1.11 시작 저점 깊이 (그날까지 1년 최고 종가 기준)
            if r["broken"]:
                bi = D.index(r["broken"])
                r["state_before_break"] = state(S, D[bi - 1])
                r["tnx_top_to_break_pp"] = round(S["^TNX"].at(D[bi - 1]) - S["^TNX"].at(r["top_date"]), 2)
                r["tnx_top"], r["tnx_before_break"] = S["^TNX"].at(r["top_date"]), S["^TNX"].at(D[bi - 1])     # v1.3
                r["brent_top_to_break_pct"] = round((S["BZ=F"].at(D[bi - 1]) / S["BZ=F"].at(r["top_date"]) - 1) * 100, 1)
                r["dxy_top_to_break_pct"] = round((S["DX-Y.NYB"].at(D[bi - 1]) / S["DX-Y.NYB"].at(r["top_date"]) - 1) * 100, 1)
                r["vix_top_to_break"] = round(S["^VIX"].at(D[bi - 1]) - S["^VIX"].at(r["top_date"]), 2)
            else:                                           # 진짜 반등: 확인일 뒤 한때 가장 낮은 종가 (확인일 종가보다 몇 %) · 그 날
                ci = D.index(r["confirm_date"])
                stop = D.index(r["top_date"])
                mi = min(range(ci, stop + 1), key=lambda k: C[k])
                r["after_confirm_min_date"], r["after_confirm_min_pct"] = D[mi], round((C[mi] / C[ci] - 1) * 100, 1)
        tag = e["peak"][:4] if e["peak"][:4] != "2021" else "2022"
        tag = "2025" if e["peak"].startswith("2024") else tag
        tag = "now" if e["ongoing"] else tag
        eps.append({"tag": tag, "peak": e["peak"], "trough": e["trough"], "end": D[end], "ongoing": e["ongoing"], "dd_pct": e["dd"],
                    "months_to_trough": round((dt.date.fromisoformat(e["trough"]) - dt.date.fromisoformat(e["peak"])).days / 30.44, 1),
                    "sox_dd_pct": round((min(S["^SOX"].v[S["^SOX"].idx(e["peak"]): S["^SOX"].idx(e["trough"]) + 1]) / S["^SOX"].at(e["peak"]) - 1) * 100, 1),
                    "state_trough": state(S, e["trough"]), "drivers": drivers(S, e["peak"], e["trough"]), "rallies": R,
                    "n_rallies": len(R), "n_fake": sum(1 for r in R if r["broken"]), "n_true": sum(1 for r in R if not r["broken"])})
        log("EPISODE", tag=tag, peak=e["peak"], trough=e["trough"], dd=e["dd"], months=eps[-1]["months_to_trough"], rallies=len(R),
            fake=eps[-1]["n_fake"], sox_dd=eps[-1]["sox_dd_pct"])

    now_ep = next(e for e in eps if e["ongoing"])
    now_state = state(S, last)
    trough_now = now_ep["state_trough"]
    # ① 비슷한 정도: 지금 폭락 바닥(11-20) 지표 vs 과거 폭락 바닥 지표 — 같은 방향 지표 수
    sim = {}
    for e in eps:
        if e["ongoing"]:
            continue
        sim[e["tag"]] = similarity(trough_now, e["state_trough"])
        log("SIMILAR", past=e["tag"], score=f"{sim[e['tag']]['score']}/{sim[e['tag']]['of']}",
            dirs=" ".join(f"{r['name']}:{r['past_dir']}" for r in sim[e["tag"]]["rows"]))
    sim_d = {e["tag"]: sim_drivers(now_ep["drivers"], e["drivers"]) for e in eps if not e["ongoing"]}      # v1.1 원인 방향 (앞 셈)
    for k, v in sim_d.items():
        log("SIMILAR", basis="폭락하는 동안", past=k, score=f"{v['score']}/{v['of']}", dirs=" ".join(f"{r['name']}:{r.get('past_dir', r['past'])}" for r in v["rows"]))
    log("SIMILAR", basis="폭락하는 동안", now=" ".join(f"{r['name']}:{r.get('now_dir', r['now'])}" for r in next(iter(sim_d.values()))["rows"]))
    best = max(sim_d, key=lambda k: sim_d[k]["score"])
    log("SIMILAR", now_dirs=" ".join(f"{r['name']}:{r['now_dir']}" for r in sim[best]["rows"]), best=best)

    # ② 가장 비슷한 사례의 진짜·가짜 반등 확인일 지표 ↔ ③ 지금 반등 확인일(11-23)·마지막 거래일
    bep = next(e for e in eps if e["tag"] == best)
    T = [r["state_confirm"] for r in bep["rallies"] if not r["broken"]]
    F = [r["state_confirm"] for r in bep["rallies"] if r["broken"]]
    T_all = [r["state_confirm"] for e in eps if not e["ongoing"] for r in e["rallies"] if not r["broken"]]
    F_all = [r["state_confirm"] for e in eps if not e["ongoing"] for r in e["rallies"] if r["broken"]]
    now_rally = now_ep["rallies"][-1]
    cmp_rows = []
    for k, nm in CMP_KEYS:
        nv_c, nv_l = now_rally["state_confirm"].get(k), now_state.get(k)
        row = {"key": k, "name": nm,
               "best_true": [x.get(k) for x in T], "best_fake": [x.get(k) for x in F],
               "all_true": [x.get(k) for x in T_all], "all_fake": [x.get(k) for x in F_all],
               "now_confirm": nv_c, "now_last": nv_l,
               "side_best": closer(nv_l, [x.get(k) for x in T], [x.get(k) for x in F]),
               "side_all": closer(nv_l, [x.get(k) for x in T_all], [x.get(k) for x in F_all])}
        cmp_rows.append(row)
        log("COMPARE", key=k, now=nv_l, best_true=row["best_true"], best_fake=row["best_fake"], side_best=row["side_best"], side_all=row["side_all"])

    # ④ 대응 숫자
    fakes_all = [r for e in eps if not e["ongoing"] for r in e["rallies"] if r["broken"]]
    worst_after_fake = min(r["top_to_later_low_pct"] for r in fakes_all)
    worst_after_fake_best = min(r["top_to_later_low_pct"] for r in bep["rallies"] if r["broken"])
    trues = [(e["tag"], r) for e in eps if not e["ongoing"] for r in e["rallies"] if not r["broken"]]
    true_dip_worst = min(r["after_confirm_min_pct"] for _, r in trues)
    sizing = {"true_dip_worst_pct": true_dip_worst, "worst_after_fake_top_pct_all": worst_after_fake, "worst_after_fake_top_pct_best": worst_after_fake_best,
              "true_after_confirm_min": [{"tag": tg, "confirm": r["confirm_date"], "min_date": r["after_confirm_min_date"], "min_pct": r["after_confirm_min_pct"]} for tg, r in trues]}
    for cap in (3, 5, 10):                                   # 전체 투자금의 cap% 까지만 잃어도 될 때 SOXL 비중 (가장 깊은 하락 가정)
        sizing[f"weight_for_loss_{cap}pct"] = round(cap / abs(worst_after_fake) * 100, 1)
        sizing[f"weight_after_true_for_loss_{cap}pct"] = round(cap / abs(true_dip_worst) * 100, 1)     # v1.1 진짜 반등이었어도 한때 빠진 폭 기준
    # 원인이 풀린 날까지 기다렸다면: 바닥 → 그날 종가 (놓친 몫) · 그날 → 그 뒤 가장 낮은 종가(새 1년 최고가 전까지) · 그날 → 구간 끝(새 1년 최고가)
    waits = []
    for e in eps:
        for day, what in CAUSE_EVENTS.get(e["tag"], []):
            i, lo_i, end_i = soxl.idx(day), D.index(e["trough"]), D.index(e["end"])
            mi = min(range(i, end_i + 1), key=lambda k: C[k])
            waits.append({"tag": e["tag"], "event_date": day, "event": what, "soxl_close": round(C[i], 2),
                          "from_trough_pct": round((C[i] / C[lo_i] - 1) * 100, 1),
                          "after_event_min_date": D[mi], "after_event_min_pct": round((C[mi] / C[i] - 1) * 100, 1),
                          "event_to_new_high_pct": round((C[end_i] / C[i] - 1) * 100, 1), "new_high_date": e["end"],
                          "months_to_new_high": round((dt.date.fromisoformat(e["end"]) - dt.date.fromisoformat(day)).days / 30.44, 1)})
            log("WAIT", **{k: waits[-1][k] for k in ("tag", "event_date", "from_trough_pct", "after_event_min_pct", "event_to_new_high_pct")})
    sizing["waits"] = waits
    fs = []
    for tag, day, what in FAILED_SIGNALS:
        e = next(x for x in eps if x["tag"] == tag)
        i, tr = soxl.idx(day), D.index(e["trough"])
        mi = min(range(i, tr + 1), key=lambda k: C[k])
        fs.append({"date": day, "what": what, "soxl_close": round(C[i], 2), "later_min_date": D[mi], "later_min_pct": round((C[mi] / C[i] - 1) * 100, 1)})
        log("FAILED_SIGNAL", **{k: fs[-1][k] for k in ("date", "soxl_close", "later_min_date", "later_min_pct")})
    sizing["failed_signals"] = fs
    sizing["event_dip_worst_pct"] = min(w["after_event_min_pct"] for w in waits)          # v1.3 원인이 풀린 날 뒤 (새 1년 최고가까지) 가장 깊은 하락
    sizing["event_n"] = len(waits)
    for cap in (3, 5, 10):
        sizing[f"weight_after_event_for_loss_{cap}pct"] = round(cap / abs(sizing["event_dip_worst_pct"]) * 100, 1)
    log("SIZING", event_dip_worst=sizing["event_dip_worst_pct"], events=len(waits), w5_after_event=sizing["weight_after_event_for_loss_5pct"])
    ex = []                                                    # v1.2 비중 w% 에 하락 d% → 전체 투자금 w×d/100 % 줄어듦
    for w, d, why in ((5, worst_after_fake, "지금 5% · 가짜 반등 꼭대기 뒤 가장 깊은 하락"), (15, true_dip_worst, "늘린 뒤 15% · 진짜 반등이었어도 한때 가장 깊은 하락"),
                      (15, sizing["event_dip_worst_pct"], "늘린 뒤 15% · 원인이 풀린 날 뒤 가장 깊은 하락 (v1.3)"),
                      (15, worst_after_fake, "늘린 뒤 15% · 그것도 가짜였을 때"), (30, worst_after_fake, "30% · 가짜일 때")):
        ex.append({"weight_pct": w, "drop_pct": d, "total_loss_pct": round(w * d / 100, 1), "why": why})
        log("EXAMPLE", weight=w, drop=d, total_loss=ex[-1]["total_loss_pct"], why=why)
    sizing["examples"] = ex
    plan = {}                                                   # v1.4 한도 하나 = 잃어도 되는 돈 ÷ 과거 가짜 반등 최악 하락 (6번 전부)
    for budget in (5, 10):
        cap = round(budget / abs(worst_after_fake) * 100, 1)
        half = round(cap / 2, 1)
        plan[f"budget_{budget}"] = {"cap_pct": cap, "now_half_pct": half,
                                    "now_half_loss_pct": round(half * worst_after_fake / 100, 1), "cap_loss_pct": round(cap * worst_after_fake / 100, 1)}
        log("PLAN", budget=budget, cap=cap, now_half=half, half_loss=plan[f"budget_{budget}"]["now_half_loss_pct"], cap_loss=plan[f"budget_{budget}"]["cap_loss_pct"])
    sizing["plan"] = plan
    pt = {}                                                     # v1.6 다 잃는 경우까지 — 한도 = 잃어도 되는 돈 그대로 · 지금 = 그 절반
    for budget in (5, 10):
        half = budget / 2
        pt[f"budget_{budget}"] = {"cap_pct": budget, "now_half_pct": half, "half_loss_at_worst_pct": round(half * worst_after_fake / 100, 1)}
    sizing["plan_total"] = pt
    log("PLAN_TOTAL", **{k: f"cap {v['cap_pct']} half {v['now_half_pct']} worst {v['half_loss_at_worst_pct']}" for k, v in pt.items()})
    log("SIZING", worst_after_fake=worst_after_fake, worst_best=worst_after_fake_best, w3=sizing["weight_for_loss_3pct"],
        w5=sizing["weight_for_loss_5pct"], w10=sizing["weight_for_loss_10pct"],
        true_dips=" ".join(f"{t['tag']}:{t['min_pct']}" for t in sizing["true_after_confirm_min"]))

    # v1.1 진짜·가짜를 가른 것 (과거 셋 전부 · 확인일 그날 값)
    vt = [r["state_confirm"]["vix"] for _, r in trues]
    vf = [r["state_confirm"]["vix"] for r in fakes_all]
    vf_now = [r["state_confirm"]["vix"] for r in now_ep["rallies"] if r["broken"]]
    fk = [r for r in bep["rallies"] if r["broken"]]
    sep = {"vix_confirm_true": vt, "vix_confirm_fake_past": vf, "vix_confirm_fake_now_episode": vf_now,
           "vix_split_clean": min(vt) > max(vf), "vix_true_min": min(vt), "vix_fake_max": max(vf),
           "best_fake_top_to_break": [{"top": r["top_date"], "broken": r["broken"], "tnx_pp": r["tnx_top_to_break_pp"], "dxy_pct": r["dxy_top_to_break_pct"],
                                       "brent_pct": r["brent_top_to_break_pct"], "vix": r["vix_top_to_break"]} for r in fk],
           "best_fake_tnx_up": sum(1 for r in fk if r["tnx_top_to_break_pp"] > 0), "best_fake_dxy_up": sum(1 for r in fk if r["dxy_top_to_break_pct"] > 0),
           "best_fake_n": len(fk), "vix_gap": round(min(vt) - max(vf), 2),
           "fake_drops_all": [{"tag": e["tag"], "top": r["top_date"], "drop": r["top_to_later_low_pct"]} for e in eps if not e["ongoing"] for r in e["rallies"] if r["broken"]],
           "dxy_from_high_fake_all": [r["state_confirm"]["dxy_from_1y_high_pct"] for r in fakes_all],
           "dxy_from_high_true_all": [r["state_confirm"]["dxy_from_1y_high_pct"] for _, r in trues]}
    # v1.11 시작 저점 깊이 — 진짜 · 가짜 · 지금
    sep["depth"] = {"true": [{"tag": tg, "low": r["low_date"], "pct": r["low_from_1y_high_pct"]} for tg, r in trues],
                    "fake": [{"tag": e["tag"], "low": r["low_date"], "pct": r["low_from_1y_high_pct"]} for e in eps if not e["ongoing"] for r in e["rallies"] if r["broken"]],
                    "now": [{"low": r["low_date"], "pct": r["low_from_1y_high_pct"], "broken": r["broken"]} for r in now_ep["rallies"]]}
    log("DEPTH", true=" ".join(f"{x['tag']}:{x['low']}:{x['pct']}" for x in sep["depth"]["true"]),
        fake=" ".join(f"{x['tag']}:{x['low']}:{x['pct']}" for x in sep["depth"]["fake"]),
        now=" ".join(f"{x['low']}:{x['pct']}" for x in sep["depth"]["now"]))
    # v1.6 진짜 반등 확인 뒤 20거래일 금리·달러 · 가짜 6번 꼭대기→깬 날 앞날 금리·달러
    tn, dxs = S["^TNX"], S["DX-Y.NYB"]
    def after20(day, n=M1 - 1):
        i, j = tn.idx(day), dxs.idx(day)
        return {"tnx_pp": round(tn.v[min(i + n, len(tn.v) - 1)] - tn.v[i], 2), "dxy_pct": round((dxs.v[min(j + n, len(dxs.v) - 1)] / dxs.v[j] - 1) * 100, 1)}
    sep["true_after20"] = [{"tag": tg, "confirm": r["confirm_date"], **after20(r["confirm_date"])} for tg, r in trues]
    sep["true_after20_both_down"] = sum(1 for x in sep["true_after20"] if x["tnx_pp"] < 0 and x["dxy_pct"] < 0)
    sep["fake_top_to_break_all"] = [{"top": r["top_date"], "broken": r["broken"], "tnx_pp": r["tnx_top_to_break_pp"], "dxy_pct": r["dxy_top_to_break_pct"]} for r in fakes_all]
    sep["fake_both_up_all"] = sum(1 for r in fakes_all if r["tnx_top_to_break_pp"] > 0 and r["dxy_top_to_break_pct"] > 0)
    sep["fake_n_all"] = len(fakes_all)
    sep["fake_after20"] = [{"confirm": r["confirm_date"], **after20(r["confirm_date"])} for r in fakes_all]          # v1.7 같은 구간
    sep["fake_after20_both_down"] = sum(1 for x in sep["fake_after20"] if x["tnx_pp"] < 0 and x["dxy_pct"] < 0)
    sep["fake_after20_both_up"] = sum(1 for x in sep["fake_after20"] if x["tnx_pp"] > 0 and x["dxy_pct"] > 0)
    sep["fake_confirm_to_top"] = [r["confirm_to_top_pct"] for r in fakes_all]                                      # v1.7 확인 뒤 더 오른 꼭대기
    log("RATES", basis="큰 반등 확인 뒤 20거래일 (같은 구간)", fake_after20=[(x["tnx_pp"], x["dxy_pct"]) for x in sep["fake_after20"]],
        fake_both_down=f"{sep['fake_after20_both_down']}/{len(fakes_all)}", fake_both_up=f"{sep['fake_after20_both_up']}/{len(fakes_all)}",
        fake_confirm_to_top=sep["fake_confirm_to_top"])
    log("RATES", true_after20=[(x["tag"], x["tnx_pp"], x["dxy_pct"]) for x in sep["true_after20"]], true_both_down=f"{sep['true_after20_both_down']}/{len(trues)}",
        fake_both_up=f"{sep['fake_both_up_all']}/{len(fakes_all)}")
    sens = {}
    for up in (0.25, 0.30, 0.35, 0.40, 0.50):                              # v1.6 큰 반등 문턱을 바꿔도 2022 가짜·진짜 수
        rr = rallies(D, C, D.index(bep["peak"]), D.index(bep["end"]), up)
        allr = [x for e in eps if not e["ongoing"] for x in rallies(D, C, D.index(e["peak"]), D.index(e["end"]), up)]
        sens[str(up)] = {"best_fake": sum(1 for x in rr if x["broken"]), "best_n": len(rr), "all_fake": sum(1 for x in allr if x["broken"]), "all_n": len(allr)}
    sep["sensitivity"] = sens
    log("SENSITIVITY", **{f"up{k}": f"2022 {v['best_fake']}/{v['best_n']} · all {v['all_fake']}/{v['all_n']}" for k, v in sens.items()})
    # v1.8 가짜 반등 — 바닥보다 오른 폭 · 저점 깬 날 종가 → 그 뒤 가장 낮을 때
    ftl = [r["top_gain_pct"] for r in fakes_all]
    btl = []
    for e in eps:
        if e["ongoing"]:
            continue
        end_i = D.index(e["end"])
        for r in e["rallies"]:
            if r["broken"]:
                bi = D.index(r["broken"])
                li = min(range(bi, end_i + 1), key=lambda k: C[k])
                btl.append({"broken": r["broken"], "later_low": D[li], "drop_pct": round((C[li] / C[bi] - 1) * 100, 1)})
    sep["fake_top_from_low"] = ftl
    sep["fake_top_from_low_min"] = min(ftl)
    sep["break_to_later_low"] = btl
    # v1.12 저점 깬 날 → 다음 거래일 장 시작 값 (규칙 '다음 날 장 시작에 판다'의 값) — 과거 가짜 6번 + 이번 폭락 가짜 전부
    op = {}
    pth = HERE / "data" / "SOXL_ohlc.csv"
    for row in csv.DictReader(pth.open(encoding="utf-8")):
        op[row["date"]] = float(row["open"])
    bno = []
    for e in eps:
        for r in e["rallies"]:
            if r["broken"]:
                bi = D.index(r["broken"])
                if bi + 1 >= len(D) or D[bi + 1] not in op:
                    log("CHECK", logging.WARNING, problem="다음 날 시가 없음", broken=r["broken"])
                    continue
                nxt = D[bi + 1]
                after = C[bi + 1:]                                   # 판 날(다음 날) 뒤 가장 낮은 종가 — 지금까지
                bno.append({"tag": e["tag"], "broken": r["broken"], "break_close": round(C[bi], 2), "next": nxt, "next_open": op[nxt],
                            "next_open_vs_break_close_pct": round((op[nxt] / C[bi] - 1) * 100, 1),
                            "last_vs_next_open_pct": round((C[-1] / op[nxt] - 1) * 100, 1),
                            "min_close_after_vs_next_open_pct": round((min(after) / op[nxt] - 1) * 100, 1)})
    sep["break_next_open"] = bno
    log("BREAK_OPEN", rows=" ".join(f"{x['tag']}:{x['broken']}:{x['break_close']}->{x['next_open']}({x['next_open_vs_break_close_pct']}%)" for x in bno),
        src=pth.name)
    log("VIX_NOW_FAKES", vix=vf_now)
    log("FAKE_TOP", from_low=ftl, min=min(ftl), break_to_later=[x["drop_pct"] for x in btl])
    log("SEPARATE", vix_true=vt, vix_fake_max=max(vf), clean=sep["vix_split_clean"], fake_tnx_up=f"{sep['best_fake_tnx_up']}/{len(fk)}",
        fake_dxy_up=f"{sep['best_fake_dxy_up']}/{len(fk)}")
    nr = now_ep["rallies"][-1]
    since = {"from": nr["confirm_date"], "to": last,
             "tnx_pp": round(S["^TNX"].at(last) - S["^TNX"].at(nr["confirm_date"]), 2),
             "dxy_pct": round((S["DX-Y.NYB"].at(last) / S["DX-Y.NYB"].at(nr["confirm_date"]) - 1) * 100, 1),
             "brent_pct": round((S["BZ=F"].at(last) / S["BZ=F"].at(nr["confirm_date"]) - 1) * 100, 1),
             "vix": [S["^VIX"].at(nr["confirm_date"]), S["^VIX"].at(last)]}
    log("SINCE", **{k: since[k] for k in ("from", "to", "tnx_pp", "dxy_pct", "brent_pct", "vix")})
    nov = {}                                                      # v1.8 11-20 · 11-23 · 11-24 하루 변화
    for sym in ("NVDA", "^IXIC", "^SOX", "SOXL", "^TNX", "BZ=F", "DX-Y.NYB", "^VIX"):
        s = S[sym]
        row = {}
        for day in ("2026-11-20", "2026-11-23", "2026-11-24"):
            i = s.idx(day)
            if i is None or s.d[i] != day:
                continue
            a, b = s.v[i - 1], s.v[i]
            row[day] = {"close": b, "chg": round(b - a, 3) if sym in ("^TNX", "^VIX") else round((b / a - 1) * 100, 1)}
        nov[sym] = row
    log("NOV23", **{k: " ".join(f"{d[5:]}:{v['chg']}" for d, v in r.items()) for k, r in nov.items()})
    low_now = nr["low"]
    level = round(low_now * (1 + min(ftl) / 100), 2)
    ladder = [round(C[-1] + (level - C[-1]) * k / 3, 2) for k in (1, 2, 3)]          # v1.10 예시 — 셋으로 나눈 값
    ladder_pct = [round((x / C[-1] - 1) * 100, 1) for x in ladder]
    log("LADDER", last=round(C[-1], 2), ladder=ladder, ladder_pct=ladder_pct)
    log("LEVEL", now_low=low_now, fake_min_top_pct=min(ftl), price_level=level, confirm_close=round(soxl.at(nr["confirm_date"]), 2), last=round(C[-1], 2),
        last_to_level_pct=round((level / C[-1] - 1) * 100, 1))
    # v1.13 주요 악재가 풀렸나 — 진짜·가짜별 셈
    cc_rows = []
    for e in eps:
        for r in e["rallies"]:
            k = (e["tag"], r["low_date"])
            if k in CAUSE_CHECK:
                bad, kind, note = CAUSE_CHECK[k]
                cc_rows.append({"tag": e["tag"], "low": r["low_date"], "confirm": r["confirm_date"], "result": "가짜" if r["broken"] else ("진짜" if not e["ongoing"] else "지금"),
                                "broken": r["broken"], "main_bad": bad, "kind": kind, "note": note})
    past = [x for x in cc_rows if x["tag"] != "now"]
    cnt = lambda res, kd: sum(1 for x in past if x["result"] == res and x["kind"] == kd)
    sep["cause_check"] = {"rows": cc_rows,
                          "true_n": sum(1 for x in past if x["result"] == "진짜"), "true_main": cnt("진짜", "main"),
                          "fake_n": sum(1 for x in past if x["result"] == "가짜"), "fake_main": cnt("가짜", "main"),
                          "fake_words": cnt("가짜", "words"), "fake_side": cnt("가짜", "side"), "fake_none": cnt("가짜", "none"),
                          "now_bad": [{"bad": a, "state": b, "note": c} for a, b, c in NOW_BAD],
                          "note": "분류 = research.md 사건 표 · 결과를 본 뒤 정한 것 (표본 9번) — 검증된 신호 아님"}
    # v1.14 진짜 반등이 앞선 가짜 반등 꼭대기(없으면 폭락 전 최고가)를 처음 넘은 날
    tp = []
    for e in eps:
        if e["ongoing"]:
            continue
        fk_e = [r for r in e["rallies"] if r["broken"]]
        tr_e = [r for r in e["rallies"] if not r["broken"]]
        if not tr_e:
            continue
        r = tr_e[0]
        if fk_e:
            ref_d = [x for x in fk_e if x["low_date"] < r["low_date"]][-1]["top_date"]; what = "바로 앞 가짜 반등 꼭대기"   # 진짜 직전의 가짜 (2022 = 여름 08-04)
        else:
            ref_d = e["peak"]; what = "폭락 전 최고가"
        lvl = soxl.at(ref_d)
        li = D.index(r["low_date"])
        hit = next((k for k in range(li, len(D)) if C[k] > lvl), None)
        tp.append({"tag": e["tag"], "low": r["low_date"], "ref": what, "ref_date": ref_d, "ref_close": round(lvl, 2),
                   "pass_date": D[hit] if hit is not None else None, "pass_close": round(C[hit], 2) if hit is not None else None,
                   "peak_close": round(soxl.at(e["peak"]), 2), "back_to_peak": bool(hit is not None and C[hit] >= soxl.at(e["peak"]))})
    sep["true_pass"] = tp
    # v1.16 2022 기다림의 값: 큰 반등 확인일(10-25) → 그다음 결정(12-14) → 8월 4일 가짜 꼭대기 값을 넘은 날
    t22 = next((x for x in tp if x["tag"] == "2022"), None)
    if t22 and t22["pass_date"]:
        cdt, ddt, pdt = "2022-10-25", "2022-12-14", t22["pass_date"]
        sep["wait_2022"] = {"confirm": cdt, "decision": ddt, "pass": pdt,
                            "confirm_to_decision_pct": round((soxl.at(ddt) / soxl.at(cdt) - 1) * 100, 1),
                            "decision_to_pass_pct": round((soxl.at(pdt) / soxl.at(ddt) - 1) * 100, 1),
                            "confirm_to_pass_pct": round((soxl.at(pdt) / soxl.at(cdt) - 1) * 100, 1),       # v1.17
                            "fake_top_to_pass_months": round((dt.date.fromisoformat(pdt) - dt.date.fromisoformat(t22["ref_date"])).days / 30.44, 1)}
        log("WAIT_2022", **sep["wait_2022"])
    log("TRUE_PASS", rows=" | ".join(f"{x['tag']}: {x['ref']} {x['ref_date']} {x['ref_close']} → {x['pass_date']} {x['pass_close']} (폭락 전 최고 {x['peak_close']})" for x in tp))
    # v1.17 과거 가짜 반등에서 저점보다 '지금만큼' 오른 값에 샀다면 → 그 폭락의 바닥까지
    up_now = (C[-1] / now_ep["rallies"][-1]["low"] - 1) if now_ep["rallies"] else None
    bnl = []
    if up_now is not None:
        for e in eps:
            if e["ongoing"]:
                continue
            tr_i = D.index(e["trough"])
            for r in e["rallies"]:
                if r["broken"]:
                    buy = r["low"] * (1 + up_now)
                    bnl.append({"tag": e["tag"], "low": r["low_date"], "buy": round(buy, 2), "trough": e["trough"], "to_trough_pct": round((C[tr_i] / buy - 1) * 100, 1)})
    sep["buy_now_like"] = {"up_now_pct": round(up_now * 100, 1) if up_now is not None else None, "rows": bnl,
                           "min": min(x["to_trough_pct"] for x in bnl) if bnl else None, "max": max(x["to_trough_pct"] for x in bnl) if bnl else None}
    log("BUY_NOW_LIKE", up_now=sep["buy_now_like"]["up_now_pct"], rows=" ".join(f"{x['low']}:{x['to_trough_pct']}" for x in bnl),
        range=f"{sep['buy_now_like']['min']}~{sep['buy_now_like']['max']}")
    # v1.18 반등 저점마다 그 앞 30거래일 반도체 지수 하루 낙폭 큰 날 셋
    sx = S["^SOX"]
    wd = []
    for e in eps:
        for r in e["rallies"]:
            i = sx.idx(r["low_date"])
            days = [(sx.d[j], round((sx.v[j] / sx.v[j - 1] - 1) * 100, 1)) for j in range(max(1, i - 29), i + 1)]
            wd.append({"tag": e["tag"], "low": r["low_date"], "result": "가짜" if r["broken"] else ("진짜" if not e["ongoing"] else "지금"),
                       "worst": [{"date": a, "pct": b} for a, b in sorted(days, key=lambda x: x[1])[:3]]})
    sep["worst_days_before_low"] = wd
    log("WORST_DAYS", rows=" | ".join(f"{x['tag']} {x['low']}: " + ",".join(f"{w['date'][5:]} {w['pct']}" for w in x["worst"]) for x in wd))
    ccs = sep["cause_check"]
    log("CAUSE", true=f"{ccs['true_main']}/{ccs['true_n']} 주요 악재 풀림", fake=f"main {ccs['fake_main']}/{ccs['fake_n']} · words {ccs['fake_words']} · side {ccs['fake_side']} · none {ccs['fake_none']}",
        now=" | ".join(f"{a}={b}" for a, b, _ in NOW_BAD))
    for x in cc_rows:
        log("CAUSE", tag=x["tag"], low=x["low"], confirm=x["confirm"], result=x["result"], kind=x["kind"], note=x["note"][:60])
    now_info = {"last_date": last, "soxl_last": round(C[-1], 2), "rally_low": nr["low"], "rally_low_date": nr["low_date"],
                "rally_confirm": nr["confirm_date"], "last_vs_low_pct": round((C[-1] / nr["low"] - 1) * 100, 1),
                "last_vs_confirm_pct": round((C[-1] / soxl.at(nr["confirm_date"]) - 1) * 100, 1),
                "soxl_from_1y_high_pct": soxl.from_high(last), "state_last": now_state, "since_confirm": since,
                "nov23": nov, "fake_min_top_level": level, "sell_ladder": ladder, "sell_ladder_pct": ladder_pct, "last_to_level_pct": round((level / C[-1] - 1) * 100, 1)}
    log("NOW", **{k: now_info[k] for k in ("last_date", "soxl_last", "last_vs_low_pct", "last_vs_confirm_pct", "soxl_from_1y_high_pct")})
    down = -0.10                                                   # v1.9 값 깎임 예 — 계산식만 (자료 아님)
    back = 1 / (1 + down) - 1                                      # 지수가 제자리로 오려면 오를 폭
    lev = (1 + 3 * down) * (1 + 3 * back) - 1                      # 세 배 상품: 이틀 뒤
    decay = {"index_down_pct": round(down * 100, 1), "index_back_pct": round(back * 100, 1), "lev_down_pct": round(3 * down * 100, 1),
             "lev_up_pct": round(3 * back * 100, 1), "lev_after_pct": round(lev * 100, 1)}
    log("DECAY", **decay)
    return {"tool": f"gaejja_check.py {VERSION}", "decay_example": decay, "made": dt.datetime.now().isoformat(timespec="seconds"), "last_date": last,
            "source": "Yahoo Finance 일별 종가 (calc/data — soxl-bandeung-2026-11-28 에서 복사) · 하락 구간 = soxl_check.py v1.7",
            "rules": {"rally_up": RALLY_UP, "year_days": YEAR, "sim_keys": SIM_KEYS, "cmp_keys": CMP_KEYS,
                      "note": "그날 지표 = 그날 종가까지 · 진짜 = 반등 시작 저점을 구간 끝(새 1년 최고가)까지 안 깸 · 가짜 = 깸 · 지금 반등의 '안 깸'은 아직 모름"},
            "episodes": eps, "similar": {"best": best, "basis": "폭락하는 동안 원인 지표 방향 (v1.1)", "by_drivers": sim_d,
                                         "by_trough_1y": sim, "now_trough_state": trough_now},
            "separate": sep,
            "compare": cmp_rows, "sizing": sizing, "now": now_info}


def selftest() -> int:
    ok = True

    def check(name, cond):
        nonlocal ok
        ok &= bool(cond)
        print(("PASS " if cond else "FAIL ") + name)
    d = [f"d{i:02d}" for i in range(12)]
    c = [100, 50, 66, 70, 45, 60, 40, 55, 62, 80, 90, 95]       # 50→66(+32%) 반등 → 45 깸 · 45→60(+33%) → 40 깸 · 40→55(+37.5%) 안 깸
    R = rallies(d, c, 0, 11)
    check("반등 셋 · 앞 둘 가짜 · 셋째 진짜", [r["result"][:2] for r in R] == ["가짜", "가짜", "진짜"])
    check("30% 문턱 (50 → 64 는 아님)", [r["confirm_date"] for r in rallies(d[:3], [100, 50, 64], 0, 2)] == [])
    s = Series("X", {"2020-01-01": 1.0, "2020-01-02": 2.0, "2020-01-03": 4.0})
    check("앞날 값 안 씀 (그 전 가장 가까운 값)", s.at("2020-01-02") == 2.0 and s.at("2020-01-02T") == 2.0 and s.at("2019-12-31") is None)
    check("방향 띠", direction(0.3, 0.25) == "오름" and direction(-0.1, 0.25) == "거의 그대로" and direction(-0.5, 0.25) == "내림")
    check("범위 판정", closer(5, [4, 6], [10, 12]) == "진짜 쪽" and closer(11, [4, 6], [10, 12]) == "가짜 쪽")
    print("selftest:", "OK" if ok else "FAIL")
    return 0 if ok else 1


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="SOXL 가짜 반등 편 숫자")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args(argv)
    if a.selftest:
        return selftest()
    t0 = dt.datetime.now()
    out = build()
    p = HERE / f"gaejja_check_{out['last_date']}.json"
    p.write_text(json.dumps(out, ensure_ascii=False, indent=1), "utf-8")
    log("WRITE", file=p.name, seconds=round((dt.datetime.now() - t0).total_seconds(), 2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
