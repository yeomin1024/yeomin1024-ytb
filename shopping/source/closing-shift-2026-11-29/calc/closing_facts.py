#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "1번 클로징 시프트로 쇼츠 대본 만들어줘" — 후보 shopping/result/next_topic/home_tip_pick.md 1번).
#   이 편은 계산이 없다 — 대본에 나오는 숫자(걸리는 시간)와 순서 단계의 출처를 한곳에 두고, 대본 말(say)이 출처와 같은지 자체 시험으로 지킨다 (CLAUDE.md '숫자는 계산 코드 출력만').
#   출처 = 검색 발췌 (원문 미확인 — 업로드 전 확인). '아침이 10% 나아진다' 같은 숫자는 원문에서 확인 못 해 쓰지 않음.
# ※ 연구·교육용 — 구매 권유가 아니다.
"""python3 calc/closing_facts.py [--json] [--selftest]"""
import argparse
import json
import logging
import sys
from datetime import datetime, timezone

VERSION = "v1.0"
LOG = logging.getLogger("closing_facts")
SOURCES = {
    "minutes": {"value": (20, 30), "note": "#closingshiftathome 은 보통 자기 전 20~30분 (여러 기사)",
                "urls": ["https://www.huffingtonpost.co.uk/entry/how-to-master-a-closing-shift-in-your-home-according-to-experts_uk_65e1d2f2e4b013678e14ed73",
                         "https://www.aol.com/20-minute-cleaning-routine-every-174300867.html"]},
    "steps": {"value": ["식탁·조리대 위 그릇·양념 치우기", "손이 많이 닿는 곳 닦기", "높은 곳부터 아래로 — 마지막에 바닥 쓸기", "그릇 정리·싱크대 닦기"],
              "note": "허프포스트 영국 — 세제 회사 Method 조언을 옮긴 순서 (항균 스프레이 단계는 대본에서 '행주로 닦기'로만 — 살균·항균 말 ✗)",
              "urls": ["https://www.huffingtonpost.co.uk/entry/how-to-master-a-closing-shift-in-your-home-according-to-experts_uk_65e1d2f2e4b013678e14ed73"]},
    "next_day": {"value": "다음 날 준비 (도시락 싸기·커피 기계 준비 등)", "note": "정리 전문가 판 (AOL)",
                 "urls": ["https://www.aol.com/20-minute-cleaning-routine-every-174300867.html", "https://www.aol.com/articles/nightly-game-changer-try-closing-231027760.html"]},
    "korea_step": {"value": "음식물 쓰레기·분리수거할 것 한곳에 모으기", "note": "⚖️ Claude 가 더한 한국 집 단계 (해외 원문에는 없음 — 대본에서 '한국 집이라면'으로 밝힘)"},
    "origin": {"value": "틱톡 '#closingshiftathome' — 2023 무렵 바이럴 영상 (기사마다 만든 사람 이름이 다름 → 대본에 이름·연도 안 씀)"},
    "checked": "2026-11-29 검색 발췌 — ⚠️ 업로드 전 원문 확인",
}


def compute():
    lo, hi = SOURCES["minutes"]["value"]
    return {"minutes": [lo, hi], "steps": len(SOURCES["steps"]["value"]), "say": {"minutes": f"{lo}분에서 {hi}분", "tonight": f"{lo}분"}}


def log(stage, **kv):
    LOG.info("[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
             " ".join(f"{k}={json.dumps(v, ensure_ascii=False)}" for k, v in kv.items()))


def selftest():
    o = compute()
    assert o["say"] == {"minutes": "20분에서 30분", "tonight": "20분"}, o["say"]
    assert o["steps"] == 4
    print("[SELFTEST] ok —", o["say"]["minutes"], "· 단계", o["steps"], "+ 한국 집 단계 1")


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
    log("RESULT", tool=f"closing_facts.py {VERSION}", say=o["say"], steps=o["steps"], checked=SOURCES["checked"])
    if a.json:
        print(json.dumps({"version": VERSION, "sources": SOURCES, **o}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
