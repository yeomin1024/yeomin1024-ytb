# soxl-hoebok-2026-12-01 — 배경판 6장 · 물건 시트 3장 · 실루엣 시트 2장 (ChatGPT용 · 1번부터 차례로 모두)

작성: v2.0 — 2026-12-01 — 사용자 지시 "아니 야 올렸던 영상처럼 해야지 왜 딴판으로 했어? 다시 이미지 생성 명령 알려줘" — v1(2D 그림·비유 장면 8장)은 버리고, 올린 SOXL 가짜 반등 편(`stock/source/soxl-gaejja-bandeung-2026-11-29/images_chatgpt_ch03.md`·`_ch45.md`)과 같은 다큐 재연 꼴. 기준 대본 = `stock/source/soxl-hoebok-2026-12-01/soxl-hoebok-2026-12-01.txt` v2 (63줄 · 58문장).

**어떻게 쓰는가 — 앞 SOXL 편과 같은 길, 대본이 말하는 대상 그대로**
- **배경판(1~6번)**: 사람 없는 다큐 사진. Claude 가 코드로 천천히 다가가기·흐림·빨갛게 물들이기·흔들림·번쩍임을 얹는다.
- **물건 시트(7~9번)**: 대본에 나오는 실제 대상만 — 칸마다 물건 하나(또는 같은 물건의 상태 하나). 순자홍 바탕을 지워 투명 조각으로 만들어 화면에서 움직인다 (지폐 다발이 불었다 줄어듦 · 칩이 줄지어 들어섬 · 달력이 넘어감).
- **실루엣 시트(10~11번)**: 대사에 사람이 나오는 곳만. 말풍선은 Claude 가 코드로.
- **그래프·숫자·퍼센트·100원 예시 계산·SOXX/속슬 이름은 모두 코드가 얹는다** — 그림 속에는 글자·숫자·로고가 하나도 없다. 휴대폰은 앞 편 물건 시트 `OBJ-02-PHONE`(세워짐·꺼짐·엎어짐·반쯤 들림)을 다시 쓴다.
- **썸네일은 그리지 않는다** — 앞 편 썸네일 4처럼 Claude 가 실제 종가로 SOXX·SOXL 선 차트를 코드로 그린다.
- 앞 편과 무대가 겹치지 않게 (지하철 · 클린룸 · 식탁 · 증권사 객장 · 중앙은행 건물 밖 · 이른 아침 사무실).
- ※ 연구·교육용 영상 — 투자 권유가 아니다. 실제 인물·회사·기관을 닮게 그리지 않는다(재연).

| 번호 | 저장 경로 (모두 `stock/source/soxl-hoebok-2026-12-01/` 아래) | 칸 | 무엇 | 대본 (줄) |
|---|---|---|---|---|
| 1 | `images/PLT-12-SUBWAY.jpg` | 배경 | 밤 퇴근길 지하철 칸 (사람 없음 · 창밖 어둠 · 가운데 서 있을 자리 비움) | 2~6 |
| 2 | `images/PLT-13-CLEANROOM.jpg` | 배경 | 반도체 공장 클린룸 긴 복도 (노란 조명 · 가운데 비움) | 8~12 |
| 3 | `images/PLT-14-TABLE.jpg` | 배경 | 밤 식탁 위 (스탠드 불빛 · 가운데 빈자리 — 지폐 다발·계산이 올라옴) | 13~27 |
| 4 | `images/PLT-15-BROKERAGE.jpg` | 배경 | 증권사 객장 · 벽 가득한 빈 전광판 (꺼진 화면) · 빈 의자 줄 | 21~24 · 29~36 |
| 5 | `images/PLT-16-CENTRALBANK.jpg` | 배경 | 밤 비 오는 거리에서 본 큰 석조 관청 건물 (깃발·문장·글자 없음) | 37~38 |
| 6 | `images/PLT-17-MORNING.jpg` | 배경 | 이른 아침 조용한 사무실 창가 책상 · 부드러운 햇빛 (가운데 비움) | 40~47 · 58~62 |
| 7 | `images/OBJ-11-CASH.jpg` | 2×2 | 지폐 다발: 10묶음 · 13묶음 · 9묶음 반 · 8묶음 (같은 각도·크기의 한 묶음씩 쌓임) | 13~20 · 55 |
| 8 | `images/OBJ-12-CHIPS.jpg` | 2×2 | 반도체 칩 하나 · 웨이퍼 한 장 · 칩이 줄지어 늘어선 판(30개) · 서버 랙 하나 | 8~9 · 38 |
| 9 | `images/OBJ-13-EVENTS.jpg` | 2×2 | 탁상 달력(빈 칸) · 달력 한 장이 넘어가는 중 · 의사봉과 받침 · 묶은 실적 보고서(빈 표지) | 37~38 |
| 10 | `images/SIL-06-COMMUTER.jpg` | 2×2 | 지하철 손잡이 잡고 선 직장인: 휴대폰 봄 · 몸을 앞으로 숙여 놀람 · 고개 갸웃 · 어깨 처짐 | 2~6 · 33~35 |
| 11 | `images/SIL-07-DECIDE.jpg` | 2×2 | 의자에 앉은 사람: 휴대폰을 내려놓음 · 고개를 젓고 손을 들어 막음(걸러 듣기) · 팔짱 끼고 기다림 · 펜으로 메모 | 49~62 |

## ChatGPT에게 — 이 파일을 읽으면 할 일
0. **이 주소를 지금 새로 열어 그 내용만 쓴다** — 이 대화에서 예전에 읽은 파일·프롬프트(이 편의 v1 요청 · 앞 SOXL 편 그림 포함)가 있어도 쓰지 않는다. 답의 첫 줄에 이 파일 맨 위 '작성:' 줄을 그대로 옮겨 적는다.
1. 아래 1~11번 **11장을 번호 순서대로 모두** 만든다. 질문하지 말고, 한 장을 만든 뒤 멈추지 말고 다음 장으로 넘어간다. 이미지 한도 때문에 멈추면 사용자가 `계속`이라고 보낸다 → 아직 안 만든 번호부터.
2. 프롬프트(``` 안)를 **한 글자도 바꾸지 않고 그대로** 쓰고, 앞에 아래 블록을 붙인다.
   - **배경판(1~6번)**: 배경판 화풍 → 프롬프트.
   - **물건 시트(7~9번)**: 물건 시트 화풍 → 프롬프트.
   - **실루엣 시트(10~11번)**: 실루엣 시트 화풍 → 프롬프트.
3. **물건 시트·실루엣 시트는 그림이 아니라 '부품'이다** — 영상에서 칸을 잘라 따로 움직인다. 그래서 반드시:
   - 칸 선을 그리지 않고, 칸마다 물건(사람) 하나만, 칸 가운데에, 칸 밖으로 나가거나 옆 칸에 닿지 않게.
   - **같은 물건(사람)의 상태 칸은 크기·각도·위치가 같고, 바뀌는 것만 바뀐다** (지폐 묶음 수 · 달력 장 · 손 · 자세).
   - 물건 시트 바탕은 **순자홍(#FF00FF) 한 가지 색**, 그림자·바닥·반사 없음. 물건 안에는 자홍·분홍색을 쓰지 않는다.
   - 실루엣 시트 바탕은 **순백(#FFFFFF)**, 사람(과 의자)은 **순흑(#000000)** 한 덩어리.
4. **배경판은 비워 둔다** — 사람·물건·그래프가 올라올 자리이므로 프롬프트가 비우라고 한 곳에 아무것도 두지 않는다. 앞 SOXL 편 배경판과 같은 색감(어둡고 차가운 남색 + 실제 조명에서만 따뜻한 빛, 낮은 채도, 옅은 필름 그레인).
5. **글자·숫자·로고·국기·문장(紋章)·워터마크를 하나도 넣지 않는다** — 컨테이너·가격표·영수증·증서·간판·상자에도 없음 (빈 칸이나 단순한 무늬만). 실제 회사·기관·인물을 닮게 그리지 않는다. 만든 뒤 확대해 글자처럼 보이는 것이 있으면 다시 만든다.
6. 그림 바로 위에 번호와 저장 경로를 한 줄 적는다 (`1. stock/source/soxl-hoebok-2026-12-01/images/PLT-12-SUBWAY.jpg`). 그림 안에는 쓰지 않는다.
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
   # 예: check("OBJ-11-CASH.jpg", 2, 2) · check("SIL-06-COMMUTER.jpg", 2, 2, bg="white")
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
   - **GitHub 앱으로 장마다 커밋.** 커밋 메시지: `[stock] soxl-hoebok-2026-12-01 <파일 이름> 이미지`. 다 올리면 올린 파일 경로와 커밋 링크를 목록으로 적는다.
   - **올리기가 실패한 장만** 그림을 번호 순서대로 한 번 더 보여 준 뒤 이 문장을 그대로 쓴다: **"올리지 못한 그림을 이 순서대로 Claude 대화창에 붙여 넣어 주세요. Claude가 검수한 뒤 각 저장 경로에 올립니다."**

## 배경판 화풍 (1~6번 — 맨 앞에 그대로 붙임)

```
STYLE-PLATE: a photorealistic documentary still, like a frame from a serious Korean TV economics documentary. Full-bleed landscape 1536x864, cinematic 16:9 composition, shallow depth of field, subtle film grain. Dark moody palette: deep navy and cool blue shadows, low saturation, soft contrast; warm or red light only from practical light sources described in the picture. No people and no animals unless described. Absolutely no text, letters, numbers, logos, flags, emblems, brand marks or watermarks anywhere — every screen, paper, sign and board is blank. Keep the areas described as empty clean and uncluttered, because objects and graphics will be placed there later.
```

## 물건 시트 화풍 (7~9번 — 맨 앞에 그대로 붙임)

```
STYLE-OBJECT-SHEET: a production cut-out sheet of photorealistic objects for a motion-graphics documentary. Canvas exactly 1536x1024 (an invisible 2x2 grid). Background: one flat pure magenta color (#FF00FF) everywhere — no floor, no table, no cast shadow, no reflection, no gradient, no texture, no vignette, no frame, no grid lines. The canvas is divided into an invisible grid of equal cells (the grid is NOT drawn). Each cell holds exactly one object, centered in its cell, fully inside it with at least 8% empty magenta margin on every side, never touching a neighboring cell. Studio product-photo realism: soft key light from the upper left, a cool blue rim light, a three-quarter front view seen slightly from above. When the same object appears in several cells, it keeps exactly the same size, angle and position in every cell — only the described change differs (lid, door, crack, tilt, sand level, glow). The objects contain no magenta, pink or purple colors. Absolutely no text, letters, numbers, logos or brand marks — papers, screens and boards are blank.
```

## 실루엣 시트 화풍 (10~11번 — 맨 앞에 그대로 붙임)

```
SPRITE-SHEET STYLE: a clean production sprite sheet of human silhouettes for a documentary animation. Canvas exactly 1536x1024, landscape. Background: one flat pure white (#FFFFFF) everywhere — no floor, no ground line, no cast shadow, no gradient, no texture, no vignette, no frame, no grid lines, no borders. Every figure and every object is one solid flat pure black (#000000) shape with crisp clean edges — no inner lines, no gray shading, no highlights, no face, no visible clothing details inside the shape; only the outer outline shows the clothing and posture. Realistic adult human proportions (about 7.5 heads tall) and natural, believable posture like a real person filmed from the side — not cartoon, not chibi, not a stick figure. The people are anonymous and must not resemble any real person. The canvas is divided into an invisible 2x2 grid of equal cells (the grid is NOT drawn). Each cell holds exactly one pose, centered horizontally, fully inside the cell with at least 40 pixels of white margin on every side, never touching a neighboring cell. In every cell the same character is drawn at exactly the same size, and the soles of the feet (or the chair or podium base) rest on the same invisible horizontal line at 90% of the cell height. Absolutely no text, letters, numbers, labels, arrows, logos or watermarks.
```

---

---
## 1. PLT-12-SUBWAY — 밤 퇴근길 지하철 칸

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-12-SUBWAY.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
Inside an empty Seoul-style subway car at night, seen from one end looking down the aisle. Cold fluorescent light, rows of empty seats on both sides, hanging hand straps, dark windows reflecting the interior. The middle of the aisle (center 40% of the frame, from floor to ceiling) is completely empty — a standing person will be placed there later. No advertisements, no signs, no route maps with text.
```

## 2. PLT-13-CLEANROOM — 반도체 공장 클린룸 복도

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-13-CLEANROOM.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
A long semiconductor clean-room corridor in a chip factory, amber yellow lithography lighting, glossy white floor, rows of large wafer-processing machines on both sides fading into the distance. No workers. The center of the frame (middle 40%) is clear empty floor and air — objects will be placed there later. No labels or text on the machines.
```

## 3. PLT-14-TABLE — 밤 식탁 위

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-14-TABLE.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
A plain wooden dining table at home at night, seen from slightly above. One warm table lamp at the far left edge, the rest of the room in deep navy shadow. The center of the table (middle 50% of the frame) is completely empty and evenly lit — stacks of cash and numbers will be placed there later. Nothing else on the table.
```

## 4. PLT-15-BROKERAGE — 증권사 객장 · 빈 전광판

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-15-BROKERAGE.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
A Korean securities brokerage customer lobby after hours: one whole wall covered with a large grid of switched-off black electronic display boards (completely blank), rows of empty chairs facing the wall, low dim light, a faint red glow from an exit area at the side. No people. The display wall must stay blank — charts and numbers will be placed there later.
```

## 5. PLT-16-CENTRALBANK — 비 오는 밤 큰 석조 관청 건물

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-16-CENTRALBANK.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
A large neoclassical stone government building with tall columns, seen from across a wet street on a rainy night, street lights reflecting on the asphalt, low clouds. No flags, no emblems, no inscriptions, no signs, no people. The sky area in the upper 30% is plain dark — a date and text will be placed there later.
```

## 6. PLT-17-MORNING — 이른 아침 조용한 사무실 창가

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/PLT-17-MORNING.jpg`** — JPEG 700KB 이하 · 1536×864 · 앞에 붙일 블록: 배경판 화풍

```
A quiet small office at early morning, a clean desk by a large window, soft calm golden sunlight coming in sideways, gentle long shadows, a closed laptop at the far right edge. Calm, still atmosphere. The center of the desk and the window area (middle 45% of the frame) stay empty and evenly lit — graphics will be placed there later. No people.
```

## 7. OBJ-11-CASH — 지폐 다발 (2×2)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/OBJ-11-CASH.jpg`** — JPEG 700KB 이하 · 1536×1024 · 앞에 붙일 블록: 물건 화풍

```
Canvas 1536x1024, an invisible 2x2 grid. Each cell: neat stacks of banded paper money bundles (generic banknotes with no readable text, no portraits, no numbers), seen at the same three-quarter angle. Top-left: a stack of 10 bundles. Top-right: a taller stack of 13 bundles. Bottom-left: a stack of 9 bundles with one more bundle torn in half lying on top. Bottom-right: a shorter stack of 8 bundles. Every bundle is exactly the same size in every cell; only the stack height differs.
```

## 8. OBJ-12-CHIPS — 반도체 (2×2)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/OBJ-12-CHIPS.jpg`** — JPEG 700KB 이하 · 1536×1024 · 앞에 붙일 블록: 물건 화풍

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: one square black computer chip with silver pins. Top-right: one shiny silicon wafer disc with a grid pattern. Bottom-left: a flat green tray holding 30 identical small chips in neat rows (5 rows of 6). Bottom-right: one tall black server rack with small blue status lights. No labels or text on anything.
```

## 9. OBJ-13-EVENTS — 12월 일정 (2×2)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/OBJ-13-EVENTS.jpg`** — JPEG 700KB 이하 · 1536×1024 · 앞에 붙일 블록: 물건 화풍

```
Canvas 1536x1024, an invisible 2x2 grid. Top-left: a small desk calendar on a stand with blank date squares (no numbers). Top-right: the same desk calendar with its top page half flipped over. Bottom-left: a wooden judge-style gavel resting on its round block. Bottom-right: a thick bound financial report with a plain blank cover and a spiral binding.
```

## 10. SIL-06-COMMUTER — 지하철 직장인 (2×2)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SIL-06-COMMUTER.jpg`** — JPEG 700KB 이하 · 1536×1024 · 앞에 붙일 블록: 실루엣 화풍

```
An anonymous office worker in a coat with a bag on the shoulder, standing in a subway, one arm raised holding a hanging hand strap (the strap is part of the black silhouette), seen from the side facing RIGHT. Top-left: looking down at a smartphone held in the other hand. Top-right: leaning the upper body forward toward the phone in surprise. Bottom-left: head tilted to one side, doubtful. Bottom-right: shoulders slumped, head down, phone lowered. Same size and same feet line in all four cells.
```

## 11. SIL-07-DECIDE — 결정하는 사람 (2×2)

**저장 경로: `stock/source/soxl-hoebok-2026-12-01/images/SIL-07-DECIDE.jpg`** — JPEG 700KB 이하 · 1536×1024 · 앞에 붙일 블록: 실루엣 화풍

```
An anonymous adult sitting on a simple chair beside a small table (chair and table are part of the black silhouette), seen from the side facing RIGHT. Top-left: placing a smartphone face down on the table. Top-right: shaking the head with one hand raised palm out, refusing. Bottom-left: sitting back with arms crossed, calmly waiting. Bottom-right: leaning forward writing on a notepad with a pen. Same size, same chair and same feet line in all four cells.
```
