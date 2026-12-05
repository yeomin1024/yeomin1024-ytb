# 인수인계 — Gamble Mind 웹판 (가위바위보 속임수 게임)

VERSION: 1.4 — 2026-12-05 — 웹판 **v0.26.1-web.1** 블라인드 다이스 = 합이 큰 쪽(더블 규칙 없앰) — 0·1-1번
이전 VERSION: 1.3 — 2026-12-05 — 웹판 **v0.26.0-web.1** 블라인드 다이스(친치로링 대신) · 새 스킬 3개 — 0·1·1-1·5번
이전 VERSION: 1.2 — 2026-12-04 — 웹판 **v0.25.0-web.1** 게임 모드(친치로링·포커) 반영 — 0번 · 1-1 새 절 · 5번
이전 VERSION: 1.1 — 2026-12-03 — 웹판 **v0.24.0-web.1** (3D 방) 반영 — 0·2번 · 2-3 새 절
이전 VERSION: 1.0 — 2026-12-03 — 웹판 **v0.23.0-web.1** 기준 첫 인수인계 (사용자 지시 "일단 지금까지 최종 버전에 대한 인수인계 파일 만들어놔 다른 세션이 봐도 유지보수 할 수 있도록")

> 새 세션은 **이 파일 하나**만 먼저 읽는다. 버전별 이력·사용자 원문은 `CHANGELOG.md`(길다 — 필요한 판만), 밸런스 표는 `README.md` 4번.
> 연구·교육용 데모 — 실제 돈·현금화·유료 칩과 관계없음.

---

## 0. 한눈에

| 항목 | 값 |
|---|---|
| 지금 버전 | **v0.26.1-web.1** (2026-12-05) — 준비 화면 게임 고르기: 가위바위보·블라인드 다이스·포커 (1-1) · 새 스킬 포인트 리셋·탐지 차단·돋보기 (1번) · `core.js`·`game.js`·`index.html` 맨 위 VERSION 줄 · `room3d.js` 는 v0.24.1 그대로 |
| 바로 하기 (claude.ai 페이지, 비공개) | https://claude.ai/artifact/Hw9MGAT1zeDYszi9d55ZD3 |
| 고치는 곳 | `game/gamble-web/` **만** — Godot 판 `game/gamble-demo/` 는 v0.11.0 에서 멈춤 (사용자 지시 "godot쪽은 수정하지마") |
| 실행 | 2D = `index.html` 을 브라우저로 열면 끝 · **3D 방(기본)** = 로컬 서버(`python -m http.server`)로 열어야 함 — three.js 0.160.0 을 jsdelivr 에서 받음, 파일로 열면 2D 로 저절로 |
| 시험 | 규칙 `node game/gamble-web/tests/core.test.js` (81개) · 브라우저 `node game/gamble-web/tests/e2e.js <화면 폴더>` (확인 15가지) · 3D `node game/gamble-web/tests/e2e3d.js <화면 폴더> <three 폴더>` (확인 6가지) · 밸런스 `node game/gamble-web/tools/sim.js 1000` |
| 커밋 | 저장소 규칙대로 **main 에 바로** (+ 세션 브랜치가 있으면 거기도) |

---

## 1. 지금 규칙 (v0.23.0)

**판·카드·생명력**
- 각자 가위·바위·보 **종류별 6장** (준비 화면 '각자 종류별 카드 장수' 1~30). 내 손·상대 손 장수는 둘 다 보임. 바위 > 가위 > 보 > 바위.
- **생명력 5칸** (준비 화면 1~20). 진 쪽 −1칸, 0칸이면 매치 패배. 매치는 **생명력으로만** 끝남 (80판 안전장치 `CAP` — 거의 안 일어남).
- 카드 소비: 승부가 나면 둘 다 낸 카드 −1 · **비기면 손에 0장인 종류가 있는 사람만** −1 (사람마다 따로) · 무효 판은 그대로.
- 손이 다 비면 **그 사람만 종류별 1장씩** 다시 받음 (`REFILL`).
- 한 판 = **먼저 내는 사람**이 고름 → **나중 사람**이 고름 → 공개. 먼저 내는 사람은 판마다 번갈아 (1판은 무작위 `start_first`). 무효면 같은 판 다시(같은 사람이 먼저).

**속임수 포인트**
- 둘 다 몸의 **5곳**(준비 화면 2~7 — 물건·가슴·왼쪽 소매·오른쪽 소매·모자·허리·신발 앞에서부터) 중 한 곳에 숨긴 포인트. 매치 동안 그대로, 자기만 앎.

**나중에 내는 사람 (공격)** — 상대가 낸 뒤, 내가 고르기 전
| 스킬 | 키 | 횟수 | 내용 |
|---|---|---|---|
| 속임수 | S | 판마다 | 먼저 낸 카드가 보임 · 내 포인트에 표시(!) |
| 딴짓(블러핑) | '내 모습' 곳 클릭 · 1~7 | 판마다 | 포인트가 아닌 곳에 표시 |
| 시선 끌기 | F | 매치 1번 | 표시 없이 속임수 |
| 1회용 속임수 | G | 매치 1번 | 카드가 보임 · **그 턴만** 진짜 포인트·이미 표시된 곳을 뺀 **남은 곳 중 하나(무작위)에 임시 포인트** + 표시 — 그곳을 짚히면 무효, 진짜 포인트는 안 들킴 |
| 포인트 리셋 | P | 매치 1번 | 내 포인트를 지금 곳 말고 무작위로 · 들킴 풀림 · **그 판 속임수 쓰기 전에만** · 상대에게 알림 (v0.26) |
| 탐지 차단 | K | 매치 1번 | 이번 판 상대 밝혀내기 ✗ (탐지기는 됨 · 막기에 안 걸림) (v0.26) |
- 표시는 판마다 **2곳까지** (속임수·딴짓·1회용 합쳐서). 속임수 종류(속임수·시선·1회용)는 판에 하나.
- 밝혀내기에 진짜 포인트를 들킨 사람은 매치 동안 속임수·시선 끌기 ✗ (딴짓·1회용은 됨).

**먼저 내는 사람 (방어)** — 카드 고르기 전 (같은 목록, 같은 때)
| 스킬 | 키 | 횟수 | 내용 |
|---|---|---|---|
| 속임수 막기 | B | 매치 1번 | 이번 판 상대 속임수·시선 끌기·**1회용** 모두 ✗ (딴짓은 됨) |
| 블러핑 제한 | L | 매치 1번 | 상대가 **나중에 내는 턴 2번** 동안 딴짓 합쳐 1번만 |
| 돋보기 | M → 상대 몸 곳 클릭(숫자 키) | 매치 1번 | 그곳에 표시가 뜨면 진짜 속임수(포인트·1회용 임시)인지 딴짓인지 바로 알림 + 메모 자동 (v0.26) |
| 바꿔치기 | R | 매치 1번 | R → **진짜로 낼 카드** 클릭 → **보여 줄 카드** 클릭. 상대 속임수엔 보여 준 카드가 보이고 **공개 때 진짜 카드로** 바뀜 · 손에 한 종류만 있으면 ✗ |

**결과 뒤 (먼저 낸 사람)**
- 먼저 낸 사람이 **이기거나 비기면 묻지 않고 바로 다음** (`JUDGE skip`).
- **졌을 때만** 결과 창 없이 스킬창에 버튼: 밝혀내기(표시된 곳마다 · 1·2) · 거짓말탐지기(D · 매치 1번 · 속임수를 **썼는지만** 알려 주고 다시 판단) · 넘어가기(Enter).
- 밝혀내기 적중(진짜 포인트 또는 1회용 임시 포인트) → **그 결과 무효 · 같은 판 다시**. 헛짚으면 결과 그대로.
- 상대 포인트·속임수 여부는 판 끝에 안 보여 줌 (탐지기로만).

**둘 다**
- 생명력 2칸 걸기 (X · 매치 1번 · 자기 카드 고르는 차례) — 그 판 진 쪽이 2칸 (건 사람이 져도).

**화면 메모**
- 상대 몸의 곳 클릭 = 메모 순환: 의심(?) → 아님(✗) → 포인트(★) → 지움. 내가 밝혀낸 곳은 저절로 (적중 ★ · 헛짚음·임시 ✗).
- '내 모습' 칸: 내 포인트(나만) · 상대가 밝혀내기로 확인한 곳 (✗ 상대가 확인 · ★ 포인트 · 들킴) · 1회용 임시 포인트.

### 1-1. 게임 모드 (v0.25 — 준비 화면 `cfg-mode`, `cfg.mode` = rps·chinchiro·poker)
- 위 규칙은 가위바위보. 블라인드 다이스·포커도 **속임수 틀(포인트·표시·딴짓·시선·1회용·막기·제한·밝혀내기·탐지기·2칸 걸기·선후 번갈아·생명력)은 같음** — 바뀌는 건 '한 판에 내는 것'과 바꿔치기 효과뿐. 장수·소비·다시 받기는 가위바위보만. **3D 방은 가위바위보만**(`use3d()`) — 두 모드는 2D 테이블.
- **블라인드 다이스** (v0.26 — 친치로링 대신, `mode = "dice"`): 선공 → 후공이 주사위 2개를 가려 굴림(Space) · 둘 다 굴리면 동시 공개(내 주사위도 가려짐) · **두 눈의 합이 큰 쪽이 이김 · 같으면 비김**(더블 규칙 없음 — v0.26.1). 속임수 = 먼저 굴린 주사위 · 바꿔치기(R → 스킬창에서 가짜 결과) = 엿보는 상대에게 '합 3' 또는 '합 12'로 보임. 고를 것이 굴리기뿐 — 엿본 결과는 굴리기 전 2칸 걸기 판단에만.
- **포커**: 5장 · 카드 클릭 = 바꿀 표시 → Space 내기(교환 1번) · 나중 사람만 C 다이(비김). 속임수 = 먼저 낸 패 5장 · 바꿔치기(R) = 소매 카드 1장 → 공개 때 가장 좋아지게 한 장 바꿈.
- 코드: core.js `BlindDice`·`Poker` 객체(같은 꼴: begin_round · pick_why · apply(true = 확정) · swap_why · on_swap · swap_label · info_of · reveal · timeout_arg · ai_swap_arg · ai_play · label · hand_str) → `GambleMatch` 은 `this.mode !== "rps"` 일 때 `MODES[mode]` 를 부름. 판 상태 = `m.ms`. 낸 것 = 객체(`picked[s]` — 블라인드 다이스 {dice,rank,name} · 포커 {cards, fold}) · 이름 `m.label(v)` · `swap_to` 는 문자열("weak"·"strong"·"sleeve") — 비교는 `!== -1`. game.js `drawCenterMode`·`drawHand`·`modeAct`·`MODE_DESC`.
- 새 게임을 더할 때: 같은 꼴 객체를 만들어 `MODES`·`MODE_NAMES` 에 넣고 game.js 그리기·스킬창만 더함.

**AI 난이도 하·중·상** (준비 화면 · 오른쪽 위 칸) — 설정 '상대 행동 (O)' 에서 AI 스킬을 하나씩 끌 수 있음 (10가지 — 속임수·딴짓·시선 끌기·1회용·막기·제한·바꿔치기·밝혀내기·탐지기·2칸 걸기, 브라우저 `localStorage` 키 `gamble.oppAllow20`).

---

## 2. 파일

```
game/gamble-web/
  index.html   화면 뼈대(패널·창·준비 입력 cfg-per·cfg-hp·cfg-spots·cfg-level) + CSS. 스크립트 core.js → game.js
  core.js      규칙 전부 (UMD: 브라우저 window.GambleCore · Node require) — 화면 코드 없음
  game.js      화면 (캔버스 1280×800 + HTML 패널) · 입력 · 알림 · 결과 창. 규칙 판단은 core.why_not 만 씀
  tests/core.test.js  규칙 시험 (Node, 화면 없음)
  tests/e2e.js        Playwright — 사람처럼 매치 끝까지 + 화면 저장 (file:// — 3D 건너뜀)
  tests/e2e3d.js      Playwright — 3D 방 (로컬 서버 + three 로컬 사본 · swiftshader)
  room3d.js           3D 방 (v0.24) — three.js · window.GambleView.register 로 game.js 에 붙음
  assets/room/        방 모델 room.json(glTF JSON — 버퍼 base64) + tex00~34 (.jpg 26 · 투명 있는 .png 9) — "The Room" by Delton Hulbert (CC-BY-4.0 — 크레딧 필수) · room_license.txt
  tools/sim.js        AI 대 AI 난이도 조합별 승률
  CHANGELOG.md  버전마다 사용자 원문 · 정한 것 · 바뀐 함수 · 시험 수
  README.md     실행·시험·밸런스 표 (1~3번 규칙 설명은 v0.19 때 것 — 지금 규칙은 이 파일 1번)
  HANDOFF.md    이 파일
```

### 2-1. core.js 구조 (위에서 아래로)
- `GameLog` — `[STAGE] [t=…ms] key=value` 로그, `GameLog.level` (0 DEBUG ~ 3 ERROR). 단계: MATCH · ROUND · PICK · TOOL · CHEAT · MARK · SWAP · REVEAL · JUDGE · DETECTOR · EXPOSE · SETTLE · REFILL · AI · REFUSE(경고).
- `Card {ROCK:0, PAPER:1, SCISSORS:2}` · `CARD_NAMES {0:"바위",1:"보",2:"가위"}` · `RPS.resolve(a,b)` (1 = 자리 0 승) · `RPS.beats(c)`.
- `CheatRules` — `CONFIG {per_type:6, hp:5, spots:5, ai_level:"mid", swap_limit:0(안 씀), expose_limit:0(=제한 없음)}` · `normalize(cfg)` · `MAX_MARKS 2` · `BLUFF_LIMIT_TURNS 2` · `ONCE`(매치 1번 스킬과 쪽) · `NAMES`.
- `makeRng(seed)` — mulberry32 (시드 같으면 같은 매치).
- `LEVEL_AI` (low/mid/high 확률: cheat·bluff·attention·expose·detector·smart·memory·tools) · `AiBrain(level)`:
  - `choose(rng, avail, known, opp)` — 엿본 카드가 있으면 이기는 카드 · 상대 손이 2장 넘게 치우쳤으면 많은 종류를 이기는 카드(smart) · 아니면 무작위. **난수는 늘 둘을 씀**(결정성).
  - `second_plan` (속임수 종류 + 딴짓) · `decide_judge` (→ "pass" | "detector" | "spot:n") · `tool(rng,key,w)` · `allow{}` 켜기·끄기 · `hits` (상 = 밝혀낸 곳 기억).
- `Phase {IDLE 0, FIRST_PICK 1, SECOND_PICK 2, SWAP_ASK 3(v0.21 부터 안 씀), REVEALED 4, MATCH_OVER 5}`.
- `GambleMatch`:
  - 상태: `hands[2][3]` · `hp[2]` · `point[2]` · `spot_names` · `first/second` · `round_index`(무효 다시는 그대로) · `round_count`(다시 포함) · `left{스킬:[자리0,자리1]}` · `point_found[2]` · `bluff_limit[2]` ({turns, used} | null) · 판마다 `_reset_round()`: `picked` · `marks`(표시된 곳) · `mark_t` · `cheated` · `cheat_way` · `info`(엿본 카드) · `blocked` · `stake_by` · `swap_to`(진짜 카드) · `shown` · `swapped` · `ask` · `detector_said` · `void_next` · `result` · `oneshot_spot`.
  - 입구 (자리 지정): `setup(seed, brain0, brain1, cfg)` (자리 1 은 AI 필수) · `start()` · `tick(dt)` (AI·시간 제한) · `pick_by(seat, card)` · `act_by(seat, kind, arg)` (cheat·bluff(곳)·attention·oneshot·block·bluff_limit·stake) · `swap_by(seat, 진짜 카드)` · `judge_by(seat, "pass"|"detector"|"spot:n")` · `next()` · `run_auto()` (AI 끼리 끝까지).
  - 사람(자리 0) 줄임: `pick` · `act` · `swap` · `judge`.
  - **규칙 문 = `why_not(seat, action, arg)` 하나** — 빈 문자열이면 됨, 아니면 거절 이유 코드. 화면 버튼 켜기·끄기도 이것만 봄. 코드: not_your_turn · empty · same_as_swap · my_pick_only · first_pick_only · no_uses · done · one_type · not_second · second_pick_only · blocked · point_found · marks_full · bluff_limited · bad_spot · point_here · after_result · not_marked.
  - 흐름: `_begin_round` → FIRST_PICK(`_make_plan`) → `pick_by` → SECOND_PICK → `pick_by` → `_reveal` (바꿔치기 적용 → 결과 → 먼저 낸 사람이 졌으면 `ask`, 아니면 `_settle`) → `judge_by` → `_settle` (생명력·카드 소비·REFILL·끝) 또는 무효 → `next()`.
  - 이벤트 큐 `events` / `pop_events()` — 화면이 읽음: round_start · phase · pick · empty · stake · block · bluff_limit · swap_set · cheat · mark · swap · reveal · judge_ask · detector · expose(hit·temp) · judge_pass · round_void · round_end(loser·dmg·spent) · refill · match_end · timeout.
  - `stats[STAT_KEYS][2]` — sim.js 가 씀.

### 2-2. game.js 구조
- 상수: `OPP_SPOTS`(상대 몸 곳 좌표) · `MY_BOX`('내 모습' 칸) · `HAND_SLOTS` · `ACTIONS` (스킬 버튼: [id, 이름, 키, 설명, 쪽 second/first/any]) · `AI_ACTIONS` (상대 행동 켜기·끄기) · `RULES_HTML` (규칙 창 글 — **규칙을 바꾸면 여기도**).
- 화면 상태: `memo`(상대 몸 메모) · `myChecked`(상대가 확인한 내 곳) · `swapMode`(바꿔치기 진짜 카드 고르는 중) · `notes`(결과 창 줄) · `resultMode`("" | "turn" | "ask" | "match").
- 그리기: `drawTable` → `drawOpponent` · 상대 곳(표시·메모) · 가운데 카드 · `drawMyBox` · `drawHand`.
- 입력: 캔버스 클릭(상대 곳 = 메모 · 내 모습 곳 = 딴짓 · 손 카드 = `handCard`) · 키(`keydown`) · 스킬 버튼 `clickAction`.
- `drain()` — 이벤트 → `render(ev)`(알림·notes·메모) → 결과 창/진 판 스킬창 결정. `refresh()` — 매 프레임 패널 글·버튼 켜기·끄기 + `#act-extra`(진 판의 밝혀내기·탐지기·넘어가기).
- 시험 손잡이 `window.__gm` (game · memo · oppAllow · setSpeed · …) — e2e 가 씀.

### 2-3. 3D 방 (v0.24 — `room3d.js`)
- 붙는 순서: `index.html` importmap(three@0.160.0) → `import("./room3d.js")` → `GambleView.register(loader)` → game.js 가 3D 를 원하면(`want3d` — `?view=2d`·localStorage `gamble.view3d`·설정 체크) loader 호출 → `attach(api)` / 실패면 `fail(why)` → 2D. file:// 이면 index.html 이 바로 `fail`.
- `api.render({game, view, clock, dt, mouse, myPickTurn, canvasSize})` — 매 프레임, game.js `frame()` 이 2D 그리기 **앞**에 부름 · `api.pick([x,y])` → `{card}` (내 카드 더미 광선, 없으면 -1) · `api.anchors()` → `{spots[7], myCard, oppCard, seen, hand[3], handTop[3], handCard[3]}` (1280×800 화면 좌표 — 2D 글자·클릭 자리).
- 좌표: `world` 묶음이 0.01 배라 **위치는 cm** (`TABLE`·`EYE`·`LOOK`·`SPOTS` 상수). 상대 몸 곳 `SPOTS` 순서 = `CheatRules.SPOT_NAMES_ALL`.
- 숨김 정보: 상대가 낸 카드는 공개 전 `userData.face = -1`(앞면 텍스처 없음) — 바꾸지 말 것. 상대 포인트 위치는 3D 쪽이 아예 모름.
- 그리기: 480×300 렌더 타깃 → 후처리 셰이더(ACES·감마·4×4 Bayer 디더·22단계·비네트·잡음). 모델을 바꾸면 gltf-transform(`textureCompress` 512px jpg + spec-gloss → metal-rough) 뒤 위 7번처럼 JSON + jpg 로 나눔.
- **claude.ai 페이지 보안 정책**: `connect-src 'self' blob:` (data: ✗) · 스크립트는 `cdn.jsdelivr.net/npm/` 등만 · .glb·.bin 은 못 올림 → 모델은 glTF JSON + 그림 파일, 버퍼는 `loadRoom()` 이 base64 → `blob:` 로 바꿔 넘김 (v0.24.1 — data: 를 GLTFLoader 에 그대로 주면 막혀 2D 로만 뜸). `e2e3d.js` 가 같은 정책 헤더로 엶.
- 시험 손잡이 `window.__room3d = {scene, world, camera, opp, oppPick, model, THREE}`.

---

## 3. 고칠 때 순서 (지금까지 매번 이렇게 함)

1. 요청을 한국어로 짧게 정리해 먼저 말함 (애매한 건 '정한 것'으로 적고 진행 — 사용자는 빠른 진행을 원함, 질문은 꼭 필요할 때만).
2. `core.js` 규칙 → `game.js` 화면(+ `RULES_HTML` · `why()` 거절 문구 · 키 안내) → 필요하면 `index.html`.
3. **VERSION 줄 올림** — 세 파일 + 바꾼 시험 파일 맨 위 (`// VERSION: v0.X.0-web.1 — 날짜 — 내용` + 사용자 원문 + `// 이전 VERSION: …`).
4. 시험: `core.test.js` 고치거나 더함 → `e2e.js` (흐름이 바뀌면) → 화면 몇 장 직접 봄 → `sim.js 1000`.
5. 문서: `CHANGELOG.md` 맨 위 새 판 (사용자 원문 · 정한 것 · 바뀐 함수 · 밸런스 · 시험 수) · `README.md` VERSION 줄 + 4번 표 · **이 파일 0·1번** · `guides/status.md` 맨 위 버전 줄(v4.N 다음 번호, 앞 줄은 '이전 ') + 1번 표의 게임 줄('**웹판 v… = 기준').
6. 커밋 → `git fetch` + `git rebase origin/main` → `git push origin HEAD:main` (+ 세션 브랜치).
7. 페이지 다시 올림: `Artifact` publish — `file_path = game/gamble-web/index.html`, `files = {"core.js": …/core.js, "game.js": …/game.js, "room3d.js": …/room3d.js, "assets/room/room.json": …, "assets/room/tex00.jpg" … (tex*.jpg·png 35장)}` (페이지는 .glb·.bin 을 안 올려 줘서 glTF JSON + jpg — 모델을 바꾸면 glb → `room.json` 으로 나눠야 함: gltf-transform `NodeIO.writeJSON` → 버퍼를 data URI 로), **같은 url** `https://claude.ai/artifact/Hw9MGAT1zeDYszi9d55ZD3` (다른 세션이면 먼저 `Artifact read` 한 번).
8. 사용자에게: 바뀐 것 · 정한 것(확인 필요) · 시험 수 · 밸런스 요약.

### 3-1. 시험에서 알아 둘 것
- `core.test.js` 의 `mk(seed, {humanFirst, hands, p0, p1, cfg, ai})` — 손·포인트를 정해 둔 매치 · `inert()` = 아무것도 안 하는 AI · 상대 판단을 손으로 하려면 `m.brains[1] = null`.
- `e2e.js` 는 매치 시작 전에 AI 의 속임수 막기·블러핑 제한을 끔 (`__gm.oppAllow`) — 켜 두면 '표시 2곳' 확인이 가끔 다른 이유로 거절돼 실패함 (게임 버그 아님).
- 화면 좌표는 캔버스 1280×800 기준 (`clickStage`).

---

## 4. 사용자 성향·지켜 온 것

- 답은 한국어. 길게 묻지 말고 해석을 말한 뒤 바로 고침. 사용자가 "밸런스 검증하지말고 빠르게" 라고 하면 sim 생략 가능.
- 사용자가 규칙을 짧게 말하므로 **해석이 틀릴 수 있음** — 지난 예: 1회용 속임수(모든 곳이 포인트 ✗ → 남은 곳 하나에 임시 포인트), 바꿔치기(결과 뒤 → 상대가 고르는 동안 → **고르기 전**). 애매하면 '정한 것'으로 분명히 적어 둠.
- 같은 쪽 스킬은 **같은 목록·같은 때** 에 두기를 원함 (따로 뜨는 버튼 ✗ — v0.23 지적).
- 상대 정보(포인트 위치·속임수 여부)는 함부로 보여 주지 않음 — 탐지기·밝혀내기로만.
- Godot 판은 건드리지 않음. 비밀값·개인정보 없음(이 게임은 외부 호출 없음).

## 5. 열린 것 (사용자 확인 기다림)
- (v0.26) 블라인드 다이스는 고를 것이 굴리기뿐이라 속임수로 본 결과는 2칸 걸기 판단에만 쓰임 — 후공 다시 굴리기 같은 선택을 더할지 사용자 결정 · 리셋은 상대에게 알림(숨길지) · 돋보기는 매치 1번(판마다로 할지)
- (v0.25) 포커 다이 = 비김(생명력 그대로) · 포커 베팅 없음(2칸 걸기만) · 두 모드는 3D 방 없음(2D) · 두 모드 밸런스 sim 안 함(사용자 지시) — `tools/sim.js` 는 가위바위보만.
- 바꿔치기 **매치 1번** — Claude 가 정함(미리 거는 방식이라 판마다면 속임수가 쓸모없음). 사용자가 횟수를 바꾸면 `CheatRules.ONCE.swap` 를 지우고 `left.swap` 대신 판마다 1번(`swap_to` 로 충분)으로.
- 비김 소비 = 사람마다 따짐 (둘 중 한 명만 0장 종류가 있어도 둘 다 소비로 바꿀 수 있음 — `_settle` 의 `spent` 조건).
- 1회용 속임수는 포인트가 들킨 뒤에도 씀 (막기에는 걸림 — v0.22).
- README 1~3번 규칙 글은 v0.19 때 것 — 지금 규칙은 이 파일 1번이 기준.
