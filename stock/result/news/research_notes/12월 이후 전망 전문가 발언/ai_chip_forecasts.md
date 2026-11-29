# AI·반도체 — 12월 이후(2026-12 ~ 2028) 전망: 경영진·반도체 애널리스트·조사 기관이 말한 숫자와 근거

> 조사 조건·읽는 법 (먼저 읽기)
> - 조사일 2026-11-29(일). 마지막 미국 장 = 11-27(금, 반일장) · SOX 9,186.71 · 엔비디아 $150.49. 이 기간은 학습 자료에 없어서 **열어 본 페이지와 검색 요약에 나온 것만** 적었다(기억으로 채운 것 없음).
> - 확실한 정도 표시
>   - **✅1차** = 회사 SEC 공시·보도자료 원문을 직접 열어 확인(엔비디아 11-17 8-K, 메타 10-21 8-K, Dell 11-24 보도자료).
>   - **✅기사** = 직접 연 기사 페이지에 그 숫자·인용문이 **글자 그대로** 있음(Stocktwits·Yahoo Finance·Motley Fool·24/7 Wall St·TIKR·investingLive·Taipei Times·qz·TradingKey 녹취). 인용문은 그 기사 안의 따옴표 그대로 옮김.
>   - **🔶** = 연 기사가 다른 매체(CNBC·Reuters·NYT·FT·BI 등)를 다시 인용했거나 AI 번역 기사.
>   - **검색 요약만** = 페이지를 열지 못하고 검색 결과 요약으로만 봄(원문 대조 필요).
> - "이전 — 맥락" = 11월 16일 전 발언·자료. 11-16~29 것을 우선했다.
> - 스탠스 = AI 수요에 대해 긍정 / 부정 / 중립.
> - 같은 세션 앞 조사(`research_notes/반등 주간 월가와 AI 리더 동향/`)에서 검색 요약으로만 본 항목은 "앞 조사 — 검색 요약만"으로 표시했다.
> - 주가 대비 상승 여력(%)은 11-27 종가로 내가 계산한 값이다(표시 "계산").
> - 열어 본 페이지 사본: `/tmp/claude-0/-home-user-yeomin1024-ytb/7f6ea0e8-32e0-57de-88ff-bd1251bc488a/scratchpad/fetch_ai/` (out1~out4, sec) 와 같은 scratchpad 의 `fetch/`.

---

## 1. 엔비디아 — 4분기(FY27) 가이던스, FY2028 목표, 애널리스트 목표가·EPS, 황의 수요 발언, 루빈 램프, 중국·수출, 12-1·12-3 의회 일정

### Takeaway
11-17 엔비디아는 **1월 분기(4Q FY27) 매출 $130.0B ±3%**(시장 예상 약 $124B보다 높음, 추가 1주 포함, 중국 데이터센터 매출 0 가정)와 **FY2028(2027-02~2028-01) 매출 성장 목표 약 70% → 약 75%**를 내놨다. 애널리스트 목표가는 대체로 $200~270(지금 $150.49 대비 +33~79%), 컨센서스 FY28 EPS는 $16.6~16.8(주가는 그 약 9배). 반면 **SemiAnalysis(11-13~16)는 엔비디아 출하 전망을 2027년 −22%, 2028년 −39% 깎았고**, J.P. Morgan 자산운용 Cembalest는 프런티어 랩 신규 계약에서 엔비디아 몫이 28%로 줄었다고 봤다. 12월의 변수는 수요 숫자보다 **12-1(하원 비공개)·12-2(법무총괄)·12-3(상원 은행위 공개) 청문회와 수출 통제**다.

### Cited Findings

**회사 가이던스 (11-17)**
- 11-17 · 엔비디아(공시 주체 · 당시 임시 CEO 겸 CFO **콜렛 크레스**) · **4Q FY27 매출 "$130.0 billion, plus or minus 3%"**, 추가 1주 포함, "NVIDIA is not assuming any Data Center compute revenue from China in its outlook." · 총이익률 71.0~72.0%(3분기 74.9%에서 하락 — 앞 조사: 메모리값 상승) · 영업비용 GAAP 약 $11.0B / non-GAAP $10.7B · 근거: 3분기 매출 $115.8B(+103%), 데이터센터 $107.6B(+110%), **Vera Rubin NVL72 출하 = "the fastest product ramp in the company's history"**(CoreWeave·Google Cloud·Azure·OCI·Nebius에서 랙 가동, SpaceXSI 곧) · 크레스: "Our momentum is real. NVIDIA is an exceptional technology leader, powered by the relentless innovation of our people," / "Vera Rubin is off to an explosive start, our roadmap is on track and our ambition has never been greater." · 자사주 매입 한도 잔액 약 $227.3B · 다음 배당 12-23 · 스탠스 긍정 · ✅1차 — [SEC 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)
- 발표 전 시장 기대: 1월 분기 매출 **약 $124B** 예상(TIKR, 10-30~11-02 작성) → 가이던스 중간값이 약 $6B 높음(계산) · ✅기사 — [TIKR](https://www.tikr.com/blog/nvidias-fiscal-2028-revenue-estimate-is-up-25-since-june-heres-what-november-17-has-to-prove)
- 11-17 실적 통화 · 크레스 · **FY2028 매출 성장 목표를 "약 70%"(회사가 '공급 제약 숫자'라고 부른 것) → "약 75%"로 상향**, 더 커진 FY27 기준에서 · 컨센서스는 FY27 약 $419B · FY28 $709B · FY29 $914B — 75%를 적용하면 FY28 약 $741B(컨센서스보다 높음) · 스탠스 긍정 · ✅기사(TIKR/Yahoo 11-18) — [Yahoo Finance(TIKR)](https://finance.yahoo.com/markets/stocks/articles/nvidia-ceo-calls-customer-shifts-172330219.html)
- 11-17 밤 CNBC Mad Money · 크레스 · 고객이 다른 칩으로 옮긴다는 말에: **"This concept that anything is changing in terms of any of our types of customers, that is just not true."** · 스탠스 긍정 · ✅기사 — [같은 Yahoo 기사](https://finance.yahoo.com/markets/stocks/articles/nvidia-ceo-calls-customer-shifts-172330219.html)
- 반론(같은 기사): **J.P. Morgan 자산운용 Michael Cembalest**('Eye on the Market') — 2026년 이후 배치로 **발표된 프런티어 랩 컴퓨트 계약(GW 기준) 중 엔비디아 28%, Broadcom 맞춤 칩 23%, AMD GPU 18%**. 2024~25년 AI 칩 매출 점유율은 80~90%로 봄 → 이 계약들이 앞으로 몇 년 동안 칩 주문으로 바뀌므로 점유율 하락은 아직 실적에 안 보인다는 해석 · 같은 기사: 컨센서스상 **2028년 무렵 세 회사 중 엔비디아 성장률이 가장 낮음** · 스탠스 중립(시장 성장은 긍정, 엔비디아 점유율은 부정) · ✅기사 — [Yahoo/TIKR](https://finance.yahoo.com/markets/stocks/articles/nvidia-ceo-calls-customer-shifts-172330219.html)
- 11-16 · **Bloomberg Intelligence Kunjan Sabani**(실적 전): "We really want them to reaffirm the 70% growth fiscal 28 target to make sure next year is intact." → 실제로는 75%로 올림 · ✅기사 — [TIKR](https://www.tikr.com/blog/semianalysis-downgrading-accelerator-capex-forecast-by-28-hours-before-nvidia-reports)
- (이전 — 맥락) 11-09 무렵 CNBC · **Melius Research Ben Reitzes**: 엔비디아는 "orders for 70% growth for next year." · 🔶(TIKR가 CNBC 인용) — [TIKR](https://www.tikr.com/blog/dan-niles-nvidias-next-ceo-will-set-a-low-bar-for-earnings)
- (이전 — 맥락) 11-11~12 · **Dan Niles**(Niles Investment Management 창업자 · 황 사임·크레스 임시 CEO를 하루 전 X에서 맞힘): "The new interim CEO will probably want to set a low bar and the stock could trade at a single digit PE vs 11x currently on CY26." → 11-17 실제 가이던스는 낮추지 않고 올림(예측 빗나감) · 같은 글: **Baird Tristan Gerra**(11-11 하향) — 중국 H200 수출 새 금지 예상, "this could translate into a $5B write down." · 스탠스 부정 · 🔶(TIKR가 X·보고서 인용) — [TIKR](https://www.tikr.com/blog/dan-niles-nvidias-next-ceo-will-set-a-low-bar-for-earnings)

**리스크로 같이 공시된 것 — 고객 금융 보증**
- 3분기 보도자료 기준 **보증 노출 최대 $118B**(그중 $105B = OpenAI가 20년 임대할 SB Energy 오하이오 캠퍼스), 네오클라우드 약정 $32B, **공급 약정 $390B(대부분 메모리)** · 크레스(통화): "So if all of that begins and unfortunately they are delayed or they have a challenge in terms of building that, our guarantee doesn't exist anymore," · 8월에 발표한 월가 6곳의 **$500B 외부 자금 플랫폼은 아직 한 푼도 집행 안 됨**(WSJ) · **Kevin O'Leary**(투자자, 11-21 X): "The bank of NVIDIA is closed." · 12-10부터 조사가 시작될 것으로 본다고 함 · 스탠스 부정(엔비디아가 떠받치던 주문이 줄 수 있음) · ✅기사(보증 숫자는 보도자료 인용) / 🔶(WSJ·Benzinga 재인용) — [24/7 Wall St 11-23](https://247wallst.com/investing/2026/11/23/kevin-oleary-says-the-bank-of-nvidia-is-closed-as-wall-streets-500-billion-ai-data-center-pledge-reportedly-sits-undeployed/)

**애널리스트 목표가 (복귀 11-23 이후) — 기준가 $150.49 (11-27 종가)**
| 날짜 | 누가 | 등급·목표가 | 상승 여력(계산) | 근거 | 확실한 정도 |
|---|---|---|---|---|---|
| 11-24 | **Dan Ives** (Yorkville Ives 파트너) | 목표 **$250**, 강세 시나리오 **$300** | +66% / +99% | "The AI Revolution is hitting its next gear of growth with Nvidia 2-3 years ahead of any competition including China" · "Still lot of noise ahead, but Jensen back restores order at Nvidia" | ✅기사(X 게시 인용) — [Stocktwits 11-24](https://stocktwits.com/news-articles/markets/equity/dan-ives-calls-jensen-huang-return-to-nvidia-the-start-of-ai-godfather-part-2-but-warns-of-more-noise-ahead/cNbsIBLR9kL) |
| 11-23 | Ives (같은 사람, 하루 전 보도) | **목표 $225 유지**, '적정 가치' $300 | — | 격차 해소 조건: "runs through the committee's conclusion, a clean read on the export probe, and a 4Q print delivered by a CEO whose tenure is no longer a topic on the earnings call" | ✅기사 — [Yahoo 11-23](https://finance.yahoo.com/markets/article/wall-street-analyst-races-to-upgrade-nvidia-as-jensen-huang-returns-cites-clown-like-board-response-164614996.html) · **⚠ 충돌**: 11-23 $225 vs 11-24 $250 — 다음 날 올렸을 수 있음 |
| 11-23 | **Citi — Atif Malik** | Buy, **$225 → $240** | +59% | "In our view, the reinstatement removes the key overhang created by the CEO transition" · 기대 이익의 약 **15배**(14배에서) · 남은 위험: 이사회 조사, Megaspeed 수출 조사, **12-1 하원 비공개 면담**, 늦어진 10-Q · "That said, we would view clean resolutions of these concerns as a further catalyst" | ✅기사 — [Stocktwits](https://stocktwits.com/news-articles/markets/equity/dan-ives-calls-jensen-huang-return-to-nvidia-the-start-of-ai-godfather-part-2-but-warns-of-more-noise-ahead/cNbsIBLR9kL) |
| 11-23~24 | **Morningstar** | 적정 가치 **$250 유지** | +66% | 반등 뒤에도 저평가 | ✅기사 — 같은 Stocktwits |
| 11-23 | **Bernstein — Stacy Rasgon** | Market Perform → **Outperform**, **$200 유지** | +33% | "As we remain positive on AI buildout fundamentals, and with Jensen back in the seat, we upgrade today back to [Outperform] (as his exit was the primary reason for the downgrade)" · 조사들이 배수를 눌러 둘 것 · 이사회는 "frankly, clown-like" | ✅기사 — [Yahoo 11-23](https://finance.yahoo.com/markets/article/wall-street-analyst-races-to-upgrade-nvidia-as-jensen-huang-returns-cites-clown-like-board-response-164614996.html) |
| 11-23 | **Stifel — Ruben Roy** | Buy, **$205 유지** | +36% | 핵심 인물 위험은 사라졌지만 조사가 부담 | ✅기사 — 같은 Yahoo |
| 11-23 | **KeyBanc — John Vinh** | Sector Weight(중립) 유지 | — | 이사회 조사·SEC 회계 조사 결과를 보고 다시 판단 | ✅기사 — 같은 Yahoo |
| 11-23 | Melius / StoneX / Oppenheimer | Buy **$220** / Buy **$270** / Outperform **$250** | +46% / +79% / +66% | 복귀 당일 상향 물결 | 앞 조사 — 검색 요약만 (분석가 이름·옛 목표 미확인) |
| 11-24 | 월가 중앙값 | **$230** (당시 주가 $167 대비 +39%) | +53% | 18배 이익 = 지난 몇 주 빼면 10년 만의 최저 배수 · 향후 3년 이익 연 49% 성장 예상 | ✅기사 — [Motley Fool 11-24](https://www.fool.com/investing/2026/11/24/nvidia-ceo-jensen-huang-stock-investors-got-great-news/) |

**EPS 컨센서스**
- LSEG(11-24 기사): **FY27 $9.65(+102%) · FY28 $16.78(+74%)** — 실적 뒤 여러 애널리스트가 올림 · ✅기사 — [Motley Fool 11-24](https://www.fool.com/investing/2026/11/24/nvidia-ceo-jensen-huang-stock-investors-got-great-news/)
- 11-27: FY28 조정 EPS **$16.61** → 주가는 선행 이익의 **약 9배** · ✅기사 — [Motley Fool 11-27](https://www.fool.com/investing/2026/11/27/should-you-buy-nvidia-stock-before-ceo-jensen-huang-testifies-in-front-of-congress-on-dec-1-and-dec-3/) · TIKR: FY28 정규화 EPS $16.61(10월 말 $15.92에서 상승) — [TIKR](https://www.tikr.com/blog/michael-burry-calls-nvidia-more-craven-than-even-i-thought-now-he-eyes-a-short-near-200) · **⚠ $16.61 vs $16.78 = 자료 회사 차이(TIKR/S&P vs LSEG)**
- 매출 컨센서스 변화: FY28 약 $554B(6-30) → $692B(11-02) → $689B(11-16) → $709B(11-18), FY29 $895~914B · ✅기사 — [TIKR 11-02](https://www.tikr.com/blog/nvidias-fiscal-2028-revenue-estimate-is-up-25-since-june-heres-what-november-17-has-to-prove) · [TIKR 11-16](https://www.tikr.com/blog/semianalysis-downgrading-accelerator-capex-forecast-by-28-hours-before-nvidia-reports) · [Yahoo/TIKR 11-18](https://finance.yahoo.com/markets/stocks/articles/nvidia-ceo-calls-customer-shifts-172330219.html) · 주의: FY29 추정은 38명, FY30은 8명뿐(얇음)

**강세론자 스트레스 테스트·투자 심리 (11-27)**
- 11-27 · **Dan Ives** (X) · "Our stress test stands: assume 20% of the data centers do not get built, the Asia loophole revenue is shut off, and financing is curtailed by 25%, and we are still bullish on the AI thesis into the next two to three years," · 중국+수출 우회로 = "remain a containable 15% to 20% of revenue." · "We continue to expect a rollercoaster ride ahead, but our thesis in the AI Revolution buildout and the winners (including Nvidia) have not changed," · 스탠스 긍정 · ✅기사 — [Stocktwits 11-27](https://stocktwits.com/news-articles/markets/equity/dan-ives-calls-nvidia-china-risk-containable-while-gene-munster-says-ai-trade-is-in-the-penalty-box/cNbCUJtR9V4)
- 11-27 · **Gene Munster**(Deepwater Asset Management 매니징 파트너 · 황 사임 뒤 엔비디아 매수) · **엔비디아 2027년(달력) 예상 성장 75% vs 월가 70%** · "So the fundamentals, I think, are in great shape. I think we're still sub 1% in terms of the adoption," · "The AI trade is largely still in the penalty box." · 바닥은 부르지 않음, 버티면 1년 안에 보상 가능 · 스탠스 긍정 · ✅기사(CNBC 인터뷰 인용) — 같은 Stocktwits
- (이전 — 맥락) 11-13 · **Cathie Wood**(ARK Invest CEO) · 엔비디아 GPU 점유율 83% → (이전 가정 49%에서 더 낮춰) 38%로 보면 "our compound annual rate of return would drop from in the 50s somewhere to 25% over the next five years. We have to get over the shock." · 근거: 테슬라 Terafab·Broadcom·Cerebras 경쟁, 그래도 Anthropic·OpenAI 수요가 받쳐 줌 · 스탠스 중립 · ✅기사 — [Stocktwits 11-13](https://stocktwits.com/news-articles/markets/equity/cathie-wood-nvidia-five-year-annual-return-tesla-elson-musk/cNbbALkR9Om)
- (참고 — 투자자) **Michael Burry**: 11-20 장기 콜옵션 매수 뒤 "My plan is to short Nvidia again nearer $200/share during a period of market optimism. That time is not now." · ✅기사 — [TIKR](https://www.tikr.com/blog/michael-burry-calls-nvidia-more-craven-than-even-i-thought-now-he-eyes-a-short-near-200)

**젠슨 황 본인의 수요 발언**
- 11-23 복귀 이후 황이 **수요·가이던스를 다시 말한 기록은 찾지 못함**(직원 회의 발언은 사과·안정 메시지 — 앞 조사).
- (이전 — 맥락) 8-26 통화 · 황: "In the case of Hopper, we were at about $18 billion per gigawatt. For Grace Blackwell, we're about $25 billion per gigawatt. And for Vera Rubin, it's about $40 billion per gigawatt." (세대마다 데이터센터 1GW당 엔비디아 몫이 커짐) · ✅기사(Motley Fool이 통화 인용) — [Motley Fool 11-24](https://www.fool.com/investing/2026/11/24/nvidia-ceo-jensen-huang-stock-investors-got-great-news/)
- (이전 — 맥락) 9-17 스코틀랜드 AI 회의 · 황: **내년(2027)에 올해보다 칩을 두 배 판다** · 8-26 크레스: FY28 +70%는 공급 제약 숫자, 실제 수요는 100%에 가까움(Wealth Alliance Conzo 해석) · 🔶(Yahoo가 CNBC 인용) — [Yahoo 9-22](https://finance.yahoo.com/technology/ai/articles/jensen-huang-sends-bold-message-150700826.html)
- (이전 — 맥락) 9월 무렵 황: 엔비디아는 지금 수요의 **70%만** 맞출 수 있다 · 🔶 — [Yahoo/24/7 9-9](https://finance.yahoo.com/technology/ai/articles/openai-spend-750-billion-compute-163922916.html)
- (이전 — 맥락) 2026-03-16 GTC · 황: 블랙웰+베라 루빈으로 **2027년까지 최소 $1조** 매출("I see through 2027, at least $1 trillion") · 검색 요약만 — [Axios](https://axios.com/2026/03/16/nvidia-ceo-jensen-huang-nvidia-gtc) · [Semafor](https://www.semafor.com/article/03/16/2026/nvidia-expects-1-trillion-in-chip-orders-through-2027)

**중국·수출 통제 전망**
- 4분기 가이던스에서 중국 데이터센터 컴퓨트 매출 **0** 가정 ✅1차(위 8-K). 3분기 중국 허가 Hopper 매출 $2.4B 뒤 출하 중단 · 검색 요약만 — [Guru3D](https://www.guru3d.com/story/nvidia-q3-fy2027-usd-1158-billion-revenue-data-center-usd-1076-billion-usd-130-billion-q4/)
- 11-19 무렵 새 미국 규정: **말레이시아·싱가포르·태국·인도네시아·브라질**로 첨단 AI 칩을 보내려면 허가 필요(미국 기업 예외) → 11-26 FT: 엔비디아가 Dell·Supermicro 등에 **동남아 4개국 서버 출하 중단** 지시(일시적인지 불명) · 블룸버그: 대출 기관들이 ByteDance·Alibaba·Tencent 관련 아시아 데이터센터 자금 수십억 달러를 멈춤 · Reuters: 중국 Z.AI GLM-5.5 출시가 **2027년 1분기**로, Moonshot Kimi K4는 **2027년 중반**으로 밀릴 수 있음 · 스탠스 부정(중국·동남아 수요) · 🔶(Forbes가 FT·Bloomberg·Reuters 인용) — [Yahoo/Forbes 11-26](https://finance.yahoo.com/technology/ai/articles/nvidia-reportedly-halts-ai-chip-111743617.html)
- Ives는 중국+우회 수출 영향을 "a containable 15% to 20% at most"로 봄 · ✅기사 — [Motley Fool 11-27](https://www.fool.com/investing/2026/11/27/should-you-buy-nvidia-stock-before-ceo-jensen-huang-testifies-in-front-of-congress-on-dec-1-and-dec-3/)
- BofA 증권 Helen Qiao: 복귀로 중국 규제 걱정은 당장 줄었지만 미·중 안정이 2027년까지 갈지 의문 · 앞 조사 — 검색 요약만 — [Yahoo/Reuters](https://finance.yahoo.com/technology/ai/articles/analysis-jensen-huangs-return-nvidia-110323392.html)

**12-1·12-3 의회 일정과 애널리스트가 보는 것**
- 일정: **12-1 하원 외교·정보위 + 중국공산당 특위 비공개 증언(황) · 12-2 법무총괄 Tim Teter · 12-3 상원 은행위원회 공개 청문회** — 비공개 녹취록은 한동안 공개 안 될 것 · ✅기사 — [Motley Fool 11-27](https://www.fool.com/investing/2026/11/27/should-you-buy-nvidia-stock-before-ceo-jensen-huang-testifies-in-front-of-congress-on-dec-1-and-dec-3/) · 상원 청문회 주제 = 수출 통제 집행(팀 스콧 위원장 11-23 발표) · ✅기사 — [Stocktwits 11-23](https://stocktwits.com/news-articles/markets/equity/jensen-huang-s-nvidia-comeback-to-be-followed-by-public-senate-showdown-on-chip-exports-next-week/cNbpaJfR9jZ)
- Ives: "Next week Jensen carries the weight of the entire tech sector and AI Revolution thesis when he marches into DC." · ✅기사(BI 인용) — 같은 Motley Fool · Ives(11-27 Yahoo): "We'll see volatility into next week. Obviously the China hawks are going to be out [when Jensen appears]. The knives are going to be out because of the concerns about where this is all going," · ✅기사 — [Yahoo 11-27](https://finance.yahoo.com/markets/stocks/article/nvidia-stock-is-still-paying-the-price-for-the-jensen-huang-ceo-drama-124902053.html)
- Citi Malik: 12-1 면담 등이 **깨끗이 풀리면 추가 상승 계기**(위 표) ✅기사.
- 같은 12월: 워런·코튼 의원의 **수출 칩 위치 추적 의무 법안**과 중국 장비 구매 제한이 12월 통과되는 국방수권법(NDAA)에 넣는 마지막 협상 중 · 러트닉 상무장관 12-10 상원 출석 요청 · 검색 요약만 — [Yahoo](https://finance.yahoo.com/technology/ai/articles/jensen-huang-still-face-senate-192238387.html)

### Inferences
- 회사 숫자(4Q $130B, FY28 +75%)는 "공급이 한계"라는 전제의 숫자이고, 셀사이드는 그 숫자를 대체로 믿는다(목표가 $200~270). 반면 SemiAnalysis·Cembalest는 **2027~28년 엔비디아 몫** 자체를 깎는다. 즉 논쟁은 "AI 수요가 있나"가 아니라 "그중 엔비디아가 얼마나 가져가나 + 누가 돈을 대나(보증 $118B·$500B 미집행)"로 옮겨 갔다.
- 주가 $150.49 ≈ FY28 컨센서스 EPS의 9배(Fool) — 시장은 컨센서스가 깎일 것(또는 지배구조·수출 할인)을 먼저 반영 중으로 보인다. 12월 청문회가 '깨끗하게' 끝나면 Citi·Ives가 말한 할인 해소 쪽, 수출 규제 확대(NDAA)면 Ives의 "15~20%" 시나리오 쪽.

### Gaps
- 11-17 실적 통화 원문(크레스의 75% 발언 정확한 문장, 루빈 매출 약 $20B 주장, 공급 제약 설명)은 nasdaq.com·fool.com 녹취를 열지 못해 2차 기사로만 확인.
- Melius·StoneX·Oppenheimer 담당자 이름과 근거 원문, 11-18 이후 목표가 하향(있었다면) 목록.
- 황이 복귀 뒤 2027년 수요·루빈 울트라 일정에 대해 한 새 발언 — 없음/못 찾음.
- 12-3 청문회에 대한 증권사 리포트 형태의 시나리오(예: 매출 영향 추정치) — Ives 외에는 못 찾음.

---

## 2. AI 설비투자(capex) — 2027·2028 전망과 '둔화' 경고

### Takeaway
2027년 하이퍼스케일러 capex 전망은 **약 $1.1조(빅5) ~ $1.6조(모건스탠리, SpaceX·CoreWeave·Nebius 포함)**로, 모두 "2026년보다 더 늘어난다"는 쪽이다. 회사들도 10월 실적에서 **알파벳 "2027년 크게 증가"**, **메타 "공격적 투자 계속"**을 말했다. 그러나 11월에는 경고가 쌓였다. **SemiAnalysis가 AI 가속기 capex 전망을 2027년 −19%($627B), 2028년 −28%($758B) 깎았고**, 모건스탠리는 2027은 그대로 두면서도 **2028년 미국 데이터센터 프로젝트 20%가 2029년으로 밀리고 공급망은 2028년 전통적 하강기**를 맞을 수 있다고 했다. 마이크로소프트·알파벳은 3분기 capex가 예상보다 적었다(공급사 지연).

### Cited Findings

**은행·조사 기관 숫자**
- 11-09 · **Morgan Stanley** 보고서 "Buy the Drop: AI Investment Opportunities Post the US Midterms" · 하이퍼스케일러 capex **2027년 $1.6조 · 2028년 $1.8조 유지**(2028은 하향 위험) · 근거: 이미 짓고 있는 프로젝트는 영향 없음 → 2027 그대로 · 2028년 계획 미국 데이터센터의 **20%(5GW)가 2029년으로 지연**(텍사스·오하이오 새 주지사의 규제) → 미국 증설 2028년 −4%, 2029년 +38% · 전력 있는 데이터센터 부족 **30% 넘게 2028년까지** · 경고: 공급망 일부는 **2028년 주문 둔화·재고·마진 압박 = "traditional downcycle in 2028"** 가능 · 메타의 2027년 컴퓨트 효율 10배 목표처럼 효율 개선이 필요 컴퓨트를 줄일 수 있음 · 2027년 AI 관련 채권 발행 증가 예상 · 아마존·메타·알파벳·MS·CoreWeave·엔비디아 비중 확대 · 스탠스 긍정(하이퍼스케일러)/부정(공급사 2028) · ✅기사(요약 기사) — [investingLive 11-09](https://investinglive.com/stocks/morgan-stanley-says-buy-the-ai-dip-sees-3-4-trillion-in-hyperscaler-spending-through-2028/) · MS 숫자는 SpaceX·CoreWeave·Nebius 포함이라는 설명 ✅기사 — [Motley Fool 11-24](https://www.fool.com/investing/2026/11/24/nvidia-ceo-jensen-huang-stock-investors-got-great-news/)
- 11-13~16 · **SemiAnalysis**(기관 고객 메모, Tae Kim X·TBPN으로 알려짐) · AI 가속기 capex **2026 약 $392B 유지 · 2027 $770B → $627B(−19%) · 2028 $1.054조 → $758B(−28%)** · 엔비디아 출하(컴퓨트 매출) 전망 **2027 −22%, 2028 −39%** · Broadcom 맞춤 칩 2026~30 −11%(대부분 HBM 원가 하락에 따른 가격, 물량은 크게 안 깎음) · 근거: "slower growth at Frontier Labs, tightening capital markets"(3분기 프런티어 랩 신규 반복 매출 성장 둔화, 하이퍼스케일러 뒷받침 없는 프로젝트의 부채·지분 조달 위축) — 랩 자체 전망은 여전히 컨센서스 위 · 스탠스 부정 · ✅기사 — [TIKR 11-16](https://www.tikr.com/blog/semianalysis-downgrading-accelerator-capex-forecast-by-28-hours-before-nvidia-reports) · 2029 −41%($796B)·2030 −40%($923B)는 검색 요약만 — [Phemex](https://phemex.com/news/article/semianalysis-slashes-2028-ai-capex-forecast-by-28-cuts-2030-estimate-to-923b-103733) · ⚠ 원 메모 미확인, 요약마다 원인 설명이 조금 다름(가격 가정 vs 랩 성장)
- 11-24(기사) · **JPMorgan 집계** · 빅5(알파벳·아마존·메타·MS·오라클) 2026 capex 컨센서스 1월 $530B → 지금 **$799B** · 2027·2028 컨센서스는 2025-12 이후 **+82%·+97%** · ✅기사 — [Motley Fool 11-24](https://www.fool.com/investing/2026/11/24/nvidia-ceo-jensen-huang-stock-investors-got-great-news/)
- 11-10(기사) · 대형 하이퍼스케일러 6곳 2027 capex **$1.3조 넘게**(2026 약 $870B, 2025 $470B) · ✅기사(출처 기관 이름은 기사에 없음 — 검색 요약은 S&P Global Ratings) — [Motley Fool 11-10](https://www.fool.com/investing/2026/11/10/hyperscalers-are-projected-to-spend-13-trillion-on/)
- 11월 · Morgan Private Bank: 빅5 2027 약 **$1.125조**(2026 $792B) · Vanguard 차트: 2027 약 $1.1조(2026 $777B) · MS Global Cloud Capex Tracker: 2027 +29%, 컨센서스 $1.2조 · 검색 요약만 — [Vanguard](https://corporate.vanguard.com/etc.clientlibs/corporatesite/clientlibs/clientlib-site/resources/dwcharts/2dC6s.htm) · [Seeking Alpha](https://seekingalpha.com/news/4629570-cloud-capex-forecast-calls-for-29-jump-in-2027-as-compute-demand-exceeds-capacity-ms)
- (이전 — 맥락) 7~9월 숫자 · **Goldman Sachs Ben Snider**(8-03): 2027 추정이 실적 시즌 동안 $929B(+23%) → **$1조 넘게(+33%)**, capex가 2026~2028 영업현금흐름을 넘음 · **Goldman Amanda Lynam**(7-28, 크레딧): 2027 capex 약 **$1.14조**, 하이퍼스케일러 IG 채권 $400B = **약 35%를 빚으로** — "our review of management commentary leaves us expecting a growing role for debt financing in the AI buildout in the years ahead" · **Citi**(7-16): 2027 알파벳 $308B·메타 $205B·아마존 $288B = $801B, "we are materially raising CapEx projections, resulting in negative FCF in '27E & '28E for each" · **UBS**(8-22): 2027 **$1.447조**, 2028 $1.619조, 2026~28 합계 $4.1조 · **Jamie Dimon**(JPMorgan CEO, 9-22): 2027 $1조, "That's like a 1% increase to GDP each year" · ✅기사 — [Yahoo 8-03](https://finance.yahoo.com/markets/article/tech-stock-investors-have-a-1-trillion-problem-that-wont-improve-until-at-least-2028-120918848.html) · [Yahoo 7-28](https://finance.yahoo.com/markets/article/big-tech-will-fund-more-than-a-third-of-its-ai-investments-with-debt-in-2027-goldman-sachs-predicts-145136150.html) · [Yahoo/Investing.com 7-16](https://finance.yahoo.com/technology/articles/citi-sees-google-meta-amazon-103557373.html) · [Yahoo/24/7 8-22](https://finance.yahoo.com/technology/ai/articles/ai-absurd-spending-boom-hyperscalers-162709082.html) · [Yahoo 9-22](https://finance.yahoo.com/technology/ai/articles/jpmorgan-ceo-sees-hyperscaler-spending-072702623.html)

**회사 말 (10월 말 3분기 실적)**
- 10-21 · **메타**(CFO 전망 문단) · 2026 capex **$135~145B**(이전 $130~145B에서 좁힘) · "Looking beyond 2026, we are still developing our budget and capacity plans for next year, but we expect to continue investing aggressively to support both our core business and emerging AI initiatives." · 스탠스 긍정 · ✅1차 — [SEC 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm) · 같은 분기 감가상각 +44%, 법률 비용 빼면 영업이익률 약 35%(1년 전 40%) ✅기사 — [TIKR](https://www.tikr.com/blog/top-vc-warns-depreciation-is-going-to-start-hitting-microsoft-google-and-meta-heres-where-things-get-ugly)
- 10월 말 · **알파벳 CFO Anat Ashkenazi**: "We continue to expect our capex to increase significantly in 2027, and will provide further details on our Q4 call." · 2026 가이던스 $195~205B 유지 · 3분기 capex $51.4B(예상 $55.09B보다 적음), 3분기 FCF −$9.1B · 스탠스 긍정 · ✅기사 — [TIKR](https://www.tikr.com/blog/top-vc-warns-depreciation-is-going-to-start-hitting-microsoft-google-and-meta-heres-where-things-get-ugly) · [qz](https://qz.com/google-microsoft-ai-spending-estimates-miss-neocloud-stocks-102926)
- 10월 말 · **마이크로소프트**: 회계 1분기 capex(리스 포함) $45.2B(예상 $50.7B), **회계연도 capex 전망 $175B → $170B로 낮춤** · Azure +48% · ✅기사(CNBC 인용) — [qz](https://qz.com/google-microsoft-ai-spending-estimates-miss-neocloud-stocks-102926) · CFO: 외부 GPU 공급사 지연으로 쓸 수 있는 용량 일부가 **2027년 상반기**로 밀림 · 검색 요약만 · ⚠ '회계연도'(qz) vs '달력 2026'(다른 요약) 충돌
- 10월 말 · **아마존**: 2026 현금 capex 약 $220B 유지, **2027년 '의미 있게 더'** · 검색 요약만 (원문 미열람)

**둔화·회의론 경고**
- 10월 말 20VC · **Rory O'Driscoll**(Scale Venture Partners): "…But I think if you start to look to 27, that depreciation is going to start hitting in Microsoft and Google and Meta and places like that." — 올해 약 $500B capex의 감가상각이 2027년 이익을 누름 · 스탠스 부정(수익성) · ✅기사 — [TIKR](https://www.tikr.com/blog/top-vc-warns-depreciation-is-going-to-start-hitting-microsoft-google-and-meta-heres-where-things-get-ugly)
- 11-27 · **JPMorgan 유럽 퀀트 전략 Khuram Chaudhry 팀** · AI주 매도는 **1단계 끝에 가까움**, 그러나 그 뒤 더 긴 하락 가능 · 글로벌 투자 심리 지표가 20년 동안 지금처럼 낮았던 적은 5번뿐 · **2027년 경기 둔화 + 고금리로 프로젝트가 밀리면 GPU·HBM·첨단 패키징 수요로 압박이 번짐**, 미국 제조업 신규 주문/재고 비율은 이미 정점 · 스탠스 중립 · 🔶(AI 번역 기사) — [TradingKey 11-27](https://www.tradingkey.com/analysis/stocks/us-stocks/262325526-chip-stocks-rally-sandisk-up-over-10pct-jpmorgan-sees-first-phase-of-ai-selloff-nearing-end-tradingkey)
- 11-24~25 무렵 · **Goldman Sachs Sharon Bell**: "The market is yet to be convinced of the huge amount of profitability gain you will need to justify this capex spend." · 앞 조사 — 검색 요약만 — [Investing.com](https://www.investing.com/news/stock-market-news/goldman-sachs-says-ai-trade-hinges-on-returns-not-nvidia-5048038)
- (이전 — 맥락) 10-12 싱가포르 · **Hock Tan**(Broadcom CEO): 다음 병목은 칩·메모리가 아니라 **자본 부족**일 수 있음 · 투자자들이 "set very extreme expectations only to find out that it's almost like they are in a casino" · ✅기사 — [24/7 Wall St 10-16](https://247wallst.com/investing/2026/10/16/broadcom-falls-4-as-ceo-hock-tans-capital-warning-hangs-over-ai-chips-marvell-drops-4/)
- (이전 — 맥락) 8-11 · **Morningstar Phenix Lee**(TSMC 담당): "More of the uncertainty is really on the 2028 or 2029 time frame when AI investments definitely need to prove their returns" · ✅기사(CNBC 인터뷰 인용) — [Stocktwits 8-11](https://stocktwits.com/news-articles/markets/equity/tsmc-revenue-uncertainty-2028-2029-ai-investments-prove-returns/cZoZHWrRJQO)

### Inferences
- 숫자끼리 크게 다른 까닭은 대상이 달라서다: 빅5 capex(약 $1.1조) · 6곳(약 $1.3조) · MS 범위(SpaceX 등 포함 $1.6조) · SemiAnalysis '가속기 capex'($627B — 건물·전력 빼고 칩만). 영상에서 비교할 때 같은 범위끼리만 비교해야 한다.
- "2027은 늘어난다, 위험은 2028"이 셀사이드 공통 그림이다(MS 2028 공급사 하강기, BNP 2028 인허가 지연, Morningstar 2028~29 불확실, Citi·Goldman 2027~28 FCF 마이너스·부채 조달). 11월의 새 점은 SemiAnalysis가 **2027년 칩 지출까지** 깎았다는 것.

### Gaps
- 마이크로소프트·아마존 3분기 통화 원문(2027 capex 문장) — 열지 못함. 오라클 FY27 capex·12월 실적 기대도 이번에 못 봄.
- 11-16~29 사이 새로 나온 은행별 2027 capex 숫자(예: MS·GS·BofA가 11월 하순 갱신했는지) — 못 찾음.

---

## 3. 메모리 사이클 — DRAM·NAND·HBM 가격 2027~2028, 마이크론 가이던스, 사는 쪽·파는 쪽·증권사

### Takeaway
11월 말 메모리 전망은 **"2027년 상반기까지 오르고, 2027년 하반기 보합, 2028년 하락"**(TrendForce 11-27 기본 시나리오)으로 모였다. NAND는 더 빨라서 **2027년 1분기 −0~5%, 2분기부터 전 품목 하락**(TrendForce 11-19)이다. 증권사는 정점을 앞당겼다: **BNP "2027년 중반 수급 균형"(1년 앞당김) · Goldman 2028년 DRAM −19%·NAND −21% · GF 2027년 NAND 4분기 중 3분기 하락**. 반면 회사들은 **마이크론 "2028년까지 빡빡" · SK hynix "DRAM·HBM 2029년까지 사실상 약정" · 삼성 "2027 수요가 공급을 크게 넘음" · Dell "수요 가속"**으로 버틴다. 다음 검증은 **12-17 마이크론 실적**.

### Cited Findings

**조사 기관**
- 11-27 · **TrendForce** 보고서 · 일반 DRAM 계약가 오름폭이 2027년 내내 줄어듦 · **기본: 2027년 하반기 보합 → 2028년 하락 · 비관: 이르면 2027년 4분기 하락** · 근거: 중국 클라우드의 서버 DRAM 수요 약화, 데이터센터 증설 제한 가능성, 업계 생산능력 증가 · 스탠스 부정(가격) · ✅기사 — [24/7 Wall St 11-27](https://247wallst.com/investing/2026/11/27/sandisk-jumps-10-as-investors-return-to-beaten-down-memory-stocks-micron-and-sk-hynix-rise-6-despite-trendforce-dram-warning/)
- 11-25 · TrendForce DRAM 회보: 수요 불확실로 **내년 계약가 오름폭 전망 하향**(중국 CSP 서버 DRAM 일부 축소, 미국 데이터센터 정책·지정학) · 앞 조사 — 검색 요약만 — [TrendForce 회보](https://www.trendforce.com/research/download/RP261125ZA)
- 11-19 · TrendForce NAND: **1Q27 계약가 전 분기 대비 −0~5%, 2Q27부터 모든 품목 하락 주기** · 4Q26은 +8~13% · 근거: 소비자 기기 출하 전망 반복 하향, 중국 기업용 SSD 주문 감소, NAND 비트 공급 +25~30% · 기업용 SSD는 같은 폭으로 안 내릴 수 있음 · 검색 요약만 — [TrendForce 보도자료 11-19](https://www.trendforce.com/presscenter/news/20261119-13314.html) · 같은 사실이 BofA 목록에 "Nov. 19: TrendForce cut its first-quarter 2027 NAND contract price outlook to flat to down 5%" ✅기사 — [Yahoo 11-24](https://finance.yahoo.com/markets/stocks/articles/warning-micron-investors-bank-america-201039465.html)
- 4Q26 전망: DRAM 일반 +10~15%, PC DRAM +13~18%, NAND +8~13% · 1Q27 DRAM은 "+3~8%" vs "0~5%"로 요약끼리 충돌 · 앞 조사 — 검색 요약만 — [VoltGrid](https://voltgridnews.com/story/trendforce-sees-nand-falling-in-1q27-dram-in-2028-kb-sees-40-rise)
- HBM(이전 — 맥락): TrendForce 9-29 — **2027 HBM 평균가 +121%**(공급 제약, 비싼 HBM4 비중, 2H27 HBM4E) · 서울 로드쇼 — **2027 출하 중 HBM4 51%·HBM4E 7%**, HBM 비트 출하 2027 **+50~60%(그래도 수요 미달)**, HBM이 DRAM 생산능력의 **약 30%**(2026 약 20%) · 11-18 — **HBM4 Gb당 지금 $2.05 → 2027 $3~5.50** · 검색 요약만 — [TrendForce 9-29](https://www.trendforce.com/presscenter/news/20260929-13255.html) · [Herald](https://biz.heraldcorp.com/article/10941511) · [TechTimes 11-18](https://www.techtimes.com/articles/331031/20261118/hbm4-memory-price-forecast-trendforce-sees-3-550-per-gigabit-next-year-205-now.htm)
- **Gartner**(8-24): 메모리 가격의 "meaningful pricing relief"는 **2027년 말까지 없음** · 검색 요약만(5절)

**증권사 (11월 하순)**
- 11-24 · **BNP Paribas Karl Ackerman** · Micron Outperform → **Neutral**, 목표 **$1,700 → $775** · "We think DRAM and NAND supply-demand can approach parity starting in mid-2027 and result in ASP declines, earlier than our prior view of mid-2028," · 근거: 하이퍼스케일러 **2028 데이터센터 인허가 지연**, 엔비디아 **Vera Rubin Ultra의 HBM 탑재량 감소**, **PC·모바일 출하 2026·2027 감소** · DRAM·NAND 전년비 가격 상승률은 **8월에 정점**(역사적으로 메모리주는 그때 정점) · 2028년 실적 추정이 컨센서스보다 45% 낮고 EPS 바닥은 **2029년 $86** · 그래도 월가 평균 목표가 약 $1,551·'Strong Buy' · 스탠스 부정 · ✅기사 — [Yahoo/Barchart 11-24](https://finance.yahoo.com/markets/stocks/articles/analyst-just-downgraded-micron-stock-201234347.html) · [Yahoo/TIKR 11-24](https://finance.yahoo.com/markets/stocks/articles/warning-micron-investors-bank-america-201039465.html)
- 11-24 · **Bank of America**(CNBC Carl Quintanilla X): "Semis cuts have started." — 목록: 11-13 SemiAnalysis 가속기 capex −28% · 11-19 TrendForce 1Q27 NAND 보합~−5% · **11-22 Goldman SK hynix 2028 추정 −23%** · 11-24 BNP · Goldman은 2028년 **DRAM 가격 −19%(기존 −5%) · NAND −21%(기존 −14%)**로 깊게 함, 다만 장기 계약은 지켜진다고 봄 · ✅기사 — [Yahoo/TIKR 11-24](https://finance.yahoo.com/markets/stocks/articles/warning-micron-investors-bank-america-201039465.html)
- 11월 하순(정확한 날 미확인) · **GF Securities** · NAND **1Q27 보합 → 나머지 세 분기 모두 하락** · 2027 스마트폰·PC 출하 **두 자릿수 감소** · GPU·HBM 부족으로 기업용 SSD 주문 둔화 · NAND 공급 비트 성장 **2027 28%·2028 30%** · SanDisk가 가장 취약, Micron은 DRAM·HBM으로 덜 취약 · 스탠스 부정 · ✅기사 — [TIKR](https://www.tikr.com/blog/why-is-micron-down-gf-securities-warns-a-nand-glut-could-hit-in-2027)
- 11-25 · **UBS**: Micron 목표 $1,625 → $1,100, Buy 유지 · 11-10 · **Morgan Stanley**: SK hynix 목표 −38%, 2028 메모리 공급 증가가 수익성을 깎을 수 있음 · 검색 요약만 — [FX Leaders](https://www.fxleaders.com/news/2026/11/25/micron-stock-falls-ai-selloff-analyst-downgrades-mu/) · [머니투데이](https://www.mt.co.kr/en/stock/2026/11/10/2026111015285893769)
- 반대 의견: KB증권 '2027 +40%'(제목만) — 내용 못 찾음.

**메모리 파는 쪽 (회사)**
- (이전 — 맥락) 9-30 Micron FY26 4분기 통화 · **CFO Mark Murphy**: "And the market conditions, as we said, we would expect to remain tight, and that would be supportive through '28." · **Manish Bhatia**(통화에서 승진 축하를 받은 임원 — 앞 조사는 이 말을 Mehrotra 것으로 적었으나 녹취상 화자는 Bhatia): "We made the statement that we really don't have line of sight to when supply and demand balances." · FY27 출하 **75% 넘게 약정** · **2027년(달력) HBM 가격을 크게 올렸고 연초에 다시 정함** · NAND 업계 비트 출하 2027·28년 20% 중반 성장 · 아이다호 공장 첫 웨이퍼 **2027년 중반** · FY27 중국 비중 한 자릿수로 · 스탠스 긍정 · ✅기사(TradingKey 녹취) — [TradingKey](https://www.tradingkey.com/news/transcripts/262195863-tradingkey)
- Micron 1분기(FY27, 12-17 발표) 가이던스: **매출 중간값 $61.5B · non-GAAP 총이익률 86.25%** ✅기사 — [TIKR](https://www.tikr.com/blog/why-is-micron-down-gf-securities-warns-a-nand-glut-could-hit-in-2027) · 조정 EPS $38.15 ±$1.00 · 검색 요약만 — [Finviz/Reuters](https://finviz.com/news/397483/micron-forecasts-first-quarter-revenue-above-expectations-on-ai-demand)
- 약정의 크기(반론): 9-03 기준 **계약 최소 매출 약 $134B 중 12개월 안 약 1/4(약 $34B) = FY27 예상 매출의 약 1/8** · ✅기사 — [Yahoo/TIKR 11-24](https://finance.yahoo.com/markets/stocks/articles/warning-micron-investors-bank-america-201039465.html)
- (이전 — 맥락) 10-28 **SK hynix** 3분기 통화: DRAM·HBM 물량 **2029년까지 사실상 약정**(장기 계약 + 협의 중 수요) · 2027·28 생산능력 절반 넘게 장기 계약 · 2027 HBM 공급 협상 완료 · **HBM4가 4Q26에 HBM3E를 출하·매출 모두 추월** · 일부 보도는 2030년까지 부족 · 스탠스 긍정 · 검색 요약만 — [Korea JoongAng Daily](https://koreajoongangdaily.com/business/sk-hynix-says-dram-hbm-booked-through-2029-as-profit-soars-to-62b/12942008) · [Guru3D](https://www.guru3d.com/story/sk-hynix-posts-record-quarter-and-expects-memory-shortage-through-2030/) · 11-27 "저평가"라며 하루 자사주 매입 주문 2배(앞 조사)
- (이전 — 맥락) 10월 말 **삼성전자** 3분기: "increasing AI-driven demand will far exceed the industry supply in comparison with 2026"(보도자료 요약) · HBM4 판매 전 분기 3배+, HBM 매출 중 60% · 2027 물량 매진(2차) · 2028년까지 부족(2차) · HBM4 Gb당 4달러대 중후반 요구(미확인) · 검색 요약만 — [Samsung Newsroom](https://news.samsung.com/global/samsung-electronics-announces-third-quarter-2026-results) · [Sammy Fans](https://www.sammyfans.com/2026/10/28/samsung-foresees-historic-ai-semiconductor-demand-through-2027/)
- (이전 — 맥락) 10-22 **Western Digital CEO Irving Tan**: 상위 고객 7곳 모두 "good visibility up to 2030, 2031 across all seven" · 10-29 **SanDisk CEO David Goeckeler**: "a structural increase in NAND demand, driven particularly by AI, and by customer signals now extending beyond fiscal year 2030 through our new business model, our NBM partnerships." · ✅기사 — [24/7 Wall St 11-27](https://247wallst.com/investing/2026/11/27/sandisk-jumps-10-as-investors-return-to-beaten-down-memory-stocks-micron-and-sk-hynix-rise-6-despite-trendforce-dram-warning/)

**메모리 사는 쪽**
- 11-24 · **Dell — Jeff Clarke**(부회장 겸 COO) · FY27 매출 **$202B(+78%)**, 4분기 가이던스 $56.3B · AI 수주 $60.2B, AI 백로그 **$132.3B** · "Demand continues to accelerate and broaden globally, with more than 7,500 customers deploying Dell AI Factories." · 스탠스 긍정 · ✅1차 — [Dell IR 보도자료](https://investors.delltechnologies.com/news-events/press-releases/detail/1665/dell-technologies-delivers-third-quarter-fiscal-2027-financial-results) · 통화에서 메모리 부족이 "continues clearly into 2027", 기업용 메모리 가격 2027년까지 안 내림, 공급사가 25~45% 인상 요구, 4Q ISG 마진 15% · 앞 조사 — 검색 요약만 — [Gloom 녹취](https://gloom.sh/stocks/dell/transcripts/q3-2027)
- HP CFO: 메모리가 PC 부품값의 "closer to 40%", FY27에도 오르지만 속도 둔화 · HPE: AI 서버 마진 18.4% → 약 14% · 앞 조사 — 검색 요약만 — [Yahoo/HP](https://finance.yahoo.com/markets/stocks/articles/hp-earnings-memory-went-15-170704194.html)

### Inferences
- 회사(공급 약정·장기 계약)와 증권사(가격 정점)의 차이는 **물량 vs 가격**이다. 약정은 물량을 지키지만 BofA/TIKR 계산처럼 12개월 안 '최소 매출'은 FY27 예상의 1/8뿐이라 가격이 내리면 이익은 줄 수 있다.
- 정점 시점 의견 분포: 가장 이른 쪽 = BNP '2027 중반 균형'·GF 'NAND 2Q27 하락', 중간 = TrendForce 'DRAM 2H27 보합·2028 하락', 가장 늦은 쪽 = Micron '2028까지 빡빡'·SK hynix '2029까지 약정'·Gartner '2027 말까지 가격 완화 없음'. HBM은 2027 가격이 이미 올라 정해져 있어(Micron·TrendForce) 일반 DRAM·NAND보다 늦게 꺾인다는 그림.

### Gaps
- TrendForce 11-25·11-27 원표(2027 분기별 DRAM 숫자) — 열지 못해 1Q27 DRAM '+3~8%' vs '0~5%' 확인 못 함.
- Goldman 11-22 SK hynix 보고서 원문, KB증권 반대 의견, 삼성·SK hynix의 11월 TrendForce 경고에 대한 직접 반응.
- 마이크론 12-17 실적에 대한 컨센서스 숫자(매출·EPS) — 가이던스만 확인.

---

## 4. 12월 실적·회사별 장기 목표 — Marvell(12-1)·Broadcom(12-9)·Micron(12-17)·TSMC·AMD·Anthropic/OpenAI·머스크

### Takeaway
12월 실적 순서는 **Marvell 12-1(화) → Broadcom 12-9 → Micron 12-17**. 세 회사 모두 주가는 크게 빠졌는데 추정치는 올라 있다(Marvell 평균 목표가 $298.99 vs 주가 $140.54, Broadcom $526.47 vs $305.76, Micron 평균 약 $1,551 vs 약 $647). 회사 장기 목표는 공격적이다: **Broadcom AI 매출 FY27 약 $115B → FY28 $230B · Marvell FY28 약 $20B → FY31 $70~90B · AMD 2027 매출 +80% 넘게 · TSMC "장기 전망 낙관"**. AI 랩 쪽에선 Anthropic이 2027년 말 약 10GW, 머스크는 "GPU당 평균 임대료 상승", 반면 Amodei는 "일부 배치를 늦추거나 멈출 필요"를 말했다.

### Cited Findings

**Marvell — 12-1(화) 장 마감 뒤 FY27 3분기**
- 11-28 기사 · 11-27 종가 **$140.54**, 평균 목표가 **$298.99(+112.7%)** · 11월 −28.4% = **2000년 상장 뒤 최악의 11월**, 10~11월 두 달 −46.8%(2008년 9~10월 뒤 최악) · 7번 연속 예상 충족·상회했지만 지난번엔 실적 뒤 −10% → **이번엔 가이던스가 관건** · Lumentum 인수(주당 4.5 Marvell 주) 가치가 발표 때 약 $1,132 → 지금 약 $632 · ✅기사 — [Yahoo/24/7 11-28](https://finance.yahoo.com/markets/stocks/articles/marvell-stock-heads-tuesday-earnings-131729171.html)
- 회사 가이던스(3분기): 매출 **$3.150B ±5%**, non-GAAP EPS **$1.10 ±$0.05**(컨센서스 $1.1010) · 시장이 볼 것 = AI 주문 세부·맞춤 칩 매출 시점 · 검색 요약만(같은 기사 뒷부분 — 내가 연 페이지는 중간에 잘림)
- (이전 — 맥락) 10-06 Investor Day · **Matt Murphy**(회장 겸 CEO) · **FY27 약 $12B(+47%) · FY28 약 $20B(이전 약 $18B, +67%, 데이터센터 +80%) · FY31 $70~90B** · 맞춤 칩 FY29 **$12B 넘게** · 2030 TAM 약 $400B(맞춤 실리콘 $235B 연 55%, 인터커넥트 $65B 연 65%, 스위칭·스토리지 $85B 연 40%) · FY31 EPS $30+ · 스탠스 긍정 · ✅기사(MarketBeat) — [Yahoo/MarketBeat 10-06](https://finance.yahoo.com/technology/ai/articles/marvell-technology-targets-90b-revenue-200205162.html) · Google 계약: "greatly increases the revenue opportunity for us in custom with some of that potentially starting in '29" · 검색 요약만 — [Yahoo](https://finance.yahoo.com/markets/stocks/articles/marvell-ceo-calls-google-deal-122459326.html)

**Broadcom — 12-9 FY26 4분기**
- 11-27 기사 · 주가 **$305.76**(연초 대비 −11.56%, **지난주 −12.28% — Google AI 칩 출하 축소 보도**) · 평균 목표가 **$526.47(+72%)**, Strong Buy 8·Buy 41·Hold 2 · **FY27(2027-10 끝) 매출 컨센서스 $174.98B(+65%), EPS $19.386(+66%)** · 4분기 가이던스: 매출 **$34.80B(+93%)**, AI 반도체 **$21.70B(+236%)** · 회사 말: FY26 AI $58B → FY27 약 $115B → FY28 $230B, Tan "Our demand actually exceeds this outlook, and we will work to improve supply." · "very much on target to exceed $30 in earnings per share in fiscal 2028," · 고객: **Anthropic 2027년 TPU v8i 5GW(최대 XPU 고객)**, OpenAI Jalapeno 1.3GW, 메타 MTIA 3세대 2027 말까지 · XPU 고객 6곳 의존, HBM·기판·전력 부족 위험 · 스탠스 긍정 · ✅기사 — [24/7 Wall St 11-27](https://247wallst.com/investing/2026/11/27/prediction-broadcom-stock-could-have-another-big-year-as-ai-chip-revenue-accelerates/) · 12-9 날짜 ✅기사 — [TIKR](https://www.tikr.com/blog/michael-burry-calls-nvidia-more-craven-than-even-i-thought-now-he-eyes-a-short-near-200)
- (이전 — 맥락) 9-02 FY26 3분기 통화 · **Hock Tan**: "In 2027, we have secured the supply to again double AI revenue to approximately $115 billion. Our demand actually exceeds this outlook, and we will work to improve supply," / "In 2028… we have line of sight for fiscal 2028 AI semiconductor revenue growth to again double to $230 billion. Here again, we have secured the supply to meet this outlook." · Anthropic 2027 5GW + 2028 10GW 추가, **OpenAI 2028년 Jalapeno 5GW 넘게** · 웨이퍼·기판·메모리 공급 확보, 싱가포르 기판 공장 FY27 가동 · Moor Insights Patrick Moorhead: 아직 안 풀린 것 = "customer concentration, Google multisourcing, bookings conversion, AI networking mix, first-generation XPU yields or the fiscal 2027 AI bridge" · ✅기사 — [Stocktwits 9-02](https://stocktwits.com/news-articles/markets/equity/broadcom-sees-230-b-in-ai-revenue-by-2028-driven-by-geniuses-open-ai-anthropic-analyst-says-some-risks-remain-unresolved/cZsM1vRRJHk) · ⚠ OpenAI 1.3GW(11-27 기사, 2027로 보임) vs 5GW+(2028) — 연도가 다른 숫자로 보임
- 11-20 **Ming-Chi Kuo**: Google이 Broadcom 설계 TPU 8i 주문을 **약 100만 개** 줄임 → 그날 AVGO −11~12% · 회사 확인 없음 · 앞 조사 — 검색 요약만 — [Crypto Briefing](https://cryptobriefing.com/broadcom-slides-google-tpu-orders-report/)
- SemiAnalysis 11월 수정에서 Broadcom 맞춤 칩은 −11%로 **가장 덜 깎임**(물량보다 HBM 원가 하락에 따른 가격) · 컨센서스 FY26 약 $106B → FY27 약 $175B → FY28 약 $277B · ✅기사 — [TIKR 11-16](https://www.tikr.com/blog/semianalysis-downgrading-accelerator-capex-forecast-by-28-hours-before-nvidia-reports)

**Micron — 12-17** (3절 참고)
- "its Dec. 17 report is the next test" ✅기사 — [Yahoo/TIKR 11-24](https://finance.yahoo.com/markets/stocks/articles/warning-micron-investors-bank-america-201039465.html) · TIKR가 본 기준: 매출 ≥ $61.5B, 총이익률 ≥ 86.25%면 가격 유지 신호, NAND 가격에 조심스러우면 GF 쪽이 맞는 것 ✅기사 — [TIKR](https://www.tikr.com/blog/why-is-micron-down-gf-securities-warns-a-nand-glut-could-hit-in-2027) · 12-9부터 "commence stronger capital return" · 검색 요약만

**TSMC**
- 11-23 · **TSMC 회사 성명**(C.C. Wei 10-15 발언 재확인) · "Global demand for AI continues to grow, with its long-term outlook remaining upbeat," · "Demand for the company's leading-edge technologies continues to be extremely robust, supported by our strong technology differentiation and broader customer base." · 소비자·가격 민감 시장은 부품값 상승·경기 불확실로 어려움 · 어떤 아키텍처든 첨단 공정이 필요하고 그 공정은 공급 부족 · 10월 Wei: "All AI players are working with TSMC," "The gap between demand and supply is still quite big. That's why we put all our strength into increasing capacity." · 대만반도체산업협회: 2026 대만 반도체 생산 **+40% 넘게, 약 NT$9.19조** · TSMC는 Anthropic IPO에서 0.03%를 약 $500M에 삼 · 스탠스 긍정 · ✅기사 — [Taipei Times 11-24](https://www.taipeitimes.com/News/biz/archives/2026/11/24/2003868252)
- 2027 숫자(이전 — 맥락, 10월 3분기 실적 뒤): **2026 매출 성장 '40% 조금 넘게' → '약 44%'로 상향** · 2027 매출 +30~40%(달러), 총이익률 66~67%라는 요약(회사 말인지 증권사 추정인지 불명확) · 증권사 2027 capex **$85~90B**(UBS $90B, Goldman·BofA $85B), 2028 capex 전망 최대 $105B · "tool inflation is real" · Morningstar Lee(8-11): 2027 매출 +30% ✅기사(위 2절) · 나머지 검색 요약만 — [TrendForce 10-16](https://www.trendforce.com/news/2026/10/16/news-after-tsmcs-3q26-earnings-key-brokerage-takeaways-as-2028-capex-forecasts-reach-us105b/) · [MacroMicro](https://en.macromicro.me/blog/tsmc-s-ai-boom-deepens-revenue-growth-forecast-raised-to-44-as-advancednode-demand-climbs) · Wei "being prudent in our business planning going into 2027" — 앞 조사 검색 요약만 — [Computing](https://www.computing.co.uk/news/2026/ai/tsmc-says-ai-demand-is-extremely-robust-investors-aren-t-so-sure)

**AMD — Lisa Su**
- (이전 — 맥락) 11-03 실적 · Q4 매출 약 $17B, 데이터센터 전 분기 대비 약 +50% · **2027년 매출 성장 80% 넘게, 서버 매출 2배, 데이터센터 AI 매출 2배 넘게** = 2025-11 Financial Analyst Day 장기 모델의 두 배 이상 · Su: "demand is higher than supply." · 11-05(SOX −12%, AMD −17.26% $404.40) Su: "The market can be short-sighted, but it is what it is," · 장기 = 3~5년 이상, 수요보다 앞서 투자하는 게 맞다는 논리 · Citi Malik: AMD 최선호(Helios·Venice 램프) · 위험: 규제로 메타·MS·OpenAI용 **Helios 랙 지연** 가능, 재고 +35%($11.463B) · 스탠스 긍정 · ✅기사 — [24/7 Wall St 11-06](https://247wallst.com/investing/2026/11/06/amds-lisa-su-says-the-market-is-being-short-sighted-about-ai/) · 11-27 Erste Buy → Hold, Oppenheimer 목표 $600(11-09) · 앞 조사 — 검색 요약만

**AI 랩·컴퓨트 수요 (Anthropic · OpenAI · 머스크)**
- 11-28 · **일론 머스크**(X) · "Not sure who will buy more, but Google has expressed interest in renting more compute from us," · 대형·고속 연결 학습용 블록 임대료는 오르고(때로 크게) 약 5,000 GPU 아래 작은 물량은 내림 · "Overall, the average rental price per GPU for SpaceX compute is rising," · NYT: SpaceX 컴퓨트 임대가 월 수십억 달러 — **Anthropic 약 $3.1B/월, Google 약 $800M/월, 2029년까지(90일 통보로 해지 가능)**, SpaceXSI가 SpaceX 매출의 절반 넘게 · 스탠스 긍정(대형 학습 수요) · ✅기사(인용) / 🔶(NYT 부분) — [Stocktwits 11-28](https://stocktwits.com/news-articles/markets/equity/elon-musk-google-expressed-interest-renting-more-compute-spacex/cNRRtGhR9VH)
- 11-25 · **Dario Amodei**(Anthropic CEO, X 장문) · "In some contexts, using AI in too end-to-end a manner may be a cause of serious job disruption, and it may make sense to slow or even stop some AI deployments to give people more time to adapt," · 재귀적 자기개선(RSI) 경고, 민주적 통제 · 스탠스 중립(배치 속도 조절 — 컴퓨트 수요 전망에는 부정 신호로 읽힐 수 있음) · ✅기사 — [Stocktwits 11-25](https://stocktwits.com/news-articles/markets/equity/anthropic-ceo-flags-ai-job-risks-says-deployment-should-be-paced-to-give-people-more-time-to-adapt/cNbx7gCR9Z7)
- Anthropic 컴퓨트 계획(S-1·발표): **2026 말 3.5GW 넘게 → 2027 말 약 9.5~10GW 목표** · 검색 요약만 — [Crypto Briefing](https://cryptobriefing.com/anthropic-3-5-gw-compute-capacity-2026/) · Google·Broadcom 통해 **약 3.5GW, 2027년부터** ✅기사 — [Yahoo/GuruFocus 4-07](https://finance.yahoo.com/sectors/technology/articles/anthropic-locks-hundreds-billions-google-151813439.html) · 총 약정액은 보도끼리 충돌: $542~567B(Fortune 10-26) · 최소 $518B(TechTarget) · 11-02 수정 S-1 **$895.4B**(Boing Boing) · S-1에서 일부 금액 비공개(IBTimes), 대부분 2030 말 전·나머지 2031~2045 · 검색 요약만 — [Fortune](https://fortune.com/2026/10/26/anthropics-s1-ipo-reveals-the-inner-workings-of-its-fast-evolving-compute-strategy/) · [Boing Boing](https://boingboing.net/2026/11/03/anthropic-895-billion-compute-commitments.html) · [IBTimes](https://www.ibtimes.co.uk/anthropic-ipo-filing-ai-infrastructure-commitments-2045-1827933)
- 11-18 · **Sam Altman**(OpenAI CEO, DealBook) · "We plan to be public," · 최근 몇 달이 "really challenging period" · "If the world and the companies developing AI treated the next four years like they've treated the last four years, I think that would be very bad," · 컴퓨트 숫자는 이 자리에서 안 나옴 · 스탠스 중립 · ✅기사 — [Yahoo 11-18](https://finance.yahoo.com/markets/article/openai-ceo-sam-altman-on-potential-ipo-we-plan-to-be-public-184333485.html)
- (이전 — 맥락) OpenAI 컴퓨트 지출 계획 **2030년까지 약 $750B**(WSJ 7-22, 연초 약 $600B에서 상향) — Altman이 말한 $1.4조 인프라 약정과 별개 · **Oracle $300B 클라우드 계약 = 2027년 시작 5년, 약 4.5GW** · AWS 확대분 중 Vera Rubin 기반 학습 2GW · ✅기사(WSJ 재인용 — 🔶) — [Yahoo 7-22](https://finance.yahoo.com/technology/ai/articles/openai-lifts-planned-compute-spending-144917731.html) · OpenAI는 여전히 "really short" on capacity, Oracle GPU 가동률 97.5%, "there's still a massively higher demand than there is supply" · 🔶 — [Yahoo/24/7 9-09](https://finance.yahoo.com/technology/ai/articles/openai-spend-750-billion-compute-163922916.html) · CFO Sarah Friar가 매출 성장이 둔화하면 컴퓨트 대금을 대기 어렵다고 내부 경고(보도) · 검색 요약만

### Inferences
- 12월 세 실적은 모두 "추정치는 오르는데 주가는 무너진" 상태에서 열린다. 그래서 **분기 숫자보다 다음 해 가이던스 문장**(Marvell 맞춤 칩 시점, Broadcom의 Google TPU 물량 확인, Micron의 2027 가격·NAND 언급)이 주가를 정할 가능성이 크다(24/7·TIKR가 같은 말).
- AI 랩 수요 신호는 엇갈린다: 머스크(대형 학습 임대료 상승)·Anthropic(2027 말 10GW)·Broadcom(공급 확보)은 강세, SemiAnalysis(랩 신규 매출 성장 둔화)·Amodei(배치 속도 조절 발언)·OpenAI CFO(지급 능력 걱정 보도)는 약세 쪽.

### Gaps
- Marvell 12-1 매출 컨센서스, Broadcom 12-9 4분기·FY27 가이던스에 대한 11월 하순 증권사 프리뷰(예상 AI 매출 숫자) — 못 찾음.
- TSMC 2027 capex·매출 전망을 회사가 직접 말한 문장(1월 실적 전이라 없을 수 있음).
- Lisa Su의 11월 하순 새 발언, Altman·Amodei의 2027년 GW 숫자를 직접 말한 11월 발언 — 못 찾음.

---

## 5. 반도체 시장 전체 — Gartner·WSTS·IDC·SIA 2027 전망

### Takeaway
찾은 최신 공식 전망은 모두 11월 전 것이다: **Gartner(8-24) 2027 세계 반도체 매출 약 $1.94조(메모리 $1.08조 · 비메모리 $864B)**, **WSTS 봄 전망(6-02) 2027 약 $1.9조(+27%, 메모리 +32%)** — 8-06 상반기 실적을 넣으면 2027 약 $2.1조(+29%). IDC·SIA의 2027 숫자와 11월 갱신은 찾지 못했다.

### Cited Findings
- 8-24 · **Gartner** · 2026 **$1,555.2B(+92%)**, 2027 **$1,939.9B** · 메모리 2026 $837B → 2027 **$1조 넘게($1,075.5B)**, 비메모리 2027 $864.4B · 메모리가 2026 반도체 매출의 약 54%(2025 27%) · AI 데이터센터 생태계가 2026 반도체 매출의 36.5% → 2030 53% · 2027 새 팹이 들어와도 수급 제약 지속, **가격 완화는 2027년 말까지 없음** · 4월 전망(2027 $1,554.5B)보다 약 $385B 높임 · 10-15 '3Q26 Semiconductor Forecast' 발표(숫자 미확인) · 장비 2027 +16.5% · 스탠스 긍정 · 검색 요약만 — [Gartner 보도자료 8-24](https://www.gartner.com/en/newsroom/press-releases/2026-08-24-gartner-forecasts-worldwide-semiconductor-revenue-to-reach-1-trillion-dollars-in-2026) · [Network World](https://www.networkworld.com/article/4213288/ai-is-turning-the-semiconductor-market-into-a-1-6-trillion-industry.html)
- 6-02 · **WSTS 봄 전망** · 2026 약 $1.51조(+89.9%) → **2027 약 $1.9조(+27%)** · 2027 메모리 +32%(가장 빠름), 아날로그 +6.6%, 센서 +6.9% · 모든 지역 성장(미주·아태 주도) · 8-06 2분기 발표: 2026 상반기 $702B(+102%), 2026 약 +108%, 이 실적을 넣으면 2027 약 $2.1조(+29%) — WSTS는 "새 전망이 아니라 봄 수치에 실적만 바꿔 넣은 것"이라고 밝힘 · 스탠스 긍정 · 검색 요약만 — [WSTS 봄 전망 PDF](https://www.wsts.org/esraCMS/extension/media/f/WST/7618/WSTS_FC-Release-2026-May.pdf) · [TelecomLead](https://telecomlead.com/semiconductor/wsts-raises-semiconductor-forecast-market-to-reach-1-51-trillion-in-2026-grow-to-1-9-trillion-in-2027-126102) · [WSTS 2분기](https://www.wsts.org/esraCMS/extension/esrapdf/generate/13777)
- 대만반도체산업협회(10월): 2026 대만 반도체 생산 +40% 넘게, 약 NT$9.19조(US$279.4B) · ✅기사 — [Taipei Times 11-24](https://www.taipeitimes.com/News/biz/archives/2026/11/24/2003868252)
- IDC: 서버 매출 +80%라는 2차 언급뿐, 2027 반도체·메모리 전망 없음 · 검색 요약만

### Inferences
- 공식 기관 2027 전망($1.9~2.1조)은 **메모리 가격 상승**을 크게 깔고 있다(Gartner 메모리 $1조+, WSTS 메모리 +32%). 11월 TrendForce·BNP·Goldman이 2027 하반기~2028 메모리 가격 하락을 말한 만큼, 다음 갱신(WSTS 가을·Gartner 4분기)에서 2027·2028 숫자가 깎일 위험이 있다(추론 — 갱신본은 아직 못 봄).

### Gaps
- WSTS 가을(2026) 전망·Gartner 11월 이후 갱신·IDC·SIA(월간 매출 발표 포함)의 2027 숫자 — 이번 검색에서 나오지 않음.

### 못 찾은 것 (전체 정리)
- **엔비디아**: 11-17 통화 원문(75% 문장·공급 제약 설명·루빈 매출 약 $20B), 황 복귀 뒤 수요·가이던스 발언, Melius·StoneX·Oppenheimer 원문 근거, 12-3 청문회 영향에 대한 증권사 숫자 시나리오.
- **capex**: MS·아마존 3분기 통화의 2027 문장 원문, 오라클 FY27 capex·12월 실적 기대, 11월 하순 은행별 2027 capex 갱신.
- **메모리**: TrendForce 11-25·11-27 원표, Goldman 11-22 원문, KB증권 반대 의견, 삼성·SK hynix 경영진의 11월 반응, Micron 12-17 컨센서스, UBS 원문(검색 요약만), DRAMeXchange 11월 현물가.
- **12월 실적**: Marvell 매출 컨센서스, Broadcom 11월 하순 프리뷰(AI 매출 기대치), Marvell IR 일정 원문(12-1 오후 1:30 PT 통화는 검색 요약만).
- **기타**: TSMC 2027 capex 회사 발언, Lisa Su·Altman·Amodei의 11월 GW·컴퓨트 숫자, WSTS 가을·Gartner 11월·IDC·SIA 2027.
- **충돌 정리**: Ives 목표 $225(11-23 Yahoo) vs $250(11-24 Stocktwits) · FY28 EPS $16.61(TIKR) vs $16.78(LSEG) · MS capex 하향 '회계연도 $175→170B'(qz) vs '달력 2026'(검색 요약) · Broadcom-OpenAI 1.3GW vs 5GW+(연도 다름으로 보임) · Anthropic 약정 $518B~$895.4B · 마이크론 "line of sight" 화자(녹취상 Bhatia vs 앞 조사 Mehrotra) · 1Q27 DRAM '+3~8%' vs '0~5%' · 2027 capex $1.1조~$1.6조(대상 범위 차이) · SemiAnalysis 원인 설명(랩 성장 둔화 vs 가격 가정).
