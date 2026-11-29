#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0.2 — 2026-11-29 — 같은 댓글 한 번만 (같은 영상이 승인 자료와 새 검색에 다 있으면 두 번 셌음 — 글 앞 80자로 거름). 할당량 0.
# (v1.0.1 — 2026-11-29 — 승인 롱폼은 물건 낱말이 든 댓글만 (v1.0.0 은 제목에 물건 낱말이 든 영상의 댓글을 모두 넣어 여러 물건을 다룬 영상의 다른 물건 댓글이 섞임 — 예 '청소' 359 → 221). 새 검색 영상 댓글은 그대로 (제목으로 고른 영상). 할당량 0 (캐시로 다시).)
# (v1.0.0 — 2026-11-29 — 새로 (사용자 지시 2026-11-29 "속이 보이는 에어프라이어 이걸 사면 뭐가 좋은데? 타겟이 가장 공감할 수 있는 부분을오 찾아봐").
#   물건 하나(PRODUCTS)에 대해 시청자 댓글의 '불편·걱정'을 갈래(themes)로 센다 → 그 물건(예: 속이 보이는 창·유리 용기)이 푸는 갈래와 푸지 못하는 갈래를 나눔.
#   자료 ① 승인 롱폼 댓글 (W_*/comments.jsonl — 4050 여성 검색어로 모은 316편 · 할당량 0) 중 물건 낱말이 든 댓글 + 제목에 물건 낱말이 든 영상의 댓글 전부
#        ② 새 검색 (PRODUCTS.queries — 쇼츠·롱폼 · 조회수 순) 상위 영상마다 인기 댓글 100개 (target_topics.fetch_top_comments 와 같은 캐시 · 1단위/편)
#   댓글 한 개가 여러 갈래에 들 수 있음 · 만든 이·광고·도배 댓글 뺌 · 작성자 이름·채널 ID 저장 ✗ (CLAUDE.md).
#   숫자만 — 판단은 Claude 가 shopping/result/items/<물건>_empathy.md 에. 갈래 낱말은 첫 판 (거침 — 예 문장으로 확인).)
# ※ 연구·교육용 — 구매 권유가 아니다.
"""물건별 시청자 불편·걱정 갈래 — python3 shopping/source/pain_points.py airfryer [--quota 800] [--per-query 6] | --selftest"""
import argparse
import glob
import json
import logging
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import target_topics as tt  # noqa: E402
from target_topics import orr, pc  # noqa: E402
from item_scan import SPAM  # noqa: E402

VERSION = "v1.0.2"
ROOT, TOPIC = tt.ROOT, tt.TOPIC
LOG = logging.getLogger("pain_points")

# 갈래 = (이름, 낱말 규칙, 이 물건이 푸는가 — '예'·'일부'·'아니오'·'단점' + 한 줄)
PRODUCTS = {
    "airfryer": {
        "label": "속이 보이는 에어프라이어 (창·유리 용기)",
        "mention": r"에어\s?프라이어|에프\b|에어프|air\s?fryer|글라스\s?프라이어",
        "queries": [("유리 에어프라이어", "short"), ("에어프라이어 꿀팁", "short"), ("에어프라이어 단점", "short"),
                    ("에어프라이어 추천", "medium"), ("유리 에어프라이어", "medium"), ("에어프라이어 세척", "medium")],
        "themes": [
            ("중간에 열어 봐야 함 · 익었는지 모름", r"열어\s?(봐|보|확인|서)|열고\s?(확인|봐)|꺼내\s?(서|봐|보)|중간에|뒤집|익었는지|익는지|덜\s?익|안\s?익|확인하", "예 — 창으로 보면서"),
            ("타거나 태움", r"타(서|버|요|고|더|네|는)\b|탔|태워|태움|탄\s?(내|맛|부분)|새까맣|까맣게|타버", "일부 — 보면서 꺼낼 수 있음"),
            ("세척 · 기름때 · 바스켓 닦기", r"세척|설거지|닦(기|는|아|으)|기름때|기름\s?(튀|때)|청소|씻(기|어|는)|식세기|식기\s?세척기", "일부 — 유리 용기면 통째 씻기·식세기 (모델마다)"),
            ("코팅 벗겨짐 · 유해 걱정", r"코팅|벗겨|테플론|불소|유해|환경\s?호르몬|발암|미세\s?플라스틱|스텐|스테인(리스|레스)|유리\s?(용기|바스켓|통)", "예 — 유리 용기 (코팅 없음 — 모델마다)"),
            ("냄새 · 연기", r"냄새|연기|탄내|매캐", "아니오"),
            ("소음", r"소음|시끄|조용", "아니오 (저소음 모델은 따로)"),
            ("크기 · 자리 · 용량", r"크기|자리|공간|부피|용량|작아|작은|커서|크다|대용량|\d+\s?(l|L|리터)\b", "아니오 — 유리형은 작을 수 있음"),
            ("전기요금", r"전기\s?(요금|세|료)|전력|와트|소비\s?전력|누진", "아니오"),
            ("가격", r"가격|비싸|저렴|싸(게|다|네)|가성비|할인", "아니오"),
            ("고장 · 깨짐 · 내구", r"고장|a/?s\b|에이에스|망가|깨지|깨져|깨질|금이|파손|내구|수명", "단점 — 유리는 깨질 수 있음"),
            ("무게", r"무거|무게|가벼", "단점 — 유리는 무거울 수 있음"),
            ("몇 도 · 몇 분 (조리법 질문)", r"몇\s?도|몇\s?분|\d{2,3}\s?도|온도|레시피", "일부 — 보면서 맞춤"),
        ],
    },
}
NEED = re.compile(r"\?|궁금|어떻게|알려|뭐가|어떤|있나요|되나요|인가요|할까요")


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, str) and ' ' in v else v}" for k, v in kv.items()))


def approved_comments(mention_rx):
    """① 승인 롱폼 — 물건 낱말이 든 댓글만 (v1.0.1 — 답글 포함, 만든 이 댓글 뺌)."""
    out = []
    for d in sorted(glob.glob(str(ROOT / TOPIC / "result" / "outliers" / "W_*"))):
        p = Path(d)
        try:
            meta = json.loads((p / "metadata.json").read_text("utf-8"))
        except (OSError, ValueError):
            meta = {}
        title = str(meta.get("title") or "")
        f = p / "comments.jsonl"
        if not f.is_file():
            continue
        for line in f.open(encoding="utf-8"):
            try:
                c = json.loads(line)
            except ValueError:
                continue
            t = c.get("text") or ""
            if c.get("creator") or c.get("is_creator"):
                continue
            if mention_rx.search(t):
                out.append({"text": t, "likes": int(c.get("likes") or 0), "src": "승인 롱폼", "video": p.name[2:], "title": title[:40]})
    return out


def classify(cms, themes):
    rows = {name: [] for name, _, _ in themes}
    rx = [(name, re.compile(r, re.I)) for name, r, _ in themes]
    none = 0
    for c in cms:
        hit = False
        for name, r in rx:
            if r.search(c["text"]):
                rows[name].append(c)
                hit = True
        none += not hit
    return rows, none


def selftest():
    th = PRODUCTS["airfryer"]["themes"]
    cms = [{"text": "중간에 열어서 확인하기 귀찮아요", "likes": 3}, {"text": "코팅 벗겨져서 버렸어요", "likes": 10}, {"text": "바스켓 세척이 제일 힘들어요", "likes": 1},
           {"text": "좋아요", "likes": 0}, {"text": "다 탔어요 ㅠ 몇 도로 해야 하나요?", "likes": 2}]
    rows, none = classify(cms, th)
    assert len(rows["중간에 열어 봐야 함 · 익었는지 모름"]) == 1 and len(rows["코팅 벗겨짐 · 유해 걱정"]) == 1 and len(rows["세척 · 기름때 · 바스켓 닦기"]) == 1, rows
    assert len(rows["타거나 태움"]) == 1 and len(rows["몇 도 · 몇 분 (조리법 질문)"]) == 1 and none == 1, (rows, none)
    print("[SELFTEST] ok — 갈래", len(th), "· 안 든 댓글", none)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("product", nargs="?", default="airfryer", choices=sorted(PRODUCTS))
    ap.add_argument("--quota", type=int, default=800)
    ap.add_argument("--per-query", type=int, default=6)
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=a.log_level, format="%(message)s", stream=sys.stdout)
    if a.selftest:
        selftest()
        return 0
    t0 = datetime.now(timezone.utc)
    P = PRODUCTS[a.product]
    mention = re.compile(P["mention"], re.I)
    cms = approved_comments(mention)
    log("APPROVED", product=a.product, comments=len(cms), videos=len({c["video"] for c in cms}))
    key, src = orr.load_api_key(TOPIC)
    cache = ROOT / TOPIC / "result" / "outliers" / ".cache"
    kl = pc.KeyLedger(key)
    api, state = orr.Api(key, min(a.quota, kl.left()), ledger=kl, what="pain_points", topic=TOPIC), orr.new_state()
    since = (t0 - timedelta(days=365)).strftime("%Y-%m-%dT%H:%M:%SZ")
    vids = {}
    for q, dur in P["queries"]:
        try:
            ids, cached = orr.cached_search(api, cache, q, since, dur, 365, orr.SEARCH_TTL_HOURS, a.refresh)
        except orr.QuotaStop as e:
            log("SEARCH", logging.WARNING, q=q, stop=str(e))
            break
        infos = orr.fetch_video_infos(api, cache, ids, state)
        ok = [i for i in infos if mention.search(i.get("title") or "") and not i.get("live") and int(i.get("comment_count") or 0) > 0
              and tt.HANGUL.search(i.get("title") or "")]
        ok.sort(key=lambda i: -int(i.get("view_count") or 0))
        for i in ok[: a.per_query]:
            vids.setdefault(i["id"], {"title": i.get("title"), "views": int(i.get("view_count") or 0), "q": q, "dur": dur})
        log("SEARCH", q=q, dur=dur, found=len(infos), on_topic=len(ok), cached=cached, quota_used=api.used)
    new = []
    for vid, v in vids.items():
        try:
            c, _ = tt.fetch_top_comments(api, cache, vid, a.refresh)
        except orr.QuotaStop:
            break
        except Exception as e:  # noqa: BLE001
            log("COMMENTS", logging.WARNING, video=vid, error=repr(e)[:100])
            continue
        new += [{"text": x["text"], "likes": x["likes"], "src": "새 검색", "video": vid, "title": (v["title"] or "")[:40]} for x in c if not x.get("creator")]
    allc, seen, dup = [], set(), 0
    for c in cms + new:                                            # v1.0.2: 같은 댓글 한 번만
        k = re.sub(r"\s+", " ", c["text"]).strip()[:80]
        if not k or SPAM.search(c["text"]):
            continue
        if k in seen:
            dup += 1
            continue
        seen.add(k)
        allc.append(c)
    rows, none = classify(allc, P["themes"])
    res = []
    for name, _, solves in P["themes"]:
        r = rows[name]
        res.append({"theme": name, "solves": solves, "n": len(r), "share": round(len(r) / max(len(allc), 1), 3),
                    "likes": sum(c["likes"] for c in r), "need": sum(1 for c in r if NEED.search(c["text"])),
                    "examples": [{"text": c["text"].replace("\n", " ")[:80], "likes": c["likes"], "src": c["src"]} for c in sorted(r, key=lambda c: -c["likes"])[:4]]})
    out_dir = ROOT / TOPIC / "result" / "items"
    out_dir.mkdir(parents=True, exist_ok=True)
    meta = {"version": VERSION, "asof": t0.isoformat(timespec="seconds"), "product": a.product, "label": P["label"], "comments": len(allc),
            "approved": len(cms), "new": len(new), "new_videos": len(vids), "none": none, "dup": dup, "quota_used": api.used}
    (out_dir / f"{a.product}_pain.json").write_text(json.dumps({**meta, "themes": res, "videos": vids}, ensure_ascii=False, indent=1), "utf-8")
    L = [f"# {P['label']} — 시청자 댓글의 불편·걱정 갈래 (`shopping/source/pain_points.py` {VERSION})", "",
         f"만든 때 {t0.strftime('%Y-%m-%d %H:%M')}Z · 댓글 {len(allc):,}개 (승인 롱폼 — 물건 낱말이 든 것 {len(cms):,} · 새 검색 {len(vids)}편 인기 댓글 {len(new):,}) · 같은 댓글 {dup:,}개 뺌 · 어느 갈래에도 안 든 댓글 {none:,} · 할당량 {api.used}단위 · "
         "**숫자만 — 판단은 `" + a.product + "_empathy.md`**", "",
         "> 한 댓글이 여러 갈래에 들 수 있음 · 낱말 규칙은 첫 판 (거침 — 예 문장으로 확인) · 물음 = 그 갈래 댓글 중 묻는 말(?·궁금·어떻게…)이 든 것 · "
         "'이 물건이 푸나' = Claude 판단 칸 (모델마다 다름).", "",
         "| 갈래 | 댓글 | 몫 | 좋아요 합 | 물음 | 이 물건이 푸나 |", "|---|---|---|---|---|---|"]
    for r in sorted(res, key=lambda r: -r["n"]):
        L.append(f"| **{r['theme']}** | {r['n']} | {r['share']:.1%} | {r['likes']:,} | {r['need']} | {r['solves']} |")
    L += ["", "## 갈래마다 — 좋아요 많은 댓글 (작성자 이름 없음)", ""]
    for r in sorted(res, key=lambda r: -r["n"]):
        L.append(f"- **{r['theme']}** ({r['n']}개)")
        for e in r["examples"]:
            L.append(f"  - 「{e['text']}」 (좋아요 {e['likes']} · {e['src']})")
    L += ["", "## 새 검색에서 댓글을 읽은 영상", ""]
    for vid, v in sorted(vids.items(), key=lambda kv: -kv[1]["views"]):
        L.append(f"- [{(v['title'] or '')[:50]}](https://youtu.be/{vid}) {v['views']:,}회 · '{v['q']}' ({'쇼츠' if v['dur'] == 'short' else '롱폼'})")
    (out_dir / f"{a.product}_pain.md").write_text("\n".join(L) + "\n", "utf-8")
    if api.used:
        kl.note_run("pain_points", TOPIC, api.used)
        pc.Ledger(TOPIC).add(api.used, "pain_points", forward=False)
    log("DONE", out=f"shopping/result/items/{a.product}_pain.md", comments=len(allc), quota_used=api.used,
        seconds=round((datetime.now(timezone.utc) - t0).total_seconds(), 1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
