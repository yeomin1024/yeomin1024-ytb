#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.3 — 2026-12-01 — ANCHOR 에 SIL-07-DECIDE(의자·탁자 = 왼쪽 끝) — SOXL 본전 편.
# 이전 v1.2 — 2026-11-30 — ANCHOR 에 도입~3장 실루엣: SIL-04 개인 투자자(1·2 서 있음 = 가운데 · 3·4 의자 = 왼쪽) · SIL-05 투표 위원(의자 = 왼쪽)
# 이전 v1.1 — 2026-11-30 — 실루엣 칸 맞춤 기준 ANCHOR: 가운데 대신 고정된 가구 쪽 끝(SIL-02 전문가 A = 왼쪽 의자 · B = 오른쪽 의자 · SIL-03 발표자 = 오른쪽 연단) — 칸을 바꿀 때 의자·연단이 튀지 않게
# 이전 v1.0 — 2026-11-30 — 물건 시트(순자홍 바탕)·실루엣 시트(흰 바탕) → 칸마다 투명 PNG 조각 + 장면 파일이 읽는 목록(sprites.js).
#   사용자 지시 2026-11-30 "이미지 올렸어 확인하고 4,5장 영상 만들어" (요청 파일 stock/source/soxl-gaejja-bandeung-2026-11-29/images_chatgpt_ch45.md v1.1 —
#   OBJ-01~06 순자홍 · SIL-01~03 흰 바탕 검은 실루엣, 모두 2×2). 원본 그림은 고치지 않음. tools/sil_sheet.py(위기 편)는 실루엣 띠만 만들어서 따로 둠.
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
# | v1.3 | 2026-12-01 | ANCHOR += SIL-07 | ANCHOR |
# | v1.2 | 2026-11-30 | ANCHOR += SIL-04 · SIL-05 | ANCHOR |
# | v1.1 | 2026-11-30 | ANCHOR — 시트·칸마다 맞출 끝(left·right·center) | cut |
# | v1.0 | 2026-11-30 | 최초 — 바탕 지우기(자홍: 색 거리로 부드러운 가장자리 + 자홍 번짐 빼기 · 흰: 밝기로 검은 실루엣만) · 칸 자르기 · 빈 테두리 잘라냄 · 실루엣 칸은 같은 아래 끝(발) 높이로 맞춤 · sprites.js | key_magenta · key_white · cut · main |
"""물건·실루엣 시트를 영상 조각으로.

  python3 tools/obj_sheet.py <주제> <영상ID> [--grid 2x2] [--check]
    · 그림 폴더 = <주제>/source/<영상ID>/images (OBJ-*.jpg = 자홍 바탕 · SIL-*.jpg = 흰 바탕)
    · 출력 = video/episodes/<영상ID>/sprites/<이름>_<k>.png (k = 1~4, 왼쪽 위부터 읽는 차례) + sprites.js (window.SPR = {이름_k: [w, h]})
    · --check: 쓰지 않고 칸마다 크기·테두리 닿음만 보고.
결과: [STAGE] [시각] key=value … 줄. ※ 연구·교육용 영상 제작 도구.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

VERSION = "v1.2"
ANCHOR = {"SIL-02-EXPERTS": ["left", "left", "right", "right"], "SIL-03-SPEAKER": ["right"] * 4,
          "SIL-04-INVESTORS": ["center", "center", "left", "left"], "SIL-05-MEMBERS": ["left"] * 4, "SIL-07-DECIDE": ["left"] * 4}   # 없으면 center
ROOT = Path(__file__).resolve().parent.parent


def log(stage: str, **kv) -> None:
    print(f"[{stage}] [{dt.datetime.now().isoformat(timespec='seconds')}] " + " ".join(f"{k}={v}" for k, v in kv.items()), flush=True)


def key_magenta(rgb: np.ndarray) -> np.ndarray:
    """순자홍(255,0,255) 바탕 → RGBA. 가장자리는 자홍과의 거리로 반투명, 자홍 번짐(r·b 가 g 보다 큰 몫)은 뺌."""
    a = rgb.astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mag = np.clip(((r + b) / 2 - g) / 255.0, 0, 1)          # 자홍 정도 0~1
    near = (r > 170) & (b > 170) & (g < 110)                   # 확실한 바탕
    alpha = np.clip((0.78 - mag) / 0.30, 0, 1)                 # 자홍 정도가 높을수록 투명
    alpha[near] = 0
    spill = np.clip((r + b) / 2 - g, 0, None) * (1 - alpha) # 반투명 가장자리의 자홍 번짐
    out = np.dstack([np.clip(r - spill * 0.9, 0, 255), g, np.clip(b - spill * 0.9, 0, 255), alpha * 255])
    return out.astype(np.uint8)


def key_white(rgb: np.ndarray) -> np.ndarray:
    """흰 바탕 검은 실루엣 → 검은색 RGBA (밝기로 알파)."""
    lum = rgb.astype(np.float32).mean(axis=2)
    alpha = np.clip((235 - lum) / 120.0, 0, 1)
    out = np.zeros(rgb.shape[:2] + (4,), np.uint8)
    out[..., 3] = (alpha * 255).astype(np.uint8)
    return out


def bbox(alpha: np.ndarray, thr: int = 24):
    ys, xs = np.where(alpha > thr)
    if not len(xs):
        return None
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def cut(path: Path, cols: int, rows: int, out: Path | None, sil: bool) -> dict:
    rgb = np.array(Image.open(path).convert("RGB"))
    rgba = key_white(rgb) if sil else key_magenta(rgb)
    h, w = rgba.shape[:2]
    ch, cw = h // rows, w // cols
    cells, res = [], {}
    for i in range(rows):
        for j in range(cols):
            c = rgba[i * ch:(i + 1) * ch, j * cw:(j + 1) * cw]
            bb = bbox(c[..., 3])
            touch = bb is not None and (bb[0] < 3 or bb[1] < 3 or bb[2] > cw - 3 or bb[3] > ch - 3)
            cells.append((c, bb, touch))
    if sil:   # 실루엣: 모든 칸을 같은 크기 틀로 (가로 = 가장 넓은 칸, 아래 끝 = 발) — 칸을 바꿔 끼울 때 튀지 않게
        bbs = [b for _, b, _ in cells if b]
        W = max(b[2] - b[0] for b in bbs) + 16
        top = min(b[1] for b in bbs)
        bot = max(b[3] for b in bbs)
        for k, (c, bb, touch) in enumerate(cells, 1):
            name = f"{path.stem}_{k}"
            if bb is None:
                log("CELL", sheet=path.name, cell=k, warn="빈 칸"); continue
            anc = (ANCHOR.get(path.stem) or ["center"] * 4)[k - 1]
            if anc == "left":
                x0 = bb[0] - 8
            elif anc == "right":
                x0 = bb[2] + 8 - W
            else:
                x0 = (bb[0] + bb[2]) // 2 - W // 2
            canvas = np.zeros((bot - top + 8, W, 4), np.uint8)
            sx0, sx1 = max(0, x0), min(cw, x0 + W)
            src = c[top:bot + 8, sx0:sx1]
            canvas[:src.shape[0], sx0 - x0:sx0 - x0 + src.shape[1]] = src
            # 아래 끝을 같은 줄에 (칸마다 발 높이가 조금 다르면 맞춤)
            shift = bot - bb[3]
            if shift:
                canvas = np.roll(canvas, shift, axis=0)
            res[name] = [canvas.shape[1], canvas.shape[0]]
            if out:
                Image.fromarray(canvas).save(out / f"{name}.png", optimize=True)
            log("CELL", sheet=path.name, cell=k, size=f"{canvas.shape[1]}x{canvas.shape[0]}", anchor=anc, touch=touch)
    else:
        for k, (c, bb, touch) in enumerate(cells, 1):
            name = f"{path.stem}_{k}"
            if bb is None:
                log("CELL", sheet=path.name, cell=k, warn="빈 칸"); continue
            pad = 6
            x0, y0, x1, y1 = max(0, bb[0] - pad), max(0, bb[1] - pad), min(cw, bb[2] + pad), min(ch, bb[3] + pad)
            piece = c[y0:y1, x0:x1]
            res[name] = [piece.shape[1], piece.shape[0]]
            if out:
                Image.fromarray(piece).save(out / f"{name}.png", optimize=True)
            log("CELL", sheet=path.name, cell=k, size=f"{piece.shape[1]}x{piece.shape[0]}", touch=touch)
    return res


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("topic"); ap.add_argument("vid")
    ap.add_argument("--grid", default="2x2")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args(argv)
    cols, rows = (int(x) for x in a.grid.split("x"))
    src = ROOT / a.topic / "source" / a.vid / "images"
    out = ROOT / "video" / "episodes" / a.vid / "sprites"
    if not src.is_dir():
        log("ERROR", src=src, hint="그림 폴더가 없음 — 주제·영상ID 확인"); return 1
    sheets = sorted(src.glob("OBJ-*.jpg")) + sorted(src.glob("SIL-*.jpg"))
    log("INPUT", tool=f"obj_sheet.py {VERSION}", src=src.relative_to(ROOT), sheets=len(sheets), grid=a.grid)
    if not a.check:
        out.mkdir(parents=True, exist_ok=True)
    allres = {}
    for p in sheets:
        allres.update(cut(p, cols, rows, None if a.check else out, sil=p.name.startswith("SIL-")))
    if not a.check:
        (out / "sprites.js").write_text("// obj_sheet.py " + VERSION + " — 조각 이름: [너비, 높이] (픽셀)\nwindow.SPR = " + json.dumps(allres, ensure_ascii=False) + ";\n", "utf-8")
    log("DONE", pieces=len(allres), out=out.relative_to(ROOT), check=a.check)
    return 0


if __name__ == "__main__":
    sys.exit(main())
