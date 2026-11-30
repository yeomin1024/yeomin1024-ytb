#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.3 — 2026-11-30 — 대본 v1.4: 수건 유연제 = 한국소비자원 '유연제 처리 세탁물은 흡수 성능이 떨어지는 경향 · 표준량보다 많으면 흡수 저하·끈적'(SOFTENER_TOWEL) → '수건엔 줄여도'(⚖️ — 금지 근거는 없음 · LG 는 타올 올 눕는 것을 줄여 준다고도 함)
# (v1.2 — 2026-11-30 — 대본 v1.3: 냄새 밴 수건 = 삶음 또는 타월 코스(삼성) · 예약 세탁 = 집에 있을 때 끝나게(SCHEDULE — ⚖️ Claude) · 첫째 = 건조대에 말린 뒤(LG '건조대 등')
# (v1.1 — 2026-11-30 — 대본 v1.1: 이미 밴 냄새 = 삶음 코스(REMEDY — LG·삼성, 반론 1회차 상) · 유연제 = '많으면 쌓여 냄새'(먼저 투입 설명은 대본에서 뺌) · 둘째 습관 = '세탁기 안에 오래 둠'(삼성 원문)
# (v1.0 — 2026-11-30 — 새로 (사용자 지시 2026-11-30 "그래 대본 만들어봐" — 앞 대화 "수건 쉰내 날 수 밖에 없는 행동 ~가지 는 어때"
#   · 근거 판단 shopping/result/next_topic/viewer_wants_pick.md 2번 · 한국 근거만 — 사용자 지시 "해외 근거 찾지말고").
#   이 편은 계산이 없다 — 대본의 '습관 네 가지'와 각 습관의 제조사 안내(LG전자·삼성전자 고객지원) 출처를 한곳에 두고,
#   대본 말(say)이 출처 수와 같은지 자체 시험으로 지킨다 (CLAUDE.md '숫자는 계산 코드 출력만').
#   출처 = 웹 검색 발췌 (이 환경에선 페이지 읽기 도구가 DNS 실패) → 업로드 전 원문 확인.
#   통세척(월 1회 · LG 6개월 넘으면 연속 3회)은 세탁조 편과 겹쳐 대본에서 뺌 — 설명란에만.
# ※ 연구·교육용 — 구매 권유가 아니다.
"""python3 calc/towel_facts.py [--json] [--selftest]"""
import argparse
import json
import logging
import sys
from datetime import datetime, timezone

VERSION = "v1.3"
LOG = logging.getLogger("towel_facts")
HABITS = [
    {"key": "wet_in_basket", "say": "쓰고 난 젖은 수건을 빨래통에 바로 넣기",
     "why": "젖은 채 오래 두면 미생물이 빠르게 늘어 냄새 — 빨래통에 바로 넣지 말고 건조대에서 습기를 없앤 뒤 세탁하거나 즉시 세탁",
     "brand": "LG전자", "urls": ["https://www.lge.co.kr/support/solutions-20153215841168", "https://www.lge.co.kr/story/newsroom/172740"]},
    {"key": "late_unload", "say": "다 빤 빨래를 세탁기 안에 오래 두기",
     "why": "세탁 종료 뒤 바로 꺼내 건조하지 않고 젖은 채 오래 두면 남은 습기로 곰팡이 → 건조 뒤에도 냄새",
     "brand": "삼성전자서비스", "urls": ["https://www.samsungsvc.co.kr/solution/38142", "https://www.samsungsvc.co.kr/solution/41381"]},
    {"key": "too_much_detergent", "say": "세제를 넉넉히 넣기",
     "why": "적정량 이상이면 녹지 않은 세제·유연제가 쌓여 냄새의 원인 · 옷감에도 세제가 남고 세탁통 오염",
     "brand": "LG전자", "urls": ["https://www.lge.co.kr/support/solutions-1779667", "https://www.lge.co.kr/support/solutions-1779899"]},
    {"key": "softener_over_max", "say": "섬유유연제를 칸의 최대 표시선(MAX) 넘게 붓기",
     "why": "LG: Max선 이상이면 마지막 헹굼 전에 먼저 투입될 수 있음 · Max선 아래로 · 삼성: 유연제 기준선(MAX) 이하 · 과도하면 열로 쾌쾌한 냄새",
     "brand": "LG전자·삼성전자서비스", "urls": ["https://www.lge.co.kr/support/solutions-1779667", "https://www.samsungsvc.co.kr/solution/38604", "https://www.samsungsvc.co.kr/solution/25091"]},
]
REMEDY = {"say": "이미 냄새가 밴 수건은 따로 모아 삶음 코스나 타월 코스로 (수건 세탁 표시는 설명란)",
          "why": "LG: 땀·물기를 닦은 수건은 삶은 뒤 세탁(알뜰삶음) · 삼성: 수건은 타월 코스나 삶음 코스로 · ⚖️ '세탁 표시를 보고' = Claude (삶으면 안 되는 수건 — 반론 대비)",
          "urls": ["https://www.lge.co.kr/support/solutions-20153215841168", "https://www.samsungsvc.co.kr/solution/38142"]}
SOFTENER_TOWEL = {"say": "한국소비자원은 흡수력도 떨어질 수 있다고 하니, 수건엔 줄여도",
                  "why": "한국소비자원 카드뉴스: 유연제 처리 세탁물은 땀·물 흡수 성능이 떨어지는 경향 · 표준 사용량보다 많이 쓰면 흡수 성능 저하·끈적 · LG: 타올 올이 눕는 것을 유연제가 줄여 줌 → '쓰지 마라' 근거는 없음 · ⚖️ '줄여도 되고요' = Claude (반론 2·4회차)",
                  "urls": ["https://www.kca.go.kr/smartconsumer/sub.do?menukey=7714&mode=view&no=1002562186", "https://www.lge.co.kr/upload/PDF/DFZ/22564/1104080853_MFL48165927.pdf"]}
SCHEDULE = {"say": "예약 세탁이라면 집에 있을 때 끝나도록", "why": "⚖️ Claude — 삼성 '세탁 종료 후 바로 건조'를 출근하는 집에서 지키는 방법 (반론 3회차). 시간 기준 숫자는 제조사 안내에 없음"}
NOT_IN_SCRIPT = {
    "tub_clean": {"value": {"per_month": 1, "lg_catchup_runs": 3, "lg_catchup_after_months": 6},
                  "note": "월 1회 통세척(LG·삼성) · LG: 6개월 넘게 안 했으면 연속 3회 — 세탁조 편과 겹쳐 대본엔 안 씀 (설명란)",
                  "urls": ["https://www.lge.co.kr/support/solutions-1430889036106", "https://www.lge.co.kr/support/solutions-1430888637954"]},
    "towel_course": {"value": "수건은 타월·삶음 코스로 따로 · 끝나면 문 열어 환기", "urls": ["https://www.samsungsvc.co.kr/solution/38142"]},
}
CHECKED = "2026-11-30 웹 검색 발췌 — ⚠️ 업로드 전 원문 확인 (이 환경에선 페이지 읽기 도구가 DNS 실패)"
KOR_NUM = {1: "한", 2: "두", 3: "세", 4: "네", 5: "다섯"}


def compute():
    n = len(HABITS)
    return {"habits": n, "say": {"count": f"{KOR_NUM[n]} 가지", "ordinals": ["첫째", "둘째", "셋째", "넷째", "다섯째"][:n]}}


def log(stage, **kv):
    LOG.info("[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
             " ".join(f"{k}={json.dumps(v, ensure_ascii=False)}" for k, v in kv.items()))


def selftest():
    o = compute()
    assert o["habits"] == 4 and o["say"]["count"] == "네 가지", o
    assert all(h["urls"] and h["brand"] for h in HABITS) and REMEDY["urls"]
    print("[SELFTEST] ok —", o["say"]["count"], "·", " / ".join(h["say"] for h in HABITS))


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    if a.selftest:
        selftest()
        return 0
    o = compute()
    log("RESULT", tool=f"towel_facts.py {VERSION}", say=o["say"], brands=[h["brand"] for h in HABITS], checked=CHECKED)
    if a.json:
        print(json.dumps({"version": VERSION, "habits": HABITS, "remedy": REMEDY, "not_in_script": NOT_IN_SCRIPT, "checked": CHECKED, **o}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
