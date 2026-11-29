#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-29 — 최초. 사용자 지시 2026-11-29 "성공, 실패 사례를 참고했을 때 지금 쓰고 있는 대본 주제가 적절해? 아니면 더 보완할 수 있으면 해봐"
#   (같은 날 "아니 대본 보완하지 말고 주제에 대해서만 하라고") — 한 주제(제목 낱말)를 골라, 실패 분석과 **같은 범위**(tools/fail_reasons.py — 같은 채널 안 비교)에서
#   그 주제 영상의 실패·잘된·성공 비율을 바탕과 견주고, 각도(한국 개인 · 월가·거장 · 계산·과거 확인 · 결정 질문)·국면·길이로 나눠 봄.
# CHANGELOG
#   v1.0 2026-11-29  최초 — rate · split · 채널 쏠림 · 11월(또는 --since) 목록 · selftest
# ※ 연구·교육용 — 투자 조언이 아님. 제목 낱말만 보므로 썸네일·대본 탓은 모름. 표본이 작은 줄(10편 미만·3채널 이하)은 '채널 효과일 수 있음'.
"""python3 tools/topic_fit.py <주제폴더> --match '<정규식>' --name <파일이름> [--since 2026-11-01] [--log-level INFO]
   → <주제>/result/next_topic/topic_fit/<파일이름>.md   (해석은 next_topic.md 에 — 이 파일은 숫자만)"""
from __future__ import annotations

import argparse
import datetime as dt
import logging
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
VERSION = "v1.0"
KST = dt.timezone(dt.timedelta(hours=9))

# 각도 = 제목 낱말 (주제와 상관없이 같은 정의 — 바꾸면 VERSION·CHANGELOG 에)
ANGLES = {
    "한국 개인 (서학개미·개미·개인)": r"서학개미|개미|개인",
    "월가·거장 이름": r"월가|헤지펀드|버핏|드러켄밀러|마이클 버리|젠슨|골드만|JP모건|모건스탠리|거장|큰손|손정의",   # '버리' 만은 '레버리지'에 걸려 뺌
    "계산·과거 확인": r"계산|백테스트|실제 데이터|해 보니|해보니|돌려|원문|확인했습니다|전부 확인|결과는|한 번 있었던",
    "결정 질문 (사도 될까·물타기·버틸까·반등)": r"사도 될까|매수 기회|물타기|버틸까|들고 가도|지금 사|살까|반등",
}
REGIME_GROUPS = {"폭락 직후·폭락 뒤 반등·공포": ("폭락 직후", "폭락 뒤 반등", "공포"), "급등 직후": ("급등 직후",), "평온·조정": ("평온", "조정")}
LEN_GROUPS = [(0, 8, "8분 미만"), (8, 12, "8~12분"), (12, 10 ** 6, "12분 이상")]
SMALL_N, SMALL_CH = 10, 3


def log(stage: str, level: int = logging.INFO, **kw) -> None:
    logging.log(level, f"[{stage}] [{dt.datetime.now(KST).isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kw.items()))


def rate(L: list[dict]) -> dict:
    n = len(L)
    f = sum(1 for x in L if x.get("fail"))
    h = sum(1 for x in L if x.get("hit"))
    ok = sum(1 for x in L if x.get("ok"))
    ch = Counter(x["ch"] for x in L if x.get("ok"))
    return {"n": n, "ch": len({x["ch"] for x in L}), "fail": f, "hit": h, "ok": ok,
            "fail_pct": round(f / n * 100, 1) if n else None, "hit_pct": round(h / n * 100, 1) if n else None,
            "ok_pct": round(ok / n * 100, 1) if n else None, "ok_channels": len(ch), "ok_top_ch_share": round(max(ch.values()) / ok * 100) if ok else None}


def row(name: str, r: dict, base: dict) -> str:
    if not r["n"]:
        return f"| {name} | 0 | — | — | — | — | — |"
    small = " ⚠️ 표본 작음" if r["n"] < SMALL_N or r["ch"] <= SMALL_CH else ""
    conc = f" · 성공 {r['ok_channels']}채널 (한 채널 {r['ok_top_ch_share']}%)" if r["ok"] else ""
    return (f"| {name}{small} | {r['n']} | {r['ch']} | {r['fail_pct']}% (×{r['fail_pct'] / base['fail_pct']:.2f}) | {r['hit_pct']}% | "
            f"**{r['ok_pct']}%** (×{r['ok_pct'] / base['ok_pct']:.2f}){conc} | {r['ok']} |")


def build(folder: str, match: str, name: str, since: str) -> Path:
    import fail_reasons as fr
    import market_data as md
    import studio_board as sb
    import topic_state
    if folder in topic_state.disabled():
        log("SKIP", folder=folder, note="꺼 둔 주제 — 하지 않음")
        raise SystemExit(0)
    S = sb.success_rules(folder)
    F, _words, _fmts = fr.load_cfg(folder)
    M = md.load(folder)
    if not M:
        raise SystemExit("[LOAD] ❌ 시장 숫자 없음 — python3 tools/market_data.py <주제> fetch 먼저")
    pool = fr.load_pool(folder, S, M)
    if not pool:
        raise SystemExit("[LOAD] ❌ 영상 0 — 캐시가 풀려 있지 않음: python3 tools/cloud_run.py <주제> cache-load 먼저")
    known = fr.classify(pool, F)
    allk = [x for L in known.values() for x in L]
    base = rate(allk)
    pat = re.compile(match, re.I)
    T = [x for x in allk if pat.search(x["t"])]
    t = rate(T)
    log("POOL", folder=folder, base=base["n"], channels=base["ch"], match=match, topic=t["n"], topic_ok=t["ok"], topic_fail=t["fail"])
    lines = [f"# 주제 점검 — 제목에 `{match}` (같은 채널 안 비교 범위)", "",
             f"VERSION: `tools/topic_fit.py {VERSION}` 가 만듦 · {dt.datetime.now(KST).isoformat(timespec='minutes')} · 손으로 고치지 않음 (해석은 `next_topic.md`).",
             "※ 연구·교육용 — 투자 조언이 아님. 바탕 = `fail_why/00_all.md` 와 같은 범위 · 실패 = 같은 채널 평소 × "
             f"{F['REL_MAX']} 이하 + 점수 {F['SCORE_MAX']} 미만 · 잘된 = 평소 × {F['HIT_REL']} 이상 · 성공 = `analysis_rules.toml [success]`. "
             f"제목 낱말만 봄 · 10편 미만이거나 3채널 이하인 줄은 ⚠️ (채널 효과일 수 있음).", "",
             "| 묶음 | 영상 | 채널 | 실패 (바탕 대비) | 잘된 | 성공 (바탕 대비) | 성공 수 |", "|---|---|---|---|---|---|---|",
             f"| 바탕 (모든 영상) | {base['n']:,} | {base['ch']} | {base['fail_pct']}% | {base['hit_pct']}% | {base['ok_pct']}% | {base['ok']} |",
             row(f"**제목에 `{match}`**", t, base)]
    for nm, p in ANGLES.items():
        q = re.compile(p, re.I)
        a, b = rate([x for x in T if q.search(x["t"])]), rate([x for x in T if not q.search(x["t"])])
        lines += [row(f"  + {nm}", a, base), row(f"  − {nm} 없음", b, base)]
        log("ANGLE", angle=nm, with_n=a["n"], with_ok=a["ok"], without_n=b["n"], without_ok=b["ok"])
    for nm, regs in REGIME_GROUPS.items():
        lines.append(row(f"  국면: {nm}", rate([x for x in T if x["reg"] in regs]), base))
    for lo, hi, nm in LEN_GROUPS:
        lines.append(row(f"  길이: {nm}", rate([x for x in T if lo <= x["m"] < hi]), base))
    chs = Counter(x["ch"] for x in T)
    okc = Counter(x["ch"] for x in T if x["ok"])
    lines += ["", f"- 영상이 많은 채널: " + " · ".join(f"{c} {n}" for c, n in chs.most_common(6)),
              f"- 성공 사례 채널: " + (" · ".join(f"{c} {n}" for c, n in okc.most_common()) or "없음"), "",
              f"## {since} 뒤 영상 (올린 날 순 · 평소 대비 = 하루 조회수 ÷ 그 채널 평소)", "",
              "| 올린 날 | 국면 | 길이 | 판정 | 평소 대비 | 제목 | 채널 |", "|---|---|---|---|---|---|---|"]
    for x in sorted(T, key=lambda x: x["pub"]):
        if x["pub"] >= since:
            tag = " · ".join(s for s, c in (("성공", x["ok"]), ("잘된", x["hit"]), ("실패", x["fail"])) if c) or "—"
            title = x["t"].replace("|", "｜")[:70]
            lines.append(f"| {x['pub']} | {x['reg']} | {round(x['m'])}분 | {tag} | ×{x['rel']:.2f} | [{title}](https://www.youtube.com/watch?v={x['id']}) | {x['ch']} |")
    od = ROOT / folder / "result/next_topic/topic_fit"
    od.mkdir(parents=True, exist_ok=True)
    p = od / f"{name}.md"
    p.write_text("\n".join(lines) + "\n", "utf-8")
    log("WRITE", md=str(p.relative_to(ROOT)), topic=t["n"], ok_pct=t["ok_pct"], fail_pct=t["fail_pct"])
    return p


def selftest() -> int:
    ok = True
    L = [{"ch": "a", "fail": True, "hit": False, "ok": False}, {"ch": "a", "fail": False, "hit": True, "ok": True},
         {"ch": "b", "fail": False, "hit": True, "ok": True}, {"ch": "b", "fail": False, "hit": False, "ok": False}]
    r = rate(L)
    for nm, cond in (("영상·채널 수", r["n"] == 4 and r["ch"] == 2), ("비율", r["fail_pct"] == 25.0 and r["hit_pct"] == 50.0 and r["ok_pct"] == 50.0),
                     ("성공 채널 쏠림", r["ok_channels"] == 2 and r["ok_top_ch_share"] == 50), ("빈 묶음", rate([])["ok_pct"] is None),
                     ("'버리'가 '레버리지'에 안 걸림", not re.search(ANGLES["월가·거장 이름"], "SOXL 레버리지 ETF"))):
        print(("PASS " if cond else "FAIL ") + nm)
        ok = ok and cond
    print("selftest: " + ("OK" if ok else "FAIL"))
    return 0 if ok else 1


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="주제 점검 — 한 주제의 성공·실패 비율 (같은 채널 안 비교 범위)")
    ap.add_argument("folder", nargs="?", default="stock")
    ap.add_argument("--match", default=r"SOXL|속슬", help="제목 정규식 (대소문자 무시)")
    ap.add_argument("--name", default="soxl", help="결과 파일 이름")
    ap.add_argument("--since", default="2026-11-01", help="아래 목록에 넣을 올린 날 (이 날부터)")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=getattr(logging, a.log_level), format="%(message)s", stream=sys.stdout)
    if a.folder == "selftest":
        return selftest()
    build(a.folder, a.match, a.name, a.since)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
