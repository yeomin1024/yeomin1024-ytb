# 대본 전 다섯 가지 — soxl-hoebok-2026-12-01

VERSION: v1.0 — 2026-12-01 — 최초 (`stock/guides/timely_script.md` 1번 · 사용자 지시 "…결론을 현재는 변동성 장세이니 … 레버리지 관련은 하지 않는게 좋다 … 대본 써서 파일로 알려줘봐").
※ 연구·교육용 — 투자 권유가 아님. 숫자 = `calc/recovery_cases.py` v1.6 출력 (`calc/recovery_cases.md`) · 마감 기준일 2026-11-30 (미국 종가) · 웹 자료는 출처가 공식(연준·회사 IR)이거나 2곳 넘게 같은 것만 대본에 씀.

## 1. 다가오는 일정 (미국 시간)

| 날짜 | 무엇 | 확실한 정도 | 출처 | 대본 |
|---|---|---|---|---|
| 12-08~09 | 연준 금리 결정 회의 (결정 12-09 14:00 ET · 경제 전망 함께) | 공식 달력 (직전 회의에서 확정되는 '잠정' 날짜) · 다른 달력 하나는 9~10일로 적음 → 연준 원문을 따름 | [federalreserve.gov 2026-12](https://www.federalreserve.gov/newsevents/2026-december.htm) · [FOMC 달력](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) | 씀 (12월 9일) |
| 12-09 장 마감 뒤 | 브로드컴 4분기 실적 | 회사 공식 발표 (11-09) | [Broadcom IR](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announce-fourth-quarter-and-fiscal-year-2026) · [finviz](https://finviz.com/news/418980/broadcom-inc-to-announce-fourth-quarter-and-fiscal-year-2026-financial-results-on-wednesday-december-9-2026) | 씀 |
| 12-16 (추정) | 마이크론 1분기 실적 | 추정 달력 하나뿐 · 회사 미확정 | [days.to](https://days.to/micron-earnings) | 안 씀 |

- ⚠ 시기 줄: 영상이 12월 9일 뒤에 공개되면 3장 '12월 9일' 두 문장을 고치거나 뺀다 (`timely_script.md` 5번).

## 2. 전문가 의견 (양쪽)

| 누가 | 무엇 | 날짜 | 확실한 정도 | 출처 | 대본 |
|---|---|---|---|---|---|
| 골드만삭스 | 매도가 지나쳤다 · 다만 연말 전 반도체를 끌어올릴 계기는 적다 | 2026-11-12 | 2차 기사 | [thewealthadvisor](https://www.thewealthadvisor.com/article/goldman-sachs-says-chip-stock-selloff-has-gone-too-far-here-are-its-three-favorites) | 안 씀 |
| 캔터 피츠제럴드 | 사이클 중간의 조정 | 날짜 불분명 | 2차 | [webull](https://www.webull.com/news/15894296728956928) | 안 씀 |
| 레이먼드 제임스 | 반도체가 잘되는 곳·안 되는 곳으로 갈림 | 날짜 불분명 | 2차 | [stocktwits](https://stocktwits.com/news-articles/markets/equity/tsm-mu-stocks-look-much-more-compelling-than-the-chip-index/cNGuNKiR9JI) | 안 씀 |
| 댄 아이브스 | 대형 기술 회사 설비 투자 내년 1조 달러 넘음 · 2028년엔 증가가 느려질 것 | 11월 초 | 2차 | [fxstreet](https://www.fxstreet.com/news/did-the-ai-bubble-just-burst-semiconductor-index-sees-worst-sell-off-since-covid-202611051926) | 안 씀 |

- 안 쓴 까닭: 이 편은 '어디로 갈까'가 아니라 '3배 상품이 출렁임에 깎이는 구조' — 전망은 결론에 쓰지 않음. 양쪽 의견이 갈린다는 것만 확인.

## 3. 호재와 악재 (최근 2~3주)

| | 무엇 | 날짜 | 출처 | 대본 |
|---|---|---|---|---|
| 악재 | 반도체 지수 하루 −12.25% (종가 9,011.14) — 기록상 두 번째 큰 하루 하락 · 2020-03-16 뒤 가장 큼 · 까닭으로 AI 설비 투자 정점 걱정 · 중간선거 뒤 데이터 센터 불확실 | 11-05 | [24/7 Wall St](https://247wallst.com/investing/2026/11/06/chip-stocks-just-had-their-second-worst-day-on-record/) · [fxstreet](https://www.fxstreet.com/news/did-the-ai-bubble-just-burst-semiconductor-index-sees-worst-sell-off-since-covid-202611051926) · [grafa](https://grafa.com/en/news/united-states/us-semiconductor-stocks-selloff-ai-trade-unwind-november-2026) | 숫자만 (calc −12.2%) · 까닭은 안 씀 |
| 악재 | 11-20 반도체 지수 −10.7% · SOXL −31.8% | 11-20 | calc | 씀 |
| 호재 | 11-23 반도체 지수 +14.0% · SOXL +39.9% (반등) — 까닭 원문 확인 못 함 | 11-23 | calc | 숫자만 |

## 4. 기술적 지표 (calc v1.6 · 2026-11-30)

- 반도체 지수: 1년 최고가(06-22) 대비 −35.5% · 고점까지 ×1.55 · 200일 평균 대비 −13.8% · 상대강도지수(14일) 45
- SOXL: 1년 최고가(06-22 300.57) 대비 −86.8% · 고점까지 ×7.59 (+659%) · 200일 평균 대비 −67.8% · 상대강도지수 39
- SPY: 1년 최고가(10-06 779.09) 대비 −5.9% · 본전 +6.3% · 200일 평균 대비 +0.2% · 상대강도지수 43
- 공포 지수(VIX) 21.96 (`stock/result/next_topic/market/VIX.csv`)
- 반도체 지수 변동성(연율): 최근 20거래일 96% · 60거래일 66% · 하루 ±3% 넘은 날 최근 20거래일 12일 · 올해 72일 (2022년 73일 다음)

## 5. 과거 사례 (조건을 먼저 정하고 전부 — calc v1.6)

- 지수가 1년(252거래일) 동안 ±10% 안이었던 구간 전부 968개 → 변동성 세 갈래(구간 수 같게): 낮음(연 21~25%) SOXL 가운데 −11.9% · 손실 74% / 중간 −21.3% · 91% / 높음(연 31~46%) −41.9% · 100%. 하루 ±3% 날: 낮음 20거래일마다 0.9일 · 높음 3.4일.
- 해마다 전부 (2010~2026): 지수 +30% 넘은 다 찬 해 8번 — SOXL > 지수×3 다섯 번 (2013·2016·2017·2019·2023 · 하루 ±3% 날 3~24일) · 못 미침 세 번 (2020·2021·2025 · 32~49일). 지수가 올랐는데 SOXL 손실: 2024 (지수 +19.3% · SOXL −12.3% · 42일) · 2026 1~11월 (+33.3% · −5.7% · 72일).
- 같은 지수 높이: 04-16 → 11-30 지수 +1.2% · SOXL −55.2% · 1년 안 지수가 지금 ±1.5% 였던 날 넷 (04-16 −55.2% · 04-17 −58.2% · 11-06 −13.9% · 11-19 −12.6%).
- 상한: 하루 1+3r ≤ (1+r)³ → 기간 SOXL 배수 ≤ 지수 배수³ (수수료 전) → 지수가 6월 고점까지 +55% 올라도 SOXL 많아야 +273% (= 147.61달러 · 고점 대비 −50.9%).
- ±10% 되풀이 예 (계산 예시 — 실제 자료 아님): 100만 원 이틀 1배 99만 · 3배 91만 · 열 번 1배 −9.6% · 3배 −61.1%.

## 한계

- 계산 지수 = 필라델피아 반도체 지수 ^SOX — SOXL 공식 기준 지수와 다름 (하루 차이 표준편차 0.52%p).
- 2010 은 3월 11일(SOXL 첫날)부터 · 2026 은 11월 30일까지 — 한 해가 다 차지 않음.
- 해마다 표는 16년 — 반도체가 크게 오른 시기가 많음 · '30% 넘게 오른 해' 8번은 표본이 작음.
- 수수료·환율·세금·분배금 재투자 차이는 뺌 (수정 종가 = 분배금 포함).

## 설명란에 꼭 (업로드 시트 때 하나씩 지움)

- [ ] 숫자 기준: 미국 달러 · 2026-11-30 종가 (수정 종가) · Yahoo Finance
- [ ] 계산 지수 = 필라델피아 반도체 지수 (SOXL 이 따르는 지수와 다름)
- [ ] 659% = 2026-06-22 고점에 산 경우 · SPY 6.3% = 2026-10-06 고점 기준
- [ ] '1년 제자리' = 252거래일 동안 지수 ±10% 안 · '한 달' = 20거래일
- [ ] ±10% 되풀이는 계산 예시
- [ ] 수수료·환율·세금 뺌
- [ ] 12월 9일 일정 출처 (연준 · 브로드컴)
- [ ] 반도체 지수 = 필라델피아 반도체 지수 (SOXL 기준 지수와 거의 같이 움직이나 같지 않음 — 하루 숫자가 정확히 3배가 아닌 날 있음)
- [ ] '1년 제자리' 구간은 날마다 시작하는 1년을 겹쳐 셈 (서로 다른 해로는 몇 해뿐) · '한 달 12일 이상' 5번은 겹치지 않게 셈
- [ ] 원화 투자자는 환율 손익이 더해짐 (숫자는 달러)
- [ ] 운용 보수·3배 비용은 따로 빠짐
- [ ] 투자 권유 아님
