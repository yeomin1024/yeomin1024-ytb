#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "이게 아니야 타겟이 공감할 수 있어야 하고 본인에게 도움이 될거라고 생각하게 해야된다고
#   꼭 물건과 관련 없어도 돼 타겟이 관심이 있어하고 해외에서는 화제가 됐지만 우리나라는 모르는 그런걸로 다시 찾아").
#   해외에서 화제 된 생활·건강·마음·잠 흐름(TRENDS — 근거 = 웹 검색, 판단 문서 출처 칸)마다
#   ① 한국에서 아는 정도 = 그 개념의 한국어 검색어로 쇼츠 검색 1번 (최근 365일 · 조회수 순 50개) → 제목에 개념 낱말이 든 쇼츠 수·조회수 (적을수록 '한국은 모름')
#   ② 해외 쇼츠 = 화제 정도가 기사로 분명치 않은 것만 (global_topics.abroad_search — 그 나라 말 제목만)
#   ③ 타깃 관심 = 승인 롱폼 댓글(4050 여성 검색어로 모은 316편 · 15만 개 · 할당량 0)에서 그 흐름이 닿는 생활 고민 낱말이 든 댓글 수
#   숫자만 — 판단은 Claude 가 shopping/result/next_topic/life_trend_pick.md 에. 건강 효능은 말하지 않음 (판단 문서에서 연구·공식 자료로만).
# ※ 연구·교육용 — 의학 조언·구매 권유가 아니다.
"""해외 화제 생활 흐름 — 한국 아는 정도 · 타깃 관심 — python3 shopping/source/life_trends.py [--quota 1800] | --selftest"""
import argparse
import glob
import json
import logging
import re
import statistics
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import target_topics as tt  # noqa: E402
import global_topics as gt  # noqa: E402
from target_topics import orr, pc  # noqa: E402

VERSION = "v1.0.0"
ROOT, TOPIC = tt.ROOT, tt.TOPIC
LOG = logging.getLogger("life_trends")
WINDOW_DAYS = 365

# (이름, 한국어 검색어, 한국 제목 개념 낱말, 해외 검색 (검색어, 나라, 말, 제목 낱말) 또는 None, 타깃 고민 낱말(승인 댓글), 해외 화제 근거(짧게))
TRENDS = [
    ("We Do Not Care Club — 갱년기 '이제 신경 안 써요'", "갱년기 신경 안 써", "신경\\s?안|안\\s?써|내려놓|위 두 낫|we do not care", None,
     "갱년기|폐경|열감|화끈|나이 드니|나이 들어|살림 지겹|집안일 (지겹|힘들)", "미국 — 회원 600만 · 책 NYT 2위 (2026-01) · 2025 여름부터"),
    ("수면 이혼 (따로 자기)", "수면 이혼", "수면\\s?이혼|각방|따로\\s?자", None,
     "코골이|코를 골|코 골|각방|남편.{0,8}(잠|자|코)|뒤척", "미국 성인 31% 따로 잠 (미국수면의학회 2025) · 코골이 36% (레즈메드 2026)"),
    ("일본식 인터벌 걷기 (3분 빨리·3분 천천히)", "인터벌 걷기", "인터벌|일본식\\s?걷기|속보|빨리\\s?걷|재패니즈", None,
     "걷기|걸어|산책|만보|만 보|운동", "2025 틱톡 · NYT·타임·포춘 (신슈대 2007 중장년 연구)"),
    ("중량 조끼 걷기 (뼈 건강)", "중량 조끼", "조끼|베스트|중량", ("weighted vest walking women", "US", "en", "weighted|vest"),
     "뼈|골다공|골밀도|관절|무릎", "미국 40대 이상 여성 — 갱년기 의사 팔로워 200만 · NPR '해롭진 않지만 더 나은 길 있음'"),
    ("스웨덴식 데스 클리닝 (죽기 전 정리)", "데스 클리닝", "데스\\s?클리닝|죽음\\s?정리|유품|생전\\s?정리", None,
     "정리|버리|비우|유품|짐|미니멀", "스웨덴 책(2017) · 미국 방송(2023) · 2026 기사 이어짐"),
    ("입 테이프 붙이고 자기", "입 테이프 수면", "입\\s?테이프|입막음|마우스\\s?테이프", ("mouth taping sleep", "US", "en", "mouth tap"),
     "잠|수면|불면|코골이|입 벌리", "미국 틱톡 — 40대 이후엔 수면무호흡 신호일 수 있음 (2026 기사)"),
    ("스칸디나비아 수면법 (이불 따로)", "이불 따로 덮기", "이불\\s?따로|스칸디나비아|각자\\s?이불", ("scandinavian sleep method", "US", "en", "scandinavian|duvet|blanket"),
     "이불|잠|수면|남편.{0,8}(잠|자)", "미국 틱톡 2024~"),
    ("파이버맥싱 (식이섬유 늘리기)", "식이섬유 챌린지", "식이섬유|파이버|섬유질", ("fibermaxxing", "US", "en", "fiber"),
     "변비|장 건강|장건강|배변|화장실을? 못", "2025 틱톡"),
    ("코르티솔 뱃살", "코르티솔 뱃살", "코르티솔|스트레스\\s?호르몬", ("cortisol belly", "US", "en", "cortisol"),
     "뱃살|살이 안 빠|살 안 빠|스트레스", "2025 틱톡"),
    ("온활 (몸 따뜻하게 — 일본 温活)", "온활", "온활|몸을?\\s?따뜻|체온\\s?올리", ("温活", "JP", "ja", "温活"),
     "손발이? 차|수족냉증|몸이 차|추위를? 많이|냉증", "일본 여성 생활 낱말"),
    ("소매틱 운동", "소매틱 운동", "소매틱|somatic", ("somatic exercises", "US", "en", "somatic"),
     "스트레스|긴장|어깨|목이? (아프|뻐근)|굳", "2024~2025 미국"),
]


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, str) and ' ' in v else v}" for k, v in kv.items()))


def approved_texts():
    out = []
    for f in glob.glob(str(ROOT / TOPIC / "result" / "outliers" / "W_*" / "comments.jsonl")):
        for line in open(f, encoding="utf-8"):
            try:
                c = json.loads(line)
            except ValueError:
                continue
            if not c.get("creator") and c.get("text"):
                out.append(c)
    return out


def korea_measure(infos, core_rx, now):
    """한국에서 아는 정도 — 3분 이하·한글 제목·개념 낱말·최근 365일."""
    rx = re.compile(core_rx, re.I)
    rows = []
    for i in infos:
        t = i.get("title") or ""
        if i.get("live") or i.get("was_live") or not i.get("duration") or i["duration"] > 180 or not tt.HANGUL.search(t) or not rx.search(t):
            continue
        ad = tt.age_days(i.get("published"), now)
        if ad is None or ad > WINDOW_DAYS + 1:
            continue
        rows.append({"id": i["id"], "title": t, "views": int(i.get("view_count") or 0), "age": round(ad)})
    v = sorted(r["views"] for r in rows)
    return {"n": len(rows), "median": int(statistics.median(v)) if v else 0, "over_100k": sum(1 for x in v if x >= 100_000),
            "top": sorted(rows, key=lambda r: -r["views"])[:3]}


def selftest():
    now = datetime(2026, 11, 29, tzinfo=timezone.utc)
    infos = [{"id": "a", "title": "수면 이혼 해 보니", "duration": 40, "published": "2026-10-01T00:00:00Z", "view_count": 120000},
             {"id": "b", "title": "수면 이혼 롱폼", "duration": 600, "published": "2026-10-01T00:00:00Z", "view_count": 5},
             {"id": "c", "title": "cat", "duration": 40, "published": "2026-10-01T00:00:00Z", "view_count": 5}]
    m = korea_measure(infos, "수면\\s?이혼", now)
    assert m["n"] == 1 and m["over_100k"] == 1, m
    assert len(TRENDS) == 11 and all(len(t) == 6 for t in TRENDS)
    print("[SELFTEST] ok — 한국 쇼츠", m["n"], "· 후보", len(TRENDS))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--quota", type=int, default=1800)
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log_level, format="%(message)s", stream=sys.stdout)
    if a.selftest:
        selftest()
        return 0
    t0 = datetime.now(timezone.utc)
    texts = approved_texts()
    log("APPROVED", comments=len(texts))
    key, src = orr.load_api_key(TOPIC)
    cache = ROOT / TOPIC / "result" / "outliers" / ".cache"
    kl = pc.KeyLedger(key)
    api, state = orr.Api(key, min(a.quota, kl.left()), ledger=kl, what="life_trends", topic=TOPIC), orr.new_state()
    since = (t0 - timedelta(days=WINDOW_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    since_abroad = (t0 - timedelta(days=gt.WINDOW_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    results = []
    for name, kq, kcore, abroad_q, worry_rx, why in TRENDS:
        wrx = re.compile(worry_rx, re.I)
        worry = [c for c in texts if wrx.search(c["text"])]
        try:
            ids, k_cached = orr.cached_search(api, cache, kq, since, "short", WINDOW_DAYS, orr.SEARCH_TTL_HOURS, a.refresh)
            korea = korea_measure(orr.fetch_video_infos(api, cache, ids, state), kcore, t0)
            abroad = None
            if abroad_q:
                fq, region, lang, fcore = abroad_q
                f_ids, _ = gt.abroad_search(api, cache, fq, region, lang, since_abroad, a.refresh)
                abroad = gt.abroad_measure(orr.fetch_video_infos(api, cache, f_ids, state), fcore, t0, lang=lang)
        except orr.QuotaStop as e:
            log("SEARCH", logging.WARNING, trend=name, stop=str(e), next="할당량 초기화(한국 17:00) 뒤 다시 — 받은 것은 캐시로 0단위")
            break
        m = {"name": name, "kq": kq, "why": why, "korea": korea, "abroad": abroad,
             "worry_n": len(worry), "worry_share": round(len(worry) / max(len(texts), 1), 4), "worry_likes": sum(int(c.get("likes") or 0) for c in worry),
             "worry_examples": [c["text"].replace("\n", " ")[:70] for c in sorted(worry, key=lambda c: -int(c.get("likes") or 0))[:3]]}
        results.append(m)
        log("TREND", name=name, korea_n=korea["n"], korea_median=korea["median"], korea_100k=korea["over_100k"],
            abroad_median=abroad["median"] if abroad else "-", abroad_1m=abroad["over_1m"] if abroad else "-", worry_n=len(worry), quota_used=api.used)
    out_dir = ROOT / TOPIC / "result" / "next_topic"
    (out_dir / "life_trends.json").write_text(json.dumps({"version": VERSION, "asof": t0.isoformat(timespec="seconds"), "approved_comments": len(texts),
                                                           "results": results}, ensure_ascii=False, indent=1), "utf-8")
    L = [f"# 해외에서 화제 된 생활 흐름 — 한국에서 아는 정도 · 타깃 관심 (`shopping/source/life_trends.py` {VERSION})", "",
         f"만든 때 {t0.strftime('%Y-%m-%d %H:%M')}Z · 후보 {len(results)}개 · 한국 쇼츠 검색 (최근 {WINDOW_DAYS}일 · 조회수 순 50개 · 제목에 개념 낱말) · "
         f"해외 쇼츠는 화제 정도가 기사로 분명치 않은 것만 · 타깃 관심 = 승인 롱폼 댓글 {len(texts):,}개 중 그 고민 낱말이 든 댓글 · 할당량 {api.used}단위 · "
         "**숫자만 — 판단은 `life_trend_pick.md`**", "",
         "> 한국 쇼츠가 적고 가운데값이 낮을수록 '한국은 아직 모름'. 타깃 관심은 4050 여성 검색어로 모은 살림·쇼핑 영상 댓글이라 치우침이 있음 (건강 영상 댓글이 아님) — 후보끼리 견주는 데만.", "",
         "| 흐름 | 한국 쇼츠 (개념 낱말) · 가운데값 · 10만+ | 해외 쇼츠 가운데값 · 100만+ | 타깃 고민 댓글 (몫) | 해외 화제 근거 |", "|---|---|---|---|---|"]
    for m in sorted(results, key=lambda m: (m["korea"]["n"], -m["worry_n"])):
        k, ab = m["korea"], m["abroad"]
        ab_txt = f"{ab['median']:,} · {ab['over_1m']}" if ab else "— (기사 근거)"
        L.append(f"| **{m['name']}** | {k['n']} · {k['median']:,} · {k['over_100k']} | {ab_txt} | "
                 f"{m['worry_n']:,} ({m['worry_share']:.2%}) | {m['why']} |")
    L += ["", "## 흐름마다 — 한국 쇼츠 (있으면) · 타깃 고민 댓글 예", ""]
    for m in sorted(results, key=lambda m: (m["korea"]["n"], -m["worry_n"])):
        ko = " / ".join(f"[{r['title'][:34]}](https://youtube.com/shorts/{r['id']}) {r['views']:,}회" for r in m["korea"]["top"]) or "없음"
        L.append(f"- **{m['name']}** (한국어 검색 '{m['kq']}') — 한국: {ko}")
        L.append(f"  - 타깃 고민 댓글: {' / '.join('「' + e + '」' for e in m['worry_examples']) or '없음'}")
    (out_dir / "life_trends.md").write_text("\n".join(L) + "\n", "utf-8")
    if api.used:
        kl.note_run("life_trends", TOPIC, api.used)
        pc.Ledger(TOPIC).add(api.used, "life_trends", forward=False)
    log("DONE", out="shopping/result/next_topic/life_trends.md", trends=len(results), quota_used=api.used,
        seconds=round((datetime.now(timezone.utc) - t0).total_seconds(), 1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
