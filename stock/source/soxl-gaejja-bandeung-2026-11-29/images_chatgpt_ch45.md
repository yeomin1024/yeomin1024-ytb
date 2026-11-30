# soxl-gaejja-bandeung-2026-11-29 4·5장 — 배경판 9장 · 물건 시트 12장 · 실루엣 시트 3장 (ChatGPT용 · 1번부터 차례로 모두)

작성: v1.0 — 2026-11-30 — 사용자 지시 "그냥 위기 영상처럼 만들고 물체 요소와 상호작용 위주로 표현하자 인물, 말풍선은 대사에 언급 없으면 나올 필요없고 일단 4,5장만 만들어보자 이미지 생성 명령 알려줘" (+ 위기 편 지시 "최대한 이미지들, 포커스, 화면 효과, 이펙트 요소들 등 모든 기술 사용해서 애니메이션 처럼 동적으로 … 정말 디테일하게 설명이 필요한 부분만 박스"). 기준 대본 = `stock/source/soxl-gaejja-bandeung-2026-11-29/soxl-gaejja-bandeung-2026-11-29.txt` v42 — 4장(문장 74~99) · 5장(100~120).

**어떻게 쓰는가 — 위기 편(한라산)과 같은 길, 주인공은 물건**
- **배경판(1~9번)**: 사람 없는 다큐 사진. Claude 가 코드로 천천히 다가가기·흐림·빨갛게 물들이기·흔들림·번쩍임·입자(비·먼지·물보라)를 얹는다.
- **물건 시트(10~21번)**: 한 장에 같은 물건의 **상태를 칸마다 하나씩**(동전 더미가 커짐 · 금고 문이 열림 · 칩이 금 감 · 자물쇠가 열림 · 저울이 기욺 …). Claude 가 순자홍 바탕을 지워 투명한 물건 조각으로 만들고, 칸을 차례로 바꿔 끼워 **물건이 움직이고 서로 부딪히게** 한다 (동전이 통으로 날아가다 뚜껑이 닫힘 · 금고로 들어감 · 자물쇠가 흔들리다 열림).
- **실루엣 시트(22~24번)**: 대사에 사람이 나오는 곳만 — 엔비디아 최고경영자가 물러남(77) · 전문가 의견이 갈림(95~96) · 금리 결정 발표(109~110). 흰 바탕 검은 실루엣, 칸마다 동작 하나. 말풍선은 Claude 가 코드로.
- 숫자·그래프·날짜·짧은 낱말은 모두 코드가 얹는다 — **그림 속에는 글자·숫자·로고가 하나도 없다** (종이·화면·게시판은 빈 칸).
- ※ 연구·교육용 영상 — 투자 권유가 아니다. 실제 인물·회사·기관을 닮게 그리지 않는다(재연).

| 번호 | 저장 경로 (모두 `stock/source/soxl-gaejja-bandeung-2026-11-29/` 아래) | 칸 | 무엇 | 대본 (문장) |
|---|---|---|---|---|
| 1 | `images/PLT-01-TRADING.jpg` | 배경 | 어두운 트레이딩 룸 · 빈 모니터 벽 | 74~76 · 79~81 · 97~99 |
| 2 | `images/PLT-02-WAFER.jpg` | 배경 | 반도체 웨이퍼 큰 클로즈업 | 74 · 90~94 · 112~115 |
| 3 | `images/PLT-03-STAGE.jpg` | 배경 | 빈 발표 무대 · 스포트라이트 하나 (옆에서 본) | 77 |
| 4 | `images/PLT-04-OIL.jpg` | 배경 | 해 질 녘 유정 펌프잭 들판 | 78 · 87~89 |
| 5 | `images/PLT-05-BRIEFING.jpg` | 배경 | 빈 기자 회견장 (연단 없음 · 옆에서 본) | 82~86 · 109~110 · 116~117 |
| 6 | `images/PLT-06-STUDIO.jpg` | 배경 | 토론 스튜디오 (가운데 작은 탁자 · 의자 없음) | 95~96 |
| 7 | `images/PLT-07-VAULT.jpg` | 배경 | 은행 금고실 · 둥근 금고 문 | 100~102 |
| 8 | `images/PLT-08-SEA.jpg` | 배경 | 폭풍 치는 저녁 바다 | 107~108 |
| 9 | `images/PLT-09-SUNRISE.jpg` | 배경 | 해 뜨는 도시 스카이라인 | 118~120 |
| 10 | `images/OBJ-01-COINS.jpg` | 2×2 | 금색 동전: 작은 더미 · 중간 더미 · 큰 더미 · 동전 한 닢 | 100~102 · 111 |
| 11 | `images/OBJ-02-JAR.jpg` | 2×2 | 유리 통: 빈 통(뚜껑 열림) · 반쯤 찬 통(열림) · 반쯤 찬 통(닫힘) · 가득 찬 통(열림) | 100 · 102 |
| 12 | `images/OBJ-03-SAFE.jpg` | 2×2 | 작은 금고: 닫힘 · 조금 열림 · 활짝 열림(빈) · 활짝 열림(동전 기둥) | 101 · 102 |
| 13 | `images/OBJ-04-PHONE.jpg` | 2×2 | 휴대폰: 엎어짐(가장자리 붉은 빛) · 반쯤 들림 · 세워짐(빈 화면 빛) · 세워짐(꺼진 화면) | 102 |
| 14 | `images/OBJ-05-CHIP.jpg` | 2×2 | AI 반도체 칩: 온전·파란 빛 · 가는 금 · 큰 금·빛 약함 · 갈라짐·꺼짐 | 74~76 · 90~94 · 113 |
| 15 | `images/OBJ-06-LOCK.jpg` | 2×2 | 자물쇠: 잠김 · 잠김(왼쪽 기욺) · 잠김(오른쪽 기욺) · 열림 | 81 · 97 · 117~118 |
| 16 | `images/OBJ-07-PAPERS.jpg` | 2×2 | 실적 보고서(빈 표·빈 그래프 칸) · 같은 보고서 위 돋보기 · 접힌 신문 · 펼친 신문 | 85 · 91 · 94 · 112~115 |
| 17 | `images/OBJ-08-SCALE.jpg` | 2×2 | 저울: 왼쪽으로 기욺 · 수평 · 오른쪽으로 기욺 · 무게추 하나 | 96~98 |
| 18 | `images/OBJ-09-BASKET.jpg` | 3×3 | 장바구니 빈·가득 · 칩 · 서버 랙 · 쇼핑백 · 약병 · 작은 자동차 · 집 모형 · 기름통 | 78 · 88 · 111 |
| 19 | `images/OBJ-10-CALENDAR.jpg` | 3×2 | 탁상 달력 닫힘·펼침(빈 장) · 공장 모형 · 빈 종이 꽂힌 게시판 · 가게 모형 · 사원증 줄 | 104~106 · 112 · 116 |
| 20 | `images/OBJ-11-BOAT.jpg` | 2×2 | 종이배: 왼쪽 기욺 · 바로 섬 · 오른쪽 기욺 · 닻 | 107~108 |
| 21 | `images/OBJ-12-HOURGLASS.jpg` | 2×2 | 모래시계: 위 가득 · 반 · 위 빔 · 돋보기 | 100 · 119~120 |
| 22 | `images/SIL-01-CEO.jpg` | 2×2 | 정장 남성 실루엣이 무대에서 왼쪽으로 걸어 나감 4단계 | 77 |
| 23 | `images/SIL-02-EXPERTS.jpg` | 2×2 | 의자에 앉은 전문가 둘: A 손짓 · A 가만히 · B 손짓 · B 가만히 | 95~96 |
| 24 | `images/SIL-03-SPEAKER.jpg` | 2×2 | 연단과 발표자: 서 있음 · 한 손 들고 말함 · 고개 숙여 종이 봄 · 한 걸음 물러남 | 109~110 · 117 |

## ChatGPT에게 — 이 파일을 읽으면 할 일
0. **이 주소를 지금 새로 열어 그 내용만 쓴다** — 이 대화에서 예전에 읽은 파일·프롬프트(다른 편의 웹툰·종이 인형극·실사 사진·실루엣 포함)가 있어도 쓰지 않는다. 답의 첫 줄에 이 파일 맨 위 '작성:' 줄을 그대로 옮겨 적는다.
1. 아래 1~24번 **24장을 번호 순서대로 모두** 만든다. 질문하지 말고, 한 장을 만든 뒤 멈추지 말고 다음 장으로 넘어간다. 이미지 한도 때문에 멈추면 사용자가 `계속`이라고 보낸다 → 아직 안 만든 번호부터.
2. 프롬프트(``` 안)를 **한 글자도 바꾸지 않고 그대로** 쓰고, 앞에 아래 블록을 붙인다.
   - **배경판(1~9번)**: 배경판 화풍 → 프롬프트.
   - **물건 시트(10~21번)**: 물건 시트 화풍 → 프롬프트.
   - **실루엣 시트(22~24번)**: 실루엣 시트 화풍 → 프롬프트.
3. **물건 시트·실루엣 시트는 그림이 아니라 '부품'이다** — 영상에서 칸을 잘라 차례로 바꿔 보여 준다. 그래서 반드시:
   - 칸 선을 그리지 않고, 칸마다 물건(사람) 하나만, 칸 가운데에, 칸 밖으로 나가거나 옆 칸에 닿지 않게.
   - **같은 물건은 모든 칸에서 크기·각도·위치가 같고, 바뀌는 것만 바뀐다** (뚜껑·문·금·기울기·모래 높이). 그래야 칸을 바꿔 끼울 때 물건이 튀지 않는다.
   - 물건 시트 바탕은 **순자홍(#FF00FF) 한 가지 색**, 그림자·바닥·반사 없음. 물건 안에는 자홍·분홍색을 쓰지 않는다.
   - 실루엣 시트 바탕은 **순백(#FFFFFF)**, 사람은 **순흑(#000000)** 한 덩어리.
4. **배경판은 비워 둔다** — 사람·물건이 올라올 자리이므로 프롬프트가 비우라고 한 곳에 아무것도 두지 않는다. 9장이 한 편의 다큐처럼 같은 색감(어둡고 차가운 남색 + 실제 조명에서만 따뜻한 빛, 낮은 채도, 옅은 필름 그레인).
5. **글자·숫자·로고·국기·문장(紋章)·워터마크를 하나도 넣지 않는다** — 모니터·종이·신문·게시판·달력·간판에도 없음 (빈 칸이나 단순한 무늬만). 실제 회사·기관·인물을 닮게 그리지 않는다. 만든 뒤 확대해 글자처럼 보이는 것이 있으면 다시 만든다.
6. 그림 바로 위에 번호와 저장 경로를 한 줄 적는다 (`1. stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-01-TRADING.jpg`). 그림 안에는 쓰지 않는다.
7. **검사 (물건 시트·실루엣 시트, 올리기 전에)** — 파이썬으로 돌려 `OK` 가 나와야 올린다. `칸 넘음`·`빈 칸`이면 더 작게 · 여백을 넓게 다시 만든다.
   ```python
   from PIL import Image
   import numpy as np
   def check(path, cols, rows, bg="magenta", margin=0.06):
       a = np.array(Image.open(path).convert("RGB")).astype(int)
       r, g, b = a[..., 0], a[..., 1], a[..., 2]
       fill = ~((r > 200) & (b > 200) & (g < 90)) if bg == "magenta" else ~((r > 235) & (g > 235) & (b > 235))
       h, w = fill.shape; ch, cw = h // rows, w // cols; bad = []
       for i in range(rows):
           for j in range(cols):
               c = fill[i*ch:(i+1)*ch, j*cw:(j+1)*cw]
               if c.sum() < 500: bad.append((i, j, "빈 칸")); continue
               my, mx = int(ch * margin), int(cw * margin)
               edge = c[:my].sum() + c[-my:].sum() + c[:, :mx].sum() + c[:, -mx:].sum()
               if edge > 50: bad.append((i, j, "칸 넘음"))
       print("OK" if not bad else bad)
   # 예: check("OBJ-01-COINS.jpg", 2, 2) · check("OBJ-09-BASKET.jpg", 3, 3) · check("SIL-01-CEO.jpg", 2, 2, bg="white")
   ```
8. **다 만들면 저장소에 넣는다 — 저장 경로 그대로.**
   - 저장소 `yeomin1024/yeomin1024-ytb` main 브랜치, 표의 파일 이름 그대로 (대소문자·하이픈까지).
   - **JPEG `.jpg` · RGB · 700KB 이하** — 배경판 1536×864 · 2×2·3×2 시트 1536×1024 · 3×3 시트 1536×1536. 품질 90부터 5씩 낮춰 700KB 아래가 될 때까지 (GitHub 앱은 약 768KB 를 넘는 파일을 잘라 올려 깨진다). 올린 뒤 GitHub 의 파일 크기(바이트)가 내 파일과 같은지 확인.
     ```python
     from PIL import Image
     import os
     def save_jpg(src, dst, size, limit=700_000):
         im = Image.open(src).convert("RGB")
         if im.size != size:
             w, h = im.size; s = max(size[0] / w, size[1] / h)
             im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
             l, t = (im.width - size[0]) // 2, (im.height - size[1]) // 2
             im = im.crop((l, t, l + size[0], t + size[1]))
         q = 90
         while True:
             im.save(dst, "JPEG", quality=q, optimize=True, progressive=True)
             if os.path.getsize(dst) <= limit or q <= 50: break
             q -= 5
         print(dst, os.path.getsize(dst), im.size, "q", q)
     ```
   - **GitHub 앱으로 장마다 커밋.** 커밋 메시지: `[stock] soxl-gaejja-bandeung-2026-11-29 <파일 이름> 이미지`. 다 올리면 올린 파일 경로와 커밋 링크를 목록으로 적는다.
   - **올리기가 실패한 장만** 그림을 번호 순서대로 한 번 더 보여 준 뒤 이 문장을 그대로 쓴다: **"올리지 못한 그림을 이 순서대로 Claude 대화창에 붙여 넣어 주세요. Claude가 검수한 뒤 각 저장 경로에 올립니다."**

## 배경판 화풍 (1~9번 — 맨 앞에 그대로 붙임)

```
STYLE-PLATE: a photorealistic documentary still, like a frame from a serious Korean TV economics documentary. Full-bleed landscape 1536x864, cinematic 16:9 composition, shallow depth of field, subtle film grain. Dark moody palette: deep navy and cool blue shadows, low saturation, soft contrast; warm or red light only from practical light sources described in the picture. No people and no animals unless described. Absolutely no text, letters, numbers, logos, flags, emblems, brand marks or watermarks anywhere — every screen, paper, sign and board is blank. Keep the areas described as empty clean and uncluttered, because objects and graphics will be placed there later.
```

## 물건 시트 화풍 (10~21번 — 맨 앞에 그대로 붙임)

```
STYLE-OBJECT-SHEET: a production cut-out sheet of photorealistic objects for a motion-graphics documentary. Canvas as stated in the prompt (1536x1024 for 2x2 and 3x2 grids, 1536x1536 for a 3x3 grid). Background: one flat pure magenta color (#FF00FF) everywhere — no floor, no table, no cast shadow, no reflection, no gradient, no texture, no vignette, no frame, no grid lines. The canvas is divided into an invisible grid of equal cells (the grid is NOT drawn). Each cell holds exactly one object, centered in its cell, fully inside it with at least 8% empty magenta margin on every side, never touching a neighboring cell. Studio product-photo realism: soft key light from the upper left, a cool blue rim light, a three-quarter front view seen slightly from above. When the same object appears in several cells, it keeps exactly the same size, angle and position in every cell — only the described change differs (lid, door, crack, tilt, sand level, glow). The objects contain no magenta, pink or purple colors. Absolutely no text, letters, numbers, logos or brand marks — papers, screens and boards are blank.
```

## 실루엣 시트 화풍 (22~24번 — 맨 앞에 그대로 붙임)

```
SPRITE-SHEET STYLE: a clean production sprite sheet of human silhouettes for a documentary animation. Canvas exactly 1536x1024, landscape. Background: one flat pure white (#FFFFFF) everywhere — no floor, no ground line, no cast shadow, no gradient, no texture, no vignette, no frame, no grid lines, no borders. Every figure and every object is one solid flat pure black (#000000) shape with crisp clean edges — no inner lines, no gray shading, no highlights, no face, no visible clothing details inside the shape; only the outer outline shows the clothing and posture. Realistic adult human proportions (about 7.5 heads tall) and natural, believable posture like a real person filmed from the side — not cartoon, not chibi, not a stick figure. The people are anonymous and must not resemble any real person. The canvas is divided into an invisible 2x2 grid of equal cells (the grid is NOT drawn). Each cell holds exactly one pose, centered horizontally, fully inside the cell with at least 40 pixels of white margin on every side, never touching a neighboring cell. In every cell the same character is drawn at exactly the same size, and the soles of the feet (or the chair or podium base) rest on the same invisible horizontal line at 90% of the cell height. Absolutely no text, letters, numbers, labels, arrows, logos or watermarks.
```

---

## 1. PLT-01-TRADING — 어두운 트레이딩 룸, 빈 모니터 벽

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-01-TRADING.jpg`** — JPEG 700KB 이하 · 1536×864

```
A dark, empty trading room at night. The far wall is a large grid of computer monitors (four rows of six), all seen straight from the front, every screen glowing an even dim blue-gray with nothing on it. Rows of empty desks with chairs in the foreground fall into shadow and soft blur. The monitor wall fills the upper two thirds of the picture, from about 10% to 90% of the width. Cold blue light from the screens, a faint red reflection on the glossy desks.
```

## 2. PLT-02-WAFER — 반도체 웨이퍼 큰 클로즈업

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-02-WAFER.jpg`** — JPEG 700KB 이하 · 1536×864

```
An extreme close-up of a large silicon wafer lying flat, seen at a low angle, its surface a grid of tiny rectangular chip dies reflecting iridescent blue and violet light. The wafer fills the lower half of the frame and curves away into soft blur; the upper half is a dark, out-of-focus clean-room background with cool blue light. The center of the frame is calm and uncluttered.
```

## 3. PLT-03-STAGE — 빈 발표 무대, 스포트라이트 하나 (옆에서 본)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-03-STAGE.jpg`** — JPEG 700KB 이하 · 1536×864

```
A large, empty keynote stage seen from the side of the audience, slightly from below. A single white spotlight falls from above onto the right part of the stage floor, making a bright oval of light; the rest of the stage is dark. The flat stage floor edge runs straight across the picture at about 78% of the image height, and the floor above that line is completely empty. Behind the stage, a huge blank dark screen. The audience seats in the foreground are dark silhouettes of empty chairs, out of focus. No people.
```

## 4. PLT-04-OIL — 해 질 녘 유정 펌프잭 들판

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-04-OIL.jpg`** — JPEG 700KB 이하 · 1536×864

```
A wide oil field at dusk: several oil pump jacks stand in a row across a flat dry plain, dark against a deep red-orange sunset sky that fades to navy blue at the top. A few distant storage tanks and thin pipelines. The upper middle of the sky is clean and empty. Moody, warm red light low on the horizon, cool blue shadows on the ground. No people, no vehicles, no text or markings on any equipment.
```

## 5. PLT-05-BRIEFING — 빈 기자 회견장 (연단 없음 · 옆에서 본)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-05-BRIEFING.jpg`** — JPEG 700KB 이하 · 1536×864

```
An empty, formal press-briefing room seen from the side at eye level. A plain dark-blue curtain backdrop with no emblem, seal, flag or text. The flat carpeted floor runs straight across the picture at about 85% of the image height, and the floor area from 35% to 65% of the width is completely empty (a podium will be placed there later). Two soft spotlights light the empty center. Rows of empty reporters' chairs in the dark foreground, out of focus. No people.
```

## 6. PLT-06-STUDIO — 토론 스튜디오 (가운데 작은 탁자 · 의자 없음)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-06-STUDIO.jpg`** — JPEG 700KB 이하 · 1536×864

```
A modern TV debate studio seen straight from the front at eye level, dark navy with cool blue rim lights and a blank glowing panel wall behind. In the exact center stands a small round table with two glasses of water. The floor runs straight across at about 88% of the image height. The left third and the right third of the floor are completely empty (two seated guests will be placed there later, facing each other). No chairs, no people, no text, no logos.
```

## 7. PLT-07-VAULT — 은행 금고실, 둥근 금고 문

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-07-VAULT.jpg`** — JPEG 700KB 이하 · 1536×864

```
Inside a bank vault room: on the right side a huge round steel vault door stands half open, its thick bolts gleaming; the walls are lined with rows of closed steel safe-deposit boxes (blank, no numbers). Cool teal-blue light, polished floor with soft reflections. The left half of the floor and the center are empty and uncluttered (objects will be placed there later). No people, no text, no numbers.
```

## 8. PLT-08-SEA — 폭풍 치는 저녁 바다

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-08-SEA.jpg`** — JPEG 700KB 이하 · 1536×864

```
A stormy sea at dusk seen from just above the water: dark steel-blue waves with white spray, heavy low clouds, a thin line of cold light on the horizon. The water surface in the center of the picture is a broad, relatively clear area of rolling waves (a small paper boat will be placed there later). Far away on the right, a tiny lighthouse beam. No boats, no people, no text.
```

## 9. PLT-09-SUNRISE — 해 뜨는 도시 스카이라인

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-09-SUNRISE.jpg`** — JPEG 700KB 이하 · 1536×864

```
A city skyline at sunrise seen from a high vantage point: towers in dark blue silhouette, the sun just rising behind them on the right, warm golden light spreading across a sky that is still deep blue at the top. Morning haze over the streets. The upper left two thirds of the sky are clean and empty (a rising line graph will be drawn there later). No text, no logos on buildings.
```

## 10. OBJ-01-COINS — 금색 동전 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-01-COINS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. Plain gold coins with smooth faces and a simple raised rim (no letters, numbers or symbols on the coins). Top-left: a small pile of about 6 gold coins. Top-right: a medium pile of about 15 coins. Bottom-left: a large pile of about 30 coins. Bottom-right: one single gold coin standing slightly tilted.
```

## 11. OBJ-02-JAR — 유리 통 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-02-JAR.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same clear glass jar with a dark steel screw lid, identical size, angle and position in every cell (blank, no label). Top-left: empty jar, lid lifted and floating just above the open mouth. Top-right: jar half full of plain gold coins, lid lifted above the mouth. Bottom-left: jar half full of gold coins, lid screwed shut. Bottom-right: jar full to the top with gold coins, lid lifted above the mouth.
```

## 12. OBJ-03-SAFE — 작은 금고 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-03-SAFE.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same small dark teal-green steel safe with a round dial and a handle, identical size, angle and position in every cell (no numbers on the dial, no text). Top-left: door closed. Top-right: door slightly open, a thin gap of warm light inside. Bottom-left: door swung wide open, the inside empty. Bottom-right: door swung wide open, two neat stacks of plain gold coins inside.
```

## 13. OBJ-04-PHONE — 휴대폰 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-04-PHONE.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same modern black smartphone with no logo, identical size in every cell. Top-left: lying face-down, a faint red glow leaking from under its edges. Top-right: lifted and tilted halfway up, the screen edge glowing. Bottom-left: standing upright facing the viewer, the screen an even bright pale-blue glow with nothing on it. Bottom-right: standing upright facing the viewer, the screen dark and off.
```

## 14. OBJ-05-CHIP — AI 반도체 칩 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-05-CHIP.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same large square AI processor chip (a dark package with a metallic heat spreader and fine gold pins around the edges, no text or logo), identical size, angle and position in every cell. Top-left: intact, glowing with a soft cool blue light along its circuit lines. Top-right: a thin hairline crack across one corner, the blue glow slightly dimmer. Bottom-left: a large crack across the middle, the glow weak and flickering. Bottom-right: split by deep cracks, completely dark.
```

## 15. OBJ-06-LOCK — 자물쇠 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-06-LOCK.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same heavy steel padlock with a dark body and a polished shackle (no text, no brand), identical size in every cell. Top-left: locked, hanging straight. Top-right: locked, tilted about 12 degrees to the left as if shaken. Bottom-left: locked, tilted about 12 degrees to the right. Bottom-right: open — the shackle released and swung up, hanging straight.
```

## 16. OBJ-07-PAPERS — 실적 보고서 · 신문 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-07-PAPERS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: a single printed earnings report page lying flat, seen slightly from above, with an empty table of gray lines and two empty rectangular chart boxes — no letters, no numbers. Top-right: the exact same report page with a round magnifying glass resting over the middle row of the table. Bottom-left: a folded newspaper with blank gray headline blocks and blank photo boxes — no letters. Bottom-right: the same newspaper opened wide, blank gray text blocks — no letters.
```

## 17. OBJ-08-SCALE — 저울 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-08-SCALE.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same classic brass balance scale with two empty round pans hanging from a beam on a central post, identical size and position of the post in every cell. Top-left: the beam tipped down to the left. Top-right: the beam perfectly level. Bottom-left: the beam tipped down to the right. Bottom-right: one small cubic brass weight standing alone.
```

## 18. OBJ-09-BASKET — 장바구니와 업종 물건 (3×3)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-09-BASKET.jpg`** — JPEG 700KB 이하 · 1536×1536

```
Canvas 1536x1536, an invisible 3x3 grid. Row 1: an empty woven shopping basket with two handles; the same basket full of small assorted goods; a single computer processor chip on a small tray. Row 2: a small server rack with blinking blue lights; a paper shopping bag; a white medicine bottle with a plain cap. Row 3: a small toy-like car model; a small house model; a dark steel oil barrel. All objects plain, no text, no logos.
```

## 19. OBJ-10-CALENDAR — 달력과 경제 지표 물건 (3×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-10-CALENDAR.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 3x2 grid. Row 1: a standing desk calendar with its cover closed (blank cover); the same desk calendar opened to a blank page with an empty grid of squares (no numbers); a miniature factory model with two smoking chimneys. Row 2: a small cork notice board with several blank white papers pinned to it; a miniature shop storefront with a striped awning and an empty window (no sign text); a neat row of four blank employee ID badges hanging on lanyards.
```

## 20. OBJ-11-BOAT — 종이배와 닻 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-11-BOAT.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same small white paper boat folded from plain paper (no printing), identical size in every cell, seen from the side. Top-left: tilted about 20 degrees to the left. Top-right: upright and level. Bottom-left: tilted about 20 degrees to the right. Bottom-right: a small dark iron anchor with a short chain.
```

## 21. OBJ-12-HOURGLASS — 모래시계와 돋보기 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-12-HOURGLASS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. The same glass hourglass with a dark wooden frame and golden sand, identical size and position in every cell. Top-left: the top bulb full of sand, the bottom empty. Top-right: half the sand in the top, half in the bottom, a thin falling stream. Bottom-left: the top empty, all sand in the bottom. Bottom-right: a round magnifying glass with a dark handle, tilted.
```

## 22. SIL-01-CEO — 무대에서 걸어 나가는 정장 남성 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/SIL-01-CEO.jpg`** — JPEG 700KB 이하 · 1536×1024

```
The same anonymous man in a plain business suit, seen from the side, walking slowly to the LEFT, head slightly lowered, one walk cycle in four steps in reading order (top-left, top-right, bottom-left, bottom-right): 1. right foot forward, 2. feet passing, 3. left foot forward, 4. feet passing. Same size in every cell, soles on the same line.
```

## 23. SIL-02-EXPERTS — 마주 앉은 전문가 둘 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/SIL-02-EXPERTS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Two different anonymous experts, each seated on a simple armless chair (the chair is part of the black silhouette), seen from the side. Expert A is a man facing RIGHT; Expert B is a woman with shoulder-length hair facing LEFT. Top-left: A leaning forward, one hand raised in an explaining gesture. Top-right: A sitting back calmly, hands on knees. Bottom-left: B leaning forward, one hand raised, palm out, as if saying "wait". Bottom-right: B sitting back calmly, hands folded. Same size for each person in their two cells, chair legs on the same line.
```

## 24. SIL-03-SPEAKER — 연단과 발표자 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/SIL-03-SPEAKER.jpg`** — JPEG 700KB 이하 · 1536×1024

```
An anonymous official in a suit standing behind a simple speaker's podium with a small microphone, seen from the side, facing RIGHT; the podium is part of the black silhouette and stays exactly the same in every cell. Top-left: standing straight, hands resting on the podium. Top-right: speaking, one hand raised to shoulder height. Bottom-left: head lowered, looking down at papers on the podium. Bottom-right: one step back from the podium, hands at the sides.
```
