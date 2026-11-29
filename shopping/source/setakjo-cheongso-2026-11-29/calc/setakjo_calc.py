#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.1 — 2026-11-29 — say.top_over = '15만 원이 넘' (통돌이 정상가 152,000원 → 만 원 아래 버림 — 반론 3회차: 값 조건이 많아 반박거리 → 대본은 '통돌이도 15만 원이 넘는다'만, 자세한 값은 설명란). 다른 값 그대로.
# (v1.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "B로 세탁조 청소 쇼츠 대본 만들어줘" — B = 찍지 않는 정보형,
#   주제 = shopping/result/next_topic/target_topic_pick.md 1위 첫 편 각도 a).)
#   쇼츠 대본의 숫자는 이 출력만 쓴다 (CLAUDE.md '숫자는 계산 코드 출력만'). 값은 모두 제조사 공식 안내 — 검색 발췌 (이 환경에선 lge.co.kr·samsungsvc.co.kr 이 막혀 원문 직접 확인 ✗ → 업로드 전 확인).
#   이 편은 계산이 거의 없다 (값을 그대로 말함) — 출처·날짜·대본용 말(say)을 한곳에 두고, 대본 숫자가 출처와 같은지 자체 시험으로 지킨다.
# ※ 연구·교육용 — 구매 권유가 아니다. 값·안내는 모델마다·때마다 다르다 (설명서가 먼저).
"""python3 calc/setakjo_calc.py [--json] [--selftest]"""
import argparse
import json
import logging
import sys
from datetime import datetime, timezone

VERSION = "v1.1"
LOG = logging.getLogger("setakjo_calc")
SOURCES = {
    "lg_price": {"org": "LG전자 고객지원 공지 '[안내] 세탁기 가전 세척 특별 할인 이벤트!'", "date": "2026-07 (공지 번호 NTC20260706563012)",
                 "url": "https://www.lge.co.kr/support/notice-NTC20260706563012",
                 "note": "통돌이(일반형·미니워시·꼬망스) 정상가 152,000원·할인가 136,000원 · 드럼(전제품) 정상가 212,000원·할인가 190,000원 · "
                         "할인은 2026-09-30 세척 완료분까지 → 지금(11월)은 정상가 · '금액은 고지 없이 변경될 수 있습니다'"},
    "lg_cleaner": {"org": "LG전자 고객지원 '[LG 드럼 세탁기 청소] 통세척/통살균 하는 방법' 외", "url": "https://www.lge.co.kr/support/solutions-1430888637954",
                   "note": "산소계 표백제 성분 세탁조 클리너 권장 · 염소계·산성 클리너로 통살균하면 제품 안이 변색·부식될 수 있음 · 거품이 과한 클리너는 누수 · "
                           "고무 패킹 한 달 한 번 산소계 표백제로 · '트롬 통살균' 표시 = 약 30회 사용 때 자동 알림"},
    "samsung": {"org": "삼성전자서비스 '[삼성 세탁기] 통세척, 통청소 방법을 알려주세요'", "url": "https://www.samsungsvc.co.kr/solution/41708",
                "note": "권장 세척제로 월 1회 · 통세척 때 세탁물 넣지 말 것(옷감 손상·변색) · 코스 끝나면 문을 열어 충분히 건조 · "
                        "무세제 통세척 코스(일부 모델)는 1~2개월에 1회(알림 때)"},
    "checked": "2026-11-29 검색 발췌 (원문은 이 환경에서 막힘) — ⚠️ 업로드 전 원문 확인",
}
LG_PRICE = {"top_list": 152000, "top_sale": 136000, "drum_list": 212000, "drum_sale": 190000}   # 원 — 분해 세척 (공식)
LG_ALERT_USES = 30            # 회 — 트롬 통살균 알림
SAMSUNG_PER_MONTH = 1         # 회/월 — 권장 세척제 통세척
SAMSUNG_NODETERGENT_MONTHS = (1, 2)   # 무세제 통세척 코스 (일부 모델)


def won(n):
    """152000 → '15만 2천 원' (반올림 없음 — 천 원 단위가 아니면 쉼표 꼴)."""
    man, rest = divmod(int(n), 10000)
    if rest == 0:
        return f"{man}만 원"
    if rest % 1000 == 0:
        return f"{man}만 {rest // 1000}천 원"
    return f"{man}만 {rest:,}원"


def compute():
    p = LG_PRICE
    out = {
        "lg_price": p, "drum_minus_top": p["drum_list"] - p["top_list"],
        "sale_ended": "2026-09-30", "lg_alert_uses": LG_ALERT_USES, "samsung_per_month": SAMSUNG_PER_MONTH,
        "samsung_per_year": SAMSUNG_PER_MONTH * 12, "samsung_nodetergent_months": SAMSUNG_NODETERGENT_MONTHS,
    }
    out["say"] = {"top_list": won(p["top_list"]), "drum_list": won(p["drum_list"]), "drum_minus_top": won(out["drum_minus_top"]),
                  "lg_alert": f"약 {LG_ALERT_USES}번", "samsung_cycle": "한 달에 한 번",
                  "top_over": f"{p['top_list'] // 10000}만 원이 넘"}
    return out


def log(stage, **kv):
    LOG.info("[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
             " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, (str, dict, list, tuple)) else v}" for k, v in kv.items()))


def selftest():
    o = compute()
    assert o["say"]["top_list"] == "15만 2천 원" and o["say"]["drum_list"] == "21만 2천 원", o["say"]
    assert o["drum_minus_top"] == 60000 and o["say"]["drum_minus_top"] == "6만 원"
    assert won(136000) == "13만 6천 원" and won(190000) == "19만 원" and won(152500) == "15만 2,500원"
    assert o["samsung_per_year"] == 12 and o["lg_alert_uses"] == 30
    assert o["say"]["top_over"] == "15만 원이 넘" and LG_PRICE["top_list"] > 150000 and LG_PRICE["drum_list"] > 150000, "통돌이·드럼 모두 15만 원 넘음"
    print("[SELFTEST] ok — LG 정상가", o["say"]["top_list"], "/", o["say"]["drum_list"], "· 드럼−통돌이", o["say"]["drum_minus_top"])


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
    log("INPUT", tool=f"setakjo_calc.py {VERSION}", lg_price=LG_PRICE, lg_alert_uses=LG_ALERT_USES, samsung_per_month=SAMSUNG_PER_MONTH, checked=SOURCES["checked"])
    log("RESULT", drum_minus_top=o["drum_minus_top"], samsung_per_year=o["samsung_per_year"], say=o["say"])
    if a.json:
        print(json.dumps({"version": VERSION, "sources": SOURCES, **o}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
