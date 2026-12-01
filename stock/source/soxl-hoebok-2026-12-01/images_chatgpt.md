# SOXL 본전 편 — 썸네일 바탕 3장 + 장면 그림 5장 (글자 없음) (ChatGPT용)

작성: 2026-12-01 v1 (Claude) — 사용자 지시 2026-12-01 "이걸로 대본하고 음성 만들 준비해 그리고 이미지 생성 명령도 같이 알려줘"
제목: 「주식시장 6.3%면 복구 SOXL은 659%? 변동성 장세에 레버리지가 최악인 이유」 · 썸네일 문구(코드로 넣음): 「반도체 다 회복하면 / 3배 SOXL은?」 · 보조 「6월 고점에 물렸는데…」
※ 연구·교육용 — 투자 권유가 아님.

**이것만 만든다:** 아래 8장. **글자는 Claude 가 나중에 코드로 넣는다** — 그림에는 글자·숫자·기호·로고가 하나도 없어야 한다.
**색:** 한국 주식 앱처럼 **오르는 것 = 빨강 · 내리는 것 = 파랑** · 기준선 = 노란 점선.

| 번호 | 파일 (JPEG · 700KB 이하) | 장면 (한 줄) | 쓰는 곳 |
|---|---|---|---|
| 1 | `stock/source/soxl-hoebok-2026-12-01/images/TH1-ART.jpg` (1536×864) | 가는 흰 선(1배)은 노란 점선 고점까지 다시 올라왔는데, 굵은 빨강·파랑 지그재그 선(3배)은 절반 높이에서 멈춤 | 썸네일 본안 |
| 2 | `stock/source/soxl-hoebok-2026-12-01/images/TH2-PHOTO.jpg` (1536×864) | 밤 책상, 어깨 너머로 본 휴대폰 주식 앱 — 크게 떨어진 파란 차트 끝에 작은 빨간 반등 · 처진 어깨 (얼굴 안 보임) | 썸네일 실험안 A |
| 3 | `stock/source/soxl-hoebok-2026-12-01/images/TH3-ART.jpg` (1536×864) | 같은 산꼭대기로 가는 두 길 — 잔잔한 오르막 길의 작은 공은 꼭대기에, 거친 롤러코스터 길의 수레는 중턱 아래 골짜기에 멈춤 | 썸네일 실험안 B |
| 4 | `stock/source/soxl-hoebok-2026-12-01/images/SC1-REBOUND.jpg` (1920×1080) | 도입 — 휴대폰 속 큰 빨간 반등에 몸을 앞으로 숙인 사람 (뒷모습) | 영상 0:00 |
| 5 | `stock/source/soxl-hoebok-2026-12-01/images/SC2-LEAK.jpg` (1920×1080) | 1장 — 오르내리는 시소 위 금화 항아리, 흔들릴 때마다 금화가 조금씩 흘러 떨어짐 | 영상 1장 |
| 6 | `stock/source/soxl-hoebok-2026-12-01/images/SC3-STORM.jpg` (1920×1080) | 2장 — 거친 폭풍 바다에서 크게 흔들리는 작은 배 | 영상 2장 |
| 7 | `stock/source/soxl-hoebok-2026-12-01/images/SC4-CALM.jpg` (1920×1080) | 3장 — 잔잔한 바다에서 돛을 활짝 펴고 빠르게 나아가는 같은 배 | 영상 3장 |
| 8 | `stock/source/soxl-hoebok-2026-12-01/images/SC5-CHOICE.jpg` (1920×1080) | 결론 — 휴대폰을 엎어 두고 창밖 비구름을 보는 사람 (뒷모습), 책상 위 메모장 | 영상 결론 |

→ 썸네일 세 장은 구도가 다르게 (1 = 두 선 차트 · 2 = 실사 어깨 너머 · 3 = 두 길과 산) · 장면 5장은 같은 그림체(따뜻한 2D 애니메이션).

## ChatGPT에게 — 이 파일을 읽으면 할 일
0. **이 주소를 지금 새로 열어 그 내용만 쓴다** — 이 대화에서 예전에 읽은 파일·프롬프트가 있어도 쓰지 않는다. 답의 첫 줄에 이 파일 맨 위 '작성' 줄을 그대로 옮겨 적는다.
1. 아래 1~8번 **8장을 번호 순서대로 모두** 만든다. 질문하지 말고 멈추지 말고 다음 장으로.
2. 프롬프트(``` 안)를 **한 글자도 바꾸지 않고 그대로** 쓴다.
3. **글자·숫자·기호·로고·워터마크를 하나도 넣지 않는다** — 차트 눈금·가격표·티커·날짜도 없음. 휴대폰·모니터 화면에도 글자 없이 차트 모양만. 확대해 글자가 보이면 다시 만든다.
4. **사람 얼굴은 보이지 않게** (뒷모습·어깨 너머만).
5. **썸네일 1~3:** 아래쪽 36% 는 어둡고 비어 있게 (글자 2줄 자리) · 오른쪽 위 구석(가로 75~100%, 세로 0~22%) 어둡게 비움 · 오른쪽 아래 구석(가로 82~100%, 세로 82~100%)엔 아무것도 두지 않음.
6. 그림 바로 위에 번호와 저장 경로를 한 줄 적는다. 그림 안에는 쓰지 않는다.
7. **다 만들면 저장소에 넣는다** — `yeomin1024/yeomin1024-ytb` main 브랜치, 표의 경로 그대로. **올리기 전에 JPEG 700KB 이하로** (RGB · 표의 크기).
   - **올리기가 실패한 장만** 그림을 번호 순서대로 한 번 더 보여 준 뒤 이 문장을 그대로 쓴다: **"올리지 못한 그림을 이 순서대로 Claude 대화창에 붙여 넣어 주세요. Claude가 검수한 뒤 각 저장 경로에 올립니다."**

## 1. TH1-ART — 1배는 고점, 3배는 절반 (썸네일 본안)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/TH1-ART.jpg`** — 1536×864

```
Dramatic YouTube thumbnail background, landscape 16:9 (1536x864), dark cinematic stock-chart look, high contrast. Pitch-black background with a faint dark-grey grid. In the upper 64% of the frame: a thin glowing WHITE line starts high on the left, drops sharply, then climbs smoothly back up to touch a horizontal glowing YELLOW DOTTED line near the top (the old peak). Below it, a thick jagged line in alternating RED (up) and BLUE (down) segments starts at the same high point, plunges much deeper, then zigzags violently up and down and ends stuck at only HALF the height of the yellow dotted line, with a small glowing question-mark-shaped spark of light (not a character, just a glow) at its end. The contrast between the white line reaching the dotted peak and the red-blue line stuck halfway must be obvious at a glance. Bottom 36% of the image completely dark and empty. Top-right corner dark and empty. No text, no numbers, no axis labels, no tickers, no logos, no people.
```

## 2. TH2-PHOTO — 어깨 너머 주식 앱 (썸네일 실험안 A)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/TH2-PHOTO.jpg`** — 1536×864

```
Photorealistic YouTube thumbnail background, landscape 16:9 (1536x864), realistic and not exaggerated. Late night in a small Korean apartment, a person seen from behind and slightly above their right shoulder, sitting at a wooden desk, shoulders slumped, head tilted down; the face is NOT visible. They hold a smartphone; the phone screen shows only a stock app chart shape with no text: a long steep BLUE decline followed by one small RED bounce at the very end. Only the phone screen lights the scene, cold blue glow on the hands and desk, warm dim lamp far in the background. The head and phone are inside the middle of the frame horizontally (38% to 66% from the left) and in the upper 64%. Bottom 36% of the image dark and empty (desk in deep shadow). Top-right corner dark. No readable text, no numbers, no logos, no app names, no watermark.
```

## 3. TH3-ART — 같은 꼭대기, 다른 길 (썸네일 실험안 B)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/TH3-ART.jpg`** — 1536×864

```
Dramatic YouTube thumbnail background, landscape 16:9 (1536x864), dark cinematic illustration, high contrast, night sky. One tall mountain peak in the upper middle with a glowing YELLOW DOTTED line across its summit. Two paths lead to the same summit from the bottom left: on the left, a gentle smooth glowing WHITE ramp, with a small white ball already resting on the summit. On the right, a wild roller-coaster track in RED (rising parts) and BLUE (falling parts) with huge drops and loops; a small cart on this track is stuck deep in a valley only halfway up the mountain. The difference (ball at the top, cart stuck halfway) must be clear at a glance. Bottom 36% of the image completely dark and empty. Top-right corner dark and empty. No text, no numbers, no logos, no people.
```

## 4. SC1-REBOUND — 큰 반등에 몸을 숙인 사람 (영상 도입)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SC1-REBOUND.jpg`** — 1920×1080

```
Warm 2D animation style illustration, landscape 16:9 (1920x1080), soft lighting, gentle colors. A young adult seen from behind, sitting on a sofa in a cozy living room in the evening, leaning forward with excitement toward a smartphone held in both hands. The phone screen shows only a chart shape with no text: a long blue decline and one very tall red bar at the end. The person's posture shows hope and excitement; the face is not visible. Leave the lower 25% of the image calm and uncluttered for subtitles. No text, no numbers, no logos.
```

## 5. SC2-LEAK — 흔들릴 때마다 새는 금화 (영상 1장)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SC2-LEAK.jpg`** — 1920×1080

```
Warm 2D animation style illustration, landscape 16:9 (1920x1080), simple clean background. A large wooden seesaw tilting up and down (motion lines). On the seesaw sits a round clay pot full of gold coins; each time the seesaw tips, a few gold coins spill over the rim and fall to the ground, where a small pile of lost coins has gathered. The idea: every swing loses a little. Leave the lower 25% calm for subtitles. No text, no numbers, no logos, no people.
```

## 6. SC3-STORM — 폭풍 바다의 작은 배 (영상 2장)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SC3-STORM.jpg`** — 1920×1080

```
Warm 2D animation style illustration, landscape 16:9 (1920x1080), dramatic but not scary. A small sailboat tossed on huge stormy waves under dark clouds and rain, tilted steeply, sail torn and flapping; waves rise and crash in big up-and-down shapes. Leave the lower 25% of the image (the sea) relatively plain for subtitles. No text, no numbers, no logos, no people visible.
```

## 7. SC4-CALM — 잔잔한 바다를 달리는 배 (영상 3장)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SC4-CALM.jpg`** — 1920×1080

```
Warm 2D animation style illustration, landscape 16:9 (1920x1080), bright and hopeful. The same small sailboat as a storm scene, now on a calm sunny sea with gentle steady wind, sail fully open, moving fast with a long smooth wake behind it toward a bright horizon. Leave the lower 25% of the image (calm water) plain for subtitles. No text, no numbers, no logos, no people visible.
```

## 8. SC5-CHOICE — 휴대폰을 엎어 두고 기다림 (영상 결론)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SC5-CHOICE.jpg`** — 1920×1080

```
Warm 2D animation style illustration, landscape 16:9 (1920x1080), calm and thoughtful mood. A person seen from behind sitting at a desk by a window, the smartphone placed face-down on the desk, a small notepad and pen beside it (blank pages, no writing). Outside the window, rain clouds are slowly clearing and a little sunlight breaks through. The face is not visible. Leave the lower 25% of the image calm for subtitles. No text, no numbers, no logos.
```
