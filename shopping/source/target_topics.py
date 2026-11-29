#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.1.0 — 2026-11-29 — 성공 쇼츠 제목의 '따라 할 수 없는 고리' 분류 (HOOKS) + '쓸 수 있는 성공' 칸 · 표를 그 순서로.
#   v1.0.0 첫 실행에서 성공 쇼츠 제목 다수가 유명인 이름(하지원이 닳도록 신는…)·의사 추천·다이소/이케아 물건이었음 →
#   우리 채널은 유명인 이름 ✗(부정경쟁방지법 타목) · AI 가상 전문가 ✗ · 다이소 물건은 쿠팡 수수료 없음 → 그런 성공은 따로 셈.
#   또 밝힌 나이 댓글이 7,079개 중 약 10개뿐이라 나이 칸은 근거로 못 씀 (표에 n 을 같이 냄 — 판단 문서 0번).
#   + 키 장부(pc_analysis.KeyLedger)에 요청마다 적음 — v1.0.0 은 장부 밖에서 2,910단위를 써서 cloud_run status 가 '0 씀'으로 보였음 (같은 키를 음악과 함께 씀).
# (v1.0.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "아니 일단 우리나라에서 가장 소비를 잘하는 사람을 타겟으로 잡고 물건이랑 관련 있고
#   그 타겟이 많이 보는 주제 중 성공 사례를 찾아서 가장 성공 하기 좋은 주제 찾아봐").
#   물건 갈래(TOPICS)마다 **쇼츠** 시장 + **타깃(40~50대 여성)이 보는지** + **살 마음** 을 잰다 (이 채널은 쇼츠만).
#   ① 갈래마다 유튜브 검색 1번 (videoDuration=short · 최근 180일 · 조회수 순 50개 · 한국 · 한국어 = 100단위, 캐시 = outlier_research 와 같은 곳·규칙)
#      → 3분 이하 · 라이브 아님 · 한글 제목 · 갈래 핵심 낱말 · [exclude] OFF_TOPIC 아님 → 작은 채널 성공 (analysis_rules.toml [shorts] 그대로 —
#      3~180일 · 구독자 5만 이하 · 조회수 5만 이상 · 구독자당 하루 조회수 0.1 이상 · 부풀림 의심(5만+ · 좋아요 0.2% 미만) 뺌 · 한 채널 2개까지)
#   ② 갈래마다 쇼츠 6개(성공 쇼츠 먼저, 그다음 조회수 순)의 인기 댓글 100개 (commentThreads 1단위/편)
#      → 밝힌 나이(저는 40대…) · 여성/남성 단서(남편·주부 / 아내·와이프) · 살 마음(어디서·제품명·샀…, item_scan.py 와 같은 낱말) · 광고·도배 뺌
#   숫자만 낸다 — 판단(추천 순서)은 Claude 가 shopping/result/next_topic/target_topic_pick.md 에.
#   한계: 검색 상위 50개라 잘된 쪽으로 치우침(갈래끼리 견주는 데만) · 나이·성별은 '밝힌 사람'만 (적음 — 표본 수를 같이 냄) ·
#        댓글 작성자 이름·채널 ID 는 저장하지 않음 (CLAUDE.md).)
# ※ 연구·교육용 — 구매 권유가 아니다.
"""타깃 물건 갈래 쇼츠 시장 — python3 shopping/source/target_topics.py [--quota 3800] [--refresh] [--comments 6] | --selftest"""
import argparse
import json
import logging
import re
import statistics
import sys
import tomllib
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import outlier_research as orr  # noqa: E402
import pc_analysis as pc  # noqa: E402 — 키 장부 (같은 키를 쓰는 다른 주제·창과 하루 할당량을 함께 셈)
from item_scan import INTENT, SPAM  # noqa: E402 — 살 마음·광고 낱말은 물건 고르기와 같은 것

VERSION = "v1.1.0"
TOPIC = "shopping"
LOG = logging.getLogger("target_topics")
WINDOW_DAYS = 180
RECENT_DAYS = 30

# 갈래 = (이름, 검색어, 제목 핵심 낱말 정규식, 이어지는 쿠팡 물건, 조심(법·정책 — 빈칸 = 큰 것 없음))
TOPICS = [
    ("주방템", "주방템 추천", "주방|키친|부엌|살림템|주방템", "조리도구·주방 정리용품", ""),
    ("프라이팬·냄비", "프라이팬 추천", "프라이팬|후라이팬|냄비|웍|팬\\b", "프라이팬·냄비", ""),
    ("반찬통·냉장고 정리", "반찬통 추천", "반찬통|밀폐|유리\\s?용기|냉장고|소분|보관\\s?용기", "반찬통·밀폐용기", ""),
    ("살림템", "살림템 추천", "살림|주부", "살림 소품", ""),
    ("청소템", "청소템 추천", "청소|물때|찌든|기름때|먼지", "청소 세제·솔·청소기 소모품", "생활화학제품 표시"),
    ("욕실·화장실", "화장실 청소 꿀템", "화장실|욕실|변기|배수구|곰팡이|세면대", "욕실 세정제·배수구 망", "생활화학제품 표시"),
    ("세탁·빨래", "세탁 꿀템", "세탁|빨래|세제|건조기|수건|얼룩|섬유유연제", "세제·세탁망·건조기 시트", "생활화학제품 표시"),
    ("수납·정리", "수납 정리템", "수납|정리|옷장|팬트리|정리함|선반", "정리함·선반·옷걸이", ""),
    ("다이소 추천템", "다이소 추천템", "다이소", "(다이소 물건은 쿠팡 수수료 없음 — 같은 종류 쿠팡 물건)", "쿠팡 링크 안 됨"),
    ("쿠팡 추천템", "쿠팡 추천템", "쿠팡", "쿠팡 생활용품 전반", ""),
    ("생활 가전", "생활가전 추천", "가전|청소기|에어프라이어|음식물\\s?처리기|식기세척기|식세기|건조기|전기\\s?포트", "소형 가전", ""),
    ("4050 옷·코디", "4050 코디", "4050|5060|중년|40대|50대|코디|패션|룩|옷", "중년 여성 옷·가방", ""),
    ("편한 신발", "편한 신발 추천", "신발|운동화|슬리퍼|구두|로퍼|발\\s?편", "운동화·로퍼·실내화", ""),
    ("40대 화장품·기초", "40대 화장품 추천", "화장품|크림|기초|앰플|세럼|토너|선크림|주름|탄력|스킨케어", "기초 화장품", "기능성 효능 말 · AI 가상 전문가 ✗"),
    ("중년 메이크업", "50대 메이크업", "메이크업|화장|파운데이션|쿠션|립|눈썹|컨실러", "쿠션·립·눈썹", "AI 가상 전문가 ✗"),
    ("새치·염색·두피", "새치 염색", "새치|염색|흰머리|탈모|두피|샴푸|볼륨", "염색약·샴푸·브러시", "탈모 완화 = 기능성 · 염모제 안전 표시"),
    ("뷰티 기기", "홈케어 뷰티기기", "기기|괄사|고주파|led|홈케어|갈바닉|마사지기", "뷰티 디바이스", "의료기기 비슷한 효능 말 ✗"),
    ("갱년기·영양제", "갱년기 영양제", "갱년기|영양제|유산균|콜라겐|비타민|오메가|루테인", "건강기능식품", "건강기능식품 광고 심의 · 효능 말 ✗"),
    ("중년 다이어트", "중년 다이어트", "다이어트|뱃살|체중|살\\s?빠|살빼|감량", "운동 도구·식단 식품", "효능 말 ✗ · 건강기능식품"),
    ("홈트·운동 도구", "홈트 운동기구 추천", "홈트|운동|스트레칭|폼롤러|스텝퍼|아령|밴드|요가", "폼롤러·스텝퍼·밴드", ""),
    ("안마기", "안마기 추천", "안마|마사지|목|어깨|종아리|족욕|발\\s?마사지", "안마기·족욕기", "의료기기 비슷한 효능 말 ✗"),
    ("침구·숙면", "베개 추천", "베개|매트리스|이불|침구|숙면|수면|토퍼", "베개·토퍼·이불", ""),
    ("먹거리·간식", "쿠팡 먹거리 추천", "먹거리|간식|식품|밀키트|맛있|반찬|냉동|과자", "식품·간식·밀키트", "식품 — AI 가상 전문가 ✗ · 효능 말 ✗"),
    ("장보기·식비", "장보기 꿀팁", "장보기|식비|마트|절약|쟁여|장바구니", "식품·생필품 묶음", ""),
    ("효도템·선물", "효도템 추천", "효도|부모님|선물|어버이|명절", "선물용 소형 가전·안마기", ""),
    ("여행 준비물", "여행 준비물 추천", "여행|캐리어|기내|짐\\s?싸|준비물", "캐리어·파우치", ""),
    ("생활 꿀팁 (견줌 기준)", "생활 꿀팁", "꿀팁|생활|살림|방법", "(물건 없음 — 다른 갈래를 견주는 기준)", ""),
]

# 밝힌 나이 · 성별 단서 (댓글 쓴 사람이 자기를 말한 것만 — 첫 판, 거침)
AGE_SELF = re.compile(
    r"(?:저|제가|전|나|난|내|우리|저희)\s?(?:는|도|가|이)?\s?(?:벌써|이제|올해|곧|이미|낼모레)?\s?([2-7])0\s?대"
    r"|([2-7])0\s?대\s?(?:중반|후반|초반|주부|아줌마|엄마|여자|여성|직장인|워킹맘|직장맘|인데|이에요|이예요|입니다|예요|라서|지만|되니|되면서|들어|접어)"
    r"|(?<!\d)([4-6])0\s?(?:중반|후반|초반)")
FEMALE = re.compile(r"주부|아줌마|워킹맘|직장맘|며느리|시어머니|시댁|친정|남편|신랑|애들\s?키우|아이들\s?키우|엄마들|언니들|여자들|갱년기")
MALE = re.compile(r"아내|와이프|마누라|집사람|남자인데|남자지만|남자도|형님들|아재")
HANGUL = re.compile(r"[가-힣]")
# v1.1.0: 성공 쇼츠 제목의 고리 — 우리가 따라 할 수 없는 것 (이름 목록 = 이번 결과 제목을 읽고 Claude 가 적음 — 빠진 이름이 있을 수 있음)
HOOKS = {
    "유명인": re.compile(r"하지원|전지현|이영애|김나영|류혜영|선우용녀|이영자|공유(?:가|의|도)|주우재|장나라|서장훈|김성은|신애라|최지수|브라이언|김숙|빽가|이승연|정샘물|이경민"
                       r"|최화정|한가인|홍진경|고소영|강주은|박명수|김희선|송혜교|최은경|손태영|강희재|장윤주|최강록|이사배|김풍|정재형|최유라|김영란|안소영|이경진|강레오|여배우|셀럽|연예인|아이돌|청소광"),
    "전문가": re.compile(r"의사|원장|전문의|약사|피부과|정형외과|한의사|교수|박사|간호사|전문가|셰프|쉐프"),
    "다이소·이케아 등": re.compile(r"다이소|이케아|코스트코|트레이더스|돈키호테|남대문|올리브영"),
    "물건 아님": re.compile(r"댄스|춤을|애창곡|라인댄스|에어로빅|비포앤애프터|\d+kg의|고양이"),
}


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, str) and ' ' in v else v}" for k, v in kv.items()))


def load_rules():
    r = tomllib.loads((ROOT / TOPIC / "analysis_rules.toml").read_text("utf-8"))
    s = r["shorts"]
    return ({k: s[k] for k in ("MAX_SECONDS", "MIN_AGE_DAYS", "MAX_AGE_DAYS", "MAX_SUBS", "MIN_VIEWS", "MIN_VPD_SUBS", "CASES_PER_CHANNEL",
                               "AD_SUSPECT_MIN_VIEWS", "AD_SUSPECT_MAX_LIKE_RATE")},
            [w.lower() for w in r.get("exclude", {}).get("OFF_TOPIC", [])])


def age_days(published, now):
    try:
        return (now - datetime.fromisoformat(str(published).replace("Z", "+00:00"))).total_seconds() / 86400
    except (TypeError, ValueError):
        return None


def measure(infos, subs, core_rx, now, rules, off_topic):
    """한 갈래의 쇼츠 숫자 (할당량 0 — 받아 둔 영상 정보만)."""
    rx = re.compile(core_rx, re.I)
    rows, drop = [], {"long": 0, "live": 0, "foreign": 0, "core": 0, "off_topic": 0}
    for i in infos:
        t = i.get("title") or ""
        if i.get("live") or i.get("was_live"):
            drop["live"] += 1
            continue
        if not i.get("duration") or i["duration"] > rules["MAX_SECONDS"]:
            drop["long"] += 1
            continue
        if not HANGUL.search(t):
            drop["foreign"] += 1
            continue
        if not rx.search(t):
            drop["core"] += 1
            continue
        if any(w in t.lower() for w in off_topic):
            drop["off_topic"] += 1
            continue
        ad = age_days(i.get("published"), now)
        if ad is None or ad > WINDOW_DAYS + 1:
            continue
        s = (subs.get(i.get("channel_id")) or {}).get("subs")
        v, likes = int(i.get("view_count") or 0), int(i.get("like_count") or 0)
        vpd = v / max(ad, 1)
        inflated = v >= rules["AD_SUSPECT_MIN_VIEWS"] and likes > 0 and likes / v < rules["AD_SUSPECT_MAX_LIKE_RATE"]
        ok = (rules["MIN_AGE_DAYS"] <= ad <= rules["MAX_AGE_DAYS"] and s is not None and s <= rules["MAX_SUBS"]
              and v >= rules["MIN_VIEWS"] and vpd / max(s, 100) >= rules["MIN_VPD_SUBS"] and not inflated)
        hooks = [k for k, rx_h in HOOKS.items() if rx_h.search(t)]
        rows.append({"id": i["id"], "title": t, "hooks": hooks, "channel": i.get("channel"), "channel_id": i.get("channel_id"), "subs": s, "views": v,
                     "likes": likes, "comments": int(i.get("comment_count") or 0), "age": round(ad, 1), "vpd": round(vpd),
                     "score": round(vpd / max(s or 0, 100), 2), "inflated": inflated, "small_win": ok, "recent": ad <= RECENT_DAYS})
    wins, per_ch = [], {}
    for r in sorted((r for r in rows if r["small_win"]), key=lambda r: -r["score"]):
        if per_ch.get(r["channel_id"], 0) < rules["CASES_PER_CHANNEL"]:
            per_ch[r["channel_id"]] = per_ch.get(r["channel_id"], 0) + 1
            wins.append(r)
    usable = [r for r in wins if not r["hooks"]]
    views = sorted(r["views"] for r in rows)
    top_ch = max(per_ch.values()) if per_ch else 0
    out = {"n": len(rows), "drop": drop, "median": int(statistics.median(views)) if views else 0,
           "p75": views[int(len(views) * 0.75)] if views else 0, "over_1m": sum(1 for v in views if v >= 1_000_000),
           "small_wins": len(wins), "win_channels": len(per_ch), "inflated": sum(1 for r in rows if r["inflated"]),
           "channel_effect": bool(wins) and len(per_ch) <= 2,
           "recent_n": sum(1 for r in rows if r["recent"]),
           "recent_median": int(statistics.median([r["views"] for r in rows if r["recent"]])) if any(r["recent"] for r in rows) else 0,
           "wins": wins, "top": sorted(rows, key=lambda r: -r["views"])[:3], "top_ch_wins": top_ch,
           "hook_counts": {k: sum(1 for r in wins if k in r["hooks"]) for k in HOOKS},
           "usable_wins": len(usable), "usable_channels": len({r["channel_id"] for r in usable}), "usable": usable}
    return out, rows


def pick_for_comments(m, rows, k):
    """댓글을 읽을 쇼츠 — 성공 쇼츠 먼저, 그다음 조회수 순 (댓글 0 인 것 뺌)."""
    seen, out = set(), []
    for r in list(m["wins"]) + sorted(rows, key=lambda r: -r["views"]):
        if r["id"] in seen or r["comments"] <= 0:
            continue
        seen.add(r["id"])
        out.append(r)
        if len(out) >= k:
            break
    return out


def fetch_top_comments(api, cache_dir, vid, refresh=False, ttl_days=7):
    """인기 댓글 100개 (최상위만, 1단위). 캐시 target_comments/<id>.json — 글·좋아요·만든 이 여부만 (이름·채널 ID 저장 ✗)."""
    d = cache_dir / "target_comments"
    d.mkdir(parents=True, exist_ok=True)
    f = d / f"{vid}.json"
    if f.is_file() and not refresh:
        try:
            j = json.loads(f.read_text("utf-8"))
            if (datetime.now(timezone.utc) - datetime.fromisoformat(j["fetched"])).days < ttl_days:
                return j["comments"], True
        except (OSError, ValueError, KeyError):
            pass
    data = api.get("commentThreads", part="snippet", videoId=vid, order="relevance", maxResults=100, textFormat="plainText")
    owner = None
    cms = []
    for it in (data or {}).get("items", []):
        sn = it["snippet"]["topLevelComment"]["snippet"]
        owner = owner or it["snippet"].get("channelId")
        cms.append({"text": sn.get("textOriginal") or sn.get("textDisplay") or "", "likes": int(sn.get("likeCount") or 0),
                    "creator": bool(owner) and (sn.get("authorChannelId") or {}).get("value") == owner})
    f.write_text(json.dumps({"fetched": datetime.now(timezone.utc).isoformat(timespec="seconds"), "comments": cms}, ensure_ascii=False), "utf-8")
    return cms, False


def comment_signals(cms):
    """밝힌 나이 · 여성/남성 단서 · 살 마음 (만든 이·광고 댓글 뺌)."""
    ages = {f"{d}0대": 0 for d in range(2, 8)}
    fem = male = intent = n = spam = 0
    ex = []
    for c in cms:
        t = c["text"]
        if c.get("creator"):
            continue
        if SPAM.search(t):
            spam += 1
            continue
        n += 1
        m = AGE_SELF.search(t)
        if m:
            ages[f"{next(g for g in m.groups() if g)}0대"] += 1
        fem += bool(FEMALE.search(t))
        male += bool(MALE.search(t))
        if INTENT.search(t):
            intent += 1
            if len(ex) < 3:
                ex.append(t.replace("\n", " ")[:60])
    told = sum(ages.values())
    return {"n": n, "spam": spam, "ages": ages, "age_told": told,
            "target_age_share": round((ages["40대"] + ages["50대"]) / told, 2) if told else None,
            "target_age_share_4060": round((ages["40대"] + ages["50대"] + ages["60대"]) / told, 2) if told else None,
            "female": fem, "male": male, "female_share": round(fem / (fem + male), 2) if fem + male else None,
            "intent": intent, "intent_rate": round(intent / n, 3) if n else 0.0, "intent_examples": ex}


def selftest():
    now = datetime(2026, 11, 29, tzinfo=timezone.utc)
    rules = {"MAX_SECONDS": 180, "MIN_AGE_DAYS": 3, "MAX_AGE_DAYS": 180, "MAX_SUBS": 50000, "MIN_VIEWS": 50000, "MIN_VPD_SUBS": 0.1,
             "CASES_PER_CHANNEL": 2, "AD_SUSPECT_MIN_VIEWS": 50000, "AD_SUSPECT_MAX_LIKE_RATE": 0.002}
    infos = [
        {"id": "a", "title": "반찬통 추천", "channel_id": "c1", "duration": 40, "published": "2026-11-01T00:00:00Z", "view_count": 200000, "like_count": 3000, "comment_count": 10},
        {"id": "b", "title": "반찬통 정리", "channel_id": "c1", "duration": 40, "published": "2026-11-02T00:00:00Z", "view_count": 300000, "like_count": 3000, "comment_count": 10},
        {"id": "c", "title": "반찬통 꿀팁", "channel_id": "c1", "duration": 40, "published": "2026-11-03T00:00:00Z", "view_count": 400000, "like_count": 3000, "comment_count": 10},
        {"id": "d", "title": "반찬통 부풀림", "channel_id": "c2", "duration": 40, "published": "2026-11-03T00:00:00Z", "view_count": 900000, "like_count": 100, "comment_count": 1},
        {"id": "e", "title": "Food container", "channel_id": "c2", "duration": 40, "published": "2026-11-03T00:00:00Z", "view_count": 9, "like_count": 1},
        {"id": "f", "title": "반찬통 롱폼", "channel_id": "c2", "duration": 600, "published": "2026-11-03T00:00:00Z", "view_count": 9},
        {"id": "h", "title": "하지원이 쓰는 반찬통", "channel_id": "c3", "duration": 40, "published": "2026-11-03T00:00:00Z", "view_count": 300000, "like_count": 3000, "comment_count": 5},
        {"id": "g", "title": "반찬통 충격 근황", "channel_id": "c2", "duration": 30, "published": "2026-11-03T00:00:00Z", "view_count": 9},
    ]
    m, rows = measure(infos, {"c1": {"subs": 1000}, "c2": {"subs": 2000}, "c3": {"subs": 3000}}, "반찬통", now, rules, ["충격 근황"])
    assert m["n"] == 5 and m["small_wins"] == 3 and m["inflated"] == 1 and m["win_channels"] == 2 and m["channel_effect"], m
    assert m["hook_counts"]["유명인"] == 1 and m["usable_wins"] == 2 and m["usable_channels"] == 1, (m["hook_counts"], m["usable_wins"])
    assert m["drop"] == {"long": 1, "live": 0, "foreign": 1, "core": 0, "off_topic": 1}, m["drop"]
    s = comment_signals([{"text": "저는 50대 주부인데 이거 어디서 사요?"}, {"text": "40대 후반이라 공감"}, {"text": "와이프가 좋아해요"},
                         {"text": "카톡 문의 주세요"}, {"text": "만든 이 답글", "creator": True}, {"text": "50 중반 남편이 샀어요"}])
    assert s["n"] == 4 and s["spam"] == 1 and s["ages"]["50대"] == 2 and s["ages"]["40대"] == 1 and s["target_age_share"] == 1.0, s
    assert s["female"] == 2 and s["male"] == 1 and s["intent"] == 2, s
    assert len(pick_for_comments(m, rows, 6)) == 5
    print("[SELFTEST] ok — 쇼츠", m["n"], "성공", m["small_wins"], "(한 채널 2개까지)", "쓸 수 있는 성공", m["usable_wins"], "부풀림", m["inflated"], "· 나이", s["ages"], "· 살 마음", s["intent"])


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--quota", type=int, default=3800)
    ap.add_argument("--comments", type=int, default=6, help="갈래마다 댓글을 읽을 쇼츠 수 (1단위/편)")
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log_level, format="%(message)s", stream=sys.stdout)
    if a.selftest:
        selftest()
        return 0
    t0 = datetime.now(timezone.utc)
    rules, off_topic = load_rules()
    key, src = orr.load_api_key(TOPIC)
    if not key:
        log("START", logging.ERROR, error="YOUTUBE_API_KEY 없음", next="환경 변수 YOUTUBE_API_KEY 를 넣고 다시")
        return 1
    cache = ROOT / TOPIC / "result" / "outliers" / ".cache"
    cache.mkdir(parents=True, exist_ok=True)
    kl = pc.KeyLedger(key)
    api, state = orr.Api(key, min(a.quota, kl.left()), ledger=kl, what="target_topics", topic=TOPIC), orr.new_state()
    since = (t0 - timedelta(days=WINDOW_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    log("START", tool=f"target_topics.py {VERSION}", topics=len(TOPICS), window_days=WINDOW_DAYS, dur="short", quota=a.quota, key_source=src,
        comments_per_topic=a.comments, rule=json.dumps(rules, ensure_ascii=False), off_topic=len(off_topic))
    results = []
    for name, q, core, items, caution in TOPICS:
        try:
            ids, cached = orr.cached_search(api, cache, q, since, "short", WINDOW_DAYS, orr.SEARCH_TTL_HOURS, a.refresh)
        except orr.QuotaStop as e:
            log("SEARCH", logging.WARNING, topic=name, stop=str(e), next="할당량 초기화(한국 17:00) 뒤 다시 — 받은 갈래는 캐시로 0단위")
            break
        infos = orr.fetch_video_infos(api, cache, ids, state)
        subs = orr.fetch_channel_subs(api, cache, list({i.get("channel_id") for i in infos if i.get("channel_id")}), state)
        m, rows = measure(infos, subs, core, t0, rules, off_topic)
        all_c, read = [], []
        for r in pick_for_comments(m, rows, a.comments):
            try:
                cms, hit = fetch_top_comments(api, cache, r["id"], a.refresh)
            except orr.QuotaStop as e:
                log("COMMENTS", logging.WARNING, topic=name, stop=str(e))
                break
            except Exception as e:  # noqa: BLE001 — 댓글 막힌 쇼츠는 건너뜀 (갈래 숫자는 냄)
                log("COMMENTS", logging.WARNING, topic=name, video=r["id"], error=repr(e)[:120], next="건너뜀")
                continue
            all_c += cms
            read.append(r["id"])
        sig = comment_signals(all_c)
        m.update(name=name, q=q, items=items, caution=caution, cached=cached, comment_videos=read, signals=sig)
        results.append(m)
        log("TOPIC", name=name, n=m["n"], median=m["median"], small_wins=m["small_wins"], win_channels=m["win_channels"],
            usable_wins=m["usable_wins"], usable_channels=m["usable_channels"], over_1m=m["over_1m"],
            recent_n=m["recent_n"], comments=sig["n"], age_told=sig["age_told"], target_age=sig["target_age_share"], female_share=sig["female_share"],
            intent_rate=sig["intent_rate"], cached=cached, quota_used=api.used)
    out_dir = ROOT / TOPIC / "result" / "next_topic"
    out_dir.mkdir(parents=True, exist_ok=True)
    slim = [{k: v for k, v in m.items()} for m in results]
    (out_dir / "target_topics.json").write_text(json.dumps({"version": VERSION, "asof": t0.isoformat(timespec="seconds"), "rules": rules,
                                                             "window_days": WINDOW_DAYS, "results": slim}, ensure_ascii=False, indent=1), "utf-8")
    write_md(out_dir / "target_topics.md", results, t0, api.used)
    if api.used:
        kl.note_run("target_topics", TOPIC, api.used)
        pc.Ledger(TOPIC).add(api.used, "target_topics", forward=False)
    log("DONE", out="shopping/result/next_topic/target_topics.md", topics=len(results), quota_used=api.used,
        seconds=round((datetime.now(timezone.utc) - t0).total_seconds(), 1))
    return 0


def pct(x):
    return "—" if x is None else f"{x:.0%}"


def write_md(path, results, t0, used):
    L = [f"# 타깃(40~50대 여성) 물건 갈래 — 쇼츠 시장 숫자 (`shopping/source/target_topics.py` {VERSION})", "",
         f"만든 때 {t0.strftime('%Y-%m-%d %H:%M')}Z · 갈래 {len(results)}개 × 쇼츠 검색 1번(최근 {WINDOW_DAYS}일·조회수 순 50개) + 갈래마다 쇼츠 최대 6편 인기 댓글 100개 · "
         f"할당량 {used}단위 · **숫자만 — 판단은 `target_topic_pick.md`**", "",
         "> 작은 채널 성공 = `analysis_rules.toml` [shorts] 그대로 (3~180일 · 구독자 5만 이하 · 조회수 5만 이상 · 구독자당 하루 조회수 0.1 이상 · "
         "부풀림 의심 뺌 · 한 채널 2개까지). 성공 채널 2곳 이하 = ⚠ 채널 효과일 수 있음. 100만+ = 이미 많이 본 내용(겹침). "
         "밝힌 나이 = '저는 50대…'처럼 자기 나이를 쓴 댓글만 (n = 그 수). 여성 몫 = 여성 단서(남편·주부…) ÷ (여성 + 남성 단서(아내·와이프…)). "
         "살 마음 = 어디서·제품명·링크·샀… 이 든 댓글 몫 (광고·만든 이 댓글 뺌). 검색 상위 50개라 잘된 쪽으로 치우침 — 갈래끼리 견주는 데만.", "",
         "> **쓸 수 있는 성공** (v1.1.0) = 작은 채널 성공 중 제목에 유명인 이름·전문가(의사·원장…)·다이소/이케아 등·물건 아님(댄스…) 고리가 없는 것 — "
         "우리 채널이 따라 할 수 있는 성공 (유명인 이름 ✗ · AI 가상 전문가 ✗ · 다이소 물건은 쿠팡 수수료 없음). 고리 = 유명인/전문가/다이소 등/물건 아님 개수. "
         "⚠️ 밝힌 나이는 댓글 대부분이 나이를 쓰지 않아 n 이 아주 작음 — 근거로 쓰지 않음.", "",
         "| 갈래 | 쇼츠 | 조회수 가운데값 | 100만+ | 작은 채널 성공 (채널) | 고리 유·전·다·물 | **쓸 수 있는 성공 (채널)** | 최근 30일 | 댓글 | 밝힌 나이 n · 40~50대 몫 | 여성 몫 (단서 n) | 살 마음 | 조심 |",
         "|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    for m in sorted(results, key=lambda m: (-m["usable_wins"], -m["small_wins"], -m["median"])):
        s = m["signals"]
        hc = m["hook_counts"]
        L.append(f"| **{m['name']}** | {m['n']} | {m['median']:,} | {m['over_1m']} | {m['small_wins']} ({m['win_channels']}){' ⚠' if m['channel_effect'] else ''} | "
                 f"{hc['유명인']}·{hc['전문가']}·{hc['다이소·이케아 등']}·{hc['물건 아님']} | **{m['usable_wins']}** ({m['usable_channels']}) | "
                 f"{m['recent_n']} | {s['n']} | {s['age_told']} · {pct(s['target_age_share'])} | "
                 f"{pct(s['female_share'])} ({s['female'] + s['male']}) | {s['intent_rate']:.1%} | {m['caution'] or '—'} |")
    L += ["", "## 갈래마다 — 쓸 수 있는 성공 쇼츠 (없으면 작은 채널 성공 · 그것도 없으면 가장 많이 본 쇼츠) · 살 마음 댓글 예", ""]
    for m in sorted(results, key=lambda m: (-m["usable_wins"], -m["small_wins"], -m["median"])):
        src = m["usable"][:5] or m["wins"][:3] or m["top"][:2]
        ex = " / ".join(f"[{(r['title'] or '')[:38]}](https://youtube.com/shorts/{r['id']}) {r['views']:,}회·구독자 "
                        f"{r['subs']:,}" if isinstance(r.get("subs"), int) else f"[{(r['title'] or '')[:38]}](https://youtube.com/shorts/{r['id']}) {r['views']:,}회" for r in src)
        ages = " · ".join(f"{k} {v}" for k, v in m["signals"]["ages"].items() if v)
        L.append(f"- **{m['name']}** (검색어 '{m['q']}' · 물건: {m['items']}) — {'쓸 수 있는 성공' if m['usable'] else ('성공(고리 있음)' if m['wins'] else '많이 본')}: {ex or '근거 없음'}")
        L.append(f"  - 밝힌 나이: {ages or '없음'} · 살 마음 댓글 예: {' / '.join(m['signals']['intent_examples']) or '없음'}")
    path.write_text("\n".join(L) + "\n", "utf-8")


if __name__ == "__main__":
    sys.exit(main())
