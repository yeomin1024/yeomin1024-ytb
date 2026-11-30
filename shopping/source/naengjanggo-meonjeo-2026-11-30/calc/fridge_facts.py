#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.4 — 2026-11-30 — 대본 v1.4: '1도 낮추기' → '한 단계 더 차갑게'(다이얼 냉장고 — 페르소나 4회차) · adjust_step_c 는 안 씀
# (v1.3 — 2026-11-30 — 대본 v1.3: '5도가 넘으면 설정을 1도 낮추거나' — 1도 = adjust_step_c (⚖️ Claude 판단 — 국내 디지털 냉장고 설정 단위, 출처 숫자 아님)
# (v1.2 — 2026-11-30 — 대본 v1.2: 식약처 숫자 = 보관 기준 '냉장 식품 5도 이하'(say.kr_keep) — 설정 4도는 대본에서 뺌(페르소나 2회차: 5도로 아는 사람과 헷갈림)
# (v1.1 — 2026-11-30 — 대본 v1.1: 영국 평균 7도 줄을 대본에서 뺌(페르소나 1회차 — 우리 집과 상관없게 들림·실측 평균 vs 권장 기준은 짝이 안 맞음) · 냉장고 온도계 출처(thermometer) 더함
# (v1.0 — 2026-11-30 — 새로 (사용자 지시 2026-11-30 "1번 냉장고로 쇼츠 대본 만들어줘" — 후보 shopping/result/next_topic/aha_topic_pick.md 1번).
#   이 편은 계산이 거의 없다 — 대본 숫자(영국 평균 7도 · 식약처 설정 4도 이하 · 보관 5도 이하 · 용량 70% · 국내 실측 문 칸 평균)의
#   출처를 한곳에 두고, 대본 말(say)이 출처 값과 같은지 자체 시험으로 지킨다 (CLAUDE.md '숫자는 계산 코드 출력만').
#   출처 = 웹 검색 발췌 (이 환경에선 원문 페이지가 안 열림 — DNS) → 업로드 전 원문 확인.
# ※ 연구·교육용 — 구매 권유·식품 안전 진단이 아니다.
"""python3 calc/fridge_facts.py [--json] [--selftest]"""
import argparse
import json
import logging
import sys
from datetime import datetime, timezone

VERSION = "v1.4"
LOG = logging.getLogger("fridge_facts")
SOURCES = {
    "eat_first": {"value": "냉장고에 먼저 먹어야 할 음식만 모으는 자리(칸·바구니)를 따로 두고, 식구들이 거기부터 먹게 함",
                  "note": "Which? '10 tips for reducing food waste at home' (2021-01 — 지속가능 생활 저자 Jen Gale 인용) · Love Food Hate Waste(WRAP 캠페인) 'eat me first' — 냉장고 앞쪽에 두어 보이게",
                  "urls": ["https://www.which.co.uk/news/article/10-tips-for-reducing-food-waste-at-home-azqAL1t50fes",
                           "https://lovefoodhatewaste.com/article/learn-how-store-your-food"]},
    "uk_avg_c": {"value": 7, "note": "⚠ 대본 v1.1 부터 안 씀 (설명란 참고용) — WRAP(영국 음식물 쓰레기 줄이기 단체) 'Chill the fridge out' 캠페인 — 영국 가정 냉장고 평균 약 7℃ · 권장 5℃ 아래(0~5℃, 영국 식품기준청)",
                 "urls": ["https://lovefoodhatewaste.com/article/chill-fridge-out",
                          "https://huffingtonpost.co.uk/entry/half-of-people-dont-know-the-correct-temperature-for-their-fridge-do-you_uk_5bc4b28fe4b0bd9ed55c8937"]},
    "kr_set_max_c": {"value": 4, "note": "⚠ 대본 v1.2 부터 안 씀 — 식약처 '소비기한 도입에 따른 올바른 식품 보관방법(소비자편)' — 냉장은 4℃ 이하로 설정 · 냉장고 용량 70% 이하",
                     "urls": ["https://www.foodsafetykorea.go.kr/portal/board/boardDetail.do?menu_no=2873&bbs_no=bbs109&ntctxt_no=1098866&menu_grp=MENU_NEW05"]},
    "kr_fill_pct": {"value": 70, "note": "같은 식약처 자료 — 냉장고 용량의 70% 이하로 보관",
                    "urls": ["https://www.foodsafetykorea.go.kr/portal/board/boardDetail.do?menu_no=2873&bbs_no=bbs109&ntctxt_no=1098866&menu_grp=MENU_NEW05"]},
    "kr_keep_max_c": {"value": 5, "note": "식약처 식중독 예방 6대 수칙 — 냉장식품 5℃ 이하 · 냉동식품 -18℃ 이하 (대본 v1.2 = 이 숫자만 — 널리 알려진 기준)",
                      "urls": ["https://www.foodsafetykorea.go.kr/portal/board/boardDetail.do?menu_no=3120&bbs_no=bbs001&ntctxt_no=1094593"]},
    "kr_measured": {"value": {"homes": 25, "door_c": 5.06, "wall_c": 4.18, "inner_box_c": 3.41, "max_gap_c": 2.18},
                    "note": "한국식품위생안전성학회지 38권 5호(2023) '가정용 식품 냉장고와 냉동고의 내부 온도 분포 실태 조사' — 국내 25가구 · 문 보관 칸이 가장 따뜻 · 위치별 최대 차 2.18℃",
                    "urls": ["https://koreascience.kr/article/JAKO202332472161643.page?lang=ko"]},
    "display_is_target": {"value": "표시창 온도 = 맞춰 둔(목표) 온도 — 실제 안 온도는 식품 양·사용 환경에 따라 다름",
                          "note": "LG전자 고객지원 (처음 설치 때 냉장실 3℃ · 권장 냉장 3℃) · 삼성전자서비스 (냉장실 표준 2~3℃)",
                          "urls": ["https://www.lge.co.kr/support/solutions-20150459191685", "https://www.samsungsvc.co.kr/solution/41267"]},
    "thermometer": {"value": "표시창(다이얼)이 실제 온도를 늘 보여 주지는 않으니 냉장고 온도계로 확인",
                    "note": "영국 식품기준청(FSA) 안내 (검색 발췌) · 국내 제조사도 표시창 = 목표 온도 (display_is_target)",
                    "urls": ["https://www.food.gov.uk/safety-hygiene/chilling"]},
    "adjust_step_c": {"value": 1, "note": "⚠ 대본 v1.4 부터 안 씀 ('한 단계 더 차갑게') — ⚖️ Claude 판단 — 온도계가 5℃ 를 넘으면 설정을 한 단계(국내 디지털 냉장고는 1℃ 단위) 낮춤 · 제조사 권장 냉장 2~3℃(삼성)·3℃(LG) 안에서"},
    "checked": "2026-11-30 웹 검색 발췌 — ⚠️ 업로드 전 원문 확인 (이 환경에선 페이지 읽기 도구가 DNS 실패)",
}


def compute():
    m = SOURCES["kr_measured"]["value"]
    return {
        "uk_avg_c": SOURCES["uk_avg_c"]["value"],
        "kr_set_max_c": SOURCES["kr_set_max_c"]["value"],
        "kr_fill_pct": SOURCES["kr_fill_pct"]["value"],
        "door_vs_inner_c": round(m["door_c"] - m["inner_box_c"], 2),
        "say": {
            "uk_avg": f"{SOURCES['uk_avg_c']['value']}도",
            "kr_set": f"{SOURCES['kr_set_max_c']['value']}도 이하",
            "kr_fill": f"{SOURCES['kr_fill_pct']['value']}%",
            "kr_keep": f"{SOURCES['kr_keep_max_c']['value']}도 이하",
            "adjust": f"{SOURCES['adjust_step_c']['value']}도",
        },
    }


def log(stage, **kv):
    LOG.info("[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
             " ".join(f"{k}={json.dumps(v, ensure_ascii=False)}" for k, v in kv.items()))


def selftest():
    o = compute()
    assert o["say"] == {"uk_avg": "7도", "kr_set": "4도 이하", "kr_fill": "70%", "kr_keep": "5도 이하", "adjust": "1도"}, o["say"]
    assert o["door_vs_inner_c"] == 1.65, o["door_vs_inner_c"]
    # 영국 평균(7)이 한국 설정 기준(4)·보관 기준(5)보다 높아야 대본 대비가 맞음
    assert o["uk_avg_c"] > SOURCES["kr_keep_max_c"]["value"] > o["kr_set_max_c"]
    print("[SELFTEST] ok —", o["say"], "· 문 칸 - 안쪽 보관함", o["door_vs_inner_c"], "℃")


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
    log("RESULT", tool=f"fridge_facts.py {VERSION}", say=o["say"], door_vs_inner_c=o["door_vs_inner_c"], checked=SOURCES["checked"])
    if a.json:
        print(json.dumps({"version": VERSION, "sources": SOURCES, **o}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
