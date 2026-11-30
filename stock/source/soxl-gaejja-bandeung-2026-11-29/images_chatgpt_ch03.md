# soxl-gaejja-bandeung-2026-11-29 도입~3장 — 배경판 4장 · 물건 시트 4장 · 실루엣 시트 2장 (ChatGPT용 · 1번부터 차례로 모두)

작성: v1.0 — 2026-11-30 — 사용자 지시 "이제 나머지 부분도 이미지 생성 명령 알려줘" — 도입~3장(문장 1~73), 4·5장과 같은 길(위기 영상 꼴 · 대본이 말하는 대상 그대로 · 사람은 대사에 나올 때만). 4·5장에서 받은 16장(PLT-01~07 · OBJ-01~06 · SIL-01~03 — `images_chatgpt_ch45.md` v1.1)은 그대로 다시 쓰고, **새로 필요한 대상 10장만**. 장면표 `stock/source/soxl-gaejja-bandeung-2026-11-29/video_plan_ch03.md` v1.0. (도입 정지 사진 요청 `images_chatgpt_intro.md` v1.0 은 이것으로 바뀜 — 쓰지 않음.)

**어떻게 쓰는가 — 4·5장과 같음**
- **배경판(1~4번)**: 사람 없는 다큐 사진. Claude 가 코드로 다가가기·흐림·빨갛게 물들이기·흔들림·번쩍임을 얹는다.
- **물건 시트(5~8번)**: 대본에 나오는 실제 대상만 — 칸마다 물건 하나(또는 같은 물건의 상태 하나). 순자홍 바탕을 지워 투명 조각으로 만들어 화면에서 움직이고 겹치게 한다 (차단기가 내려가고 올라감 · 가격표가 쌓임 · 증서에서 동전이 나옴).
- **실루엣 시트(9~10번)**: 대사에 사람이 나오는 곳만 — 매수를 기다리던 분·이미 물린 분(3) · '여러분'(15·21) · 금리를 정하는 투표에서 반대한 두 명(64). 말풍선은 Claude 가 코드로. 미국 중앙은행 의장이 말하는 장면(17·24·39)은 4·5장의 발표자 실루엣(SIL-03)을 다시 씀.
- 그래프·숫자·날짜·기사 제목·짧은 낱말은 모두 코드가 얹는다 — **그림 속에는 글자·숫자·로고가 하나도 없다**.
- ※ 연구·교육용 영상 — 투자 권유가 아니다. 실제 인물·회사·기관·나라 상징을 닮게 그리지 않는다(재연).

| 번호 | 저장 경로 (모두 `stock/source/soxl-gaejja-bandeung-2026-11-29/` 아래) | 칸 | 무엇 | 대본 (문장) |
|---|---|---|---|---|
| 1 | `images/PLT-08-WINDOW.jpg` | 배경 | 새벽 거실 창가 (옆에서 본 · 바닥 선 비움) | 3 |
| 2 | `images/PLT-09-PORT.jpg` | 배경 | 해 질 녘 컨테이너 항구 · 크레인 · 출입 차단기 자리 비움 | 36 · 48 · 67 · 69~70 |
| 3 | `images/PLT-10-STREET.jpg` | 배경 | 사람이 사라진 밤 도심 거리 (2020년 봄 느낌) | 45 · 53 · 67 |
| 4 | `images/PLT-11-MEETING.jpg` | 배경 | 금리를 정하는 회의실 · 긴 탁자 (의자·사람 없음 · 옆에서 본) | 63~64 |
| 5 | `images/OBJ-07-PRICES.jpg` | 2×2 | 물가: 식료품이 담긴 카트 · 빈 가격표 묶음 · 긴 영수증(빈 줄) · 빈 주유소 가격판 | 12 · 24 · 32 · 36 · 53 · 70 |
| 6 | `images/OBJ-08-BOND.jpg` | 2×2 | 채권 증서(빈 칸) · 증서 묶음 · 금화 더미 · 집 모형(가계) | 14 · 18~19 · 24 |
| 7 | `images/OBJ-09-TRADE.jpg` | 2×2 | 닫힌 컨테이너 · 칩 상자가 실린 열린 컨테이너 · 차단기 올라감 · 차단기 내려감 | 36 · 48 · 69~70 |
| 8 | `images/OBJ-10-COVID.jpg` | 2×2 | 코로나 바이러스 모형 · 마스크 · 손 소독제 · 체온계 | 45 · 53 · 67 |
| 9 | `images/SIL-04-INVESTORS.jpg` | 2×2 | 개인 투자자: 서서 휴대폰을 봄 · 서서 엄지를 화면에 가져감(기다리던 분) · 의자에 앉아 두 손으로 머리를 감쌈(물린 분) · 의자에 앉아 휴대폰을 들여다봄(여러분) | 3 · 15 · 21~22 |
| 10 | `images/SIL-05-MEMBERS.jpg` | 2×2 | 의자에 앉은 위원: A 손 내림 · A 손 듦 · B 손 내림 · B 손 듦 | 64 |

## ChatGPT에게 — 이 파일을 읽으면 할 일
0. **이 주소를 지금 새로 열어 그 내용만 쓴다** — 이 대화에서 예전에 읽은 파일·프롬프트(이 편의 4·5장 16장 요청 · 도입 정지 사진 요청 · 다른 편 그림 포함)가 있어도 쓰지 않는다. 답의 첫 줄에 이 파일 맨 위 '작성:' 줄을 그대로 옮겨 적는다.
1. 아래 1~10번 **10장을 번호 순서대로 모두** 만든다. 질문하지 말고, 한 장을 만든 뒤 멈추지 말고 다음 장으로 넘어간다. 이미지 한도 때문에 멈추면 사용자가 `계속`이라고 보낸다 → 아직 안 만든 번호부터.
2. 프롬프트(``` 안)를 **한 글자도 바꾸지 않고 그대로** 쓰고, 앞에 아래 블록을 붙인다.
   - **배경판(1~4번)**: 배경판 화풍 → 프롬프트.
   - **물건 시트(5~8번)**: 물건 시트 화풍 → 프롬프트.
   - **실루엣 시트(9~10번)**: 실루엣 시트 화풍 → 프롬프트.
3. **물건 시트·실루엣 시트는 그림이 아니라 '부품'이다** — 영상에서 칸을 잘라 따로 움직인다. 그래서 반드시:
   - 칸 선을 그리지 않고, 칸마다 물건(사람) 하나만, 칸 가운데에, 칸 밖으로 나가거나 옆 칸에 닿지 않게.
   - **같은 물건(사람)의 상태 칸은 크기·각도·위치가 같고, 바뀌는 것만 바뀐다** (차단기 팔 · 손 · 자세).
   - 물건 시트 바탕은 **순자홍(#FF00FF) 한 가지 색**, 그림자·바닥·반사 없음. 물건 안에는 자홍·분홍색을 쓰지 않는다.
   - 실루엣 시트 바탕은 **순백(#FFFFFF)**, 사람(과 의자)은 **순흑(#000000)** 한 덩어리.
4. **배경판은 비워 둔다** — 사람·물건·그래프가 올라올 자리이므로 프롬프트가 비우라고 한 곳에 아무것도 두지 않는다. 4·5장 배경판과 한 편처럼 같은 색감(어둡고 차가운 남색 + 실제 조명에서만 따뜻한 빛, 낮은 채도, 옅은 필름 그레인).
5. **글자·숫자·로고·국기·문장(紋章)·워터마크를 하나도 넣지 않는다** — 컨테이너·가격표·영수증·증서·간판·상자에도 없음 (빈 칸이나 단순한 무늬만). 실제 회사·기관·인물을 닮게 그리지 않는다. 만든 뒤 확대해 글자처럼 보이는 것이 있으면 다시 만든다.
6. 그림 바로 위에 번호와 저장 경로를 한 줄 적는다 (`1. stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-08-WINDOW.jpg`). 그림 안에는 쓰지 않는다.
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
   # 예: check("OBJ-07-PRICES.jpg", 2, 2) · check("SIL-04-INVESTORS.jpg", 2, 2, bg="white")
   ```
8. **다 만들면 저장소에 넣는다 — 저장 경로 그대로.**
   - 저장소 `yeomin1024/yeomin1024-ytb` main 브랜치, 표의 파일 이름 그대로 (대소문자·하이픈까지).
   - **JPEG `.jpg` · RGB · 700KB 이하** — 배경판 1536×864 · 2×2 시트 1536×1024. 품질 90부터 5씩 낮춰 700KB 아래가 될 때까지 (GitHub 앱은 약 768KB 를 넘는 파일을 잘라 올려 깨진다). 올린 뒤 GitHub 의 파일 크기(바이트)가 내 파일과 같은지 확인.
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

## 배경판 화풍 (1~4번 — 맨 앞에 그대로 붙임)

```
STYLE-PLATE: a photorealistic documentary still, like a frame from a serious Korean TV economics documentary. Full-bleed landscape 1536x864, cinematic 16:9 composition, shallow depth of field, subtle film grain. Dark moody palette: deep navy and cool blue shadows, low saturation, soft contrast; warm or red light only from practical light sources described in the picture. No people and no animals unless described. Absolutely no text, letters, numbers, logos, flags, emblems, brand marks or watermarks anywhere — every screen, paper, sign and board is blank. Keep the areas described as empty clean and uncluttered, because objects and graphics will be placed there later.
```

## 물건 시트 화풍 (5~8번 — 맨 앞에 그대로 붙임)

```
STYLE-OBJECT-SHEET: a production cut-out sheet of photorealistic objects for a motion-graphics documentary. Canvas exactly 1536x1024 (an invisible 2x2 grid). Background: one flat pure magenta color (#FF00FF) everywhere — no floor, no table, no cast shadow, no reflection, no gradient, no texture, no vignette, no frame, no grid lines. The canvas is divided into an invisible grid of equal cells (the grid is NOT drawn). Each cell holds exactly one object, centered in its cell, fully inside it with at least 8% empty magenta margin on every side, never touching a neighboring cell. Studio product-photo realism: soft key light from the upper left, a cool blue rim light, a three-quarter front view seen slightly from above. When the same object appears in several cells, it keeps exactly the same size, angle and position in every cell — only the described change differs (lid, door, crack, tilt, sand level, glow). The objects contain no magenta, pink or purple colors. Absolutely no text, letters, numbers, logos or brand marks — papers, screens and boards are blank.
```

## 실루엣 시트 화풍 (9~10번 — 맨 앞에 그대로 붙임)

```
SPRITE-SHEET STYLE: a clean production sprite sheet of human silhouettes for a documentary animation. Canvas exactly 1536x1024, landscape. Background: one flat pure white (#FFFFFF) everywhere — no floor, no ground line, no cast shadow, no gradient, no texture, no vignette, no frame, no grid lines, no borders. Every figure and every object is one solid flat pure black (#000000) shape with crisp clean edges — no inner lines, no gray shading, no highlights, no face, no visible clothing details inside the shape; only the outer outline shows the clothing and posture. Realistic adult human proportions (about 7.5 heads tall) and natural, believable posture like a real person filmed from the side — not cartoon, not chibi, not a stick figure. The people are anonymous and must not resemble any real person. The canvas is divided into an invisible 2x2 grid of equal cells (the grid is NOT drawn). Each cell holds exactly one pose, centered horizontally, fully inside the cell with at least 40 pixels of white margin on every side, never touching a neighboring cell. In every cell the same character is drawn at exactly the same size, and the soles of the feet (or the chair or podium base) rest on the same invisible horizontal line at 90% of the cell height. Absolutely no text, letters, numbers, labels, arrows, logos or watermarks.
```

---

## 1. PLT-08-WINDOW — 새벽 거실 창가 (옆에서 본)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-08-WINDOW.jpg`** — JPEG 700KB 이하 · 1536×864

```
A quiet apartment living room before dawn, seen from the side at eye level. A tall window on the right shows a cold blue pre-dawn city skyline. The flat floor runs straight across the picture at about 86% of the image height, and the floor area from 15% to 55% of the width is completely empty (a standing person will be placed there later). A sofa edge and a small side table in soft shadow at the far left. Cool blue light from the window. No people, no text.
```

## 2. PLT-09-PORT — 해 질 녘 컨테이너 항구

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-09-PORT.jpg`** — JPEG 700KB 이하 · 1536×864

```
A large container port at dusk seen from ground level: rows of stacked shipping containers in muted colors (plain, no markings, no letters), tall ship-to-shore cranes silhouetted against a deep orange-to-navy sky, a container ship at the quay in the distance. In the foreground center a wide empty paved gate lane runs into the port, and the gate area from 35% to 70% of the width is completely empty (a gate barrier and containers will be placed there later). Sodium lights beginning to glow. No people, no vehicles in the gate lane, no text, no logos.
```

## 3. PLT-10-STREET — 사람이 사라진 밤 도심 거리

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-10-STREET.jpg`** — JPEG 700KB 이하 · 1536×864

```
A wide city street at night that is completely deserted, like the first weeks of a pandemic lockdown: closed shop shutters, empty sidewalks, traffic lights reflecting on wet asphalt, office towers with only a few lit windows. Cold blue and sickly green tones, a light mist. The center of the street is empty and uncluttered (objects will be placed there later). No people, no cars, no text, no signs with letters, no logos.
```

## 4. PLT-11-MEETING — 금리를 정하는 회의실 · 긴 탁자 (의자·사람 없음)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/PLT-11-MEETING.jpg`** — JPEG 700KB 이하 · 1536×864

```
A formal, wood-paneled central bank policy meeting room seen from the side at eye level: one very long polished wooden table runs straight across the picture from 8% to 92% of the width, its tabletop edge at about 62% of the image height, with small microphones and closed folders placed evenly along it. There are NO chairs and NO people (seated members will be placed along the near side later). Tall windows with heavy curtains behind, warm desk lamps, otherwise dim cool light. No flags, no seals, no emblems, no text.
```

## 5. OBJ-07-PRICES — 물가 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-07-PRICES.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: a supermarket shopping cart filled with groceries (bread, milk, vegetables, eggs), plain packaging with no text. Top-right: a small stack of blank white price tags with strings. Bottom-left: a long curled paper receipt with only gray lines instead of text. Bottom-right: a gas station price sign with three blank rectangular digit panels (no numbers).
```

## 6. OBJ-08-BOND — 채권 · 이자 · 가계 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-08-BOND.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: a single formal government bond certificate on thick paper with an ornate border and a ribbon seal, all text areas blank (no letters, no numbers, no national emblem). Top-right: a neat stack of the same certificates tied with a ribbon. Bottom-left: a small pile of plain gold coins (no symbols). Bottom-right: a small realistic model of a family house (a household).
```

## 7. OBJ-09-TRADE — 수출 · 관세 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-09-TRADE.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid, all seen from the same three-quarter angle. Top-left: a closed steel shipping container in muted blue, no markings. Top-right: the same container with its doors open, showing stacked trays of computer chips inside. Bottom-left: a red-and-white striped boom barrier gate with its arm raised up (open). Bottom-right: the same boom barrier gate with its arm lowered horizontally (closed).
```

## 8. OBJ-10-COVID — 코로나 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/OBJ-10-COVID.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: a realistic 3D model of a coronavirus particle (a gray sphere with red spike proteins). Top-right: a light-blue disposable face mask. Bottom-left: a pump bottle of hand sanitizer gel with a plain label (no text). Bottom-right: a handheld infrared thermometer.
```

## 9. SIL-04-INVESTORS — 개인 투자자 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/SIL-04-INVESTORS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Anonymous ordinary individual investors, seen from the side, facing RIGHT. Top-left: a young man standing, holding a smartphone at chest height and looking down at it. Top-right: the same man in the same place, his thumb reaching toward the phone screen as if about to press, but hesitating. Bottom-left: a middle-aged man sitting on a simple chair (the chair is part of the black silhouette), elbows on knees, both hands holding his head. Bottom-right: the same seated man leaning forward, holding a smartphone close and staring at it. The standing man is the same size in his two cells; the seated man is the same size in his two cells.
```

## 10. SIL-05-MEMBERS — 금리 투표 위원 (2×2)

**저장 경로: `stock/source/soxl-gaejja-bandeung-2026-11-29/images/SIL-05-MEMBERS.jpg`** — JPEG 700KB 이하 · 1536×1024

```
Anonymous committee members in suits, each seated on a simple armless chair (the chair is part of the black silhouette), seen from the side, facing RIGHT, as if seated at a long meeting table (the table is NOT drawn). Top-left: member A (a man) sitting upright, hands resting forward at table height. Top-right: member A raising one hand high as if voting against. Bottom-left: member B (a woman with hair tied back) sitting upright, hands resting forward at table height. Bottom-right: member B raising one hand high. Same size and same chair position for each member in their two cells, chair legs on the same line.
```

