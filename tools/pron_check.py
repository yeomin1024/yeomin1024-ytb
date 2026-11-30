#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-30 — 최초. 대본에서 '글자와 표준 발음이 다른' 낱말 후보를 찾고, 읽는 소리 사전(tts_lexicon.tsv)이 덮는지 보고.
#   사용자 지시 2026-11-30 "유가는 윳가 저점은 젖점 처럼 문자랑 실제 사람이 말하는 발음이 다른걸 찾아서 수정해야 될 것 같아"
#   (SOXL 가짜 반등 편 — TTS 가 유가[유까]·저점[저쩜]을 글자대로 [유가]·[저점]으로 읽음).
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
# | v1.0 | 2026-11-30 | 최초 — 한 어절 안 ① ㄹ 받침 + ㄷ·ㅅ·ㅈ (한자어 된소리: 결정[결쩡]·실적[실쩍]·일단[일딴]) ② 받침 없음·울림소리 받침 + 가·점·권·건·과·수·법·격 (유가[유까]·저점[저쩜]·증권[증꿘]·건수[건쑤]) ③ 받침 + 률 (확률[황뉼]·이익률[이잉뉼]) · 사전 적용 뒤 글에 후보가 남는지 | scan · main |
"""대본 → 발음 확인 후보 (사람이 고름 — 기계가 정하지 않음).

  python3 tools/pron_check.py <주제> <영상ID>          # 대본·사전 = <주제>/source/<영상ID>/
결과: [PRON] 줄 + 후보 표 (낱말 · 문장 번호 · 사전이 바꿨나).
쓰는 법 (guides/tts_guide.md 5-5): 후보 가운데 표준 발음이 글자와 다른 것만 사전에 '받침 없는 소리 그대로'(유가 → 유까) 넣는다.
  · 문법 낱말(기술주+가 · 관세+가 · 할지[할찌] 같은 자동 규칙)은 넣지 않는다 — 앞뒤 글을 붙여 좁힌다 ('날 주가가' → '날 주까가').
  · 사전은 글자 바꾸기라 '유가'가 '이유가' 안에서도 바뀜 → 넣은 뒤 이 도구를 다시 돌려 바뀐 문장을 눈으로 본다 (--show).
※ 연구·교육용 제작 도구.
"""
from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
VERSION = "v1.0"
CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"
JONG = [""] + list("ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ")
SINO_T = set("가점권건과수법격")          # 한자어 된소리가 잦은 뒤 글자 (價·點·權/券·件·科·數·法·格)
SONOR = ("", "ㄴ", "ㅁ", "ㅇ", "ㄹ")      # 받침 없음·울림소리 받침 (장애음 받침 뒤 된소리는 자동 규칙이라 모델이 읽음)
PARTICLE_GA = re.compile(r"[가-힣]+(?:주|세|재|체|아|사|자|지|표|도|례)가$")   # '기술주가'처럼 '가'가 조사로 보이는 꼴 — 표시만


def log(stage, **kv):
    print(f"[{stage}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()), flush=True)


def dec(c):
    o = ord(c) - 0xAC00
    return (CHO[o // 588], JONG[o % 28]) if 0 <= o < 11172 else None


def scan(sents):
    """→ {후보 조각: [(문장 번호, 종류)]} — 어절 안 앞 글자 하나를 붙여 보여 줌."""
    out = {}
    for i, s in enumerate(sents, 1):
        for tok in re.findall(r"[가-힣]+", s):
            for k in range(len(tok) - 1):
                a, b = dec(tok[k]), dec(tok[k + 1])
                if not a or not b:
                    continue
                kind = None
                if a[1] == "ㄹ" and b[0] in "ㄷㅅㅈ":
                    kind = "ㄹ+ㄷㅅㅈ"
                elif a[1] in SONOR and tok[k + 1] in SINO_T:
                    kind = "한자어 된소리?"
                elif a[1] and tok[k + 1] == "률":
                    kind = "률 콧소리"
                if kind:
                    frag = tok[max(0, k - 1):k + 2]
                    if kind == "한자어 된소리?" and tok[k + 1] == "가" and PARTICLE_GA.match(tok[:k + 2]):
                        kind += " (조사 '가'일 수 있음)"
                    out.setdefault(frag, []).append((i, kind))
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("topic"); ap.add_argument("vid")
    ap.add_argument("--show", action="store_true", help="사전이 바꾼 문장을 모두 보여 줌 (넣은 뒤 확인)")
    a = ap.parse_args(argv)
    import tts_narration as t
    src = ROOT / a.topic / "source" / a.vid
    txt = src / f"{a.vid}.txt"
    if not txt.exists():
        log("ERROR", file=txt, hint="대본 없음 — 주제·영상ID 확인"); return 1
    sents = [l.strip() for l in txt.read_text("utf-8").splitlines() if l.strip() and not l.lstrip().startswith("-")]
    lex = t.load_lexicon([ROOT / a.topic / "tts_lexicon.tsv", src / "tts_lexicon.tsv"])
    tts = [t.tts_text(s, lex) for s in sents]
    cands = scan(sents)
    log("PRON", tool=f"pron_check.py {VERSION}", script=txt.relative_to(ROOT), sentences=len(sents), lexicon_entries=len(lex), candidates=len(cands))
    print("| 조각 | 종류 | 문장 | 사전이 바꿈 |\n|---|---|---|---|")
    for frag, hits in sorted(cands.items(), key=lambda kv: kv[1][0][0]):
        nums = sorted({i for i, _ in hits})
        changed = all(frag not in tts[i - 1] for i in nums)
        print(f"| {frag} | {hits[0][1]} | {', '.join(map(str, nums[:12]))}{' …' if len(nums) > 12 else ''} | {'✅' if changed else '—'} |")
    if a.show:
        for i, (s, x) in enumerate(zip(sents, tts), 1):
            if s != x:
                print(f"  {i}: {x}")
    log("DONE", note="후보는 사람이 고름 — 표준 발음이 글자와 다를 때만 사전에 (guides/tts_guide.md 5-5)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
