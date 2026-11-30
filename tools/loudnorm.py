#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.5 — 2026-11-30 — v1.4(느린 리미터만)는 AAC 로 압축한 뒤 트루 피크가 1 dB 넘게 튀어 리미터를 낮추고 이득을 올리는 일을 되풀이(+7.7 → +16.8 dB)하다 8번 만에 실패,
#          그대로면 찌그러짐 SDR 21.7 dB (예전 v1.3 22.2 보다 나쁨) → 리미터가 켜질 때 두 단계: ① ffmpeg loudnorm 동적 모드(측정값을 넣은 2회 방식 · 목표 I+1 · TP −2.5 — 3초 창으로
#          천천히 키움, 자체 트루 피크 리미터) ② soxr 48kHz · 남은 만큼 이득 + 가벼운 리미터(−3.0 dBFS · 10/150ms) — 이득만 고쳐 가며 맞춤. AAC 뒤 측정 (SOXL 편):
#          −14.46 LUFS 에서 SDR 24.9 · −14.72 에서 26.3 (예전 22.2). 기준(−14 ± 0.3 · −1.5 dBTP)은 그대로 (사용자 지시 "음성이 … 살짝 깨지고" 이어서).
# (v1.4) — 2026-11-30 — 사용자 지시 "음성이 전체적으로 왤케 저음질 같아 막 살짝 깨지고 그러는데? 수정 못해?": 빠른 리미터(미리 보기 5ms · 풀림 50ms)가
#          TTS 내레이션(봉우리 −1.4 dBFS · 평균 −21.6 dB → +9.6 dB 이득)에서 10ms 구간의 26% 를 최대 10.9 dB 눌러 찌그러짐 → ① 48kHz 로 먼저 soxr 리샘플
#          (24kHz TTS 를 리미터 앞에서 올림 · 기본 swr 보다 고음질) ② 리미터 미리 보기 20ms · 풀림 250ms (LIM_ATTACK_MS·LIM_RELEASE_MS). 측정 (SOXL 가짜 반등 편 609초,
#          50ms 구간마다 원본×이득 대비 남는 소리 = 찌그러짐 SDR, 클수록 깨끗): 지금 21.4 dB → 25.4 dB · 기준(−14 LUFS · −1.5 dBTP)은 그대로.
# (v1.3) — 2026-10-23 — 주식 이야기형 1화 롱폼에서 8번 모두 기준 밖(I -15.80 → -14.41, TP -2.2 근처)으로 실패한 것 고침: 첫 시도에서 트루 피크가
#          크게 넘어(+1.39) 리미터를 -5 dBFS 까지 낮춘 뒤, 피크에 여유(0.7~1.7 dB)가 생겨도 리미터를 다시 올리지 않아 이득을 올려도 리미터가 눌러
#          음량이 조금씩만 올랐음 → 음량이 모자라고 트루 피크에 여유가 있으면 리미터를 '여유 − 0.15 dB' 만큼 올림 (한도 − 0.5 dB 까지) +
#          그만큼 오를 음량을 이득에서 미리 뺌. (사용자 지시 2026-10-23 "그냥 정리 부분은 빼자 …" 뒤 1화 영상 렌더 때 찾음)
# (v1.2) — 2026-10-18 — 주식 레버리지 롱폼에서 5번 모두 기준 밖(I -14.32·TP -1.45 사이를 오감)으로 실패한 것 고침: ① 리미터가 켜진 채
#          음량만 모자라면 모자란 양의 1.5배를 올림 (리미터가 올린 이득의 일부를 눌러 먹어 -14.31 → -14.19 처럼 조금씩만 오름) ② 트루 피크가
#          조금 넘으면 리미터를 '넘은 양 + 0.1 dB' 만 낮춤 (예전 + 0.2 — 0.05 넘은 것에 0.25 를 낮춰 음량이 다시 기준 밖으로) ③ 최대 5번 → 8번 ④ 기준 비교는 소수 둘째 자리로 (-14.3 이 소수 오차로 0.3 넘음이 됨).
#          (사용자 지시 2026-10-18 "채권 표현 수정하고 영상 업로드 할 준비해" — 최종 렌더 때 찾음)
# (v1.1 — 2026-10-15 — 새 스타일 첫 영상(은퇴 꺼내 쓰기)에서 3번 모두 기준 밖으로 실패한 것 고침: ① 트루 피크 때문에 리미터를 낮추면
#          그만큼 음량도 줄어드는데 이득을 그대로 둬서 다음 번에 음량이 기준 밖(-14.35)으로 떨어짐 → 리미터를 낮춘 양의 40%만큼 이득을 미리 올림
#          ② 최대 3번 → 5번 ③ 표본율이 44.1kHz 보다 낮은 소리(TTS 24kHz)는 48kHz 로 만듦 (리미터가 표본 사이 피크를 더 잘 누름 · 유튜브 권장))
# (v1.0 — 2026-10-11 — 신규: 완성 영상 음량을 유튜브 기준(-14 LUFS, 트루 피크 -1.5 dBTP 이하)으로 맞춤 (사용자 지시 "음량 맞춰"))
r"""
렌더한 완성 영상(final_1080p.mp4)의 소리 크기를 유튜브 기준에 맞춥니다. 영상 스트림은 그대로 복사하고 오디오만 다시 만듭니다.

  python3 tools/loudnorm.py stock/out/molppang-2026-10/final_1080p.mp4   # 파일 하나
  python3 tools/loudnorm.py --all                                         # 모든 <주제>/out/<영상ID>/final_1080p.mp4
  옵션: --target -14 (LUFS) · --tp -1.5 (dBTP) · --dry-run (재기만) · --force (이미 맞아도 다시)

왜: 유튜브는 큰 소리만 -14 LUFS 근처로 줄이고 작은 소리는 키워 주지 않는다. 내레이션 렌더 결과가 약 -20 LUFS라
    다른 영상보다 작게 들렸다 (2026-10-11 측정: bittu -19.7, multagi -20.5, panicsell -19.7, molppang -20.4).

방법 (결정적, 같은 입력이면 같은 결과):
  1. 측정: ffmpeg loudnorm 측정 모드 → 통합 음량 I(LUFS), 트루 피크 TP(dBTP), 음량 범위 LRA
  2. 이미 |I - 목표| ≤ 0.5 이고 TP ≤ 한도면 건너뜀 (--force 아니면). 같은 영상에 두 번 돌려도 안전
  3. 이득 = 목표 - I. 이득을 더한 피크가 한도 안이면 단순 증폭만 (음색·다이내믹 그대로)
     넘으면 증폭 + 피크 리미터(alimiter, 미리 보기 20ms · 풀림 250ms — v1.4, 지연 보정 → 자막·화면 싱크 그대로). 24kHz 소리는 먼저 soxr 로 48kHz
  4. 결과 파일을 다시 측정 → 목표에서 0.3 LU 넘게 벗어나거나 TP가 한도를 넘으면 이득·리미터를 고쳐 한 번 더 (최대 8번 —
     v1.3 음량이 모자라고 트루 피크에 여유가 있으면 리미터도 다시 올림)
  5. 통과한 파일로 원본을 바꿈 (임시 파일 → 이름 바꾸기). 실패하면 원본은 그대로 두고 종료 코드 1
로그: [LOUDNESS] [시각] key=value ... (측정 전·후 값, 쓴 이득, 리미터 사용 여부, 걸린 시간)
"""
import argparse
import json
import logging
import math
import os
import re
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOL_SKIP = 0.5      # 이미 맞은 것으로 보는 범위 (LU)
TOL_DONE = 0.3      # 처리 뒤 목표와의 허용 차이 (LU)
TP_MARGIN = 0.5     # 리미터는 표본 피크 기준이라 트루 피크(표본 사이 피크)를 위해 한도보다 이만큼 낮게 (dB)
MAX_TRIES = 10      # v1.5 (v1.2 8 · 예전 5)
LIM_ATTACK_MS = 10       # v1.5 리미터 미리 보기 (v1.4 20 · v1.3 5) — 동적 맞춤 뒤 남은 봉우리만
LIM_RELEASE_MS = 150     # v1.5 리미터 풀림 (v1.4 250 · v1.3 50)
DYN_TP = -2.5            # v1.5 동적 맞춤 단계의 트루 피크 (AAC 가 튀울 여유)
DYN_LIMIT_DBFS = -3.0    # v1.5 둘째 단계 리미터 (표본 피크 — AAC 뒤 트루 피크 −1.5 를 넘지 않게 여유)
LIMITED_GAIN_STEP = 1.5   # v1.2 리미터가 켜져 있으면 음량 부족분의 이 배수만큼 이득을 올림 (리미터가 일부를 눌러 먹음)
TP_EXTRA_DROP = 0.1       # v1.2 트루 피크가 넘으면 리미터를 '넘은 양 + 이것' 만큼 낮춤 (예전 0.2)
LIMIT_RAISE_KEEP = 0.15  # v1.3 트루 피크 여유가 있으면 리미터를 '여유 − 이것' 만큼 다시 올림 (dB)
LIMIT_GAIN_COMP = 0.4   # 리미터를 1 dB 낮추면 음량이 대략 이만큼 줄어듦 → 그만큼 이득을 미리 올림 (v1.1, 2026-10-15 실측 0.45 dB → 0.18 LU)

log = logging.getLogger("loudnorm")


def setup_logging(level):
    h = logging.StreamHandler(sys.stdout)
    h.setFormatter(logging.Formatter("[LOUDNESS] [%(asctime)s] %(message)s", "%Y-%m-%dT%H:%M:%SZ"))
    logging.Formatter.converter = time.gmtime
    log.addHandler(h)
    log.setLevel(level)


def kv(**items):
    return " ".join(f"{k}={v}" for k, v in items.items())


def run(cmd):
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    return p.returncode, p.stdout, p.stderr


def measure(path, target, tp):
    """ffmpeg loudnorm 측정 모드 → {'I','TP','LRA'} (오디오만 읽음)."""
    rc, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-nostdin", "-i", str(path), "-vn", "-map", "0:a:0",
                      "-af", f"loudnorm=I={target}:TP={tp}:LRA=11:print_format=json", "-f", "null", "-"])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", err, re.S)
    if rc != 0 or not m:
        raise RuntimeError(f"측정 실패 rc={rc} file={path} stderr_tail={err.strip()[-300:]!r}")
    d = json.loads(m.group(0))
    return {"I": float(d["input_i"]), "TP": float(d["input_tp"]), "LRA": float(d["input_lra"]),
            "thresh": float(d["input_thresh"]), "offset": float(d["target_offset"])}


def audio_info(path):
    rc, out, err = run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries",
                        "stream=codec_name,sample_rate,channels,bit_rate", "-of", "json", str(path)])
    if rc != 0:
        raise RuntimeError(f"ffprobe 실패 file={path} err={err.strip()[-200:]!r}")
    s = (json.loads(out).get("streams") or [None])[0]
    if not s:
        raise RuntimeError(f"오디오 스트림 없음 file={path}")
    return s


def build_filter(gain_db, limit_dbfs, src_sr=None, dyn=None, target=-14.0):
    """dyn = 처음 측정값 (v1.5 — 리미터가 필요할 때만): 동적 맞춤 → soxr 48kHz → 남은 이득 + 가벼운 리미터."""
    f = []
    if dyn is not None:
        f.append(f"loudnorm=I={target + 1:.1f}:TP={DYN_TP}:LRA=11:measured_I={dyn['I']}:measured_TP={dyn['TP']}:"
                 f"measured_LRA={dyn['LRA']}:measured_thresh={dyn['thresh']}:offset={dyn['offset']}")
        f.append("aresample=48000:resampler=soxr")
    elif src_sr and int(src_sr) < 44100:   # v1.4 24kHz TTS → 48kHz 를 리미터 앞에서 soxr 로 (리미터가 48kHz 로 봉우리를 봄)
        f.append("aresample=48000:resampler=soxr")
    f.append(f"volume={gain_db:.2f}dB")
    if limit_dbfs is not None:
        lim = 10 ** (limit_dbfs / 20)
        # level=false: 자동 보정 끔(이득은 위에서 정함) · latency=true: 미리 보기 지연 보정(A/V 싱크 유지)
        f.append(f"alimiter=limit={lim:.4f}:attack={LIM_ATTACK_MS}:release={LIM_RELEASE_MS}:level=false:latency=true")
    return ",".join(f)


def encode(src, dst, afilter, info):
    br = int(info.get("bit_rate") or 320000)
    br_k = max(192, min(320, round(br / 1000)))
    sr = info.get("sample_rate") or "48000"
    if int(sr) < 44100:                 # v1.1: TTS 24kHz 등 → 48kHz (트루 피크 제어·유튜브 권장)
        sr = "48000"
    rc, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-nostdin", "-y", "-i", str(src),
                      "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy",
                      "-af", afilter, "-c:a", "aac", "-b:a", f"{br_k}k", "-ar", str(sr),
                      "-movflags", "+faststart", str(dst)])
    if rc != 0:
        raise RuntimeError(f"인코딩 실패 file={src} filter={afilter} stderr_tail={err.strip()[-300:]!r}")


def duration(path):
    rc, out, _ = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)])
    return float(out.strip()) if rc == 0 and out.strip() else float("nan")


def normalize(path, target, tp, dry_run=False, force=False):
    t0 = time.time()
    path = Path(path)
    if not path.is_file():
        raise RuntimeError(f"파일 없음 file={path}")
    info = audio_info(path)
    before = measure(path, target, tp)
    log.info(kv(stage="measure", file=path.relative_to(ROOT) if path.is_relative_to(ROOT) else path,
                I=before["I"], TP=before["TP"], LRA=before["LRA"], target_I=target, target_TP=tp,
                codec=info.get("codec_name"), sr=info.get("sample_rate"), ch=info.get("channels")))
    if not force and abs(before["I"] - target) <= TOL_SKIP and before["TP"] <= tp:
        log.info(kv(stage="skip", reason="이미_기준_안", I=before["I"], TP=before["TP"]))
        return {"file": str(path), "status": "skip", "before": before, "after": before}
    gain = target - before["I"]
    need_limit = before["TP"] + gain > tp
    limit = (tp - TP_MARGIN) if need_limit else None
    dyn = None
    if need_limit:   # v1.5 두 단계: 동적 맞춤이 대부분을 키우고(목표 I+1 · TP −2.5 에서 멈춤) 남은 약 1 dB 만 이득 + 가벼운 리미터
        dyn, gain, limit = before, 3.0, DYN_LIMIT_DBFS
    log.info(kv(stage="plan", gain_db=f"{gain:+.2f}", peak_after_gain=f"{before['TP'] + gain:+.2f}",
                limiter=("on limit_dbfs=%.2f" % limit) if need_limit else "off"))
    if dry_run:
        return {"file": str(path), "status": "dry-run", "before": before, "gain": gain, "limiter": need_limit}
    tmp = path.with_name(path.stem + ".loudnorm.tmp.mp4")
    after = None
    try:
        for attempt in range(1, MAX_TRIES + 1):
            afilter = build_filter(gain, limit, info.get("sample_rate"), dyn, target)
            encode(path, tmp, afilter, info)
            after = measure(tmp, target, tp)
            ok_i = round(abs(after["I"] - target), 2) <= TOL_DONE     # v1.2 소수 오차(-14.3 → 0.30000000000000071)로 떨어지지 않게
            ok_tp = after["TP"] <= tp
            log.info(kv(stage="pass", attempt=attempt, filter=afilter, I=after["I"], TP=after["TP"],
                        LRA=after["LRA"], ok_I=ok_i, ok_TP=ok_tp))
            if ok_i and ok_tp:
                break
            raise_db = 0.0
            if not ok_i and ok_tp and limit is not None and after["I"] < target:   # v1.3 피크 여유가 있으면 리미터를 다시 올림
                raise_db = max(0.0, min((tp - TP_MARGIN) - limit, (tp - after["TP"]) - LIMIT_RAISE_KEEP))
                if raise_db > 0:
                    limit += raise_db
                    log.info(kv(stage="limit_up", raise_db=f"{raise_db:.2f}", limit_dbfs=f"{limit:.2f}", tp_room=f"{tp - after['TP']:.2f}"))
            if not ok_i:    # 리미터가 피크를 누른 만큼 음량이 덜 오름 → 차이만큼 이득 보정 (리미터가 켜져 있으면 1.5배 — v1.2)
                gain += (target - after["I"]) * (LIMITED_GAIN_STEP if limit is not None and after["I"] < target else 1.0)
                gain -= LIMIT_GAIN_COMP * raise_db       # v1.3 리미터를 올려 오를 음량만큼 미리 뺌
            if not ok_tp:   # 트루 피크가 넘으면 리미터를 넘은 만큼 더 낮춤 + 그 때문에 줄 음량을 미리 보정 (v1.1)
                drop = (after["TP"] - tp) + TP_EXTRA_DROP
                limit = (limit if limit is not None else tp - TP_MARGIN) - drop
                gain += LIMIT_GAIN_COMP * drop
        else:
            raise RuntimeError(f"{MAX_TRIES}번 해도 기준 밖 I={after['I']} TP={after['TP']} → 원본 그대로 둠")
        d0, d1 = duration(path), duration(tmp)
        if not (abs(d0 - d1) < 0.1):
            raise RuntimeError(f"길이가 달라짐 before={d0} after={d1} → 원본 그대로 둠")
        os.replace(tmp, path)
    finally:
        if tmp.exists():
            tmp.unlink()
    log.info(kv(stage="done", I_before=before["I"], I_after=after["I"], TP_before=before["TP"], TP_after=after["TP"],
                LRA_before=before["LRA"], LRA_after=after["LRA"], gain_db=f"{gain:+.2f}",
                limiter="on" if limit is not None else "off", duration_s=f"{d1:.3f}", elapsed_s=f"{time.time() - t0:.1f}"))
    return {"file": str(path), "status": "done", "before": before, "after": after, "gain": gain,
            "limiter": limit is not None}


def main():
    ap = argparse.ArgumentParser(description="완성 영상 음량을 유튜브 기준(-14 LUFS)에 맞춤 (영상 스트림은 그대로)")
    ap.add_argument("files", nargs="*", help="mp4 파일")
    ap.add_argument("--all", action="store_true", help="모든 <주제>/out/<영상ID>/final_1080p.mp4")
    ap.add_argument("--target", type=float, default=-14.0, help="통합 음량 목표 LUFS (기본 -14)")
    ap.add_argument("--tp", type=float, default=-1.5, help="트루 피크 한도 dBTP (기본 -1.5)")
    ap.add_argument("--dry-run", action="store_true", help="재기만 하고 파일은 안 바꿈")
    ap.add_argument("--force", action="store_true", help="이미 기준 안이어도 다시")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args()
    setup_logging(a.log_level)
    files = [Path(f).resolve() for f in a.files]
    if a.all:
        files += sorted(ROOT.glob("*/out/*/final_1080p.mp4"))
    if not files:
        ap.error("파일을 주거나 --all")
    t0, failed = time.time(), []
    for f in files:
        try:
            normalize(f, a.target, a.tp, dry_run=a.dry_run, force=a.force)
        except Exception as e:  # 파일마다 따로: 하나가 실패해도 나머지는 진행
            failed.append(str(f))
            log.error(kv(stage="fail", file=f, error=repr(str(e)),
                         next="ffmpeg 설치·파일 손상 확인 후 다시 실행 (원본은 바뀌지 않음)"))
    log.info(kv(stage="end", files=len(files), failed=len(failed), elapsed_s=f"{time.time() - t0:.1f}"))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
