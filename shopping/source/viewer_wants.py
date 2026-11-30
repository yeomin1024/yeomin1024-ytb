#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0.0 — 2026-11-30 — 새로 (사용자 지시 2026-11-30 "야 해외 근거 찾지말고 냉장고 정리, 오래된 음식 버리기 아깝다, 수건 쉰내 관련해서 주제 찾아봐 다른 영상과 차별화 되지만 시청자가 원하는 걸로")
#   갈래 3개(수건 쉰내 · 냉장고 정리 · 오래된 음식 버리기 아까움) × 한국 영상만:
#     1) 공급 = 검색(쇼츠·중간 길이 4~20분, 최근 365일, 한국어 제목) 영상 제목이 어떤 '각도'를 다루는지 (각도 = 낱말 규칙)
#     2) 수요 = 조회수 상위 영상의 인기 댓글(영상마다 100개 · 최상위만)에서 그 각도를 묻는(질문)·안 됐다는(실패) 댓글 수
#     3) 빈자리 = 댓글 질문 몫 ÷ 제목 몫 — 시청자는 묻는데 영상 제목은 잘 안 다루는 각도
#   해외 영상·해외 근거는 쓰지 않음 (사용자 지시). 숫자만 — 판단은 shopping/result/next_topic/viewer_wants_pick.md.
#   댓글은 글·좋아요·만든 이 여부만 저장 (이름·채널 ID ✗ — CLAUDE.md). 키 장부(pc_analysis.KeyLedger)에 요청마다 적음.
# ※ 연구·교육용 — 구매 권유가 아니다.
"""python3 shopping/source/viewer_wants.py [--quota 2600] [--shorts 14] [--longs 8] [--refresh] [--selftest] [--log-level INFO]

결과: shopping/result/next_topic/viewer_wants.json · viewer_wants.md
"""
import argparse
import json
import logging
import re
import statistics
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import outlier_research as orr  # noqa: E402
import pc_analysis as pc  # noqa: E402
from item_scan import SPAM  # noqa: E402
from target_topics import fetch_top_comments, age_days, HANGUL  # noqa: E402 — 같은 댓글 캐시(target_comments/) · 같은 날짜 계산

VERSION = "v1.0.0"
TOPIC = "shopping"
LOG = logging.getLogger("viewer_wants")
WINDOW_DAYS = 365
RECENT_DAYS = 30
DURS = ("short", "medium")

QUESTION = re.compile(r"\?|？|나요|까요|가요|궁금|어떻게|어떡|알려\s?주|뭐예요|뭔가요|되나|될까|돼요\s*$|되죠\s*\?|맞나|맞아요\s*\?|인가요|건가요|할까")
TROUBLE = re.compile(r"안\s?빠|그대로|여전히|소용\s?없|해도\s?(?:안|냄새|또)|안\s?없어|안\s?돼|안\s?되더|실패|또\s?냄새|다시\s?냄새|더\s?심해|오히려|망했|못\s?없애|안\s?지워")
DOUBT = re.compile(r"진짜(?:요|\?)|정말(?:요|\?)|효과\s?(?:있|없)|거짓|사실인가|맞나요|아닌\s?것\s?같|별로|글쎄")

# 각도 = (이름, 제목·댓글 낱말 규칙). 한 글이 여러 각도에 들 수 있음.
THEMES = [
    {"key": "towel", "name": "수건 쉰내",
     "queries": ["수건 쉰내", "수건 냄새 제거", "빨래 쉰내"],
     "core": r"수건|빨래|쉰내|꿉꿉|꿉꿉|세탁|냄새",
     "angles": [
         ("식초", r"식초"), ("베이킹소다", r"베이킹\s?소다|소다"), ("과탄산·산소계", r"과탄산|산소계|표백제|옥시"),
         ("구연산", r"구연산"), ("락스·염소", r"락스|염소"), ("삶기·뜨거운 물", r"삶|끓|온수|뜨거운\s?물|고온|60도|40도|90도"),
         ("건조기", r"건조기"), ("말리기·실내건조", r"실내\s?건조|말리|말려|널어|건조대|제습|햇빛|햇볕|선풍기|서큘"),
         ("섬유유연제", r"유연제|피죤|다우니"), ("세제 양·종류", r"세제\s?(?:양|많|적|조금)|세제를|액체\s?세제|가루\s?세제|세제\s?(?:추천|뭐)"),
         ("세탁기·세탁조", r"세탁조|세탁기\s?(?:청소|냄새|곰팡)|통세척|고무\s?패킹|드럼"),
         ("젖은 채 방치", r"젖은|축축|바구니|쌓아|모아\s?(?:두|서)|바로\s?안\s?널|하루\s?지나|오래\s?두"),
         ("쓰면 다시 냄새", r"(?:물|몸)\s?(?:닦|묻)|닦으면|쓰면\s?(?:냄새|또)|젖으면|마른\s?뒤|말라도|쓸\s?때"),
         ("수건 교체·수명", r"버려|바꿔|교체|새\s?수건|수명|몇\s?년|오래\s?된\s?수건"),
         ("전자레인지", r"전자\s?레인지|렌지"),
         ("원인·세균", r"원인|세균|균|곰팡이|모락셀라|박테리아|왜\s?(?:그런|나는|냄새)")],
     },
    {"key": "fridge", "name": "냉장고 정리",
     "queries": ["냉장고 정리", "냉장고 정리 꿀팁", "냉장고 수납"],
     "core": r"냉장고|냉동실|김치\s?냉장고|냉장실",
     "angles": [
         ("바구니·수납용기", r"바구니|수납|정리\s?용기|트레이|정리함|용기"), ("투명", r"투명"),
         ("라벨·날짜 표시", r"라벨|네임|이름표|날짜\s?(?:적|써|표시)|스티커|마스킹"),
         ("냉동실", r"냉동실|냉동\s?(?:보관|정리)|얼려|소분"), ("김치냉장고", r"김치\s?냉장고|김냉"),
         ("냄새", r"냄새|탈취|숯|커피\s?찌꺼기"), ("청소", r"청소|닦|세척|물때|곰팡"),
         ("칸별 위치", r"문\s?칸|도어|야채\s?칸|채소\s?칸|맨\s?위|아래\s?칸|칸별|위치|자리"),
         ("유통기한·선입선출", r"유통\s?기한|소비\s?기한|선입선출|먼저\s?먹|오래\s?된|날짜"),
         ("꽉 참·공간 부족", r"꽉|공간|자리가\s?없|좁|부족|넘쳐|가득|70"),
         ("장보기·덜 사기", r"장\s?보|장볼|장을|덜\s?사|사\s?놓|충동|코스트코|대용량"),
         ("다이소·가성비", r"다이소|가성비|이케아|싸게"), ("가족 사용·유지", r"남편|애들|아이들|가족|식구|유지|금방\s?(?:다시|흐트)|며칠\s?못"),
         ("반찬통·남은 음식", r"반찬|남은\s?음식|남은\s?거|먹다\s?남")],
     },
    {"key": "leftover", "name": "오래된 음식·버리기 아까움",
     "queries": ["유통기한 지난 음식", "소비기한", "냉장고 파먹기", "남은 음식 보관"],
     "core": r"유통\s?기한|소비\s?기한|파먹|남은|음식물|버리|보관|상한|냉동|아까",
     "angles": [
         ("유통기한 vs 소비기한", r"유통\s?기한|소비\s?기한"), ("며칠까지", r"며칠|몇\s?일|일\s?지나|일\s?지난|일까지|개월|주일"),
         ("냉동 보관", r"냉동|얼려|얼리|해동"), ("상했는지 구별", r"상했|상한|상하|곰팡|냄새|색이|시큼|쉰|맛이\s?변|부풀"),
         ("우유·유제품", r"우유|요거트|요구르트|치즈"), ("달걀", r"계란|달걀"), ("두부", r"두부"),
         ("밥·빵·떡", r"밥|빵|떡"), ("김치·장류", r"김치|된장|고추장|간장"), ("고기·생선", r"고기|돼지|소고기|닭|생선"),
         ("남은 반찬·국", r"반찬|국|찌개|남은\s?음식"), ("냉장고 파먹기·요리 활용", r"파먹|활용|재활용|요리|만들|레시피"),
         ("아까움·버리기", r"아까|버리|버려|버린|음식물\s?쓰레기"), ("장보기·덜 사기", r"장\s?보|장볼|덜\s?사|사\s?놓|대용량|할인|1\+1|원\s?플러스"),
         ("가족·건강 걱정", r"아이|애들|부모|어머니|엄마|아빠|노인|임산|배탈|식중독|탈났")],
     },
]


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False)}" for k, v in kv.items()))


def compile_theme(th):
    return [(n, re.compile(rx, re.I)) for n, rx in th["angles"]]


def angles_of(text, angles):
    return [n for n, rx in angles if rx.search(text)]


def classify_titles(rows, angles):
    """제목이 다루는 각도 몫 (공급)."""
    n = len(rows) or 1
    cnt = {a: 0 for a, _ in angles}
    rec = {a: 0 for a, _ in angles}
    for r in rows:
        for a in angles_of(r["title"], angles):
            cnt[a] += 1
            rec[a] += r["recent"]
    return {a: {"titles": cnt[a], "share": round(cnt[a] / n, 3), "recent": rec[a]} for a, _ in angles}


def classify_comments(cms, angles):
    """댓글 수요 — 각도마다 언급·질문·실패 수 + 좋아요 많은 질문 예 (만든 이·광고·아주 짧은 글 뺌)."""
    kept = [c for c in cms if not c.get("creator") and not SPAM.search(c["text"]) and len(c["text"].strip()) >= 5]
    n = len(kept) or 1
    q_all = [c for c in kept if QUESTION.search(c["text"])]
    out = {}
    for a, rx in angles:
        hit = [c for c in kept if rx.search(c["text"])]
        qs = [c for c in hit if QUESTION.search(c["text"])]
        tr = [c for c in hit if TROUBLE.search(c["text"])]
        db = [c for c in hit if DOUBT.search(c["text"])]
        ex = sorted(qs + [c for c in tr if c not in qs], key=lambda c: -c["likes"])[:4]
        out[a] = {"mention": len(hit), "question": len(qs), "trouble": len(tr), "doubt": len(db),
                  "q_share": round(len(qs) / max(len(q_all), 1), 3), "mention_share": round(len(hit) / n, 3),
                  "likes": sum(c["likes"] for c in hit),
                  "examples": [{"text": re.sub(r"\s+", " ", c["text"])[:90], "likes": c["likes"]} for c in ex]}
    none_q = sorted([c for c in q_all if not angles_of(c["text"], angles)], key=lambda c: -c["likes"])[:15]
    tr_all = [c for c in kept if TROUBLE.search(c["text"])]
    return {"n": len(kept), "questions": len(q_all), "trouble": len(tr_all), "angles": out,
            "unassigned_questions": [{"text": re.sub(r"\s+", " ", c["text"])[:90], "likes": c["likes"]} for c in none_q],
            "top_trouble": [{"text": re.sub(r"\s+", " ", c["text"])[:90], "likes": c["likes"]}
                            for c in sorted(tr_all, key=lambda c: -c["likes"])[:10]]}


def gap_table(supply, demand):
    """빈자리 = 질문 몫 ÷ (제목 몫 + 0.02). 질문 3개 이상인 각도만 순위."""
    rows = []
    for a, d in demand["angles"].items():
        s = supply[a]
        rows.append({"angle": a, "q": d["question"], "trouble": d["trouble"], "doubt": d["doubt"], "mention": d["mention"],
                     "q_share": d["q_share"], "title_share": s["share"], "titles": s["titles"], "recent_titles": s["recent"],
                     "gap": round(d["q_share"] / (s["share"] + 0.02), 2) if d["question"] >= 3 else None})
    return sorted(rows, key=lambda r: (r["gap"] is None, -(r["gap"] or 0), -r["q"]))


def collect(api, cache, th, since, now, refresh, state):
    core = re.compile(th["core"], re.I)
    rows, seen, searches = [], set(), []
    for q in th["queries"]:
        for dur in DURS:
            try:
                ids, cached = orr.cached_search(api, cache, q, since, dur, WINDOW_DAYS, orr.SEARCH_TTL_HOURS, refresh)
            except orr.QuotaStop as e:
                log("SEARCH", logging.WARNING, theme=th["name"], q=q, dur=dur, stop=str(e), next="할당량 초기화(한국 17:00) 뒤 다시 — 받은 검색은 캐시로 0단위")
                raise
            searches.append({"q": q, "dur": dur, "ids": len(ids), "cached": cached})
            infos = orr.fetch_video_infos(api, cache, [i for i in ids if i not in seen], state)
            for i in infos:
                vid, t = i.get("id"), i.get("title") or ""
                if not vid or vid in seen:
                    continue
                seen.add(vid)
                if i.get("live") or i.get("was_live") or not HANGUL.search(t) or not core.search(t):
                    continue
                ad = age_days(i.get("published"), now)
                if ad is None or ad > WINDOW_DAYS + 1:
                    continue
                sec = i.get("duration") or 0
                kind = "short" if 0 < sec <= 180 else ("medium" if 240 <= sec <= 1200 else None)
                if not kind:
                    continue
                rows.append({"id": vid, "title": t, "kind": kind, "views": int(i.get("view_count") or 0),
                             "comments": int(i.get("comment_count") or 0), "age": round(ad, 1), "recent": ad <= RECENT_DAYS,
                             "channel_id": i.get("channel_id")})
    return rows, searches


def pick(rows, k_short, k_long, per_channel=2):
    """댓글 읽을 영상 — 종류마다 조회수 순, 채널당 2편까지(한 채널 몰림 막기), 댓글 0 뺌."""
    out = []
    for kind, k in (("short", k_short), ("medium", k_long)):
        ch = {}
        for r in sorted((r for r in rows if r["kind"] == kind and r["comments"] > 0), key=lambda r: -r["views"]):
            if ch.get(r["channel_id"], 0) >= per_channel:
                continue
            ch[r["channel_id"]] = ch.get(r["channel_id"], 0) + 1
            out.append(r)
            if sum(1 for x in out if x["kind"] == kind) >= k:
                break
    return out


def selftest():
    th = THEMES[0]
    ang = compile_theme(th)
    assert angles_of("수건 식초 넣고 삶으면 쉰내 끝", ang) == ["식초", "삶기·뜨거운 물"], angles_of("수건 식초 넣고 삶으면 쉰내 끝", ang)
    cms = [{"text": "식초 넣어도 냄새가 그대로예요 어떻게 해야 하나요?", "likes": 10, "creator": False},
           {"text": "건조기 돌리면 괜찮던데요", "likes": 3, "creator": False},
           {"text": "몸 닦으면 다시 냄새나요 왜 그런가요?", "likes": 7, "creator": False},
           {"text": "감사합니다", "likes": 1, "creator": True}]
    d = classify_comments(cms, ang)
    assert d["n"] == 3 and d["questions"] == 2, d
    assert d["angles"]["식초"]["question"] == 1 and d["angles"]["식초"]["trouble"] == 1
    assert d["angles"]["쓰면 다시 냄새"]["question"] == 1
    s = classify_titles([{"title": "수건 쉰내 식초로 끝", "recent": True}, {"title": "수건 삶기", "recent": False}], ang)
    assert s["식초"]["share"] == 0.5 and s["삶기·뜨거운 물"]["titles"] == 1
    g = gap_table(s, d)
    assert g[0]["gap"] is None or g[0]["q"] >= 3
    print("[SELFTEST] ok — 각도·질문·실패·빈자리 계산")


def write_md(path, res, t0, used):
    L = [f"# 시청자가 원하는 것 vs 이미 나온 영상 — 수건 쉰내 · 냉장고 정리 · 오래된 음식 (`viewer_wants.py` {VERSION})", "",
         f"만든 때: {t0.strftime('%Y-%m-%d %H:%M UTC')} · 한국 영상만 (해외 ✗ — 사용자 지시) · 검색 = 쇼츠(≤3분)·중간 길이(4~20분) 최근 {WINDOW_DAYS}일 조회수 순 · 할당량 {used}단위",
         "숫자만 — 판단은 `viewer_wants_pick.md`. 각도 = 낱말 규칙 (한 글이 여러 각도에 듦) · 질문 = 물음표·'나요·까요·어떻게' 등 · 실패 = '그대로·소용없·해도 안' 등.",
         "**빈자리** = 댓글 질문 중 그 각도 몫 ÷ (제목 중 그 각도 몫 + 0.02) — 클수록 '묻는데 영상 제목은 안 다룸'. 질문 3개 미만은 '—'.", ""]
    for r in res:
        L += [f"## {r['name']}", "",
              f"- 영상 {r['n_videos']}편 (쇼츠 {r['n_short']} · 중간 {r['n_medium']}) · 조회수 가운데값 쇼츠 {r['median_short']:,} · 중간 {r['median_medium']:,} · 최근 {RECENT_DAYS}일 {r['n_recent']}편",
              f"- 댓글 읽은 영상 {len(r['read'])}편 → 댓글 {r['demand']['n']}개 · 질문 {r['demand']['questions']} · 실패 {r['demand']['trouble']}", "",
              "| 각도 | 댓글 질문 | 실패 | 의심 | 언급 | 질문 몫 | 제목 몫 (편) | 최근 30일 제목 | **빈자리** |", "|---|---|---|---|---|---|---|---|---|"]
        for g in r["gap"]:
            L.append(f"| {g['angle']} | {g['q']} | {g['trouble']} | {g['doubt']} | {g['mention']} | {g['q_share']:.0%} | {g['title_share']:.0%} ({g['titles']}) | {g['recent_titles']} | {'—' if g['gap'] is None else g['gap']} |")
        L += ["", "**각도마다 좋아요 많은 질문·실패 댓글** (원문 앞 90자 — 이름 ✗)", ""]
        for g in r["gap"][:8]:
            ex = r["demand"]["angles"][g["angle"]]["examples"]
            if ex:
                L.append(f"- {g['angle']}: " + " / ".join(f"「{e['text']}」({e['likes']})" for e in ex[:3]))
        if r["demand"]["unassigned_questions"]:
            L += ["", "**어느 각도에도 안 든 질문 (새 각도 후보)**", ""] + [f"- 「{e['text']}」({e['likes']})" for e in r["demand"]["unassigned_questions"][:10]]
        if r["demand"]["top_trouble"]:
            L += ["", "**'해도 안 된다' 댓글 상위**", ""] + [f"- 「{e['text']}」({e['likes']})" for e in r["demand"]["top_trouble"][:8]]
        L += ["", "**조회수 상위 제목 (공급 모양)**", ""] + [f"- {x['views']:,} · {x['kind']} · {x['title'][:60]}" for x in r["top_titles"]] + [""]
    path.write_text("\n".join(L) + "\n", "utf-8")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--quota", type=int, default=2600)
    ap.add_argument("--shorts", type=int, default=14, help="갈래마다 댓글 읽을 쇼츠 수")
    ap.add_argument("--longs", type=int, default=8, help="갈래마다 댓글 읽을 중간 길이 영상 수")
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log_level, format="%(message)s", stream=sys.stdout)
    if a.selftest:
        selftest()
        return 0
    t0 = datetime.now(timezone.utc)
    key, src = orr.load_api_key(TOPIC)
    if not key:
        log("START", logging.ERROR, error="YOUTUBE_API_KEY 없음", next="환경 변수 YOUTUBE_API_KEY 를 넣고 다시")
        return 1
    cache = ROOT / TOPIC / "result" / "outliers" / ".cache"
    cache.mkdir(parents=True, exist_ok=True)
    kl = pc.KeyLedger(key)
    api, state = orr.Api(key, min(a.quota, kl.left()), ledger=kl, what="viewer_wants", topic=TOPIC), orr.new_state()
    since = (t0 - timedelta(days=WINDOW_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    log("START", tool=f"viewer_wants.py {VERSION}", themes=[t["name"] for t in THEMES], window_days=WINDOW_DAYS, durs=DURS,
        quota=a.quota, key_left=kl.left(), key_source=src, comments_per_theme={"short": a.shorts, "medium": a.longs})
    res = []
    try:
        for th in THEMES:
            ang = compile_theme(th)
            rows, searches = collect(api, cache, th, since, t0, a.refresh, state)
            log("SUPPLY", theme=th["name"], videos=len(rows), searches=searches, quota_used=api.used)
            supply = classify_titles(rows, ang)
            all_c, read = [], []
            for r in pick(rows, a.shorts, a.longs):
                try:
                    cms, hit = fetch_top_comments(api, cache, r["id"], a.refresh)
                except orr.QuotaStop:
                    raise
                except Exception as e:  # noqa: BLE001 — 댓글 막힌 영상은 건너뜀
                    log("COMMENTS", logging.WARNING, theme=th["name"], video=r["id"], error=repr(e)[:120], next="건너뜀")
                    continue
                all_c += cms
                read.append({"id": r["id"], "kind": r["kind"], "views": r["views"], "title": r["title"][:60], "comments_got": len(cms), "cached": hit})
            demand = classify_comments(all_c, ang)
            gap = gap_table(supply, demand)
            sv = [r["views"] for r in rows if r["kind"] == "short"]
            mv = [r["views"] for r in rows if r["kind"] == "medium"]
            res.append({"key": th["key"], "name": th["name"], "queries": th["queries"], "n_videos": len(rows),
                        "n_short": len(sv), "n_medium": len(mv), "median_short": int(statistics.median(sv)) if sv else 0,
                        "median_medium": int(statistics.median(mv)) if mv else 0, "n_recent": sum(r["recent"] for r in rows),
                        "supply": supply, "demand": demand, "gap": gap, "read": read,
                        "top_titles": sorted(rows, key=lambda r: -r["views"])[:12]})
            log("DEMAND", theme=th["name"], read=len(read), comments=demand["n"], questions=demand["questions"], trouble=demand["trouble"],
                top_gap=[(g["angle"], g["gap"], g["q"]) for g in gap[:5]], quota_used=api.used)
    except orr.QuotaStop as e:
        log("STOP", logging.WARNING, reason=str(e), done=[r["name"] for r in res], next="할당량 초기화 뒤 다시 — 캐시로 이어짐")
    out = ROOT / TOPIC / "result" / "next_topic"
    out.mkdir(parents=True, exist_ok=True)
    (out / "viewer_wants.json").write_text(json.dumps({"version": VERSION, "asof": t0.isoformat(timespec="seconds"), "window_days": WINDOW_DAYS,
                                                       "durs": DURS, "units": api.used, "results": res}, ensure_ascii=False, indent=1), "utf-8")
    write_md(out / "viewer_wants.md", res, t0, api.used)
    if api.used:
        kl.note_run("viewer_wants", TOPIC, api.used)
        pc.Ledger(TOPIC).add(api.used, "viewer_wants", forward=False)
    log("DONE", out="shopping/result/next_topic/viewer_wants.md", themes=len(res), quota_used=api.used, key_left=kl.left(),
        seconds=round((datetime.now(timezone.utc) - t0).total_seconds(), 1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
