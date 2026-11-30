# SOXL 가짜 반등 편 — 롱폼 썸네일 그림 3장 (차트 · 글자 없음) (ChatGPT용)

작성: 2026-11-30 (Claude) — 사용자 지시 2026-11-30 "썸네일 이미지는 속슬 차트에서 최고점에서 떨어지고 반등하고 있는 현재 차트에서 진짜, 가짜 반등을 일지 주가 차트로 표현로 최대한 자극적으로 표현해"

**이것만 만든다:** 썸네일 바탕 그림 3장 (본안 1 + 실험안 2 — 유튜브 스튜디오 '테스트 및 비교'). **글자는 Claude 가 나중에 코드로 넣는다** (`thumbnails/thumbnail_N.json` → `video/render/thumb.mjs`) — 그래서 그림에는 글자·숫자가 하나도 없어야 한다.
**차트 모양 = 실제 SOXL (2026-06-22 꼭대기 → 11-20 저점, 계산 `calc/gaejja_check.py`)**: 꼭대기에서 크게 떨어짐 → 큰 반등(꼭대기의 절반쯤까지) 실패 → 작은 반등 실패 → 중간 반등 실패 → 맨 아래 저점(꼭대기의 약 10분의 1) → **마지막에 하루 아주 큰 상승 봉** (지금).
**색:** 한국 주식 앱처럼 **오르는 봉 = 빨강 · 내리는 봉 = 파랑**.

| 번호 | 파일 (1536×864 JPEG · 700KB 이하) | 장면 | 쓰는 곳 |
|---|---|---|---|
| 1 | `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH1-ART.jpg` | 폭락 차트 + 마지막 큰 상승 봉에서 **두 갈래 길** (위로 솟는 빨간 길 = 진짜? · 바닥을 뚫고 떨어지는 파란 길 = 가짜?) | 본안 |
| 2 | `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH2-ART.jpg` | 같은 폭락 차트 · 마지막 큰 상승 봉이 **거대한 쥐덫 위의 미끼** · 작은 개미 떼가 그쪽으로 올라감 | 실험안 A |
| 3 | `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH3-ART.jpg` | 2022년 여름처럼 **크게 솟은 반등 봉우리 → 낭떠러지** · 봉우리 끝에 작은 개미 한 마리 | 실험안 B |

→ **세 장의 구도가 다르게** (1 = 두 갈래 길 · 2 = 쥐덫과 개미 떼 · 3 = 롤러코스터 낭떠러지).

## ChatGPT에게 — 이 파일을 읽으면 할 일
0. **이 주소를 지금 새로 열어 그 내용만 쓴다** — 이 대화에서 예전에 읽은 파일·프롬프트(사람 사진·종이 인형극 등)가 있어도 쓰지 않는다. 답의 첫 줄에 이 파일 맨 위 '작성' 줄을 그대로 옮겨 적는다.
1. 아래 1~3번 **3장을 번호 순서대로 모두** 만든다. 질문하지 말고 멈추지 말고 다음 장으로.
2. 프롬프트(``` 안)를 **한 글자도 바꾸지 않고 그대로** 쓴다.
3. **글자·숫자·로고·워터마크를 하나도 넣지 않는다** — 차트 축 눈금·가격표·티커·날짜도 없음. 확대해 글자나 숫자가 보이면 다시 만든다.
4. **사람 얼굴·사람 몸은 그리지 않는다** (개미는 진짜 곤충 개미 — 사람처럼 옷 입히지 않음).
5. **아래쪽 36% 는 어둡고 비어 있게** (나중에 글자 2줄이 들어감) · **오른쪽 아래 구석(가로 82~100%, 세로 82~100%)엔 중요한 것을 두지 않는다** (유튜브 영상 길이 표시 자리).
6. 그림 바로 위에 번호와 저장 경로를 한 줄 적는다. 그림 안에는 쓰지 않는다.
7. **다 만들면 저장소에 넣는다** — `yeomin1024/yeomin1024-ytb` main 브랜치, 표의 경로 그대로. **올리기 전에 JPEG 700KB 이하로** (RGB · 1536×864).
   - **올리기가 실패한 장만** 그림을 번호 순서대로 한 번 더 보여 준 뒤 이 문장을 그대로 쓴다: **"올리지 못한 그림을 이 순서대로 Claude 대화창에 붙여 넣어 주세요. Claude가 검수한 뒤 각 저장 경로에 올립니다."**

## 1. TH1-ART — 두 갈래 길 (본안)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH1-ART.jpg`** — JPEG 700KB 이하 · 가로 1536×864

```
Ultra-dramatic YouTube thumbnail background, landscape 16:9 (1536x864), dark cinematic stock-trading look, high contrast and alarming, but clean and readable. Pitch-black background with a faint dark-grey grid. A huge candlestick price chart fills the upper 64% of the frame from left to right (Korean stock-app colors: rising candles are RED, falling candles are BLUE). The chart shape: at the far upper-left a towering peak; from there a brutal crash of long blue candles down to about the middle; then a big red rebound that climbs back to about half of the peak height and fails, collapsing again with blue candles; then a short small red bounce that fails; then a medium red bounce that fails; and the price sinks to its lowest point near the lower-right of the chart area, about one-tenth of the peak height. At that lowest point stands ONE gigantic glowing RED rising candle, much taller and brighter than every other candle, lit like a flare with a strong red glow. From the top of this giant red candle the future splits into TWO glowing dashed paths heading into the empty dark space on the right: the upper path arcs sharply upward toward the upper-right corner in bright red-orange with sparks, like a rocket trail; the lower path plunges steeply downward, breaking through a glowing horizontal floor line drawn just below the lowest point, in icy electric blue, with the floor cracking and shattering into falling shards. Leave clear empty dark space right next to the end of each path (upper-right area and middle-right area) for labels added later. Subtle red warning glow at the frame edges, a little smoke, sharp details. The bottom 36% of the image is a dark, almost black, uncluttered area (only the faint grid and the falling blue shards fading out), and the bottom-right corner is empty. ABSOLUTELY NO TEXT: no letters, no numbers, no axis labels, no price tags, no dates, no tickers, no logos, no watermark. No people.
```

## 2. TH2-ART — 쥐덫 위의 미끼 (실험안 A)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH2-ART.jpg`** — JPEG 700KB 이하 · 가로 1536×864

```
Ultra-dramatic YouTube thumbnail background, landscape 16:9 (1536x864), dark ominous stock-trading look, high contrast, cinematic red rim light. Pitch-black background with a faint dark-grey grid. In the upper 64% of the frame, a candlestick price chart (Korean colors: rising candles RED, falling candles BLUE) runs from a towering peak at the upper-left down in a long crash of blue candles with three short red bounces that each fail, reaching its lowest point at the right-center. At that lowest point, one gigantic glowing RED rising candle stands like shiny bait on top of a huge old steel spring mousetrap; the trap's metal bar is cocked, gleaming and ready to snap. A long thin line of small black ants (real insects, realistic) marches from the lower-left along the chart line and climbs toward the glowing red candle on the trap. Dramatic tension, shallow smoke, red glow on the trap metal. The bottom 36% of the image is a dark, almost black, uncluttered area (only the ants' line entering from the lower-left edge), and the bottom-right corner is empty. ABSOLUTELY NO TEXT: no letters, no numbers, no axis labels, no price tags, no dates, no tickers, no logos, no watermark. No people.
```

## 3. TH3-ART — 2022년 여름 반등의 낭떠러지 (실험안 B)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/TH3-ART.jpg`** — JPEG 700KB 이하 · 가로 1536×864

```
Ultra-dramatic YouTube thumbnail background, landscape 16:9 (1536x864), dark cinematic stock-trading look, high contrast, sense of vertigo. Deep night-blue to black gradient background with a faint grid. In the upper 64% of the frame, a candlestick price chart (Korean colors: rising candles RED, falling candles BLUE) forms a giant summit: from the lower-left a steep ramp of red rising candles climbs to a sharp peak at the center, glowing at the top; right after the peak the chart drops off a vertical cliff of long blue falling candles plunging straight down past the bottom of the chart into darkness, like the first drop of a rollercoaster. A single tiny black ant (real insect, realistic) stands at the very edge of the glowing summit, looking down into the abyss. Cold blue mist rising from the dark pit, a few blue candle fragments falling. The bottom 36% of the image is a dark, almost black, uncluttered area, and the bottom-right corner is empty. ABSOLUTELY NO TEXT: no letters, no numbers, no axis labels, no price tags, no dates, no tickers, no logos, no watermark. No people.
```
