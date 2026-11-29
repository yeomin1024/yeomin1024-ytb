#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0.1 — 2026-11-29 — 해외 쪽 말 거르기 (LANG_OK): 미국 검색에 인도 쇼츠(힌디·타밀 제목)가 섞여 '해외 화제' 숫자가 인도 시장이 됨 → 영어 검색은 인도·아랍·태국 글자가 든 제목을 빼고, 일본 검색은 가나가 든 제목만. 빠진 수는 abroad.dropped_lang. 할당량 0 (캐시로 다시).
# (v1.0.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "대본을 먼저 쓰지 말고 주제들을 여러가지 찾아봐 해외에서 화제가 된게 있으면 좋을거 같은데").
#   해외(미국·영국 틱톡 · 일본 SNS·닛케이 트렌디)에서 화제가 된 살림 물건·방법(CANDIDATES — 근거 = 웹 검색, 판단 문서 출처 칸)마다
#   ① 해외 쇼츠: 그 나라 말 검색 1번 (regionCode 미국/일본 · 최근 180일 · 조회수 순 50개 · 100단위) → 제목 핵심 낱말이 든 3분 이하 쇼츠의 조회수
#   ② 한국 쇼츠: 한국어 검색 1번 (target_topics.py 와 같은 함수·같은 성공 기준 — analysis_rules.toml [shorts]) + 인기 댓글(살 마음)
#   → '해외에선 많이 봤는데 한국엔 아직 적은 것' = 기회. 숫자만 — 판단은 Claude 가 shopping/result/next_topic/global_topic_pick.md 에.
#   한계: 검색 상위 50개라 잘된 쪽으로 치우침 · 해외 숫자는 그 나라 시장 크기가 달라 한국과 그대로 견주지 않음 (갈래끼리 순서만) ·
#        외국 사례의 제목·댓글 낱말로 한국어 규칙을 만들지 않음 (CLAUDE.md — 주제 신호로만).)
# ※ 연구·교육용 — 구매 권유가 아니다.
"""해외 화제 살림 물건 — 해외 쇼츠 vs 한국 쇼츠 — python3 shopping/source/global_topics.py [--quota 3600] [--refresh] | --selftest"""
import argparse
import hashlib
import json
import logging
import re
import statistics
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import target_topics as tt  # noqa: E402 — 한국 쪽 측정·댓글·성공 기준은 그대로
from target_topics import orr, pc  # noqa: E402

VERSION = "v1.0.1"
ROOT, TOPIC = tt.ROOT, tt.TOPIC
LOG = logging.getLogger("global_topics")
WINDOW_DAYS = 180
ABROAD_TTL_H = 72
NON_LATIN_SCRIPT = re.compile(r"[\u0600-\u06FF\u0900-\u0DFF\u0E00-\u0E7F\u1000-\u109F]")   # 아랍·인도 여러 글자·태국·미얀마
KANA = re.compile(r"[\u3040-\u30FF]")
LANG_OK = {"en": lambda t: not NON_LATIN_SCRIPT.search(t) and not re.search(r"[가-힣\u3040-\u30FF]", t), "ja": lambda t: bool(KANA.search(t))}

# (이름, 한국어 검색어, 한국 제목 핵심 낱말, 해외 검색어, 해외 나라, 해외 언어, 해외 제목 핵심 낱말, 해외 화제 근거(짧게), 이어지는 물건, 조심)
CANDIDATES = [
    ("전동 회전 청소솔", "전동 청소솔", "전동|회전\\s?솔|스핀|청소\\s?솔|브러시", "electric spin scrubber", "US", "en", "spin|scrubber|scrub",
     "미국 틱톡 'TikTok made me buy it' 2026 목록 단골", "무선 전동 청소솔", ""),
    ("핑크 스터프 (만능 세정 페이스트)", "핑크스터프", "핑크\\s?스터프|pink\\s?stuff|만능\\s?세정|페이스트", "the pink stuff cleaning paste", "US", "en", "pink stuff|paste",
     "영국 발 · 미국 틱톡 저가 만능 세정제", "만능 세정 페이스트", "생활화학제품 표시"),
    ("가스레인지 틈새 커버", "가스레인지 틈새", "틈새|틈막이|가스레인지|인덕션", "stove gap cover", "US", "en", "gap|stove",
     "미국 #KitchenTok 목록", "실리콘 틈새 커버", ""),
    ("실리콘 늘어나는 뚜껑", "실리콘 뚜껑", "실리콘|뚜껑|덮개|랩", "silicone stretch lids", "US", "en", "stretch|silicone|lid",
     "미국 #KitchenTok '왜 이제 알았지' 물건", "실리콘 스트레치 뚜껑", ""),
    ("틈새 청소 도구", "틈새 청소 브러시", "틈새|창틀|레일|브러시|솔", "gap cleaning brush", "US", "en", "gap|crevice|brush",
     "미국 틱톡숍 생활용품 매출 상위 (2026-10 넷째 주 — TokConnect·FastMoss)", "틈새·창틀 청소 솔", ""),
    ("싱크대 무선 LED 조명", "싱크대 조명", "조명|led|센서|무드등|등\\b", "under cabinet lights", "US", "en", "light|led",
     "미국 틱톡 2026 '가장 바이럴한 집 물건' 목록", "무선 센서 LED 바", ""),
    ("전동 다지기", "무선 다지기", "다지기|초퍼|차퍼|채칼", "electric vegetable chopper", "US", "en", "chopper|chop",
     "미국 틱톡 2026 '가장 바이럴한 집 물건' 목록", "무선 전동 다지기", ""),
    ("속이 보이는 에어프라이어", "투명 에어프라이어", "투명|유리|보이는|창|에어\\s?프라이어", "見える エアフライヤー", "JP", "ja", "見える|エアフライヤー|ノンフライヤー",
     "닛케이 트렌디 2026 히트 상품 22위", "창 있는 에어프라이어", ""),
    ("욕실에 뿌려 두는 세정제", "욕실 뿌리는 세정제", "뿌리|뿌려|분사|욕실|화장실", "お風呂にピタッ", "JP", "ja", "ピタッ|お風呂|マジックリン",
     "닛케이 트렌디 2026 히트 상품 23위 (가오 매직클린)", "욕실 세정 스프레이", "생활화학제품 표시"),
    ("아이랩 (끓는 물에 쓰는 비닐 팩)", "아이랩", "아이랩|ailap|비닐|폴리백|지퍼백", "アイラップ", "JP", "ja", "アイラップ",
     "일본 SNS '시간 절약 물건' 단골 (이와타니)", "내열 폴리 팩", "식품 — 효능 말 ✗"),
    ("눌러서 재는 세제 디스펜서", "세제 디스펜서", "디스펜서|계량|펌프|세제통", "ニトリ 計量 ボトル", "JP", "ja", "計量|ボトル|ディスペンサー",
     "일본 니토리 — SNS 화제로 품절 (2026 검색 발췌)", "계량 펌프 디스펜서", ""),
    ("일회용 도마 시트", "일회용 도마", "일회용|도마|시트", "使い捨て まな板シート", "JP", "ja", "まな板|使い捨て",
     "일본 '편리 물건' 순위 상위", "일회용 도마 시트", ""),
    ("일회용 변기솔", "일회용 변기솔", "일회용|변기|솔", "流せる トイレブラシ", "JP", "ja", "トイレブラシ|流せる",
     "일본 '편리 물건' 순위 상위", "일회용 변기솔", "생활화학제품 표시"),
    ("수건 스트리핑 (쉰내 빼기)", "수건 쉰내", "쉰내|스트리핑|수건|냄새", "laundry stripping towels", "US", "en", "strip|towel",
     "미국 틱톡 — 한 영상 680만 회 (2020년대 초부터 이어짐)", "산소계 표백제·세탁 세제", "생활화학제품 표시"),
    ("반려동물 털 롤러", "고양이털 제거", "털|롤러|돌돌이|제거", "chom chom roller", "US", "en", "chom|pet hair|roller",
     "미국 버즈피드 틱톡 물건 목록", "재사용 털 제거 롤러", ""),
    ("해외에서 화제 된 한국 살림템", "외국인 한국 살림템", "외국인|해외|외국|한국", "korean household items", "US", "en", "korean|korea",
     "영국·미국에서 빨간 목장갑 등 (2026-06 기사) · 영국 #KoreanSkincare +189% (2026)", "목장갑·수세미 등 한국 생활용품", ""),
]


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, str) and ' ' in v else v}" for k, v in kv.items()))


def abroad_search(api, cache_dir, q, region, lang, since, refresh=False):
    """해외 쇼츠 검색 (조회수 순 50개). 캐시 global_search/<나라>_<해시>.json (72시간)."""
    d = cache_dir / "global_search"
    d.mkdir(parents=True, exist_ok=True)
    f = d / f"{region}_{hashlib.sha1((q + '|' + lang).encode()).hexdigest()[:16]}.json"
    if f.is_file() and not refresh:
        try:
            j = json.loads(f.read_text("utf-8"))
            if (datetime.now(timezone.utc) - datetime.fromisoformat(j["fetched"])).total_seconds() / 3600 < ABROAD_TTL_H:
                return j["ids"], True
        except (OSError, ValueError, KeyError):
            pass
    data = api.get("search", part="snippet", q=q, type="video", order="viewCount", regionCode=region, relevanceLanguage=lang,
                   videoDuration="short", publishedAfter=since, maxResults=50)
    ids = [it["id"]["videoId"] for it in (data or {}).get("items", []) if it.get("id", {}).get("videoId")]
    f.write_text(json.dumps({"fetched": datetime.now(timezone.utc).isoformat(timespec="seconds"), "q": q, "region": region, "ids": ids}, ensure_ascii=False), "utf-8")
    return ids, False


def abroad_measure(infos, core_rx, now, max_seconds=180, lang=None):
    """해외 쪽 숫자 — 3분 이하 · 라이브 아님 · 제목 핵심 낱말 · 최근 180일 · v1.0.1 그 나라 말 제목만 (LANG_OK)."""
    rx = re.compile(core_rx, re.I)
    rows, dropped_lang = [], 0
    ok_lang = LANG_OK.get(lang, lambda t: True)
    for i in infos:
        if i.get("live") or i.get("was_live") or not i.get("duration") or i["duration"] > max_seconds:
            continue
        if not rx.search(i.get("title") or ""):
            continue
        if not ok_lang(i.get("title") or ""):
            dropped_lang += 1
            continue
        ad = tt.age_days(i.get("published"), now)
        if ad is None or ad > WINDOW_DAYS + 1:
            continue
        rows.append({"id": i["id"], "title": i.get("title"), "channel": i.get("channel"), "views": int(i.get("view_count") or 0), "age": round(ad, 1)})
    v = sorted(r["views"] for r in rows)
    return {"n": len(rows), "median": int(statistics.median(v)) if v else 0, "over_1m": sum(1 for x in v if x >= 1_000_000),
            "sum": sum(v), "top": sorted(rows, key=lambda r: -r["views"])[:3], "dropped_lang": dropped_lang}


def ratio(abroad, korea):
    """기회 신호 = 해외 100만+ 쇼츠 수 ÷ (한국 같은 갈래 쇼츠 수 + 1) — 순서만 볼 것 (나라 크기가 다름)."""
    return round(abroad["over_1m"] / (korea["n"] + 1), 2)


def selftest():
    now = datetime(2026, 11, 29, tzinfo=timezone.utc)
    infos = [{"id": "a", "title": "Electric spin scrubber hack", "duration": 30, "published": "2026-11-01T00:00:00Z", "view_count": 3_000_000},
             {"id": "b", "title": "spin scrubber", "duration": 600, "published": "2026-11-01T00:00:00Z", "view_count": 9},
             {"id": "c", "title": "cat video", "duration": 20, "published": "2026-11-01T00:00:00Z", "view_count": 9},
             {"id": "d", "title": "scrubber old", "duration": 20, "published": "2025-01-01T00:00:00Z", "view_count": 9_000_000}]
    infos.append({"id": "e", "title": "Electric Spin Scrubber से बाथरूम", "duration": 30, "published": "2026-11-01T00:00:00Z", "view_count": 2_000_000})
    m = abroad_measure(infos, "spin|scrubber", now, lang="en")
    assert m["n"] == 1 and m["over_1m"] == 1 and m["median"] == 3_000_000 and m["dropped_lang"] == 1, m
    assert abroad_measure([{"id": "j", "title": "アイラップ活用", "duration": 30, "published": "2026-11-01T00:00:00Z", "view_count": 5}], "アイラップ", now, lang="ja")["n"] == 1
    assert ratio({"over_1m": 10}, {"n": 4}) == 2.0
    assert len(CANDIDATES) == 16 and all(len(c) == 10 for c in CANDIDATES)
    print("[SELFTEST] ok — 해외 쇼츠", m["n"], "100만+", m["over_1m"], "· 후보", len(CANDIDATES))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--quota", type=int, default=3600)
    ap.add_argument("--comments", type=int, default=6)
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log_level, format="%(message)s", stream=sys.stdout)
    if a.selftest:
        selftest()
        return 0
    t0 = datetime.now(timezone.utc)
    rules, off_topic = tt.load_rules()
    key, src = orr.load_api_key(TOPIC)
    if not key:
        log("START", logging.ERROR, error="YOUTUBE_API_KEY 없음", next="환경 변수 YOUTUBE_API_KEY 를 넣고 다시")
        return 1
    cache = ROOT / TOPIC / "result" / "outliers" / ".cache"
    kl = pc.KeyLedger(key)
    api, state = orr.Api(key, min(a.quota, kl.left()), ledger=kl, what="global_topics", topic=TOPIC), orr.new_state()
    since = (t0 - timedelta(days=WINDOW_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    log("START", tool=f"global_topics.py {VERSION}", candidates=len(CANDIDATES), window_days=WINDOW_DAYS, quota=api.quota if hasattr(api, "quota") else a.quota,
        ledger_left=kl.left(), key_source=src)
    results = []
    for name, kq, kcore, fq, region, lang, fcore, why, items, caution in CANDIDATES:
        try:
            f_ids, f_cached = abroad_search(api, cache, fq, region, lang, since, a.refresh)
            f_infos = orr.fetch_video_infos(api, cache, f_ids, state)
            k_ids, k_cached = orr.cached_search(api, cache, kq, since, "short", WINDOW_DAYS, orr.SEARCH_TTL_HOURS, a.refresh)
        except orr.QuotaStop as e:
            log("SEARCH", logging.WARNING, cand=name, stop=str(e), next="할당량 초기화(한국 17:00) 뒤 다시 — 받은 것은 캐시로 0단위")
            break
        k_infos = orr.fetch_video_infos(api, cache, k_ids, state)
        subs = orr.fetch_channel_subs(api, cache, list({i.get("channel_id") for i in k_infos if i.get("channel_id")}), state)
        abroad = abroad_measure(f_infos, fcore, t0, lang=lang)
        korea, rows = tt.measure(k_infos, subs, kcore, t0, rules, off_topic)
        cms = []
        for r in tt.pick_for_comments(korea, rows, a.comments):
            try:
                c, _ = tt.fetch_top_comments(api, cache, r["id"], a.refresh)
                cms += c
            except orr.QuotaStop:
                break
            except Exception as e:  # noqa: BLE001 — 댓글 막힌 쇼츠는 건너뜀
                log("COMMENTS", logging.WARNING, cand=name, video=r["id"], error=repr(e)[:100])
        korea["signals"] = tt.comment_signals(cms)
        m = {"name": name, "kq": kq, "fq": fq, "region": region, "why": why, "items": items, "caution": caution,
             "abroad": abroad, "korea": korea, "opportunity": ratio(abroad, korea), "cached": [f_cached, k_cached]}
        results.append(m)
        log("CAND", name=name, abroad_n=abroad["n"], abroad_dropped_lang=abroad["dropped_lang"], abroad_median=abroad["median"], abroad_1m=abroad["over_1m"], korea_n=korea["n"],
            korea_median=korea["median"], korea_wins=korea["small_wins"], korea_usable=korea["usable_wins"], korea_1m=korea["over_1m"],
            intent=korea["signals"]["intent_rate"], opportunity=m["opportunity"], quota_used=api.used)
    out_dir = ROOT / TOPIC / "result" / "next_topic"
    (out_dir / "global_topics.json").write_text(json.dumps({"version": VERSION, "asof": t0.isoformat(timespec="seconds"), "rules": rules,
                                                             "results": results}, ensure_ascii=False, indent=1), "utf-8")
    write_md(out_dir / "global_topics.md", results, t0, api.used)
    if api.used:
        kl.note_run("global_topics", TOPIC, api.used)
        pc.Ledger(TOPIC).add(api.used, "global_topics", forward=False)
    log("DONE", out="shopping/result/next_topic/global_topics.md", candidates=len(results), quota_used=api.used,
        seconds=round((datetime.now(timezone.utc) - t0).total_seconds(), 1))
    return 0


def write_md(path, results, t0, used):
    L = [f"# 해외에서 화제 된 살림 물건 — 해외 쇼츠 vs 한국 쇼츠 (`shopping/source/global_topics.py` {VERSION})", "",
         f"만든 때 {t0.strftime('%Y-%m-%d %H:%M')}Z · 후보 {len(results)}개 × (해외 쇼츠 검색 1번 + 한국 쇼츠 검색 1번 · 최근 {WINDOW_DAYS}일 · 조회수 순 50개) + 한국 쇼츠 6편 인기 댓글 · "
         f"할당량 {used}단위 · **숫자만 — 판단은 `global_topic_pick.md`**", "",
         "> 해외 = 그 나라(미국 US · 일본 JP) 말 검색 · 제목 핵심 낱말이 든 3분 이하 쇼츠 · **v1.0.1: 그 나라 말 제목만** (미국 검색에 섞인 인도·아랍 글자 제목은 뺌 — 표의 '뺀 수'). 한국 = `target_topics.py` 와 같은 측정 (작은 채널 성공 = `analysis_rules.toml` [shorts] · "
         "쓸 수 있는 성공 = 유명인·전문가·다이소 고리 없는 것). **기회 신호** = 해외 100만+ 수 ÷ (한국 쇼츠 수 + 1) — 나라 크기가 달라 순서만 봄. "
         "검색 상위 50개라 잘된 쪽으로 치우침.", "",
         "| 후보 | 해외 (나라) 쇼츠 · 가운데값 · 100만+ (말이 달라 뺀 수) | 한국 쇼츠 · 가운데값 · 100만+ | 한국 작은 채널 성공 (쓸 수 있는) | 살 마음 | 기회 신호 | 해외 화제 근거 | 조심 |",
         "|---|---|---|---|---|---|---|---|"]
    for m in sorted(results, key=lambda m: (-m["opportunity"], -m["abroad"]["over_1m"])):
        a, k = m["abroad"], m["korea"]
        L.append(f"| **{m['name']}** | {a['n']} · {a['median']:,} · {a['over_1m']} ({m['region']} · 뺀 {a.get('dropped_lang', 0)}) | {k['n']} · {k['median']:,} · {k['over_1m']} | "
                 f"{k['small_wins']} ({k['usable_wins']}) | {k['signals']['intent_rate']:.1%} | {m['opportunity']} | {m['why']} | {m['caution'] or '—'} |")
    L += ["", "## 후보마다 — 해외에서 가장 많이 본 쇼츠 · 한국 쪽 (쓸 수 있는 성공 · 없으면 많이 본 것)", ""]
    for m in sorted(results, key=lambda m: (-m["opportunity"], -m["abroad"]["over_1m"])):
        a, k = m["abroad"], m["korea"]
        fa = " / ".join(f"[{(r['title'] or '')[:40]}](https://youtube.com/shorts/{r['id']}) {r['views']:,}회" for r in a["top"]) or "없음"
        src = k["usable"][:3] or k["top"][:2]
        ko = " / ".join(f"[{(r['title'] or '')[:36]}](https://youtube.com/shorts/{r['id']}) {r['views']:,}회" for r in src) or "없음"
        L.append(f"- **{m['name']}** (해외 '{m['fq']}' · 한국 '{m['kq']}' · 물건: {m['items']})")
        L.append(f"  - 해외: {fa}")
        L.append(f"  - 한국: {ko}")
    path.write_text("\n".join(L) + "\n", "utf-8")


if __name__ == "__main__":
    sys.exit(main())
