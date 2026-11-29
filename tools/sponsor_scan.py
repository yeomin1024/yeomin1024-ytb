#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.6 — 2026-11-29 — 채널 광고 수를 그 분야 영상 안에서만 셈 · 최근 업로드의 30% 이상이 그 분야인 채널만 분야 채널로 (먹거리 광고 쇼츠 채널이 영상 한 편 때문에 책·게임·앱 분야에 들어갔음)
# (이전) VERSION: v1.5 — 2026-11-29 — 광고 영상을 구독자 1천~5만 / 1천 미만으로 나눠 셈 — 구독자 2~60명 채널 49곳이 같은 날 같은 광고 쇼츠를 올리는 '뿌리기' 채널망이 '작은 채널 광고'에 섞였음 (뉴트라코어 49곳 2026-09-05 · 조회수 가운데 1,338) · 같은 캠페인 5채널+ & 채널 구독자 가운데 < 1천 = 뿌리기 캠페인 칸
# (이전) VERSION: v1.4 — 2026-11-29 — '표시만'(유튜브 유료 프로모션 표시 · 설명 문구 없음)을 다시 광고로 셈 — 일반 검색 표본 87편 중 14편을 열어 보니 13편이 광고주 링크·'○○재단 지원'·사전예약 링크 (제휴 문구가 있으면 제휴) · '[○○ 지원]' 문구도 광고 표시로
# (이전) VERSION: v1.3 — 2026-11-29 — 판정 고침: '광고를 포함하지 않습니다' 같은 부정 줄 뺌 · 제휴(쿠팡 파트너스)만 있는 '유료광고' = 제휴 · 유튜브 표시만(설명 문구 없음) = '표시만'으로 따로 (광고로 안 셈) · 광고 검색 정렬을 설정 AD_ORDERS 로 (관련도 순 추가) · 채널 광고 수 가운데값은 구독자 1천~5만만
# (이전) VERSION: v1.2 — 2026-11-29 — '하루 검색 횟수'(HTTP 429 Search Queries per day)면 검색만 멈추고 업로드 단계는 계속 · 어떤 오류든 받은 것 저장 · ERROR 로그 인자 충돌 고침
# (이전) VERSION: v1.1 — 2026-11-29 — 광고 검색을 최신 순으로 한 번 더 (order=date) → '주당 광고 영상 수' · 조회수 순 광고 검색은 결과가 13편 안팎으로 잘리는 분야가 있었음 (영화 13·웹툰 2)
# (이전) VERSION: v1.0 — 2026-11-29 — 새로: 외부 광고(유료 광고·협찬·제작 지원)가 들어오는 분야 탐색
#   사용자 지시 2026-11-29 "드라마나 영화처럼 유튜브 쇼츠, 롱폼 외부 광고 건수가 들어 올 수 있는 주제 찾아봐"
# CHANGELOG
# | 버전 | 날짜 | 바뀐 것 | 함수 |
# |---|---|---|---|
# | v1.6 | 2026-11-29 | ch_rows: niche_share·ads_niche · 가운데값 = 분야 채널(NICHE_SHARE 이상)만 · 3절 표 칸 | niche_stats · cmd_report |
# | v1.5 | 2026-11-29 | sp_mid(1천~5만)·sp_micro(1천 미만) · seed_campaigns(5채널+·구독자 가운데 1천 미만) · 표 칸 바꿈 | niche_stats · cmd_report |
# | v1.4 | 2026-11-29 | flag_only → brand(제휴 문구 없을 때)·affiliate(있을 때) · MARKS '지원표기' | detect |
# | v1.3 | 2026-11-29 | NEG_LINE · kind(brand/affiliate/flag_only) · AD_ORDERS(viewCount·date·relevance) · MIN_CH_SUBS · 보고서 '표시만'·'제휴' 칸 | detect · cmd_scan · sponsored_channels · niche_stats · cmd_report |
# | v1.2 | 2026-11-29 | SearchDaily(검색만 멈춤) · 막힌 뒤 받은 검색의 영상·채널 채움(backfill) · try/finally 저장 · main ERROR 로그 stage→cmd | Api.get · cmd_scan · main |
# | v1.1 | 2026-11-29 | 광고 검색 최신 순(order=date) 추가 · 주당 광고 영상 수(ad_week) · 검색 캐시 키에 정렬 · 검색 결과 날짜 저장 | search_ids · cmd_scan · sponsored_channels · niche_stats · cmd_report |
# | v1.0 | 2026-11-29 | 최초 — scan(분야마다 일반 검색 + 광고 검색 · 영상 광고 표시 판정 · 광고 채널 최근 업로드 광고 수) · report · selftest | 모두 |
"""외부 광고 분야 탐색 — 분야마다 '광고가 얼마나 자주, 몇 군데 광고주에게서, 얼마나 작은 채널까지' 들어오나를 숫자로.

  python3 tools/sponsor_scan.py scan [--quota 6000] [--only movie,drama]   # 유튜브 API (키 = 환경 변수 YOUTUBE_API_KEY) · 이어서 됨
  python3 tools/sponsor_scan.py report                                     # → sponsor/result/sponsor_scan.md · .csv · advertisers.csv
  python3 tools/sponsor_scan.py selftest                                   # 판정 규칙 + 가짜 API (진짜로 부르지 않음)

광고 판정 (detect): 유튜브 '유료 프로모션' 표시(paidProductPlacementDetails) 또는 설명·제목의 공개 문구
  (유료 광고 · #광고 · 광고 포함 · 협찬 · 제작 지원 · 제품 제공받음 · Sponsored · PPL).
  '광고·협찬 문의' 줄 · 쿠팡 파트너스 같은 제휴 수수료 줄 · '내돈내산'·'광고 아님' 줄은 광고로 세지 않음 (제휴는 따로 셈).
  ※ 표시를 하지 않은 광고는 못 셈 → 숫자는 '최소'. 유튜브 표시 칸은 설명란에 '유료광고'를 쓴 영상도 꺼져 있는 일이 많음 (시험 50편 중 표시 6 · 설명 문구 25).
분야 영상 = 한글 제목 + must 낱말 하나 이상 (제목·설명·태그). 검색은 regionCode=KR · relevanceLanguage=ko · 조회수 순 50개.
비용: 검색 100단위 × 분야 2번 + 영상·채널·업로드 목록 1단위씩. 할당량이 끝나면 받은 것까지 저장하고 멈춤 → 같은 명령으로 이어서.

로그: [STAGE] [시각] key=value. ※ 연구·교육용 — 광고 단가는 볼 수 없고, 공개 문구로 '광고가 들어왔다'만 셈.
"""
from __future__ import annotations

import argparse
import collections
import csv
import datetime as dt
import gzip
import hashlib
import json
import logging
import os
import re
import statistics as st
import sys
import time
import tomllib
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = "v1.6"
API = "https://www.googleapis.com/youtube/v3/"
DIR = ROOT / "sponsor"
log = logging.getLogger("sponsor_scan")


def stamp(stage: str, level: int = logging.INFO, **kv) -> None:
    log.log(level, "[%s] [%s] %s", stage, time.strftime("%Y-%m-%dT%H:%M:%S"), " ".join(f"{k}={v}" for k, v in kv.items()))


# ───────────────────────── 광고 판정 ─────────────────────────
SKIP_LINE = re.compile(r"문의|contact|business|비즈니스|e-?mail|이메일|메일|[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.", re.I)   # '광고·협찬 문의' 상용구
AFFIL = re.compile(r"파트너스|수수료|affiliate|제휴 ?링크|어필리에이트|커미션", re.I)                                  # 제휴 수수료 (광고주 계약 아님)
NEG = re.compile(r"내돈내산|유료 ?광고[가는]? ?(?:없|아님|아닙|미포함)|광고 ?(?:아님|아닙|없이|없음|아닌)|협찬 ?(?:아님|아닙|없|X)"
                 r"|(?:협찬|광고|지원)[을를]? ?받지 ?않", re.I)
NEG_LINE = re.compile(r"(?:광고|협찬|홍보)[^\n]{0,25}(?:않|아님|아닙|일절|없(?:이|음|습|는|다))")   # v1.3: '유료광고를 포함하지 않습니다'·'광고, 협찬 … 목적이 전혀 없습니다'
MARKS = [
    ("유료광고", re.compile(r"유료 ?광고")),
    ("#광고", re.compile(r"#광고(?![가-힣])|\[광고\]|\(광고\)|【광고】")),
    ("광고포함", re.compile(r"광고(?:를|가)? ?포함")),
    ("협찬", re.compile(r"협찬")),
    ("제작지원", re.compile(r"제작 ?(?:지원|협찬|도움)")),
    ("제공받음", re.compile(r"(?:제품|서비스|원고료|소정의|고료|체험)[^\n]{0,20}(?:제공|지원) ?받")),
    ("sponsored", re.compile(r"sponsored|paid promotion|paid partnership|#ad\b", re.I)),
    ("PPL", re.compile(r"\bPPL\b")),
    ("지원표기", re.compile(r"[\[【(]\s*[^\]】)\n]{2,30}\s지원\s*[\]】)]")),          # v1.4: '[재단법인 고양문화재단 지원]'
]
ADV_OF = re.compile(r"([^\n]{0,40}?)\s*(?:의|으로부터|로부터)\s*(?:유료 ?광고|광고|협찬|제작 ?지원)")                  # 'X의 유료광고'
ADV_BEFORE = re.compile(r"([가-힣A-Za-z0-9&]{2,20})\s+유료 ?광고(?:가|를)? ?포함")                                       # 'X 유료 광고가 포함'
ADV_COLON = re.compile(r"(?:제작 ?(?:지원|협찬|도움)|협찬|광고주)\s*[:：|]\s*([^\n#|/,]{1,40})")                      # '제작지원 : X'
ADV_BY = re.compile(r"(?:sponsored|presented) by\s+([^\n#|/,.]{1,40})", re.I)
PRE_SPLIT = re.compile(r"[*※:：\]】>·•|\n]|영상[은는에]?(?:는)?\s|콘텐츠[는은]\s|에는\s|^본\s|\s본\s|해당\s|이번\s")
STOP = {"영상", "본", "해당", "이", "이번", "광고", "유료", "채널", "저희", "제품", "아래", "위", "모든", "일부", "본영상", "콘텐츠", "포함",
        "영상에", "마지막에", "중간에", "있습니다", "되어", "이영상은", "이", "the", "this"}
TAIL2 = {"코리아", "korea", "Korea", "KOREA", "Inc.", "(주)", "주식회사", "Korea."}
GENERIC_TAG = re.compile(r"광고|유료|shorts|쇼츠|추천|리뷰|review|ad$|협찬|협업|영화|드라마|웹툰|만화|애니|게임|책|먹방|브이로그|vlog|꿀팁|정보|"
                         r"이슈|결말|줄거리|해석|몰아보기|신작|개봉|추천템|살림|육아|강아지|고양이|캠핑|패션|코디|뷰티|화장품|인테리어|다이어트|운동|재테크|"
                         r"여행|앱|ai$|it$|전자기기|영양제|자동차|신차|전시|공연|웹소설|소설", re.I)
HANGUL = re.compile(r"[가-힣]")


def _clean_name(s: str) -> str | None:
    s = (s or "").strip().strip("\"'“”‘’「」『』<>《》[]【】.,;!~-–— ")
    if not s:
        return None
    toks = s.split()
    name = toks[-1]
    if name in TAIL2 and len(toks) >= 2:
        name = toks[-2] + " " + name
    name = name.strip("\"'“”‘’「」『』<>《》[]【】.,;!~-–— ")
    if len(name) < 2 or len(name) > 25 or name in STOP:
        return None
    if re.fullmatch(r"[가-힣]{1,4}(?:은|는|에|에는|이|가|을|를|도)", name) and len(name) <= 4:   # '영상은'·'이번에' 같은 조사 붙은 말
        return None
    if re.fullmatch(r"[\d\s.,%]+", name):
        return None
    return name


def _clean_colon(s: str) -> str | None:
    s = re.split(r"\s{2,}| - | – |에서|으로|로 |제공|(?<=[가-힣A-Za-z])\.", (s or "").strip())[0]
    toks = s.split()[:3]
    s = " ".join(toks).strip("\"'“”‘’「」『』<>《》[]【】.,;!~-–— ")
    if len(s) < 2 or len(s) > 25 or s in STOP or s.startswith(("http", "www")):
        return None
    return s


def adv_key(name: str) -> str:
    """'허쉬(HUSH)' 와 'HUSH(허쉬)' 를 같은 광고주로."""
    m = re.fullmatch(r"\s*([^()]+?)\s*\(([^()]+)\)\s*", name)
    parts = [m.group(1), m.group(2)] if m else [name]
    return "|".join(sorted(re.sub(r"\s+", "", p).lower() for p in parts))


def detect(title: str, desc: str, tags: list | None = None, flag: bool | None = None) -> dict:
    """한 영상의 광고 판정. 돌려줌: sponsored(= kind brand) · kind · marks · affiliate · advertiser · campaign.
    kind: brand = 설명·제목 공개 문구 또는 유튜브 표시(v1.4) · affiliate = 제휴 수수료 문구뿐(광고주 이름 없이 '유료광고'·표시만) · none."""
    lines = (desc or "").split("\n")
    affiliate = any(AFFIL.search(ln) for ln in lines)
    keep = [ln for ln in lines if not SKIP_LINE.search(ln) and not AFFIL.search(ln) and not NEG.search(ln) and not NEG_LINE.search(ln)]
    body = (title or "") + "\n" + "\n".join(keep)
    marks = [k for k, rx in MARKS if rx.search(body)]
    if flag:
        marks.insert(0, "flag")
    adv = None
    for rx, fn in ((ADV_OF, "of"), (ADV_BEFORE, "before"), (ADV_COLON, "colon"), (ADV_BY, "by")):
        for m in rx.finditer(body):
            if fn == "of":
                pre = PRE_SPLIT.split(m.group(1))[-1]
                cand = _clean_name(pre)
            elif fn == "before":
                cand = _clean_name(m.group(1))
            else:
                cand = _clean_colon(m.group(1))
            if cand:
                adv = cand
                break
        if adv:
            break
    text_marks = [m for m in marks if m != "flag"]
    if text_marks:
        weak = set(text_marks) <= {"유료광고", "광고포함", "#광고"}
        kind = "affiliate" if (affiliate and not adv and weak) else "brand"
    else:   # v1.4: 표시만 — 제휴 문구가 있으면 제휴, 없으면 광고 (표본 14편 중 13편이 광고주 링크·지원 문구)
        kind = ("affiliate" if affiliate else "brand") if flag else "none"
    campaign = None
    if kind == "brand":
        if adv:
            campaign = "adv:" + adv_key(adv)
        else:
            tags_all = re.findall(r"#([0-9A-Za-z가-힣_]+)", desc or "") + [t.replace(" ", "") for t in (tags or [])]
            spec = [t for t in tags_all if len(t) >= 2 and not GENERIC_TAG.search(t)]
            if spec:
                campaign = "tag:" + spec[0].lower()
    return {"sponsored": kind == "brand", "kind": kind, "marks": marks, "affiliate": affiliate, "advertiser": adv if kind == "brand" else None, "campaign": campaign}


# ───────────────────────── API ─────────────────────────
class QuotaStop(Exception):
    pass


class SearchDaily(QuotaStop):
    """'Search Queries per day' — 검색만 막힘 (영상·채널·업로드 목록 1단위 요청은 됨). 태평양 자정(한국 17:00) 뒤 풀림."""


class Api:
    COST = {"search": 100}

    def __init__(self, key: str | None = None, quota: int = 6000, opener=None):
        self.key = key if key is not None else os.environ.get("YOUTUBE_API_KEY", "")
        if not self.key:
            raise SystemExit("[API] YOUTUBE_API_KEY 없음 (값은 출력하지 않음) — 다음: 키가 있는 환경에서 다시")
        self.quota, self.units = quota, 0
        self.calls = collections.Counter()
        self.search_blocked = False
        self.open = opener or (lambda url: urllib.request.urlopen(url, timeout=40))

    def get(self, ep: str, **params) -> dict:
        cost = self.COST.get(ep, 1)
        if ep == "search" and self.search_blocked:
            raise SearchDaily("하루 검색 횟수 한도 (이번 실행에서 이미 막힘)")
        if self.units + cost > self.quota:
            raise QuotaStop(f"이번 실행 한도 {self.quota}단위 — 사용 {self.units}")
        url = API + ep + "?" + urllib.parse.urlencode({**params, "key": self.key})
        for attempt in range(4):
            try:
                with self.open(url) as r:
                    self.units += cost
                    self.calls[ep] += 1
                    return json.load(r)
            except urllib.error.HTTPError as e:
                self.units += cost
                body = e.read().decode("utf-8", "replace")
                reason = (re.search(r'"reason":\s*"([^"]+)"', body) or [None, "?"])[1]
                if "Search Queries per day" in body:
                    self.search_blocked = True
                    raise SearchDaily("하루 검색 횟수 한도 (HTTP %d Search Queries per day) — 태평양 자정 +10분(한국 17:10) 뒤 같은 명령" % e.code)
                if reason in ("quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded") and e.code != 429:
                    raise QuotaStop(f"하루 할당량 끝 ({ep} {reason}) — 태평양 자정 +10분(한국 17:10) 뒤 같은 명령")
                if e.code == 404 and ep == "playlistItems":
                    return {"items": [], "_error": 404}
                if e.code in (429, 500, 503) and attempt < 3:
                    time.sleep(2 ** attempt * 3)
                    continue
                raise RuntimeError(f"[API] {ep} HTTP {e.code} {reason} — 입력 {params.get('q') or params.get('id', '')[:40] or params.get('playlistId')} · 다음: 잠시 뒤 다시")
            except (urllib.error.URLError, TimeoutError) as e:
                if attempt < 3:
                    time.sleep(2 ** attempt * 3)
                    continue
                raise RuntimeError(f"[API] {ep} 네트워크 실패 ({type(e).__name__}) — 프록시·인터넷 확인 뒤 다시")
        return {}


# ───────────────────────── 캐시 ─────────────────────────
class Store:
    """sponsor/cache/: searches.json (검색어 → 영상 ID·받은 시각) · videos.jsonl.gz (영상 요약) · channels.json · uploads.json."""

    def __init__(self, base: Path):
        self.base = base
        base.mkdir(parents=True, exist_ok=True)
        self.searches = self._j("searches.json")
        self.channels = self._j("channels.json")
        self.uploads = self._j("uploads.json")
        self.videos = {}
        p = base / "videos.jsonl.gz"
        if p.exists():
            with gzip.open(p, "rt", encoding="utf-8") as f:
                for ln in f:
                    if ln.strip():
                        v = json.loads(ln)
                        self.videos[v["id"]] = v

    def _j(self, name):
        p = self.base / name
        return json.loads(p.read_text("utf-8")) if p.exists() else {}

    def save(self):
        for name, d in (("searches.json", self.searches), ("channels.json", self.channels), ("uploads.json", self.uploads)):
            (self.base / name).write_text(json.dumps(d, ensure_ascii=False, indent=0, sort_keys=True), "utf-8")
        with gzip.open(self.base / "videos.jsonl.gz", "wt", encoding="utf-8") as f:
            for vid in sorted(self.videos):
                f.write(json.dumps(self.videos[vid], ensure_ascii=False) + "\n")


def iso_dur(s: str) -> int:
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", s or "")
    if not m:
        return 0
    d, h, mi, se = (int(x or 0) for x in m.groups())
    return d * 86400 + h * 3600 + mi * 60 + se


def compact(it: dict) -> dict:
    sn, sta, cd = it.get("snippet", {}), it.get("statistics", {}), it.get("contentDetails", {})
    flag = (it.get("paidProductPlacementDetails") or {}).get("hasPaidProductPlacement")
    return {"id": it["id"], "ch": sn.get("channelId"), "cht": sn.get("channelTitle"), "t": sn.get("title", ""),
            "d": sn.get("description", ""), "tags": sn.get("tags", [])[:30], "pub": sn.get("publishedAt"),
            "views": int(sta.get("viewCount", 0) or 0), "likes": int(sta.get("likeCount", 0) or 0),
            "sec": iso_dur(cd.get("duration", "")), "flag": bool(flag), "lang": sn.get("defaultAudioLanguage") or sn.get("defaultLanguage")}


VPARTS = "snippet,statistics,contentDetails,paidProductPlacementDetails"


def fetch_videos(api: Api, store: Store, ids: list[str]) -> None:
    need = [i for i in dict.fromkeys(ids) if i not in store.videos]
    for k in range(0, len(need), 50):
        d = api.get("videos", part=VPARTS, id=",".join(need[k:k + 50]))
        for it in d.get("items", []):
            store.videos[it["id"]] = compact(it)


def fetch_channels(api: Api, store: Store, cids: list[str]) -> None:
    need = [c for c in dict.fromkeys(cids) if c and c not in store.channels]
    for k in range(0, len(need), 50):
        d = api.get("channels", part="snippet,statistics", id=",".join(need[k:k + 50]))
        got = set()
        for it in d.get("items", []):
            s, sn = it.get("statistics", {}), it.get("snippet", {})
            store.channels[it["id"]] = {"title": sn.get("title"), "subs": None if s.get("hiddenSubscriberCount") else int(s.get("subscriberCount", 0) or 0),
                                        "videos": int(s.get("videoCount", 0) or 0), "country": sn.get("country"), "created": sn.get("publishedAt")}
            got.add(it["id"])
        for c in need[k:k + 50]:
            if c not in got:
                store.channels[c] = {"title": None, "subs": None, "videos": 0, "country": None, "created": None, "missing": True}
                stamp("CHANNELS", logging.WARNING, channel=c, note="채널 정보 없음 (지워졌거나 막힘)")


def search_ids(api: Api, store: Store, q: str, days: int, ttl_days: int, now: dt.datetime, order: str = "viewCount") -> list[str]:
    after = (now - dt.timedelta(days=days)).strftime("%Y-%m-%dT00:00:00Z")
    key = skey(q, days, order)
    hit = store.searches.get(key)
    if hit and (now - dt.datetime.fromisoformat(hit["at"])).days < ttl_days:
        stamp("SEARCH", q=q, days=days, order=order, cached=True, n=len(hit["ids"]), fetched=hit["at"][:16])
        return hit["ids"]
    d = api.get("search", part="snippet", q=q, type="video", regionCode="KR", relevanceLanguage="ko", maxResults=50,
                order=order, publishedAfter=after)
    items = [it for it in d.get("items", []) if it.get("id", {}).get("videoId")]
    ids = [it["id"]["videoId"] for it in items]
    store.searches[key] = {"ids": ids, "at": now.isoformat(timespec="seconds"), "after": after, "order": order,
                           "pubs": [(it.get("snippet") or {}).get("publishedAt") for it in items],
                           "total": (d.get("pageInfo") or {}).get("totalResults")}
    stamp("SEARCH", q=q, days=days, order=order, cached=False, n=len(ids), after=after[:10], total_est=store.searches[key]["total"], units=api.units)
    return ids


def skey(q: str, days: int, order: str = "viewCount") -> str:
    return f"{q}|{days}d|{order}"


def ad_orders(sc: dict) -> list[str]:
    """광고 검색 정렬 (v1.3 설정 AD_ORDERS — 기본 조회수·최신 순)."""
    return list(sc.get("AD_ORDERS", ["viewCount", "date"]))


def is_relevant(v: dict, must: list[str]) -> bool:
    if len(HANGUL.findall(v.get("t", ""))) < 2:
        return False
    blob = (v.get("t", "") + " " + v.get("d", "") + " " + " ".join(v.get("tags", []))).lower()
    return any(w.lower() in blob for w in must)


def load_cfg(path: Path) -> dict:
    try:
        c = tomllib.loads(path.read_text("utf-8"))
    except (OSError, tomllib.TOMLDecodeError) as e:
        raise SystemExit(f"[LOAD] 설정을 못 읽음 {path} — {e} · 다음: 파일 문법 확인")
    ids = [n["id"] for n in c.get("niche", [])]
    dup = [i for i, k in collections.Counter(ids).items() if k > 1]
    if dup:
        raise SystemExit(f"[LOAD] 분야 id 겹침 {dup}")
    stamp("LOAD", config=path.relative_to(ROOT) if path.is_relative_to(ROOT) else path, niches=len(ids), **{k.lower(): v for k, v in c.get("scan", {}).items()})
    return c


# ───────────────────────── scan ─────────────────────────
def cmd_scan(a, api: Api | None = None, base: Path | None = None, now: dt.datetime | None = None) -> int:
    base = base or DIR
    cfg = load_cfg(base / "niches.toml")
    sc = cfg["scan"]
    now = now or dt.datetime.now(dt.timezone.utc)
    store = Store(base / "cache")
    api = api or Api(quota=a.quota)
    only = set(a.only.split(",")) if a.only else None
    niches = [n for n in cfg["niche"] if not only or n["id"] in only]
    t0 = time.time()
    stopped = None
    done = []
    try:
        # 1단계: 분야마다 검색 세 번 + 영상·채널 (앞 분야부터 끝냄) · 하루 검색 횟수에 막히면 검색만 멈추고 2단계로
        for n in niches:
            try:
                ids_n = search_ids(api, store, n["q"], sc["NEUTRAL_DAYS"], sc["SEARCH_TTL_DAYS"], now)
                ids_ad = {o: search_ids(api, store, n["ad_q"], sc["AD_DAYS"], sc["SEARCH_TTL_DAYS"], now, order=o) for o in ad_orders(sc)}
                allids = ids_n + [i for v in ids_ad.values() for i in v]
                fetch_videos(api, store, allids)
                fetch_channels(api, store, [store.videos[i]["ch"] for i in allids if i in store.videos])
                store.save()
                done.append(n["id"])
                stamp("VIDEOS", niche=n["id"], neutral=len(ids_n), **{f"ad_{o}": len(v) for o, v in ids_ad.items()}, videos_cached=len(store.videos), units=api.units)
            except SearchDaily as e:
                stopped = str(e)
                left = [m["id"] for m in niches if m["id"] not in done]
                stamp("QUOTA", logging.WARNING, note=stopped, searches_left_niches=",".join(left), next="검색 없이 받은 것만으로 계속 (업로드 단계)")
                break
        # 막힌 뒤: 이미 받은 검색 결과의 영상·채널 채움 (1단위 요청)
        miss = [i for h in store.searches.values() for i in h["ids"] if i not in store.videos]
        if miss:
            fetch_videos(api, store, miss)
            fetch_channels(api, store, [store.videos[i]["ch"] for i in miss if i in store.videos])
            stamp("VIDEOS", backfill=len(miss), units=api.units)
        # 2단계: 광고 받은 채널의 최근 업로드 (작은 채널부터 분야마다 CHANNELS_PER_NICHE)
        cut = now - dt.timedelta(days=sc["UPLOAD_DAYS"])
        for n in niches:
            chans = sponsored_channels(n, store, sc)
            todo = [c for c in chans[:sc["CHANNELS_PER_NICHE"]] if c not in store.uploads or
                    (now - dt.datetime.fromisoformat(store.uploads[c]["at"])).days >= sc["SEARCH_TTL_DAYS"]]
            for c in todo:
                d = api.get("playlistItems", part="contentDetails", playlistId="UU" + c[2:], maxResults=50)
                items = [(it["contentDetails"].get("videoId"), it["contentDetails"].get("videoPublishedAt")) for it in d.get("items", [])]
                recent = [vid for vid, pub in items if vid and pub and dt.datetime.fromisoformat(pub.replace("Z", "+00:00")) >= cut]
                fetch_videos(api, store, recent)
                store.uploads[c] = {"at": now.isoformat(timespec="seconds"), "recent": recent, "listed": len(items),
                                    "full": len(items) == 50 and len(recent) == 50, "err": d.get("_error")}
            store.save()
            stamp("UPLOADS", niche=n["id"], sponsored_channels=len(chans), scanned_now=len(todo), units=api.units)
    except QuotaStop as e:
        stopped = str(e)
        stamp("QUOTA", logging.WARNING, note=stopped, niches_done=len(done), niches_left=len(niches) - len(done),
              next="같은 명령을 다시 — 받은 것은 sponsor/cache 에 저장됨")
    finally:
        store.save()
    stamp("SCAN", done=",".join(done) or "-", units=api.units, calls=dict(api.calls), sec=round(time.time() - t0, 1), stopped=bool(stopped))
    return 0 if not stopped else 2


def sponsored_channels(n: dict, store: Store, sc: dict) -> list[str]:
    """그 분야 검색 두 번에서 광고 판정된 영상의 채널 — 구독자 적은 순 (모르는 구독자는 맨 뒤)."""
    chans = set()
    for q, days, order in [(n["q"], sc["NEUTRAL_DAYS"], "viewCount")] + [(n["ad_q"], sc["AD_DAYS"], o) for o in ad_orders(sc)]:
        for vid in store.searches.get(skey(q, days, order), {}).get("ids", []):
            v = store.videos.get(vid)
            if v and is_relevant(v, n["must"]) and detect(v["t"], v["d"], v["tags"], v["flag"])["sponsored"]:
                chans.add(v["ch"])
    return sorted(chans, key=lambda c: (store.channels.get(c, {}).get("subs") is None, store.channels.get(c, {}).get("subs") or 0))


# ───────────────────────── report ─────────────────────────
def band(subs):
    if subs is None:
        return "모름"
    return "≤1만" if subs <= 10000 else "1만~5만" if subs <= 50000 else "5만~30만" if subs <= 300000 else "30만+"


def med(xs):
    xs = [x for x in xs if x is not None]
    return st.median(xs) if xs else None


def pct(a, b):
    return round(100 * a / b, 1) if b else None


def fmt(x, nd=0):
    if x is None:
        return "-"
    if isinstance(x, float) and nd:
        return f"{x:.{nd}f}"
    return f"{int(round(x)):,}"


def niche_stats(n: dict, store: Store, sc: dict) -> dict:
    must = n["must"]
    get = lambda q, days, order="viewCount": [store.videos[i] for i in store.searches.get(skey(q, days, order), {}).get("ids", []) if i in store.videos]
    raw_n, raw_a = get(n["q"], sc["NEUTRAL_DAYS"]), get(n["ad_q"], sc["AD_DAYS"])
    raw_d = get(n["ad_q"], sc["AD_DAYS"], "date")
    raw_r = get(n["ad_q"], sc["AD_DAYS"], "relevance") if "relevance" in ad_orders(sc) else []
    neu = [v for v in raw_n if is_relevant(v, must)]
    ads_s = list({v["id"]: v for v in raw_a + raw_d + raw_r if is_relevant(v, must)}.values())
    # 주당 광고 영상 수 (최신 순 검색): 50편이 다 차면 가장 오래된 영상 날짜까지, 덜 차면 검색 기간 전체를 분모로
    sd = store.searches.get(skey(n["ad_q"], sc["AD_DAYS"], "date"))
    ad_week = span_days = date_conf = None
    if sd:
        at = dt.datetime.fromisoformat(sd["at"])
        pubs = [dt.datetime.fromisoformat(p.replace("Z", "+00:00")) for p in sd.get("pubs", []) if p]
        span_days = max(1.0, (at - min(pubs)).total_seconds() / 86400) if len(sd["ids"]) >= 50 and pubs else float(sc["AD_DAYS"])
        date_conf = sum(1 for v in raw_d if is_relevant(v, must) and detect(v["t"], v["d"], v["tags"], v["flag"])["sponsored"])
        ad_week = round(date_conf / span_days * 7, 1)
    det = {v["id"]: detect(v["t"], v["d"], v["tags"], v["flag"]) for v in neu + ads_s}
    det_of = lambda v: det.get(v["id"]) or detect(v["t"], v["d"], v["tags"], v["flag"])
    subs = lambda v: store.channels.get(v["ch"], {}).get("subs")
    small = sc["SMALL_SUBS"]
    neu_sp = [v for v in neu if det[v["id"]]["sponsored"]]
    neu_small = [v for v in neu if subs(v) is not None and subs(v) <= small]
    union = {v["id"]: v for v in neu + ads_s if det[v["id"]]["sponsored"]}
    sp = list(union.values())
    camp = collections.Counter(det[v["id"]]["campaign"] for v in sp if det[v["id"]]["campaign"])
    named = collections.Counter(det[v["id"]]["campaign"] for v in sp if (det[v["id"]]["campaign"] or "").startswith("adv:"))
    adv_name = {}
    for v in sp:
        dd = det[v["id"]]
        if dd["advertiser"]:
            adv_name.setdefault(dd["campaign"], dd["advertiser"])
    camp_ch = collections.defaultdict(set)
    for v in sp:
        if det[v["id"]]["campaign"]:
            camp_ch[det[v["id"]]["campaign"]].add(v["ch"])
    # 채널 최근 업로드 광고 수
    cut_days = sc["UPLOAD_DAYS"]
    ch_rows = []
    for c in sponsored_channels(n, store, sc)[:sc["CHANNELS_PER_NICHE"]]:
        u = store.uploads.get(c)
        if not u:
            continue
        vs = [store.videos[i] for i in u["recent"] if i in store.videos]
        dets = [detect(v["t"], v["d"], v["tags"], v["flag"]) for v in vs]
        n_ad = sum(d["sponsored"] for d in dets)
        advs = {d["campaign"] for d in dets if d["sponsored"] and d["campaign"]}
        shorts_ad = sum(1 for v, d in zip(vs, dets) if d["sponsored"] and v["sec"] <= sc["SHORT_SEC"])
        rel = [is_relevant(v, must) for v in vs]                                     # v1.6: 그 분야 영상인가
        ads_niche = sum(1 for r_, d in zip(rel, dets) if r_ and d["sponsored"])
        share = round(sum(rel) / len(vs), 2) if vs else 0.0
        ch = store.channels.get(c, {})
        ch_rows.append({"ch": c, "title": ch.get("title"), "subs": ch.get("subs"), "uploads": len(vs), "ads": n_ad,
                        "ads_short": shorts_ad, "campaigns": len(advs), "full": u.get("full"),
                        "ads_per_30d": round(n_ad * 30 / cut_days, 1), "niche_share": share, "ads_niche": ads_niche,
                        "niche_ch": share >= sc.get("NICHE_SHARE", 0.3)})
    lo = sc.get("MIN_CH_SUBS", 1000)                     # v1.3: 구독자 수십 명 '광고 전용' 채널은 가운데값에서 뺌
    small_rows = [r for r in ch_rows if r["niche_ch"] and r["subs"] is not None and lo <= r["subs"] <= small]
    return {
        "id": n["id"], "label": n["label"], "group": n["group"],
        "neutral_raw": len(raw_n), "neutral_n": len(neu), "neutral_ad": len(neu_sp), "neutral_ad_pct": pct(len(neu_sp), len(neu)),
        "neutral_small_n": len(neu_small), "neutral_small_ad_pct": pct(sum(det[v["id"]]["sponsored"] for v in neu_small), len(neu_small)),
        "neutral_affil_pct": pct(sum(det[v["id"]]["affiliate"] for v in neu), len(neu)),
        "neutral_views_med": med([v["views"] for v in neu]),
        "neutral_short_share": pct(sum(v["sec"] <= sc["SHORT_SEC"] for v in neu), len(neu)),
        "ad_raw": len(raw_a) + len(raw_d) + len(raw_r), "rel_raw": len(raw_r), "rel_conf": sum(1 for v in raw_r if is_relevant(v, must) and det_of(v)["sponsored"]),
        "neutral_flag_only": sum(det[v["id"]]["marks"] == ["flag"] for v in neu), "neutral_affil_only": sum(det[v["id"]]["kind"] == "affiliate" for v in neu),
        "ad_rel": len(ads_s), "date_raw": len(raw_d), "date_conf": date_conf, "span_days": span_days, "ad_week": ad_week, "ad_confirmed": sum(det[v["id"]]["sponsored"] for v in ads_s),
        "sp_videos": len(sp), "sp_short": sum(v["sec"] <= sc["SHORT_SEC"] for v in sp),
        "sp_small": sum(1 for v in sp if subs(v) is not None and subs(v) <= small),
        "sp_tiny": sum(1 for v in sp if subs(v) is not None and subs(v) <= sc["TINY_SUBS"]),
        "sp_views_med": med([v["views"] for v in sp]),
        "sp_channels": len({v["ch"] for v in sp}),
        "campaigns": len(camp), "named_adv": len(named),
        "multi_ch_campaigns": sum(1 for k, chs in camp_ch.items() if len(chs) >= 3),
        "sp_mid": sum(1 for v in sp if subs(v) is not None and sc.get("MIN_CH_SUBS", 1000) <= subs(v) <= small),
        "sp_micro": sum(1 for v in sp if subs(v) is not None and subs(v) < sc.get("MIN_CH_SUBS", 1000)),
        "seed_campaigns": sum(1 for k, chs in camp_ch.items() if len(chs) >= 5 and (med([store.channels.get(c, {}).get("subs") for c in chs]) or 0) < sc.get("MIN_CH_SUBS", 1000)),
        "top_adv": [(adv_name.get(k, k.split(":", 1)[1]), cnt, len(camp_ch[k])) for k, cnt in camp.most_common(8)],
        "flag_only_pct": pct(sum(1 for v in sp if det[v["id"]]["marks"] == ["flag"]), len(sp)),
        "desc_no_flag_pct": pct(sum(1 for v in sp if not v["flag"]), len(sp)),
        "ch_scanned": len(ch_rows), "ch_niche_n": sum(r["niche_ch"] for r in ch_rows), "ch_ads_med": med([r["ads_niche"] for r in ch_rows if r["niche_ch"]]),
        "ch_ads_med_small": med([r["ads_niche"] for r in small_rows]), "ch_small_n": len(small_rows),
        "ch_ads_max": max([r["ads_niche"] for r in ch_rows if r["niche_ch"]], default=None),
        "ch_rows": ch_rows,
        "sp_examples": sorted(sp, key=lambda v: -v["views"])[:5],
        "band_counts": dict(collections.Counter(band(subs(v)) for v in sp)),
    }


def cmd_report(a, base: Path | None = None) -> int:
    base = base or DIR
    cfg = load_cfg(base / "niches.toml")
    sc = cfg["scan"]
    store = Store(base / "cache")
    if not store.searches:
        raise SystemExit("[REPORT] 캐시가 비었음 — 먼저 scan")
    rows = [niche_stats(n, store, sc) for n in cfg["niche"]]
    rows = [r for r in rows if r["neutral_raw"] or r["ad_raw"]]
    for r in rows:
        stamp("DETECT", niche=r["id"], neutral=f"{r['neutral_ad']}/{r['neutral_n']}", ad_pct=r["neutral_ad_pct"], sp_videos=r["sp_videos"],
              ad_week=r["ad_week"], campaigns=r["campaigns"], small_sp=r["sp_small"], ch_scanned=r["ch_scanned"], ch_ads_med=r["ch_ads_med"])
    out = base / "result"
    out.mkdir(parents=True, exist_ok=True)
    srt = sorted(rows, key=lambda r: (-(r["ad_week"] or 0), -(r["campaigns"]), -(r["sp_small"])))
    # csv
    cols = ["id", "label", "group", "neutral_n", "neutral_ad", "neutral_ad_pct", "neutral_small_n", "neutral_small_ad_pct", "neutral_affil_pct",
            "neutral_views_med", "neutral_short_share", "ad_raw", "ad_rel", "ad_confirmed", "sp_videos", "sp_short", "sp_small", "sp_tiny", "sp_mid", "sp_micro", "seed_campaigns",
            "sp_views_med", "sp_channels", "date_raw", "date_conf", "span_days", "ad_week", "campaigns", "named_adv", "multi_ch_campaigns", "desc_no_flag_pct", "ch_scanned", "ch_niche_n", "ch_ads_med",
            "ch_small_n", "ch_ads_med_small", "ch_ads_max"]
    with open(out / "sponsor_scan.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(cols)
        for r in srt:
            w.writerow([r[c] for c in cols])
    with open(out / "advertisers.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["분야", "광고주·캠페인", "광고 영상 수", "채널 수"])
        for r in srt:
            for name, cnt, nch in r["top_adv"]:
                w.writerow([r["label"], name, cnt, nch])
    with open(out / "sponsored_channels.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["분야", "채널", "채널ID", "구독자", "최근 업로드(기간 안)", "광고 영상", "그중 3분 이하", "광고주·캠페인 수", "30일당 광고", "업로드 50개 넘음"])
        for r in srt:
            for c in r["ch_rows"]:
                w.writerow([r["label"], c["title"], c["ch"], c["subs"], c["uploads"], c["ads"], c["ads_short"], c["campaigns"], c["ads_per_30d"], c["full"]])
    # md
    now = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")
    fetched = sorted(h["at"][:10] for h in store.searches.values())
    L = [f"# 외부 광고 분야 탐색 — 숫자 (tools/sponsor_scan.py {VERSION})", "",
         f"만든 때 {now} · 검색 받은 날 {fetched[0]}~{fetched[-1]} · 분야 {len(rows)}개 · 영상 {len(store.videos):,}편 · 채널 {len(store.channels):,}곳",
         "", "## 0. 읽기 전에 (한계)", "",
         "- 광고 = 유튜브 '유료 프로모션' 표시 또는 설명·제목 공개 문구(유료 광고·#광고·협찬·제작 지원·제품 제공받음·Sponsored·PPL). 표시 안 한 광고는 못 셈 → **최소값**.",
         "- '광고·협찬 문의' 줄, 쿠팡 파트너스 같은 **제휴 수수료** 줄, '내돈내산'·'광고를 포함하지 않습니다' 줄은 광고로 세지 않음 (제휴는 '제휴 %' 칸에 따로).",
         "- 유튜브 표시만 켜고 설명 문구가 없는 영상 = **표시만** → 광고로 셈 (v1.4 — 표본 14편 중 13편이 광고주 링크·지원 문구). 제휴 문구와 '유료광고'(또는 표시)만 있고 광고주 이름이 없는 영상 = **제휴만** → 광고로 세지 않음. 표 칸 '표시만/제휴만' = 일반 검색 표본 안의 편수.",
         f"- 일반 검색 = 최근 {sc['NEUTRAL_DAYS']}일 조회수 순 50편 (큰 채널 쪽으로 기울어짐) · 광고 검색 = '<분야> 유료광고' 최근 {sc['AD_DAYS']}일 조회수 순 50편 + 최신 순 50편 (광고 영상 모으기용 — 비율 계산에 안 씀).",
         "- **주당 광고 영상** = 최신 순 광고 검색에서 광고로 확인된 분야 영상 수 ÷ 그 50편이 걸친 날수 × 7 (50편이 덜 차면 검색 기간 전체로 나눔). 유튜브 검색이 다 보여 주지 않으므로 **실제보다 적은 하한** — 분야끼리 견주는 용도.",
         "- 조회수 순 광고 검색은 분야에 따라 결과가 2~16편으로 잘림(유튜브 검색 동작) → 광고주·캠페인 수도 하한이며, 결과가 잘린 분야일수록 더 적게 나옴.",
         "- 분야 영상 = 한글 제목 + 분야 낱말 하나 이상. 광고주 이름은 설명 문구에서 뽑음 (못 뽑으면 그 영상의 특정 해시태그를 캠페인으로) — 이름 뽑기는 틀릴 수 있음.",
         "- v1.6: 채널 광고 수는 **그 분야 영상 안의 광고**만, 최근 업로드의 30% 이상이 그 분야인 채널만 (다른 분야 광고 쇼츠 채널이 영상 한 편으로 섞이지 않게).",
         f"- 채널 광고 수 = 광고 영상이 있는 채널(분야마다 작은 채널부터 {sc['CHANNELS_PER_NICHE']}곳)의 최근 {sc['UPLOAD_DAYS']}일 업로드(최신 50개 안)에서 센 광고 영상 수. 업로드가 50개를 넘는 채널은 덜 셈.",
         f"- 쇼츠 = 3분 이하 (추정). 작은 채널 = 구독자 {sc['SMALL_SUBS']:,} 이하. 광고 단가는 볼 수 없음.",
         "- v1.5: **뿌리기 캠페인** = 같은 광고주·캠페인이 5채널 넘게, 그 채널들 구독자 가운데값이 1천 미만 — 대행사가 굴리는 작은 채널망으로 보임 (예: 같은 날 49채널 · 조회수 가운데 1,338). '작은 채널도 광고를 받는다'의 근거로 쓰지 않음 → 광고 영상은 채널 구독자 1천~5만 / 1천 미만으로 나눠 봄.",
         "", "## 1. 분야 표 (주당 광고 영상 많은 순)", "",
         "| 분야 | 묶음 | 주당 광고 영상 (최신 순 확인/받은 수 · 걸친 날) | 일반 검색 광고 % (n) | 작은 채널 광고 % (n) | 제휴 % · 표시만/제휴만 | 일반 조회수 가운데 | 광고 영상 | 그중 쇼츠 | 광고 영상 채널 구독자 1천~5만 / 1천 미만 | 광고주·캠페인 | 3채널+ 캠페인 (뿌리기) | 광고 채널 | 분야 채널 90일 분야 광고 가운데 (구독자 1천~5만) | 최대 |",
         "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    for r in srt:
        L.append(f"| {r['label']} | {r['group']} | **{fmt(r['ad_week'],1)}** ({fmt(r['date_conf'])}/{r['date_raw']} · {fmt(r['span_days'],1)}일) | {fmt(r['neutral_ad_pct'],1)} ({r['neutral_n']}) | {fmt(r['neutral_small_ad_pct'],1)} ({r['neutral_small_n']}) | "
                 f"{fmt(r['neutral_affil_pct'],1)} · {r['neutral_flag_only']}/{r['neutral_affil_only']} | {fmt(r['neutral_views_med'])} | {r['sp_videos']} | {r['sp_short']} | {r['sp_mid']} / {r['sp_micro']} | "
                 f"{r['campaigns']} | {r['multi_ch_campaigns']} ({r['seed_campaigns']}) | {r['sp_channels']} | {fmt(r['ch_ads_med'],1)} ({fmt(r['ch_ads_med_small'],1)}, {r['ch_small_n']}곳) | {fmt(r['ch_ads_max'])} |")
    L += ["", "묶음: A 콘텐츠가 곧 광고주 상품 · B 앱·서비스 · C 제품 리뷰.", "",
          "## 2. 분야별 광고주·캠페인 (영상 수 · 채널 수)", ""]
    for r in srt:
        tops = " · ".join(f"{nm} {c}편/{ch}곳" for nm, c, ch in r["top_adv"]) or "-"
        L.append(f"- **{r['label']}** — {tops}")
    L += ["", "## 3. 광고 받은 작은 분야 채널 (구독자 1천~5만 · 최근 업로드 30%+ 가 그 분야 · 90일 분야 광고 많은 순, 분야마다 5곳)", "",
          "| 분야 | 채널 | 구독자 | 90일 업로드 (분야 몫) | 분야 광고 | 전체 광고 (쇼츠) | 광고주·캠페인 |", "|---|---|---|---|---|---|---|"]
    for r in srt:
        sm = sorted([c for c in r["ch_rows"] if c["niche_ch"] and c["subs"] is not None and sc.get("MIN_CH_SUBS", 1000) <= c["subs"] <= sc["SMALL_SUBS"]], key=lambda c: (-c["ads_niche"], c["subs"]))[:5]
        for c in sm:
            L.append(f"| {r['label']} | {c['title']} | {fmt(c['subs'])} | {c['uploads']}{'+' if c['full'] else ''} ({int(c['niche_share'] * 100)}%) | {c['ads_niche']} | {c['ads']} ({c['ads_short']}) | {c['campaigns']} |")
    L += ["", "## 4. 분야별 조회수 많은 광고 영상 (5편)", ""]
    for r in srt:
        L.append(f"- **{r['label']}**")
        for v in r["sp_examples"]:
            ch = store.channels.get(v["ch"], {})
            L.append(f"  - {v['t'][:60]} — {v['cht']} (구독자 {fmt(ch.get('subs'))}) · 조회수 {v['views']:,} · {'쇼츠' if v['sec'] <= sc['SHORT_SEC'] else '롱폼'} · https://youtu.be/{v['id']}")
    L += ["", "## 5. 판정 점검", "",
          f"- 광고 영상 가운데 유튜브 표시 칸이 꺼진 비율(설명 문구로만 잡힘): " +
          " · ".join(f"{r['label']} {fmt(r['desc_no_flag_pct'],1)}%" for r in srt if r["sp_videos"]),
          f"- 광고 검색에서 분야 영상으로 남은 수 / 받은 수 · 그중 광고 확인: " +
          " · ".join(f"{r['label']} {r['ad_rel']}/{r['ad_raw']}·{r['ad_confirmed']}" for r in srt), ""]
    (out / "sponsor_scan.md").write_text("\n".join(L) + "\n", "utf-8")
    stamp("REPORT", md=(out / "sponsor_scan.md").relative_to(ROOT) if out.is_relative_to(ROOT) else out, niches=len(rows),
          top=",".join(r["id"] for r in srt[:5]))
    return 0


# ───────────────────────── selftest ─────────────────────────
def cmd_selftest(a) -> int:
    cases = [  # (설명, 제목, 기대 sponsored, 기대 광고주(None=상관없음/없음 확인용 ""))
        ("*워너브러더스의 유료광고를 포함하고 있습니다.", "공룡 영화", True, "워너브러더스"),
        ("해당 영상은 허쉬(HUSH)의 유료 광고를 포함하고 있습니다.", "만화", True, "허쉬(HUSH)"),
        ("*본 영상에는 훈훈수산의 유료광고가 포함되어있습니다.", "갈치", True, "훈훈수산"),
        ("영상 마지막에 파일조 유료 광고가 포함되어 있습니다.", "리뷰", True, "파일조"),
        ("본 영상은 유료광고를 포함하고 있습니다.\n제작도움 : 인디스토리", "가족영화", True, "인디스토리"),
        ("#유료광고 #광고 #먼작귀 #극장판치이카와", "알바", True, None),
        ("광고·협찬 문의 : abc@gmail.com", "일상", False, ""),
        ("이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.", "추천템", False, ""),
        ("내돈내산 후기입니다. 협찬 아님", "후기", False, ""),
        ("비즈니스 문의 biz@naver.com\n유튜브 광고 없이 보는 법", "팁", False, ""),
        ("This video is sponsored by NordVPN.", "Review", True, None),
        ("*이 컨텐츠는 유료광고를 포함하지 않습니다.", "메이크업", False, ""),
        ("*이 영상은 유료광고 및 협찬을 일절 포함하고 있지 않습니다", "먹방", False, ""),
        ("특정 브랜드, 제품에 대한 홍보, 광고, 협찬, 판매 유도 목적이 전혀 없습니다.", "리뷰", False, ""),
        ("이 게시물은 쿠팡 파트너스 활동의 일환으로, 수수료를 제공받습니다.\n#유료광고", "꿀템 (유료광고 포함)", False, ""),
        ("쿠팡 파트너스 활동의 일환으로 수수료를 받습니다\n본 영상은 오뚜기의 유료광고를 포함", "라면", True, "오뚜기"),
    ]
    bad = 0
    for desc, title, exp, adv in cases:
        d = detect(title, desc, [], False)
        ok = d["sponsored"] == exp and (adv is None or (adv == "" and not d["advertiser"]) or d["advertiser"] == adv)
        bad += not ok
        print(("OK  " if ok else "FAIL"), d["sponsored"], d["advertiser"], d["campaign"], "|", desc[:50].replace("\n", " / "))
    assert adv_key("허쉬(HUSH)") == adv_key("HUSH(허쉬)")
    d = detect("x", "#유료광고 #광고 #먼작귀 #극장판치이카와", [], False)
    assert d["campaign"] == "tag:먼작귀", d
    assert detect("x", "", [], True)["kind"] == "brand" and detect("x", "", [], True)["marks"] == ["flag"]
    assert detect("x", "[재단법인 고양문화재단 지원]\n전시 소개", [], False)["sponsored"]
    assert detect("x", "쿠팡 파트너스 수수료\n#유료광고", [], True)["kind"] == "affiliate"
    # 가짜 API 로 scan → report 한 바퀴 (진짜로 부르지 않음)
    import tempfile
    tmp = Path(tempfile.mkdtemp(prefix="sponsor_selftest_"))
    (tmp / "niches.toml").write_text('[scan]\nNEUTRAL_DAYS=90\nAD_DAYS=180\nUPLOAD_DAYS=90\nCHANNELS_PER_NICHE=5\nSMALL_SUBS=50000\nTINY_SUBS=10000\n'
                                     'SHORT_SEC=180\nSEARCH_TTL_DAYS=7\n[[niche]]\nid="movie"\nlabel="영화"\ngroup="A"\nq="영화 리뷰"\nad_q="영화 유료광고"\nmust=["영화"]\n', "utf-8")
    now = dt.datetime(2026, 11, 29, tzinfo=dt.timezone.utc)

    class R:
        def __init__(self, obj):
            self.b = json.dumps(obj).encode()

        def __enter__(self):
            import io
            return io.BytesIO(self.b)

        def __exit__(self, *x):
            return False

    def vid(i, ch, desc, sec="PT45S", flag=False):
        return {"id": i, "snippet": {"channelId": ch, "channelTitle": ch, "title": f"영화 {i} 리뷰", "description": desc, "publishedAt": "2026-11-01T00:00:00Z"},
                "statistics": {"viewCount": "1000"}, "contentDetails": {"duration": sec}, "paidProductPlacementDetails": {"hasPaidProductPlacement": flag}}
    V = {"v1": vid("v1", "UCa", "*워너브러더스의 유료광고를 포함"), "v2": vid("v2", "UCb", "그냥 리뷰", "PT10M"),
         "v3": vid("v3", "UCa", "#유료광고 #극장판치이카와"), "v4": vid("v4", "UCa", "업로드 광고 아님", "PT8M")}

    def opener(url):
        q = urllib.parse.parse_qs(urllib.parse.urlparse(url).query)
        ep = urllib.parse.urlparse(url).path.rsplit("/", 1)[-1]
        if ep == "search":
            ids = ["v1", "v2"] if "유료광고" not in q["q"][0] else ["v1", "v3"]
            return R({"items": [{"id": {"videoId": i}} for i in ids], "pageInfo": {"totalResults": 9}})
        if ep == "videos":
            return R({"items": [V[i] for i in q["id"][0].split(",") if i in V]})
        if ep == "channels":
            return R({"items": [{"id": c, "snippet": {"title": c}, "statistics": {"subscriberCount": "8000" if c == "UCa" else "90000"}} for c in q["id"][0].split(",")]})
        if ep == "playlistItems":
            return R({"items": [{"contentDetails": {"videoId": i, "videoPublishedAt": "2026-11-10T00:00:00Z"}} for i in ("v1", "v3", "v4")]})
        raise AssertionError(ep)
    api = Api(key="fake", quota=10000, opener=opener)
    ns = argparse.Namespace(only=None, quota=10000)
    assert cmd_scan(ns, api=api, base=tmp, now=now) == 0
    assert api.calls["search"] == 3, api.calls
    api2 = Api(key="fake", quota=10000, opener=opener)
    cmd_scan(ns, api=api2, base=tmp, now=now)
    assert api2.calls["search"] == 0, "검색 캐시를 다시 써야 함"
    store = Store(tmp / "cache")
    r = niche_stats(tomllib.loads((tmp / "niches.toml").read_text())["niche"][0], store, tomllib.loads((tmp / "niches.toml").read_text())["scan"])
    assert r["neutral_n"] == 2 and r["neutral_ad"] == 1 and r["sp_videos"] == 2 and r["campaigns"] == 2, r
    assert r["ch_scanned"] == 1 and r["ch_rows"][0]["ads"] == 2 and r["ch_rows"][0]["ads_niche"] == 2 and r["ch_rows"][0]["niche_ch"], r["ch_rows"]
    cmd_report(argparse.Namespace(), base=tmp)
    assert (tmp / "result" / "sponsor_scan.md").exists()
    # 할당량 한도에서 멈추고 저장
    tmp2 = Path(tempfile.mkdtemp(prefix="sponsor_selftest2_"))
    (tmp2 / "niches.toml").write_text((tmp / "niches.toml").read_text(), "utf-8")
    api3 = Api(key="fake", quota=150, opener=opener)
    assert cmd_scan(ns, api=api3, base=tmp2, now=now) == 2 and api3.calls["search"] == 1
    tmp3 = Path(tempfile.mkdtemp(prefix="sponsor_selftest3_"))
    (tmp3 / "niches.toml").write_text((tmp / "niches.toml").read_text(), "utf-8")

    def opener429(url):
        q = urllib.parse.parse_qs(urllib.parse.urlparse(url).query)
        if url.split("?")[0].endswith("/search") and q.get("order") == ["date"]:
            import io
            raise urllib.error.HTTPError(url, 429, "x", {}, io.BytesIO(b'{"error":{"message":"limit Search Queries per day","errors":[{"reason":"rateLimitExceeded"}]}}'))
        return opener(url)
    api4 = Api(key="fake", quota=10000, opener=opener429)
    assert cmd_scan(ns, api=api4, base=tmp3, now=now) == 2 and api4.search_blocked and api4.calls["playlistItems"] == 1, api4.calls
    assert Store(tmp3 / "cache").uploads, "검색이 막혀도 업로드 단계는 돌아야 함"
    print(f"selftest {'OK' if not bad else 'FAIL'} — 판정 {len(cases) - bad}/{len(cases)} · 가짜 scan·report·캐시·할당량 멈춤·하루 검색 횟수 429 통과")
    return 0 if not bad else 1


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["scan", "report", "selftest"])
    ap.add_argument("--quota", type=int, default=6000, help="이번 실행에서 쓸 최대 단위 (검색 100·그 밖 1)")
    ap.add_argument("--only", default="", help="분야 id 쉼표로 (기본 = 모두)")
    ap.add_argument("--log", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args()
    logging.basicConfig(level=getattr(logging, a.log), format="%(message)s", stream=sys.stdout)
    stamp("START", tool="sponsor_scan", version=VERSION, cmd=a.cmd)
    try:
        return {"scan": cmd_scan, "report": cmd_report, "selftest": cmd_selftest}[a.cmd](a)
    except RuntimeError as e:
        stamp("ERROR", logging.ERROR, cmd=a.cmd, error=str(e)[:300], next="잠시 뒤 같은 명령 — 받은 것은 저장됨")
        return 1


if __name__ == "__main__":
    sys.exit(main())
