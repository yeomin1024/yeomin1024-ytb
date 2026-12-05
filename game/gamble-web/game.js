// VERSION: v0.26.1-web.1 — 2026-12-05 — 블라인드 다이스 규칙 글 = 합이 큰 쪽 (더블 규칙 없앰 — 사용자 지시 "더블 관련 규칙은 없애고 그냥 큰수가 이기는걸로 수정해")
// 이전 VERSION: v0.26.0-web.1 — 2026-12-05 — 친치로링 → 블라인드 다이스(가린 그릇 둘 · Space 굴리기 · 둘 다 굴리면 동시 공개) · 새 스킬: 포인트 리셋(P) · 탐지 차단(K) — 나중에 낼 때 ·
//   돋보기(M → 상대 몸 곳 클릭/숫자 키) — 먼저 낼 때 · 돋보기 곳에 표시가 뜨면 '진짜 속임수'/'딴짓' 알림·표시 · 스킬 버튼 높이 줄임(버튼이 늘어 패널 안에)
//   사용자 지시 "속임수 사용쪽은 속임수 포인트 위치 리셋 … 탐지 차단 … 방어쪽은 돋보기 사용 … 친치로링을 빼고 블라인드 다이스로 게임 변경해 …"
// 이전 VERSION: v0.25.0-web.1 — 2026-12-04 — 게임 고르기(준비 화면): 가위바위보 · 친치로링(주사위 그릇 · 굴리기 Space · 멈춤 C) · 포커(5장 클릭 = 교환 표시 · 내기 Space · 다이 C) ·
//   엿본 결과·바꿔치기(친치로링 = 가짜 결과 고르기 · 포커 = 소매 카드)·결과 창을 모드에 맞게 · 3D 방은 가위바위보만(친치로링·포커는 2D 테이블) —
//   사용자 지시 "친치로링, 포커도 각각 웹게임 방식으로 빠르게 구현해봐 밸런스 검증같은거 하지말고"
// 이전 v0.24.0-web.1 — 2026-12-03 — 3D 방 화면 연결 (사용자 지시 "내가 올린 에셋으로 도박 게임 진행하는 방 만들어봐"): room3d.js(모델 'The Room' CC-BY-4.0)가 붙으면
//   방·테이블·상대·카드는 3D, 2D 캔버스는 투명하게 상대 곳 표시·메모(3D 몸 위치에 투영)·'내 모습'·글자만 · 손 카드 클릭 = 3D pick · 상대 곳 클릭 = 투영 위치 ·
//   설정 '3D 방 (V)' 켜기·끄기(기억) · 3D 로드 실패·file:// 면 2D 그대로 · 규칙(core.js)은 안 바뀜
// 이전 VERSION: v0.23.0-web.1 — 2026-12-03 — 바꿔치기 = 막기·블러핑 제한과 같은 목록·같은 때(R → 진짜 카드 클릭 → 보여 줄 카드 클릭) · 따로 뜨던 바꿔치기 버튼 없앰 ·
//   내 모습에 상대가 밝혀내기로 확인한 곳(✗ 헛짚음 · ★ 들킴) · 손 다시 받음·비김 소비 알림
// 이전 VERSION: v0.22.0-web.1 — 2026-12-03 — 스킬창 하나: 바꿔치기(→ 바위·보·가위 버튼 · 상대가 고르는 동안) · 밝혀내기(표시된 곳마다)·거짓말탐지기·넘어가기(진 판만 — 결과 창 대신) ·
//   이기거나 비기면 묻지 않음 · 상대 몸의 곳 메모(밝혀내기 결과 자동 · 클릭 = 의심 → 아님 → 포인트 → 지움)
// 이전 VERSION: v0.21.0-web.1 — 2026-12-03 — 내 손 = 종류별 6장(개수 보임) · 상대 손 장수 표시 · 바꿔치기 = 상대가 고르는 동안 내 손의 다른 카드 클릭(Q·W·E) · 바꿔치기 물음 창 없앰 ·
//   카드 개수 확인·포인트 옮기기 버튼 없앰 · 1회용 속임수 = 그 턴 임시 포인트(남은 곳 중 하나) 안내 · 준비 = 종류별 장수 한 칸
// 이전 VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력 칸 · 함께 쓰는 상자 · 행동 버튼 = 차례마다(옮기기·확인 포함)
// 이전 VERSION: v0.19.1-web.1 — 2026-12-03 — 판 끝 요약에서 상대 포인트·속임수 여부 지움 · 포인트 들킨 뒤 속임수 버튼 막힘 안내 · 비기면 카드 그대로
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 가위바위보 판 화면: 준비(카드 개수·선승·숨길 곳 수·AI 난이도) · 손패 3묶음(장수) · 상대 몸의 숨길 곳 표시점 + 표시(!) 연출 ·
//   나중에 낼 때 버튼 = 속임수·시선 끌기 + '내 모습' 곳 클릭 = 딴짓 · 먼저 낼 때 = 바꿔치기 물음 창 · 결과 창 = 표시된 곳 밝혀내기·거짓말탐지기·넘어가기 · 상대 행동 켜기·끄기
// 이전 VERSION: v0.18.1-web.1 — 2026-12-02 — 왕/노예·칩 화면 (그 전 이력은 CHANGELOG)
// 규칙은 core.js(GambleCore) 에만. 시험용으로 window.__gm 에 지금 매치를 보여 줌. 연구·교육용 데모 — 실제 돈과 관계없음.
(function () {
  "use strict";
  const { GameLog, RPS, BlindDice, Poker, MODE_NAMES, CheatRules, AiBrain, GambleMatch, Phase } = window.GambleCore;
  const W = 1280, H = 800, MAX_DT = 0.1;
  const FONT = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "WenQuanYi Zen Hei", sans-serif';
  const CN = RPS.CARD_NAMES;
  // 상대 몸의 숨길 곳 위치 (곳 이름 순서 = CheatRules.SPOT_NAMES_ALL)
  const OPP_SPOTS = [[862, 500], [600, 390], [505, 440], [775, 440], [640, 118], [690, 455], [1000, 455]];
  const MY_BOX = [920, 520]; // '내 모습' 칸 (왼쪽 위)
  const HAND_SLOTS = [[520, 728], [640, 728], [760, 728]], HAND_CARD = [100, 132];
  const OPP_CARD = [640, 330], MY_CARD = [640, 560], SEEN_CARD = [760, 330];
  const C_SKIN = [0.86, 0.72, 0.60], C_HAIR = [0.16, 0.12, 0.10], C_SUIT = [0.13, 0.14, 0.20], C_SHIRT = [0.85, 0.84, 0.80], C_FELT = [0.11, 0.33, 0.22], C_WOOD = [0.36, 0.22, 0.12];
  const CARD_COL = { 0: "rgb(120,110,100)", 1: "rgb(60,120,190)", 2: "rgb(200,70,70)" };
  // [id, 이름, 키, 설명, 쪽: second 나중에 낼 때 · first 먼저 낼 때 · any 내가 고를 때]
  const ACTIONS = [
    ["cheat", "속임수", "S", "먼저 낸 카드가 보임 · 내 포인트에 표시", "second"],
    ["oneshot", "1회용 속임수", "G", "카드 보임 · 남은 곳 하나에 임시 포인트 · 1번", "second"],
    ["attention", "시선 끌기", "F", "표시 없이 속임수 · 1번", "second"],
    ["block", "속임수 막기", "B", "이번 판 상대 속임수 금지 · 1번", "first"],
    ["bluff_limit", "블러핑 제한", "L", "상대 2턴 동안 딴짓 1번만 · 1번", "first"],
    ["swap", "바꿔치기", "R", "진짜 카드 → 보여 줄 카드 · 공개 때 바뀜 · 1번", "first"],
    ["reset", "포인트 리셋", "P", "내 포인트를 다른 곳으로(무작위) · 들킴 풀림 · 1번", "second"],
    ["expose_block", "탐지 차단", "K", "이번 판 상대 밝혀내기 금지 · 1번", "second"],
    ["magnify", "돋보기", "M", "상대 몸 한 곳 — 표시가 뜨면 진짜인지 바로 앎 · 1번", "first"],
    ["stake", "생명력 2칸 걸기", "X", "이번 판 진 쪽이 2칸 · 1번", "any"],
  ];
  // 모드마다 바뀌는 설명 (v0.24)
  const MODE_DESC = {
    rps: { cheat: "먼저 낸 카드가 보임 · 내 포인트에 표시", oneshot: "카드 보임 · 남은 곳 하나에 임시 포인트 · 1번", swap: "진짜 카드 → 보여 줄 카드 · 공개 때 바뀜 · 1번" },
    dice: { cheat: "먼저 굴린 주사위가 보임 · 내 포인트에 표시", oneshot: "주사위 보임 · 남은 곳 하나에 임시 포인트 · 1번", swap: "엿보는 상대에게 가짜 결과 · 1번" },
    poker: { cheat: "먼저 낸 패 5장이 보임 · 내 포인트에 표시", oneshot: "패 보임 · 남은 곳 하나에 임시 포인트 · 1번", swap: "소매 카드 1장 — 공개 때 1장 바꿈 · 1번" },
  };
  const MODE_RULES =
    '<h3>게임 고르기</h3><b>가위바위보</b> = 아래 규칙 그대로 · ' +
    '<b>블라인드 다이스</b> = 선공 → 후공 순서로 주사위 2개를 그릇에 가려 굴림(Space) · 둘 다 굴리면 <b>동시에 공개</b>(내 주사위도 그때까지 가려짐) · <b>두 눈의 합이 큰 쪽</b>이 이김 · 합이 같으면 비김 · <b>속임수</b> = 먼저 굴린 주사위가 보임(굴리기 전 2칸 걸기 판단에) · <b>바꿔치기</b> = 엿보는 상대에게 가짜 결과(약하게 \'합 3\' / 강하게 \'합 12\')를 보여 줌<br>' +
    '<b>포커</b> = 각자 5장 · 바꿀 카드 클릭 후 <b>내기(Space)</b>(교환 1번, 0~5장) · 나중에 내는 사람은 <b>다이(C)</b> = 그 판 비김 · 족보: 스트레이트 플러시 &gt; 포카드 &gt; 풀하우스 &gt; 플러시 &gt; 스트레이트 &gt; 트리플 &gt; 투페어 &gt; 원페어 &gt; 하이카드 · <b>속임수</b> = 먼저 낸 패 5장이 보임 · <b>바꿔치기</b> = 소매 카드 1장을 받아 둠 → 공개 때 패의 한 장과 바꿔 가장 좋아지면 바뀜(상대 속임수엔 바꾸기 전 패가 보임)<br>' +
    '두 게임(블라인드 다이스·포커) 모두 2D 테이블(3D 방은 가위바위보만) · 진 쪽 생명력 −1 · 포인트·표시·딴짓·막기·밝혀내기·탐지기·2칸 걸기는 가위바위보와 같음<br><br>';
  const RULES_HTML = MODE_RULES +
    '<h3>판</h3>각자 가위·바위·보 <b>종류별 6장</b>(설정) · 내 손과 상대 손 장수는 보임 · 낸 카드는 승부가 나면 빠지고, 비기면 손에 0장인 종류가 있는 사람만 빠짐 · 무효면 그대로 · 손이 다 비면 종류별 1장씩 다시 받음 · 바위 &gt; 가위 &gt; 보 &gt; 바위<br>' +
    '<b>생명력 5칸</b>(설정) — 지면 1칸 줄고 0칸이면 짐<br>' +
    '한 판 = <b>먼저 내는 사람</b>이 고름 → <b>나중 사람</b>이 고름 · 먼저 내는 사람은 판마다 번갈아<br>' +
    '둘 다 몸의 <b>5곳</b>(설정) 중 한 곳에 <b>속임수 포인트</b>가 숨겨져 있음 (내 포인트는 나만 앎)<br><br>' +
    '<span class="s">나중에 내는 사람(공격)</span> <b>속임수</b> = 먼저 낸 카드가 보이지만 내 포인트에 <b>표시(!)</b>가 뜸 · <b>딴짓</b> = 포인트가 아닌 곳을 골라 표시 · 표시는 <b>2곳까지</b> · 매치 1번씩: <b>시선 끌기</b>(표시 없이 속임수) · <b>1회용 속임수</b>(카드가 보이고 <b>그 턴만 남은 곳 중 하나에 임시 포인트</b> + 표시 — 그곳을 짚히면 똑같이 무효 · 진짜 포인트는 안 들킴 · 포인트가 들켜도 씀 · <b>속임수 막기에는 걸림</b>)<br>' +
    '<span class="k">먼저 내는 사람(방어)</span> 카드 고르기 전 1번씩: <b>속임수 막기</b>(이번 판 상대 속임수·시선 끌기·1회용 금지) · <b>블러핑 제한</b>(상대가 나중에 내는 2턴 동안 딴짓 1번만) · <b>바꿔치기</b>(매치 1번) = 진짜로 낼 카드를 먼저 정하고 보여 줄 카드를 냄 — 상대 속임수엔 보여 준 카드가 보이고 공개 때 진짜로 바뀜 · <b>진 판에만</b> 스킬창에서 <b>밝혀내기</b> = 표시된 곳 — 포인트면 <b>무효 · 다시</b> + 그 사람은 속임수 못 씀 · <b>거짓말탐지기</b> = 썼는지만(1번) · 이기거나 비기면 묻지 않고 넘어감<br>' +
    '<b>새 스킬 (매치 1번씩)</b> 공격: <b>포인트 리셋</b>(P) = 내 포인트를 지금 곳 말고 무작위로 옮김 · 들킴도 풀림 · 그 판 속임수 쓰기 전에만 · 상대에게 알려짐 · <b>탐지 차단</b>(K) = 이번 판 상대 밝혀내기 금지(거짓말탐지기는 됨) · 방어: <b>돋보기</b>(M → 상대 몸 한 곳 클릭) = 고르기 전에 걸어 둠 — 그곳에 표시가 뜨면 <b>진짜 속임수인지 딴짓인지 바로</b> 알려 줌<br>' +
    '<b>둘 다</b> 내 카드 고를 때 1번씩: <b>생명력 2칸 걸기</b>(그 판 진 쪽이 2칸)<br>' +
    '<b>메모</b> 상대 몸의 곳 클릭 = 의심(?) → 아님(✗) → 포인트(★) → 지움 · 내가 밝혀낸 곳은 저절로 적힘<br>' +
    '<span class="muted">설정 \'상대 행동\'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 실제 돈과 무관</span><br>' +
    '<span class="muted">3D 방 모델: <a href="https://sketchfab.com/3d-models/the-room-b7e2af229435406782cd0103a22e53ce" target="_blank" rel="noopener">"The Room"</a> by <a href="https://sketchfab.com/brewed-e" target="_blank" rel="noopener">Delton Hulbert</a> — <a href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC-BY-4.0</a> (텍스처 크기·재질 형식만 바꿈) · 설정 \'3D 방 (V)\' 로 2D 테이블과 바꿈</span>';
  const TOAST_SECONDS = 2.8, TOAST_MAX = 3;

  const $ = (id) => document.getElementById(id);
  const canvas = $("table"), ctx = canvas.getContext("2d");
  let game = null, mouse = [640, 400], overUi = false, clock = 0, speed = 1;
  const ALLOW_KEY = "gamble.oppAllow20";
  let oppAllow = {};
  try { oppAllow = JSON.parse(localStorage.getItem(ALLOW_KEY) || "{}") || {}; } catch (e) { oppAllow = {}; }
  const AI_ACTIONS = [["cheat", "속임수", "slave"], ["bluff", "딴짓", "slave"], ["attention", "시선 끌기", "slave"], ["oneshot", "1회용 속임수", "slave"],
    ["block", "속임수 막기", "king"], ["bluff_limit", "블러핑 제한", "king"], ["swap", "바꿔치기", "king"], ["expose", "밝혀내기", "king"], ["detector", "거짓말탐지기", "king"],
    ["reset", "포인트 리셋", "slave"], ["expose_block", "탐지 차단", "slave"], ["magnify", "돋보기", "king"], ["stake", "생명력 2칸 걸기 (둘 다)", "king"]];
  let notes = [], lastReveal = {}, lastEnd = {}, resultMode = "", memo = {}, askToastRound = -1;
  // 상대 몸 메모: "" 없음 · "q" 의심 · "x" 아님 · "o" 포인트 (클릭할 때마다 다음 것)
  const MEMO_NEXT = { "": "q", q: "x", x: "o", o: "" }, MEMO_TXT = { q: "?", x: "✗", o: "★" }, MEMO_NAME = { "": "지움", q: "의심", x: "아님", o: "포인트" };
  const MEMO_COL = { q: "rgb(255,210,80)", x: "rgb(170,170,170)", o: "rgb(110,235,255)" };
  const toasts = [], actionEls = {}, cache = {};
  const view = { hover_card: -1, hover_spot: -1, hover_opp: -1 };
  let pokerSel = new Set(); // 포커: 바꿀 카드 (내 패 자리)
  const MODE = () => (game ? game.mode : "rps");
  const lbl = (v) => (game ? game.label(v) : "-");
  const hasInfo = () => game && game.info !== -1 && game.info !== undefined && game.info !== null;
  const POKER_SLOTS = [[400, 728], [520, 728], [640, 728], [760, 728], [880, 728]];
  const SUIT_RED = (c) => (c & 3) === 1 || (c & 3) === 2;

  // ───────────────────────── 3D 방 (room3d.js) ─────────────────────────
  // room3d.js(모듈)가 register(불러오기 함수) → 원하면 바로 불러옴 → attach(api). 실패·file:// 면 2D 화면 그대로.
  const VIEW_KEY = "gamble.view3d";
  let view3d = null, view3dState = "off", load3d = null, anchors3d = null;
  let want3d = !/[?&]view=2d/.test(location.search);
  try { if (localStorage.getItem(VIEW_KEY) === "0") want3d = false; } catch (e) { /* 기억 못 해도 켬 */ }
  const use3d = () => want3d && view3d !== null && (!game || game.mode === "rps"); // 3D 방은 가위바위보 카드 더미만 — 블라인드 다이스·포커는 2D 테이블 (v0.25)
  // 상대 몸 곳 자리: 3D 면 3D 몸 위치를 화면에 투영한 곳 (그리기·클릭 판정 모두)
  const spotXY = (i) => (use3d() && anchors3d ? anchors3d.spots[i] : OPP_SPOTS[i]);
  function start3d() { if (load3d && view3dState === "off") { view3dState = "loading"; GameLog.info("VIEW", { mode: "3d", event: "loading" }); load3d(); } }
  function setWant3d(on) {
    want3d = !!on; try { localStorage.setItem(VIEW_KEY, want3d ? "1" : "0"); } catch (e) { /* 이번 창에선 그대로 */ }
    if (want3d) start3d();
    if ($("chk-3d")) $("chk-3d").checked = want3d;
    GameLog.info("VIEW", { mode: want3d ? "3d" : "2d", state: view3dState });
    toast(want3d ? (view3d ? "3D 방" : view3dState === "fail" ? "3D 방을 못 열어요 — 2D 로 진행" : "3D 방 불러오는 중…") : "2D 테이블", "info");
  }
  window.GambleView = {
    get wanted() { return want3d; },
    register(fn) { load3d = fn; if (want3d) start3d(); },
    attach(api) { view3d = api; view3dState = "on"; GameLog.info("VIEW", { mode: "3d", event: "attached" }); },
    fail(why) { view3dState = "fail"; GameLog.warn("VIEW", { mode: "2d", event: "3d_failed", why, next: "로컬 서버(예: python3 -m http.server)나 claude.ai 페이지로 열기 · 네트워크(cdn.jsdelivr.net) 확인" }); if (want3d && !/^file/.test(why)) toast("3D 방을 못 열어 2D 테이블로 진행해요", "info"); },
  };

  // ───────────────────────── 그리기 도우미 ─────────────────────────
  const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
  const dk = (c, x) => [c[0] * (1 - x), c[1] * (1 - x), c[2] * (1 - x)];
  function circle(x, y, r, st) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = st; ctx.fill(); }
  function ring(x, y, r, st, w) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = st; ctx.lineWidth = w; ctx.stroke(); }
  function poly(pts, st) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fillStyle = st; ctx.fill(); }
  function line(x0, y0, x1, y1, st, w) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = st; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke(); }
  function rect(x, y, w, h, st) { ctx.fillStyle = st; ctx.fillRect(x, y, w, h); }
  function srect(x, y, w, h, st, lw) { ctx.strokeStyle = st; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); }
  function ellipse(x, y, rx, ry, st) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = st; ctx.fill(); }
  function text(x, y, s, size, st, weight = 700) {
    ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(0,0,0,0.8)"; ctx.strokeText(s, x, y); ctx.fillStyle = st; ctx.fillText(s, x, y);
  }
  function cap(x, y, r, a0, a1, st) { const pts = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(pts, st); }
  const inRect = (p, r) => p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3];
  // 표시 세기: 뜬 순간 1 → 1.2초 뒤 0.45 로 남음 (그 판 동안)
  const markK = (sp) => { if (!game.marks.includes(sp)) return 0; const a = game.phase === Phase.SECOND_PICK ? game.t - (game.mark_t[sp] || 0) : 9; return a < 1.2 ? 1 - a / 1.2 * 0.55 : 0.45; };
  function markFx(x, y, k) {
    const pulse = 0.5 + 0.5 * Math.sin(clock * 9);
    ring(x, y, 22 + 10 * k + 4 * pulse, `rgba(255,140,60,${0.5 + 0.5 * k})`, 4);
    const r = 8 + 10 * k; line(x - r, y - 24, x + r, y - 24, "rgba(255,255,220,0.8)", 2); line(x, y - 24 - r, x, y - 24 + r, "rgba(255,255,220,0.8)", 2);
    circle(x + 24, y - 24, 13, "rgb(255,200,60)"); text(x + 24, y - 17, "!", 20, "rgb(70,30,0)", 900);
  }
  function drawCard(r, card, faceUp, hl, label) {
    const [x, y, w, h] = r;
    if (hl) rect(x - 5, y - 5, w + 10, h + 10, "rgba(255,217,77,0.8)");
    rect(x, y, w, h, faceUp ? "rgb(250,245,230)" : "rgb(140,26,31)"); srect(x, y, w, h, "rgb(20,20,20)", 2);
    if (!faceUp || card < 0) { srect(x + 6, y + 6, w - 12, h - 12, "rgb(204,64,64)", 2); return; }
    const cx = x + w / 2, cy = y + h * 0.42, s = w * 0.22;
    if (card === 0) circle(cx, cy, s, CARD_COL[0]);
    else if (card === 1) { rect(cx - s, cy - s, s * 2, s * 2, CARD_COL[1]); }
    else { line(cx - s, cy - s, cx + s, cy + s, CARD_COL[2], 6); line(cx + s, cy - s, cx - s, cy + s, CARD_COL[2], 6); }
    ctx.font = `700 ${Math.round(w * 0.2)}px ${FONT}`; ctx.textAlign = "center"; ctx.fillStyle = "rgb(26,26,26)"; ctx.fillText(label || CN[card], cx, y + h - h * 0.1);
  }
  // 포커 카드 (c = 0~51, -1 = 뒷면)
  function drawPCard(r, c, faceUp, hl, sel) {
    const [x, y, w, h] = r;
    if (hl) rect(x - 4, y - 4, w + 8, h + 8, "rgba(255,217,77,0.8)");
    rect(x, y, w, h, faceUp ? "rgb(250,245,230)" : "rgb(30,60,140)"); srect(x, y, w, h, "rgb(20,20,20)", 2);
    if (!faceUp || c < 0) { srect(x + 5, y + 5, w - 10, h - 10, "rgb(120,150,220)", 2); return; }
    const nm = Poker.card_name(c), col = SUIT_RED(c) ? "rgb(200,40,40)" : "rgb(25,25,25)";
    ctx.textAlign = "center"; ctx.fillStyle = col;
    ctx.font = `900 ${Math.round(w * 0.42)}px ${FONT}`; ctx.fillText(nm.slice(1), x + w / 2, y + h * 0.42);
    ctx.font = `700 ${Math.round(w * 0.46)}px ${FONT}`; ctx.fillText(nm[0], x + w / 2, y + h * 0.85);
    if (sel) { rect(x, y, w, h, "rgba(255,120,60,0.28)"); text(x + w / 2, y + h * 0.6, "바꿈", 16, "rgb(255,140,80)", 900); }
  }
  // 돋보기 표시 (v0.26): 렌즈 + 결과 글자
  function drawLens(x, y, label) {
    ring(x, y, 11, "rgb(128,242,255)", 3); circle(x, y, 8, "rgba(128,242,255,0.25)"); line(x + 8, y + 8, x + 17, y + 17, "rgb(128,242,255)", 4);
    if (label) text(x + 2, y - 16, label, 14, label === "딴짓" ? "rgb(200,200,200)" : "rgb(255,120,100)", 900);
  }
  // 주사위 (v = 1~6)
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function drawDie(x, y, sz, v) {
    rect(x - sz / 2, y - sz / 2, sz, sz, "rgb(248,246,240)"); srect(x - sz / 2, y - sz / 2, sz, sz, "rgb(40,40,40)", 2);
    for (const [px, py] of PIPS[v] || []) circle(x + px * sz * 0.27, y + py * sz * 0.27, sz * (v === 1 ? 0.13 : 0.085), v === 1 ? "rgb(200,30,30)" : "rgb(25,25,25)");
  }
  function drawBowl(x, y, dice, covered, label) {
    ellipse(x, y + 10, 92, 40, "rgb(60,40,25)"); ellipse(x, y + 4, 84, 32, "rgb(150,110,70)");
    if (covered) { ellipse(x, y - 6, 80, 34, "rgb(90,60,35)"); text(x, y + 2, "?", 26, "rgb(255,230,160)", 900); }
    else if (dice && dice.length) dice.forEach((d, i) => drawDie(x - 44 + i * 44, y + 2, 36, d));
    if (label) text(x, y + 66, label, 15, "rgb(255,236,170)", 700);
  }
  const cardRect = (c, sz) => [c[0] - sz[0] / 2, c[1] - sz[1] / 2, sz[0], sz[1]];
  const pokerRect = (i) => { const c = POKER_SLOTS[i], lift = view.hover_card === i ? 14 : 0; return [c[0] - 46, c[1] - 66 - lift, 92, 124]; };
  const handRect = (i) => { const c = HAND_SLOTS[i], lift = view.hover_card === i ? 14 : 0; return [c[0] - HAND_CARD[0] / 2, c[1] - HAND_CARD[1] / 2 - lift, HAND_CARD[0], HAND_CARD[1]]; };
  const myBoxRect = (i) => [MY_BOX[0] + (i % 4) * 88, MY_BOX[1] + Math.floor(i / 4) * 64, 82, 58];

  // ───────────────────────── 화면 상태 ─────────────────────────
  const myPickTurn = () => game && game.actor() === 0 && (game.phase === Phase.FIRST_PICK || game.phase === Phase.SECOND_PICK) && game.picked[0] === -1;
  // 바꿔치기 때: 내가 먼저 냈고 상대가 고르는 중
  let magnifyMode = false; // 돋보기: 상대 몸의 곳 고르는 중 (v0.26)
  let swapMode = false, myChecked = {}; // 바꿔치기: 진짜 카드 고르는 중 · 상대가 밝혀내기로 확인한 내 곳
  const iAmSecondNow = () => game && game.second === 0 && game.phase === Phase.SECOND_PICK;
  function cardAt(p) { if (MODE() === "dice") return -1; if (MODE() === "poker") { for (let i = 0; i < 5; i++) if (inRect(p, pokerRect(i))) return i; return -1; } if (use3d()) { const c = view3d.pick(p).card; return c >= 0 && game.hands[0][c] > 0 ? c : -1; } for (let i = 0; i < 3; i++) if (inRect(p, handRect(i))) return i; return -1; }
  function oppSpotAt(p) { if (!game || game.phase === Phase.IDLE) return -1; for (let i = 0; i < game.cfg.spots; i++) { const [x, y] = spotXY(i); if ((p[0] - x) ** 2 + (p[1] - y) ** 2 < 24 * 24) return i; } return -1; }
  const asking = () => game && game.phase === Phase.REVEALED && game.ask && game.first === 0;
  function spotAt(p) { if (!game || game.second !== 0 || game.phase === Phase.IDLE) return -1; for (let i = 0; i < game.cfg.spots; i++) if (inRect(p, myBoxRect(i))) return i; return -1; }

  // ───────────────────────── 테이블 ─────────────────────────
  function drawTable() {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    const in3d = use3d(); // 3D 방이면 배경·상대·카드는 3D 가 그림 — 여기선 투명 위에 표시·글자만
    if (in3d) ctx.clearRect(0, 0, W, H); else rect(0, 0, W, H, "#0f0d12");
    if (in3d) text(14 + 150, H - 10, "방 모델: \"The Room\" by Delton Hulbert (CC-BY-4.0)", 10, "rgba(255,255,255,0.35)", 400);
    if (!game || game.phase === Phase.IDLE) return;
    if (!in3d) {
      circle(640, 40, 300, rgba([0.15, 0.11, 0.09], 0.55));
      drawOpponent();
      poly([[190, 440], [1090, 440], [1280, 800], [0, 800]], rgba(C_FELT)); line(190, 440, 1090, 440, rgba(C_WOOD), 10);
      rect(505 - 26, 462 - 34, 52, 18, rgba(C_SUIT)); circle(505, 462, 22, rgba(C_SKIN)); rect(775 - 26, 462 - 34, 52, 18, rgba(C_SUIT)); circle(775, 462, 22, rgba(C_SKIN));
      if (game.cfg.spots > 0) { ctx.save(); ctx.translate(OPP_SPOTS[0][0], OPP_SPOTS[0][1]); rect(-17, -10, 34, 46, "rgb(184,184,191)"); poly([[-17, -10], [17, -10], [13, -36], [-21, -36]], "rgb(204,204,214)"); ctx.restore(); }
    }
    // 상대 몸의 곳들 (상대가 나중에 낼 판엔 표시가 뜰 수 있음)
    for (let i = 0; i < game.cfg.spots; i++) {
      const [x, y] = spotXY(i), k = game.second === 1 ? markK(i) : 0;
      if (k) markFx(x, y, k);
      else ring(x, y, 9, "rgba(255,255,255,0.18)", 2);
      text(x, y + (i === 4 ? -12 : 34), game.spot_names[i], 12, k ? "rgb(255,190,140)" : "rgba(255,255,255,0.45)", k ? 700 : 500);
      const mm = memo[i]; if (mm) { circle(x - 26, y - 20, 12, "rgba(0,0,0,0.75)"); ring(x - 26, y - 20, 12, MEMO_COL[mm], 2); text(x - 26, y - 14, MEMO_TXT[mm], 15, MEMO_COL[mm], 900); }
      if (view.hover_opp === i) ring(x, y, 20, magnifyMode ? "rgba(128,242,255,0.9)" : "rgba(255,255,255,0.5)", 2);
      const mg = game.magnify; if (mg && mg.by === 0 && mg.spot === i) drawLens(x + 26, y - 18, mg.saw ? (mg.saw === "bluff" ? "딴짓" : "진짜!") : "");
    }
    const md = MODE();
    if (md === "rps") text(400, 520, `상대 손: ${RPS.CARDS.map((c) => CN[c] + " " + game.hands[1][c]).join(" · ")}`, 13, "rgba(255,255,255,0.6)", 500);
    else if (md === "dice" && game.ms) text(420, 520, `굴림 나 ${game.ms.rolled[0] ? "O" : "-"} · 상대 ${game.ms.rolled[1] ? "O" : "-"}`, 13, "rgba(255,255,255,0.6)", 500);
    else if (md === "poker" && game.ms) text(400, 520, `상대 교환 ${game.ms.drawn[1] >= 0 ? game.ms.drawn[1] + "장" : "아직"}${game.picked[1] !== -1 && game.picked[1].fold ? " · 다이" : ""}`, 13, "rgba(255,255,255,0.6)", 500);
    if (game.stake_by >= 0 && !game.revealed) text(400, 568, `${game.stake_by === 0 ? "내가" : "상대가"} 생명력 2칸 걸기!`, 17, "rgb(255,120,90)", 900);
    if (game.blocked && !game.revealed) text(400, 594, `${game.first === 0 ? "내" : "상대"} 속임수 막기`, 15, "rgb(255,215,110)", 700);
    if (md !== "rps") { drawCenterMode(md); drawMyBox(); drawHand(); return; }
    // 가운데 카드 (3D 면 카드는 3D, 여기선 이름 글자만 — 상대 카드는 공개 뒤에만)
    const A = in3d ? anchors3d : null, myC = A ? A.myCard : MY_CARD, opC = A ? A.oppCard : OPP_CARD;
    if (!in3d) {
      if (game.picked[1] >= 0) drawCard(cardRect(OPP_CARD, [76, 104]), game.picked[1], game.revealed, false);
      if (game.picked[0] >= 0) { const r = cardRect(MY_CARD, [76, 104]); drawCard(r, game.picked[0], true, false); if (!game.revealed) text(r[0] + r[2] + 50, r[1] + 56, "← 내 카드", 13, "rgba(255,255,255,0.6)", 500); }
      if (game.second === 0 && game.info >= 0 && !game.revealed) { const r = cardRect(SEEN_CARD, [64, 88]); rect(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8, "rgba(77,230,255,0.35)"); drawCard(r, game.info, true, false); text(r[0] + 32, r[1] - 8, "엿본 카드", 14, "rgb(128,242,255)"); }
    } else {
      if (game.picked[0] >= 0) text(myC[0] + 70, myC[1] + 8, `← 내 카드 ${CN[game.picked[0]]}`, 14, "rgba(255,255,255,0.8)", 700);
      if (game.picked[1] >= 0 && game.revealed) text(opC[0] + 70, opC[1] + 4, `← 상대 ${CN[game.picked[1]]}`, 14, "rgba(255,255,255,0.8)", 700);
      if (game.second === 0 && hasInfo() && !game.revealed) text(A.seen[0], A.seen[1], `엿본 카드 · ${CN[game.info]}`, 14, "rgb(128,242,255)");
    }
    if (game.swapped && game.revealed) text(game.first === 0 ? myC[0] - 110 : opC[0] - 110, game.first === 0 ? myC[1] : opC[1], "바꿔치기!", 15, "rgb(255,204,102)");
    drawMyBox(); if (in3d) drawHandLabels3d(A); else drawHand();
  }
  // 블라인드 다이스·포커 가운데: 상대 결과(공개 전엔 덮음) · 엿본 결과
  function drawCenterMode(md) {
    const p1 = game.picked[1], seen = game.second === 0 && hasInfo() && !game.revealed;
    if (md === "dice") {
      if (p1 !== -1) drawBowl(OPP_CARD[0], OPP_CARD[1], game.revealed ? p1.dice : null, !game.revealed, game.revealed ? p1.name : "상대 그릇 (가림)");
      if (seen) { rect(730, 170, 170, 100, "rgba(77,230,255,0.25)"); text(815, 164, "엿본 결과", 14, "rgb(128,242,255)"); game.info.dice.forEach((d, i) => drawDie(770 + i * 45, 212, 34, d)); text(815, 260, game.info.name, 14, "rgb(128,242,255)"); }
    } else {
      if (p1 !== -1) { const cs = p1.cards; for (let i = 0; i < 5; i++) drawPCard([530 + i * 46, 296, 42, 60], cs[i], game.revealed, false, false); if (game.revealed) text(640, 380, p1.fold ? "다이" : Poker.hand_name(cs), 16, "rgb(255,236,170)"); else if (p1.fold) text(640, 380, "다이", 16, "rgb(255,160,100)"); }
      if (seen && game.info.cards) { rect(716, 170, 238, 96, "rgba(77,230,255,0.25)"); text(835, 164, "엿본 패", 14, "rgb(128,242,255)"); game.info.cards.forEach((c, i) => drawPCard([722 + i * 46, 178, 42, 60], c, true, false, false)); text(835, 258, Poker.hand_name(game.info.cards), 13, "rgb(128,242,255)"); }
    }
    if (game.swapped && game.revealed) text(game.first === 0 ? 640 : 420, game.first === 0 ? 600 : 330, "바꿔치기!", 16, "rgb(255,204,102)");
  }
  function drawOpponent() {
    poly([[470, 300], [810, 300], [870, 470], [410, 470]], rgba(C_SUIT)); poly([[605, 300], [675, 300], [640, 368]], rgba(C_SHIRT));
    rect(618, 240, 44, 66, rgba(dk(C_SKIN, 0.12)));
    circle(640, 196, 62, rgba(C_SKIN)); cap(640, 196, 66, Math.PI * 1.12, Math.PI * 1.88, rgba(C_HAIR));
    const look = Math.sin(clock * 0.7) * 3;
    for (const e of [[615, 190], [665, 190]]) { ellipse(e[0], e[1], 13, 9, "rgb(247,247,242)"); circle(e[0] + look, e[1] + 1.5, 5.5, "rgb(31,23,18)"); }
    line(626, 232, 654, 232, "rgb(115,51,51)", 3);
    if (game.cfg.spots > 4) { rect(590, 124, 100, 14, rgba(C_HAIR)); rect(606, 92, 68, 34, rgba(C_HAIR)); } // 모자
  }
  // 내 모습: 내 곳들 — 내 포인트 표시(나만) · 표시가 뜬 곳 · 나중에 낼 때 클릭 = 딴짓
  function drawMyBox() {
    text(MY_BOX[0] + 170, MY_BOX[1] - 10, game.second === 0 ? "내 모습 — 곳 클릭 = 딴짓 (포인트 말고)" : "내 모습 (내 포인트는 나만 앎)", 13, "rgba(255,255,255,0.6)", 500);
    for (let i = 0; i < game.cfg.spots; i++) {
      const r = myBoxRect(i), pt = game.point[0] === i, k = game.second === 0 ? markK(i) : 0, hov = view.hover_spot === i && iAmSecondNow() && game.why_not(0, "bluff", i) === "";
      rect(r[0], r[1], r[2], r[3], pt ? "rgba(77,200,230,0.18)" : "rgba(255,255,255,0.06)");
      if (hov) srect(r[0], r[1], r[2], r[3], "rgba(255,230,115,0.9)", 2);
      if (k) markFx(r[0] + r[2] / 2, r[1] + r[3] / 2 + 6, k * 0.7);
      text(r[0] + r[2] / 2, r[1] + 26, game.spot_names[i], 13, pt ? "rgb(128,242,255)" : "rgba(255,255,255,0.75)", 700);
      const tmp = game.second === 0 && game.oneshot_spot === i, ck = myChecked[i];
      if (ck) { rect(r[0] + r[2] - 30, r[1] + 2, 28, 18, "rgba(0,0,0,0.6)"); text(r[0] + r[2] - 16, r[1] + 16, ck === "o" ? "★" : "✗", 14, ck === "o" ? "rgb(255,120,100)" : "rgb(190,190,190)", 900); }
      text(r[0] + r[2] / 2, r[1] + 46, pt ? (ck === "o" ? "포인트 · 들킴" : "포인트") : tmp ? "임시 포인트" : ck ? "상대가 확인" : `${i + 1}`, 11, pt || tmp ? "rgb(128,242,255)" : "rgba(255,255,255,0.4)", 500);
    }
  }
  function drawHand() {
    const md = MODE();
    if (md === "dice") { // 내 주사위도 공개 때까지 가려짐
      const p0 = game.picked[0], done = p0 !== -1;
      drawBowl(640, 700, done && game.revealed ? p0.dice : null, done && !game.revealed, done ? (game.revealed ? `내 결과 ${p0.name}` : "내 그릇 (가림 — 공개 때 봄)") : myPickTurn() ? "Space = 굴리기" : "내 그릇");
      if (game.first === 0 && game.swap_to !== -1 && !game.revealed) text(900, 700, `가짜로 보임: ${BlindDice.eval(BlindDice.FAKE[game.swap_to]).name}`, 14, "rgb(255,204,102)", 700);
      return;
    }
    if (md === "poker") {
      if (!game.ms) return;
      const cs = game.picked[0] !== -1 ? game.picked[0].cards : game.ms.hand[0], can = myPickTurn();
      for (let i = 0; i < 5; i++) drawPCard(pokerRect(i), cs[i], true, can && view.hover_card === i, can && pokerSel.has(i));
      text(640, 646, `${Poker.hand_name(cs)}${game.picked[0] !== -1 && game.picked[0].fold ? " · 다이" : ""}`, 14, "rgba(255,236,170,0.9)", 700);
      const sl = game.ms.sleeve[0]; if (sl >= 0 && !game.revealed) { drawPCard([1010, 690, 60, 84], sl, true, false, false); text(1040, 684, "소매 카드", 13, "rgb(255,204,102)", 700); }
      return;
    }
    const can = myPickTurn(), real = game.first === 0 && !game.revealed ? game.swap_to : -1;
    for (let i = 0; i < 3; i++) {
      const n = game.hands[0][i], r = handRect(i);
      if (n <= 0) { srect(r[0], r[1], r[2], r[3], "rgba(255,255,255,0.15)", 2); text(r[0] + r[2] / 2, r[1] + 70, `${CN[i]} 0`, 14, "rgba(255,255,255,0.35)", 500); continue; }
      drawCard(r, i, true, can && view.hover_card === i, `${CN[i]} ×${n}`);
      if (swapMode && can) text(r[0] + r[2] / 2, r[1] - 8, "진짜로 낼 카드?", 13, "rgb(255,204,102)", 700);
      else if (real === i) text(r[0] + r[2] / 2, r[1] - 8, "★ 진짜 카드", 13, "rgb(255,204,102)", 900);
    }
  }

  // 3D 손 3묶음 아래 이름·장수 (낮은 해상도 카드 글자 대신 선명하게) · 바꿔치기 안내는 묶음 위
  function drawHandLabels3d(A) {
    const can = myPickTurn(), real = game.first === 0 && !game.revealed ? game.swap_to : -1;
    for (let i = 0; i < 3; i++) {
      const n = game.hands[0][i], [x, y] = A.hand[i], top = A.handTop[i], hov = can && view.hover_card === i;
      text(x, y + 22, n > 0 ? `${CN[i]} ×${n}` : `${CN[i]} 0`, hov ? 18 : 16, n <= 0 ? "rgba(255,255,255,0.35)" : hov ? "rgb(255,217,77)" : "rgb(235,230,215)", n > 0 ? 800 : 500);
      if (n <= 0) continue;
      if (swapMode && can) text(top[0], top[1] - 30, "진짜로 낼 카드?", 13, "rgb(255,204,102)", 700);
      else if (real === i) text(top[0], top[1] - 30, "★ 진짜 카드", 13, "rgb(255,204,102)", 900);
    }
  }

  // ───────────────────────── 매치 ─────────────────────────
  function readCfg() {
    return CheatRules.normalize({ mode: $("cfg-mode").value, per_type: parseInt($("cfg-per").value, 10), hp: parseInt($("cfg-hp").value, 10), spots: parseInt($("cfg-spots").value, 10), ai_level: $("cfg-level").value });
  }
  function newMatch() {
    game = new GambleMatch(); game.set_time_limit($("chk-time").checked);
    notes = []; lastReveal = {}; lastEnd = {}; resultMode = ""; memo = {}; myChecked = {}; swapMode = false; pokerSel = new Set();
    for (const id of ["result", "help"]) $(id).hidden = true;
    clearToasts(); for (const k of Object.keys(cache)) delete cache[k];
    $("setup").hidden = false;
  }
  function setupStart() {
    if (!game || game.phase !== Phase.IDLE) return;
    const cfg = readCfg();
    $("cfg-per").value = cfg.per_type; $("cfg-hp").value = cfg.hp; $("cfg-spots").value = cfg.spots; $("opp").value = cfg.ai_level;
    const brain = new AiBrain(cfg.ai_level); applyAllow(brain);
    game.setup(Math.floor(Date.now() % 1000000), null, brain, cfg);
    $("setup").hidden = true; game.start(); drain();
  }
  function applyAllow(b) { for (const [k] of AI_ACTIONS) b.allow[k] = oppAllow[k] !== false; }
  function toggleHelp() { $("help").hidden = !$("help").hidden; }
  function toggleOpts() { $("opts").hidden = !$("opts").hidden; if (!$("opts").hidden) syncOpts(); }
  function buildOpts() {
    const groups = { slave: $("opts-slave"), king: $("opts-king") };
    for (const [key, label, side] of AI_ACTIONS) {
      const lab = document.createElement("label"); lab.innerHTML = `<input type="checkbox" data-key="${key}"> ${label}`;
      lab.querySelector("input").addEventListener("change", (e) => setAllow(key, e.target.checked)); groups[side].appendChild(lab);
    }
  }
  function syncOpts() { for (const el of document.querySelectorAll("#opts input[data-key]")) el.checked = oppAllow[el.dataset.key] !== false; }
  function saveAllow() { try { localStorage.setItem(ALLOW_KEY, JSON.stringify(oppAllow)); } catch (e) { /* 이번 창에서만 */ } }
  function setAllow(key, on) { oppAllow[key] = on; saveAllow(); if (game && game.brains[1]) game.brains[1].set_allowed(key, on); toast(`상대 행동 '${AI_ACTIONS.find((a) => a[0] === key)[1]}' ${on ? "켬" : "끔"}`, "info"); }
  function setAllAllow(on) { for (const [k] of AI_ACTIONS) { oppAllow[k] = on; if (game && game.brains[1]) game.brains[1].set_allowed(k, on); } saveAllow(); syncOpts(); }
  const overlayOpen = () => ["setup", "help", "result", "opts"].some((id) => !$(id).hidden);
  const paused = () => !$("help").hidden || !$("opts").hidden;

  // ───────────────────────── 입력 ─────────────────────────
  function stagePoint(e) { const r = $("stage").getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  window.addEventListener("pointermove", (e) => { mouse = stagePoint(e); overUi = !!(e.target && e.target.closest && e.target.closest(".ui")); });
  canvas.addEventListener("pointerdown", (e) => {
    if (!game || e.button !== 0 || overlayOpen()) return;
    const p = stagePoint(e); mouse = p;
    const os = oppSpotAt(p); if (os >= 0 && magnifyMode) { magnifyMode = false; doAct("magnify", os); return; }
    if (os >= 0) { memo[os] = MEMO_NEXT[memo[os] || ""]; toast(`메모: 상대 ${game.spot_names[os]} = ${MEMO_NAME[memo[os]]}`, "info"); return; }
    const sp = spotAt(p); if (sp >= 0 && iAmSecondNow()) { doAct("bluff", sp); return; }
    const c = cardAt(p); if (c >= 0) handCard(c);
  });
  window.addEventListener("keydown", (e) => {
    if (!game || e.repeat) return;
    const k = e.code;
    if (k === "KeyH" || (k === "Escape" && !$("help").hidden)) { toggleHelp(); return; }
    if (k === "KeyO" || (k === "Escape" && !$("opts").hidden)) { toggleOpts(); return; }
    if (k === "KeyV" && !(e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))) { setWant3d(!want3d); return; } // 화면 전환은 창이 떠 있어도 됨 (입력칸에 칠 때만 막음)
    if (k === "Enter" || k === "NumpadEnter") { if (!$("setup").hidden) setupStart(); else if (!$("result").hidden) resultDefault(); else if (asking()) answer(() => game.judge("pass")); e.preventDefault(); return; }
    if (asking() && !overlayOpen()) { if (k === "KeyD") answer(() => game.judge("detector")); else if (k.startsWith("Digit")) { const m = game.marks[parseInt(k.slice(5), 10) - 1]; if (m !== undefined) answer(() => game.judge("spot:" + m)); } return; }
    if (!$("result").hidden) { const n = parseInt(k.replace("Digit", ""), 10); if (n >= 1) { const b = document.querySelectorAll("#ask-row button")[n - 1]; if (b && !b.disabled) b.click(); } return; }
    if (overlayOpen()) return;
    const hit = ACTIONS.find((a) => "Key" + a[2] === k); if (hit) { clickAction(hit[0]); return; }
    else if (k.startsWith("Digit") && magnifyMode) { magnifyMode = false; doAct("magnify", parseInt(k.slice(5), 10) - 1); }
    else if (k.startsWith("Digit") && iAmSecondNow()) doAct("bluff", parseInt(k.slice(5), 10) - 1);
    else if (k === "Space" || k === "KeyC") { e.preventDefault(); modeAct(k === "Space" ? "main" : "alt"); }
    else if (MODE() === "rps" && ["KeyQ", "KeyW", "KeyE"].includes(k)) handCard({ KeyQ: 0, KeyW: 1, KeyE: 2 }[k]);
  });
  // 손의 카드: 바꿔치기 중이면 진짜 카드 정하기 · 아니면 내기 (바꿔치기를 걸었으면 이것이 보여 줄 카드)
  // 블라인드 다이스·포커 손 행동: main = 굴리기 / 내기 · alt = 다이(포커) · fake:weak|strong = 다이스 바꿔치기
  function modeAct(what) {
    if (!game || paused() || !myPickTurn() || MODE() === "rps") return;
    let r;
    if (what.startsWith("fake:")) { swapMode = false; r = game.swap(what.slice(5)); if (r.ok) toast(`바꿔치기 — 엿보는 상대에겐 '${BlindDice.eval(BlindDice.FAKE[what.slice(5)]).name}'로 보임`, "good"); }
    else if (MODE() === "dice") { if (what !== "main") return; r = game.pick("roll"); }
    else { r = game.pick(what === "main" ? Array.from(pokerSel) : "fold"); if (r.ok) pokerSel = new Set(); }
    if (r && !r.ok) toast("지금은 못 해요 — " + why(r.why), "info");
    drain();
  }
  function handCard(c) {
    if (!game || paused() || !myPickTurn()) return;
    if (MODE() === "poker") { if (pokerSel.has(c)) pokerSel.delete(c); else pokerSel.add(c); return; }
    if (swapMode) { swapMode = false; const r = game.swap(c); toast(r.ok ? `진짜 카드 = ${CN[c]} — 이제 보여 줄 카드를 고르세요 (상대 속임수엔 그 카드가 보임)` : "못 걸어요 — " + why(r.why), r.ok ? "good" : "info"); }
    else { const r = game.pick(c); if (!r.ok) toast("지금은 못 내요 — " + why(r.why), "info"); }
    drain();
  }
  function clickAction(id) {
    if (id === "magnify") { const w = game ? game.why_not(0, "magnify") : "x"; if (w) { toast("지금은 못 해요 — " + why(w), "info"); return; } magnifyMode = !magnifyMode; if (magnifyMode) toast("돋보기 — 지켜볼 상대 몸의 곳을 클릭하세요 (숫자 키도 됨)", "info"); return; }
    if (id === "swap" && MODE() === "poker") { const r = game.swap("sleeve"); toast(r.ok ? `소매 카드 = ${Poker.card_name(game.ms.sleeve[0])} — 공개 때 가장 좋아지게 1장 바뀜` : "지금은 못 해요 — " + why(r.why), r.ok ? "good" : "info"); drain(); return; }
    if (id === "swap") { const w = game ? game.why_not(0, "swap") : "x"; if (w) { toast("지금은 못 해요 — " + why(w), "info"); return; } if (MODE() === "dice") { swapMode = !swapMode; if (swapMode) toast("바꿔치기 — 엿보는 상대에게 보여 줄 가짜 결과를 고르세요 (스킬창)", "info"); return; } swapMode = !swapMode; if (swapMode) toast("바꿔치기 — 진짜로 낼 카드를 먼저 고르세요", "info"); return; }
    doAct(id);
  }
  function doAct(kind, arg) {
    if (!game || paused()) return;
    const r = game.act(kind, arg);
    if (!r.ok) toast("지금은 못 해요 — " + why(r.why), "info");
    drain();
  }
  function why(code) {
    return ({ not_your_turn: "내 차례가 아님", empty: "다 떨어짐", blocked: "상대가 속임수 막기를 씀", bluff_limited: "블러핑 제한 — 2턴 동안 딴짓 1번만", my_pick_only: "내 카드 고를 때만", first_pick_only: "먼저 낼 때 카드 고르기 전에만", while_opp_picks: "내가 낸 뒤 상대가 고르는 동안만", same_card: "같은 카드", one_type: "한 종류만 남음", same_as_swap: "진짜 카드와 다른 카드를 보여 줘야 함", not_second: "나중에 낼 때만", second_pick_only: "상대가 먼저 낸 뒤 내가 고를 때만", done: "이번 판에 이미 함",
      no_uses: "다 씀", point_found: "포인트가 들켜서 속임수 못 씀", marks_full: "표시는 2곳까지", point_here: "포인트인 곳 — 딴짓은 다른 곳", bad_spot: "없는 곳", not_now: "지금은 아님", bad_card: "그 카드로 못 바꿈",
      after_result: "결과를 본 뒤에", not_marked: "표시가 안 된 곳", after_cheat: "속임수를 쓴 뒤엔 못 옮김", expose_blocked: "상대가 탐지 차단 — 이번 판 밝혀내기 ✗", no_tries: "3번 다 굴림", roll_first: "먼저 굴리세요", must_roll: "눈 없음 — 다시 굴려야 함", fold_second_only: "다이는 나중에 낼 때만", bad_arg: "잘못된 선택" })[code] || code;
  }

  // ───────────────────────── 알림 ─────────────────────────
  function toast(msg, kind = "info") { const el = document.createElement("div"); el.className = "toast " + kind; el.textContent = msg; $("toasts").prepend(el); toasts.push({ el, age: 0 }); while (toasts.length > TOAST_MAX) toasts.shift().el.remove(); }
  function updateToasts(dt) { for (let i = toasts.length - 1; i >= 0; i--) { const t = toasts[i]; t.age += dt; const left = TOAST_SECONDS - t.age; if (left <= 0) { t.el.remove(); toasts.splice(i, 1); continue; } t.el.style.opacity = String(Math.max(0, Math.min(1, left / 0.5))); } }
  function clearToasts() { for (const t of toasts) t.el.remove(); toasts.length = 0; }

  // ───────────────────────── 이벤트 ─────────────────────────
  function drain() {
    if (!game) return;
    for (const ev of game.pop_events()) render(ev);
    if (game.phase === Phase.MATCH_OVER && resultMode !== "match") showResult("match");
    else if (game.phase === Phase.REVEALED) {
      if (asking()) { // 진 판: 결과 창 대신 스킬창에서 밝혀내기·탐지기·넘어가기
        if (resultMode !== "ask") { resultMode = "ask"; $("result").hidden = true; }
        if (askToastRound !== game.round_count) { askToastRound = game.round_count; toast("졌다 — 스킬창에서 밝혀내기·거짓말탐지기 또는 넘어가기(Enter)", "bad"); }
      } else if (resultMode !== "turn") showResult("turn");
    }
  }
  function render(ev) {
    const SN = game.spot_names;
    switch (ev.type) {
      case "round_start": notes = []; resultMode = ""; swapMode = false; magnifyMode = false; pokerSel = new Set(); toast(`${ev.round + 1}판${ev.replay ? " (다시)" : ""} — ${ev.first === 0 ? "내가 먼저" : "상대가 먼저 → 그다음 내가 (속임수 가능)"}`, ev.replay ? "warn" : "info"); break;
      case "mark": if (ev.seat === 1) { toast(`상대 ${SN[ev.spot]}에 표시(!)가 떴다`, "warn"); notes.push(`본 표시: ${SN[ev.spot]}`); } break;
      case "empty": if (ev.seat === 0) toast(`${CN[ev.card]} — 다 떨어짐! 다른 종류를 고르세요`, "bad"); break;
      case "stake": toast(`${ev.seat === 0 ? "생명력 2칸 걸기 — 이번 판 진 쪽이 2칸" : "상대가 생명력 2칸을 걸었다!"}`, "warn"); break;
      case "reset": if (ev.seat === 0) { myChecked = {}; toast(`포인트 리셋 — 새 포인트: ${SN[game.point[0]]}${ev.was_found ? " · 들킴 풀림(속임수 다시 됨)" : ""}`, "good"); notes.push("내 포인트를 옮김"); } else { toast("상대가 포인트를 리셋 — 내 메모가 틀릴 수 있음", "warn"); notes.push("상대 포인트 리셋"); } break;
      case "expose_block": toast(ev.seat === 0 ? "탐지 차단 — 이번 판 상대는 밝혀내기 못 함" : "상대가 탐지 차단 — 이번 판 밝혀내기 ✗ (탐지기는 됨)", ev.seat === 0 ? "good" : "warn"); notes.push(ev.seat === 0 ? "탐지 차단" : "상대 탐지 차단"); break;
      case "magnify": toast(ev.seat === 0 ? `돋보기 — 상대 ${SN[ev.spot]}를 지켜봄` : `상대가 돋보기로 내 ${SN[ev.spot]}를 지켜봄`, ev.seat === 0 ? "good" : "warn"); break;
      case "magnify_hit": if (ev.by === 0) { const m = `돋보기: 상대 ${SN[ev.spot]} 표시 = ${ev.real ? (ev.why === "oneshot" ? "진짜 속임수(1회용 임시 포인트)!" : "진짜 속임수(포인트)!") : "딴짓"}`; toast(m, ev.real ? "good" : "info"); notes.push(m); memo[ev.spot] = ev.real ? "o" : "x"; } else { toast(`들켰다 — 상대 돋보기가 내 ${SN[ev.spot]} 표시를 봄 (${ev.real ? "진짜" : "딴짓"})`, ev.real ? "bad" : "info"); } break;
      case "block": toast(ev.seat === 0 ? "속임수 막기 — 이번 판 상대는 속임수 못 씀" : "상대가 속임수 막기 — 이번 판 속임수·시선 끌기 ✗ (1회용은 됨)", ev.seat === 0 ? "good" : "warn"); break;
      case "bluff_limit": toast(ev.seat === 0 ? "블러핑 제한 — 상대는 2턴 동안 딴짓 1번만" : "상대가 블러핑 제한 — 내가 나중에 내는 2턴 동안 딴짓 1번만", ev.seat === 0 ? "good" : "warn"); break;
      case "round_end": if (ev.loser >= 0) notes.push(`${ev.loser === 0 ? "내" : "상대"} 생명력 −${ev.dmg}`); else if (ev.spent && (ev.spent[0] || ev.spent[1])) notes.push(`비겼지만 0장 종류가 있어 카드 소비: ${ev.spent[0] ? "나" : ""}${ev.spent[0] && ev.spent[1] ? "·" : ""}${ev.spent[1] ? "상대" : ""}`); break;
      case "cheat": if (ev.seat === 0) { const c = lbl(ev.card); toast(ev.way === "oneshot" ? `1회용 속임수 — 상대 = ${c} · 임시 포인트 = ${SN[game.oneshot_spot]} (짚히면 무효)` : ev.way === "attention" ? `시선 끌기 — 표시 없이 엿봄: 상대 = ${c}` : `속임수 — 상대 = ${c} · 대신 ${SN[game.point[0]]}에 표시`, "good"); notes.push(`엿본 것: ${c}`); } break;
      case "roll": toast(ev.seat === 0 ? "굴렸다 — 그릇에 가려짐 (둘 다 굴리면 공개)" : "상대가 그릇에 가려 굴렸다", "info"); break;
      case "draw": if (ev.seat === 1) toast(ev.fold ? "상대가 다이!" : `상대가 ${ev.n}장 바꿨다`, ev.fold ? "warn" : "info"); break;
      case "refill": toast(`${ev.seat === 0 ? "내" : "상대"} 손이 비어 종류별 1장씩 다시 받음`, "info"); notes.push(`${ev.seat === 0 ? "내" : "상대"} 손 다시 받음 (1·1·1)`); break;
      case "swap": if (ev.seat === 0) { notes.push(`바꿔치기: ${ev.from_label || CN[ev.from]} → ${ev.to_label || CN[ev.to]}`); } else notes.push("상대가 바꿔치기를 했다!"); break;
      case "detector": { const m = ev.by === 0 ? `거짓말탐지기: 상대는 이번 판 속임수를 ${ev.cheated ? "썼다!" : "안 썼다"}` : `상대가 거짓말탐지기를 썼다 — 내 속임수 ${ev.cheated ? "들킴(무효는 아님)" : "안 쓴 게 드러남"}`; toast(m, ev.by === 0 ? "info" : ev.cheated ? "bad" : "info"); notes.push(m); resultMode = ""; break; }
      case "expose": { if (ev.by === 0) memo[ev.spot] = ev.hit && !ev.temp ? "o" : "x"; else myChecked[ev.spot] = ev.hit && !ev.temp ? "o" : "x"; const m = ev.by === 0 ? (ev.hit ? `밝혀내기 적중! ${SN[ev.spot]} = 상대 포인트 → 이 결과 무효 · 다시 · 상대는 이제 속임수 못 씀` : `밝혀내기 — ${SN[ev.spot]}는 포인트가 아님 · 결과 그대로`) : (ev.hit ? `들켰다! 상대가 ${SN[ev.spot]}(내 포인트)를 짚음 → 결과 무효 · 다시 · 이제 속임수 못 씀` : `상대가 ${SN[ev.spot]}를 짚음 — 헛짚음`); toast(m, (ev.by === 0) === ev.hit ? "good" : "bad"); notes.push(m); break; }
      case "judge_pass": if (ev.by === 1) notes.push("상대는 넘어갔다"); break;
      case "round_summary": break; // 상대의 속임수 여부·포인트는 안 알려 줌 (거짓말탐지기로만)
      case "reveal": lastReveal = ev; break;
      case "match_end": lastEnd = ev; break;
      case "timeout": toast("시간 초과 — 아무 카드나 냈다", "bad"); break;
    }
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function setButtons(list) {
    const row = $("ask-row"); row.innerHTML = "";
    list.forEach(([label, fn, dis, sub], i) => { const b = document.createElement("button"); b.type = "button"; b.className = "big-btn ask-btn" + (sub ? " sub-btn" : ""); b.textContent = `${label} (${i + 1})`; b.disabled = !!dis; b.addEventListener("click", fn); row.appendChild(b); });
    row.hidden = list.length === 0;
  }
  let defaultFn = null;
  function resultDefault() { if (defaultFn) defaultFn(); }
  function showResult(mode) {
    resultMode = mode; clearToasts();
    const title = $("result-title"), lines = [], SN = game.spot_names;
    let buttons = []; defaultFn = null; $("btn-result").hidden = false;
    if (mode === "match") {
      const w = lastEnd.winner !== undefined ? lastEnd.winner : game.winner;
      title.textContent = w === 0 ? "매치 승리!" : w === 1 ? "매치 패배" : "무승부"; title.style.color = w === 0 ? "#7dff8a" : w === 1 ? "#ff6b5e" : "#fff";
      lines.push(`<div class="cards">생명력 나 ${game.hp[0]} : ${game.hp[1]} 상대 ${game.end_reason === "HP" ? "" : "(80판 안전장치)"}</div>`);
      $("btn-result").textContent = "새 매치 ▶ (Enter)"; defaultFn = newMatch;
    } else {
      const r = lastReveal.result || 0, cards = lastReveal.cards || [-1, -1];
      title.textContent = game.void_next ? "결과 무효!" : r > 0 ? "이겼다!" : r < 0 ? "졌다" : (cards[0] && cards[0].fold) || (cards[1] && cards[1].fold) ? "다이 — 비김" : "비김";
      title.style.color = game.void_next ? "#ffd060" : r > 0 ? "#7dff8a" : r < 0 ? "#ff6b5e" : "#d9d9d9";
      lines.push(`<div class="cards">나 <b>${esc(lbl(cards[0]))}</b> &nbsp;vs&nbsp; 상대 <b>${esc(lbl(cards[1]))}</b>${lastReveal.swapped ? " · 바꿔치기" : ""}</div>`);
      {
        lines.push(`<div class="line">생명력 <b>나 ${game.hp[0]} : ${game.hp[1]} 상대</b>${game.stake_by >= 0 ? " · 2칸 걸기 판" : ""}</div>`);
        $("btn-result").textContent = game.void_next ? "다시 하기 ▶ (Enter)" : "다음 판 ▶ (Enter)"; defaultFn = () => { $("result").hidden = true; game.next(); resultMode = ""; drain(); };
      }
      for (const n of notes) lines.push(`<div class="line">${esc(n)}</div>`);
    }
    setButtons(buttons);
    $("result-lines").innerHTML = lines.join(""); $("result").hidden = false;
  }
  function answer(fn) { const r = fn(); if (r && !r.ok) toast("못 해요 — " + why(r.why), "info"); resultMode = ""; drain(); }

  // ───────────────────────── 매 프레임 ─────────────────────────
  function setText(id, s) { if (cache[id] !== s) { cache[id] = s; $(id).textContent = s; } }
  function setHTML(id, s) { if (cache["h:" + id] !== s) { cache["h:" + id] = s; $(id).innerHTML = s; } }
  function refresh() {
    const ph = game.phase, idle = ph === Phase.IDLE, first = game.first === 0;
    const hearts = (n) => "♥".repeat(n) + "♡".repeat(Math.max(0, game.cfg.hp - n));
    setHTML("score", `<div class="opp">${idle ? "준비" : `${MODE_NAMES[MODE()]} ${game.round_index + 1}판${MODE() === "rps" ? ` · 내 손 ${game.cards_left(0)}장` : ""}`} · AI ${CheatRules.LEVELS[game.cfg.ai_level]}</div>` +
      `<div class="hp">나 <b class="hp-me">${hearts(game.hp[0])}</b></div><div class="hp">상대 <b class="hp-opp">${hearts(game.hp[1])}</b></div><div>${idle ? "" : first ? '<span class="role-king">내가 먼저 냄</span>' : '<span class="role-slave">내가 나중에 냄</span>'}</div>`);
    let title = "", sub = "", mine = false;
    if (idle) title = "설정을 정하고 시작하세요";
    else if (MODE() !== "rps" && (ph === Phase.FIRST_PICK || ph === Phase.SECOND_PICK) && game.actor() === 0) {
      const ch = MODE() === "dice"; mine = true;
      title = first ? (ch ? "내가 먼저 — 주사위를 가려 굴리세요" : "내가 먼저 — 바꿀 카드를 고르고 내세요") : (ch ? "내 차례 — 속임수·딴짓 후 굴리세요" : "내 차례 — 속임수·딴짓 후 내거나 다이");
      sub = magnifyMode ? "돋보기 — 상대 몸의 곳을 클릭(또는 숫자 키)" : swapMode ? "바꿔치기 — 스킬창에서 가짜 결과를 고르세요" : hasInfo() && !first ? `엿본 상대: ${lbl(game.info)}` : ch ? "Space 굴리기 · 둘 다 굴리면 동시 공개" : `카드 클릭 = 바꿈 표시(${pokerSel.size}장) · Space 내기${first ? "" : " · C 다이"}`;
    }
    else if (ph === Phase.FIRST_PICK && first) { title = "내가 먼저 — 카드를 고르세요"; sub = swapMode ? "바꿔치기 — 진짜로 낼 카드를 고르세요" : game.swap_to >= 0 ? `진짜 카드 ${CN[game.swap_to]} — 보여 줄 카드를 고르세요` : "Q 바위 · W 보 · E 가위 (또는 클릭) · 고르기 전에 막기·제한·바꿔치기·2칸 걸기"; mine = true; }
    else if (ph === Phase.FIRST_PICK) { title = "상대가 먼저 고르는 중…"; sub = "상대가 고르면 내 차례 — 그때 속임수·딴짓·시선 끌기"; }
    else if (ph === Phase.SECOND_PICK && !first) { title = "내 차례 — 속임수·딴짓 후 카드를 고르세요"; sub = hasInfo() ? `엿본 상대 카드: ${lbl(game.info)}` : `속임수 S · 시선 끌기 F · 딴짓 = 내 모습의 곳 클릭(숫자 키) · 표시 ${game.marks.length}/2`; mine = true; }
    else if (ph === Phase.SECOND_PICK) { title = "상대가 고르는 중 — 표시(!)를 보세요"; sub = `상대 표시: ${game.marks.length ? game.marks.map((m) => game.spot_names[m]).join(" · ") : "없음"}${game.swap_to !== -1 ? ` · 바꿔치기 걸어 둠${MODE() === "rps" ? ` → 공개 때 ${CN[game.swap_to]}` : ""}` : ""}`; }
    else if (ph === Phase.REVEALED && asking()) { const rv = lastReveal.cards || [-1, -1]; title = "졌다 — 스킬창에서 밝혀낼까요?"; sub = `나 ${lbl(rv[0])} vs 상대 ${lbl(rv[1])} · 상대 표시: ${game.marks.length ? game.marks.map((m) => game.spot_names[m]).join(" · ") : "없음"}${game.detector_said !== null ? ` · 탐지기: 속임수 ${game.detector_said ? "썼다" : "안 썼다"}` : ""}`; mine = true; }
    else if (ph === Phase.REVEALED) title = "공개!"; else if (ph === Phase.MATCH_OVER) title = "매치 끝";
    setText("title", title); setText("sub", sub); $("title").classList.toggle("mine", mine);
    const active = (ph === Phase.FIRST_PICK || ph === Phase.SECOND_PICK) && game.actor() === 0;
    $("timer-fill").style.width = (active ? (game.time_limit ? Math.max(0, game.time_left() / CheatRules.TURN_SECONDS) : 1) * 100 : 0) + "%";
    if (cache.fill !== (active ? "mine" : "theirs")) { cache.fill = active ? "mine" : "theirs"; $("timer-fill").className = cache.fill; }
    setText("timer-text", active ? (game.time_limit ? game.time_left().toFixed(1) + "초" : "제한 없음") : "");
    // 의심 칸 → 상황
    $("call-bar").hidden = true;
    if (idle) { setText("sus-title", "상황"); setText("lamp-label", ""); setText("sus-lines", ""); }
    else {
      setText("sus-title", "속임수 상황"); $("sus-title").style.color = first ? "var(--king)" : "var(--slave)";
      const lamp = game.marks.length ? "on" : ""; if (cache.lamp !== lamp) { cache.lamp = lamp; $("lamp").className = lamp; }
      setText("lamp-label", `이번 판 표시: ${game.marks.length ? game.marks.map((m) => game.spot_names[m]).join(" · ") : "없음"}`);
      const L = game.left, two = (k) => `${L[k][0]}·${L[k][1]}`;
      setText("sus-lines", `내 포인트: ${game.spot_names[game.point[0]]} (나만 앎)${game.point_found[0] ? " · 들킴(속임수 ✗)" : ""}${game.point_found[1] ? " · 상대 포인트 밝힘" : ""}` +
        `${game.bluff_limit[0] ? " · 나 블러핑 제한" : ""}${game.bluff_limit[1] ? " · 상대 블러핑 제한" : ""}\n남은 횟수 (나·상대)\n공격  시선 ${two("attention")} · 1회용 ${two("oneshot")} · 리셋 ${two("reset")} · 차단 ${two("expose_block")}\n방어  막기 ${two("block")} · 제한 ${two("bluff_limit")} · 돋보기 ${two("magnify")} · 탐지기 ${two("detector")}\n공용  2칸 ${two("stake")}${game.oneshot_spot >= 0 && game.second === 0 ? `\n이번 턴 임시 포인트: ${game.spot_names[game.oneshot_spot]}` : ""}`);
    }
    setText("act-head", idle ? "내 행동" : first ? "내 행동 — 먼저 냄" : "내 행동 — 나중에 냄");
    setText("act-hint", first ? "고르기 전: 막기·제한·바꿔치기·돋보기 · 진 판엔 밝혀내기·탐지기" : "상대가 고른 뒤 · 표시 2곳까지 · 리셋은 속임수 전에");
    const pickNow = myPickTurn();
    for (const [id, , , desc, side] of ACTIONS) {
      const e = actionEls[id], show = pickNow && (side === "any" || (side === "first") === first);
      if (e.btn.hidden === show) e.btn.hidden = !show;
      if (!show) continue;
      const w = game.why_not(0, id);
      e.btn.disabled = w !== "";
      e.btn.classList.toggle("on", game.cheat_way === id || (id === "stake" && game.stake_by === 0) || (id === "swap" && (swapMode || (game.swap_to !== -1 && game.first === 0))) || (id === "block" && game.blocked && game.first === 0) || (id === "magnify" && (magnifyMode || (game.magnify && game.magnify.by === 0))) || (id === "expose_block" && game.expose_blocked && game.second === 0));
      const s = w ? why(w) : (MODE_DESC[MODE()][id] || desc); if (e.sub.textContent !== s) e.sub.textContent = s;
    }
    // 그때그때 생기는 스킬: 바꿔치기(상대가 고르는 동안) · 밝혀내기·거짓말탐지기·넘어가기(진 판)
    const extra = [];
    if (asking()) {
      game.marks.forEach((m, i) => { const w = game.why_not(0, "judge", "spot:" + m); extra.push({ id: "spot:" + m, name: `밝혀내기: ${game.spot_names[m]}`, key: String(i + 1), sub: w ? why(w) : "포인트면 이 결과 무효 · 다시", dis: !!w, cls: "king", go: () => answer(() => game.judge("spot:" + m)) }); });
      const wd = game.why_not(0, "judge", "detector");
      extra.push({ id: "detector", name: "거짓말탐지기", key: "D", sub: game.detector_said !== null ? `속임수를 ${game.detector_said ? "썼다!" : "안 썼다"}` : wd ? why(wd) : `썼는지만 · ${game.left.detector[0]}번 남음`, dis: !!wd, cls: "king", go: () => answer(() => game.judge("detector")) });
      extra.push({ id: "pass", name: "넘어가기", key: "↵", sub: "결과 그대로 (생명력 −" + (game.stake_by >= 0 ? 2 : 1) + ")", cls: "slave", go: () => answer(() => game.judge("pass")) });
    }
    else if (pickNow && MODE() === "dice") {
      if (swapMode) for (const f of ["weak", "strong"]) extra.push({ id: "fake-" + f, name: `가짜: ${BlindDice.eval(BlindDice.FAKE[f]).name}`, key: "", sub: f === "weak" ? "약하게 보여 상대가 2칸을 걸게" : "강하게 보여 상대가 몸을 사리게", cls: "king", go: () => modeAct("fake:" + f) });
      extra.push({ id: "roll", name: "굴리기 (가림)", key: "Space", sub: "주사위 2개 · 둘 다 굴리면 동시 공개", cls: "slave", go: () => modeAct("main") });
    } else if (pickNow && MODE() === "poker") {
      extra.push({ id: "draw", name: pokerSel.size ? `${pokerSel.size}장 바꾸고 내기` : "그대로 내기", key: "Space", sub: "바꿀 카드는 패를 클릭", cls: "slave", go: () => modeAct("main") });
      if (!first) extra.push({ id: "fold", name: "다이", key: "C", sub: "이번 판 비김 (생명력 그대로)", cls: "slave", go: () => modeAct("alt") });
    }
    const sig = JSON.stringify(extra.map((x) => [x.id, x.name, x.sub, !!x.dis]));
    if (cache.extra !== sig) {
      cache.extra = sig; const box = $("act-extra"); box.innerHTML = "";
      for (const x of extra) { const b = document.createElement("button"); b.type = "button"; b.className = "act " + x.cls; b.id = "act-" + x.id.replace(":", "-"); b.disabled = !!x.dis;
        b.innerHTML = `<span class="name">${esc(x.name)}</span><span class="sub">${esc(x.sub)}</span><span class="key">${x.key}</span>`; b.addEventListener("click", x.go); box.appendChild(b); }
    }
  }

  function build() {
    $("rules-setup").innerHTML = RULES_HTML; $("rules-help").innerHTML = RULES_HTML;
    const syncMode = () => { const r = $("cfg-mode").value === "rps"; $("cfg-per").disabled = !r; $("cfg-per").parentElement.style.opacity = r ? "1" : "0.4"; };
    $("cfg-mode").addEventListener("change", syncMode); syncMode();
    $("setup-note").textContent = "키: 블라인드 다이스 Space 굴리기 · 포커 카드 클릭·Space 내기·C 다이 · 3D/2D V · 가위바위보 Q·W·E · 카드 · 바꿔치기 R · 속임수 S · 1회용 G · 시선 끌기 F · 막기 B · 제한 L · 2칸 X · 딴짓 1~7 · 창 버튼 1~ · Enter";
    const list = $("act-list");
    for (const [id, name, key, , side] of ACTIONS) {
      const b = document.createElement("button"); b.type = "button"; b.className = "act " + (side === "first" ? "king" : "slave"); b.id = "act-" + id; b.hidden = true;
      b.innerHTML = `<span class="name">${name}</span><span class="sub"></span><span class="key">${key}</span>`; b.addEventListener("click", () => clickAction(id));
      list.appendChild(b); actionEls[id] = { btn: b, sub: b.querySelector(".sub") };
    }
    const ex = document.createElement("div"); ex.id = "act-extra"; ex.style.cssText = "display:flex;flex-direction:column;gap:4px"; list.appendChild(ex);
    $("btn-new").addEventListener("click", () => { $("cfg-level").value = $("opp").value; newMatch(); });
    $("opp").addEventListener("change", () => { $("cfg-level").value = $("opp").value; toast("새 매치부터 적용 — '새 매치'를 누르세요", "info"); });
    $("chk-time").addEventListener("change", () => { if (game) game.set_time_limit($("chk-time").checked); });
    $("btn-help").addEventListener("click", toggleHelp); $("btn-help-close").addEventListener("click", toggleHelp);
    $("btn-opts").addEventListener("click", toggleOpts); $("btn-opts-close").addEventListener("click", toggleOpts);
    $("btn-opts-all").addEventListener("click", () => setAllAllow(true)); $("btn-opts-none").addEventListener("click", () => setAllAllow(false));
    buildOpts();
    $("btn-start").addEventListener("click", setupStart);
    $("btn-result").addEventListener("click", resultDefault);
    $("chk-3d").checked = want3d; $("chk-3d").addEventListener("change", (e) => setWant3d(e.target.checked));
    window.addEventListener("resize", fit); fit();
  }
  function fit() {
    const s = Math.min(Math.max(200, window.innerWidth - 32) / W, Math.max(150, window.innerHeight - 24) / H);
    $("stage").style.transform = `scale(${s})`; $("frame").style.width = W * s + "px"; $("frame").style.height = H * s + "px";
    const dpr = Math.min(window.devicePixelRatio || 1, 2), want = Math.round(W * s * dpr);
    if (canvas.width !== want) { canvas.width = want; canvas.height = Math.round(H * s * dpr); }
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, MAX_DT); last = now;
    if (game) {
      clock += dt; updateToasts(dt);
      const ui = overUi || overlayOpen();
      view.hover_card = !ui && myPickTurn() ? cardAt(mouse) : -1; view.hover_spot = ui ? -1 : spotAt(mouse); view.hover_opp = ui ? -1 : oppSpotAt(mouse);
      if (!paused()) for (let i = 0; i < speed; i++) game.tick(dt);
      drain(); refresh();
      setHidden("room3d", !use3d());
      if (use3d()) { view3d.render({ game, view, clock, dt, mouse: overUi ? [640, 400] : mouse, myPickTurn: myPickTurn(), canvasSize: [canvas.width, canvas.height] }); anchors3d = view3d.anchors(); }
      drawTable();
    }
    requestAnimationFrame(frame);
  }
  function setHidden(id, h) { if (cache["hid:" + id] !== h) { cache["hid:" + id] = h; $(id).hidden = h; } }
  window.__gm = { get view3d() { return { state: view3dState, on: use3d(), api: view3d, anchors: anchors3d }; }, setWant3d, get game() { return game; }, newMatch, setupStart, doAct, resultDefault, toggleOpts, get oppAllow() { return oppAllow; }, get memo() { return memo; }, setSpeed(n) { speed = Math.max(1, Math.min(16, Math.floor(n))); } };
  build(); newMatch();
  GameLog.info("WEB", { event: "ready", version: "v0.26.1-web.1", view: want3d ? "3d(wanted)" : "2d", cfg: CheatRules.CONFIG });
  requestAnimationFrame(frame);
})();
