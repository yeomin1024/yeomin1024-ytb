// VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없앰(노예가 내면 바로 공개) · 결과 창에서 '속임수를 밝힐까요?' 예(Q)·아니오(Enter) — 반사경만 · 노예 차례 중 물건 클릭 확인·물건 확인/판단 끝 버튼·고르기 모드 없앰 · 결과 무효 표시
// 이전 VERSION: v0.14.0-web.1 — 2026-11-30 — 반사경 = 손에 든 물건 하나: 상대는 오른손(화면 오른쪽)·나는 오른손(화면 오른쪽 아래)에 들고 있음 · 놓기 버튼(키 1·3)·책상 물건 자리 없앰 · 준비 화면 물건 하나 고르기 · 물건 확인 '매치에 1번' 표시 · 압수·확인됨 표시
// 이전 VERSION: v0.13.0-web.1 — 2026-11-29 — 시선 끌기 버튼 '세 판마다 1번' · 쓴 묶음엔 'n~m판엔 썼음 — k판부터 다시'
// 이전 VERSION: v0.12.1-web.1 — 2026-11-29 — 시선 끌기 동안 왕의 [상대 보기]·[뒤돌아보기] 못 씀 (켜져 있던 상대 보기는 꺼짐 · 알림·안내)
// 이전 VERSION: v0.12.0-web.1 — 2026-11-29 — 점수판 '먼저 5점' · 판 이름 'n판' · 교섭은 매치 동안(알림·상태 글) · 교섭 횟수 표시 없앰 · 매치 결과에 마지막 판 카드
// 이전 VERSION: v0.11.0-web.1 — 2026-11-29 — 뒤 화면: 교섭했으면 협력자, 아니면 아무도 없음 · 시선 끌기 중 붙잡음 안내 · 왕이 고르는 중 내 물건 숨김(카드만) · 노예 턴 교섭 버튼(시선 끌기 중) · 경고 ●○·봉인 표시 없앰
// 이전 VERSION: v0.10.0-web.1 — 2026-11-29 — (상대 보기·뒤돌아보기 중엔 마우스가 버튼 위여도 시선 고정 — 브라우저 시험에서 찾음) 왕: 고르는 중 버튼 = 상대 보기·뒤돌아보기·무작위·가리기·바꿔치기(경고 뒤 열림) · 뒤돌아보기 = 켜고 끄기(W, 고르는 중·낸 뒤·판단 때) — 뒤 화면(뒤에 선 사람)·테이블 안 보임 · 상대 왕이 뒤를 보면 뒤통수·안내 · 설정 '상대 행동 (O)' 창: AI 행동 11가지 켜기·끄기
// 이전 VERSION: v0.9.0-web.1 — 2026-11-29 — 협력자 = 왕 뒤에 선 사람(그림) · 왕: [상대 보기](V) 켜고 끄기 · 무작위는 고르는 중 · 상대 클릭 = 뒤돌아보기 · 노예: [협력자 교섭]·[협력자 보기] 누르고 있기(키 2) · 단계마다 그 단계 버튼만 · 의심 칸 = '협력자 의심' 불
// 이전 VERSION: v0.8.2-web.1 — 2026-11-29 — '턴 시간 제한' 체크(기본 꺼짐 — 내 차례·내 판단은 내가 고를 때까지) · 꺼져 있으면 시간 막대 대신 "제한 없음"
// 이전 VERSION: v0.8.0-web.1 — 2026-11-27 — Godot 데모 v0.8.0 화면(scenes/main.gd · scenes/table_view.gd)을 캔버스 + HTML 로 옮김
//
// 화면: 내가 고르는 중 = 내 테이블(mine — 왕은 [상대 보기]로 상대 테이블을 지켜볼 수 있음), 그 밖 = 상대 테이블(theirs)
//       상대 시선 = 불빛 · 머묾 게이지 → '!' · 협력자는 왕 뒤에 서 있음 (노예 화면에만 보임 — 왕 눈엔 노예가 협력자를 봐도 왕을 보는 것과 같음)
//       왕이 뒤를 보면(back) 뒤 화면만 보임 — 테이블·상대 시선은 안 보이고, 상대(노예) 화면엔 왕의 뒤통수가 보임
// 조작: 마우스(터치) = 내 시선 · 카드 클릭 = 내기 · 상대 클릭 = 뒤돌아보기 (뒤 화면 클릭 = 앞 보기) · 물건 확인 = 공개 뒤 결과 창 '속임수를 밝힐까요?' 예(Q)·아니오(Enter)
//       든 물건: 둘 다 손에 하나 (반사경이 든 것·빈 것 — 겉모양 같음). 노예가 자기 물건을 1.5초 보면 엿보기(반사경)·'!'(빈 것 = 미끼)
//       협력자 교섭(상대가 고르는 중)·협력자 보기(내가 고르는 중) = 버튼이나 키 2 누르고 있기 · 버튼·설정 위에선 시선이 마지막 자리 그대로
// 규칙은 core.js(GambleCore) 에만. 시험용으로 window.__gm 에 지금 매치를 보여 줌.
// 연구·교육용 데모 — 실제 돈과 관계없음.
(function () {
  "use strict";
  const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase } = window.GambleCore;
  const W = 1280, H = 800;
  const FONT = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "WenQuanYi Zen Hei", sans-serif';
  const MAX_DT = 0.1; // 프레임이 끊겨도 한 번에 0.1초 넘게 흐르지 않게

  // ───────────────────────── 테이블 좌표 (table_view.gd) ─────────────────────────
  const HAND_Y = 728, HAND_CARD = [92, 128], HAND_GAP = 106, HAND_ZONE_Y = 655;
  const OBJ_ZONE = [46, 62], SLOT_SIZE = [70, 100];
  const HEAD = [640, 196], HEAD_R = 62, EYE_L = [615, 190], EYE_R = [665, 190], FACE_ZONE_R = 92;
  const BODY_ZONE = [410, 290, 460, 190];
  const T_OBJ = [[800, 440]]; // 상대가 오른손(화면 오른쪽)에 든 물건 — 하나뿐 (v0.14.0)
  const T_SLOT = [640, 525], T_MY_CARD = [640, 705];
  const T_LOOK = { own_card: [640, 445], face: [640, 790], hands: [640, 790], away: [1180, 330], table: [640, 570] };
  const M_TOP_Y = 300, M_OBJ = [[1040, 560]], M_SLOT = [640, 595], M_OPP_CARD = [640, 220]; // M_OBJ = 내가 오른손에 든 물건 (화면 오른쪽 아래)
  const M_HELD_SC = 1.3;
  const ACC_T = [880, 250], ACC_M = [470, 200]; // 협력자 자리 (상대 테이블 화면 · 내 테이블 화면 위쪽) — 둘 다 왕 뒤
  const C_SKIN = [0.86, 0.72, 0.60], C_HAIR = [0.16, 0.12, 0.10], C_SUIT = [0.13, 0.14, 0.20], C_SHIRT = [0.85, 0.84, 0.80];
  const C_FELT = [0.11, 0.33, 0.22], C_WOOD = [0.36, 0.22, 0.12], C_LIGHT = [1.0, 0.86, 0.45], C_MARK = [1.0, 0.78, 0.12];

  // 행동 버튼: [id, 역할, 이름, 단축키, 짧은 설명, 보이는 단계] — 그 단계에 쓸 수 있는 버튼만 보임
  const KT = Phase.KING_TURN, ST = Phase.SLAVE_TURN; // 판단 시간(JUDGE)은 v0.15.0 에 없앰
  const ACTIONS = [
    ["view_opp", "king", "상대 보기 (켜고 끄기)", "V", "상대를 지켜봄 — 수상한 짓을 잡음", [KT]],
    ["turnaround", "king", "뒤돌아보기 (켜고 끄기)", "W", "뒤의 협력자를 봄 — 그동안 테이블은 안 보임", [KT, ST]],
    ["random", "king", "무작위로 내기", "R", "안 보고 한 장 — 엿보기·협력자 차단", [KT]],
    ["cover", "king", "가리기", "C", "낼 카드에 칩 — 반사경 막기", [KT]],
    ["fake", "king", "바꿔치기", "X", "엿보면 가짜가 보임", [KT]],
    ["negotiate", "slave", "협력자 교섭 (누르고 있기)", "2", "2.5초 — 상대가 보면 의심 불", [KT, ST]],
    ["acc_look", "slave", "협력자 보기 (누르고 있기)", "2", "1.8초 — 상대가 뒤돌아보면 간파", [ST]],
    ["attention", "slave", "시선 끌기", "F", "3초간 상대가 내 행동을 못 봄", [KT, ST]],
  ];
  const HOLD_IDS = ["negotiate", "acc_look"];
  const OPP_NAMES = { cheater: "손버릇 나쁜 딜러", watcher: "눈이 매서운 노인", gambler: "대담한 도박꾼" };
  // 손에 들 물건 하나 (v0.14.0 — 사용자 지시 "팔에 들고 있는 물건 하나만으로 … 빈거 일수도 있고 반사경일 수도 있어")
  const SETUP_KINDS = ["lighter", "lighter_plain", "cigcase", "cigcase_plain"];
  const SETUP_NAMES = ["라이터 (반사경)", "라이터 (빈 것 — 미끼)", "담뱃갑 (반사경)", "담뱃갑 (빈 것 — 미끼)"];
  const SETUP_DEFAULT = 0;
  const RULES_HTML =
    '<h3>한 턴의 흐름</h3>' +
    '<span class="k">왕</span>이 카드를 고름 → <span class="s">노예</span>가 엿보고 고름 → <b>바로 공개</b> → 결과를 본 왕에게 <b>\'속임수를 밝힐까요?\'</b> · 차례마다 <b>30초</b>(설정에서 끄기)<br>' +
    '<b>협력자</b>는 노예가 교섭해야 왕 뒤에 서요. 노예가 협력자를 봐도 왕 눈엔 <b>자기를 보는 것과 똑같아</b> 보여요.<br><br>' +
    '<span class="s">노예 (공격)</span> <b>손에 든 물건</b>(반사경이 들었거나 빈 것 — 상대 눈엔 같음)을 <b>1.5초</b> 보면 반사경은 상대 카드, 빈 것은 미끼 · 게이지가 차면 상대에게 <span class="lamp">\'!\'</span><br>' +
    '&nbsp;&nbsp;\'협력자 교섭\' <b>2.5초</b> 누르고 있기 — <b>왕이 고르는 동안</b>, 또는 <b>내 차례엔 시선 끌기 중에</b>. 왕이 0.5초 넘게 보면 <span class="red">\'협력자 의심\' 불</span><br>' +
    '&nbsp;&nbsp;교섭이 한 번 되면 <b>매치 동안</b>(간파될 때까지) 내가 고를 때 \'협력자 보기\' <b>1.8초</b> → 왕 카드 · 교섭은 횟수 제한 없음 · <b>시선 끌기</b>(3초 · 세 판마다 1번) 중엔 왕이 내도 끝날 때까지 내가 계속 행동 · 그동안 왕은 상대 보기·뒤돌아보기 못 함<br>' +
    '<span class="k">왕 (방어)</span> <b>고르는 중</b>: 상대 보기 · 뒤돌아보기 · <b>속임수 경고(\'!\'·의심 불·뒤의 협력자)가 한 번이라도 뜨면</b> 무작위로 내기 · 가리기 · 바꿔치기(가리기·바꿔치기는 매치당 1번)<br>' +
    '&nbsp;&nbsp;<b>뒤돌아보기</b>(W, 켜고 끄기, 언제나) — 뒤를 보는 동안 테이블이 안 보이고 상대도 그걸 봐요. 교섭한 노예면 협력자가 서 있고, 그때 협력자가 <b>카드를 알려 주는 손짓</b>을 하면 <span class="red">간파</span><br>' +
    '&nbsp;&nbsp;<b>속임수 밝히기</b>(반사경만 · 결과 뒤 예/아니오 · <b>매치에 1번</b>) — 반사경이면 압수 + <b>그 결과 무효</b>(같은 턴 다시 · 내가 이긴 결과는 그대로), 빈 것이면 결과 그대로 + 내 다음 차례 −10초<br>' +
    '간파(뒤돌아보기 — 협력자는 그 자리에서): <b>그 턴 무효 → 다시 고름</b> · 간파된 협력자는 떠남(다시 교섭 가능)<br><br>' +
    `카드: 왕 &gt; 시민 &gt; 암살자 &gt; 왕 · 점수: 왕 측 승 +${RankCards.WIN_POINTS[0]}, 노예 측 승 +${RankCards.WIN_POINTS[1]} · <b>먼저 ${CheatRules.TARGET_SCORE}점</b> (왕·노예를 한 번씩 한 두 판이 끝날 때 판정 · 최대 ${CheatRules.MAX_ROUNDS}판)<br>` +
    '<span class="muted">마우스(터치) = 내 시선 · 버튼 위에선 시선이 그대로 · 설정 \'상대 행동\'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 실제 돈과 무관</span>';
  const TOAST_SECONDS = 2.8, TOAST_MAX = 3;

  // ───────────────────────── 상태 ─────────────────────────
  const $ = (id) => document.getElementById(id);
  const canvas = $("table"), ctx = canvas.getContext("2d");
  let game = null, opponentKind = "cheater";
  // 상대(AI) 행동 켜기·끄기 — 새 매치에도 이어짐 (브라우저에만 저장, 못 읽으면 모두 켬)
  const ALLOW_KEY = "gamble.oppAllow";
  let oppAllow = {};
  try { oppAllow = JSON.parse(localStorage.getItem(ALLOW_KEY) || "{}") || {}; } catch (e) { oppAllow = {}; }
  let mouse = [640, 400], lastGameMouse = [640, 400], overUi = false, currentGaze = "table";
  let clock = 0, holding = ""; // holding = 누르고 있는 버튼 (negotiate · acc_look)
  let speed = 1; // 시험용 배속 (window.__gm.setSpeed) — 평소엔 1
  const view = { mode: "theirs", hover_index: -1, my_gaze: "table", hover_pick: "", seen_card: -1, seen_source: "", hide_my_card: false, light: [640, 420], peek_opp: false };
  let turnNotes = [], lastReveal = {}, lastRoundEnd = {}, lastMatchEnd = {}, resultMode = "";
  const toasts = [];
  const actionEls = {};
  const cache = {};

  // ───────────────────────── 그리기 도우미 ─────────────────────────
  const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
  const dk = (c, x) => [c[0] * (1 - x), c[1] * (1 - x), c[2] * (1 - x)];
  function circle(x, y, r, style) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = style; ctx.fill(); }
  function ring(x, y, r, a0, a1, style, w) { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.strokeStyle = style; ctx.lineWidth = w; ctx.stroke(); }
  function poly(pts, style) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fillStyle = style; ctx.fill(); }
  function line(x0, y0, x1, y1, style, w) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = style; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke(); }
  function rect(x, y, w, h, style) { ctx.fillStyle = style; ctx.fillRect(x, y, w, h); }
  function srect(x, y, w, h, style, lw) { ctx.strokeStyle = style; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); }
  function text(x, y, s, size, style, weight = 700) {
    ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(0,0,0,0.8)"; ctx.strokeText(s, x, y);
    ctx.fillStyle = style; ctx.fillText(s, x, y);
  }
  function ellipse(x, y, rx, ry, style) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = style; ctx.fill(); }
  function cap(x, y, r, a0, a1, style) {
    const pts = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
    poly(pts, style);
  }
  function glow(x, y, r, c, a) { for (let i = 0; i < 6; i++) circle(x, y, r * (1 - i / 6), rgba(c, a * 0.2)); }

  // ───────────────────────── 시선 영역·클릭 대상 ─────────────────────────
  const inObj = (p, c) => Math.abs(p[0] - c[0]) <= OBJ_ZONE[0] && Math.abs(p[1] - (c[1] - 15)) <= OBJ_ZONE[1];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const inRect = (p, r) => p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3];
  function gazeTarget(p) {
    if (!game) return "table";
    if (view.mode === "back") return "back";
    if (view.mode === "theirs" && game.phase === Phase.KING_TURN && game.king === 0) return "face"; // [상대 보기] = 상대를 지켜봄
    if (view.mode === "mine") {
      if (!kingChoosingMine()) for (let i = 0; i < Math.min(game.objects[0].length, M_OBJ.length); i++) if (inObj(p, M_OBJ[i])) return "obj" + i;
      if (p[1] < M_TOP_Y) return game.slave === 0 ? "face" : "table"; // 노예: 위쪽 = 왕을 봄 (미끼) · 왕은 [상대 보기]로
      if (p[1] >= HAND_ZONE_Y) return "own_card";
      return "table";
    }
    if (dist(p, HEAD) <= FACE_ZONE_R) return "face";
    for (let i = 0; i < Math.min(game.objects[1].length, T_OBJ.length); i++) if (inObj(p, T_OBJ[i])) return "obj" + i;
    if (inRect(p, BODY_ZONE)) return "hands";
    return "table";
  }
  // 상대 화면 클릭 대상: 상대(얼굴·몸) = 뒤돌아보기 (물건 클릭 확인은 v0.15.0 에 없앰 — 결과 뒤 물음으로)
  function pickTarget(p) {
    if (!game || view.mode !== "theirs") return "";
    if (dist(p, HEAD) <= FACE_ZONE_R || inRect(p, BODY_ZONE)) return "turn";
    return "";
  }
  function handRect(i, n) {
    const cx = 640 + (i - (n - 1) / 2) * HAND_GAP, lift = i === view.hover_index ? 16 : 0;
    return [cx - HAND_CARD[0] / 2, HAND_Y - HAND_CARD[1] / 2 - lift, HAND_CARD[0], HAND_CARD[1]];
  }
  function cardAt(p) {
    if (!game || view.mode !== "mine") return -1;
    const n = game.hands[0].length;
    for (let i = 0; i < n; i++) if (inRect(p, handRect(i, n))) return i;
    return -1;
  }

  // ───────────────────────── 테이블 그리기 ─────────────────────────
  const slaveVisible = () => game.t >= game.blind_until;
  // 내가 왕이고 고르는 중 (내 테이블) — 물건은 숨기고 카드만 (사용자 지시 "내 차례일 때는 물건 말고 카드만")
  const kingChoosingMine = () => game.king === 0 && game.phase === Phase.KING_TURN;
  function dwellIndex(seat) {
    if (game.phase !== Phase.SLAVE_TURN || game.slave !== seat) return -1;
    const g = game.gaze[seat];
    if (!g.startsWith("obj")) return -1;
    const idx = parseInt(g.slice(3), 10);
    return idx >= 0 && idx < game.objects[seat].length ? idx : -1;
  }
  function drawTable() {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    rect(0, 0, W, H, "#0f0d12");
    if (!game) return;
    if (view.mode === "mine") drawMine(); else if (view.mode === "back") drawBack(); else drawTheirs();
  }
  function drawTheirs() {
    circle(640, 40, 300, rgba([0.15, 0.11, 0.09], 0.55));
    const aiSlave = game.slave === 1;
    const blind = aiSlave && game.phase === Phase.SLAVE_TURN && !slaveVisible();
    if (game.slave === 0) drawAccompliceAt(ACC_T, 1.0, game.negotiating[0] ? Math.min(1, game.negotiate_progress[0] / CheatRules.NEGOTIATE_SECONDS) : -1);
    drawOpponent(blind);
    if (game.slave === 0 && game.looking_back[1]) text(640, 112 + 176, game.acc_present() ? "상대가 뒤를 본다 — 내 협력자를 봄 · 교섭 멈춤" : "상대가 뒤를 본다 — 아무도 없음", 17, "rgb(255,140,115)");
    poly([[190, 440], [1090, 440], [1280, 800], [0, 800]], rgba(C_FELT));
    line(190, 440, 1090, 440, rgba(C_WOOD), 10);
    drawOpponentHands();
    const dwellIdx = aiSlave && !blind ? dwellIndex(1) : -1;
    for (let i = 0; i < Math.min(game.objects[1].length, T_OBJ.length); i++) {
      const c = T_OBJ[i];
      drawHeld(c, game.objects[1][i], false, false, 1.0);
      if (game.checked[1][i]) text(c[0], c[1] + 72, "빈 것 (확인됨)", 14, "rgb(178,230,178)");
      if (i === dwellIdx) gauge(c[0], c[1] - 8, game.dwell_progress());
      if (aiSlave && i < game.marks.length && game.marks[i]) mark(c);
    }
    if (game.committed[1] !== -1) {
      const r = [T_SLOT[0] - SLOT_SIZE[0] / 2, T_SLOT[1] - SLOT_SIZE[1] / 2, SLOT_SIZE[0], SLOT_SIZE[1]];
      drawCard(r, game.committed[1], game.revealed, false);
      if (game.king === 1 && !game.revealed) kingMarks(r);
    }
    if (game.committed[0] !== -1) drawMyCard(T_MY_CARD, [64, 92]);
    if (!blind && game.phase !== Phase.REVEALED && game.phase !== Phase.MATCH_OVER) drawLightTheirs();
    if (view.hover_pick === "turn") {
      ring(HEAD[0], HEAD[1], FACE_ZONE_R, 0, Math.PI * 2, "rgba(255,128,77,0.85)", 3);
      srect(BODY_ZONE[0], BODY_ZONE[1], BODY_ZONE[2], BODY_ZONE[3], "rgba(255,128,77,0.85)", 3);
      text(830, 215, "클릭: 뒤돌아보기 (협력자 확인)", 18, "rgb(255,178,128)");
    }
  }
  function lookVec(target) {
    if (!target || target === "face" || target === "hands" || target === "accomplice") return [0, 1.5]; // 협력자를 봐도 왕 눈엔 같음
    let to = T_LOOK[target] || [640, 900];
    if (target.startsWith("obj")) { const i = parseInt(target.slice(3), 10); if (i >= 0 && i < T_OBJ.length) to = T_OBJ[i]; }
    const dx = to[0] - HEAD[0], dy = to[1] - HEAD[1], l = Math.hypot(dx, dy) || 1;
    return [dx / l * 7, dy / l * 5.5];
  }
  function pupilOffset() {
    const k = Math.max(0, Math.min(1, (game.t - game.gaze_since[1]) / CheatRules.TURN_TIME));
    const a = lookVec(game.gaze_prev[1]), b = lookVec(game.gaze[1]);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function drawOpponent(blind) {
    const off = pupilOffset(), sh = [off[0] * 1.4, off[1] * 1.4];
    poly([[470, 300], [810, 300], [870, 470], [410, 470]], rgba(C_SUIT));
    poly([[605, 300], [675, 300], [640, 368]], rgba(C_SHIRT));
    rect(618, 240, 44, 66, rgba(dk(C_SKIN, 0.12)));
    const h = [HEAD[0] + sh[0], HEAD[1] + sh[1]];
    if (game.gaze[1] === "back") { // 뒤돌아봄: 뒤통수 (고개를 돌리는 0.4초 동안 머리카락이 덮임)
      const k = Math.max(0, Math.min(1, (game.t - game.gaze_since[1]) / CheatRules.TURN_TIME));
      circle(h[0], h[1], HEAD_R, rgba(C_SKIN));
      circle(h[0] + (1 - k) * 30, h[1], HEAD_R * (0.6 + 0.4 * k), rgba(C_HAIR));
      ring(h[0], h[1], HEAD_R, Math.PI * 0.15, Math.PI * 0.85, rgba(dk(C_HAIR, 0.3)), 6);
      return;
    }
    circle(h[0], h[1], HEAD_R, rgba(C_SKIN));
    cap(h[0], h[1], HEAD_R + 4, Math.PI * 1.12, Math.PI * 1.88, rgba(C_HAIR));
    for (const e of [EYE_L, EYE_R]) {
      const ec = [e[0] + sh[0], e[1] + sh[1]];
      ellipse(ec[0], ec[1], 13, 9, "rgb(247,247,242)");
      circle(ec[0] + off[0], ec[1] + off[1], 5.5, "rgb(31,23,18)");
    }
    const furrow = Math.max(0, Math.min(1, (game.brains[1].suspicion + 1.7) / 4)) * 6;
    line(EYE_L[0] + sh[0] - 14, EYE_L[1] + sh[1] - 17, EYE_L[0] + sh[0] + 12, EYE_L[1] + sh[1] - 17 + furrow, rgba(C_HAIR), 4);
    line(EYE_R[0] + sh[0] - 12, EYE_R[1] + sh[1] - 17 + furrow, EYE_R[0] + sh[0] + 14, EYE_R[1] + sh[1] - 17, rgba(C_HAIR), 4);
    line(h[0] - 16, h[1] + 36, h[0] + 16, h[1] + 36, "rgb(115,51,51)", 3);
    if (blind) {
      rect(h[0] - 52, h[1] - 26, 104, 30, rgba(C_HAIR));
      text(h[0], h[1] + 92, "술잔을 쏟았다 — 3초간 상대 눈이 안 보임", 16, "rgb(255,178,128)");
    } else if (game.negotiating[1]) {
      // AI 노예가 왕(나) 뒤의 협력자에게 몰래 손짓 — [상대 보기]로 지켜볼 때만 보임
      const hand = [h[0] - HEAD_R - 14, h[1] + 22 + Math.sin(clock * 10) * 6];
      line(540, 330, hand[0] + 4, hand[1] + 12, rgba(C_SUIT), 18);
      circle(hand[0], hand[1], 16, rgba(dk(C_SKIN, 0.1)));
      const k = 0.5 + 0.5 * Math.sin(clock * 9);
      text(hand[0] - 34, hand[1] - 34, "?", 34, `rgb(255,${Math.round((0.4 + 0.4 * k) * 255)},77)`);
      text(h[0], h[1] + 92, "당신 뒤쪽에 손짓·눈짓을 한다…", 16, "rgb(255,153,102)");
    }
  }
  // 상대 손: 왼손(화면 왼쪽) = 카드 · 오른손 = 든 물건 (물건이 없으면 빈손 + '든 물건 없음')
  function drawOpponentHands() {
    const hands = game.objects[1].length > 0 ? [[505, 462]] : [[505, 462], [775, 462]];
    for (const hc of hands) { rect(hc[0] - 26, hc[1] - 34, 52, 18, rgba(C_SUIT)); circle(hc[0], hc[1], 22, rgba(C_SKIN)); }
    if (game.objects[1].length === 0) text(775, 515, "든 물건 없음 (압수)", 13, "rgba(255,255,255,0.5)", 500);
    let n = game.hands[1].length;
    if (game.committed[1] !== -1 && !game.revealed) n -= 1;
    for (let i = 0; i < n; i++) drawCard([452 + i * 14, 400 - i * 2, 34, 50], -1, false, false);
  }
  function drawLightTheirs() {
    const g = game.gaze[1];
    if (g === "back") return; // 뒤를 봄 — 테이블에 시선 없음
    let target = T_LOOK[g] || [640, 570];
    if (g.startsWith("obj")) { const i = parseInt(g.slice(3), 10); if (i >= 0 && i < T_OBJ.length) target = T_OBJ[i]; }
    view.light = [view.light[0] + (target[0] - view.light[0]) * 0.22, view.light[1] + (target[1] - view.light[1]) * 0.22];
    if (CheatRules.is_toward(g) || g === "hands") {
      // 노예가 왕을 보든 왕 뒤 협력자를 보든 왕 눈엔 똑같음
      glow(640, 800, 260, [1.0, 0.45, 0.35], 0.5);
      text(640, 645, "상대가 당신 쪽을 보는 중", 18, "rgb(255,140,115)");
      return;
    }
    if (g === "away") { text(1120, 390, "딴 곳을 봄", 15, "rgba(255,255,255,0.5)"); return; }
    glow(view.light[0], view.light[1], 95, C_LIGHT, 0.55);
  }
  function drawMine() {
    rect(0, 120, W, M_TOP_Y - 120, "rgb(23,18,20)");
    poly([[520, 300], [760, 300], [720, 150], [560, 150]], "rgb(28,28,38)");
    circle(640, 128, 46, "rgb(33,31,36)");
    if (game.slave === 0 && game.looking_back[1]) { circle(640, 128, 46, rgba(C_HAIR)); text(735, 150, "뒤돌아봄", 15, "rgb(255,178,128)"); }
    if (game.slave === 0) drawAccompliceAt(ACC_M, 0.8, game.acc_look_progress());
    if (game.acc_looking[0]) text(700, 290, "상대 눈엔 협력자를 봐도 자기를 보는 것과 같음", 13, "rgba(128,242,255,0.8)", 500);
    else text(640, 290, game.slave === 0 ? "▲ 위쪽 = 상대를 봄" : "▲ '상대 보기'(V)를 누르면 상대를 지켜봄", 13, "rgba(255,255,255,0.35)", 500);
    rect(0, M_TOP_Y, W, H - M_TOP_Y, rgba(C_FELT));
    line(0, M_TOP_Y, W, M_TOP_Y, rgba(C_WOOD), 10);
    if (game.committed[1] !== -1) {
      const r = [M_OPP_CARD[0] - 28, M_OPP_CARD[1] - 40, 56, 80];
      drawCard(r, game.committed[1], game.revealed, false);
      if (game.king === 1 && !game.revealed) kingMarks(r);
    }
    if (view.seen_card >= 0 && !game.revealed) {
      const sr = [M_OPP_CARD[0] + 48, M_OPP_CARD[1] - 40, 56, 80];
      rect(sr[0] - 4, sr[1] - 4, sr[2] + 8, sr[3] + 8, "rgba(77,230,255,0.35)");
      drawCard(sr, view.seen_card, true, false);
      text(sr[0] + sr[2] / 2, sr[1] - 8, view.seen_source === "peek" ? "엿본 카드" : "협력자 신호", 14, "rgb(128,242,255)");
    }
    const meSlave = game.slave === 0;
    const dwellIdx = meSlave ? dwellIndex(0) : -1;
    if (!kingChoosingMine() && game.objects[0].length === 0) text(M_OBJ[0][0], M_OBJ[0][1], "든 물건 없음 (반사경 압수됨)", 15, "rgba(255,255,255,0.5)", 500);
    for (let i = 0; i < (kingChoosingMine() ? 0 : Math.min(game.objects[0].length, M_OBJ.length)); i++) { // 왕이 고르는 중엔 카드만
      const c = M_OBJ[i];
      drawHeld(c, game.objects[0][i], true, view.my_gaze === "obj" + i, M_HELD_SC);
      if (game.checked[0][i]) text(c[0] - 150, c[1] + 40, "상대가 확인함 — 이제 확인 못 함", 13, "rgb(178,230,178)");
      if (i === dwellIdx) {
        const k = game.dwell_progress();
        gauge(c[0], c[1] - 8, k);
        if (k >= 1 && !slaveVisible()) text(c[0], c[1] - 92, "안 들킴", 16, "rgb(128,255,153)");
      }
      if (meSlave && i < game.marks.length && game.marks[i]) mark(c);
    }
    if (game.committed[0] !== -1) drawMyCard(M_SLOT, SLOT_SIZE);
    else if (game.king === 0 && game.phase === Phase.KING_TURN) drawKingPrep();
    drawHand();
    drawHints();
    drawLightMine();
  }
  // 왕이 고르는 중 (내 테이블): 준비한 방어 · 잠김 안내
  function drawKingPrep() {
    const parts = [];
    if (game.covered) parts.push("가리기 준비됨 (칩)");
    if (game.faked) parts.push("바꿔치기 준비됨");
    if (parts.length) text(640, 600, parts.join(" · ") + " — 이제 카드를 고르세요", 16, "rgb(255,204,102)");
    else if (!game.alerted[0]) text(640, 600, "가리기·바꿔치기·무작위는 속임수 경고('!'·의심 불)가 한 번 뜬 뒤에", 14, "rgba(255,255,255,0.5)", 500);
  }
  function drawLightMine() {
    if (game.slave !== 0) return; // 왕이 고르는 중엔 상대를 못 봄 — [상대 보기]로만
    if (game.looking_back[1]) {
      text(860, 225, "상대가 뒤를 봄 (테이블 못 봄)", 16, "rgb(128,255,153)");
      text(860, 258, "협력자를 보면 바로 들킴", 16, "rgb(255,128,102)");
      return;
    }
    if (game.slave === 0 && game.phase === Phase.SLAVE_TURN && !slaveVisible()) {
      text(860, 225, "시선 끌기 중 — 상대가 당신을 못 봄", 17, "rgb(128,255,153)");
      return;
    }
    const g = game.gaze[1];
    if (g === "face") {
      glow(640, 150, 240, [1.0, 0.4, 0.3], 0.55);
      text(860, 225, "상대가 당신을 보는 중", 19, "rgb(255,153,128)");
    } else if (g === "hands") {
      view.light = [view.light[0] + (640 - view.light[0]) * 0.22, view.light[1] + (715 - view.light[1]) * 0.22];
      glow(view.light[0], view.light[1], 170, [1.0, 0.45, 0.35], 0.45);
      text(860, 225, "상대가 당신 손을 보는 중", 17, "rgb(255,153,128)");
    } else if (g === "own_card") text(860, 225, "상대: 자기 카드를 봄", 15, "rgba(255,255,255,0.55)", 500);
    else text(860, 225, "상대: 딴 곳을 봄", 15, "rgba(255,255,255,0.55)", 500);
    if (game.acc_looking[0]) text(860, 258, "협력자를 보는 중", 16, "rgb(128,242,255)");
  }
  // 뒤에 선 사람 그림 (모자·코트) — alpha 흐림 · eyes 눈
  function drawFigure(c, sc, alpha, eyes) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.translate(c[0], c[1]); ctx.scale(sc, sc);
    poly([[-46, 38], [46, 38], [60, 150], [-60, 150]], "rgb(44,40,50)");
    poly([[-12, 38], [12, 38], [0, 70]], "rgb(120,30,36)");
    circle(0, 0, 30, rgba(dk(C_SKIN, 0.2)));
    rect(-38, -30, 76, 10, "rgb(20,18,22)"); rect(-25, -60, 50, 32, "rgb(20,18,22)");
    if (eyes) { circle(-10, 2, 3.5, "rgb(20,16,14)"); circle(10, 2, 3.5, "rgb(20,16,14)"); }
    ctx.restore();
  }
  // 협력자 (왕 뒤에 선 사람, 내가 노예일 때) — k = 교섭·보기 게이지 0~1 (−1 = 없음)
  function drawAccompliceAt(c, sc, k) {
    const deal = game.acc_deal[0], neg = game.negotiating[0], kingBack = game.looking_back[1];
    if (!deal && !neg && k < 0) { // 교섭 전: 아직 왕 뒤에 아무도 없음 — 자리만 흐리게
      drawFigure(c, sc, 0.18, false);
      text(c[0], c[1] - 62 * sc - 8, "협력자 (교섭하면 섬)", 14, "rgba(255,255,255,0.45)", 500);
      return;
    }
    drawFigure(c, sc, 1.0, true);
    if (k >= 0) gauge(c[0], c[1] + 4 * sc, k);
    const ly = c[1] - 62 * sc - 8; // 모자 위 (아래는 상대 몸·테이블에 가림)
    if (kingBack) text(c[0], ly, neg ? "왕이 이쪽을 봄 — 교섭 멈춤" : "왕이 이쪽을 보는 중!", 14, "rgb(255,128,102)");
    else if (deal) text(c[0], ly, "협력자 — 교섭됨", 14, "rgb(128,255,153)");
    else text(c[0], ly, "협력자", 14, "rgba(255,255,255,0.6)", 500);
  }
  // 뒤 화면 (내가 왕이고 뒤를 보는 중): 벽과 뒤에 선 사람 — 테이블·상대는 안 보임
  function drawBack() {
    rect(0, 0, W, H, "rgb(24,20,25)");
    for (let x = 40; x < W; x += 80) line(x, 0, x, 640, "rgba(255,255,255,0.035)", 2);
    rect(0, 640, W, H - 640, "rgb(38,27,22)");
    line(0, 640, W, 640, "rgb(60,42,32)", 6);
    if (game.acc_present()) { // 노예가 교섭했으면(또는 교섭 중) 협력자가 서 있음
      drawFigure([640, 330], 1.9, 1.0, true);
      const neg = game.negotiating[game.slave];
      text(640, 330 - 62 * 1.9 - 10, neg ? "누군가 상대와 눈짓을 주고받다 멈칫한다 — 상대의 협력자!" : "뒤에 누군가 서 있다 — 상대의 협력자!", 18, "rgb(255,153,102)");
      text(640, 620, "협력자가 카드를 알려 주는 손짓을 하는 순간 뒤를 보면 간파", 15, "rgba(255,255,255,0.65)", 500);
    } else {
      text(640, 330, "뒤에 아무도 없다", 22, "rgba(255,255,255,0.6)");
      text(640, 362, "(상대가 협력자와 교섭하지 않았음)", 15, "rgba(255,255,255,0.45)", 500);
    }
    text(640, 672, "뒤를 보는 중 — 테이블과 상대가 안 보여요 ('!'·시선 불빛도 안 보임)", 16, "rgb(255,230,115)");
    text(640, 700, "상대도 당신이 뒤를 보는 걸 알아요", 15, "rgba(255,255,255,0.7)", 500);
    text(640, 732, "W · '뒤돌아보기' 버튼 · 화면 클릭 = 다시 앞을 봄", 15, "rgb(128,242,255)");
  }
  function drawHints() {
    if (game.slave !== 0 || game.phase !== Phase.SLAVE_TURN || game.committed[0] !== -1) return;
    let msg, col = "rgb(255,230,115)";
    const hasMirror = game.objects[0].some((k) => CheatRules.is_mirror(k));
    if (game.randomized) { msg = "상대가 무작위로 냄 — 엿보기·협력자 안 통함"; col = "rgb(255,115,102)"; }
    else if (game.covered) { msg = "상대가 칩으로 가림 — 반사경 안 통함"; col = "rgb(255,115,102)"; }
    else if (hasMirror) msg = "든 물건(반사경)을 1.5초 계속 보면 상대 카드 (게이지가 차면 상대에게 '!')";
    else if (game.objects[0].length > 0) msg = game.inspect_left[game.king] > 0 ? "든 물건은 빈 것 — 1.5초 보면 '!' 만 뜸 (결과를 본 상대가 확인 1번을 헛쓰게 하는 미끼)" : "든 물건은 빈 것 — 상대는 물건 확인을 이미 씀";
    else msg = "든 물건이 없음 (반사경 압수) — 협력자만 남음";
    text(640, 530, msg, 15, col);
    if (game.looking_back[1]) text(640, 554, "상대가 뒤를 보는 중 — 반사경은 들키지 않지만, 협력자를 보면 바로 간파", 15, "rgb(255,178,128)");
    else if (!game.acc_deal[0] && !game.negotiating[0] && game.t < game.blind_until && game.why_not(0, "negotiate") === "")
      text(640, 554, "시선 끌기 중 — 지금 '협력자 교섭'(키 2)을 할 수 있어요", 15, "rgb(128,242,255)");
    else if (game.acc_deal[0] && !game.randomized && !game.info_done)
      text(640, 554, "'협력자 보기'를 1.8초 누르고 있으면 상대 카드 — 상대가 뒤돌아보면 간파", 15, "rgb(128,242,255)");
  }
  function drawHand() {
    const n = game.hands[0].length;
    const myTurn = (game.phase === Phase.KING_TURN || game.phase === Phase.SLAVE_TURN) && game.actor() === 0 && game.committed[0] === -1;
    const skip = game.committed[0] !== -1 ? game.hands[0].indexOf(game.committed[0]) : -1;
    for (let i = 0; i < n; i++) {
      if (i === skip) continue;
      drawCard(handRect(i, n), game.hands[0][i], true, myTurn && i === view.hover_index);
    }
  }
  function drawMyCard(c, sz) {
    const r = [c[0] - sz[0] / 2, c[1] - sz[1] / 2, sz[0], sz[1]];
    const unknown = view.hide_my_card && !game.revealed;
    drawCard(r, unknown ? -1 : game.committed[0], !unknown, false);
    if (unknown) text(r[0] + r[2] / 2, r[1] + r[3] / 2 + 12, "?", 34, "#fff");
    if (game.king === 0 && !game.revealed) {
      kingMarks(r);
      if (game.faked) text(r[0] + r[2] + 70, r[1] + r[3] / 2 + 26, "바꿔치기 준비됨", 13, "rgb(255,204,102)");
    }
    if (!game.revealed) text(r[0] + r[2] + 70, r[1] + r[3] / 2 + 4, "← 내 카드", 13, "rgba(255,255,255,0.6)", 500);
  }
  function kingMarks(r) {
    const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
    if (game.covered) {
      circle(cx, cy, 20, "rgb(179,26,26)");
      ring(cx, cy, 15, 0, Math.PI * 2, "rgba(255,255,255,0.9)", 3);
      circle(cx, cy, 9, "rgb(217,38,38)");
    }
    if (game.randomized) text(cx, r[1] - 8, "무작위", 13, "rgb(255,230,128)");
  }
  // 손에 든 물건: 팔(소매) → 손바닥 → 물건 → 손가락(앞에서 감쌈). mine = 내 오른손(화면 오른쪽 아래) · 아니면 상대 오른손
  function drawHeld(c, kind, mine, looking, sc) {
    if (mine) line(1150, 840, c[0] + 22 * sc, c[1] + 34 * sc, rgba(C_SUIT), 44);
    else line(846, 380, c[0] + 10, c[1] + 26, rgba(C_SUIT), 26);
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(sc, sc);
    circle(10, 24, 17, rgba(dk(C_SKIN, 0.12))); // 손바닥 (물건 뒤)
    drawObjectBody(CheatRules.OBJECTS[kind].look);
    for (let i = 0; i < 4; i++) ellipse(-14 + i * 9.5, 22 + Math.abs(i - 1.5) * 2.5, 6, 9, rgba(C_SKIN)); // 손가락
    ellipse(-22, 6, 6, 11, rgba(dk(C_SKIN, 0.06))); // 엄지
    ctx.restore();
    if (mine) text(c[0] - 150, c[1] + 16, `내 ${CheatRules.OBJECTS[kind].name} — ${CheatRules.is_mirror(kind) ? "반사경" : "빈 것 (미끼)"}`, 14, "rgba(255,255,255,0.62)", 500); // 손 왼쪽 (팔·게이지와 안 겹치게)
    if (looking) ring(c[0], c[1] - 5, 58 * sc, 0, Math.PI * 2, "rgba(255,230,77,0.6)", 3);
  }
  // 물건 겉모양 (반사경이 있든 없든 같음) — 이미 옮기고 줄인 좌표계에서
  function drawObjectBody(look) {
    if (look === "lighter") {
      rect(-17, -10, 34, 48, "rgb(184,184,191)"); srect(-17, -10, 34, 48, "rgb(77,77,82)", 2);
      poly([[-17, -10], [17, -10], [13, -40], [-21, -40]], "rgb(204,204,214)");
      rect(-13, -36, 22, 22, "rgba(191,224,255,0.6)");
    } else {
      rect(-26, -14, 52, 40, "rgb(191,173,102)"); srect(-26, -14, 52, 40, "rgb(89,77,38)", 2);
      rect(-22, -10, 44, 10, "rgba(230,217,153,0.7)");
    }
  }
  function gauge(x, y, k) {
    if (k < 0) return;
    ring(x, y, 56, 0, Math.PI * 2, "rgba(0,0,0,0.55)", 9);
    const col = k < 1 ? rgba(C_MARK) : "rgb(255,89,64)";
    ring(x, y, 56, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, Math.min(1, k)), col, 9);
  }
  function mark(c) {
    const x = c[0], y = c[1] - 86 + Math.sin(clock * 6) * 3;
    circle(x, y, 22, rgba(C_MARK));
    ring(x, y, 22, 0, Math.PI * 2, "rgb(89,46,0)", 3);
    text(x, y + 11, "!", 32, "rgb(64,20,0)", 900);
  }
  function drawCard(r, card, faceUp, hl) {
    const [x, y, w, h] = r;
    if (hl) rect(x - 5, y - 5, w + 10, h + 10, "rgba(255,217,77,0.8)");
    rect(x, y, w, h, faceUp ? "rgb(250,245,230)" : "rgb(140,26,31)");
    srect(x, y, w, h, "rgb(20,20,20)", 2);
    if (!faceUp || card < 0) { srect(x + 6, y + 6, w - 12, h - 12, "rgb(204,64,64)", 2); return; }
    const col = card === RankCards.Card.KING ? "rgb(217,166,38)" : card === RankCards.Card.ASSASSIN ? "rgb(115,20,26)" : "rgb(89,115,153)";
    circle(x + w / 2, y + h / 2 - h * 0.1, w * 0.22, col);
    ctx.font = `700 ${Math.round(w * 0.2)}px ${FONT}`; ctx.textAlign = "center"; ctx.fillStyle = "rgb(26,26,26)";
    ctx.fillText(RankCards.CARD_NAMES[card], x + w / 2, y + h - h * 0.12);
  }

  // ───────────────────────── 매치 ─────────────────────────
  function newMatch() {
    const brain = new AiBrain();
    brain.configure(opponentKind);
    game = new GambleMatch();
    const seed = Math.floor(Date.now() % 1000000);
    game.setup(seed, null, brain);
    game.set_time_limit($("chk-time").checked);
    view.seen_card = -1; view.seen_source = ""; view.hide_my_card = false; view.peek_opp = false; holding = "";
    applyAllow(brain);
    turnNotes = []; lastReveal = {}; lastRoundEnd = {}; lastMatchEnd = {}; resultMode = "";
    $("result").hidden = true; $("help").hidden = true; clearToasts();
    for (const k of Object.keys(cache)) delete cache[k];
    $("setup").hidden = false;
    drain();
  }
  function setupStart() {
    if (!game || game.phase !== Phase.IDLE) return;
    game.set_objects(0, [SETUP_KINDS[Math.max(0, $("obj0").selectedIndex)]]);
    $("setup").hidden = true;
    game.start();
    drain();
  }
  function toggleHelp() { $("help").hidden = !$("help").hidden; }
  function toggleOpts() { $("opts").hidden = !$("opts").hidden; if (!$("opts").hidden) syncOpts(); }
  // 상대 행동 켜기·끄기: 체크 → oppAllow → 지금 AI 에 바로 적용 · 브라우저에 저장
  function buildOpts() {
    const groups = { both: $("opts-both"), slave: $("opts-slave"), king: $("opts-king") };
    for (const [key, label, side] of CheatRules.AI_ACTIONS) {
      const lab = document.createElement("label");
      lab.innerHTML = `<input type="checkbox" data-key="${key}"> ${label}`;
      lab.querySelector("input").addEventListener("change", (e) => setAllow(key, e.target.checked));
      groups[side].appendChild(lab);
    }
  }
  function syncOpts() { for (const el of document.querySelectorAll("#opts input[data-key]")) el.checked = oppAllow[el.dataset.key] !== false; }
  function saveAllow() { try { localStorage.setItem(ALLOW_KEY, JSON.stringify(oppAllow)); } catch (e) { /* 저장 못 해도 이번 창에선 그대로 */ } }
  function applyAllow(brain) {
    for (const [key] of CheatRules.AI_ACTIONS) brain.allow[key] = oppAllow[key] !== false;
    const off = CheatRules.AI_ACTIONS.filter(([key]) => oppAllow[key] === false).map(([key]) => key);
    GameLog.info("AI", { event: "allow_applied", off: off.join(",") || "none" });
  }
  function setAllow(key, on) {
    oppAllow[key] = on; saveAllow();
    if (game && game.brains[1]) game.brains[1].set_allowed(key, on);
    const label = (CheatRules.AI_ACTIONS.find((a) => a[0] === key) || [key, key])[1];
    toast(`상대 행동 '${label}' ${on ? "켬" : "끔"}`, "info");
  }
  function setAllAllow(on) {
    for (const [key] of CheatRules.AI_ACTIONS) { oppAllow[key] = on; if (game && game.brains[1]) game.brains[1].set_allowed(key, on); }
    saveAllow(); syncOpts(); toast(on ? "상대 행동 모두 켬" : "상대 행동 모두 끔", "info");
  }
  function resultBtn() {
    if (!game) return;
    if (game.phase === Phase.MATCH_OVER) { newMatch(); return; }
    if (game.phase === Phase.REVEALED) {
      if (game.ask_expose && game.king === 0) { answerAsk(false); return; } // 아니오 = 결과 그대로
      $("result").hidden = true; game.next(); drain();
    }
  }
  // 공개 뒤 '속임수를 밝힐까요?' — 예 = 상대가 든 물건 확인 (반사경만 · 매치에 1번)
  function answerAsk(yes) {
    if (!game || !game.ask_expose || game.king !== 0 || paused()) return;
    const r = game.answer_expose(yes);
    GameLog.info("VIEW", { event: "ask_answer", yes, ok: r.ok, hit: !!r.hit });
    if (r && r.ok === false) toast("지금은 못 해요 — " + shortWhy("inspect", r.why || ""), "info");
    resultMode = ""; drain();
  }
  function currentView() {
    const ph = game.phase;
    if (game.looking_back[0]) return "back";
    if (ph === Phase.KING_TURN && game.king === 0) return view.peek_opp ? "theirs" : "mine";
    if (ph === Phase.SLAVE_TURN && game.slave === 0) return "mine";
    return "theirs";
  }
  const myCardTurn = () => (game.phase === Phase.KING_TURN || game.phase === Phase.SLAVE_TURN) && game.actor() === 0 && game.committed[0] === -1;
  const overlayOpen = () => !$("setup").hidden || !$("help").hidden || !$("result").hidden || !$("opts").hidden;
  const paused = () => !$("help").hidden || !$("opts").hidden; // 규칙·상대 행동 창을 보는 동안 시간 멈춤
  function pickAt(p) {
    if (view.mode !== "theirs") return "";
    return pickTarget(p) === "turn" && game.why_not(0, "turnaround") === "" ? "turn" : "";
  }

  // ───────────────────────── 입력 ─────────────────────────
  function stagePoint(e) {
    const r = $("stage").getBoundingClientRect();
    return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
  }
  window.addEventListener("pointermove", (e) => {
    mouse = stagePoint(e);
    overUi = !!(e.target && e.target.closest && e.target.closest(".ui"));
  });
  canvas.addEventListener("pointerdown", (e) => {
    if (!game || e.button !== 0) return;
    const p = stagePoint(e);
    mouse = p; overUi = false; lastGameMouse = p; currentGaze = gazeTarget(p);
    if (view.mode === "back") { act("turnaround"); return; } // 뒤 화면 클릭 = 앞 보기
    if (myCardTurn() && view.mode === "mine") {
      view.hover_index = -1;
      const idx = cardAt(p);
      if (idx >= 0) { game.commit(game.hands[0][idx]); drain(); }
      return;
    }
    if (pickAt(p) === "turn") { game.turnaround(); drain(); }
  });
  // 키는 e.code 로 (한글 입력 상태여도 같은 자리 키가 먹게)
  window.addEventListener("keydown", (e) => {
    if (!game || e.repeat) return;
    const k = e.code;
    if (k === "Digit2" || k === "Numpad2") { holdDown(""); e.preventDefault(); return; }
    if (k === "KeyH" || (k === "Escape" && !$("help").hidden)) { toggleHelp(); return; }
    if (k === "KeyO" || (k === "Escape" && !$("opts").hidden)) { toggleOpts(); return; }
    if (k === "Enter" || k === "NumpadEnter" || k === "KeyN") {
      if (!$("setup").hidden) setupStart();
      else if (!$("result").hidden) resultBtn();
      e.preventDefault();
      return;
    }
    const map = { KeyF: "attention", KeyV: "view_opp", KeyC: "cover", KeyR: "random", KeyX: "fake", KeyQ: "inspect", KeyW: "turnaround" };
    if (map[k]) act(map[k]);
  });
  window.addEventListener("keyup", (e) => { if (e.code === "Digit2" || e.code === "Numpad2") holdUp(); });
  // 누르고 있기: 상대(왕)가 고르는 중 = 협력자 교섭 · 내가 고르는 중 = 협력자 보기 (키 2 는 단계에 맞는 쪽)
  function holdDown(id) {
    if (!game || paused() || holding) return;
    const which = id || (game.phase === Phase.KING_TURN || !game.acc_deal[0] ? "negotiate" : "acc_look");
    const r = which === "negotiate" ? game.start_negotiate() : game.start_acc_look();
    if (!r.ok) toast("지금은 못 해요 — " + shortWhy(which, r.why || ""), "info");
    else holding = which;
    drain();
  }
  function holdUp() {
    if (!game || !holding) return;
    if (holding === "negotiate") game.stop_negotiate(); else game.stop_acc_look();
    holding = "";
    drain();
  }
  // 왕이 고르는 중: 내 카드 ↔ 상대 테이블 (상대를 지켜보는 동안엔 카드를 못 고름 — 다시 눌러 돌아옴)
  const distracted = () => game.t < game.blind_until; // 상대(노예)가 시선을 끄는 중 — 상대 보기·뒤돌아보기 안 됨
  const canViewOpp = () => game.phase === Phase.KING_TURN && game.king === 0 && game.committed[0] === -1 && !distracted();
  function toggleViewOpp() {
    if (!canViewOpp()) return { ok: false, why: game.king !== 0 ? "not_king" : distracted() ? "distracted" : "choosing_only" };
    view.peek_opp = !view.peek_opp;
    GameLog.info("VIEW", { event: "peek_opp", on: view.peek_opp, t: game.t });
    return { ok: true };
  }
  function act(id) {
    if (!game || paused()) return;
    let r = {};
    switch (id) {
      case "view_opp": r = toggleViewOpp(); break;
      case "attention": r = game.attention(); break;
      case "cover": r = game.cover(); break;
      case "random": r = game.play_random(); break;
      case "fake": r = game.fake(); break;
      case "inspect": { // Q = 결과 창의 '예' (속임수 밝히기)
        if (game.ask_expose && game.king === 0) { answerAsk(true); return; }
        r = { ok: false, why: game.why_not(0, "inspect") };
        break;
      }
      case "turnaround": r = game.looking_back[0] ? game.turn_front() : game.turnaround(); break;
      default: return;
    }
    if (r && r.ok === false) toast("지금은 못 해요 — " + shortWhy(id, r.why || ""), "info");
    drain();
  }
  const ruleOf = (id) => [id, ""];
  function shortWhy(id, code) {
    const m = {
      not_active: "턴 진행 중에만", no_uses: "남은 횟수 없음", not_slave: "노예일 때만", not_king: "왕일 때만",
      after_commit: "카드를 낸 뒤에만", done: "이번 턴에 이미 함", already_seen: "상대가 이미 봄", already_this_turn: "이번 턴에 이미 함",
      no_target: "상대가 든 물건이 없음", checked: "이미 확인한 물건", after_result: "결과를 본 뒤 물어봐요", choosing_only: "고르는 중에만",
      king_choosing_only: "상대가 고르는 중에만", my_choosing_only: "내가 고르는 중에만", slave_choosing_only: "상대가 고르는 중에만",
      no_deal: "교섭이 안 됨 — 상대가 고를 때 교섭", deal: "이미 교섭됨 (매치 동안)", negotiating: "교섭 중", looking: "보는 중",
      not_negotiating: "교섭 중이 아님", no_alert: "속임수 경고('!'·의심 불) 뒤에", looking_back: "뒤를 보는 중엔 못 함",
      not_now: "지금은 못 함", not_back: "뒤를 보고 있지 않음", attention_only: "내 차례엔 시선 끌기 중에만",
      distracted: "상대가 시선을 끄는 중엔 못 함",
      attention_used: "", // 아래에서 '다음 n판부터' 로 채움
    };
    if (code === "attention_used") { const b = game.attention_block_now() * CheatRules.ATTENTION_EVERY_ROUNDS; return `${b + 1}~${b + CheatRules.ATTENTION_EVERY_ROUNDS}판엔 썼음 — ${game.attention_next_round()}판부터 다시`; }
    if (code === "choosing_only" && (id === "cover" || id === "fake" || id === "random")) return "카드를 고르는 중에만";
    if (code === "no_uses" && id === "inspect") return "물건 확인은 매치에 1번 — 이미 씀";
    return m[code] || code;
  }

  // ───────────────────────── 알림 ─────────────────────────
  function toast(msg, kind = "info") {
    const el = document.createElement("div");
    el.className = "toast " + kind; el.textContent = msg;
    $("toasts").prepend(el);
    toasts.push({ el, age: 0 });
    while (toasts.length > TOAST_MAX) toasts.shift().el.remove();
  }
  function updateToasts(dt) {
    for (let i = toasts.length - 1; i >= 0; i--) {
      const t = toasts[i]; t.age += dt;
      const left = TOAST_SECONDS - t.age;
      if (left <= 0) { t.el.remove(); toasts.splice(i, 1); continue; }
      t.el.style.opacity = String(Math.max(0, Math.min(1, left / 0.5)));
    }
  }
  function clearToasts() { for (const t of toasts) t.el.remove(); toasts.length = 0; }

  // ───────────────────────── 이벤트 → 알림·결과 ─────────────────────────
  function eul(word) {
    if (!word) return "를";
    const code = word.charCodeAt(word.length - 1);
    if (code < 0xac00 || code > 0xd7a3) return "를";
    return (code - 0xac00) % 28 !== 0 ? "을" : "를";
  }
  const roundName = (idx) => `${Math.max(idx, 0) + 1}판 · 먼저 ${CheatRules.TARGET_SCORE}점`;
  function drain() {
    for (const ev of game.pop_events()) render(ev);
    if (game.phase === Phase.MATCH_OVER && resultMode !== "match") showResult("match");
    else if (game.phase === Phase.REVEALED && resultMode === "") showResult("turn");
  }
  function render(ev) {
    const me = ev.seat === 0;
    switch (ev.type) {
      case "round_start": toast(`${roundName(ev.round)} — 당신은 ${ev.king === 0 ? "왕 (방어)" : "노예 (공격)"}`, "info"); break;
      case "turn_start":
        turnNotes = []; lastReveal = {}; lastRoundEnd = {}; resultMode = "";
        view.seen_card = -1; view.seen_source = ""; view.hide_my_card = false; view.peek_opp = false;
        if (ev.replay) toast("이번 턴 무효 — 둘 다 다시 고르세요", "warn");
        break;
      case "phase_start":
        view.peek_opp = false;
        if (game.time_limit && ev.limit < CheatRules.TURN_SECONDS - 0.01) {
          const mine = ev.actor === 0;
          toast(`${mine ? "내" : "상대"} 이번 차례 시간 ${Math.round(ev.limit)}초 (깎임)`, mine ? "bad" : "good");
        }
        break;
      case "negotiate_start": if (me) toast("협력자에게 몰래 신호 중… (2.5초 누르고 있기)", "info"); break;
      case "negotiate_cancel":
        if (me && ev.why === "king_committed") toast("상대가 카드를 냈다 — 교섭이 끊김", "warn");
        else if (me && ev.why === "released") toast("손을 뗐다 — 교섭 실패 (횟수는 씀)", "warn");
        break;
      case "negotiation_seen":
        toast(me ? "상대가 봤다! 상대 쪽 '협력자 의심' 불이 켜짐" : "상대가 당신 뒤쪽에 손짓한다 — '협력자 의심' 불!", me ? "bad" : "warn");
        if (!me) turnNotes.push("상대가 협력자와 교섭하는 걸 봤다");
        break;
      case "acc_deal": if (me) toast("협력자와 교섭 성공! 이제 매치 동안 내가 고를 때 '협력자 보기'", "good"); break;
      case "alert": if (me) toast("속임수 경고! 이제 카드를 고를 때 가리기·바꿔치기·무작위를 쓸 수 있어요", "good"); break;
      case "turn_back": toast(me ? "뒤를 본다 — 테이블이 안 보임 (W 로 앞 보기)" : "상대가 뒤를 본다 — 지금 협력자 보기를 하면 들킴", me ? "info" : "warn"); break;
      case "turn_front": if (!me && ev.why === "ai") toast("상대가 다시 앞을 본다", "info"); break;
      case "back_view":
        if (me) toast(ev.present ? "뒤에 누군가 서 있다 — 상대의 협력자! (속임수 경고)" : "뒤에 아무도 없다", ev.present ? "good" : "info");
        else if (ev.present) toast("상대가 내 협력자를 봤다 — 교섭은 멈추고, 상대 방어가 열림", "bad");
        break;
      case "hold":
        toast(game.slave === 0 ? "왕이 냈지만 시선 끌기 중 — 끝날 때까지 계속 행동할 수 있어요" : "상대가 시선을 끌었다 — 끝날 때까지 넘어가지 않음", game.slave === 0 ? "good" : "warn");
        break;
      case "attention":
        if (!me && view.peek_opp) { view.peek_opp = false; GameLog.info("VIEW", { event: "peek_opp", on: false, why: "attention", t: game.t }); }
        toast(me ? "시선 끌기 — 3초 동안 상대가 못 봄 (상대 보기·뒤돌아보기도 못 함)" : "상대가 술잔을 쏟았다 — 3초간 상대 시선이 안 보이고 상대 보기·뒤돌아보기도 안 됨", me ? "good" : "warn");
        break;
      case "cover": toast(me ? "가리기 준비 — 낼 카드에 칩 (반사경 차단)" : "상대가 칩을 올려 둠 — 반사경 안 통함", me ? "good" : "warn"); break;
      case "random":
        if (me) { view.hide_my_card = true; toast("무작위로 냈다 — 나도 모름, 엿보기·협력자 차단", "good"); }
        else toast("상대가 카드를 안 보고 냈다 — 엿볼 수 없음", "warn");
        break;
      case "fake": if (me) toast("바꿔치기 준비 — 엿보면 가짜가 보임", "good"); break;
      case "info":
        if (me) {
          const c = RankCards.CARD_NAMES[ev.card], how = ev.source === "peek" ? "반사경" : "협력자 신호";
          view.seen_card = ev.card; view.seen_source = ev.source;
          toast(ev.source === "peek" ? `${how}: 상대 카드 = ${c}` : `${how}: 상대 카드 = ${c} — 이제 손을 떼세요`, "good");
          turnNotes.push(`${how}로 본 카드: ${c}`);
        }
        break;
      case "info_blocked":
        if (me) { const msg = ev.why === "cover" ? "칩에 가려 안 보인다" : "상대가 무작위로 내서 알 수 없다"; toast(msg, "warn"); turnNotes.push(msg); }
        break;
      case "mark": toast(me ? "상대가 내 시선을 봤다 — 그 물건에 '!'" : "상대 시선이 물건에 머물렀다 — '!'", "warn"); break;
      case "expose_declined": if (ev.by !== 0) turnNotes.push("상대는 결과를 보고 속임수를 밝히지 않았다"); break;
      case "timeout":
        toast(`${me ? "내" : "상대"} 시간 초과 — 아무 카드나 냈다`, me ? "bad" : "info");
        if (me) turnNotes.push("시간 초과로 아무 카드나 냄");
        break;
      case "expose": renderExpose(ev); break;
      case "turn_summary": noteSummary(ev); break;
      case "reveal": lastReveal = ev; break;
      case "round_end": lastRoundEnd = ev; break;
      case "match_end": lastMatchEnd = ev; break;
    }
  }
  function renderExpose(ev) {
    const turn = ev.kind === "turnaround", cut = game.time_limit ? ` −${CheatRules.EXPOSE_FAIL_CUT}초` : "";
    let msg, tone;
    if (turn) {
      if (ev.by === 0 && ev.hit) { msg = "뒤돌아보기 적중! 협력자가 카드를 알려 주던 손짓 — 간파 (협력자 떠남) · 그 턴 무효"; tone = "good"; }
      else if (ev.by === 0) { msg = "뒤돌아봤지만 아무 일 없음"; tone = "bad"; }
      else if (ev.hit) { msg = "들켰다! 협력자가 카드를 알려 주는 손짓을 상대가 봄 — 협력자 떠남 · 그 턴 무효"; tone = "bad"; }
      else { msg = "상대가 뒤돌아봤다 — 아무것도 못 찾음"; tone = "good"; }
    } else {
      if (ev.by === 0 && ev.hit) { msg = game.void_next ? "속임수 밝힘! 반사경 발견 — 압수" : "속임수 밝힘! 반사경 발견 — 압수 · 이긴 결과는 그대로"; tone = "good"; }
      else if (ev.by === 0) { msg = `헛짚음 — 빈 것 · 결과 그대로 (확인은 매치에 1번 — 다 씀)${cut ? " · 내 다음 차례" + cut : ""}`; tone = "bad"; }
      else if (ev.hit) { msg = game.void_next ? "들켰다! 상대가 결과를 보고 물건 확인 — 반사경 압수" : "들켰다! 상대가 물건 확인 — 반사경 압수 · 상대가 이긴 결과는 그대로"; tone = "bad"; }
      else { msg = `미끼 성공! 상대가 결과를 보고 빈 물건을 확인 — 결과 그대로 · 상대 확인은 이제 없음${cut ? " · 상대 다음 차례" + cut : ""}`; tone = "good"; }
    }
    toast(msg, tone);
    turnNotes.push(msg);
  }
  function noteSummary(ev) {
    if (ev.slave === 0) return;
    const nMarks = ev.marks.filter(Boolean).length, parts = [];
    if (ev.peeked) parts.push("상대는 반사경으로 진짜 엿봤다");
    else if (ev.objects.length === 0 && turnNotes.some((n) => n.startsWith("속임수 밝힘!"))) parts.push("반사경은 들고 있었다 (이번 턴엔 엿보지 못함)");
    else if (nMarks > 0 && ev.objects.length > 0 && !CheatRules.is_mirror(ev.objects[0])) parts.push("'!' 는 미끼였다 — 상대 물건은 빈 것");
    else if (nMarks > 0) parts.push("'!' 는 떴지만 이번엔 엿보지 못했다");
    if (ev.info === "acc") parts.push("상대는 협력자 신호로 카드를 알았다");
    if (parts.length === 0) parts.push("상대는 이번 턴 속임수를 안 썼다");
    turnNotes.push(parts.join(" · "));
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function showResult(mode) {
    resultMode = mode;
    clearToasts();
    const title = $("result-title"), lines = [];
    if (mode === "match") {
      const w = lastMatchEnd.winner !== undefined ? lastMatchEnd.winner : game.winner;
      const reason = lastMatchEnd.reason || game.end_reason;
      title.textContent = w === 0 ? "매치 승리!" : w === 1 ? "매치 패배" : "무승부";
      title.style.color = w === 0 ? "#7dff8a" : w === 1 ? "#ff6b5e" : "#fff";
      const lc = lastReveal.cards;
      if (lc) lines.push(`<div class="line">마지막 판: 나 <b>${RankCards.CARD_NAMES[lc[0]]}</b> vs 상대 <b>${RankCards.CARD_NAMES[lc[1]]}</b></div>`);
      lines.push(`<div class="cards">최종 점수 나 ${game.scores[0]} : ${game.scores[1]} 상대 ${reason === "TARGET" ? `(먼저 ${CheatRules.TARGET_SCORE}점)` : `(${CheatRules.MAX_ROUNDS}판 끝)`}</div>`);
      lines.push(`<div class="line">들킨 횟수 — 나 ${game.strikes[0]}번 · 상대 ${game.strikes[1]}번</div>`);
      $("btn-result").textContent = "새 매치 ▶";
    } else {
      const r = lastReveal.result || 0;
      const asking = game.ask_expose && game.king === 0; // 내가 왕 — '속임수를 밝힐까요?' 답하기 전
      title.textContent = game.void_next ? "결과 무효!" : r > 0 ? "이겼다!" : r < 0 ? "졌다" : "비김";
      title.style.color = game.void_next ? (game.king === 0 ? "#7dff8a" : "#ff6b5e") : r > 0 ? "#7dff8a" : r < 0 ? "#ff6b5e" : "#d9d9d9";
      const cards = lastReveal.cards || [-1, -1];
      const nm = (c) => (c < 0 ? "?" : RankCards.CARD_NAMES[c]);
      lines.push(`<div class="cards">나 <b>${nm(cards[0])}</b> &nbsp;vs&nbsp; 상대 <b>${nm(cards[1])}</b></div>`);
      if (game.void_next) {
        lines.push('<div class="line">속임수가 밝혀져 이 결과는 무효 — 점수 없이 같은 턴을 다시 (낸 카드는 손으로)</div>');
      } else if (asking) {
        const w = r > 0 ? 0 : 1, pts = r !== 0 ? RankCards.WIN_POINTS[game.sides[w]] : 0;
        lines.push(`<div class="line">${r !== 0 ? `이 결과면 ${w === 0 ? "내가" : "상대가"} +${pts}점` : "비김 — 같은 판, 남은 카드로 다음 턴"} · 답하면 확정</div>`);
        const obj = game.objects[game.slave][0], name = obj ? CheatRules.OBJECTS[obj].name : "물건";
        const ev = game.marks.some(Boolean) ? "이번 턴 '!' 뜸" : "이번 턴 '!' 없음";
        const cut = game.time_limit ? ` · 내 다음 차례 −${CheatRules.EXPOSE_FAIL_CUT}초` : "";
        const ifMirror = r > 0 ? "반사경이면 압수 (<b>이긴 결과는 그대로</b>)" : "반사경이면 압수 + <b>이 결과 무효</b>(같은 턴 다시)";
        lines.push(`<div class="ask"><b>속임수를 밝힐까요?</b> — 상대가 든 ${esc(name)} 확인 <span class="muted">(${ev} · 매치 ${game.mark_hist[game.slave]}번 · 확인 ${game.inspect_left[0]}번 남음)</span>` +
          `<div class="ask-sub">${ifMirror} · 빈 것이면 결과 그대로 + 확인을 씀${cut}</div></div>`);
      } else if (lastRoundEnd.winner !== undefined) {
        lines.push(`<div class="line">${lastRoundEnd.winner === 0 ? "내가" : "상대가"} +${lastRoundEnd.points}점 → 점수 <b>${lastRoundEnd.scores[0]} : ${lastRoundEnd.scores[1]}</b> (먼저 ${CheatRules.TARGET_SCORE}점)</div>`);
        const hi = Math.max(...lastRoundEnd.scores);
        if (hi >= CheatRules.TARGET_SCORE && game.round_index % 2 === 0) lines.push('<div class="line">5점에 닿았지만 — 상대도 왕을 한 번 더 한 뒤(다음 판 끝에) 판정</div>'.replace("5점", CheatRules.TARGET_SCORE + "점"));
        else if (hi >= CheatRules.TARGET_SCORE) lines.push('<div class="line">동점이라 계속 — 두 판마다 앞선 쪽이 이김</div>');
      } else lines.push('<div class="line">같은 판, 남은 카드로 다음 턴</div>');
      for (const n of turnNotes) lines.push(`<div class="line">${esc(n)}</div>`);
      const faked = !!lastReveal.faked, got = !!lastReveal.info;
      // 답하기 전엔 '상대가 엿봤는지'가 드러나는 줄을 숨김 (바꿔치기 성공 = 상대가 엿봤다는 뜻)
      if (!asking) {
        if (faked && got && game.slave === 0) lines.push('<div class="line bad">속았다 — 본 카드는 바꿔치기한 가짜</div>');
        else if (faked && got) lines.push('<div class="line good">바꿔치기 성공 — 상대는 가짜를 봤다</div>');
        else if (faked && game.slave === 0) lines.push('<div class="line">상대는 바꿔치기를 준비해 두었었다</div>');
      }
      $("btn-result").textContent = game.void_next ? "다시 고르기 ▶" : game.round_over ? "다음 판 ▶" : "다음 턴 ▶";
      $("ask-row").hidden = !asking; $("btn-result").hidden = asking;
    }
    if (mode === "match") { $("ask-row").hidden = true; $("btn-result").hidden = false; }
    $("result-lines").innerHTML = lines.join("");
    $("result").hidden = false;
  }

  // ───────────────────────── 매 프레임 표시 ─────────────────────────
  function setText(id, s) { if (cache[id] !== s) { cache[id] = s; $(id).textContent = s; } }
  function setHTML(id, s) { if (cache["h:" + id] !== s) { cache["h:" + id] = s; $(id).innerHTML = s; } }
  function refresh() {
    const ph = game.phase, meKing = game.king === 0;
    // 점수판
    const role = ph === Phase.IDLE ? "-" : meKing ? '<span class="role-king">왕 (방어)</span>' : '<span class="role-slave">노예 (공격)</span>';
    const pend = game.time_limit && game.pending_time[0] < 0 ? ` <span class="pend">다음 내 차례 ${Math.round(game.pending_time[0])}초</span>` : "";
    setHTML("score", `<div class="opp">${roundName(game.round_index)} · 상대: ${OPP_NAMES[opponentKind]}</div>` +
      `<div class="big">나 ${game.scores[0]} : ${game.scores[1]} 상대</div><div>당신: ${role}${pend}</div>`);
    // 지금 할 일
    let title = "", sub = "", myMove = false;
    if (ph === Phase.IDLE) title = "손에 들 물건을 고르고 시작하세요";
    else if (game._holding() && game.slave === 0) { title = "왕이 냈다 — 시선 끌기가 끝날 때까지 내가 행동"; sub = `${Math.max(0, game.hold_until - game.t).toFixed(1)}초 남음 · 협력자 교섭(키 2)`; myMove = true; }
    else if (game._holding() && !game.looking_back[0]) { title = "상대가 시선을 끌었다 — 끝날 때까지 기다림"; sub = `${Math.max(0, game.hold_until - game.t).toFixed(1)}초 남음 · 그동안 상대 보기·뒤돌아보기 안 됨`; }
    else if (meKing && game.looking_back[0]) { title = "뒤를 보는 중 — 뒤에 선 사람을 확인하세요"; sub = "테이블이 안 보여요 · W(또는 화면 클릭)로 앞 보기"; myMove = true; }
    else if (ph === Phase.KING_TURN && meKing && view.peek_opp) { title = "상대를 지켜보는 중 — 수상한 손짓을 잡으세요"; sub = "0.5초 넘게 보면 '협력자 의심' 불 · 카드를 고르려면 '상대 보기'(V)를 다시"; myMove = true; }
    else if (ph === Phase.KING_TURN && meKing) { title = "내 차례 — 카드를 골라 엎으세요"; sub = game.alerted[0] ? "고르는 중: 가리기·바꿔치기·무작위 · 상대 보기(V) · 뒤돌아보기(W)" : "상대 보기(V)·뒤돌아보기(W) · 속임수 경고가 뜨면 가리기·바꿔치기·무작위"; myMove = true; }
    else if (ph === Phase.KING_TURN && game.looking_back[1]) { title = "상대(왕)가 뒤를 본다 — 교섭이 멈춤"; sub = "교섭했다면 협력자를 들켰어요 · 앞을 볼 때까지 기다리세요"; }
    else if (ph === Phase.KING_TURN) { title = "상대(왕)가 고르는 중 — 상대 시선을 보세요"; sub = "상대가 안 볼 때 '협력자 교섭'을 2.5초 누르고 있기 (키 2)"; }
    else if (ph === Phase.SLAVE_TURN && meKing) { title = "상대가 고르는 중 — 불빛과 '!' 를 보세요"; sub = game.inspect_left[0] > 0 ? "'!' 는 증거 — 결과를 본 뒤 '속임수를 밝힐까요?'를 물어요 · 상대 클릭(W) = 뒤돌아보기" : "물건 확인은 다 씀 · 상대 클릭(W) = 뒤돌아보기"; }
    else if (ph === Phase.SLAVE_TURN && game.looking_back[1]) { title = "내 차례 — 상대가 뒤를 보는 중!"; sub = "반사경은 안 들킴 · 협력자를 보면 바로 간파"; myMove = true; }
    else if (ph === Phase.SLAVE_TURN) { title = "내 차례 — 엿보고 카드를 내세요"; sub = game.acc_deal[0] ? "든 물건 1.5초 보기 · '협력자 보기' 1.8초 누르기 (키 2)" : "든 물건 1.5초 보기 · 시선 끌기 뒤엔 협력자 교섭도 됨"; myMove = true; }
    else if (ph === Phase.REVEALED && game.ask_expose && meKing) { title = "결과를 봤다 — 속임수를 밝힐까요?"; sub = "예(Q) = 상대가 든 물건 확인 · 아니오(Enter) = 결과 그대로"; myMove = true; }
    else if (ph === Phase.REVEALED) title = "공개!";
    else if (ph === Phase.MATCH_OVER) title = "매치 끝";
    if (meKing && distracted() && !game._holding() && (ph === Phase.KING_TURN || ph === Phase.SLAVE_TURN))
      sub = `상대가 술잔을 쏟았다 — ${Math.max(0, game.blind_until - game.t).toFixed(1)}초간 상대 보기·뒤돌아보기 안 됨`;
    setText("title", title); setText("sub", sub);
    $("title").classList.toggle("mine", myMove);
    const active = ph === Phase.KING_TURN || ph === Phase.SLAVE_TURN;
    let left = 0, total = 1;
    // 시간 제한이 꺼져 있으면 내 차례는 막대를 꽉 채우고 '제한 없음' (판단 시간은 v0.15.0 에 없앰)
    const untimed = !game.time_limit && active;
    if (untimed) { left = 1; total = 1; }
    else if (active) { left = game.time_left(); total = game.limit; }
    $("timer-fill").style.width = (active ? Math.max(0, Math.min(1, left / Math.max(total, 0.01))) * 100 : 0) + "%";
    const fill = myMove && !untimed ? (left < 5 ? "hurry" : "mine") : untimed && myMove ? "mine" : "theirs";
    if (cache.fill !== fill) { cache.fill = fill; $("timer-fill").className = fill; }
    setText("timer-text", untimed ? "제한 없음" : active ? left.toFixed(1) + "초" : "");
    refreshSuspect(ph, meKing);
    refreshActions(ph, meKing);
  }
  function refreshSuspect(ph, meKing) {
    const lampEl = $("lamp");
    if (ph === Phase.IDLE) {
      setText("sus-title", "의심 표시"); setText("lamp-label", ""); setText("sus-lines", "");
      lampEl.className = ""; cache.lamp = undefined; $("call-bar").hidden = true; return;
    }
    const marksN = game.marks.filter(Boolean).length, lamp = !!game.acc_lamp[game.slave];
    if (cache.lamp !== lamp) { cache.lamp = lamp; lampEl.className = lamp ? "on" : ""; }
    if (meKing) {
      setText("sus-title", "상대 의심 표시"); $("sus-title").style.color = "var(--king)";
      setText("lamp-label", lamp ? "협력자 의심 — 켜짐!" : "협력자 의심 — 꺼짐");
      const held = game.objects[game.slave], hs = held.length === 0 ? "상대 물건 압수됨 (반사경 없음)" : game.checked[game.slave][0] ? "상대 물건 = 빈 것 (확인됨)" : `상대 물건 '!' : 이번 턴 ${marksN ? "뜸" : "없음"} · 매치 ${game.mark_hist[game.slave]}번`;
      let lines = `${hs}\n물건 확인 ${game.inspect_left[0]}번 남음 (매치에 1번 · 결과 뒤 물음)\n` +
        (game.alerted[0] ? "방어 열림 — 고를 때 가리기·바꿔치기·무작위" : "방어 잠김 — 속임수 경고가 뜨면 열림");
      if (game.acc_seen[0]) lines += "\n뒤에서 상대의 협력자를 봤음";
      setText("sus-lines", lines);
      $("call-bar").hidden = true;
    } else {
      setText("sus-title", "내 속임수 상태"); $("sus-title").style.color = "var(--slave)";
      setText("lamp-label", lamp ? "상대가 교섭을 봤다 — 의심 불 켜짐" : "상대 의심 불 — 꺼짐 (안 들킴)");
      let acc = "협력자: 교섭 안 됨 (한 번 되면 매치 동안)";
      if (game.negotiating[0] && game.looking_back[1]) acc = "협력자: 교섭 멈춤 — 왕이 뒤를 봄";
      else if (game.negotiating[0]) acc = "협력자: 교섭 중… 손 떼지 마세요";
      else if (game.acc_looking[0]) acc = "협력자: 신호 보는 중…";
      else if (game.acc_deal[0]) acc = "협력자: 교섭됨 (매치 동안 — 간파되면 떠남)";
      const ik = game.inspect_left[game.king];
      setText("sus-lines", `상대에게 보인 '!' : ${marksN ? "이번 턴 뜸" : "없음"} · 상대 물건 확인 ${ik > 0 ? ik + "번 남음" : "다 씀"}\n${acc}`);
      const k = game.negotiating[0] ? game.negotiate_progress[0] / CheatRules.NEGOTIATE_SECONDS : game.acc_look_progress();
      $("call-bar").hidden = !(game.negotiating[0] || (game.acc_looking[0] && k >= 0));
      $("call-fill").style.width = Math.max(0, Math.min(100, k * 100)) + "%";
    }
  }
  function subText(id, desc) {
    switch (id) {
      case "view_opp": return view.peek_opp ? "지켜보는 중 — 다시 누르면 내 카드" : desc;
      case "negotiate":
        if (game.negotiating[0]) return `교섭 중 ${Math.round(Math.min(1, game.negotiate_progress[0] / CheatRules.NEGOTIATE_SECONDS) * 100)}% — 손 떼지 마세요`;
        return `${desc} · 횟수 제한 없음`;
      case "acc_look":
        if (game.acc_looking[0]) return game.info_done ? "카드를 알았다 — 손을 떼세요" : `보는 중 ${Math.round(Math.max(0, game.acc_look_progress()) * 100)}% — 손 떼지 마세요`;
        return desc;
      case "attention": return `${desc} · 세 판마다 1번`;
      case "cover": return `${desc} · ${game.cover_left[0]}번 남음`;
      case "random": return `${desc} · ${game.random_left[0]}번 남음`;
      case "fake": return `${desc} · ${game.fake_left[0]}번 남음`;
      case "turnaround": return game.looking_back[0] ? "뒤를 보는 중 — 다시 누르면 앞 보기" : `${desc} · 제한 없음`;
    }
    return desc;
  }
  function recommended(id) {
    if (id === "turnaround") return game.acc_lamp[game.slave] && !game.looking_back[0] &&
      ((game.phase === Phase.KING_TURN && view.peek_opp && game.negotiating[game.slave]) || (CheatRules.is_toward(game.gaze[game.slave]) && slaveVisible()));
    return false;
  }
  function refreshActions(ph, meKing) {
    const role = meKing ? "king" : "slave";
    const head = ph === Phase.IDLE ? "내 행동" : meKing ? "내 행동 — 왕 (방어)" : "내 행동 — 노예 (공격)";
    setText("act-head", head);
    $("act-head").style.color = ph === Phase.IDLE ? "" : meKing ? "var(--king)" : "var(--slave)";
    for (const a of ACTIONS) {
      const [id, r, , , desc, phases] = a, e = actionEls[id];
      const show = r === role && phases.includes(ph);
      if (e.btn.hidden === show) e.btn.hidden = !show;
      if (!show) continue;
      const [ra, rb] = ruleOf(id);
      let why = id === "view_opp" ? (canViewOpp() ? "" : "choosing_only") : game.why_not(0, ra, rb);
      if ((id === "negotiate" && game.negotiating[0]) || (id === "acc_look" && game.acc_looking[0])) why = ""; // 누르고 있는 중
      if (id === "turnaround" && game.looking_back[0]) why = ""; // 뒤를 보는 중 = 앞 보기 버튼
      if (id === "view_opp" && game.looking_back[0]) why = "looking_back";
      if (id === "view_opp" && why === "choosing_only" && game.king === 0 && distracted() && game.phase === Phase.KING_TURN && game.committed[0] === -1) why = "distracted";
      e.btn.classList.toggle("on", (id === "view_opp" && view.peek_opp) || (id === "turnaround" && game.looking_back[0]) || holding === id);
      e.btn.disabled = why !== "";
      const sub = why === "" ? subText(id, desc) : shortWhy(id, why);
      if (e.sub.textContent !== sub) e.sub.textContent = sub;
      e.btn.classList.toggle("pulse", why === "" && recommended(id));
    }
  }

  // ───────────────────────── 시작 ─────────────────────────
  function build() {
    $("rules-setup").innerHTML = RULES_HTML;
    $("rules-help").innerHTML = RULES_HTML;
    $("setup-note").textContent = `게임 중엔 물건을 바꾸거나 놓을 수 없어요 · 상대의 물건 확인은 매치에 ${CheatRules.INSPECTS_PER_MATCH}번 (반사경이면 압수) · PC 마우스 권장 (터치하면 그 자리를 보는 것으로 칩니다)`;
    const sel = $("obj0");
    SETUP_NAMES.forEach((n) => { const o = document.createElement("option"); o.textContent = n; sel.appendChild(o); });
    sel.selectedIndex = SETUP_DEFAULT;
    const list = $("act-list");
    for (const [id, role, name, key] of ACTIONS) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "act " + role; b.id = "act-" + id; b.hidden = true;
      b.innerHTML = `<span class="name">${name}</span><span class="sub"></span><span class="key">${key}</span>`;
      if (HOLD_IDS.includes(id)) {
        b.addEventListener("pointerdown", (e) => { e.preventDefault(); holdDown(id); });
        for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => { if (holding) holdUp(); });
      } else b.addEventListener("click", () => act(id));
      list.appendChild(b);
      actionEls[id] = { btn: b, sub: b.querySelector(".sub") };
    }
    $("btn-new").addEventListener("click", () => { opponentKind = $("opp").value; newMatch(); });
    $("chk-time").addEventListener("change", () => {
      if (!game) return;
      game.set_time_limit($("chk-time").checked);
      toast($("chk-time").checked ? "턴 시간 제한 켬 — 차례마다 30초" : "턴 시간 제한 끔 — 내가 고를 때까지 기다림", "info");
    });
    $("btn-help").addEventListener("click", toggleHelp);
    $("btn-opts").addEventListener("click", toggleOpts);
    $("btn-opts-close").addEventListener("click", toggleOpts);
    $("btn-opts-all").addEventListener("click", () => setAllAllow(true));
    $("btn-opts-none").addEventListener("click", () => setAllAllow(false));
    buildOpts();
    $("btn-help-close").addEventListener("click", toggleHelp);
    $("btn-start").addEventListener("click", setupStart);
    $("btn-result").addEventListener("click", resultBtn);
    $("btn-ask-yes").addEventListener("click", () => answerAsk(true));
    $("btn-ask-no").addEventListener("click", () => answerAsk(false));
    window.addEventListener("resize", fit);
    fit();
  }
  function fit() {
    const availW = Math.max(200, window.innerWidth - 32), availH = Math.max(150, window.innerHeight - 24);
    const s = Math.min(availW / W, availH / H);
    $("stage").style.transform = `scale(${s})`;
    $("frame").style.width = W * s + "px";
    $("frame").style.height = H * s + "px";
    const dpr = Math.min(window.devicePixelRatio || 1, 2), want = Math.round(W * s * dpr);
    if (canvas.width !== want) { canvas.width = want; canvas.height = Math.round(H * s * dpr); }
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, MAX_DT);
    last = now;
    if (game) {
      clock += dt;
      updateToasts(dt);
      view.mode = currentView();
      const ui = overUi || overlayOpen();
      // 상대 보기(왕이 고르는 중) = 늘 상대를 봄 · 뒤돌아보기 = 늘 뒤 — 마우스가 버튼 위에 있어도
      const forced = view.mode === "back" ? "back" : view.mode === "theirs" && game.phase === Phase.KING_TURN && game.king === 0 ? "face" : "";
      if (!ui) lastGameMouse = mouse;
      if (forced) currentGaze = forced; else if (!ui) currentGaze = gazeTarget(mouse);
      view.my_gaze = currentGaze;
      view.hover_index = myCardTurn() && !ui ? cardAt(mouse) : -1;
      view.hover_pick = ui ? "" : pickAt(mouse);
      if (!paused()) for (let i = 0; i < speed; i++) game.tick(dt, currentGaze);
      drain();
      const spot = $("spot");
      spot.hidden = !$("chk-spot").checked || !$("setup").hidden;
      if (!spot.hidden) spot.style.background = `radial-gradient(circle at ${lastGameMouse[0]}px ${lastGameMouse[1]}px, rgba(0,0,0,0) 115px, rgba(0,0,0,0.62) 210px)`;
      refresh();
      drawTable();
    }
    requestAnimationFrame(frame);
  }
  // 시험용 손잡이 (Playwright): 지금 매치·화면 상태
  window.__gm = { get game() { return game; }, get view() { return view; }, newMatch, setupStart, act, holdDown, holdUp, toggleOpts, answerAsk, get oppAllow() { return oppAllow; },
    setSpeed(n) { speed = Math.max(1, Math.min(16, Math.floor(n))); } };
  build();
  newMatch();
  GameLog.info("WEB", { event: "ready", version: "v0.15.0-web.1", held_choices: SETUP_KINDS.join(","), inspects: CheatRules.INSPECTS_PER_MATCH });
  requestAnimationFrame(frame);
})();
