#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.0 — 2026-12-01 — 대본 v3 음성 = 같은 문장은 audio_v2(앞 음성) 조각 + 바뀐 문장은 -patch 폴더 음성(Kaggle) 조각 → narration.mp3 · tts_narration.json.
#   사용자 지시 2026-12-01 "다시 다른 부분만 음성 만들 준비해" (tts_narration 의 부분 다시 만들기는 문장 수가 같을 때만 — 58 → 44 라 못 씀).
#   쉼 = 앞 메타 그대로 (첫 앞 0.3 · 문장 사이 = 진행자 gap · 장 바뀜 1.0 · 끝 0.8). 메타 script_sha1 = 지금 대본 → tts_narration check 통과.
#   python3 stock/source/soxl-hoebok-2026-12-01/calc/splice_audio.py [--patch-dir <폴더>]
import sys, json, argparse, subprocess, logging, datetime as dt
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[4]; sys.path.insert(0, str(ROOT / "tools")); import tts_narration as T
S = ROOT / "stock/source/soxl-hoebok-2026-12-01"; SR = 48000
logging.basicConfig(level="INFO", format="%(message)s"); LOG = logging.getLogger("splice")
def dec(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)
def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--patch-dir", default=str(ROOT / "stock/source/soxl-hoebok-2026-12-01-patch")); a = ap.parse_args()
    P = Path(a.patch_dir)
    rows, cards = T.read_script(S / "soxl-hoebok-2026-12-01.txt")
    om = json.loads((S / "audio_v2/tts_narration.json").read_text("utf-8")); pm = json.loads((P / "tts_narration.json").read_text("utf-8"))
    oa, pa = dec(S / "audio_v2/narration.mp3"), dec(P / "narration.mp3")
    src = {i["text"]: (oa, i) for i in om["items"]}; src.update({i["text"]: (pa, i) for i in pm["items"]})
    gap = om["voices"]["host"]["gap"]; g = om["gaps"]; out = [np.zeros(int(g["lead_in"] * SR), np.float32)]; t = g["lead_in"]; items = []; used = {"v2": 0, "patch": 0}
    for n, (txt, part) in enumerate(rows, 1):
        if txt not in src: LOG.error("[SPLICE] 문장 %d 음성 없음: %s", n, txt[:40]); raise SystemExit(2)
        au, it = src[txt]; used["patch" if au is pa else "v2"] += 1
        seg = au[int(it["start"] * SR):int(it["end"] * SR)]
        if n > 1: pad = g["part"] if rows[n - 2][1] != part else gap; out.append(np.zeros(int(pad * SR), np.float32)); t += pad
        items.append({"n": n, "role": "host", "part": part, "text": txt, "start": round(t, 3), "end": round(t + len(seg) / SR, 3), "from": "patch" if au is pa else "v2"})
        out.append(seg); t += len(seg) / SR
    out.append(np.zeros(int(g["tail"] * SR), np.float32)); y = np.concatenate(out)
    wav = S / "narration_tmp.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(wav)], input=y.tobytes(), check=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(wav), "-c:a", "libmp3lame", "-b:a", "192k", str(S / "narration.mp3")], check=True); wav.unlink()
    meta = dict(om); meta.update({"items": items, "sentences": len(items), "seconds": round(len(y) / SR, 2), "script_sha1": T.script_sha(rows, cards),
                 "spliced": {"tool": "calc/splice_audio.py v1.0", "at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"), "from_v2": used["v2"], "from_patch": used["patch"], "patch_tool": pm.get("tool")}})
    (S / "tts_narration.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), "utf-8")
    LOG.info("[DONE] sentences=%d v2=%d patch=%d seconds=%.2f", len(items), used["v2"], used["patch"], len(y) / SR)
if __name__ == "__main__":
    main()
