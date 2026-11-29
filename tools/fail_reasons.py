#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-29 — 최초. 실패 사례 목록 + '하지 말 것' (같은 채널 안 비교) — 사용자 지시 2026-11-29
#          "실패 사례 목록도 정리해서 하지말아야 될 것도 분석해".
#
# CHANGELOG
#   v1.0 2026-11-29  run · selftest. 정의(<주제>/analysis_rules.toml [fail] · 낱말 묶음 [fail_words]):
#     · 바탕 = 성공 비율을 재는 범위와 같음 (compare.csv · 뺀 것 아님 · 한글 제목 · 구독자 1~MAX_SUBS (숨긴 채널 뺌) · MIN_MINUTES 분 이상 ·
#       올린 지 MIN_AGE_DAYS~MAX_AGE_DAYS 일 · 국면을 알 수 있음) — success_reasons.pool_rates 와 같은 거르기.
#     · 채널 평소 = 그 채널 바탕 영상의 하루 조회수 가운데값 (그 채널 영상 MIN_CHANNEL_VIDEOS 편 이상일 때만 — 적으면 평소를 모름).
#     · 실패 = 하루 조회수 ≤ 채널 평소 × REL_MAX **이고** 점수(구독자당 하루 조회수) < SCORE_MAX (평소가 높은 채널의 '덜 된' 영상을 실패로 부르지 않게).
#     · 잘된 영상 = 하루 조회수 ≥ 채널 평소 × HIT_REL.  성공 사례 = [success] 규칙(outlier_research.success_core).
#     · 꼴마다(제목 꼴 · 낱말 묶음 · 형식 · 주제 묶음 · 길이 · 국면 · 제목 길이) 실패 비율·잘된 비율·성공 비율 + **같은 채널 안 비교**
#       (실패작·잘된 영상이 둘 다 있는 채널마다 '실패작 중 그 꼴 몫 − 잘된 영상 중 그 꼴 몫'의 평균 · 그 차이가 +인 채널 수).
#     · '하지 말 것' 후보 = 실패 비율 ≥ 바탕 × LIFT · 잘된 비율 ≤ 바탕 · 영상 MIN_N 편 이상 · 채널 MIN_CHANNELS 곳 이상 · 같은 채널 안 차이도 +.
#     결과 = <주제>/result/next_topic/fail_why/00_all.md (손으로 고치지 않음 — 해석은 next_topic.md) · fail_cases.csv (실패 사례 전부).
#
# 쓰는 법
#   python3 tools/fail_reasons.py stock [--log-level DEBUG]
#   python3 tools/fail_reasons.py selftest
# 한계: 실패작은 자료(댓글·대본·썸네일)를 받지 않음 → 제목·길이·주제·형식·올린 시기만 봄. 클릭률·지속률은 공개 자료에 없음.
# ※ 연구·교육용 — 투자 조언이 아님.
from __future__ import annotations

import argparse
import csv
import datetime as dt
import logging
import re
import statistics as st
import sys
import time
import tomllib
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import market_data as md          # noqa: E402
import outlier_research as orr    # noqa: E402
import success_reasons as sr      # noqa: E402

VERSION = "v1.0"
ROOT = Path(__file__).resolve().parent.parent
KST = dt.timezone(dt.timedelta(hours=9))
DEFAULT_FAIL = {"REL_MAX": 0.3, "SCORE_MAX": 0.01, "HIT_REL": 2.0, "MIN_CHANNEL_VIDEOS": 4, "MIN_N": 30, "MIN_CHANNELS": 5, "LIFT": 1.3, "LIST_TOP": 80}
MIN_BUCKETS = [(4, 8, "4~8분"), (8, 15, "8~15분"), (15, 30, "15~30분"), (30, 60, "30~60분"), (60, 10 ** 6, "60분 넘음")]
LEN_BUCKETS = [(0, 26, "제목 25자 이하"), (26, 41, "제목 26~40자"), (41, 61, "제목 41~60자"), (61, 10 ** 6, "제목 61자 넘음")]


def log(stage: str, level: int = logging.INFO, **kv) -> None:
    ts = dt.datetime.now(KST).isoformat(timespec="seconds")
    logging.log(level, f"[{stage}] [{ts}] " + " ".join(f"{k}={v}" for k, v in kv.items()))


def load_cfg(folder: str) -> tuple[dict, dict, dict]:
    """→ (실패 설정, 낱말 묶음 {이름: 정규식}, 형식 {이름: 정규식})."""
    p = ROOT / folder / "analysis_rules.toml"
    d = tomllib.loads(p.read_text("utf-8")) if p.is_file() else {}
    F = {**DEFAULT_FAIL, **(d.get("fail") or {})}
    words = {k: re.compile(v, re.I) for k, v in (d.get("fail_words") or {}).items()}
    fmts = {}
    for k, v in (d.get("format") or {}).items():
        try:
            fmts[k] = re.compile(v, re.I)
        except re.error as e:
            log("CONFIG", logging.WARNING, note="형식 정규식 오류 — 뺌", name=k, error=str(e)[:80])
    return F, words, fmts


def bucket(x: float, table) -> str:
    return next((name for lo, hi, name in table if lo <= x < hi), "")


def load_pool(folder: str, S: dict, M: dict) -> list[dict]:
    """success_reasons.pool_rates 와 같은 범위 — 영상마다 하루 조회수·점수·국면·성공."""
    p = ROOT / folder / "result/outliers/compare.csv"
    C = ROOT / folder / "result/outliers/.cache"
    if not p.is_file():
        raise SystemExit(f"[LOAD] ❌ {p.relative_to(ROOT)} 없음 — python3 tools/cloud_run.py {folder} analyze 먼저")
    out, skipped = [], Counter()
    for r in csv.DictReader(p.open(encoding="utf-8-sig")):
        if r.get("exclude"):
            skipped["뺀 영상"] += 1
            continue
        if not sr.HANGUL.search(r.get("title", "")):
            skipped["한글 제목 아님"] += 1
            continue
        try:
            subs, v, a, m = float(r["subs"] or 0), float(r["views"] or 0), float(r["age_days"] or 0), float(r["minutes"] or 0)
        except ValueError:
            skipped["숫자 읽기 실패"] += 1
            continue
        if subs <= 0:
            skipped["구독자 숨김"] += 1
            continue
        if subs > S["MAX_SUBS"] or m < S["MIN_MINUTES"] or not (S["MIN_AGE_DAYS"] <= a <= S["MAX_AGE_DAYS"]):
            skipped["범위 밖"] += 1
            continue
        d = sr.read_json(C / f"{r['id']}.json", {}) or {}
        ps = d.get("published")
        reg = sr.regime_at(dt.datetime.fromisoformat(ps.replace("Z", "+00:00")), M).get("regime") if ps else None
        if not reg:
            skipped["국면 모름"] += 1
            continue
        vpd = v / max(a, 1)
        out.append({"id": r["id"], "t": r["title"], "ch": r.get("channel", ""), "subs": subs, "v": v, "a": a, "m": m, "vpd": vpd,
                    "score": vpd / max(subs, 100), "reg": reg, "theme": r.get("theme", "") or "(묶음 없음)", "pub": (ps or "")[:10],
                    "tags": d.get("tags") or [], "desc": d.get("description") or "",
                    "ok": bool(orr.success_core({"subs": subs, "views": v, "age_days": a, "views_per_day": vpd}, S))})
    log("POOL", folder=folder, videos=len(out), success=sum(x["ok"] for x in out), skipped=dict(skipped))
    return out


def classify(pool: list[dict], F: dict) -> dict:
    """채널 평소 → 실패·잘된 영상 표시. → {채널: [영상]} (평소를 아는 채널만)."""
    by = defaultdict(list)
    for x in pool:
        by[x["ch"]].append(x)
    known = {}
    for ch, L in by.items():
        med = st.median(x["vpd"] for x in L) if len(L) >= F["MIN_CHANNEL_VIDEOS"] else None
        for x in L:
            x["ch_n"], x["ch_med"] = len(L), med
            x["rel"] = x["vpd"] / med if med else None
            x["fail"] = bool(med and x["rel"] <= F["REL_MAX"] and x["score"] < F["SCORE_MAX"])
            x["hit"] = bool(med and x["rel"] >= F["HIT_REL"])
        if med:
            known[ch] = L
    n = sum(len(L) for L in known.values())
    log("FAIL", rule=f"하루 조회수 ≤ 채널 평소 × {F['REL_MAX']} · 점수 < {F['SCORE_MAX']} · 채널 영상 {F['MIN_CHANNEL_VIDEOS']}편 이상",
        channels_known=len(known), videos_known=n, fails=sum(x["fail"] for L in known.values() for x in L),
        hits=sum(x["hit"] for L in known.values() for x in L), fail_channels=sum(1 for L in known.values() if any(x["fail"] for x in L)))
    return known


def features(x: dict, words: dict, fmts: dict) -> list[str]:
    """영상 하나의 꼴 목록 — '분류: 이름'."""
    t = x["t"]
    out = [f"제목 꼴: {k}" for k in sr.title_feats(t)]
    out += [f"낱말 묶음: {k}" for k, rx in words.items() if rx.search(t)]
    head = " | ".join([t, x["ch"], " ".join(map(str, x["tags"]))])
    fm = next((k for k, rx in fmts.items() if rx.search(head) or rx.search(x["desc"][:150])), "정보·해설 (그 밖)")
    out += [f"형식: {fm}", f"주제 묶음: {x['theme']}", f"길이: {bucket(x['m'], MIN_BUCKETS)}", f"국면: {x['reg']}", f"제목 길이: {bucket(len(t), LEN_BUCKETS)}"]
    return out


def feature_table(known: dict, words: dict, fmts: dict, F: dict) -> tuple[list[dict], dict]:
    vids = [x for L in known.values() for x in L]
    for x in vids:
        x["feats"] = features(x, words, fmts)
    N = len(vids)
    base = {"n": N, "fail": sum(x["fail"] for x in vids) / N if N else 0, "hit": sum(x["hit"] for x in vids) / N if N else 0,
            "ok": sum(x["ok"] for x in vids) / N if N else 0}
    by = defaultdict(list)
    for x in vids:
        for f in x["feats"]:
            by[f].append(x)
    pair_ch = {ch: L for ch, L in known.items() if any(x["fail"] for x in L) and any(x["hit"] for x in L)}
    rows = []
    for f, L in by.items():
        n = len(L)
        fr, hr, sr_ = sum(x["fail"] for x in L) / n, sum(x["hit"] for x in L) / n, sum(x["ok"] for x in L) / n
        diffs, plus = [], 0
        for ch, CL in pair_ch.items():
            fl, hl = [x for x in CL if x["fail"]], [x for x in CL if x["hit"]]
            d = sum(f in x["feats"] for x in fl) / len(fl) - sum(f in x["feats"] for x in hl) / len(hl)
            if any(f in x["feats"] for x in fl + hl):
                diffs.append(d)
                plus += d > 0
        rows.append({"f": f, "n": n, "ch": len({x["ch"] for x in L}), "fail_ch": len({x["ch"] for x in L if x["fail"]}),
                     "fail": fr, "hit": hr, "ok": sr_, "lift": fr / base["fail"] if base["fail"] else None,
                     "within": sum(diffs) / len(diffs) if diffs else None, "within_ch": len(diffs), "within_plus": plus})
    for r in rows:
        r["dont"] = bool(r["n"] >= F["MIN_N"] and r["fail_ch"] >= F["MIN_CHANNELS"] and r["lift"] and r["lift"] >= F["LIFT"]
                         and r["hit"] <= base["hit"] and r["within"] is not None and r["within"] > 0)
        r["do"] = bool(r["n"] >= F["MIN_N"] and r["ch"] >= F["MIN_CHANNELS"] and r["lift"] is not None and r["lift"] <= 1 / F["LIFT"]
                       and r["hit"] >= base["hit"] and r["within"] is not None and r["within"] < 0)
    log("FEATURE", features=len(rows), dont=sum(r["dont"] for r in rows), do=sum(r["do"] for r in rows), pair_channels=len(pair_ch),
        base_fail=round(base["fail"] * 100, 1), base_hit=round(base["hit"] * 100, 1))
    base["pair_channels"] = len(pair_ch)
    return rows, base


def pct(x):
    return "–" if x is None else f"{x * 100:.1f}%"


def write(folder: str, known: dict, rows: list[dict], base: dict, F: dict, words: dict, t0: float) -> Path:
    od = ROOT / folder / "result/next_topic/fail_why"
    od.mkdir(parents=True, exist_ok=True)
    vids = [x for L in known.values() for x in L]
    fails = sorted((x for x in vids if x["fail"]), key=lambda x: (-x["ch_med"], x["rel"]))
    with (od / "fail_cases.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "title", "channel", "subs", "views", "age_days", "published", "views_per_day", "channel_median_vpd", "rel", "score", "regime", "theme", "features"])
        for x in fails:
            w.writerow([x["id"], x["t"], x["ch"], int(x["subs"]), int(x["v"]), round(x["a"], 1), x["pub"], round(x["vpd"], 1), round(x["ch_med"], 1),
                        round(x["rel"], 3), round(x["score"], 4), x["reg"], x["theme"], " / ".join(x["feats"])])
    L, A = [], None
    A = L.append
    A("# 실패 사례 — 무엇을 하지 말아야 하나 (같은 채널 안 비교)\n")
    A(f"VERSION: `tools/fail_reasons.py {VERSION}` 가 만듦 (손으로 고치지 않음 — 해석은 `next_topic.md`). 사용자 지시 2026-11-29 \"실패 사례 목록도 정리해서 하지말아야 될 것도 분석해\".")
    A("※ 연구·교육용 — 투자 조언이 아님. **실패작은 자료(댓글·대본·썸네일)를 받지 않아 제목·길이·주제·형식·올린 시기만 봄.** 클릭률·시청 지속률은 공개 자료에 없음.\n")
    A("## 0. 정의\n")
    A(f"- 바탕 = 성공 비율을 재는 범위와 같음 (`compare.csv` · 한글 제목 · 구독자 숨긴 채널 뺌 · 구독자 5만 이하 · 4분 이상 · 올린 지 7~180일) 중 **채널 영상이 {F['MIN_CHANNEL_VIDEOS']}편 이상인 채널** — 채널 {len(known)}곳 · 영상 {base['n']:,}편.")
    A(f"- 채널 평소 = 그 채널 영상들 하루 조회수의 가운데값. **실패 = 하루 조회수 ≤ 평소 × {F['REL_MAX']} 이고 점수(구독자당 하루 조회수) < {F['SCORE_MAX']}** (성공 기준 0.1 의 1/10). 잘된 영상 = 평소 × {F['HIT_REL']} 이상.")
    A(f"- 결과: **실패 {sum(x['fail'] for x in vids):,}편 ({pct(base['fail'])})** · 잘된 영상 {sum(x['hit'] for x in vids):,}편 ({pct(base['hit'])}) · 성공 사례 {sum(x['ok'] for x in vids):,}편 ({pct(base['ok'])}) · 실패작·잘된 영상이 둘 다 있는 채널 {base['pair_channels']}곳.")
    A(f"- '하지 말 것' 후보 = 실패 비율 ≥ 바탕 × {F['LIFT']} · 잘된 비율 ≤ 바탕 · 영상 {F['MIN_N']}편 이상 · 실패작이 나온 채널 {F['MIN_CHANNELS']}곳 이상 · **같은 채널 안에서도 실패작 쪽에 더 많음**(채널마다 '실패작 중 몫 − 잘된 영상 중 몫'의 평균 > 0). 반대 조건 = '해 볼 것'.")
    A(f"- 낱말 묶음(제목) = `analysis_rules.toml [fail_words]`: " + " · ".join(f"{k} `{rx.pattern}`" for k, rx in words.items()) + "\n")

    def table(title, sel, note=""):
        A(f"## {title}\n")
        if note:
            A(note + "\n")
        A("| 꼴 | 영상 | 채널 | 실패 비율 (바탕 대비) | 잘된 비율 | 성공 비율 | 같은 채널 안 (실패 − 잘된 · 더 많은 채널) |")
        A("|---|---|---|---|---|---|---|")
        for r in sel:
            A(f"| {r['f']} | {r['n']:,} | {r['ch']} | {pct(r['fail'])} (×{r['lift']:.2f}) | {pct(r['hit'])} | {pct(r['ok'])} | "
              + (f"{r['within'] * 100:+.1f}%p · {r['within_plus']}/{r['within_ch']}곳" if r["within"] is not None else "–") + " |")
        if not sel:
            A("| (조건을 넘는 꼴 없음) | | | | | | |")
        A("")
    dont = sorted((r for r in rows if r["dont"]), key=lambda r: -(r["lift"] or 0))
    do = sorted((r for r in rows if r["do"]), key=lambda r: (r["lift"] or 9))
    table("1. ❌ 하지 말 것 후보 (실패 쪽에 몰린 꼴)", dont, f"바탕: 실패 비율 {pct(base['fail'])} · 잘된 비율 {pct(base['hit'])} · 성공 비율 {pct(base['ok'])}.")
    table("2. ✅ 해 볼 것 (실패가 적고 잘된 쪽에 몰린 꼴)", do)
    A("## 3. 꼴 전부 (분류마다 — 영상 수 순)\n")
    A("| 꼴 | 영상 | 채널 | 실패 비율 (바탕 대비) | 잘된 비율 | 성공 비율 | 같은 채널 안 |")
    A("|---|---|---|---|---|---|---|")
    for r in sorted(rows, key=lambda r: (r["f"].split(":")[0], -r["n"])):
        if r["n"] < 10:
            continue
        A(f"| {r['f']} | {r['n']:,} | {r['ch']} | {pct(r['fail'])} (×{r['lift']:.2f}) | {pct(r['hit'])} | {pct(r['ok'])} | "
          + (f"{r['within'] * 100:+.1f}%p · {r['within_plus']}/{r['within_ch']}" if r["within"] is not None else "–") + " |")
    A("")
    A("## 4. 같은 채널 — 잘된 영상 vs 실패작 (평소가 높은 채널부터 15곳)\n")
    A("| 채널 (구독자 · 평소 하루) | 가장 잘된 영상 (평소 대비) | 가장 안 된 실패작 (평소 대비) |")
    A("|---|---|---|")
    pairs = [(ch, L) for ch, L in known.items() if any(x["fail"] for x in L) and any(x["hit"] for x in L)]
    for ch, CL in sorted(pairs, key=lambda kv: -kv[1][0]["ch_med"])[:15]:
        hi = max(CL, key=lambda x: x["rel"])
        lo = min((x for x in CL if x["fail"]), key=lambda x: x["rel"])
        A(f"| {ch[:16]} ({int(CL[0]['subs']):,} · {CL[0]['ch_med']:,.0f}회) | [{hi['t'][:48].replace('|', '｜')}](https://www.youtube.com/watch?v={hi['id']}) ×{hi['rel']:.1f} | "
          f"[{lo['t'][:48].replace('|', '｜')}](https://www.youtube.com/watch?v={lo['id']}) ×{lo['rel']:.2f} |")
    A("")
    A(f"## 5. 실패 사례 목록 (평소가 높은 채널부터 {F['LIST_TOP']}편 — 전부 {len(fails):,}편은 `fail_cases.csv`)\n")
    A("| # | 올린 날 | 제목 | 채널 | 구독자 | 조회수 | 평소 대비 | 국면 | 주제 묶음 |")
    A("|---|---|---|---|---|---|---|---|---|")
    for i, x in enumerate(fails[:F["LIST_TOP"]], 1):
        A(f"| {i} | {x['pub']} | [{x['t'][:55].replace('|', '｜')}](https://www.youtube.com/watch?v={x['id']}) | {x['ch'][:14].replace('|', '｜')} | {int(x['subs']):,} | "
          f"{int(x['v']):,} | ×{x['rel']:.2f} | {x['reg']} | {x['theme']} |")
    A("")
    p = od / "00_all.md"
    p.write_text("\n".join(L) + "\n", "utf-8")
    log("WRITE", md=str(p.relative_to(ROOT)), csv=str((od / "fail_cases.csv").relative_to(ROOT)), fails=len(fails), dont=len(dont), do=len(do),
        sec=round(time.time() - t0, 1))
    return p


def run(folder: str) -> int:
    t0 = time.time()
    import studio_board as sb
    import topic_state
    if folder in topic_state.disabled():
        log("SKIP", folder=folder, note="꺼 둔 주제 — 하지 않음")
        return 0
    S = sb.success_rules(folder)
    F, words, fmts = load_cfg(folder)
    log("CONFIG", folder=folder, tool=VERSION, fail=F, words=len(words), formats=len(fmts))
    M = md.load(folder)
    if not M:
        log("LOAD", logging.WARNING, note="시장 숫자 없음 — python3 tools/market_data.py <주제> fetch 먼저")
        return 1
    pool = load_pool(folder, S, M)
    known = classify(pool, F)
    rows, base = feature_table(known, words, fmts, F)
    write(folder, known, rows, base, F, words, t0)
    return 0


def selftest() -> int:
    ok = True

    def check(name, cond):
        nonlocal ok
        print(("PASS " if cond else "FAIL ") + name)
        ok = ok and bool(cond)
    F = dict(DEFAULT_FAIL, MIN_N=2, MIN_CHANNELS=1)
    mk = lambda i, ch, vpd, t, score=0.001: {"id": f"v{i}", "t": t, "ch": ch, "subs": 5000, "v": vpd * 10, "a": 10, "m": 10, "vpd": vpd, "score": score,
                                             "reg": "평온", "theme": "x", "pub": "", "tags": [], "desc": "", "ok": False}
    pool = [mk(1, "A", 100, "오늘의 시황 정리"), mk(2, "A", 1000, "왜 개미는 잃나?"), mk(3, "A", 900, "SOXL 계산해 보니"), mk(4, "A", 3000, "반등 기회? 실제 데이터"),
            mk(5, "A", 50, "오늘의 시황 마감"), mk(6, "B", 10, "B 한 편")]
    known = classify(pool, F)
    check("채널 영상이 적으면 평소를 모름 (B 빠짐)", set(known) == {"A"})
    med = st.median([100, 1000, 900, 3000, 50])
    check("실패 = 평소 × 0.3 이하 · 점수 < 0.01", [x["id"] for x in pool if x["fail"]] == ["v1", "v5"] and med == 900)
    check("잘된 영상 = 평소 × 2 이상", [x["id"] for x in pool if x["hit"]] == ["v4"])
    words = {"시황·뉴스 요약": re.compile("시황|마감")}
    rows, base = feature_table(known, words, {}, F)
    r = next(x for x in rows if x["f"] == "낱말 묶음: 시황·뉴스 요약")
    check("꼴 실패 비율·같은 채널 안 차이", r["fail"] == 1.0 and r["within"] == 1.0 and r["dont"])
    pool2 = [dict(mk(1, "C", 100, "t"), score=0.5), mk(2, "C", 1000, "t"), mk(3, "C", 1000, "t"), mk(4, "C", 1000, "t")]
    classify(pool2, F)
    check("점수가 높으면 평소보다 적어도 실패 아님", not pool2[0]["fail"])
    print("selftest:", "OK" if ok else "FAIL")
    return 0 if ok else 1


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="실패 사례 목록 · 하지 말 것 (같은 채널 안 비교)")
    ap.add_argument("folder", nargs="?", default="stock")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=getattr(logging, a.log_level), format="%(message)s", stream=sys.stdout)
    if a.folder == "selftest":
        return selftest()
    return run(a.folder)


if __name__ == "__main__":
    raise SystemExit(main())
