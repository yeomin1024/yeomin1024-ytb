#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# VERSION: v1.9.2 — 2026-11-29 — success_rule_text: 조기 확정(EARLY_CONFIRM)을 기준 글에 적음 (0번 표·로그가 '7~180일'만 보여 7일 안 사례가 왜 들었는지 안 보였음).
# (v1.9.1) — 2026-11-29 — [success] EARLY_CONFIRM 을 읽음 (7일 안 영상 조기 확정 — outlier_research v2.10 success_core) — 사용자 지시 2026-11-29 "그냥 다 넣어야지 다시 추가된것들에 대해 다른 사례 처럼 똑같이 분석해서 아티팩트에 업데이트해".
# (v1.9.0) — 2026-11-29 — 채널당 사례 한도(CASES_PER_CHANNEL) 0 = 제한 없음 (성공 사례·하루 조회수 상위·조회수 상위 · 승인 안 한 성공 후보의 '남은 자리'도) —
#          사용자 지시 2026-11-29 "다 넣어야지 왜 제한 두는 거야 제한 두지마". 예전엔 0 이면 하나도 안 넣었음. 함수 channel_cap · cap_full · cap_text (글에 '채널 제한 없음').
#          비교 집단 [compare] PER_CHANNEL(채널당 최근 5개)은 성공 사례를 고르는 한도가 아니라 성공 비율의 바탕이라 그대로.
# (v1.8.0) — 2026-11-29 — [exclude] ON_TOPIC_IDS = 사용자가 주식 관련이라고 정한 영상 ID → '주제 밖(관련어 없음)' 판정만 건너뜀 (라이브·외국·뺀 주제 낱말·광고 의심은 그대로)
#          — 사용자 지시 2026-11-29 "100만 가까운 두 편도 넣어 주식 관련된 이슈 잖아". 함수 flags · DEFAULT_RULES. (VERSION 상수가 v1.6.1 로 남아 있던 것도 맞춤.)
# (v1.7.0) — 2026-11-28 — [exclude] OFF_TOPIC_IDS = 사용자가 고른 주제 밖 영상 ID (제목 낱말로는 다른 영상까지 걸려서 ID 로) → '뺀 영상(사용자)' — 사용자 지시 2026-11-28 "응 승인하고 댓글 받아 시사 6개는 빼고". 함수 flags.
# (v1.6.1) — 2026-11-28 — [success] VIEWS_TIERS 를 읽음 (구독자 구간별 조회수 하한 — orr v2.8) · 기준 글에 구간 — 사용자 지시 2026-11-28 "성공 사례를 구독자 수가 1000미만이면 조회수 1만 이상, 1000~10000미만이면 5만이상, 10000이상이면 10만으로 성공 사례를 잡고 조건 안되는거 제외해 그리고 외국 영상은 다 제외하고 외국 전용 단어 쓰지마". 함수 DEFAULT_RULES · success_rule_text.
# (v1.6) — 2026-10-28 — 사용자 지시 2026-10-28 "1은 그렇게하고 최근에 조회수가 높을수록 더 많이 반영되도록 해야해 3은 할당량 남으면
#          진행하도록 해 나머지는 너가 추천하는 방향으로 하고" (target_check.py v1.0 확인 결과에 대한 답 — 값은 주제 analysis_rules.toml, 없으면 예전대로):
#          · ① 성공 사례: [success] MIN_VPD_SUBS > 0 이면 '구독자당 하루 조회수'(하루 조회수 ÷ 구독자) ≥ 그 값 (예전 배수 ≥ MIN_RATIO 대신),
#            MIN_AGE_DAYS(올린 지 며칠 뒤부터) · 순서·채널당 고르기 = 그 점수 큰 순 (outlier_research.success_core 한 곳).
#            WEIGHT = "score" 면 '최근 조회수가 높을수록 더 반영': 성공 사례마다 무게 = 1 + log2(점수 ÷ 기준) (점수가 기준의 2배면 2, 4배면 3 …,
#            W_CAP 까지 — 그냥 점수 ÷ 기준이면 2026-10-28 주식 116개 중 48개가 상한 10 에 걸려 구별이 없어짐) → 주제·형식·제목 특징의
#            **성공 사례 몫(가중)** (성공 사례를 1개씩이 아니라 무게만큼 셈). 비교 집단 하루 조회수 가중은 시험해 보니 성공 영상이 원래 하루 조회수가 커서
#            어느 묶음이나 80~90% 로 비슷해 구별이 안 돼 쓰지 않음 (2026-10-28 미리 돌려 봄).
#          · 하루 조회수 = 받은 때 조회수 ÷ 받은 때까지 날수 (orr.views_per_day — 예전은 ÷ 오늘까지라 자료가 오래되면 낮게 셈).
#          · ② 하루 조회수 상위: [vpd_top] MAX_AGE_DAYS(>0)이면 그 날수 안 영상만 ('최근 트렌드' — 기간 없는 검색의 옛 영상이 섞이지 않게).
#          · ③ 조회수 상위 (1-4번, 새로): [views_top] TOP_PCT > 0 이면 검색(기간 있는 + 기간 없는 검색) 주제 관련 영상 안 조회수 상위 N%,
#            올린 날짜·구독자 상관없이, 채널당 2개 + 그 묶음 니즈. 기간 없는 검색 캐시(fallback_days 0)는 ③ 에만 (시장·② 에는 안 섞음).
# (v1.5.1 — 2026-10-22 — 8번·1-3-2 니즈 표에 '어느 갈래에도 안 듦' 줄 (사용자 지시 2026-10-21 "너 분석 영상들의 모든 댓글 유형 나눠서 통계내서
#          분석하고 있는가 맞아? 일부분 밖에 없는거 같은데" — 갈래 비율 합이 약 13% 뿐인데 나머지 87% 가 표에 안 보였음) + 모든 댓글에 유형 하나는
#          comment_types.md (tools/comment_types.py) 라는 안내. 갈래 규칙·숫자는 그대로
# (v1.5 — 2026-10-21 — 하루 조회수 상위 묶음 (사용자 지시 2026-10-21 "주제 탐색 시 구독자, 날짜 상관 없이 업로드 기간 대비 조회수가 높은 영상은
#          모두 분석 대상에 넣어" — 상위 10%·성공 사례와 따로 묶음으로 정함): analysis.md 1-3번 = 검색에서 찾은 주제 관련 영상 안 하루 조회수 상위
#          TOP_PCT%(analysis_rules.toml [vpd_top], 기본 10) 경계를 넘은 사례, 구독자·올린 날짜 상관없이, 채널당 2개 + 자료를 받지 않은 후보 +
#          그 묶음의 시청자 니즈. 0번 표 한 줄·한계 한 줄. 니즈 계산은 comment_needs() 로 떼어 냄 (성공 사례 규칙·숫자는 그대로 — 고치기 전과 결과 같음 확인))
# (v1.4.1 — 2026-10-15 — 켠 주제는 '지금 검색어'에 영어 검색어(keywords_foreign.txt)도 (사용자 지시: "주식은 영어 주식 검색어도 추가해")
# (v1.4 — 2026-10-15 — 외국 영상 켜고 끄기 (사용자 지시: "주식은 외국 영상도 다 분석할 건데 확인해봐 on/off 기능(default off) 있는지
#          확인하고 없으면 추가해"): 주제 설정 INCLUDE_FOREIGN (outlier_research v2.4 include_foreign — 기본 꺼짐)을 읽어 켜면 외국 영상을
#          성공 사례·비교 집단·같은 채널 비교에서 빼지 않음 (라이브는 그대로 뺌). 사례마다 foreign 표시 · 말 속도(한글 음절)는 한국어 영상만으로
#          셈 (외국 대본은 한글 0 음절이라 중앙값을 끌어내림) · 0번 표에 '외국 영상' 줄과 한계 글)
# (v1.3 — 2026-10-14 — PC 결과(v1.2, 같은 채널 기준선 155/162)를 점검해 고침 (사용자 지시 "지금 됐어? 확인해봐"):
#          ① 비교 집단에서 올린 지 7일 안 된 영상 뺌 ([compare] MIN_AGE_DAYS — 채널 평소 영상을 받은 뒤 700개 중 180개가 조회수가 덜 쌓인
#             새 영상이라 '성공 아님'으로 셈) · 한계 글에 비교 집단 구성(검색·채널 평소 영상 몇 개) 적음
#          ② '자료를 받지 않은 성공 후보'는 채널당 자리가 남은 것만 (375개 중 305개가 이미 성공 사례 2개인 채널의 영상 — 승인해도 성공 사례가 안 됨)
#          ③ 같은 채널 잘된/평소 영상 비교·짝에서 뺀 주제(부동산·코인)·외국 영상 뺌 (채널 중앙값에는 넣음)
#          ④ 빨리 크는 채널에 '기관·브랜드?' 표시 ([growth] BRAND_HINT — 운용사 ETF 채널 등) ⑤ 한계: 자동완성 말에 책·방송·사람 이름이 섞임
# (v1.2 — 2026-10-14 — 실제 결과(승인 280·성공 사례 165)를 다시 읽고 고침 (사용자 지시: "결과 올라갔는데 문제가 부분 수정하고
#          분석결과로 내가 말한 거 할수 있는지 판단해 개선 필요하면 더 개선하고"):
#          ① 형식(포맷) — 사연·드라마 / 오디오북·낭독(명언·인생조언) / 인터뷰·강연·대담 / 브이로그·직접 해본 이야기 / 정보·해설 (제목·채널 이름·
#             태그 낱말, analysis_rules.toml [format]): 성공 사례 표에 '형식' 칸, 2-2번 = 비교 집단 성공 비율·성공 사례 몫·시장 지수·같은 채널
#             잘된/평소 영상 몫. 대본이 없어도 '어떤 모양의 영상이 먹히나'를 가늠 (성공 사례에 사연 드라마·오디오북이 많았음)
#          ② '더 알고 싶은 것'을 요청(다뤄 주세요·알려 주세요·궁금해요 — 8-1, 다음 영상 주제 후보)과 물음표 질문(8-2)으로 나눔. 요청 낱말을 좁힘
#             ('만들어 주셔서 감사'·'참고해 주세요'는 요청 아님), '말이 되나요?'·'설마 …있을까요?' 같은 반문 뺌 (RHETORICAL)
#          ③ 도배·광고 댓글 뺌: 'NN세. 이름. 저는 …' 체험담 광고·리딩방·오픈채팅, 같은 글이 영상 3곳 이상 (SPAM_RX·SPAM_MIN_VIDEOS)
#          ④ 제목 불만 낱말 넓힘 ('제목이 너무 과장', '제목과 내용이 다르') · '틀린 게 하나도 없네요'(띄어 씀)도 칭찬
#          ⑤ 같은 채널 기준선: 업로드 목록의 영상 중 그 채널 영상만 셈 (캐시가 섞였을 때)
#          (규칙 파일 v1.2: 도박·스포츠·괴담을 뺀 주제로 — 스포츠토토·여자배구·괴담 영상이 성공 사례에 있었음))
# (v1.0 — 2026-10-14 — 신규: 성공 사례 분석 — AI 가 지시사항을 만들 재료 (사용자 지시: "성공 사례 영상의 정보와 시청자들의
#          니즈(댓글을 통해 영상의 좋은점, 뭐를 더 알고 싶은지, 영상의 아쉬운점이 뭔지 등)를 분석해서 어떤 주제, 어떤 제목, 어떤 썸네일,
#          내용을 어떻게 구성해야하는지 등 조회수가 높게 나오고 구독자가 많이 모일 수 있는 영상을 만드는 거야 … 분석결과를 ai가 보고
#          지시사항을 만들도록 할거고 … 올바른 분석 결과까지만 내도록 수정해").
#          2026-10-14 결과(승인 88개)가 틀어졌던 까닭을 막음: ① 한 채널(경제해적단 45/88)이 숫자를 덮음 → 성공 사례는 채널당 2개,
#          비교 집단은 채널당 최근 5개 ② 성공 기준(180일·구독자 5만 이하·×3·1만·4분)을 승인 영상 전부가 아니라 기준을 넘는 영상에만
#          ③ 광고 의심(좋아요·댓글 거의 없음)·뺀 주제(부동산·코인·땅 매물) 제외 ④ '성공 vs 나머지' 비교 (탐색한 영상 전부 — 할당량 0)
#          ⑤ 대본이 없는 사례는 구성·도입부 근거에서 빼고 표시 ⑥ 댓글은 좋은 점·더 알고 싶은 것·아쉬운 점·경험·구독 기대로 나눔
#          + (사용자 지시: "수요 대비 영상 공급이 별로 없는지도 파악해야해 이외에도 내가 말한 목표를 달성하기 위한 모든 분석 방법을 찾아서 반영해")
#          ⑦ 수요와 공급: 주제 묶음별 수요/공급 지수(최근 90일 하루 조회수 몫 ÷ 영상 수 몫), 검색어별(결과 수 = 공급 추정, 상위 영상 하루 조회수,
#             큰 채널 비율 = 진입 장벽, 작은 채널 성공), YouTube 자동완성(사람들이 찾는 말) 중 최근 영상이 적은 말(+ [공급 확인] 검색 결과),
#             시청자 질문이 많은 주제 ⑧ 구독자: 빨리 크는 작은 채널(개설 24개월 안 — 월 구독자 증가·업로드 빈도·주로 다룬 주제·대표 영상,
#             받을 때마다 남긴 구독자 기록으로 최근 증가) ⑨ 참여율(좋아요·댓글 ÷ 조회수) 성공 vs 나머지 ⑩ 도입부 유형(대본이 있는 사례)
# (v1.1 — 2026-10-14 — 올라간 결과(승인 280·성공 사례 165)를 점검해 고침 (사용자 지시: "결과 올라왔는데 문제가 부분 수정하고
#          분석결과로 내가 말한 거 할수 있는지 판단해 개선 필요하면 더 개선하고"):
#          ① 같은 채널 기준선 — 사례마다 '채널 평소 대비 ×' (그 채널 최근 롱폼 조회수 중앙값), 같은 채널 안 잘된 영상(×3) vs 평소 영상(×0.5~1.5)의
#             제목·주제·길이 차이, 사례와 같은 채널 평소 영상 짝(제목·썸네일) — 채널 크기·구독층 차이를 빼고 '무엇이 더 먹혔나'를 봄
#             (예전 비교 집단은 조회수 순 검색이라 67%가 성공 — 차이가 잘 안 보였음)
#          ② 댓글 갈래를 '영상'에 맞춤: 좋은 점(영상: 도움·설명·정리·공감) / 감사·응원(일반) / 더 알고 싶은 것(정보를 묻는 질문·요청만 —
#             '?' 나 분명한 요청이 있어야, '왜 …?' 반문 뺌) / 아쉬운 점(영상: 제목·광고·길이·정보 오류·목소리 — 영상을 가리키는 말이 있어야) /
#             반박·불만(의견 다름) / 정치·사회(영상과 무관 — 이 댓글은 영상 갈래에서 뺌) / 경험 / 구독 기대.
#             '틀린 게 하나도 없네요'는 칭찬, '후라이팬이나'의 '팬이'는 구독 기대 아님. 인용은 사례마다 2개까지 (한 영상이 덮지 않게)
#          ③ 자동완성 말: 대소문자·띄어쓰기 무시하고 제목과 맞춤 (예전: 'isa계좌'가 'ISA 계좌' 제목을 못 찾아 모두 0개), 채널 이름·실시간·전망·롤체
#             등 뺌 (analysis_rules.toml [demand] AC_EXCLUDE), 수요·공급 '시장'은 검색으로 찾은 영상만 (채널 업로드 목록은 뺌)
#          ④ 빨리 크는 채널: 구독자 20만 이하·제목에 주제 낱말이 든 영상 2개 이상 (연예인·아이돌·가족 사연 채널이 섞이던 것)
#          ⑤ 참여율은 조회수 1,000회당 (중앙값을 반올림해 댓글 비율이 0% 로 보이던 것) ⑥ 대본이 앞부분만(음성인식 1차)이면 표시
#          ⑦ 파일 나눔: analysis.md (요약 0~8번, ~100KB) + analysis_cases.md (9번 사례별) — 예전 한 파일 620KB 는 AI 가 다 읽기 어려움.
#             썸네일은 20개씩 여러 장 (analysis_thumbs_01.jpg …), 같은 채널 짝 장 (analysis_thumbs_pairs_01.jpg …)
r"""
사용법 (저장소 최상위 또는 PC 실행 폴더 — 주별 분석 tools/weekly_analysis.py 가 끝날 때 저절로 부름):
  python tools/success_analysis.py economic
입력 (할당량 0, 인터넷 안 씀):
  <주제>/result/outliers/  사례 폴더 W_<영상ID>(웹 화면 승인)·01_…(성공 사례 수집)·P01_…(조회수 상위) — metadata.json·description.txt·
                           transcript.json·comments.csv·thumbnail.jpg
  <주제>/result/outliers/.cache/  탐색·검색에서 본 영상 정보·채널 구독자 수 (PC 에만) → 비교 집단
  <주제>/analysis_rules.toml (성공 기준·비교·제외·수요·성장) · keywords.toml (관련어) · tag_rules.toml (TAG_THEMES = 주제 묶음)
  .cache/search_*.json (검색어별 결과·결과 수) · autocomplete.json (자동완성) · supply_*.json ([공급 확인]) · channels.json (개설일·구독자 기록)
출력 (<주제>/result/outliers/ — GitHub 에도 올라감):
  analysis.md          AI 가 읽을 분석 결과 (숫자·원문만 — 해석·규칙 없음)
  analysis.json        같은 내용 (기계용)
  compare.csv          비교 집단 영상 목록 (성공 여부·주제 묶음 — 숫자를 다시 셀 수 있게)
  analysis_thumbs.jpg  성공 사례 썸네일 한 장에 (번호 = 1번 표의 #) · analysis_thumbs_others.jpg (자료를 받았지만 성공 기준 밖)
로그: [STAGE] [시각] key=value (START·CASES·POOL·SUCCESS·COMPARE·COMMENTS·THUMBS·WRITE·DONE)
※ 연구·교육용 분석 도구. 투자 권유가 아니다.
"""
import argparse
import csv
import io
import json
import logging
import math
import re
import statistics
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import outlier_research as orr                                   # noqa: E402  관련어 판정·라이브/외국·챕터·말 속도 (표준 라이브러리만)
from outlier_stats import TITLE_FEATURES                          # noqa: E402  제목 특징 (예전 분석과 같은 규칙)
from weekly_analysis import _published, _write_atomic, clean_description   # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
VERSION = "v1.9.2"
LOG = logging.getLogger("success")
CASE_DIR_RX = re.compile(r"^(W_|P?\d\d_)")
NON_VIDEO_CACHE = ("search_", "supply_", "uploads_", "channels.json", "autocomplete.json")   # 영상 정보가 아닌 캐시 파일
DEFAULT_RULES = {
    "success": {"MAX_AGE_DAYS": 180, "MAX_SUBS": 50000, "MIN_RATIO": 3.0, "MIN_VIEWS": 10000, "MIN_MINUTES": 4.0, "CASES_PER_CHANNEL": 2,
                "MIN_AGE_DAYS": 0, "MIN_VPD_SUBS": 0, "WEIGHT": "", "VIEWS_TIERS": [], "EARLY_CONFIRM": False},    # v1.9.1 EARLY_CONFIRM (outlier_research v2.10) · v1.6: MIN_VPD_SUBS > 0 = 구독자당 하루 조회수 · WEIGHT "vpd" = 가중 성공 비율 · v1.6.1 VIEWS_TIERS
    "compare": {"MIN_AGE_DAYS": 7, "MAX_AGE_DAYS": 365, "MAX_SUBS": 50000, "MIN_MINUTES": 4.0, "PER_CHANNEL": 5, "MIN_GROUP": 15, "NOTABLE_DIFF": 0.10},
    "demand": {"RECENT_DAYS": 90, "AUTOCOMPLETE_TOP": 30, "GAP_VERIFY_N": 10,
               "AC_EXCLUDE": ["실시간", "라이브", "전망", "시황", "속보", "뉴스", "롤체", "자격증", "운용사", "주가"]},
    "growth": {"NEW_CHANNEL_MONTHS": 24, "MIN_SUBS": 1000, "MAX_SUBS": 200000, "MIN_TOPIC_VIDEOS": 2, "TOP": 25,
               "BRAND_HINT": ["ACE", "PLUS", "KODEX", "TIGER", "RISE", "SOL", "HANARO", "KIWOOM", "ARIRANG", "TIMEFOLIO",
                              "자산운용", "증권", "은행", "보험", "공식", "Official", "뉴스", "방송"]},
    "baseline": {"MIN_VIDEOS": 5, "MIN_AGE_DAYS": 7, "MAX_AGE_DAYS": 365, "HIT": 3.0, "NORMAL_LO": 0.5, "NORMAL_HI": 1.5,
                 "PER_CHANNEL": 5, "PAIRS": 20},
    "vpd_top": {"TOP_PCT": 10, "MIN_MINUTES": 4.0, "CASES_PER_CHANNEL": 2, "MIN_POOL": 30, "MAX_AGE_DAYS": 0},   # v1.5: 하루 조회수 상위 (1-3번) · v1.6 MAX_AGE_DAYS 0 = 날짜 상관없이
    "views_top": {"TOP_PCT": 0, "MIN_MINUTES": 4.0, "CASES_PER_CHANNEL": 2, "MIN_POOL": 30},    # v1.6: 조회수 상위 (1-4번 — 기간 상관없이, 0 = 끔)
    "exclude": {"OFF_TOPIC": [], "OFF_TOPIC_THEMES": [], "OFF_TOPIC_IDS": [], "ON_TOPIC_IDS": [], "AD_SUSPECT_MIN_VIEWS": 50000, "AD_SUSPECT_MAX_LIKE_RATE": 0.0025, "AD_SUSPECT_MAX_COMMENT_RATE": 0.00005},
}
# 형식(포맷) (v1.2) — 제목·채널 이름·태그(없으면 설명 앞부분)의 낱말로, 위에서부터 먼저 맞는 것 하나. analysis_rules.toml [format] 이 덮어씀.
# 원인이 아니라 '어떤 모양의 영상인가' 묶음 (대본이 없어도 내용 구성을 가늠하려고 — 2026-10-14 성공 사례에 사연 드라마·오디오북 낭독이 많았음)
DEFAULT_FORMATS = {
    "사연·드라마": r"사연|참교육|복수극|며느리|시어머니|시댁|재벌|실화|막장|독백|드라마",
    "오디오북·낭독 (명언·인생조언)": r"오디오북|명언|인생 ?조언|낭독|인생 ?수업|지혜|심리학|철학|라디오",
    "인터뷰·강연·대담": r"인터뷰|대담|특강|강연|강의|토론|전문가 ?초대|풀영상|통합본|\(\d부\)|ft\.|feat|"
                       r"(교수|박사|소장|단장|부사장|애널리스트|위원|머니트레이너)(님)?(\s|$|\)|\]|ㅣ|∣|\|)|\[[^\]]{1,12}(대표|이사|본부장|센터장)\]|[가-힣]{2,4} (대표|이사|본부장|센터장)(님)?\s*($|\)|ㅣ|∣|\|)",
    "브이로그·직접 해본 이야기": r"브이로그|vlog|직접 ?해(보|봤)|해봤|모아봤|후기|일상|가계부|살림|(월급|수익|계좌|포트폴리오|자산) ?공개",
}
FORMAT_OTHER = "정보·해설 (그 밖)"
# 제목 모양 (주제 낱말과 무관한 것 — 주제 낱말은 '제목 낱말' 표가 데이터로 셈)
TITLE_SHAPE = {
    "숫자가 들어감": lambda t: bool(re.search(r"\d", t)),
    "따옴표·괄호로 강조": lambda t: bool(re.search(r"['\"‘’“”「」『』\[\]【】《》]", t)),
    "구분 기호(ㅣ·｜·/)로 나눔": lambda t: bool(re.search(r"[|ㅣ｜/]", t)),
    "말줄임 …·...": lambda t: bool(re.search(r"…|\.\.\.", t)),
    "40자 이상": lambda t: len(t) >= 40,
    "25자 미만": lambda t: len(t) < 25,
}
# 시청자 니즈 (댓글 갈래 — 낱말 규칙이라 거칠다, 한 댓글이 여러 갈래에 들 수 있음). 채널 주인 댓글은 셈에서 뺌.
# v1.1: 사용자 목표("영상의 좋은점, 뭐를 더 알고 싶은지, 영상의 아쉬운점")에 맞춰 '영상'에 대한 말과 일반 감사·사회 불만을 나눔
CAT_GOOD = "좋은 점 — 영상 (도움·설명·정리·공감)"
CAT_THANKS = "감사·응원 (일반)"
CAT_ASK = "더 알고 싶은 것 (질문·요청)"
CAT_BAD = "아쉬운 점 — 영상 (제목·광고·길이·정보 오류·목소리)"
CAT_ARGUE = "반박·불만 — 의견 다름 (내용)"
CAT_POLITICS = "정치·사회 (영상과 무관한 의견)"
CAT_EXP = "경험 공유 (내 이야기)"
CAT_SUB = "구독·다음 기대"
_PLEASE = r" ?주(세요|셔요|시면|실 ?수|셨으면|시길|길)"          # v1.2: '…해 주셔서 감사'(이미 한 일)·'참고해 주세요'는 요청이 아님
EXPLICIT_ASK = (r"궁금(해요|합니다|하네요|한데|해서|하다)|알고 ?싶(어요|습니다|네요|은데)|"
                r"(알려|가르쳐|다뤄|올려|만들어|설명해|정리해|분석해|비교해|소개해|추천해|계산해|리뷰해)" + _PLEASE + "|"
                r"(관리|투자|편|버전|영상|내용|주제|이야기|얘기|강의|방송|후속|2탄|다음)(도|로|으로|을|를)? ?(좀 ?)?(해|다뤄|만들어|올려)" + _PLEASE + "|"
                r"부탁(드립|합니다|해요|드려)|추천 ?(좀|부탁)|다음 ?(영상|편)(에서|으로|에|도)? ?(다뤄|알려|설명|부탁|올려|만들)")
NEED_CATS = {
    CAT_GOOD: r"도움(이|되|돼|됐|많이)|유익|쉽게 ?(설명|이해|알려)|명쾌|이해(가 ?잘|가 ?쏙|하기 ?쉽|됐어|돼요|가 ?되네)|정리(가 ?잘|를 ?잘|해 ?주|된)|"
              r"설명(이 ?좋|을 ?잘|해 ?주셔|잘)|알려 ?주셔서|알려줘서|배웠|배우고 ?갑|배워 ?갑|와닿|공감(이 ?가|합니다|돼|되네|100)|"
              r"좋은 ?(영상|정보|내용|말씀|강의|설명|자료|이야기)|꿀팁|목소리(가 ?좋|가 ?편|좋)|귀에 ?(쏙|잘)|듣기 ?(좋|편)|최고의 ?(영상|강의|설명)|"
              r"레전드|명강의|눈이 ?번쩍|머리에 ?쏙|옳은 ?말씀|맞는 ?말씀|구구절절|여기가 ?제대로|이 ?채널(이|은) ?제대로",
    CAT_THANKS: r"감사|고맙|응원|화이팅|파이팅|힘내",
    CAT_ASK: EXPLICIT_ASK + r"|(어떻게|어디서|어디에|어느|뭐가|무엇을|무엇이|어떤|몇|얼마|언제)[^.!?\n]{0,40}(나요|까요|가요|인가요|건가요|을까요|는지요|죠|는지)\s*\?"
             r"|(되나요|맞나요|괜찮을까요|좋을까요|나을까요|가능한가요|하는 ?게 ?맞나요|어떤가요|있을까요)\s*\?",
    CAT_BAD: r"낚시|어그로|뻔한|너무 ?길|길어서|지루|기계음|[Aa][Ii] ?(목소리|음성|같|티|냐)|목소리가 ?(별로|좀|너무|어색)|광고(가|가 ?너무|많|티|충|좀 ?그만)|"
             r"(제목|썸네일)(이|과|이랑|만|은)? ?(너무 ?|좀 ?|완전 ?|많이 ?)?(다르|달라|낚|어그로|과장|자극)|(제목|썸네일)(과|이랑|하고) ?(내용|영상)(이|은)? ?(다르|달라|안 ?맞)|틀린 ?(정보|내용|설명|부분)|잘못 ?(설명|된 ?정보|알려)|정정|"
             r"핵심만|요약 ?좀|결론(만|부터|이 ?없)|반복(이|되|만|해서)|무한반복|짜깁기|짜집기|베꼈|출처(가|를|좀)|소리가 ?작|자막(이|좀)|화질|편집(이|좀)|"
             r"아쉬(워요|웠|운 ?점|움)|아쉽(네요|습니다)|실망(이|했|스럽)",
    CAT_ARGUE: r"아닌데|아니죠|아닙니다|글쎄|동의 ?(안|못)|헛소리|말도 ?안|선동|어이없|웃기는|틀렸",
    CAT_POLITICS: r"이재명|윤석열|문재인|박근혜|민주당|국힘|국민의힘|좌파|우파|빨갱|좌빨|대통령|정권|정부(가|는|에서)|나라가|국회|중국인|외국인|조선족|짱깨|선거|탄핵|지지율|"
                  r"공정한 ?사회",
    CAT_EXP: r"(?<![가-힣])(저도|제가|나도|내가|저희)|우리 ?(집|남편|아내|부모|엄마|아빠)|해봤|했었|겪었|겪고|경험(상|해|했|이 ?있)|년째|년 ?차",
    CAT_SUB: r"구독(했|하고|합니다|누르|눌렀|박|완료|갑니다|해요|할게|각|자 ?됐|하러)|알림 ?설정|(?<![가-힣])팬(이에요|입니다|이 ?됐|이 ?되)|"
             r"다음 ?(영상|편)(이|도|을|만)? ?(기대|기다)|기다려(요|집니다|져요|질게)|기대(됩니다|돼요|할게|합니다)|정주행|챙겨 ?(봐|볼)|매일 ?(봐|듣)",
}
PRAISE_NEG = r"틀린 ?(게|거|것|말|곳|데) ?(하나도 ?|1도 ?|하나 ?)?없|틀린 ?말 ?(이 ?)?없|잘못된 ?(게|거|것) ?(하나도 ?)?없|여기가 ?제대로|이 ?채널(이|은) ?제대로"   # '틀린 게 하나도 없네요' = 칭찬
# v1.2: 물음표 반문 ('말이 되나요?'·'설마…있을까요?') — 분명한 요청(EXPLICIT_ASK)이 없으면 '더 알고 싶은 것'에서 뺌
RHETORICAL = r"말이 ?(되|돼|됩)|설마|가만히|얼마나 ?(힘드|좋|슬프|대단|아프)|맞는지 ?\?|아닌가요 ?\?|않을까요 ?\?|없을까요 ?\?|ㅋㅋ|ㅎㅎ|ㅠㅠ|어이가"
# v1.2: 도배·광고 댓글 — 'NN세. 이름. 저는 …' 체험담 광고, 리딩방·오픈채팅 (+ 같은 글이 영상 3곳 이상에 = 도배, 분석 때 셈)
SPAM_RX = r"^\s*\d{2}\s*세\s*[.,·]\s*[가-힣]{2,4}\s*[.,·]|오픈 ?채팅|오픈 ?톡|리딩 ?방|수익 ?인증|카톡 ?(ID|아이디|문의)|텔레 ?@"
SPAM_MIN_VIDEOS = 3
QUOTES_PER_CASE = 2
PARTICLES = sorted("이 가 은 는 을 를 의 에 에서 으로 로 와 과 도 만 들 들이 들의 들은 들을 이다 입니다 하는 하기 한 할 된 되는".split(), key=len, reverse=True)
STOP = set("이 그 저 것 수 등 및 더 왜 다 또 안 못 잘 꼭 진짜 정말 지금 이제 그냥 바로 모든 모두 절대 무조건 반드시 영상 채널 구독 라이브 오늘 우리 "
           "있는 없는 하는 되는 하면 해서 합니다 입니다 the and for with".split())
# 도입부(대본 첫 20초의 첫 문장) 유형 — 낱말 규칙
HOOK_TYPES = {
    "질문으로 시작": r"\?|까요|나요|인가요|일까|ㄹ까",
    "숫자로 시작": r"\d",
    "내 이야기·사연": r"저는|제가|저희|어느 ?날|살 ?때|년 ?전",
    "경고·단정": r"절대|하지 ?마|반드시|무조건|후회|망하|위험",
    "시청자 부르기": r"여러분|당신|구독자",
}
LEN_BUCKETS = [(4, 8), (8, 15), (15, 25), (25, 40), (40, 10 ** 6)]
SUBS_BUCKETS = [(0, 1000), (1000, 5000), (5000, 20000), (20000, 50001)]


def log(stage, level=logging.INFO, **kv):
    LOG.log(level, "[%s] [%s] %s", stage, datetime.now().isoformat(timespec="seconds"),
            " ".join(f"{k}={json.dumps(v, ensure_ascii=False) if isinstance(v, str) and ' ' in v else v}" for k, v in kv.items()))


# ---------------------------------------------------------------- 규칙·설정
def _toml(p):
    try:
        return orr.tomllib.loads(Path(p).read_text("utf-8")) if Path(p).is_file() else {}
    except (OSError, ValueError) as e:
        log("START", logging.WARNING, file=str(p), note="설정 파일 읽기 실패 — 기본값", error=str(e)[:120])
        return {}


def load_rules(root, topic):
    d = _toml(root / topic / "analysis_rules.toml")
    rules = {k: dict(v) for k, v in DEFAULT_RULES.items()}
    for sec in rules:
        for k, v in (d.get(sec) or {}).items():
            if k in rules[sec]:
                rules[sec][k] = v
    try:
        m = re.search(r"VERSION:\s*(v[\d.]+)", (root / topic / "analysis_rules.toml").read_text("utf-8"))
    except OSError:
        m = None
    rules["version"] = m.group(1) if m else "-"
    rules["file"] = f"{topic}/analysis_rules.toml" if (root / topic / "analysis_rules.toml").is_file() else "(기본값)"
    rules["keywords"] = orr.read_keyword_list(root / topic / "keywords.txt") or []
    rules["include_foreign"] = orr.include_foreign(topic, root)        # v1.4: 주제 설정 INCLUDE_FOREIGN (기본 꺼짐)
    if rules["include_foreign"]:                                        # 켠 주제는 영어 검색어도 '지금 검색어'
        rules["keywords"] += orr.read_keyword_list(root / topic / orr.FOREIGN_KEYWORD_FILE) or []
    fm = {str(k): str(v) for k, v in (d.get("format") or {}).items() if isinstance(v, str)}
    rules["format"] = fm or dict(DEFAULT_FORMATS)
    for k, rx in list(rules["format"].items()):           # 깨진 정규식은 빼고 알림 (분석은 계속)
        try:
            re.compile(rx)
        except re.error as e:
            log("START", logging.WARNING, note=f"[format] '{k}' 정규식 오류 — 뺌", error=str(e)[:80])
            rules["format"].pop(k)
    return rules


def format_of(x, formats):
    """형식(포맷) 하나 (v1.2): 제목·채널 이름·태그 → 없으면 설명 앞 150자. 위에서부터 먼저 맞는 것."""
    head = " | ".join([str(x.get("title") or ""), str(x.get("channel") or ""), " ".join(map(str, x.get("tags") or []))])
    for text in (head, str(x.get("description") or x.get("desc") or "")[:150]):
        for name, rx in formats.items():
            if re.search(rx, text, re.I):
                return name
    return FORMAT_OTHER


def load_rel(root, topic):
    """관련어 (keywords.toml — 분석기·성공 사례 수집과 같은 파일)."""
    src = {}
    for sec_or_flat in (_toml(root / topic / "keywords.toml"),):
        for k, v in sec_or_flat.items():
            src.update(v if isinstance(v, dict) and k != "KEYWORD_GROUPS" else {k: v})
    return {"strong": [str(t) for t in src.get("RELEVANCE_TERMS") or [] if str(t).strip()],
            "weak": [str(t) for t in src.get("RELEVANCE_WEAK_TERMS") or [] if str(t).strip()],
            "exclude": [str(t) for t in src.get("RELEVANCE_EXCLUDE") or [] if str(t)]}


def load_themes(root, topic):
    d = _toml(root / topic / "tag_rules.toml")
    return {str(k): [str(x) for x in v] for k, v in (d.get("TAG_THEMES") or {}).items()}


def theme_of(title, tags, themes):
    """주제 묶음 하나: 제목에서 맞는 글자가 가장 긴 묶음 (같으면 위쪽) — 제목에 없으면 태그로, 그래도 없으면 '기타'."""
    for text in (str(title or ""), " ".join(map(str, tags or []))):
        low, best, best_len = text.lower(), None, 0
        for name, words in themes.items():
            n = max((len(w) for w in words if w.lower() in low), default=0)
            if n > best_len:
                best, best_len = name, n
        if best:
            return best
    return "기타"


# ---------------------------------------------------------------- 자료 읽기
def _num(x, default=0):
    try:
        return int(x)
    except (TypeError, ValueError):
        return default


def _age_days(published, now):
    return (now - published).total_seconds() / 86400 if published else None


def _base(info, subs, now):
    """영상 정보 → 공통 줄 (배수·나이·길이)."""
    pub = _published(info)
    views = _num(info.get("views", info.get("view_count")))
    age = _age_days(pub, now)
    minutes = info.get("minutes")
    if minutes is None and info.get("duration"):
        minutes = round(float(info["duration"]) / 60, 1)
    return {"id": info.get("id"), "title": str(info.get("title") or ""), "channel": str(info.get("channel") or ""),
            "channel_id": info.get("channel_id") or "", "subs": subs, "views": views,
            "likes": _num(info.get("likes", info.get("like_count"))), "comments_total": _num(info.get("comments_reported", info.get("comment_count"))),
            "published": pub, "age_days": round(age, 1) if age is not None else None, "minutes": float(minutes or 0),
            "ratio": round(views / max(subs, 100), 2) if subs is not None else None,
            "vpd": orr.views_per_day(views, pub, info.get("fetched"), now),    # v1.6: ÷ 받은 때까지 날수
            "tags": info.get("tags") or [], "live": info.get("live"), "was_live": info.get("was_live"),
            "audio_lang": info.get("audio_lang") or "", "lang": info.get("lang") or "",
            "foreign": orr.is_foreign({"title": info.get("title"), "audio_lang": info.get("audio_lang"), "lang": info.get("lang")})}   # v1.4


def load_cache(out):
    """탐색·검색에서 본 영상 정보(.cache/<영상ID>.json)와 채널 구독자 수(.cache/channels.json)."""
    cache = Path(out) / ".cache"
    infos, subs = {}, {}
    load_cache.channels = {}
    load_cache.out = Path(out)
    if cache.is_dir():
        for f in cache.glob("*.json"):
            if f.name.startswith(NON_VIDEO_CACHE):
                continue
            try:
                i = json.loads(f.read_text("utf-8"))
            except (OSError, ValueError):
                continue
            if isinstance(i, dict) and i.get("id") and "title" in i:
                infos[i["id"]] = i
        try:
            ch = {k: v for k, v in json.loads((cache / "channels.json").read_text("utf-8")).items() if isinstance(v, dict)}
        except (OSError, ValueError):
            ch = {}
        subs = {k: v.get("subs") for k, v in ch.items()}
        load_cache.channels = ch                 # 개설일·영상 수·구독자 기록 (outlier_research v2.1)
    return infos, subs


def is_alltime_search(d):
    """v1.6: 기간 없는 검색 캐시 (outlier_research v2.7 — fallback_days 0·since 없음)."""
    return d.get("fallback_days") in (0, "0") and not d.get("since")


def load_alltime_ids(cache_dir, dur=None):
    """v1.6: 기간 없는 검색 캐시의 영상 ID (③ 조회수 상위 묶음 모집단). dur 를 주면 그 길이 검색만 (쇼츠 = 'short')."""
    ids = set()
    for f in Path(cache_dir).glob("search_*.json") if Path(cache_dir).is_dir() else []:
        try:
            d = json.loads(f.read_text("utf-8"))
        except (OSError, ValueError):
            continue
        if d.get("q") and is_alltime_search(d) and (dur is None or d.get("dur") == dur):
            ids.update(d.get("ids") or [])
    return ids


def load_market_caches(out):
    """검색 캐시(검색어별 결과·결과 수) · 자동완성 · [공급 확인] 결과."""
    cache = Path(out) / ".cache"
    searches, supplies, ac = [], {}, {}
    if cache.is_dir():
        for f in cache.glob("search_*.json"):
            try:
                d = json.loads(f.read_text("utf-8"))
                if d.get("q") and not is_alltime_search(d):   # v1.6: 기간 없는 검색은 ③ 에만 (load_alltime_ids)
                    searches.append(d)
            except (OSError, ValueError):
                continue
        for f in cache.glob("supply_*.json"):
            try:
                d = json.loads(f.read_text("utf-8"))
                if d.get("phrase"):
                    supplies[d["phrase"]] = d
            except (OSError, ValueError):
                continue
        try:
            ac = {k: v.get("s") or [] for k, v in json.loads((cache / "autocomplete.json").read_text("utf-8")).items() if isinstance(v, dict)}
        except (OSError, ValueError):
            ac = {}
    return searches, supplies, ac


def load_cases(out, cache_infos, cache_subs, now):
    """사례 폴더 (W_·01_·P01_) → 사례 목록. 같은 영상이 여러 폴더에 있으면 대본이 있는 쪽, 그다음 W_."""
    out = Path(out)
    by_id = {}
    for d in sorted(out.iterdir()) if out.is_dir() else []:
        if not (d.is_dir() and CASE_DIR_RX.match(d.name) and (d / "metadata.json").is_file()):
            continue
        try:
            meta = json.loads((d / "metadata.json").read_text("utf-8"))
        except (OSError, ValueError):
            continue
        vid = meta.get("id")
        if not vid:
            continue
        info = dict(meta)
        ci = cache_infos.get(vid) or {}
        for k_meta, k_cache in (("views", "view_count"), ("likes", "like_count"), ("comments_reported", "comment_count")):
            info[k_meta] = max(_num(meta.get(k_meta)), _num(ci.get(k_cache)))           # 숫자는 늘기만 함 — 더 새 값
        for k in ("live", "was_live", "audio_lang", "lang", "description"):
            if k in ci and k not in info:
                info[k] = ci[k]
        info["fetched"] = orr.latest_fetch((_num(meta.get("views")), meta.get("collected")), (_num(ci.get("view_count")), ci.get("fetched")))   # v1.6
        subs = cache_subs.get(meta.get("channel_id")) if cache_subs.get(meta.get("channel_id")) is not None else meta.get("subs")
        c = _base(info, subs, now)
        snips, lang, partial_sec = [], "", 0
        if (d / "transcript.json").is_file():
            try:
                tj = json.loads((d / "transcript.json").read_text("utf-8"))
                snips, lang = tj.get("snippets") or [], str(tj.get("lang") or "")
                partial_sec = int(tj.get("partial_sec") or 0)        # v1.1: 음성인식 1차(앞부분만)
                snips = [{"text": str(x.get("text") or ""), "start": float(x.get("start") or 0), "duration": float(x.get("duration") or 0)}
                         for x in snips if isinstance(x, dict)]
            except (OSError, ValueError):
                snips = []
        try:
            desc = (d / "description.txt").read_text("utf-8") if (d / "description.txt").is_file() else str(ci.get("description") or "")
        except OSError:
            desc = ""
        cms = []
        if (d / "comments.csv").is_file():
            with open(d / "comments.csv", encoding="utf-8-sig", newline="") as f:
                for r in csv.DictReader(f):
                    cms.append({"text": str(r.get("text") or ""), "likes": _num(r.get("likes")),
                                "reply": str(r.get("is_reply")) in ("1", "True", "true"),
                                "creator": str(r.get("creator")) in ("1", "True", "true")})
        thumb = d / "thumbnail.jpg"
        c.update(folder=d.name, kind="웹 승인" if d.name.startswith("W_") else ("조회수 상위" if d.name.startswith("P") else "성공 사례 수집"),
                 desc=desc, desc_text=clean_description(desc), chapters=meta.get("chapters") or orr.chapters_from(desc),
                 snips=snips, partial_sec=partial_sec,
                 src=((f"음성인식(앞 {partial_sec // 60}분)" if partial_sec else "음성인식") if "음성인식" in lang else "자막") if snips
                 else ("설명" if clean_description(desc) else "없음"),
                 speech=orr.speech_stats(snips) if snips else {}, comments=cms,
                 comments_complete=bool(meta.get("comments_complete")), comments_fetched=len(cms),
                 thumb=(d.name + "/thumbnail.jpg") if thumb.is_file() and thumb.stat().st_size > 0 else None,
                 description=desc)
        old = by_id.get(vid)
        if old is None or (not old["snips"] and (c["snips"] or (c["folder"].startswith("W_") and not old["folder"].startswith("W_")))):
            by_id[vid] = c
    return list(by_id.values())




def channel_cap(R):
    """v1.9.0 채널당 사례 한도 — 0·없음 = 제한 없음 (사용자 지시 2026-11-29 "다 넣어야지 왜 제한 두는 거야 제한 두지마")."""
    try:
        v = int((R or {}).get("CASES_PER_CHANNEL") or 0)
    except (TypeError, ValueError):
        v = 0
    return max(v, 0)


def cap_full(n, R):
    """그 채널이 한도를 다 채웠나 (한도 없음이면 늘 False)."""
    c = channel_cap(R)
    return bool(c) and n >= c


def cap_text(R, short=False):
    c = channel_cap(R)
    return (f"채널당{c}" if short else f"채널당 {c}개") if c else "채널 제한 없음"


# ---------------------------------------------------------------- 판정
def flags(x, rules, rel):
    """뺄 까닭 → '' 이면 쓸 수 있음: 라이브·외국 / 주제 밖(관련어 없음) / 뺀 주제(부동산·코인 …) / 광고 의심."""
    ex = rules["exclude"]
    why = orr.exclusion_reason({"title": x["title"], "live": x.get("live"), "was_live": x.get("was_live"),
                                "audio_lang": x.get("audio_lang"), "lang": x.get("lang")}, rules.get("include_foreign", False))
    if why:
        return why
    if x.get("id") in set(ex.get("OFF_TOPIC_IDS") or []):           # v1.7 사용자가 고른 주제 밖 영상
        return "뺀 영상(사용자 — 주제 밖)"
    hit = next((w for w in ex["OFF_TOPIC"] if w and w in x["title"]), None)
    if hit:
        return f"뺀 주제({hit})"
    if x.get("theme") in ex["OFF_TOPIC_THEMES"]:
        return f"뺀 주제({x['theme']})"
    on_topic = x.get("id") in set(ex.get("ON_TOPIC_IDS") or [])     # v1.8 사용자가 주식 관련이라고 정한 영상 — 관련어 판정만 건너뜀
    if not on_topic and not orr.relevant({"title": x["title"], "tags": x.get("tags"), "description": x.get("description") or x.get("desc") or ""}, rel):
        return "주제 밖(관련어 없음)"
    v = x["views"]
    if v >= ex["AD_SUSPECT_MIN_VIEWS"] and x["likes"] / max(v, 1) < ex["AD_SUSPECT_MAX_LIKE_RATE"] \
            and x["comments_total"] / max(v, 1) < ex["AD_SUSPECT_MAX_COMMENT_RATE"]:
        return "광고 의심(좋아요·댓글 거의 없음)"
    return ""


def is_success(x, S, with_age=True):
    """v1.6: orr.success_core (구독자당 하루 조회수 또는 배수 · 작은 채널 · 조회수 · 나이) + 롱폼 길이."""
    return x["minutes"] >= S["MIN_MINUTES"] and orr.success_core(x, S, with_age)


def stem(w):
    for p in PARTICLES:
        if w.endswith(p) and len(w) - len(p) >= 2:
            return w[: -len(p)]
    return w


def title_words(title):
    ws = re.findall(r"[가-힣A-Za-z0-9&]{2,}", str(title or ""))
    return {s for s in (stem(w) for w in ws) if s.lower() not in STOP and not s.isdigit() and len(s) >= 2}


W_CAP = 10.0              # v1.6: 성공 사례 무게 상한 (1 + log2 라 점수가 기준의 512배일 때 — 거의 닿지 않음, 한 영상이 몫을 덮지 않게)


def _rate(rows):
    n, s = len(rows), sum(1 for r in rows if r["success"])
    return {"n": n, "success": s, "rate": round(s / n, 3) if n else None}


def case_weight(c, S):
    """v1.6: 성공 사례 무게 ('최근에 조회수가 높을수록 더 많이 반영' — 사용자 지시 2026-10-28) = 1 + log2(점수 ÷ 기준) — 점수 = 구독자당 하루
    조회수(또는 배수), 기준 = MIN_VPD_SUBS(또는 MIN_RATIO). 점수가 기준의 2배면 2, 4배면 3, 8배면 4 · 1 ~ W_CAP.
    [success] WEIGHT 가 "score" 가 아니면 1 (예전처럼 1개씩)."""
    if str(S.get("WEIGHT") or "") != "score":
        return 1.0
    thr = float(S["MIN_VPD_SUBS"]) if float(S.get("MIN_VPD_SUBS") or 0) > 0 else float(S["MIN_RATIO"])
    m = orr.success_metric(c, S)
    return round(min(1.0 + math.log2(max((m or thr) / thr, 1.0)), W_CAP), 3)


def wshare(success, pred):
    """v1.6: 성공 사례 중 pred 를 만족하는 몫 — 무게(c['weight'], 없으면 1)로. 성공 사례가 없으면 None."""
    tot = sum(c.get("weight", 1.0) for c in success)
    return round(sum(c.get("weight", 1.0) for c in success if pred(c)) / tot, 3) if tot else None


def _median(xs):
    xs = [x for x in xs if isinstance(x, (int, float)) and not (isinstance(x, float) and math.isnan(x))]
    return round(statistics.median(xs), 2) if xs else None


def compare_by(rows, pred, C):
    yes = [r for r in rows if pred(r)]
    no = [r for r in rows if not pred(r)]
    a, b = _rate(yes), _rate(no)
    diff = round(a["rate"] - b["rate"], 3) if a["rate"] is not None and b["rate"] is not None else None
    small = a["n"] < C["MIN_GROUP"] or b["n"] < C["MIN_GROUP"]
    return {"with": a, "without": b, "diff": diff, "small_sample": small,
            "notable": bool(diff is not None and not small and abs(diff) >= C["NOTABLE_DIFF"])}


def classify_comment(text):
    """댓글 → 갈래 목록. 정치·사회 댓글은 '영상' 갈래(좋은 점·질문·아쉬운 점·반박)에서 뺌 (v1.1 — 그런 댓글이 위를 덮었음).
    '왜 …?'·'말이 되나요?' 같은 반문은 분명한 요청이 없으면 질문이 아님 (v1.2 RHETORICAL). '틀린 게 하나도 없네요'는 칭찬."""
    if re.search(NEED_CATS[CAT_POLITICS], text):
        return [CAT_POLITICS] + [c for c in (CAT_EXP, CAT_THANKS) if re.search(NEED_CATS[c], text)]
    cats = [name for name, rx in NEED_CATS.items() if name != CAT_POLITICS and re.search(rx, text)]
    if CAT_ASK in cats and not re.search(EXPLICIT_ASK, text) and (re.search(r"(?<![가-힣])왜", text) or re.search(RHETORICAL, text)):
        cats.remove(CAT_ASK)
    if re.search(PRAISE_NEG, text):
        cats = [c for c in cats if c not in (CAT_BAD, CAT_ARGUE)] + ([CAT_GOOD] if CAT_GOOD not in cats else [])
    return cats


def top_quotes(qs, n, per_case=QUOTES_PER_CASE, replies=False):
    """좋아요 순 인용 — 한 영상이 덮지 않게 사례마다 per_case 개까지."""
    out, per = [], Counter()
    for q in sorted(qs, key=lambda q: -q["likes"]):
        if (q["reply"] and not replies) or per[q.get("no") or q.get("video")] >= per_case:
            continue
        per[q.get("no") or q.get("video")] += 1
        out.append(q)
        if len(out) >= n:
            break
    return out


# ---------------------------------------------------------------- 분석
def comment_needs(cs, no_of, store=False):
    """시청자 니즈 (v1.5 — analyze 안에 있던 계산을 떼어 냄, 규칙 그대로): 사례 cs 의 댓글 → 갈래별 수·좋아요·인용. 채널 주인 댓글·빈 댓글 뺌,
    도배(SPAM_RX · 같은 글이 영상 SPAM_MIN_VIDEOS 곳 이상) 뺌. no_of(c) = 인용에 붙일 사례 번호. store=True 면 사례마다 c['needs']·c['need_quotes'] 도
    (성공 사례 — 사례별 쪽에 씀). → (needs, {viewer, spam, requests, cats})"""
    def spam_key(t):
        k = re.sub(r"[^가-힣A-Za-z]", "", t)
        return k[-50:] if len(k) >= 30 else None
    seen = defaultdict(set)
    for c in cs:
        for m in c["comments"]:
            k = None if m["creator"] else spam_key(m["text"])
            if k:
                seen[k].add(c["id"])
    spam_keys = {k for k, v in seen.items() if len(v) >= SPAM_MIN_VIDEOS}
    cat_count, cat_likes, quotes = Counter(), Counter(), defaultdict(list)
    requests_q, n_viewer, n_spam, n_none, likes_none = [], 0, 0, 0, 0
    for c in cs:
        c_needs, c_quotes = Counter(), defaultdict(list)
        if store:
            c["needs"], c["need_quotes"] = c_needs, c_quotes
        for m in c["comments"]:
            if m["creator"] or not m["text"].strip():
                continue
            if re.search(SPAM_RX, m["text"]) or spam_key(m["text"]) in spam_keys:
                n_spam += 1
                continue
            n_viewer += 1
            cats = classify_comment(m["text"])
            if not cats:                                     # v1.5.1: 어느 갈래에도 안 듦 — 표에 드러냄
                n_none += 1
                likes_none += m["likes"]
            for cat in cats:
                cat_count[cat] += 1
                cat_likes[cat] += m["likes"]
                c_needs[cat] += 1
                q = {"no": no_of(c), "likes": m["likes"], "reply": m["reply"], "text": re.sub(r"\s+", " ", m["text"]).strip()[:200]}
                quotes[cat].append(q)
                c_quotes[cat].append(q)
                if cat == CAT_ASK and re.search(EXPLICIT_ASK, m["text"]):
                    requests_q.append(q)
    req_ids = {id(q) for q in requests_q}
    needs = {"viewer_comments": n_viewer, "spam_excluded": n_spam, "requests_total": len(requests_q),
             "uncategorized": {"count": n_none, "share": round(n_none / n_viewer, 3) if n_viewer else None, "likes": likes_none},
             "requests": top_quotes(requests_q, 40),
             "categories": [{"name": k, "count": cat_count[k], "share": round(cat_count[k] / n_viewer, 3) if n_viewer else None,
                             "likes": cat_likes[k]} for k in NEED_CATS],
             "top": {k: top_quotes(quotes.get(k, []), 8) for k in NEED_CATS},
             "questions": top_quotes([q for q in quotes.get(CAT_ASK, []) if id(q) not in req_ids], 20),
             "complaints": top_quotes(quotes.get(CAT_BAD, []), 20, replies=True)}
    return needs, {"viewer": n_viewer, "spam": n_spam, "requests": len(requests_q), "cats": cat_count}


def vpd_top_group(cases, rows_all, searched_ids, success, rules):
    """하루 조회수 상위 묶음 (v1.5 — 사용자 지시 2026-10-21 "주제 탐색 시 구독자, 날짜 상관 없이 업로드 기간 대비 조회수가 높은 영상은 모두 분석
    대상에 넣어" — 상위 10%·따로 묶음): 검색에서 찾은 주제 관련 MIN_MINUTES 분 이상 영상(뺄 까닭 없는 것) 안에서 하루 조회수 상위 TOP_PCT% 경계
    (orr.top_pct_threshold — 웹 화면 추천과 같은 규칙) → 자료를 받은 사례 중 그 경계를 넘는 것, 구독자·올린 날짜 상관없이, 채널당 CASES_PER_CHANNEL 개
    (하루 조회수 큰 순). 성공 사례(1번)와 따로 — 성공 사례 기준·숫자는 그대로. → (요약 dict, 묶음 사례 목록)"""
    V = rules["vpd_top"]
    max_age = float(V.get("MAX_AGE_DAYS") or 0)                 # v1.6: 0 = 날짜 상관없이 (예전) · > 0 = 최근 그 날수 안 ('최근 트렌드')
    recent = (lambda x: x.get("age_days") is not None and x["age_days"] <= max_age) if max_age > 0 else (lambda x: True)
    vpool = [x for x in rows_all if x["id"] in searched_ids and not x["exclude"] and x["minutes"] >= V["MIN_MINUTES"] and x.get("vpd") is not None
             and recent(x)]
    thr = orr.top_pct_threshold([x["vpd"] for x in vpool], V["TOP_PCT"]) if len(vpool) >= V["MIN_POOL"] else None
    res = {"pct": V["TOP_PCT"], "threshold": thr, "pool": len(vpool), "min_pool": V["MIN_POOL"], "per_channel": V["CASES_PER_CHANNEL"],
           "min_minutes": V["MIN_MINUTES"], "max_age_days": max_age, "cases": [], "passed": 0, "excluded": [], "channel_cut": 0, "missing_total": 0, "missing": []}
    if thr is None:
        log("VPD_TOP", logging.WARNING, pool=len(vpool), min_pool=V["MIN_POOL"], pct=V["TOP_PCT"],
            note="하루 조회수 상위 묶음 없음 — 검색 영상이 적거나 TOP_PCT 가 0 (끔)")
        return res, []
    passed = [c for c in cases if c["minutes"] >= V["MIN_MINUTES"] and (c["vpd"] or 0) >= thr and recent(c)]
    per_ch, group, cut = Counter(), [], 0
    for c in sorted((c for c in passed if not c["exclude"]), key=lambda c: -(c["vpd"] or 0)):
        key = c["channel_id"] or c["channel"]
        if cap_full(per_ch[key], V):
            cut += 1
            continue
        per_ch[key] += 1
        group.append(c)
    for i, c in enumerate(group, 1):
        c["vno"] = i
    success_no = {c["id"]: c["no"] for c in success}
    case_ids = {c["id"] for c in cases}
    miss = sorted((x for x in vpool if x["vpd"] >= thr and x["id"] not in case_ids), key=lambda x: -x["vpd"])   # vpool 은 이미 최근 안
    res.update(passed=len(passed), channel_cut=cut, missing_total=len(miss),
               excluded=[{"id": c["id"], "title": c["title"], "why": c["exclude"]} for c in passed if c["exclude"]],
               big_channels=sum(1 for c in group if c["subs"] is None or c["subs"] > rules["success"]["MAX_SUBS"]),
               older_than_success=sum(1 for c in group if c["age_days"] is not None and c["age_days"] > rules["success"]["MAX_AGE_DAYS"]),
               in_success=sum(1 for c in group if c["id"] in success_no), text_sources=dict(Counter(c["src"] for c in group)),
               comments_fetched=sum(c["comments_fetched"] for c in group), comments_total=sum(c["comments_total"] for c in group),
               cases=[{"vno": c["vno"], "id": c["id"], "title": c["title"], "channel": c["channel"], "subs": c["subs"], "views": c["views"],
                       "views_per_day": c["vpd"], "ratio": c["ratio"], "age_days": c["age_days"],
                       "published": c["published"].date().isoformat() if c["published"] else "", "minutes": c["minutes"], "theme": c["theme"],
                       "format": c.get("format") or FORMAT_OTHER, "text_source": c["src"], "comments_fetched": c["comments_fetched"],
                       "comments_total": c["comments_total"], "success_no": success_no.get(c["id"]), "foreign": bool(c.get("foreign")),
                       "url": f"https://www.youtube.com/watch?v={c['id']}"} for c in group],
               missing=[{"id": x["id"], "title": x["title"], "channel": x["channel"], "subs": x["subs"], "views": x["views"], "views_per_day": x["vpd"],
                         "minutes": x["minutes"], "published": x["published"].date().isoformat() if x["published"] else "", "theme": x["theme"]}
                        for x in miss[:30]])
    log("VPD_TOP", pool=len(vpool), pct=V["TOP_PCT"], threshold=round(thr, 1), passed=len(passed), excluded=len(res["excluded"]),
        channel_cut=cut, group=len(group), big_channels=res["big_channels"], in_success=res["in_success"], missing=len(miss))
    return res, group


def views_top_group(cases, rows_all, pool_ids, success, vgroup, rules):
    """조회수 상위 묶음 (v1.6 — ③ '최근 트렌드에 비슷한 과거 사례', 사용자 지시 2026-10-28): 검색(기간 있는 검색 + 할당량이 남을 때 하는 기간 없는
    검색)에서 찾은 주제 관련 MIN_MINUTES 분 이상 영상(뺄 까닭 없는 것) 안에서 조회수 상위 TOP_PCT% 경계 → 자료를 받은 사례 중 넘는 것,
    올린 날짜·구독자 상관없이, 채널당 CASES_PER_CHANNEL 개 (조회수 큰 순, T# 번호). TOP_PCT 0 = 끔. → (요약 dict, 묶음 사례 목록)"""
    T = rules.get("views_top") or {}
    pct = float(T.get("TOP_PCT") or 0)
    res = {"pct": pct, "threshold": None, "pool": 0, "min_pool": T.get("MIN_POOL", 30), "per_channel": T.get("CASES_PER_CHANNEL", 2),
           "min_minutes": T.get("MIN_MINUTES", 4.0), "cases": [], "passed": 0, "excluded": [], "channel_cut": 0, "missing_total": 0, "missing": [],
           "pool_alltime_only": 0, "oldest_days": None}
    if pct <= 0:
        return res, []
    pool = [x for x in rows_all if x["id"] in pool_ids and not x["exclude"] and x["minutes"] >= T["MIN_MINUTES"]]
    ages = [x["age_days"] for x in pool if x.get("age_days") is not None]
    res.update(pool=len(pool), oldest_days=round(max(ages)) if ages else None, older_than_year=sum(1 for a in ages if a > 365))
    thr = orr.top_pct_threshold([x["views"] for x in pool], pct) if len(pool) >= T["MIN_POOL"] else None
    res["threshold"] = thr
    if thr is None:
        log("VIEWS_TOP", logging.WARNING, pool=len(pool), min_pool=T["MIN_POOL"], note="조회수 상위 묶음 없음 — 검색 영상이 적음")
        return res, []
    passed = [c for c in cases if c["minutes"] >= T["MIN_MINUTES"] and (c["views"] or 0) >= thr]
    per_ch, group, cut = Counter(), [], 0
    for c in sorted((c for c in passed if not c["exclude"]), key=lambda c: -(c["views"] or 0)):
        key = c["channel_id"] or c["channel"]
        if cap_full(per_ch[key], T):
            cut += 1
            continue
        per_ch[key] += 1
        group.append(c)
    for i, c in enumerate(group, 1):
        c["tno"] = i
    success_no = {c["id"]: c["no"] for c in success}
    vno = {c["id"]: c["vno"] for c in vgroup}
    case_ids = {c["id"] for c in cases}
    miss = sorted((x for x in pool if x["views"] >= thr and x["id"] not in case_ids), key=lambda x: -x["views"])
    res.update(passed=len(passed), channel_cut=cut, missing_total=len(miss),
               excluded=[{"id": c["id"], "title": c["title"], "why": c["exclude"]} for c in passed if c["exclude"]],
               older_than_success=sum(1 for c in group if c["age_days"] is not None and c["age_days"] > rules["success"]["MAX_AGE_DAYS"]),
               older_than_year_cases=sum(1 for c in group if c["age_days"] is not None and c["age_days"] > 365),
               big_channels=sum(1 for c in group if c["subs"] is None or c["subs"] > rules["success"]["MAX_SUBS"]),
               in_success=sum(1 for c in group if c["id"] in success_no), in_vpd_top=sum(1 for c in group if c["id"] in vno),
               text_sources=dict(Counter(c["src"] for c in group)),
               comments_fetched=sum(c["comments_fetched"] for c in group), comments_total=sum(c["comments_total"] for c in group),
               cases=[{"tno": c["tno"], "id": c["id"], "title": c["title"], "channel": c["channel"], "subs": c["subs"], "views": c["views"],
                       "views_per_day": c["vpd"], "ratio": c["ratio"], "age_days": c["age_days"],
                       "published": c["published"].date().isoformat() if c["published"] else "", "minutes": c["minutes"], "theme": c["theme"],
                       "format": c.get("format") or FORMAT_OTHER, "text_source": c["src"], "comments_fetched": c["comments_fetched"],
                       "comments_total": c["comments_total"], "success_no": success_no.get(c["id"]), "vno": vno.get(c["id"]),
                       "foreign": bool(c.get("foreign")), "url": f"https://www.youtube.com/watch?v={c['id']}"} for c in group],
               missing=[{"id": x["id"], "title": x["title"], "channel": x["channel"], "subs": x["subs"], "views": x["views"], "views_per_day": x["vpd"],
                         "minutes": x["minutes"], "published": x["published"].date().isoformat() if x["published"] else "", "theme": x["theme"]}
                        for x in miss[:30]])
    log("VIEWS_TOP", pool=len(pool), pct=pct, threshold=round(thr), oldest_days=res["oldest_days"], older_than_year=res["older_than_year"],
        passed=len(passed), channel_cut=cut, group=len(group), in_success=res["in_success"], in_vpd_top=res["in_vpd_top"], missing=len(miss))
    return res, group


def analyze(topic, name, cases, cache_infos, cache_subs, rules, rel, themes, now, market_caches=((), {}, {}), uploads=None, alltime_ids=()):
    S, C = rules["success"], rules["compare"]
    weighted = str(S.get("WEIGHT") or "") == "score"
    formats = rules.get("format") or DEFAULT_FORMATS
    for c in cases:
        c["theme"] = theme_of(c["title"], c["tags"], themes)
        c["format"] = format_of(c, formats)
        c["exclude"] = flags(c, rules, rel)
    # 1) 성공 사례 — 자료를 받은 영상 중 기준을 넘고 뺄 까닭이 없는 것, 채널당 CASES_PER_CHANNEL 개 (배수 큰 순)
    passed = [c for c in cases if is_success(c, S)]
    excluded = [c for c in passed if c["exclude"]]
    eligible = sorted((c for c in passed if not c["exclude"]), key=lambda c: -(orr.success_metric(c, S) or 0))   # v1.6: 점수 큰 순
    per_ch, success, cut = Counter(), [], []
    for c in eligible:
        key = c["channel_id"] or c["channel"]
        if cap_full(per_ch[key], S):
            cut.append(c)
            continue
        per_ch[key] += 1
        success.append(c)
    for i, c in enumerate(success, 1):
        c["no"] = i
        c["weight"] = case_weight(c, S)                           # v1.6: 성공 사례 몫(가중)에 씀
    log("SUCCESS", cases=len(cases), passed=len(passed), excluded=len(excluded), channel_cut=len(cut), success=len(success),
        rule=success_rule_text(S).replace("**", "") + f"·{S['MIN_MINUTES']:g}분·{cap_text(S, True)}", weight="score" if weighted else "-",
        weight_median=sorted(c["weight"] for c in success)[len(success) // 2] if success else "-", weight_capped=sum(1 for c in success if c["weight"] >= W_CAP))
    # 2) 비교 집단 — 탐색에서 본 영상 전부(.cache) + 사례, 같은 조건, 채널당 최근 PER_CHANNEL 개
    pool = {}
    for vid, i in cache_infos.items():
        x = _base({**i, "views": i.get("view_count"), "likes": i.get("like_count"), "comments_reported": i.get("comment_count")},
                  cache_subs.get(i.get("channel_id")), now)
        x["description"] = i.get("description") or ""
        pool[vid] = x
    case_ids = {c["id"] for c in cases}
    for c in cases:
        pool[c["id"]] = {**pool.get(c["id"], {}), **{k: c[k] for k in ("id", "title", "channel", "channel_id", "subs", "views", "likes",
                         "comments_total", "published", "age_days", "minutes", "ratio", "vpd", "tags", "live", "was_live",
                         "audio_lang", "lang")}, "description": c["desc"]}
    rows_all = list(pool.values())
    searched_ids = {i for d in (market_caches[0] if market_caches else ()) for i in (d.get("ids") or [])}
    uploads_only = {i for ids in (uploads or {}).values() for i in ids} - searched_ids - case_ids     # v1.3: 채널 평소 영상으로만 본 것
    for x in rows_all:
        x["theme"] = theme_of(x["title"], x["tags"], themes)
        x["format"] = format_of(x, formats)
        x["exclude"] = flags(x, rules, rel)
        x["success"] = is_success(x, S, with_age=False)
        x["has_case"] = x["id"] in case_ids
        x["in_scope"] = (not x["exclude"] and x["subs"] is not None and x["subs"] <= C["MAX_SUBS"] and x["minutes"] >= C["MIN_MINUTES"]
                         and x["age_days"] is not None and C["MIN_AGE_DAYS"] <= x["age_days"] <= C["MAX_AGE_DAYS"])
    by_ch = defaultdict(list)
    for x in rows_all:
        if x["in_scope"]:
            by_ch[x["channel_id"] or x["channel"]].append(x)
    group, ch_cut = [], 0
    for lst in by_ch.values():
        lst.sort(key=lambda x: x["published"] or datetime.min.replace(tzinfo=timezone.utc), reverse=True)
        group += lst[:C["PER_CHANNEL"]]
        ch_cut += max(0, len(lst) - C["PER_CHANNEL"])
    for x in rows_all:
        x["in_compare"] = False
    for x in group:
        x["in_compare"] = True
    base = _rate(group)
    n_uploads_only = sum(1 for x in group if x["id"] in uploads_only)
    log("COMPARE", pool=len(rows_all), in_scope=sum(1 for x in rows_all if x["in_scope"]), group=len(group), channel_cut=ch_cut,
        success=base["success"], rate=base["rate"], from_channel_uploads=n_uploads_only, min_age=C["MIN_AGE_DAYS"])
    # 자료를 받지 않은 성공 후보 (승인하면 분석에 들어감)
    # v1.3: 성공 사례가 이미 채널당 한도(CASES_PER_CHANNEL)만큼 있는 채널의 영상은 승인해도 성공 사례가 되지 않으니 뺌, 채널마다 남은 자리만큼
    cap = channel_cap(S)                                       # v1.9 0 = 제한 없음 → 자리도 늘 남음
    slots = Counter({k: cap - v for k, v in per_ch.items()})
    missing, miss_ch, missing_full = [], Counter(), 0
    for x in sorted((x for x in rows_all if not x["has_case"] and not x["exclude"] and is_success(x, S)), key=lambda x: -(orr.success_metric(x, S) or 0)):
        key = x["channel_id"] or x["channel"]
        room = (slots[key] if key in per_ch else cap) if cap else 10 ** 9
        if miss_ch[key] >= room:
            missing_full += 1
            continue
        miss_ch[key] += 1
        missing.append(x)
    # 1-3) 하루 조회수 상위 (v1.5 — 구독자·날짜 상관없이, 성공 사례와 따로)
    vtop, vgroup = vpd_top_group(cases, rows_all, searched_ids, success, rules)
    if vgroup:
        vtop["needs"], vst = comment_needs(vgroup, lambda c: f"V{c['vno']}")
        log("COMMENTS", vpd_top_cases=len(vgroup), viewer_comments=vst["viewer"], spam_excluded=vst["spam"], requests=vst["requests"])
    # 1-4) 조회수 상위 (v1.6 — 기간 상관없이: 기간 있는 검색 + 기간 없는 검색)
    ttop, tgroup = views_top_group(cases, rows_all, set(searched_ids) | set(alltime_ids), success, vgroup, rules)
    if tgroup:
        ttop["needs"], tst = comment_needs(tgroup, lambda c: f"T{c['tno']}")
        log("COMMENTS", views_top_cases=len(tgroup), viewer_comments=tst["viewer"], spam_excluded=tst["spam"], requests=tst["requests"])
    # 3) 주제 묶음
    theme_rows = []
    for th in list(themes) + ["기타"]:
        g = [x for x in group if x["theme"] == th]
        if not g:
            continue
        r = _rate(g)
        theme_rows.append({"theme": th, **r, "ratio_median": _median([x["ratio"] for x in g if x["ratio"] is not None]),
                           "views_median": _median([x["views"] for x in g]), "small_sample": r["n"] < C["MIN_GROUP"],
                           "success_cases": [c["no"] for c in success if c["theme"] == th],
                           "success_share": round(sum(1 for c in success if c["theme"] == th) / len(success), 3) if success else None,
                           "w_success_share": wshare(success, lambda c, th=th: c["theme"] == th) if weighted else None})       # v1.6
    theme_rows.sort(key=lambda r: (r["small_sample"], -(r["rate"] or 0)))
    # 4) 제목
    feats = {**{k: (lambda rx: (lambda t: bool(re.search(rx, t))))(rx) for k, rx in TITLE_FEATURES.items()}, **TITLE_SHAPE}
    title_rows = []
    for k, fn in feats.items():
        cmp_ = compare_by(group, lambda x, fn=fn: fn(x["title"]), C)
        share = round(sum(1 for c in success if fn(c["title"])) / len(success), 3) if success else None
        if cmp_["with"]["n"] or share:
            title_rows.append({"feature": k, **cmp_, "success_case_share": share,
                               "w_success_case_share": wshare(success, lambda c, fn=fn: fn(c["title"])) if weighted else None})   # v1.6
    title_rows.sort(key=lambda r: (not r["notable"], -(abs(r["diff"]) if r["diff"] is not None else 0)))
    df = Counter()
    for x in group:
        x["_words"] = title_words(x["title"])
        df.update(x["_words"])
    min_df = max(8, math.ceil(len(group) * 0.03))
    word_rows = []
    for w, n in df.items():
        if n < min_df:
            continue
        cmp_ = compare_by(group, lambda x, w=w: w in x["_words"], C)
        word_rows.append({"word": w, **cmp_})
    word_rows.sort(key=lambda r: -(r["diff"] or 0))
    len_rows = []
    for lo, hi in ((0, 25), (25, 35), (35, 45), (45, 10 ** 6)):
        g = [x for x in group if lo <= len(x["title"]) < hi]
        len_rows.append({"label": f"{lo}~{hi - 1}자" if hi < 10 ** 6 else f"{lo}자 이상", **_rate(g)})
    # 5) 길이·채널 크기
    minutes_rows = []
    for lo, hi in LEN_BUCKETS:
        g = [x for x in group if lo <= x["minutes"] < hi]
        minutes_rows.append({"label": f"{lo}~{hi}분" if hi < 10 ** 6 else f"{lo}분 이상", **_rate(g),
                             "success_cases": sum(1 for c in success if lo <= c["minutes"] < hi)})
    subs_rows = []
    for lo, hi in SUBS_BUCKETS:
        g = [x for x in group if x["subs"] is not None and lo <= x["subs"] < hi]
        subs_rows.append({"label": f"{lo:,}~{hi - 1:,}명", **_rate(g)})
    # 6) 내용 구성 (성공 사례)
    with_tr = [c for c in success if c["snips"]]
    with_tr_ko = [c for c in with_tr if not c.get("foreign")]     # v1.4: 말 속도는 한글 음절이라 한국어 영상만
    structure = {
        "minutes_median_success": _median([c["minutes"] for c in success]),
        "minutes_median_compare_others": _median([x["minutes"] for x in group if not x["success"]]),
        "chapters_share": round(sum(1 for c in success if c["chapters"]) / len(success), 3) if success else None,
        "chapters_count_median": _median([len(c["chapters"]) for c in success if c["chapters"]]),
        "transcripts": len(with_tr), "text_sources": dict(Counter(c["src"] for c in success)),
        "syl_per_sec_median": _median([c["speech"].get("syl_per_sec") for c in with_tr_ko]),
        "first60_syl_median": _median([c["speech"].get("first60_syl") for c in with_tr_ko]),
    }
    # 7) 시청자 니즈 (성공 사례 댓글 — 채널 주인 댓글·도배 댓글 뺌) — v1.5: 계산은 comment_needs() (하루 조회수 상위 묶음도 같은 규칙)
    needs, nst = comment_needs(success, lambda c: c["no"], store=True)
    log("COMMENTS", success_cases=len(success), viewer_comments=nst["viewer"], spam_excluded=nst["spam"], requests=nst["requests"],
        cats=",".join(f"{k.split(' ')[0]}:{nst['cats'][k]}" for k in NEED_CATS))
    baseline = channel_baseline(cases, success, cache_infos, cache_subs, uploads, rules, themes, now, getattr(load_cache, "out", "."))
    # 8) 수요와 공급 · 9) 구독자(채널 성장) · 10) 참여율·도입부
    market = demand_supply(rows_all, cases, group, theme_rows, themes, rules, now, market_caches)
    growth = channel_growth(rows_all, rules, now, rel)
    # 형식(포맷) (v1.2) — 비교 집단 성공 비율 · 성공 사례 몫 · 시장 수요/공급 지수 · 같은 채널 잘된/평소 영상 몫
    format_rows = []
    bl_fm = {r["format"]: r for r in baseline.get("formats") or []}
    for fm in list(formats) + [FORMAT_OTHER]:
        g = [x for x in group if x["format"] == fm]
        sc_ = [c["no"] for c in success if c["format"] == fm]
        mk_ = (market.get("formats") or {}).get(fm) or {}
        if not g and not sc_ and not mk_:
            continue
        r = _rate(g)
        format_rows.append({"format": fm, **r, "small_sample": r["n"] < C["MIN_GROUP"], "ratio_median": _median([x["ratio"] for x in g if x["ratio"] is not None]),
                            "success_cases": sc_, "success_share": round(len(sc_) / len(success), 3) if success else None,
                            "w_success_share": wshare(success, lambda c, fm=fm: c["format"] == fm) if weighted else None,      # v1.6
                            "market_videos": mk_.get("videos", 0), "market_index": mk_.get("index"), "market_small": mk_.get("small_sample", True),
                            "baseline_hits": (bl_fm.get(fm) or {}).get("hits"), "baseline_normal": (bl_fm.get(fm) or {}).get("normal")})
    log("FORMAT", **{f"f{i}": f"{r['format'].split(' ')[0]}:{r['n']}/{len(r['success_cases'])}" for i, r in enumerate(format_rows, 1)})
    def per1k(xs):                                  # v1.1: 조회수 1,000회당 (예전: 비율 중앙값을 반올림해 댓글이 0% 로 보임)
        xs = [x for x in xs if x is not None]
        return round(statistics.median(xs) * 1000, 2) if xs else None
    engagement = {k: {"likes_per_1k": per1k([x["likes"] / x["views"] for x in g if x["views"]]),
                      "comments_per_1k": per1k([x["comments_total"] / x["views"] for x in g if x["views"]]), "n": len(g)}
                  for k, g in (("success", [x for x in group if x["success"]]), ("others", [x for x in group if not x["success"]]))}
    hooks = Counter()
    for c in with_tr:
        first = re.split(r"(?<=[.?!])\s|\n", (c["speech"].get("hook20") or "").strip())[0][:120]
        c["hook_first"] = first
        c["hook_types"] = [k for k, rx in HOOK_TYPES.items() if re.search(rx, first)]
        hooks.update(c["hook_types"] or ["그 밖"])
    structure["hook_types"] = dict(hooks)
    # 0) 자료와 한계
    fetched = sum(c["comments_fetched"] for c in success)
    reported = sum(c["comments_total"] for c in success)
    src_all = Counter(c["src"] for c in success)
    limits = []
    no_script = [c["no"] for c in success if not c["snips"]]
    if no_script:
        limits.append(f"대본(자막·음성인식)이 없는 성공 사례 {len(no_script)}개 (#{', #'.join(map(str, no_script[:30]))}{' …' if len(no_script) > 30 else ''}) — "
                      f"설명란·챕터만 있음. 도입부·구성·말 속도는 대본이 있는 {len(with_tr)}개로만 셌다 (음성인식이 끝나면 다시 셈)")
    incomplete = [c["no"] for c in success if not c["comments_complete"]]
    if incomplete:
        limits.append(f"댓글을 다 받지 못한 성공 사례 {len(incomplete)}개 (받은 {fetched:,} / 달린 {reported:,}개 — 할당량이 끝나면 다음에 이어 받음)")
    if not group:
        limits.append("비교 집단 없음 — 탐색 캐시(.cache)가 없음 (PC 에서 탐색한 뒤 다시). 주제·제목·길이의 '성공 비율'은 셀 수 없음")
    else:
        limits.append(f"비교 집단 {len(group)}개 = 검색(조회수 순 — 잘된 영상 쪽으로 치우침)·추가한 채널" +
                      (f"·성공 사례 채널의 평소 영상 {n_uploads_only}개 (치우침 없음)" if n_uploads_only else "") +
                      f" 에서 올린 지 {C['MIN_AGE_DAYS']}~{C['MAX_AGE_DAYS']}일 영상, 성공 비율 {base['rate']:.0%} — 실제 시장 비율이 아니다. "
                      "같은 집단 안의 '있음/없음' 차이로만 보고, '무엇이 먹혔나'는 1-2번(같은 채널 안)을 먼저 보라")
    if len(success) < 15:
        limits.append(f"성공 사례가 {len(success)}개뿐 — 성공 사례 안의 비율은 흔들림이 크다 (웹 화면에서 '자료 없는 성공 후보'를 승인하면 늘어남)")
    n_foreign = [c["no"] for c in success if c.get("foreign")]
    if rules.get("include_foreign"):                              # v1.4: 외국 영상을 넣는 주제
        limits.append(f"외국 영상을 넣음 (주제 설정 INCLUDE_FOREIGN = true) — 성공 사례 중 외국 영상 {len(n_foreign)}개"
                      + (f" (#{', #'.join(map(str, n_foreign[:30]))})" if n_foreign else "") +
                      ". 말 속도(한글 음절)는 한국어 영상만으로 셌고, 제목 특징·댓글 갈래(질문·요청 등)는 한국어 낱말 규칙이라 "
                      "외국 영상에는 거의 걸리지 않는다 — 외국 사례는 원문을 직접 읽어라")
    if vtop["threshold"] is None:
        limits.append(f"하루 조회수 상위 묶음(1-3번) 없음 — 검색에서 찾은 주제 관련 영상 {vtop['pool']}개 (최소 {vtop['min_pool']}개) 또는 TOP_PCT 0")
    else:
        limits.append(f"하루 조회수 상위 묶음(1-3번) {len(vgroup)}개는 구독자·올린 날짜 상관없이 골랐다 — 큰 채널(구독자 {rules['success']['MAX_SUBS']:,} 넘음) {vtop['big_channels']}개라 "
                      "채널 힘(구독자·추천)이 섞여 있다. 작은 채널이 따라 할 근거는 1번 성공 사례로 보라. 하루 조회수 = 조회수 ÷ 올린 지 날수라 갓 올린 영상(며칠)은 "
                      f"부풀고 오래된 영상은 낮아진다. 경계는 검색 결과(조회수 순 — 잘된 쪽으로 치우침) {vtop['pool']}개 안의 상위 {vtop['pct']:g}%"
                      + (f". 자료를 받지 않은 후보 {vtop['missing_total']}개 (웹 화면에서 승인하면 들어감)" if vtop['missing_total'] else ""))
    if ttop["threshold"] is not None:                             # v1.6
        limits.append(f"조회수 상위 묶음(1-4번) {len(tgroup)}개는 올린 날짜·구독자 상관없이 조회수만으로 골랐다 — 오래 쌓인 조회수·큰 채널 힘이 섞여 있다 "
                      f"(큰 채널 {ttop['big_channels']}개 · 1년 넘은 영상 {ttop['older_than_year_cases']}개). 모집단 {ttop['pool']:,}개에서 가장 오래된 영상 "
                      f"{ttop['oldest_days']}일 — 기간 없는 검색은 할당량이 남을 때만 하므로 다 못 했으면 과거 영상이 적다"
                      + (f". 자료를 받지 않은 후보 {ttop['missing_total']}개" if ttop["missing_total"] else ""))
    if weighted:
        ws_ = sorted(c["weight"] for c in success)
        limits.append("성공 사례 몫(가중) = 성공 사례마다 무게 1 + log2(구독자당 하루 조회수 ÷ 기준)로 센 몫 (사용자 지시 2026-10-28 '최근에 조회수가 높을수록 더 많이 반영' — "
                      f"점수가 기준의 2배면 무게 2, 4배면 3). 이번 무게 중앙값 {ws_[len(ws_) // 2] if ws_ else '-'} · 가장 큰 {ws_[-1] if ws_ else '-'} — "
                      "사례 수가 적은 묶음은 가중 없는 몫·사례 수와 같이 본다")
    limits += baseline["limits"] + market["limits"] + growth["limits"]
    limits += ["'구독자가 많이 모이는가'는 YouTube API 로 영상별 구독 증가를 볼 수 없다 — 대신 채널 성장(7번: 개설 뒤 월 구독자·받을 때마다 남긴 기록), "
               "'구독·다음 기대' 댓글, 배수(조회수÷구독자)로 본다",
               "댓글 갈래·제목 특징은 낱말 규칙이라 거칠다 (물음표 반문도 '질문', 한 댓글이 여러 갈래). 원문 인용을 함께 보라",
               "'눈에 띔'은 차이가 크고 표본이 충분하다는 표시일 뿐 원인이 아니다"]
    data = {"tool": f"success_analysis.py {VERSION}", "topic": topic, "name": name, "generated": now.isoformat(timespec="seconds"),
            "rules": {k: v for k, v in rules.items()},
            "sources": {"case_folders": len(cases), "by_kind": dict(Counter(c["kind"] for c in cases)), "pool": len(rows_all),
                        "compare_group": len(group), "compare_success": base["success"], "compare_rate": base["rate"],
                        "compare_channel_cut": ch_cut, "success_passed": len(passed), "success_excluded": [
                            {"id": c["id"], "title": c["title"], "why": c["exclude"]} for c in excluded],
                        "success_channel_cut": [{"id": c["id"], "title": c["title"], "channel": c["channel"]} for c in cut],
                        "success_text_sources": dict(src_all), "success_comments_fetched": fetched, "success_comments_reported": reported,
                        "success_thumbnails": sum(1 for c in success if c["thumb"])},
            "limits": limits,
            "success_cases": [case_view(c) for c in success],
            "missing_success": [{"id": x["id"], "title": x["title"], "channel": x["channel"], "subs": x["subs"], "views": x["views"],
                                 "ratio": x["ratio"], "minutes": x["minutes"], "published": x["published"].date().isoformat() if x["published"] else "",
                                 "theme": x["theme"]} for x in missing[:40]],
            "missing_success_total": len(missing), "missing_success_channel_full": missing_full,
            "vpd_top": vtop, "views_top": ttop,
            "themes": theme_rows, "formats": format_rows, "title_features": title_rows, "title_words_up": [r for r in word_rows if (r["diff"] or 0) > 0][:15],
            "title_words_down": [r for r in reversed(word_rows) if (r["diff"] or 0) < 0][:10], "title_length": len_rows,
            "minutes": minutes_rows, "subs": subs_rows, "structure": structure, "needs": needs,
            "market": {k: v for k, v in market.items() if k != "limits"}, "growth": {k: v for k, v in growth.items() if k != "limits"},
            "engagement": engagement, "gap_candidates": market["gap_candidates"],
            "baseline": {k: v for k, v in baseline.items() if k != "limits"},
            "transcripts": {"full": sum(1 for c in success if c["snips"] and not c.get("partial_sec")),
                            "partial": sum(1 for c in success if c.get("partial_sec")), "none": sum(1 for c in success if not c["snips"])}}
    return data, success, group, rows_all, cases


def demand_supply(rows_all, cases, group, theme_rows, themes, rules, now, market_caches):
    """수요와 공급 (v1.0): 시장 = 최근 RECENT_DAYS 일·4분 이상·주제 관련·뺀 것 아님 (채널 크기 상관없음 — 공급은 시장 전체).
    수요 = 하루 조회수, 공급 = 영상 수. 지수 = 수요 몫 ÷ 공급 몫 (1 보다 크면 영상 하나가 평균보다 많이 봄 = 공급이 모자라 보임)."""
    D, C, ex = rules["demand"], rules["compare"], rules["exclude"]
    searches, supplies, ac = market_caches

    def norm(t):
        return re.sub(r"\s+", "", str(t)).lower()
    by_id = {x["id"]: x for x in rows_all}
    searched = {i for d in searches for i in (d.get("ids") or [])}        # v1.1: 시장 = 검색으로 찾은 영상만 (채널 업로드 목록은 뺌)
    market = [x for x in rows_all if (not searched or x["id"] in searched) and not x["exclude"] and x["minutes"] >= C["MIN_MINUTES"]
              and x["age_days"] is not None and x["age_days"] <= D["RECENT_DAYS"]]
    tot_v, tot_n = sum(x["vpd"] for x in market) or 1, len(market) or 1
    for x in market:
        x["_words"] = x.get("_words") or title_words(x["title"])
        x["_norm"] = norm(x["title"])
    # 시청자 질문 → 주제 묶음 (사례 전부의 시청자 댓글 중 '더 알고 싶은 것')
    qcat = CAT_ASK
    q_by_theme, q_quotes = Counter(), defaultdict(list)
    for c in cases:
        for m in c["comments"]:
            if m["creator"] or m["reply"] or not re.search(NEED_CATS[qcat], m["text"]):
                continue
            th = theme_of(m["text"], [], themes)
            if th == "기타" or th in ex["OFF_TOPIC_THEMES"]:
                continue
            q_by_theme[th] += 1
            q_quotes[th].append({"likes": m["likes"], "reply": False, "text": re.sub(r"\s+", " ", m["text"]).strip()[:160], "video": c["title"][:40]})
    rate_by_theme = {r["theme"]: r for r in theme_rows}
    th_rows = []
    for th in list(themes) + ["기타"]:
        g = [x for x in market if x["theme"] == th]
        if th in ex["OFF_TOPIC_THEMES"] or (not g and not q_by_theme.get(th)):
            continue
        vs = sum(x["vpd"] for x in g)
        ds, ss = vs / tot_v, len(g) / tot_n
        r = rate_by_theme.get(th) or {}
        th_rows.append({"theme": th, "videos": len(g), "channels": len({x["channel_id"] for x in g}), "demand_share": round(ds, 3),
                        "supply_share": round(ss, 3), "index": round(ds / ss, 2) if ss else None,
                        "vpd_median": _median([x["vpd"] for x in g]), "small_success_rate": r.get("rate"), "small_n": r.get("n"),
                        "questions": q_by_theme.get(th, 0), "small_sample": len(g) < C["MIN_GROUP"],
                        "top_questions": top_quotes(q_quotes.get(th, []), 3, per_case=1)})
    th_rows.sort(key=lambda r: (r["small_sample"], -(r["index"] or 0)))
    # 검색어별 (검색 캐시 — 검색어·기간마다, 길이 묶음은 합침)
    kw = defaultdict(lambda: {"ids": [], "total": 0, "total_known": True, "fetched": "", "days": None})
    for d in searches:
        k = (d["q"], d.get("fallback_days"))
        e = kw[k]
        e["ids"] += d.get("ids") or []
        e["days"] = d.get("fallback_days")
        e["fetched"] = max(e["fetched"], str(d.get("fetched") or ""))
        if d.get("total") is None:
            e["total_known"] = False
        else:
            e["total"] += int(d["total"])
    kw_rows = []
    current = {norm(k) for k in market_caches_current(rules)}
    for (q, days), e in kw.items():
        xs = [by_id[i] for i in dict.fromkeys(e["ids"]) if i in by_id]
        if not xs or any(w and w in q for w in ex["OFF_TOPIC"]):
            continue
        ok = [x for x in xs if not x["exclude"]]
        vsum = sum(x["vpd"] for x in ok)
        small_ok = [x for x in ok if x["subs"] is not None and x["subs"] <= C["MAX_SUBS"] and x["minutes"] >= C["MIN_MINUTES"]]
        total = e["total"] if e["total_known"] else None
        kw_rows.append({"q": q, "days": days, "found": len(xs), "recent30": sum(1 for x in ok if (x["age_days"] or 999) <= 30),
                        "total": total, "views_median": _median([x["views"] for x in ok]), "vpd_median": _median([x["vpd"] for x in ok]),
                        "vpd_per_video": round(vsum / total, 1) if total else None,
                        "big_share": round(sum(1 for x in ok if x["subs"] is None or x["subs"] > C["MAX_SUBS"]) / len(ok), 3) if ok else None,
                        "small_n": len(small_ok), "small_success": sum(1 for x in small_ok if x["success"]),
                        "small_hit_share": round(sum(1 for x in small_ok if x["success"]) / len(ok), 3) if ok else None,
                        "current": norm(q) in current, "fetched": e["fetched"][:10]})
    kw_rows.sort(key=lambda r: (not r["current"], -(r["small_hit_share"] or 0), -(r["vpd_median"] or 0)))
    # 자동완성 (사람들이 찾는 말) 중 최근 영상이 적은 말
    phrases, ac_excluded = {}, Counter()
    ch_names = {norm(x["channel"]) for x in rows_all if len(norm(x["channel"])) >= 3}
    for seed, sugg in (ac or {}).items():
        n = len(sugg) or 1
        for rank, ph in enumerate(sugg):
            if norm(ph) == norm(seed):
                continue
            why = ("뺀 주제" if any(w and w in ph for w in ex["OFF_TOPIC"]) else
                   "실시간·전망 등" if any(w and w.lower() in ph.lower() for w in D["AC_EXCLUDE"]) else
                   "채널 이름" if norm(ph) in ch_names or any(len(cn) >= 5 and norm(ph).startswith(cn) for cn in ch_names) else "")
            if why:                                          # v1.1: 채널 이름·실시간·전망·롤체 등은 '찾는 주제'가 아님
                ac_excluded[why] += 1
                continue
            e = phrases.setdefault(ph, {"phrase": ph, "score": 0.0, "seeds": []})
            e["score"] += (n - rank) / n
            e["seeds"].append(seed)
    ac_rows = []
    for ph, e in phrases.items():
        toks = [t for t in re.split(r"\s+", ph.lower()) if t]
        if not toks:
            continue
        pool_n = sum(1 for x in market if all(t in x["_norm"] for t in toks))   # v1.1: 대소문자·띄어쓰기 무시 (예전: 'isa계좌' ≠ 'ISA 계좌')
        sup = supplies.get(ph)
        ver = None
        if sup:
            xs = [by_id[i] for i in sup.get("ids") or [] if i in by_id]
            vsum = sum(x["vpd"] for x in xs)
            ver = {"total": sup.get("total"), "days": sup.get("days"), "found": len(xs), "fetched": str(sup.get("fetched") or "")[:10],
                   "views_median": _median([x["views"] for x in xs]), "vpd_median": _median([x["vpd"] for x in xs]),
                   "vpd_per_video": round(vsum / sup["total"], 1) if sup.get("total") else None,
                   "small_share": round(sum(1 for x in xs if x["subs"] is not None and x["subs"] <= C["MAX_SUBS"]) / len(xs), 3) if xs else None,
                   "recent30": sum(1 for x in xs if (x["age_days"] or 999) <= 30)}
        ac_rows.append({"phrase": ph, "score": round(e["score"], 2), "seeds": e["seeds"][:3], "pool_recent": pool_n,
                        "gap": round(e["score"] / (1 + pool_n), 3), "verified": ver})
    ac_rows.sort(key=lambda r: -r["gap"])
    top_ac = ac_rows[:D["AUTOCOMPLETE_TOP"]]
    gap_candidates = [r["phrase"] for r in ac_rows if not r["verified"]][:D["GAP_VERIFY_N"]]
    limits = []
    if not market:
        limits.append("수요·공급: 최근 영상 자료 없음 (PC 에서 탐색한 뒤 다시)")
    else:
        limits.append(f"수요·공급의 '시장'은 탐색·검색에서 본 최근 {D['RECENT_DAYS']}일 영상 {len(market)}개 — 검색이 조회수 순이라 조회수 적은 영상이 덜 잡힌다. "
                      "주제 묶음 사이의 상대 비교(지수)로만 보라")
    if kw_rows and not any(r["total"] for r in kw_rows):
        limits.append("검색어별 결과 수(공급 추정)는 outlier_research v2.1 이후의 검색부터 저장된다 — 그 전 검색은 '–' (7일 캐시가 지나 다시 검색하면 채워짐)")
    if not ac:
        limits.append("자동완성(사람들이 찾는 말) 자료 없음 — 웹 화면에서 '검색어로도 찾기'로 탐색하면 받는다 (할당량 0)")
    elif top_ac and not any(r["verified"] for r in top_ac):
        limits.append("자동완성 말의 '최근 영상 수'는 우리가 본 영상만 셌다 — 실제 공급은 웹 화면 [공급 확인](말 하나에 검색 1번 = 100단위)으로 확인")
    if ac:
        limits.append("자동완성 말에는 책·방송·사람·채널 이름도 섞인다 (예: '…를 찾아서'·'…지침서') — 영상 주제가 아닌 말은 건너뛰고 읽어라")
    log("MARKET", market=len(market), searched=len(searched), themes=len(th_rows), keywords=len(kw_rows), autocomplete=len(ac_rows),
        ac_excluded=",".join(f"{k}:{v}" for k, v in ac_excluded.items()) or "-",
        verified=sum(1 for r in ac_rows if r["verified"]), gap_candidates=len(gap_candidates))
    fm_index = {}                                  # v1.2: 형식(포맷)별 수요/공급 지수
    for fm in list(rules.get("format") or {}) + [FORMAT_OTHER]:
        g = [x for x in market if x.get("format") == fm]
        if g:
            ds, ss = sum(x["vpd"] for x in g) / tot_v, len(g) / tot_n
            fm_index[fm] = {"videos": len(g), "index": round(ds / ss, 2) if ss else None, "vpd_median": _median([x["vpd"] for x in g]),
                            "small_sample": len(g) < C["MIN_GROUP"]}
    return {"days": D["RECENT_DAYS"], "videos": len(market), "themes": th_rows, "formats": fm_index, "keywords": kw_rows, "keywords_total": len(kw_rows),
            "autocomplete": top_ac, "autocomplete_total": len(ac_rows), "autocomplete_excluded": dict(ac_excluded),
            "gap_candidates": gap_candidates, "limits": limits}


def market_caches_current(rules):
    """지금 검색어 (keywords.txt) — 검색어별 표에서 예전 검색어와 나눔."""
    return rules.get("keywords") or []


def title_relevant(title, rel):
    """제목에 주제 낱말(관련어·약한 관련어)이 있나 — 채널 성장 표에서 연예인·가족 사연 채널을 거름 (v1.1)."""
    t = str(title or "").lower()
    return any(w.lower() in t for w in (rel.get("strong") or []) + (rel.get("weak") or []) if w)


def channel_growth(rows_all, rules, now, rel=None):
    """빨리 크는 작은 채널 (v1.0): 개설 NEW_CHANNEL_MONTHS 개월 안·구독자 MIN_SUBS 이상 — 월 구독자 증가(구독자 ÷ 개설 뒤 달 수) 순.
    받을 때마다 남긴 구독자 기록(history)이 3일 넘게 벌어져 있으면 최근 하루 증가도."""
    G, C = rules["growth"], rules["compare"]
    chs = getattr(load_cache, "channels", {}) or {}
    vids = defaultdict(list)
    for x in rows_all:
        if not x["exclude"] and x["channel_id"] and (rel is None or title_relevant(x["title"], rel)):
            vids[x["channel_id"]].append(x)
    rows, no_created = [], 0
    for cid, xs in vids.items():
        e = chs.get(cid) or {}
        if not e.get("created"):
            no_created += 1
            continue
        try:
            created = datetime.fromisoformat(str(e["created"]).replace("Z", "+00:00"))
        except ValueError:
            continue
        months = max((now - created).days / 30.44, 1)
        subs = e.get("subs")
        if subs is None:
            continue
        hist = sorted((e.get("history") or {}).items())
        recent = None
        if len(hist) >= 2:
            d0, d1 = datetime.fromisoformat(hist[0][0]), datetime.fromisoformat(hist[-1][0])
            if (d1 - d0).days >= 3:
                recent = round((hist[-1][1] - hist[0][1]) / (d1 - d0).days, 1)
        best = max(xs, key=lambda x: x["vpd"])
        name = str(xs[0]["channel"] or e.get("title") or "")
        brand = next((w for w in G.get("BRAND_HINT") or [] if w and re.search(r"(?<![A-Za-z])" + re.escape(w) + r"(?![A-Za-z])", name, re.I)), None)
        rows.append({"channel_id": cid, "channel": xs[0]["channel"] or e.get("title"), "brand_hint": brand, "created": str(e["created"])[:10],
                     "months": round(months, 1), "subs": subs, "videos": e.get("videos"), "subs_per_month": round(subs / months),
                     "uploads_per_month": round((e.get("videos") or 0) / months, 1), "subs_per_day_recent": recent,
                     "themes": [t for t, _ in Counter(x["theme"] for x in xs).most_common(2)], "seen_videos": len(xs),
                     "minutes_median": _median([x["minutes"] for x in xs]),
                     "best": {"id": best["id"], "title": best["title"], "views": best["views"], "vpd": best["vpd"]}})
    fast = sorted((r for r in rows if r["months"] <= G["NEW_CHANNEL_MONTHS"] and G["MIN_SUBS"] <= r["subs"] <= G["MAX_SUBS"]
                   and r["seen_videos"] >= G["MIN_TOPIC_VIDEOS"]), key=lambda r: -r["subs_per_month"])[:G["TOP"]]
    limits = []
    if no_created and not rows:
        limits.append("채널 개설일 자료 없음 — outlier_research v2.1 로 다시 탐색하면 채널을 한 번 다시 받는다 (50채널 1단위). 그때부터 '빨리 크는 채널'이 나온다")
    elif no_created:
        limits.append(f"채널 {no_created}곳은 개설일이 아직 없음 (다음 탐색 때 채움)")
    if rows and not any(r["subs_per_day_recent"] is not None for r in rows):
        limits.append("채널의 최근 구독자 증가는 구독자 수를 3일 넘게 사이를 두고 두 번 이상 받아야 나온다 (7일마다 다시 받음)")
    log("GROWTH", channels=len(rows), fast=len(fast), no_created=no_created)
    return {"channels": len(rows), "fast": fast, "limits": limits}


def load_uploads(out):
    """같은 채널 기준선 (v1.1): 채널 업로드 목록 캐시(.cache/uploads_<채널ID>.json — 웹 화면이 승인·켤 때 받음) → {채널ID: [영상ID]}."""
    up = {}
    cache = Path(out) / ".cache"
    for f in cache.glob("uploads_*.json") if cache.is_dir() else []:
        try:
            d = json.loads(f.read_text("utf-8"))
        except (OSError, ValueError):
            continue
        up[d.get("channel") or f.stem[len("uploads_"):]] = d.get("ids") or []
    return up


def channel_baseline(cases, success, cache_infos, cache_subs, uploads, rules, themes, now, out):
    """같은 채널 안 비교 (v1.1): 채널 크기·구독층이 같으니 '무엇이 더 먹혔나'만 남는다.
    ① 사례마다 채널 평소 대비 × (그 채널 롱폼 7~365일 영상 조회수 중앙값, 사례 자신은 뺌 — 영상 MIN_VIDEOS 개 이상일 때)
    ② 채널마다 잘된 영상(중앙값 × HIT 이상) vs 평소 영상(× NORMAL_LO~NORMAL_HI) — 채널당 PER_CHANNEL 개씩, 제목 특징·주제·길이 비율
    ③ 성공 사례와 같은 채널 평소 영상 짝 (제목·썸네일 — .cache/thumbs/<영상ID>.jpg)"""
    B, C = rules["baseline"], rules["compare"]
    chan_rows = {}
    for cid, ids in (uploads or {}).items():
        rows = []
        for vid in dict.fromkeys(ids):
            i = cache_infos.get(vid)
            if not i or (i.get("channel_id") and i["channel_id"] != cid):     # 그 채널 영상만 (캐시가 섞였을 때)
                continue
            x = _base({**i, "views": i.get("view_count"), "likes": i.get("like_count"), "comments_reported": i.get("comment_count")},
                      cache_subs.get(cid), now)
            if (x["minutes"] < C["MIN_MINUTES"] or x["live"] or x["was_live"] or x["age_days"] is None
                    or not (B["MIN_AGE_DAYS"] <= x["age_days"] <= B["MAX_AGE_DAYS"])):
                continue
            x["theme"] = theme_of(x["title"], x["tags"], themes)
            x["format"] = format_of({**x, "description": i.get("description") or ""}, rules.get("format") or DEFAULT_FORMATS)
            x["chapters"] = bool(orr.chapters_from(i.get("description") or ""))
            # v1.3: 뺀 주제(부동산·코인 …)·외국 영상은 채널 중앙값에는 넣고(채널 평소 실력) 잘된/평소 영상 비교에서는 뺌
            ex_ = rules["exclude"]
            x["off"] = bool(orr.exclusion_reason({"title": x["title"], "live": x["live"], "was_live": x["was_live"],
                                                   "audio_lang": x["audio_lang"], "lang": x["lang"]}, rules.get("include_foreign", False))
                            or any(w and w in x["title"] for w in ex_["OFF_TOPIC"]) or x["theme"] in ex_["OFF_TOPIC_THEMES"])
            rows.append(x)
        if rows:
            chan_rows[cid] = rows
    for c in cases:
        others = [x for x in chan_rows.get(c["channel_id"]) or [] if x["id"] != c["id"]]
        c["channel_ratio"], c["channel_median"], c["channel_n"], c["normal_pairs"] = None, None, len(others), []
        if len(others) >= B["MIN_VIDEOS"]:
            med = statistics.median([x["views"] for x in others])
            c["channel_median"] = round(med)
            c["channel_ratio"] = round(c["views"] / max(med, 1), 1)
            c["normal_pairs"] = sorted([x for x in others if not x["off"]] or others,
                                       key=lambda x: abs(math.log((x["views"] + 1) / (med + 1))))[:2]     # 중앙값에 가장 가까운 2개 (뺀 주제 말고)
    hits, normal, n_ch = [], [], 0
    for cid, rows in chan_rows.items():
        if len(rows) < B["MIN_VIDEOS"] + 1:
            continue
        n_ch += 1
        med = statistics.median([x["views"] for x in rows])
        h = sorted((x for x in rows if not x["off"] and x["views"] >= B["HIT"] * med), key=lambda x: -x["views"])[:B["PER_CHANNEL"]]
        nm = sorted((x for x in rows if not x["off"] and B["NORMAL_LO"] * med <= x["views"] <= B["NORMAL_HI"] * med),
                    key=lambda x: -(x["published"].timestamp() if x["published"] else 0))[:B["PER_CHANNEL"]]
        hits += h
        normal += nm
    feats = {**{k: (lambda rx: (lambda t: bool(re.search(rx, t))))(rx) for k, rx in TITLE_FEATURES.items()}, **TITLE_SHAPE}

    def share(g, fn):
        return round(sum(1 for x in g if fn(x)) / len(g), 3) if g else None
    small = len(hits) < C["MIN_GROUP"] or len(normal) < C["MIN_GROUP"]
    feat_rows = []
    for k, fn in feats.items():
        a, b = share(hits, lambda x, fn=fn: fn(x["title"])), share(normal, lambda x, fn=fn: fn(x["title"]))
        if a is None or b is None or (not a and not b):
            continue
        feat_rows.append({"feature": k, "hits": a, "normal": b, "diff": round(a - b, 3),
                          "notable": not small and abs(a - b) >= C["NOTABLE_DIFF"]})
    feat_rows.sort(key=lambda r: -abs(r["diff"]))
    th_rows = []
    for th in list(themes) + ["기타"]:
        a, b = share(hits, lambda x, th=th: x["theme"] == th), share(normal, lambda x, th=th: x["theme"] == th)
        if a or b:
            th_rows.append({"theme": th, "hits": a, "normal": b, "diff": round((a or 0) - (b or 0), 3)})
    th_rows.sort(key=lambda r: -r["diff"])
    fm_rows = []
    for fm in list(rules.get("format") or DEFAULT_FORMATS) + [FORMAT_OTHER]:
        a, b = share(hits, lambda x, fm=fm: x["format"] == fm), share(normal, lambda x, fm=fm: x["format"] == fm)
        if a or b:
            fm_rows.append({"format": fm, "hits": a, "normal": b, "diff": round((a or 0) - (b or 0), 3)})
    wh, wn = Counter(), Counter()
    for x in hits:
        wh.update(title_words(x["title"]))
    for x in normal:
        wn.update(title_words(x["title"]))
    words = []
    for w in set(wh) | set(wn):
        if wh[w] + wn[w] >= 5:
            a, b = wh[w] / max(len(hits), 1), wn[w] / max(len(normal), 1)
            words.append({"word": w, "hits": round(a, 3), "normal": round(b, 3), "diff": round(a - b, 3), "n": wh[w] + wn[w]})
    words.sort(key=lambda r: -r["diff"])
    other = {k: {"minutes_median": _median([x["minutes"] for x in g]), "title_len_median": _median([len(x["title"]) for x in g]),
                 "chapters_share": share(g, lambda x: x["chapters"]), "n": len(g)} for k, g in (("hits", hits), ("normal", normal))}
    pairs = []
    thumbs = Path(out) / ".cache" / "thumbs"
    for c in success:
        if c.get("normal_pairs") and len(pairs) < B["PAIRS"]:
            pairs.append({"no": c["no"], "title": c["title"], "channel": c["channel"], "channel_ratio": c["channel_ratio"],
                          "views": c["views"], "thumb": c["thumb"],
                          "normal": [{"id": x["id"], "title": x["title"], "views": x["views"],
                                      "thumb": (f".cache/thumbs/{x['id']}.jpg" if (thumbs / f"{x['id']}.jpg").is_file() else None)}
                                     for x in c["normal_pairs"]]})
    covered = sum(1 for c in success if c.get("channel_ratio") is not None)
    limits = []
    if not uploads:
        limits.append("같은 채널 기준선 없음 — 웹 화면이 승인·켤 때 성공 사례 채널의 최근 영상 50개를 받는다 (채널 하나 약 2단위). 다음 실행부터 1-2번이 채워짐")
    elif covered < len(success):
        limits.append(f"같은 채널 기준선이 있는 성공 사례 {covered}/{len(success)}개 (채널 영상이 {B['MIN_VIDEOS']}개 미만이거나 아직 못 받음)")
    log("BASELINE", channels=len(chan_rows), compared_channels=n_ch, hits=len(hits), normal=len(normal), success_covered=covered,
        pairs=len(pairs))
    return {"channels": len(chan_rows), "compared_channels": n_ch, "hits": len(hits), "normal": len(normal), "small_sample": small,
            "features": feat_rows, "themes": th_rows, "formats": fm_rows, "words_up": [w for w in words if w["diff"] > 0][:12],
            "words_down": [w for w in reversed(words) if w["diff"] < 0][:8], "other": other, "pairs": pairs,
            "success_covered": covered, "limits": limits}


def case_view(c):
    sp = c["speech"] or {}
    return {"no": c["no"], "id": c["id"], "title": c["title"], "channel": c["channel"], "subs": c["subs"], "views": c["views"],
            "ratio": c["ratio"], "views_per_day": c["vpd"], "minutes": c["minutes"], "likes": c["likes"],
            "vpd_subs": round(c["vpd"] / max(c["subs"], 100), 4) if c["subs"] is not None else None,      # v1.6: 구독자당 하루 조회수
            "weight": c.get("weight", 1.0),
            "like_rate": round(c["likes"] / max(c["views"], 1), 4), "published": c["published"].date().isoformat() if c["published"] else "",
            "age_days": c["age_days"], "theme": c["theme"], "format": c.get("format") or FORMAT_OTHER, "folder": c["folder"], "kind": c["kind"], "thumbnail": c["thumb"],
            "text_source": c["src"], "chapters": c["chapters"], "description": c["desc_text"][:400],
            "hook20": sp.get("hook20"), "first60": sp.get("first60"), "outline": sp.get("outline"), "syl_per_sec": sp.get("syl_per_sec"),
            "comments_fetched": c["comments_fetched"], "comments_total": c["comments_total"], "comments_complete": c["comments_complete"],
            "hook_first": c.get("hook_first"), "hook_types": c.get("hook_types"), "partial_sec": c.get("partial_sec") or 0,
            "channel_ratio": c.get("channel_ratio"), "channel_median": c.get("channel_median"), "channel_id": c.get("channel_id"),
            "normal_pairs": [{"id": x["id"], "title": x["title"], "views": x["views"]} for x in c.get("normal_pairs") or []],
            "needs": {k: c["needs"].get(k, 0) for k in NEED_CATS},
            "need_quotes": {k: top_quotes(c["need_quotes"].get(k, []), 2, per_case=2) for k in NEED_CATS if c["need_quotes"].get(k)},
            "url": f"https://www.youtube.com/watch?v={c['id']}"}


# ---------------------------------------------------------------- 썸네일 한 장에
def contact_sheet(items, out_path, cols=4, w=320):
    """[(번호, 이미지 경로)] → 한 장 (번호를 왼쪽 위에). Pillow 가 없으면 건너뜀 → 만든 장 수."""
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        log("THUMBS", logging.WARNING, note="Pillow 없음 — 썸네일 한 장 만들기 건너뜀 (사례 폴더의 thumbnail.jpg 는 있음)")
        return 0
    items = [(n, p if p and Path(p).is_file() else None) for n, p in items]       # 없는 그림은 빈 칸 (짝 장의 줄이 어긋나지 않게)
    if not any(p for _, p in items):
        return 0
    h = w * 9 // 16
    rows = math.ceil(len(items) / cols)
    sheet = Image.new("RGB", (cols * w, rows * h), (20, 20, 20))
    draw = ImageDraw.Draw(sheet)
    for k, (n, p) in enumerate(items):
        if not p:
            continue
        try:
            im = Image.open(p).convert("RGB")
        except Exception:
            continue
        iw, ih = im.size                                        # 4:3 썸네일(hqdefault)의 위아래 검은 띠를 잘라 16:9 로
        target = iw * 9 / 16
        if ih > target:
            top = (ih - target) / 2
            im = im.crop((0, int(top), iw, int(top + target)))
        im = im.resize((w, h))
        x, y = (k % cols) * w, (k // cols) * h
        sheet.paste(im, (x, y))
        label = f"#{n}" if isinstance(n, int) else str(n)
        draw.rectangle([x, y, x + 8 + 7 * len(label), y + 20], fill=(0, 0, 0))
        draw.text((x + 5, y + 4), label, fill=(255, 255, 0))
    sheet.save(out_path, "JPEG", quality=82)
    return sum(1 for _, p in items if p)


def paged_sheets(items, out, prefix, per=20, cols=4):
    """썸네일을 여러 장으로 (v1.1 — 한 장에 165개는 AI 가 보기 어려움). 지난번 장 중 남는 것은 지움. → [(파일 이름, 첫 번호, 끝 번호)]"""
    out = Path(out)
    pages = []
    for k in range(0, len(items), per):
        chunk = items[k:k + per]
        name = f"{prefix}_{k // per + 1:02d}.jpg"
        if contact_sheet(chunk, out / name, cols=cols):
            pages.append((name, chunk[0][0], chunk[-1][0]))
    keep = {n for n, _, _ in pages}
    for f in out.glob(f"{prefix}_*.jpg"):
        if f.name not in keep:
            f.unlink()
    return pages


# ---------------------------------------------------------------- 쓰기
def _pct(x):
    if not isinstance(x, (int, float)):
        return "–"
    return f"{x:.1%}" if 0 < x < 0.1 else f"{x:.0%}"


def _n(x):
    return f"{x:,}" if isinstance(x, int) else (f"{x:,.1f}" if isinstance(x, float) else "–")


def _cell(s, n=60):
    s = re.sub(r"\s+", " ", str(s or "")).strip().replace("|", "∣")
    return s if len(s) <= n else s[: n - 1] + "…"


def _rate_txt(r):
    return f"{r['n']} ({_pct(r['rate'])})" if r["n"] else "0"


def _share_txt(plain, weighted):
    """v1.6: 성공 사례 몫 — 가중이 있으면 '12% · 가중 18%'."""
    return _pct(plain) + (f" · 가중 {_pct(weighted)}" if weighted is not None and weighted != plain else "")


def success_rule_text(S):
    """v1.6: 성공 기준 글 (0번 표·로그) — 구독자당 하루 조회수(MIN_VPD_SUBS) 또는 예전 배수(MIN_RATIO)."""
    age = f"{S['MIN_AGE_DAYS']:g}~{S['MAX_AGE_DAYS']}일" if float(S.get("MIN_AGE_DAYS") or 0) > 0 else f"{S['MAX_AGE_DAYS']}일 안"
    if float(S.get("MIN_AGE_DAYS") or 0) > 0 and S.get("EARLY_CONFIRM") and float(S.get("MIN_VPD_SUBS") or 0) > 0:   # v1.9.2 조기 확정도 글에
        age += f"(그 안은 조회수 ÷ {S['MIN_AGE_DAYS']:g} ÷ 구독자 ≥ {S['MIN_VPD_SUBS']:g} 이면 조기 확정)"
    score = (f"**구독자당 하루 조회수 ≥ {S['MIN_VPD_SUBS']:g}** (하루 조회수 ÷ 구독자)" if float(S.get("MIN_VPD_SUBS") or 0) > 0
             else f"조회수 ≥ 구독자 × {S['MIN_RATIO']:g}")
    tiers = sorted(S.get("VIEWS_TIERS") or [], key=lambda t: (int(t.get("subs_below") or 0) == 0, int(t.get("subs_below") or 0)))
    if tiers:                                                         # v1.6.1 구독자 구간별 조회수
        lo, parts = 0, []
        for t in tiers:
            b = int(t.get("subs_below") or 0)
            parts.append((f"구독자 {lo:,}~{b - 1:,}" if b else f"구독자 {lo:,}+") + f" → {int(t.get('min_views') or 0):,}회")
            lo = b
        views = "조회수 " + " · ".join(parts)
    else:
        views = f"{S['MIN_VIEWS']:,}회 이상"
    return f"{age}·구독자 {S['MAX_SUBS']:,} 이하·{score}·{views}"


def write_md(out, data, success):
    S, C = data["rules"]["success"], data["rules"]["compare"]
    src = data["sources"]
    L = [f"# {data['name']} — 성공 사례 분석 (지시사항 재료)", "",
         f"자동 생성 — `tools/success_analysis.py` {VERSION} ({data['generated'][:16].replace('T', ' ')} UTC), 규칙 `{data['rules']['file']}` "
         f"{data['rules']['version']}. **이 문서는 숫자와 원문만 담는다 — 해석·지시사항은 이것을 읽는 AI 가 만든다.** "
         "주별 추세는 `weekly.md`, 승인한 영상 전부는 `approved.md`. ※ 연구·교육용 — 투자 권유가 아님.", "",
         "## 0. 자료와 한계", "",
         "| 자료 | 수 |", "|---|---|",
         f"| 사례 폴더 (설명·자막·댓글·썸네일을 받은 영상) | {src['case_folders']} ({', '.join(f'{k} {v}' for k, v in src['by_kind'].items()) or '-'}) |",
         f"| **성공 사례** — {success_rule_text(S)}·"
         f"{S['MIN_MINUTES']:g}분 이상, {cap_text(S)} | **{len(success)}** (기준 통과 {src['success_passed']} − 뺀 것 "
         f"{len(src['success_excluded'])} − 채널당 제한 {len(src['success_channel_cut'])}) |",
         (f"| **하루 조회수 상위** (1-3번 — 성공 사례와 따로) — 검색에서 찾은 주제 관련 {data['vpd_top']['min_minutes']:g}분 이상 영상 {data['vpd_top']['pool']:,}개 중 "
          f"하루 조회수 상위 {data['vpd_top']['pct']:g}% (하루 {_n(round(data['vpd_top']['threshold']))}회 이상), 구독자·올린 날짜 상관없이, 채널당 {data['vpd_top']['per_channel']}개 | "
          f"**{len(data['vpd_top']['cases'])}** (기준 통과 {data['vpd_top']['passed']} − 뺀 것 {len(data['vpd_top']['excluded'])} − 채널당 제한 {data['vpd_top']['channel_cut']}) · "
          f"자료를 받지 않은 후보 {data['vpd_top']['missing_total']} |") if data['vpd_top']['threshold'] is not None else
         f"| 하루 조회수 상위 (1-3번) | 없음 (검색 영상 {data['vpd_top']['pool']}개 — 최소 {data['vpd_top']['min_pool']}개) |",
         *([f"| **조회수 상위** (1-4번 — 올린 날짜·구독자 상관없이) — 검색(기간 없는 검색 포함)에서 찾은 주제 관련 {vw['min_minutes']:g}분 이상 영상 {vw['pool']:,}개"
            f"(가장 오래된 {vw['oldest_days']}일) 중 조회수 상위 {vw['pct']:g}% ({_n(round(vw['threshold']))}회 이상), {cap_text({'CASES_PER_CHANNEL': vw['per_channel']})} | "
            f"**{len(vw['cases'])}** (기준 통과 {vw['passed']} − 뺀 것 {len(vw['excluded'])} − 채널당 제한 {vw['channel_cut']}) · 자료를 받지 않은 후보 {vw['missing_total']} |"]
           if (vw := data.get("views_top") or {}).get("threshold") is not None else []),
         f"| 성공 사례의 글 출처 (자막·음성인식·설명·없음) | {' · '.join(f'{k} {v}' for k, v in src['success_text_sources'].items()) or '-'} |",
         f"| 성공 사례 대본 — 전체 · 앞부분만(음성인식 1차) · 없음 | {data['transcripts']['full']} · {data['transcripts']['partial']} · {data['transcripts']['none']} |",
         f"| 같은 채널 기준선 (채널 평소 영상) | 성공 사례 {data['baseline']['success_covered']}/{len(success)} · 채널 {data['baseline']['channels']}곳 "
         f"(잘된 영상 {data['baseline']['hits']} · 평소 영상 {data['baseline']['normal']}) |",
         f"| 성공 사례 댓글 (받은 / 달린) | {src['success_comments_fetched']:,} / {src['success_comments_reported']:,} |",
         f"| 성공 사례 썸네일 | {src['success_thumbnails']} |",
         f"| 비교 집단 — 탐색에서 본 영상 중 구독자 {C['MAX_SUBS']:,} 이하·{C['MIN_MINUTES']:g}분 이상·{C['MAX_AGE_DAYS']}일 안·주제 관련, "
         f"채널당 최근 {C['PER_CHANNEL']}개 | {src['compare_group']} (성공 {src['compare_success']} = {_pct(src['compare_rate'])}, 채널당 제한으로 뺀 {src['compare_channel_cut']}) |",
         f"| 자료를 받지 않은 성공 후보 (웹 화면에서 승인하면 들어감 — 채널당 자리가 남은 것만) | {data['missing_success_total']}"
         f"{' (자리가 찬 채널의 ' + format(data.get('missing_success_channel_full') or 0, ',') + '개 뺌)' if data.get('missing_success_channel_full') else ''} |",
         f"| 수요·공급 시장 — 최근 {data['market']['days']}일 영상 (채널 크기 상관없음) | {data['market']['videos']} · 검색어 {data['market']['keywords_total']} · "
         f"자동완성 말 {data['market']['autocomplete_total']} (공급 확인 {sum(1 for r in data['market']['autocomplete'] if r['verified'])}) |",
         f"| 채널 성장 자료 (개설일이 있는 채널) | {data['growth']['channels']} (빨리 크는 작은 채널 {len(data['growth']['fast'])}) |", ""]
    if src["success_excluded"]:
        L.append("성공 기준은 넘었지만 뺀 영상: " + " · ".join(f"{_cell(x['title'], 30)} ({x['why']})" for x in src["success_excluded"][:12]))
        L.append("")
    L += ["**한계**", ""] + [f"- {x}" for x in data["limits"]] + [""]
    # 1. 성공 사례
    vs_on = float(S.get("MIN_VPD_SUBS") or 0) > 0                 # v1.6
    L += [f"## 1. 성공 사례 ({len(success)}개 — {'구독자당 하루 조회수' if vs_on else '배수'} 큰 순)", "",
          ("**구독자당 하루 조회수** = 하루 조회수(받은 때 조회수 ÷ 올린 날부터 받은 때까지 날수) ÷ 구독자 — 성공 기준. " if vs_on else "") +
          "배수 = 조회수 ÷ 구독자. **채널 평소 대비** = 조회수 ÷ 그 채널 최근 롱폼 조회수 중앙값 (같은 채널 기준선 — 클수록 그 영상만의 힘). "
          "썸네일은 5번(장마다 20개, 번호 = #), 사례별 자세히는 **`analysis_cases_01.md` …** (9번).", "",
          "| # | 제목 | 채널 | 구독자 | 조회수 | 구독자당 하루 조회수 | 배수 | 채널 평소 대비 | 하루 조회수 | 길이 | 업로드 | 주제 묶음 | 형식 | 글 출처 | 댓글 받은/달린 |",
          "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    for c in data["success_cases"]:
        L.append(f"| {c['no']} | [{_cell(c['title'], 60)}]({c['url']}) | {_cell(c['channel'], 14)} | {_n(c['subs'])} | {c['views']:,} | "
                 f"{c['vpd_subs'] if c.get('vpd_subs') is not None else '–'} | "
                 f"{_n(c['ratio'])} | {('×' + _n(c['channel_ratio'])) if c.get('channel_ratio') is not None else '–'} | {_n(c['views_per_day'])} | "
                 f"{c['minutes']:g}분 | {c['published']} | {_cell(c['theme'], 14)} | {_cell(c['format'].split(' (')[0], 14)} | {c['text_source']} | "
                 f"{c['comments_fetched']:,}/{c['comments_total']:,} |")
    if data["missing_success"]:
        L += ["", f"### 자료를 받지 않은 성공 후보 ({data['missing_success_total']}개 중 배수 큰 {len(data['missing_success'])}개 — 웹 화면 탐색 목록에서 승인하면 분석에 들어감, "
              f"{'성공 사례가 이미 ' + cap_text(S) + '인 채널은 뺌' if channel_cap(S) else '채널 제한 없음'})", "",
              "| 제목 | 채널 | 구독자 | 조회수 | 배수 | 길이 | 업로드 | 주제 묶음 |", "|---|---|---|---|---|---|---|---|"]
        for x in data["missing_success"]:
            L.append(f"| [{_cell(x['title'], 60)}](https://www.youtube.com/watch?v={x['id']}) | {_cell(x['channel'], 14)} | {_n(x['subs'])} | "
                     f"{x['views']:,} | {_n(x['ratio'])} | {x['minutes']:g}분 | {x['published']} | {_cell(x['theme'], 14)} |")
    # 1-2. 같은 채널 안 비교
    bl = data["baseline"]
    L += ["", "## 1-2. 같은 채널 안에서 — 잘된 영상 vs 평소 영상 (채널 크기·구독층을 뺀 비교)", "",
          f"채널 {bl['compared_channels']}곳의 최근 롱폼(7~365일)에서, 그 채널 조회수 중앙값의 ×{data['rules']['baseline']['HIT']:g} 넘은 **잘된 영상 {bl['hits']}개**와 "
          f"×{data['rules']['baseline']['NORMAL_LO']:g}~{data['rules']['baseline']['NORMAL_HI']:g} 인 **평소 영상 {bl['normal']}개** (채널당 {data['rules']['baseline']['PER_CHANNEL']}개씩). "
          "같은 채널이니 차이는 채널 크기가 아니라 영상(주제·제목·썸네일·길이) 쪽이다." + (" ⚠️ 표본 적음." if bl["small_sample"] else ""), ""]
    if bl["features"]:
        L += ["### 1-2-1. 제목 특징 (잘된 영상 중 비율 vs 평소 영상 중 비율)", "", "| 제목 특징 | 잘된 영상 | 평소 영상 | 차이 | 표시 |", "|---|---|---|---|---|"]
        for r in bl["features"]:
            L.append(f"| {_cell(r['feature'], 50)} | {_pct(r['hits'])} | {_pct(r['normal'])} | {r['diff'] * 100:+.0f}%p | {'**눈에 띔**' if r['notable'] else ''} |")
        L += ["", "### 1-2-2. 주제 묶음 (잘된 영상 중 비율 vs 평소 영상 중 비율)", "", "| 주제 묶음 | 잘된 영상 | 평소 영상 | 차이 |", "|---|---|---|---|"]
        L += [f"| {r['theme']} | {_pct(r['hits'])} | {_pct(r['normal'])} | {r['diff'] * 100:+.0f}%p |" for r in bl["themes"]]
        L += ["", "### 1-2-3. 제목 낱말 (같은 채널 안 — 잘된 영상에 더 자주 / 덜 나온 말, 합쳐 5번 이상)", "",
              "| 낱말 | 잘된 영상 | 평소 영상 | 차이 |", "|---|---|---|---|"]
        L += [f"| {_cell(w['word'], 20)} | {_pct(w['hits'])} | {_pct(w['normal'])} | {w['diff'] * 100:+.0f}%p |" for w in bl["words_up"] + bl["words_down"]]
        o = bl["other"]
        L += ["", f"- 길이 중앙값: 잘된 영상 {_n(o['hits']['minutes_median'])}분 · 평소 영상 {_n(o['normal']['minutes_median'])}분",
              f"- 제목 글자 수 중앙값: 잘된 영상 {_n(o['hits']['title_len_median'])} · 평소 영상 {_n(o['normal']['title_len_median'])}",
              f"- 타임라인(챕터) 있는 영상: 잘된 영상 {_pct(o['hits']['chapters_share'])} · 평소 영상 {_pct(o['normal']['chapters_share'])}"]
    if bl["pairs"]:
        L += ["", "### 1-2-4. 성공 사례와 같은 채널의 평소 영상 (제목 짝 — 썸네일 짝은 5번)", "",
              "| # | 성공 사례 (채널 평소 대비) | 같은 채널 평소 영상 1 | 같은 채널 평소 영상 2 |", "|---|---|---|---|"]
        for pr in bl["pairs"]:
            nm = [f"{_cell(x['title'], 45)} ({x['views']:,}회)" for x in pr["normal"]] + ["", ""]
            L.append(f"| {pr['no']} | {_cell(pr['title'], 50)} (×{_n(pr['channel_ratio'])}) | {nm[0]} | {nm[1]} |")
    if not bl["features"] and not bl["pairs"]:
        L.append("(자료 없음 — 한계 참고)")
    # 1-3. 하루 조회수 상위 (v1.5)
    vt = data["vpd_top"]
    if vt["threshold"] is not None:
        L += ["", f"## 1-3. 하루 조회수 상위 — 구독자·올린 날짜 상관없이 ({len(vt['cases'])}개, 하루 조회수 큰 순)", "",
              f"하루 조회수 = 받은 때 조회수 ÷ 올린 날부터 받은 때까지 날수. 경계 = 검색에서 찾은 주제 관련 {vt['min_minutes']:g}분 이상 영상"
              + (f"(최근 {vt['max_age_days']:g}일 안 — 최근 트렌드)" if vt.get("max_age_days") else "") + f" {vt['pool']:,}개 중 상위 {vt['pct']:g}% "
              f"(**하루 {_n(round(vt['threshold']))}회 이상**). 자료를 받은 영상 중 넘은 것, {cap_text({'CASES_PER_CHANNEL': vt['per_channel']})} (V# 번호). "
              f"**성공 사례(1번)와 따로** — 큰 채널 {vt['big_channels']}개, 성공 사례에도 든 것 {vt['in_success']}개(‘성공 #’ 칸). "
              f"글 출처: {' · '.join(f'{k} {v}' for k, v in vt['text_sources'].items()) or '-'} · 댓글 받은/달린 {vt['comments_fetched']:,}/{vt['comments_total']:,}.", "",
              "| V# | 제목 | 채널 | 구독자 | 조회수 | 하루 조회수 | 배수 | 올린 지 | 길이 | 주제 묶음 | 형식 | 글 출처 | 댓글 받은/달린 | 성공 # |",
              "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
        for c in vt["cases"]:
            L.append(f"| V{c['vno']} | [{_cell(c['title'], 60)}]({c['url']}) | {_cell(c['channel'], 14)} | {_n(c['subs'])} | {c['views']:,} | "
                     f"{_n(c['views_per_day'])} | {_n(c['ratio'])} | {_n(c['age_days'])}일 | {c['minutes']:g}분 | {_cell(c['theme'], 14)} | "
                     f"{_cell(c['format'].split(' (')[0], 14)} | {c['text_source']} | {c['comments_fetched']:,}/{c['comments_total']:,} | "
                     f"{('#' + str(c['success_no'])) if c['success_no'] else ''} |")
        if vt["missing"]:
            L += ["", f"### 1-3-1. 자료를 받지 않은 하루 조회수 상위 후보 ({vt['missing_total']}개 중 하루 조회수 큰 {len(vt['missing'])}개 — 승인하면 이 묶음에 들어감)", "",
                  "| 제목 | 채널 | 구독자 | 조회수 | 하루 조회수 | 길이 | 업로드 | 주제 묶음 |", "|---|---|---|---|---|---|---|---|"]
            for x in vt["missing"]:
                L.append(f"| [{_cell(x['title'], 60)}](https://www.youtube.com/watch?v={x['id']}) | {_cell(x['channel'], 14)} | {_n(x['subs'])} | "
                         f"{x['views']:,} | {_n(x['views_per_day'])} | {x['minutes']:g}분 | {x['published']} | {_cell(x['theme'], 14)} |")
        vn = vt.get("needs")
        if vn:
            L += ["", f"### 1-3-2. 이 묶음의 시청자 니즈 (시청자 댓글 {vn['viewer_comments']:,}개 — 채널 주인 댓글·도배 {vn.get('spam_excluded', 0):,}개 뺌, 8번과 같은 규칙)", "",
                  "| 갈래 | 댓글 | 비율 | 좋아요 합 |", "|---|---|---|---|"]
            L += [f"| {r['name']} | {r['count']:,} | {_pct(r['share'])} | {r['likes']:,} |" for r in vn["categories"]]
            if vn.get("uncategorized"):                       # v1.5.1
                u = vn["uncategorized"]
                L.append(f"| **어느 갈래에도 안 듦** | {u['count']:,} | {_pct(u['share'])} | {u['likes']:,} |")
            if vn.get("requests"):
                L += ["", f"요청 — 다뤄 주세요·알려 주세요·궁금해요 ({vn.get('requests_total', 0):,}개 중 좋아요 순 15개, 영상마다 2개까지):", ""] + \
                     [f"- 👍{q['likes']:,} [{q['no']}] “{q['text']}”" for q in vn["requests"][:15]]
            if vn.get("questions"):
                L += ["", "물음표 질문 (반문이 섞임 — 좋아요 순 10개):", ""] + [f"- 👍{q['likes']:,} [{q['no']}] “{q['text']}”" for q in vn["questions"][:10]]
    # 1-4. 조회수 상위 (v1.6)
    tw = data.get("views_top") or {}
    if tw.get("threshold") is not None:
        L += ["", f"## 1-4. 조회수 상위 — 올린 날짜·구독자 상관없이 ({len(tw['cases'])}개, 조회수 큰 순 — 최근 트렌드에 비슷한 과거 사례)", "",
              f"경계 = 검색(기간 있는 검색 + 할당량이 남을 때 한 기간 없는 검색)에서 찾은 주제 관련 {tw['min_minutes']:g}분 이상 영상 {tw['pool']:,}개 "
              f"(가장 오래된 {tw['oldest_days']}일 · 1년 넘은 {tw['older_than_year']}개) 중 조회수 상위 {tw['pct']:g}% (**{_n(round(tw['threshold']))}회 이상**). "
              f"자료를 받은 영상 중 넘은 것, {cap_text({'CASES_PER_CHANNEL': tw['per_channel']})} (T# 번호). 1년 넘은 영상 {tw['older_than_year_cases']}개 · 큰 채널 {tw['big_channels']}개 · "
              f"성공 사례에도 든 것 {tw['in_success']}개 · 1-3번에도 든 것 {tw['in_vpd_top']}개. "
              f"글 출처: {' · '.join(f'{k} {v}' for k, v in tw['text_sources'].items()) or '-'} · 댓글 받은/달린 {tw['comments_fetched']:,}/{tw['comments_total']:,}.", "",
              "| T# | 제목 | 채널 | 구독자 | 조회수 | 하루 조회수 | 올린 지 | 길이 | 주제 묶음 | 형식 | 글 출처 | 성공 # | V# |",
              "|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
        for c in tw["cases"]:
            L.append(f"| T{c['tno']} | [{_cell(c['title'], 60)}]({c['url']}) | {_cell(c['channel'], 14)} | {_n(c['subs'])} | {c['views']:,} | "
                     f"{_n(c['views_per_day'])} | {_n(c['age_days'])}일 | {c['minutes']:g}분 | {_cell(c['theme'], 14)} | {_cell(c['format'].split(' (')[0], 14)} | "
                     f"{c['text_source']} | {('#' + str(c['success_no'])) if c['success_no'] else ''} | {('V' + str(c['vno'])) if c.get('vno') else ''} |")
        if tw["missing"]:
            L += ["", f"### 1-4-1. 자료를 받지 않은 조회수 상위 후보 ({tw['missing_total']}개 중 조회수 큰 {len(tw['missing'])}개 — 승인하면 이 묶음에 들어감)", "",
                  "| 제목 | 채널 | 구독자 | 조회수 | 하루 조회수 | 길이 | 업로드 | 주제 묶음 |", "|---|---|---|---|---|---|---|---|"]
            for x in tw["missing"]:
                L.append(f"| [{_cell(x['title'], 60)}](https://www.youtube.com/watch?v={x['id']}) | {_cell(x['channel'], 14)} | {_n(x['subs'])} | "
                         f"{x['views']:,} | {_n(x['views_per_day'])} | {x['minutes']:g}분 | {x['published']} | {_cell(x['theme'], 14)} |")
        tn = tw.get("needs")
        if tn:
            L += ["", f"### 1-4-2. 이 묶음의 시청자 니즈 (시청자 댓글 {tn['viewer_comments']:,}개 — 채널 주인 댓글·도배 {tn.get('spam_excluded', 0):,}개 뺌, 8번과 같은 규칙)", "",
                  "| 갈래 | 댓글 | 비율 | 좋아요 합 |", "|---|---|---|---|"]
            L += [f"| {r['name']} | {r['count']:,} | {_pct(r['share'])} | {r['likes']:,} |" for r in tn["categories"]]
            if tn.get("uncategorized"):
                u = tn["uncategorized"]
                L.append(f"| **어느 갈래에도 안 듦** | {u['count']:,} | {_pct(u['share'])} | {u['likes']:,} |")
            if tn.get("requests"):
                L += ["", f"요청 — 다뤄 주세요·알려 주세요·궁금해요 ({tn.get('requests_total', 0):,}개 중 좋아요 순 15개, 영상마다 2개까지):", ""] + \
                     [f"- 👍{q['likes']:,} [{q['no']}] “{q['text']}”" for q in tn["requests"][:15]]
    # 2. 주제
    L += ["", "## 2. 주제 — 주제 묶음별 성공 비율 (비교 집단)", "",
          f"주제 묶음 = `tag_rules.toml` TAG_THEMES (제목에서 맞는 글자가 가장 긴 묶음, 없으면 태그). 비교 집단 성공 비율 {_pct(src['compare_rate'])} 과 견주어 본다. "
          f"영상 {C['MIN_GROUP']}개 미만은 '표본 적음'.", "",
          "| 주제 묶음 | 영상 | 성공 | 성공 비율 | 성공 사례 몫 | 배수 중앙값 | 조회수 중앙값 | 성공 사례 # |", "|---|---|---|---|---|---|---|---|"]
    for r in data["themes"]:
        L.append(f"| {r['theme']}{' (표본 적음)' if r['small_sample'] else ''} | {r['n']} | {r['success']} | {_pct(r['rate'])} | "
                 f"{_share_txt(r.get('success_share'), r.get('w_success_share'))} | {_n(r['ratio_median'])} | "
                 f"{_n(r['views_median'])} | {', '.join(map(str, r['success_cases'])) or '-'} |")
    # 2-2. 형식(포맷)
    L += ["", "## 2-2. 형식(포맷) — 어떤 모양의 영상인가 (제목·채널 이름·태그 낱말로 나눔)", "",
          "형식 규칙 = `analysis_rules.toml` [format] (위에서부터 먼저 맞는 것 하나, 낱말 규칙이라 거칠다). "
          "**성공 사례 몫**은 성공 사례 중 그 형식 비율, **시장 지수**는 3번과 같은 수요 몫 ÷ 공급 몫 (1보다 크면 영상 하나가 평균보다 많이 봄), "
          "**같은 채널**은 1-2번의 잘된 영상 중 비율 vs 평소 영상 중 비율. 원인이 아니라 묶음이다.", "",
          "| 형식 | 비교 집단 영상 (성공 비율) | 배수 중앙값 | 성공 사례 몫 (#) | 시장 영상 · 지수 | 같은 채널 잘된 vs 평소 |", "|---|---|---|---|---|---|"]
    for r in data.get("formats") or []:
        nos = r["success_cases"]
        L.append(f"| {r['format']}{' (표본 적음)' if r['small_sample'] else ''} | {_rate_txt(r)} | {_n(r['ratio_median'])} | "
                 f"{_share_txt(r['success_share'], r.get('w_success_share'))} ({', '.join(map(str, nos[:12])) + (' …' if len(nos) > 12 else '') if nos else '-'}) | "
                 f"{r['market_videos']} · {_n(r['market_index']) if r['market_index'] is not None else '–'}{' (표본 적음)' if r['market_videos'] and r['market_small'] else ''} | "
                 f"{_pct(r['baseline_hits'])} vs {_pct(r['baseline_normal'])} |")
    if not data.get("formats"):
        L.append("(자료 없음)")
    # 3. 수요와 공급
    mk = data["market"]
    L += ["", "## 3. 수요와 공급 — 찾는 사람에 비해 영상이 적은 곳", "",
          f"### 3-1. 주제 묶음별 (최근 {mk['days']}일 영상 {mk['videos']}개 — 채널 크기 상관없음)", "",
          "수요 몫 = 그 묶음 영상들의 하루 조회수 합 ÷ 전체, 공급 몫 = 영상 수 ÷ 전체. **지수 = 수요 몫 ÷ 공급 몫** — 1 보다 크면 영상 하나가 평균보다 "
          "많이 보임(공급이 모자라 보임), 작으면 영상이 넘침. 작은 채널 성공 비율 = 2번 표. 시청자 질문 = 사례 댓글 중 그 묶음 낱말이 든 질문·요청.", "",
          "| 주제 묶음 | 영상(공급) | 채널 | 수요 몫 | 공급 몫 | 지수 | 영상당 하루 조회수 중앙값 | 작은 채널 성공 비율 | 시청자 질문 |",
          "|---|---|---|---|---|---|---|---|---|"]
    for r in mk["themes"]:
        L.append(f"| {r['theme']}{' (표본 적음)' if r['small_sample'] else ''} | {r['videos']} | {r['channels']} | {_pct(r['demand_share'])} | "
                 f"{_pct(r['supply_share'])} | **{_n(r['index'])}** | {_n(r['vpd_median'])} | {_pct(r['small_success_rate'])} | {r['questions']} |")
    L += ["", "### 3-2. 검색어별 (탐색·검색 캐시 — 검색어마다 조회수 순 상위 결과)", "",
          "결과 수 = YouTube 가 알려 준 그 기간 영상 수 추정(공급). 영상당 하루 조회수 = 상위 결과 하루 조회수 합 ÷ 결과 수 (클수록 영상에 비해 찾는 사람이 많음). "
          "큰 채널 비율 = 상위 결과 중 구독자 5만 넘는 채널 (클수록 들어가기 어려움). **작은 채널이 뚫은 비율** = 상위 결과 중 작은 채널(5만 이하)의 "
          "성공 영상(×3·1만) 비율 — 클수록 새 채널도 상위에 들 수 있음. 지금 검색어(keywords.txt)가 먼저, 예전 검색어는 '(예전)'.", "",
          "| 검색어 | 기간(일) | 본 영상 | 결과 수(공급) | 최근 30일 | 조회수 중앙값 | 하루 조회수 중앙값 | 영상당 하루 조회수 | 큰 채널 비율 | 작은 채널이 뚫은 비율 |",
          "|---|---|---|---|---|---|---|---|---|---|"]
    for r in mk["keywords"][:40]:
        L.append(f"| {_cell(r['q'], 24)}{'' if r['current'] else ' (예전)'} | {r['days'] or '–'} | {r['found']} | {_n(r['total'])} | {r['recent30']} | "
                 f"{_n(r['views_median'])} | {_n(r['vpd_median'])} | {_n(r['vpd_per_video'])} | {_pct(r['big_share'])} | "
                 f"{_pct(r['small_hit_share'])} ({r['small_success']}개) |")
    if mk["keywords_total"] > 40:
        L.append(f"| … 나머지 {mk['keywords_total'] - 40}개는 analysis.json |  |  |  |  |  |  |  |  |  |")
    L += ["", "### 3-3. 사람들이 찾는 말 (YouTube 자동완성) 중 최근 영상이 적은 말", "",
          "수요 점수 = 검색어를 넣었을 때 자동완성에 앞쪽에 나올수록·여러 검색어에서 나올수록 큼. 최근 영상 = 우리가 본 최근 영상 중 제목에 그 말의 낱말이 다 든 수. "
          "틈 = 수요 점수 ÷ (1 + 최근 영상). **공급 확인** = 웹 화면 [공급 확인]으로 그 말을 직접 검색한 결과 (최근 90일 결과 수·상위 영상).", "",
          "| 말 | 수요 점수 | 나온 검색어 | 최근 영상(우리가 본) | 틈 | 공급 확인: 결과 수 | 영상당 하루 조회수 | 작은 채널 비율 | 최근 30일 |",
          "|---|---|---|---|---|---|---|---|---|"]
    for r in mk["autocomplete"]:
        v = r["verified"] or {}
        L.append(f"| {_cell(r['phrase'], 30)} | {r['score']} | {_cell(', '.join(r['seeds']), 30)} | {r['pool_recent']} | {r['gap']} | "
                 f"{_n(v.get('total')) if v else '확인 전'} | {_n(v.get('vpd_per_video')) if v else ''} | {_pct(v.get('small_share')) if v else ''} | "
                 f"{v.get('recent30', '') if v else ''} |")
    if not mk["autocomplete"]:
        L.append("| (자동완성 자료 없음 — 웹 화면 탐색 때 받음) |  |  |  |  |  |  |  |  |")
    qs = [r for r in mk["themes"] if r["top_questions"]]
    if qs:
        L += ["", "### 3-4. 주제 묶음별 시청자 질문 (사례 댓글 — 좋아요 순)", ""]
        for r in sorted(qs, key=lambda r: -r["questions"]):
            L.append(f"- **{r['theme']}** ({r['questions']}개): " + " / ".join(f"👍{q['likes']} “{_cell(q['text'], 110)}”" for q in r["top_questions"]))
    # 4. 제목
    L += ["", "## 4. 제목", "", "### 4-1. 제목 특징별 성공 비율 (비교 집단: 있음 vs 없음)", "",
          f"'눈에 띔' = 차이 {C['NOTABLE_DIFF']:.0%}p 이상 · 양쪽 {C['MIN_GROUP']}개 이상 (원인이 아니라 표시). 마지막 열 = 성공 사례 중 그 특징이 있는 비율.", "",
          "| 제목 특징 | 있음 (성공 비율) | 없음 (성공 비율) | 차이 | 표시 | 성공 사례 중 |", "|---|---|---|---|---|---|"]
    for r in data["title_features"]:
        mark = "**눈에 띔**" if r["notable"] else ("표본 적음" if r["small_sample"] else "")
        diff = f"{r['diff'] * 100:+.0f}%p" if r["diff"] is not None else "–"
        L.append(f"| {_cell(r['feature'], 50)} | {_rate_txt(r['with'])} | {_rate_txt(r['without'])} | {diff} | {mark} | "
                 f"{_share_txt(r['success_case_share'], r.get('w_success_case_share'))} |")
    L += ["", "### 4-2. 제목 낱말 (비교 집단 제목에 자주 나온 낱말 — 조사를 거칠게 뗌)", "",
          "| 낱말 | 있음 (성공 비율) | 없음 (성공 비율) | 차이 | 표시 |", "|---|---|---|---|---|"]
    for r in data["title_words_up"] + data["title_words_down"]:
        mark = "**눈에 띔**" if r["notable"] else ("표본 적음" if r["small_sample"] else "")
        L.append(f"| {_cell(r['word'], 20)} | {_rate_txt(r['with'])} | {_rate_txt(r['without'])} | {r['diff'] * 100:+.0f}%p | {mark} |")
    L += ["", "### 4-3. 제목 길이", "", "| 길이 | 영상 (성공 비율) |", "|---|---|"]
    L += [f"| {r['label']} | {_rate_txt(r)} |" for r in data["title_length"]]
    L += ["", "성공 사례 제목 전부는 1번 표 (#순)."]
    # 5. 썸네일
    L += ["", "## 5. 썸네일", "",
          "글자·얼굴·색·구도는 자동으로 뽑지 않는다 — **이미지를 직접 보고** 판단한다 (번호 = 1번 표의 #).", ""]
    for name, a, b in data.get("thumb_pages") or []:
        L += [f"성공 사례 #{a}–#{b}:", "", f"![성공 사례 썸네일 #{a}-#{b}]({name})", ""]
    for name, a, b in data.get("pair_pages") or []:
        L += [f"같은 채널 짝 — 줄마다 [성공 사례 #n · 같은 채널 평소 영상 #n-a · #n-b] ({a} … {b}):", "", f"![같은 채널 썸네일 짝]({name})", ""]
    if (Path(out) / "analysis_thumbs_others.jpg").is_file():
        L += ["비교 — 자료를 받았지만 성공 기준 밖 (조회수 큰 순, 번호는 `analysis.json` 의 others 순서):", "", "![비교 썸네일](analysis_thumbs_others.jpg)", ""]
    # 5. 구성
    st = data["structure"]
    L += ["## 6. 길이·내용 구성", "", "### 6-1. 길이별 성공 비율 (비교 집단)", "", "| 길이 | 영상 (성공 비율) | 성공 사례 |", "|---|---|---|"]
    L += [f"| {r['label']} | {_rate_txt(r)} | {r['success_cases']} |" for r in data["minutes"]]
    L += ["", "### 6-2. 채널 크기별 성공 비율 (참고 — 구독자가 적을수록 배수가 커지기 쉬움)", "", "| 구독자 | 영상 (성공 비율) |", "|---|---|"]
    L += [f"| {r['label']} | {_rate_txt(r)} |" for r in data["subs"]]
    L += ["", "### 6-3. 성공 사례의 구성", "",
          f"- 길이 중앙값: 성공 사례 {_n(st['minutes_median_success'])}분 · 비교 집단의 나머지 {_n(st['minutes_median_compare_others'])}분",
          f"- 타임라인(챕터) 있는 성공 사례: {_pct(st['chapters_share'])} (챕터 수 중앙값 {_n(st['chapters_count_median'])})",
          f"- 대본이 있는 성공 사례: {st['transcripts']}개 — 말 속도 중앙값 {_n(st['syl_per_sec_median'])} 음절/초, 첫 1분 음절 중앙값 {_n(st['first60_syl_median'])}"
          + ("" if st["transcripts"] else " (대본이 없어 도입부·흐름은 아직 셀 수 없음)"),
          "- 도입부(첫 20초 첫 문장) 유형: " + (" · ".join(f"{k} {v}" for k, v in (st.get("hook_types") or {}).items()) or "대본 없음 — 아직 셀 수 없음"),
          "- 사례마다의 챕터·도입부(첫 20초)·첫 1분·90초마다 흐름은 9번."]
    eg = data["engagement"]
    L += ["", "### 6-4. 참여율 (비교 집단, 중앙값)", "", "| | 영상 | 조회수 1,000회당 좋아요 | 조회수 1,000회당 댓글 |", "|---|---|---|---|",
          f"| 성공 | {eg['success']['n']} | {_n(eg['success']['likes_per_1k'])} | {_n(eg['success']['comments_per_1k'])} |",
          f"| 나머지 | {eg['others']['n']} | {_n(eg['others']['likes_per_1k'])} | {_n(eg['others']['comments_per_1k'])} |"]
    # 7. 구독자 — 빨리 크는 채널
    gr = data["growth"]
    L += ["", "## 7. 구독자 — 빨리 크는 작은 채널", "",
          "YouTube API 는 영상별 구독 증가를 주지 않는다 → 채널 단위로 본다. 개설 24개월 안·구독자 1,000 이상 채널을 **월 구독자 증가(구독자 ÷ 개설 뒤 달 수)** 순으로. "
          "최근 하루 증가 = 받을 때마다 남긴 구독자 기록 (3일 넘게 벌어져야 나옴). 주로 다룬 주제 = 우리가 본 그 채널 영상의 주제 묶음. "
          "**기관·브랜드?** = 채널 이름에 운용사 ETF 상표·증권·은행·공식·방송 같은 말 (`analysis_rules.toml` [growth] BRAND_HINT) — 광고비로 큰 채널일 수 있어 개인 채널과 따로 보라.", "",
          "| 채널 | 기관·브랜드? | 개설 | 구독자 | 월 구독자 증가 | 최근 하루 증가 | 영상 수 | 월 업로드 | 길이 중앙값 | 주로 다룬 주제 | 대표 영상 (하루 조회수 큰 것) |",
          "|---|---|---|---|---|---|---|---|---|---|---|"]
    for r in gr["fast"]:
        b = r["best"]
        L.append(f"| {_cell(r['channel'], 16)} | {('예(' + r['brand_hint'] + ')') if r.get('brand_hint') else ''} | {r['created']} | {r['subs']:,} | {r['subs_per_month']:,} | {_n(r['subs_per_day_recent'])} | {_n(r['videos'])} | "
                 f"{_n(r['uploads_per_month'])} | {_n(r['minutes_median'])}분 | {_cell(', '.join(r['themes']), 24)} | "
                 f"[{_cell(b['title'], 40)}](https://www.youtube.com/watch?v={b['id']}) {b['views']:,}회 |")
    if not gr["fast"]:
        L.append("| (자료 없음 — 한계 참고) |  |  |  |  |  |  |  |  |  |  |")
    # 6. 니즈
    nd = data["needs"]
    L += ["", f"## 8. 시청자 니즈 (성공 사례 {len(success)}개의 시청자 댓글 {nd['viewer_comments']:,}개 — 채널 주인 댓글·도배 댓글 {nd.get('spam_excluded', 0):,}개 뺌)", "",
          "갈래는 낱말 규칙 (한 댓글이 여러 갈래). '더 알고 싶은 것'은 ① **요청**(다뤄 주세요·알려 주세요·궁금해요 — 다음 영상 주제 후보, 아래 8-1) 과 "
          "② 물음표 질문(반문이 섞임, 8-2) 으로 나눠 인용한다. " + "**어느 갈래에도 안 듦** 줄을 같이 볼 것 — 갈래 비율은 낱말 규칙에 걸린 몫이다. 모든 댓글(승인 영상 전부)에 유형 하나를 붙인 분포는 "
          "`comment_types.md` (사람이 분류한 표본 1,100개 + 규칙 — 2번이 가장 믿을 숫자).", "",
          "| 갈래 | 댓글 | 비율 | 좋아요 합 |", "|---|---|---|---|"]
    L += [f"| {r['name']} | {r['count']:,} | {_pct(r['share'])} | {r['likes']:,} |" for r in nd["categories"]]
    if nd.get("uncategorized"):                               # v1.5.1
        u = nd["uncategorized"]
        L.append(f"| **어느 갈래에도 안 듦** | {u['count']:,} | {_pct(u['share'])} | {u['likes']:,} |")
    for cat, qs in nd["top"].items():
        if qs:
            L += ["", f"### {cat} — 좋아요 많은 댓글", ""] + [f"- 👍{q['likes']:,} [#{q['no']}] “{q['text']}”" for q in qs]
    if nd.get("requests"):
        L += ["", f"### 8-1. 더 알고 싶은 것 ① 요청 — 다뤄 주세요·알려 주세요·궁금해요 ({nd.get('requests_total', 0):,}개 중 좋아요 순, 영상마다 2개까지)", ""] + \
             [f"- 👍{q['likes']:,} [#{q['no']}] “{q['text']}”" for q in nd["requests"]]
    if nd["questions"]:
        L += ["", "### 8-2. 더 알고 싶은 것 ② 물음표 질문 (반문이 섞임 — 좋아요 순, 최상위 댓글)", ""] + [f"- 👍{q['likes']:,} [#{q['no']}] “{q['text']}”" for q in nd["questions"]]
    if nd["complaints"]:
        L += ["", "### 8-3. 아쉬운 점 — 영상에 대한 비판 (좋아요 순, 답글 포함)", ""] + [f"- 👍{q['likes']:,} [#{q['no']}]{' (답글)' if q['reply'] else ''} “{q['text']}”"
                                                                       for q in nd["complaints"]]
    per = 40
    cases = data["success_cases"]
    pages = [(f"analysis_cases_{k // per + 1:02d}.md", cases[k:k + per]) for k in range(0, len(cases), per)]
    L += ["", "## 9. 사례별 자세히 (따로 — 40개씩)", "",
          "사례마다 챕터·설명 앞부분·대본(첫 20초·첫 1분·90초마다 흐름)·같은 채널 평소 영상·댓글 갈래와 인용 (같은 # 번호):", ""]
    L += [f"- `{name}` — #{chunk[0]['no']}–#{chunk[-1]['no']}" for name, chunk in pages]
    _write_atomic(Path(out) / "analysis.md", "\n".join(L) + "\n")
    keep = {name for name, _ in pages}
    for f in list(Path(out).glob("analysis_cases*.md")):
        if f.name not in keep:
            f.unlink()                                               # 지난번 쪽·v1.0 한 파일이 남아 어긋나지 않게
    for name, chunk in pages:
        write_cases_page(out, data, name, chunk)


def write_cases_page(out, data, name, chunk):
    """9. 사례별 (v1.1: 따로·40개씩 — 한 파일 620KB 는 AI 가 다 읽기 어려웠음)."""
    L = [f"# {data['name']} — 성공 사례 분석: 사례별 자세히 #{chunk[0]['no']}–#{chunk[-1]['no']}", "",
         f"`analysis.md` 의 9번 (같은 # 번호). 자동 생성 — `tools/success_analysis.py` {VERSION} ({data['generated'][:16].replace('T', ' ')} UTC). "
         "※ 연구·교육용 — 투자 권유가 아님.", ""]
    for c in chunk:
        L += [f"### {c['no']}. {_cell(c['title'], 90)}", "",
              f"- {c['url']} · {c['channel']} · 구독자 {_n(c['subs'])} · 조회수 {c['views']:,} (×{_n(c['ratio'])}, 하루 {_n(c['views_per_day'])}) · "
              f"좋아요 {c['likes']:,} ({c['like_rate']:.1%}) · {c['minutes']:g}분 · {c['published']} · 주제 묶음 {c['theme']} · 형식 {c.get('format') or FORMAT_OTHER} · 폴더 `{c['folder']}` ({c['kind']})"]
        if c["thumbnail"]:
            L.append(f'- 썸네일: <img src="{c["thumbnail"]}" width="320">')
        if c["chapters"]:
            L.append("- 챕터: " + " · ".join(f"{ch['start'] // 60}:{ch['start'] % 60:02d} {_cell(ch['title'], 30)}" for ch in c["chapters"][:20]))
        if c["description"]:
            L.append(f"- 설명 앞부분: {_cell(c['description'], 300)}")
        if c.get("channel_ratio") is not None:
            L.append(f"- 같은 채널 평소 대비 ×{_n(c['channel_ratio'])} (채널 최근 롱폼 중앙값 {c['channel_median']:,}회) · 평소 영상: "
                     + " / ".join(f"{_cell(x['title'], 50)} ({x['views']:,}회)" for x in c["normal_pairs"]))
        if c["text_source"] not in ("설명", "없음"):
            L.append(f"- 대본 ({c['text_source']}, {_n(c['syl_per_sec'])} 음절/초){' — 앞부분만, 흐름은 그 안까지' if c.get('partial_sec') else ''} "
                     f"첫 20초: “{_cell(c['hook20'], 300)}”"
                     + (f" — 도입부 유형: {', '.join(c['hook_types'])}" if c.get("hook_types") else ""))
            L.append(f"- 첫 1분: “{_cell(c['first60'], 400)}”")
            if c["outline"]:
                L.append("- 흐름 (90초마다 첫 문장): " + " → ".join(f"{o['t'] // 60}:{o['t'] % 60:02d} {_cell(o['text'], 40)}" for o in c["outline"]))
        else:
            L.append(f"- 대본 없음 ({c['text_source']}) — 음성인식이 끝나면 도입부·흐름이 들어감")
        L.append(f"- 댓글 {c['comments_fetched']:,}/{c['comments_total']:,}{'' if c['comments_complete'] else ' (다 받지 못함)'}: "
                 + " · ".join(f"{k.split(' (')[0]} {v}" for k, v in c["needs"].items()))
        for cat, qs in c["need_quotes"].items():
            for q in qs:
                L.append(f"  - {cat.split(' (')[0]} 👍{q['likes']:,} “{_cell(q['text'], 150)}”")
        L.append("")
    _write_atomic(Path(out) / name, "\n".join(L) + "\n")


def write_compare_csv(out, rows):
    cols = ["id", "title", "channel", "subs", "views", "ratio", "minutes", "age_days", "published", "theme", "success", "in_compare", "has_case", "exclude"]
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(cols)
    for x in sorted(rows, key=lambda x: (not x["in_compare"], -(x["ratio"] or 0))):
        w.writerow([x["id"], x["title"], x["channel"], x["subs"], x["views"], x["ratio"], x["minutes"], x["age_days"],
                    x["published"].date().isoformat() if x["published"] else "", x["theme"], x["success"], x["in_compare"], x["has_case"], x["exclude"]])
    _write_atomic(Path(out) / "compare.csv", "﻿" + buf.getvalue())


def fetch_pair_thumbs(out, pairs, limit=40):
    """같은 채널 평소 영상 썸네일 받기 (v1.1 — i.ytimg.com, 할당량 0, .cache/thumbs/<영상ID>.jpg 에 남겨 다시 받지 않음). → 받은 수"""
    d = Path(out) / ".cache" / "thumbs"
    got = 0
    for pr in pairs:
        for x in pr["normal"]:
            if x.get("thumb") or got >= limit:
                continue
            f = d / f"{x['id']}.jpg"
            try:
                d.mkdir(parents=True, exist_ok=True)
                req = orr.urllib.request.Request(f"https://i.ytimg.com/vi/{x['id']}/hqdefault.jpg", headers={"User-Agent": "Mozilla/5.0"})
                with orr.urllib.request.urlopen(req, timeout=10) as r:
                    data = r.read()
                if data:
                    f.write_bytes(data)
                    x["thumb"] = f".cache/thumbs/{x['id']}.jpg"
                    got += 1
            except Exception as e:
                log("THUMBS", logging.WARNING, id=x["id"], note="같은 채널 평소 영상 썸네일 못 받음 — 다음에 다시", error=f"{type(e).__name__}"[:40])
    return got


def run(topic, now=None, root=None, fetch_thumbs=True):
    root = Path(root or ROOT)
    now = now or datetime.now(timezone.utc)
    out = root / topic / "result" / "outliers"
    cfg = _toml(root / topic / "analyzer_config.toml")
    name = (cfg.get("topic") or {}).get("TOPIC") or cfg.get("TOPIC") or topic
    rules, rel, themes = load_rules(root, topic), load_rel(root, topic), load_themes(root, topic)
    cache_infos, cache_subs = load_cache(out)
    cases = load_cases(out, cache_infos, cache_subs, now)
    log("START", topic=topic, cases=len(cases), cache_videos=len(cache_infos), cache_channels=len(cache_subs), rules=rules["file"],
        themes=len(themes), relevance_terms=len(rel["strong"]), tool=f"success_analysis.py {VERSION}")
    market_caches = load_market_caches(out)
    uploads = load_uploads(out)
    alltime = load_alltime_ids(out / ".cache") - {i for d in market_caches[0] for i in (d.get("ids") or [])}
    data, success, group, rows_all, cases = analyze(topic, name, cases, cache_infos, cache_subs, rules, rel, themes, now, market_caches, uploads,
                                                    alltime_ids=alltime)
    out.mkdir(parents=True, exist_ok=True)
    pages = paged_sheets([(c["no"], out / c["thumb"] if c["thumb"] else None) for c in success], out, "analysis_thumbs")
    data["thumb_pages"] = pages
    if fetch_thumbs:
        fetch_pair_thumbs(out, data["baseline"]["pairs"])
    pair_items = []
    for pr in data["baseline"]["pairs"]:
        pair_items += [(pr["no"], out / pr["thumb"] if pr["thumb"] else None)] + \
                      [(f"#{pr['no']}-{'ab'[k]}", out / x["thumb"] if x.get("thumb") else None) for k, x in enumerate((pr["normal"] + [{}, {}])[:2])]
    data["pair_pages"] = paged_sheets(pair_items, out, "analysis_thumbs_pairs", per=30, cols=3)
    legacy = out / "analysis_thumbs.jpg"
    if legacy.is_file():
        legacy.unlink()                                              # v1.0 한 장짜리 (이제 여러 장)
    n1 = sum(1 for c in success if c["thumb"])
    per_ch, others = Counter(), []
    for c in sorted((c for c in cases if c["thumb"] and not any(c is s for s in success)), key=lambda c: -c["views"]):
        if per_ch[c["channel_id"] or c["channel"]] < 2 and len(others) < 24:      # 채널당 2개 — 한 채널이 비교 장을 덮지 않게
            per_ch[c["channel_id"] or c["channel"]] += 1
            others.append(c)
    n2 = contact_sheet([(k, out / c["thumb"]) for k, c in enumerate(others, 1)], out / "analysis_thumbs_others.jpg")
    if not n2 and (out / "analysis_thumbs_others.jpg").is_file():
        (out / "analysis_thumbs_others.jpg").unlink()               # 지난번 장이 남아 지금 자료와 어긋나지 않게
    data["others"] = [{"k": k, "id": c["id"], "title": c["title"], "views": c["views"], "ratio": c["ratio"], "why_not": c["exclude"] or "성공 기준 밖"}
                      for k, c in enumerate(others, 1)]
    log("THUMBS", success=n1, pages=len(pages), pair_pages=len(data["pair_pages"]), others=n2)
    write_md(out, data, success)
    _write_atomic(out / "analysis.json", json.dumps(data, ensure_ascii=False, indent=1, default=str))
    write_compare_csv(out, rows_all)                                   # 뺀 영상도 까닭(exclude)과 함께 — 다시 셀 수 있게
    log("WRITE", file=str(out / "analysis.md"), success=len(success), compare=len(group), missing=data["missing_success_total"])
    log("DONE", topic=topic, success=len(success), compare_rate=data["sources"]["compare_rate"],
        text_sources=",".join(f"{k}:{v}" for k, v in data["sources"]["success_text_sources"].items()) or "-")
    return data


def main(argv=None):
    ap = argparse.ArgumentParser(description="성공 사례 분석 — 주제·제목·썸네일·구성·시청자 니즈 (AI 가 지시사항을 만들 재료, 할당량 0)")
    ap.add_argument("topic")
    ap.add_argument("--log-level", default="INFO", choices=["DEBUG", "INFO", "WARNING"])
    a = ap.parse_args(argv)
    logging.basicConfig(level=getattr(logging, a.log_level), format="%(message)s", stream=sys.stdout)
    run(a.topic)
    return 0


if __name__ == "__main__":
    sys.exit(main())
