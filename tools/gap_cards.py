#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-11-30 — 최초. 음성 없는 화면(경고 카드 등)을 두 문장 사이에 N초 끼울 때, 그 뒤 모든 시각을 같은 규칙으로 미룸.
#   사용자 지시 2026-11-30 "2번으로 하고 5장으로 넘어가지전 3초간 화면 따로 만들어서 띄워" (SOXL 가짜 반등 편 — 문장 99 와 100 사이 3초 투자 경고).
#   대본 '[장면]' 카드는 문구 길이로 4~8초 공백을 TTS 가 만들어서 3초가 안 됨 → 음성은 그대로 두고 합칠 때 끼움.
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
# | v1.0 | 2026-11-30 | 최초 — 설정 = 대본 폴더 package.json "gap_cards": [{before_sentence, seconds}] · 끼우는 자리 = 앞 문장 끝과 그 문장 시작의 가운데 (tts_narration.json 실제 시각) · srt(한국어 자막을 영상 시각으로 · 앞 문장 자막은 카드 앞에서 끝) · audio(무음을 끼운 48kHz 소리) · show | load · shift · cmd_srt · cmd_audio |
"""음성 없는 화면을 문장 사이에 끼우기 — 시각 계산 한 곳.

  python3 tools/gap_cards.py show  <주제> <영상ID>              # 끼우는 자리(음성 시각)·길이 · 문장마다 영상 시각
  python3 tools/gap_cards.py srt   <주제> <영상ID>              # <영상ID>.srt (align-audio 결과 = 음성 시각) → 영상 시각 (원본은 <영상ID>.audio.srt 로 남김 · 두 번 돌려도 같음)
  python3 tools/gap_cards.py audio <주제> <영상ID> <out.wav>    # narration.mp3 → 48kHz(soxr) + 무음 끼움 (합치기용)
설정이 없으면 아무것도 미루지 않음. subs_tool.py (v1.3.1) 가 언어별 자막을 만들 때 같은 shift 를 씀. 연구·교육용 제작 도구.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION = "v1.0"
SR = 48000


def log(stage, **kv):
    print(f"[{stage}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()), flush=True)


def src_dir(topic, vid):
    return ROOT / topic / "source" / vid


def load(topic, vid):
    """→ [{'before': n, 'seconds': s, 'at': 음성 시각(끼우는 자리)}] (자리 순) · 설정 없으면 []."""
    d = src_dir(topic, vid)
    pj, mj = d / "package.json", d / "tts_narration.json"
    if not pj.exists():
        return []
    cards = json.loads(pj.read_text("utf-8")).get("gap_cards") or []
    if not cards:
        return []
    items = {x["n"]: x for x in json.loads(mj.read_text("utf-8"))["items"]}
    out = []
    for c in cards:
        n = int(c["before_sentence"])
        if n - 1 not in items or n not in items:
            raise SystemExit(f"[GAP] ❌ 문장 {n} 앞 자리를 찾지 못함 (tts_narration.json 문장 {len(items)}개)")
        at = round((items[n - 1]["end"] + items[n]["start"]) / 2, 3)
        out.append({"before": n, "seconds": float(c["seconds"]), "at": at})
    return sorted(out, key=lambda g: g["at"])


def shift(t, gaps):
    """음성 시각 t → 영상 시각 (자리 at 이후는 seconds 만큼 뒤로)."""
    return round(t + sum(g["seconds"] for g in gaps if t >= g["at"]), 3)


def video_at(g, gaps):
    """카드가 시작하는 영상 시각 (앞선 카드만큼 밀린 자리)."""
    return round(g["at"] + sum(h["seconds"] for h in gaps if h["at"] < g["at"]), 3)


# ------------------------------------------------------------------ SRT
TS = re.compile(r"(\d+):(\d\d):(\d\d),(\d\d\d) --> (\d+):(\d\d):(\d\d),(\d\d\d)")


def _sec(h, m, s, ms):
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000


def _ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def parse_srt(text):
    blocks = [b for b in re.split(r"\n\s*\n", text.strip()) if b.strip()]
    cues = []
    for b in blocks:
        ln = b.splitlines()
        m = TS.search(ln[1])
        cues.append([_sec(*m.groups()[:4]), _sec(*m.groups()[4:]), "\n".join(ln[2:])])
    return cues


def cmd_srt(topic, vid):
    d = src_dir(topic, vid)
    gaps = load(topic, vid)
    srt, raw = d / f"{vid}.srt", d / f"{vid}.audio.srt"
    items = {x["n"]: x for x in json.loads((d / "tts_narration.json").read_text("utf-8"))["items"]}
    cues = parse_srt(srt.read_text("utf-8"))
    if len(cues) != len(items):
        raise SystemExit(f"[GAP] ❌ 자막 {len(cues)}개 ≠ 문장 {len(items)}개 — 한 문장 = 자막 하나일 때만 (나뉜 자막이면 도구를 늘려야 함)")
    if not gaps:
        log("GAP", status="skip", reason="package.json gap_cards 없음"); return 0
    g0 = gaps[0]
    now = cues[g0["before"] - 1][0]
    if abs(now - shift(items[g0["before"]]["start"], gaps)) < abs(now - items[g0["before"]]["start"]):   # 이미 영상 시각
        if not raw.exists():
            raise SystemExit("[GAP] ❌ 자막이 이미 밀렸는데 .audio.srt 가 없음 — align-audio 를 다시 돌린 뒤")
        cues = parse_srt(raw.read_text("utf-8")); log("GAP", note="이미 영상 시각 → .audio.srt 에서 다시 만듦")
    else:
        raw.write_text(srt.read_text("utf-8"), "utf-8")
    out = []
    for i, (a, b, x) in enumerate(cues, 1):
        na, nb = shift(a, gaps), shift(b, gaps)
        for g in gaps:                       # 카드 바로 앞 자막은 카드 시작에서 끝 (자막이 카드 위로 넘지 않게)
            if i == g["before"] - 1:
                nb = min(nb, video_at(g, gaps))
        out.append((na, nb, x))
    srt.write_text("\n".join(f"{i}\n{_ts(a)} --> {_ts(b)}\n{x}\n" for i, (a, b, x) in enumerate(out, 1)), "utf-8")
    for g in gaps:
        log("GAP", card_before=g["before"], audio_at=g["at"], video_at=video_at(g, gaps), seconds=g["seconds"],
            cue_before_end=_ts(out[g["before"] - 2][1]), cue_after_start=_ts(out[g["before"] - 1][0]))
    log("DONE", srt=srt.relative_to(ROOT), audio_srt=raw.relative_to(ROOT), end=_ts(out[-1][1]))
    return 0


def cmd_audio(topic, vid, out):
    d = src_dir(topic, vid)
    gaps = load(topic, vid)
    filt = ["aresample=48000:resampler=soxr"]
    if gaps:   # 자리마다 잘라 무음을 넣고 이음 (adelay 대신 concat — 표본 단위로 정확)
        cuts = [0.0] + [g["at"] for g in gaps]
        parts, labels = [], []
        for k, a in enumerate(cuts):
            b = cuts[k + 1] if k + 1 < len(cuts) else None
            trim = f"atrim=start={a}" + (f":end={b}" if b is not None else "")
            parts.append(f"[0:a]{trim},asetpts=PTS-STARTPTS,aresample=48000:resampler=soxr[p{k}]"); labels.append(f"[p{k}]")
            if k < len(gaps):
                parts.append(f"anullsrc=r={SR}:cl=mono,atrim=duration={gaps[k]['seconds']}[z{k}]"); labels.append(f"[z{k}]")
        fc = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=0:a=1[out]"
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(d / "narration.mp3"), "-filter_complex", fc, "-map", "[out]", "-ac", "1", "-c:a", "pcm_s24le", str(out)]
    else:
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(d / "narration.mp3"), "-af", filt[0], "-ac", "1", "-c:a", "pcm_s24le", str(out)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"[GAP] ❌ 소리 만들기 실패: {r.stderr[-400:]}")
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)], capture_output=True, text=True).stdout)
    src = float(json.loads((d / "tts_narration.json").read_text("utf-8"))["seconds"])
    log("DONE", out=out, seconds=round(dur, 3), narration=src, added=round(dur - src, 3), gaps=len(gaps))
    return 0


def cmd_show(topic, vid):
    gaps = load(topic, vid)
    d = src_dir(topic, vid)
    items = json.loads((d / "tts_narration.json").read_text("utf-8"))["items"]
    log("GAP", tool=f"gap_cards.py {VERSION}", gaps=len(gaps), detail=json.dumps([{**g, "video_at": video_at(g, gaps)} for g in gaps], ensure_ascii=False))
    for x in items:
        if any(abs(x["n"] - g["before"]) <= 1 for g in gaps):
            print(f"  문장 {x['n']}: 음성 {x['start']:.3f}~{x['end']:.3f} → 영상 {shift(x['start'], gaps):.3f}~{shift(x['end'], gaps):.3f}")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["show", "srt", "audio"]); ap.add_argument("topic"); ap.add_argument("vid"); ap.add_argument("out", nargs="?")
    a = ap.parse_args(argv)
    if a.cmd == "show":
        return cmd_show(a.topic, a.vid)
    if a.cmd == "srt":
        return cmd_srt(a.topic, a.vid)
    if not a.out:
        ap.error("audio 는 out.wav 가 필요")
    return cmd_audio(a.topic, a.vid, Path(a.out))


if __name__ == "__main__":
    sys.exit(main())
