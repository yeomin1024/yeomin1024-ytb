// VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조 화면: 준비(시작 칩) · 판 걸기 창 · 왕 방어 버튼 3(바꿔치기·가리기·손으로 감싸기) · 노예 행동 버튼 5(딴짓·협력자·반사경·빈 물건·시선 끌기) ·
//   미니게임 창(타이밍 = 움직이는 막대를 초록 칸에서 멈춤 · 순서 = 화살표를 차례로) · 의심 게이지 막대 · 왕이 본 모양(물건·손짓·술잔) · 결과 창 = 밝혀내기(반사경·협력자)·거짓말탐지기·넘어가기 ·
//   내 물건(반사경·빈 물건)에 마우스를 두면 게이지 ↑ · 지운 것: 시선 불빛·'!'·상대 보기·뒤돌아보기·교섭·든 물건 고르기
// 이전 VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없앰 · 결과 창 '속임수를 밝힐까요?' (그 전 이력은 CHANGELOG)
// 규칙은 core.js(GambleCore) 에만. 시험용으로 window.__gm 에 지금 매치를 보여 줌. 연구·교육용 데모 — 실제 돈과 관계없음 (칩은 게임 점수).
(function () {
  "use strict";
  const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase } = window.GambleCore;
  const W = 1280, H = 800;
  const FONT = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "WenQuanYi Zen Hei", sans-serif';
  const MAX_DT = 0.1;

  // ───────────────────────── 좌표 ─────────────────────────
  const HAND_Y = 728, HAND_CARD = [92, 128], HAND_GAP = 106;
  const HEAD = [640, 196], HEAD_R = 62, EYE_L = [615, 190], EYE_R = [665, 190];
  const OPP_CARD = [640, 350], MY_CARD = [640, 560], SEEN_CARD = [760, 350];
  const MY_ITEMS = { mirror: [1020, 590], empty: [1140, 590] }, ITEM_ZONE = [50, 62]; // 내 물건 — 마우스를 두면 시선이 물건에 (게이지 ↑)
  const C_SKIN = [0.86, 0.72, 0.60], C_HAIR = [0.16, 0.12, 0.10], C_SUIT = [0.13, 0.14, 0.20], C_SHIRT = [0.85, 0.84, 0.80];
  const C_FELT = [0.11, 0.33, 0.22], C_WOOD = [0.36, 0.22, 0.12];

  // 행동 버튼: [id, 역할, 이름, 단축키, 짧은 설명]
  const ACTIONS = [
    ["fake", "king", "바꿔치기", "X", "엿보면 가짜 카드가 보임 · 매치 1번"],
    ["cover", "king", "가리기", "C", "반사경이 안 통함 · 매치 1번"],
    ["wrap", "king", "손으로 감싸기", "Z", "협력자가 안 통함 · 매치 1번"],
    ["mirror", "slave", "반사경 들기", "S", "미니게임 성공 → 상대 카드"],
    ["acc", "slave", "협력자 사용하기", "A", "미니게임 성공 → 상대 카드"],
    ["empty", "slave", "빈 물건 들기 (미끼)", "E", "왕 눈엔 반사경과 같아 보임"],
    ["idle", "slave", "딴짓하기 (미끼)", "D", "왕 눈엔 협력자 손짓과 같아 보임"],
    ["attention", "slave", "시선 끌기", "F", "4초간 안 보임 · 그동안 속임수 확실"],
  ];
  const OPP_NAMES = { cheater: "손버릇 나쁜 딜러", watcher: "눈이 매서운 노인", gambler: "대담한 도박꾼" };
  const RULES_HTML =
    '<h3>매치</h3>칩을 걸고 하는 매치 — 시작 칩 <b>최소 6개</b>(상대도 같은 수). 판마다 걸 칩을 정하고, 이긴 쪽이 <b>건 칩 × 1</b>(왕 측) · <b>× 2</b>(노예 측)를 가져감. <b>상대 칩이 다 떨어지면 끝</b><br>' +
    '카드: 왕 &gt; 시민 &gt; 암살자 &gt; 왕 · 한 턴 = <span class="k">왕</span>이 고름 → <span class="s">노예</span>가 고름 → 공개<br><br>' +
    '<span class="k">왕 — 카드를 고르는 중</span> 바꿔치기(엿봐도 가짜 카드) · 가리기(반사경 안 통함) · 손으로 감싸기(협력자 안 통함) — <b>매치에 각각 1번</b><br>' +
    '<span class="k">왕 — 결과를 본 뒤</span> 밝혀내기 <b>반사경</b> / <b>협력자</b>(골라서 · 각각 매치 1번 — 맞히면 걸림) · <b>거짓말탐지기</b>(매치 1번 — 속임수를 썼으면 확실히) · 걸리면 반사경 압수/협력자 떠남 + <b>그 결과 무효</b>(왕이 이긴 결과면 그대로)<br>' +
    '<span class="s">노예 — 왕이 고르는 중</span> 반사경 들기 · 협력자 사용하기 = 속임수(<b>미니게임</b>을 해내야 왕 카드가 보임) · 빈 물건 들기 · 딴짓하기 = 미끼(왕 눈엔 속임수와 똑같이 보임) · <b>시선 끌기</b>(세 판마다 1번 — 4초 동안 안 보이고 속임수가 미니게임 없이 확실)<br>' +
    '<b>의심 게이지</b>: 행동할 때마다, 내 물건을 쳐다볼 때(마우스) 오름 · 높을수록 미니게임이 어려움 · <span class="red">다 차면 그 행동들을 못 함</span> · 새 판마다 조금 내려감<br>' +
    '<span class="muted">설정 \'상대 행동\'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 칩은 게임 점수이며 실제 돈과 무관</span>';
  const TOAST_SECONDS = 2.8, TOAST_MAX = 3;

  // ───────────────────────── 상태 ─────────────────────────
  const $ = (id) => document.getElementById(id);
  const canvas = $("table"), ctx = canvas.getContext("2d");
  let game = null, opponentKind = "cheater";
  const ALLOW_KEY = "gamble.oppAllow16";
  let oppAllow = {};
  try { oppAllow = JSON.parse(localStorage.getItem(ALLOW_KEY) || "{}") || {}; } catch (e) { oppAllow = {}; }
  let mouse = [640, 400], lastGameMouse = [640, 400], overUi = false, clock = 0, speed = 1;
  const view = { hover_index: -1, gaze: "" };
  let turnNotes = [], lastReveal = {}, lastRoundEnd = {}, lastMatchEnd = {}, resultMode = "";
  const toasts = [], actionEls = {}, cache = {};
  let mini = null; // 지금 하는 미니게임 {kind, params, t, …}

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
  function cap(x, y, r, a0, a1, style) { const pts = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(pts, style); }
  const inRect = (p, r) => p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3];
  const inItem = (p, c) => Math.abs(p[0] - c[0]) <= ITEM_ZONE[0] && Math.abs(p[1] - (c[1] - 10)) <= ITEM_ZONE[1];

  // ───────────────────────── 화면 상태 도우미 ─────────────────────────
  const meKing = () => game.king === 0;
  const mySlaveWindow = () => game.slave === 0 && (game.phase === Phase.KING_TURN || game.phase === Phase.SLAVE_TURN);
  const myCardTurn = () => (game.phase === Phase.KING_TURN || game.phase === Phase.SLAVE_TURN) && game.why_not(0, "commit") === "";
  function handRect(i, n) {
    const cx = 640 + (i - (n - 1) / 2) * HAND_GAP, lift = i === view.hover_index ? 16 : 0;
    return [cx - HAND_CARD[0] / 2, HAND_Y - HAND_CARD[1] / 2 - lift, HAND_CARD[0], HAND_CARD[1]];
  }
  function cardAt(p) { const n = game.hands[0].length; for (let i = 0; i < n; i++) if (inRect(p, handRect(i, n))) return i; return -1; }
  // 내 시선 = 내 물건 위면 "obj" (노예일 때만 — 게이지가 오름)
  function gazeAt(p) {
    if (!game || !mySlaveWindow()) return "";
    for (const k of ["mirror", "empty"]) if (!(k === "mirror" && game.lost_tool.mirror[0]) && inItem(p, MY_ITEMS[k])) return "obj";
    return "";
  }

  // ───────────────────────── 테이블 그리기 ─────────────────────────
  function drawTable() {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    rect(0, 0, W, H, "#0f0d12");
    if (!game) return;
    circle(640, 40, 300, rgba([0.15, 0.11, 0.09], 0.55));
    drawOpponent();
    poly([[190, 440], [1090, 440], [1280, 800], [0, 800]], rgba(C_FELT));
    line(190, 440, 1090, 440, rgba(C_WOOD), 10);
    drawOpponentHands();
    // 가운데 카드: 위 = 상대 · 아래 = 나
    if (game.committed[1] !== -1) { const r = cardRect(OPP_CARD, [70, 100]); drawCard(r, game.committed[1], game.revealed, false); defenseMarks(r, 1); }
    if (game.committed[0] !== -1) { const r = cardRect(MY_CARD, [70, 100]); drawCard(r, game.committed[0], true, false); defenseMarks(r, 0); if (!game.revealed) text(r[0] + r[2] + 52, r[1] + r[3] / 2 + 5, "← 내 카드", 13, "rgba(255,255,255,0.6)", 500); }
    if (game.slave === 0 && game.info.source && !game.revealed) {
      const r = cardRect(SEEN_CARD, [62, 88]);
      rect(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8, "rgba(77,230,255,0.35)"); drawCard(r, game.info.card, true, false);
      text(r[0] + r[2] / 2, r[1] - 8, game.info.source === "mirror" ? "반사경으로 본 카드" : "협력자 신호", 14, "rgb(128,242,255)");
    }
    if (game.king === 0 && game.phase === Phase.KING_TURN && game.committed[0] === -1) drawKingPrep();
    if (mySlaveWindow()) drawMyItems();
    drawHand();
  }
  const cardRect = (c, sz) => [c[0] - sz[0] / 2, c[1] - sz[1] / 2, sz[0], sz[1]];
  function drawOpponent() {
    poly([[470, 300], [810, 300], [870, 470], [410, 470]], rgba(C_SUIT));
    poly([[605, 300], [675, 300], [640, 368]], rgba(C_SHIRT));
    rect(618, 240, 44, 66, rgba(dk(C_SKIN, 0.12)));
    const h = HEAD;
    circle(h[0], h[1], HEAD_R, rgba(C_SKIN));
    cap(h[0], h[1], HEAD_R + 4, Math.PI * 1.12, Math.PI * 1.88, rgba(C_HAIR));
    const look = Math.sin(clock * 0.7) * 3;
    for (const e of [EYE_L, EYE_R]) { ellipse(e[0], e[1], 13, 9, "rgb(247,247,242)"); circle(e[0] + look, e[1] + 1.5, 5.5, "rgb(31,23,18)"); }
    const g = game.gauge[game.slave === 1 ? 1 : 0];
    const furrow = game.slave === 0 ? Math.min(1, g / 100) * 7 : 0; // 내가 노예면 상대(왕) 미간 = 내 의심 게이지
    line(EYE_L[0] - 14, EYE_L[1] - 17, EYE_L[0] + 12, EYE_L[1] - 17 + furrow, rgba(C_HAIR), 4);
    line(EYE_R[0] - 12, EYE_R[1] - 17 + furrow, EYE_R[0] + 14, EYE_R[1] - 17, rgba(C_HAIR), 4);
    line(h[0] - 16, h[1] + 36, h[0] + 16, h[1] + 36, "rgb(115,51,51)", 3);
    // 상대가 노예일 때 내가(왕) 본 것
    if (game.slave === 1 && game.phase === Phase.KING_TURN && game.attention_on()) {
      rect(h[0] - 52, h[1] - 26, 104, 30, rgba(C_HAIR));
      text(h[0], h[1] + 100, "술잔을 쏟았다 — 상대가 안 보임", 16, "rgb(255,178,128)");
    } else if (game.slave === 1 && game.seen.includes("signal") && !game.revealed) {
      const hand = [h[0] - HEAD_R - 14, h[1] + 22 + Math.sin(clock * 10) * 6];
      line(540, 330, hand[0] + 4, hand[1] + 12, rgba(C_SUIT), 18);
      circle(hand[0], hand[1], 16, rgba(dk(C_SKIN, 0.1)));
      text(hand[0] - 34, hand[1] - 34, "?", 34, "rgb(255,153,77)");
    }
  }
  function drawOpponentHands() {
    const holding = game.slave === 1 && game.seen.includes("object") && !game.revealed;
    for (const hc of holding ? [[505, 462]] : [[505, 462], [775, 462]]) { rect(hc[0] - 26, hc[1] - 34, 52, 18, rgba(C_SUIT)); circle(hc[0], hc[1], 22, rgba(C_SKIN)); }
    if (holding) { drawHeld([800, 440], "lighter", 1.0, false); text(800, 520, "손에 무언가를 들었다", 13, "rgb(255,178,128)"); }
    let n = game.hands[1].length; if (game.committed[1] !== -1) n -= 1;
    for (let i = 0; i < n; i++) drawCard([452 + i * 14, 400 - i * 2, 34, 50], -1, false, false);
  }
  // 손에 든 물건: 팔 → 손바닥 → 물건 → 손가락
  function drawHeld(c, look, sc, mine) {
    if (mine) line(c[0] + 60, 840, c[0] + 22 * sc, c[1] + 34 * sc, rgba(C_SUIT), 40);
    else line(846, 380, c[0] + 10, c[1] + 26, rgba(C_SUIT), 26);
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(sc, sc);
    circle(10, 24, 17, rgba(dk(C_SKIN, 0.12)));
    if (look === "lighter") {
      rect(-17, -10, 34, 48, "rgb(184,184,191)"); srect(-17, -10, 34, 48, "rgb(77,77,82)", 2);
      poly([[-17, -10], [17, -10], [13, -40], [-21, -40]], "rgb(204,204,214)"); rect(-13, -36, 22, 22, "rgba(191,224,255,0.6)");
    } else { rect(-26, -14, 52, 40, "rgb(191,173,102)"); srect(-26, -14, 52, 40, "rgb(89,77,38)", 2); rect(-22, -10, 44, 10, "rgba(230,217,153,0.7)"); }
    for (let i = 0; i < 4; i++) ellipse(-14 + i * 9.5, 22 + Math.abs(i - 1.5) * 2.5, 6, 9, rgba(C_SKIN));
    ellipse(-22, 6, 6, 11, rgba(dk(C_SKIN, 0.06)));
    ctx.restore();
  }
  // 내 물건 (노예일 때): 반사경 라이터 · 빈 담뱃갑 — 마우스를 두면 시선이 물건에 (의심 게이지 ↑)
  function drawMyItems() {
    const looking = view.gaze === "obj";
    if (game.lost_tool.mirror[0]) text(MY_ITEMS.mirror[0], MY_ITEMS.mirror[1], "반사경 압수됨", 14, "rgba(255,255,255,0.45)", 500);
    else drawHeldSimple(MY_ITEMS.mirror, "lighter", "반사경");
    drawHeldSimple(MY_ITEMS.empty, "cigcase", "빈 물건");
    text(1080, 680, looking ? "물건을 쳐다보는 중 — 의심 ↑" : "물건을 쳐다보면 의심 게이지가 올라요", 13, looking ? "rgb(255,128,102)" : "rgba(255,255,255,0.45)", 500);
  }
  function drawHeldSimple(c, look, label) {
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1.2, 1.2);
    if (look === "lighter") { rect(-17, -10, 34, 48, "rgb(184,184,191)"); poly([[-17, -10], [17, -10], [13, -40], [-21, -40]], "rgb(204,204,214)"); rect(-13, -36, 22, 22, "rgba(191,224,255,0.6)"); }
    else { rect(-26, -14, 52, 40, "rgb(191,173,102)"); rect(-22, -10, 44, 10, "rgba(230,217,153,0.7)"); }
    ctx.restore();
    text(c[0], c[1] + 64, label, 13, "rgba(255,255,255,0.6)", 500);
    if (inItem(lastGameMouse, c) && view.gaze === "obj") ring(c[0], c[1] - 8, 62, 0, Math.PI * 2, "rgba(255,128,102,0.7)", 3);
  }
  function drawKingPrep() {
    const on = ["fake", "cover", "wrap"].filter((k) => game.defense[k]).map((k) => CheatRules.ACTION_NAMES[k]);
    if (on.length) text(640, 600, on.join(" · ") + " 준비됨 — 이제 카드를 고르세요", 16, "rgb(255,204,102)");
    else text(640, 600, "카드를 클릭해 내세요 · 고르는 동안 방어(바꿔치기·가리기·손으로 감싸기)", 14, "rgba(255,255,255,0.55)", 500);
  }
  function defenseMarks(r, seat) {
    if (seat !== game.king || game.revealed && seat !== 0) return;
    const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, mine = seat === 0;
    if (game.defense.cover && (mine || game.committed[game.king] !== -1)) { circle(cx, cy, 20, "rgb(179,26,26)"); ring(cx, cy, 15, 0, Math.PI * 2, "rgba(255,255,255,0.9)", 3); }
    if (game.defense.wrap && (mine || game.committed[game.king] !== -1)) { ellipse(cx - 30, cy + 10, 16, 26, rgba(C_SKIN)); ellipse(cx + 30, cy + 10, 16, 26, rgba(C_SKIN)); }
    if (mine && game.defense.fake && !game.revealed) text(cx, r[1] - 8, "바꿔치기", 13, "rgb(255,204,102)");
  }
  function drawHand() {
    const n = game.hands[0].length, can = myCardTurn();
    const skip = game.committed[0] !== -1 ? game.hands[0].indexOf(game.committed[0]) : -1;
    for (let i = 0; i < n; i++) { if (i === skip) continue; drawCard(handRect(i, n), game.hands[0][i], true, can && i === view.hover_index); }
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
    closeMini(false);
    const brain = new AiBrain(); brain.configure(opponentKind);
    game = new GambleMatch();
    game.set_time_limit($("chk-time").checked);
    applyAllow(brain);
    game._pending_brain = brain;
    turnNotes = []; lastReveal = {}; lastRoundEnd = {}; lastMatchEnd = {}; resultMode = "";
    for (const id of ["result", "help", "bet", "mini"]) $(id).hidden = true;
    clearToasts(); for (const k of Object.keys(cache)) delete cache[k];
    $("setup").hidden = false;
  }
  function setupStart() {
    if (!game || game.phase !== Phase.IDLE) return;
    const want = parseInt($("start-chips").value, 10);
    const chips = Math.max(CheatRules.START_CHIPS_MIN, Math.min(CheatRules.START_CHIPS_MAX, Number.isFinite(want) ? want : CheatRules.START_CHIPS));
    if (want !== chips) toast(`시작 칩은 ${CheatRules.START_CHIPS_MIN}~${CheatRules.START_CHIPS_MAX}개 — ${chips}개로 시작`, "info");
    $("start-chips").value = chips;
    game.setup(Math.floor(Date.now() % 1000000), null, game._pending_brain, chips);
    $("setup").hidden = true;
    game.start(); drain();
  }
  function showBet() {
    const max = game.max_bet(), cur = Math.min(Math.max(CheatRules.MIN_BET, parseInt($("bet-n").value, 10) || CheatRules.AI_BET), max);
    $("bet-n").max = max; $("bet-n").value = cur;
    $("bet-info").innerHTML = `${game.round_index + 1}판 — 당신은 <b>${meKing() ? "왕 (방어)" : "노예 (공격)"}</b><br>칩 나 <b>${game.chips[0]}</b> : <b>${game.chips[1]}</b> 상대 · 걸 수 있는 칩 1~${max}개<br>` +
      `이기면 ${meKing() ? "건 칩 × 1" : "건 칩 × 2"} 를 가져오고, 지면 상대가 ${meKing() ? "× 2" : "× 1"} 를 가져가요`;
    $("bet").hidden = false;
  }
  function placeBet() {
    if (!game || game.phase !== Phase.BET) return;
    const r = game.set_bet(parseInt($("bet-n").value, 10));
    if (!r.ok) { toast("걸 수 없어요 — " + r.why, "info"); return; }
    $("bet").hidden = true; drain();
  }
  function stepBet(d) { const max = game.max_bet(); $("bet-n").value = Math.max(1, Math.min(max, (parseInt($("bet-n").value, 10) || 1) + d)); }
  function toggleHelp() { $("help").hidden = !$("help").hidden; }
  function toggleOpts() { $("opts").hidden = !$("opts").hidden; if (!$("opts").hidden) syncOpts(); }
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
    GameLog.info("AI", { event: "allow_applied", off: CheatRules.AI_ACTIONS.filter(([k]) => oppAllow[k] === false).map(([k]) => k).join(",") || "none" });
  }
  const aiBrain = () => (game && (game.brains[1] || game._pending_brain));
  function setAllow(key, on) {
    oppAllow[key] = on; saveAllow();
    if (aiBrain()) aiBrain().set_allowed(key, on);
    toast(`상대 행동 '${(CheatRules.AI_ACTIONS.find((a) => a[0] === key) || [key, key])[1]}' ${on ? "켬" : "끔"}`, "info");
  }
  function setAllAllow(on) {
    for (const [key] of CheatRules.AI_ACTIONS) { oppAllow[key] = on; if (aiBrain()) aiBrain().set_allowed(key, on); }
    saveAllow(); syncOpts(); toast(on ? "상대 행동 모두 켬" : "상대 행동 모두 끔", "info");
  }
  function resultBtn() {
    if (!game) return;
    if (game.phase === Phase.MATCH_OVER) { newMatch(); return; }
    if (game.phase === Phase.REVEALED) {
      if (game.ask && meKing()) { answer("pass"); return; }
      $("result").hidden = true; game.next(); drain();
    }
  }
  function answer(choice) {
    if (!game || !game.ask || !meKing() || paused()) return;
    const r = game.answer_expose(choice);
    GameLog.info("VIEW", { event: "expose_answer", choice, ok: r.ok, hit: !!r.hit });
    if (!r.ok) toast("지금은 못 해요 — " + shortWhy("expose", r.why), "info");
    resultMode = ""; drain();
  }
  const overlayOpen = () => ["setup", "help", "result", "opts", "bet", "mini"].some((id) => !$(id).hidden);
  const paused = () => !$("help").hidden || !$("opts").hidden; // 규칙·상대 행동 창을 보는 동안 시간 멈춤

  // ───────────────────────── 미니게임 ─────────────────────────
  const ARROWS = { L: "←", U: "↑", D: "↓", R: "→" };
  function startAct(kind) {
    if (!game || paused()) return;
    const r = game.act(kind);
    if (!r.ok) { toast("지금은 못 해요 — " + shortWhy(kind, r.why), "info"); return; }
    if (r.minigame) openMini(kind, r.minigame);
    drain();
  }
  function openMini(kind, p) {
    const rng = Math.random;
    mini = { kind, p, t: 0, done: false };
    $("mini-title").textContent = CheatRules.ACTION_NAMES[kind] + " — 미니게임";
    const lvl = Math.round(game.difficulty(0) * 100);
    $("mini-timing").hidden = p.type !== "timing"; $("mini-sequence").hidden = p.type !== "sequence";
    if (p.type === "timing") {
      const half = p.zone / 2; mini.center = half + 0.05 + rng() * (1 - 2 * half - 0.1); mini.limit = 6.0; mini.pos = 0; mini.dir = 1;
      $("mini-zone").style.left = (mini.center - half) * 100 + "%"; $("mini-zone").style.width = p.zone * 100 + "%";
      $("mini-desc").textContent = `움직이는 막대를 초록 칸에서 멈추세요 (Space·클릭 · 한 번) · 난이도 ${lvl}%`;
    } else {
      const keys = Object.keys(ARROWS); mini.seq = []; for (let i = 0; i < p.length; i++) mini.seq.push(keys[Math.floor(rng() * 4)]);
      mini.i = 0; mini.limit = p.seconds;
      $("mini-desc").textContent = `화살표를 차례로 누르세요 (키보드 ←↑↓→ · 아래 버튼) · ${p.seconds}초 · 난이도 ${lvl}%`;
      renderSeq();
    }
    $("mini").hidden = false;
    GameLog.info("MINI", { event: "open", kind, params: p, difficulty: lvl });
  }
  function renderSeq() { $("mini-seq").innerHTML = mini.seq.map((k, i) => `<span class="${i < mini.i ? "done" : i === mini.i ? "now" : ""}">${ARROWS[k]}</span>`).join(""); }
  function tickMini(dt) {
    if (!mini || mini.done) return;
    mini.t += dt;
    $("mini-time-fill").style.width = Math.max(0, 1 - mini.t / mini.limit) * 100 + "%";
    if (mini.p.type === "timing") {
      mini.pos += mini.dir * mini.p.speed * dt;
      if (mini.pos >= 1) { mini.pos = 2 - mini.pos; mini.dir = -1; } else if (mini.pos <= 0) { mini.pos = -mini.pos; mini.dir = 1; }
      $("mini-marker").style.left = mini.pos * 100 + "%";
    }
    if (mini.t >= mini.limit) finishMini(false, "시간 초과");
  }
  function miniStop() {
    if (!mini || mini.done || mini.p.type !== "timing") return;
    const ok = Math.abs(mini.pos - mini.center) <= mini.p.zone / 2;
    finishMini(ok, ok ? "" : "칸을 벗어남");
  }
  function miniArrow(k) {
    if (!mini || mini.done || mini.p.type !== "sequence") return;
    if (mini.seq[mini.i] !== k) { finishMini(false, "틀린 화살표"); return; }
    mini.i += 1; renderSeq();
    if (mini.i >= mini.seq.length) finishMini(true, "");
  }
  function finishMini(ok, why) {
    if (!mini || mini.done) return;
    mini.done = true;
    GameLog.info("MINI", { event: "finish", kind: mini.kind, success: ok, why, t: +mini.t.toFixed(2) });
    game.finish_act(ok);
    const kind = mini.kind;
    setTimeout(() => closeMini(true), 250);
    if (!ok) toast(`${CheatRules.ACTION_NAMES[kind]} 실패 — ${why} · 의심 게이지 ↑↑`, "bad");
    drain();
  }
  function closeMini(fromFinish) { if (!fromFinish && mini && !mini.done && game && game.pending) game.finish_act(false); mini = null; $("mini").hidden = true; }

  // ───────────────────────── 입력 ─────────────────────────
  function stagePoint(e) { const r = $("stage").getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  window.addEventListener("pointermove", (e) => { mouse = stagePoint(e); overUi = !!(e.target && e.target.closest && e.target.closest(".ui")); });
  canvas.addEventListener("pointerdown", (e) => {
    if (!game || e.button !== 0 || overlayOpen()) return;
    const p = stagePoint(e); mouse = p; overUi = false; lastGameMouse = p;
    if (myCardTurn()) { const idx = cardAt(p); if (idx >= 0) { const r = game.commit(game.hands[0][idx]); if (!r.ok) toast("지금은 못 내요 — " + shortWhy("commit", r.why), "info"); drain(); } }
  });
  window.addEventListener("keydown", (e) => {
    if (!game || e.repeat) return;
    const k = e.code;
    if (!$("mini").hidden && mini) {
      if (k === "Space") { miniStop(); e.preventDefault(); return; }
      const arrow = { ArrowLeft: "L", ArrowUp: "U", ArrowDown: "D", ArrowRight: "R" }[k];
      if (arrow) { miniArrow(arrow); e.preventDefault(); }
      return;
    }
    if (k === "KeyH" || (k === "Escape" && !$("help").hidden)) { toggleHelp(); return; }
    if (k === "KeyO" || (k === "Escape" && !$("opts").hidden)) { toggleOpts(); return; }
    if (k === "Enter" || k === "NumpadEnter" || k === "KeyN") {
      if (!$("setup").hidden) setupStart(); else if (!$("bet").hidden) placeBet(); else if (!$("result").hidden) resultBtn();
      e.preventDefault(); return;
    }
    if (!$("result").hidden && game.ask && meKing()) { const c = { Digit1: "mirror", Digit2: "acc", Digit3: "detector" }[k]; if (c) answer(c); return; }
    if (overlayOpen()) return;
    const map = { KeyX: "fake", KeyC: "cover", KeyZ: "wrap", KeyS: "mirror", KeyA: "acc", KeyE: "empty", KeyD: "idle", KeyF: "attention" };
    if (map[k]) act(map[k]);
  });
  function act(id) {
    if (!game || paused()) return;
    if (CheatRules.KING_DEFENSES.includes(id)) { const r = game.defend(id); if (!r.ok) toast("지금은 못 해요 — " + shortWhy(id, r.why), "info"); drain(); return; }
    startAct(id);
  }
  function shortWhy(id, code) {
    const m = {
      not_slave: "노예일 때만", not_king: "왕일 때만", king_choosing_only: "상대(왕)가 고르는 중에만", choosing_only: "카드를 고르는 중에만",
      busy: "미니게임 중", done: "이번 턴에 이미 함", gauge_full: "의심 게이지가 다 참", mirror_lost: "반사경 압수됨", acc_lost: "협력자가 떠남",
      no_uses: "매치에 1번 — 이미 씀", after_result: "결과를 본 뒤에", not_your_turn: "내 차례가 아님", attention_used: "",
    };
    if (code === "attention_used") { const b = game.attention_block_now() * CheatRules.ATTENTION_EVERY_ROUNDS; return `${b + 1}~${b + CheatRules.ATTENTION_EVERY_ROUNDS}판엔 썼음 — ${game.attention_next_round()}판부터 다시`; }
    return m[code] !== undefined ? m[code] : code;
  }

  // ───────────────────────── 알림 ─────────────────────────
  function toast(msg, kind = "info") {
    const el = document.createElement("div"); el.className = "toast " + kind; el.textContent = msg;
    $("toasts").prepend(el); toasts.push({ el, age: 0 });
    while (toasts.length > TOAST_MAX) toasts.shift().el.remove();
  }
  function updateToasts(dt) {
    for (let i = toasts.length - 1; i >= 0; i--) {
      const t = toasts[i]; t.age += dt; const left = TOAST_SECONDS - t.age;
      if (left <= 0) { t.el.remove(); toasts.splice(i, 1); continue; }
      t.el.style.opacity = String(Math.max(0, Math.min(1, left / 0.5)));
    }
  }
  function clearToasts() { for (const t of toasts) t.el.remove(); toasts.length = 0; }

  // ───────────────────────── 이벤트 → 알림·결과 ─────────────────────────
  function drain() {
    if (!game) return;
    for (const ev of game.pop_events()) render(ev);
    if (game.phase === Phase.MATCH_OVER && resultMode !== "match") showResult("match");
    else if (game.phase === Phase.REVEALED && resultMode === "") showResult("turn");
    else if (game.phase === Phase.BET && $("bet").hidden && !game.brains[0]) showBet();
  }
  function render(ev) {
    const me = ev.seat === 0, name = (k) => CheatRules.ACTION_NAMES[k];
    switch (ev.type) {
      case "round_start": toast(`${ev.round + 1}판 — 당신은 ${ev.king === 0 ? "왕 (방어)" : "노예 (공격)"}`, "info"); break;
      case "turn_start": turnNotes = []; lastReveal = {}; lastRoundEnd = {}; resultMode = ""; if (ev.replay) toast("이번 턴 무효 — 둘 다 다시 고르세요", "warn"); break;
      case "defense": if (me) toast(`${name(ev.kind)} 준비`, "good"); break; // 상대(AI) 방어는 결과에서
      case "signal": if (!me) { toast(CheatRules.LOOK_TEXT[ev.look], "warn"); turnNotes.push("본 것: " + CheatRules.LOOK_TEXT[ev.look]); } break;
      case "attention":
        if (me) toast("시선 끌기 — 4초 동안 상대가 못 봄 · 그동안 속임수는 미니게임 없이 확실", "good");
        else { toast(CheatRules.LOOK_TEXT.attention, "warn"); turnNotes.push("본 것: 상대가 술잔을 쏟았다 (4초 못 봄)"); }
        break;
      case "act_result":
        if (me && ev.success) toast(ev.hidden ? `${name(ev.kind)} — 시선 끌기 중이라 확실 · 안 보임` : CheatRules.CHEATS.includes(ev.kind) ? `${name(ev.kind)} 성공 — 상대가 내면 카드가 보임` : `${name(ev.kind)} — 미끼 성공`, "good");
        break;
      case "info": if (me) { const c = RankCards.CARD_NAMES[ev.card]; toast(`${ev.source === "mirror" ? "반사경" : "협력자 신호"}: 상대 카드 = ${c}`, "good"); turnNotes.push(`${ev.source === "mirror" ? "반사경" : "협력자"}로 본 카드: ${c}`); } break;
      case "info_blocked": if (me) { const msg = ev.by === "cover" ? "상대가 가렸다 — 반사경이 안 통함" : "상대가 손으로 감쌌다 — 협력자가 안 통함"; toast(msg, "warn"); turnNotes.push(msg); } break;
      case "gauge_full": toast(me ? "의심 게이지가 다 찼다 — 속임수·미끼·시선 끌기 못 함" : "상대 의심 게이지가 다 찼다 — 이제 속임수를 못 함", me ? "bad" : "good"); break;
      case "timeout": toast(`${me ? "내" : "상대"} 시간 초과 — 아무 카드나 냈다`, me ? "bad" : "info"); break;
      case "expose": renderExpose(ev); break;
      case "expose_pass": if (ev.by !== 0) turnNotes.push("상대는 결과를 보고 넘어갔다"); break;
      case "turn_summary": noteSummary(ev); break;
      case "reveal": lastReveal = ev; break;
      case "round_end": lastRoundEnd = ev; break;
      case "match_end": lastMatchEnd = ev; break;
    }
  }
  function renderExpose(ev) {
    const what = ev.choice === "detector" ? "거짓말탐지기" : ev.choice === "mirror" ? "반사경 밝혀내기" : "협력자 밝혀내기";
    const lost = (ev.caught || []).map((c) => (c === "mirror" ? "반사경 압수" : "협력자 떠남")).join(" · ");
    let msg, tone;
    if (ev.by === 0) { msg = ev.hit ? `${what} 적중! ${lost}${ev.king_won ? " · 이긴 결과는 그대로" : " · 이 결과 무효"}` : `${what} — 헛짚음 · 결과 그대로`; tone = ev.hit ? "good" : "bad"; }
    else { msg = ev.hit ? `들켰다! 상대의 ${what} — ${lost}${ev.king_won ? " · 상대가 이긴 결과는 그대로" : " · 이 결과 무효"}` : `상대 ${what} 헛짚음 — 결과 그대로`; tone = ev.hit ? "bad" : "good"; }
    toast(msg, tone); turnNotes.push(msg);
  }
  function noteSummary(ev) {
    if (ev.slave === 0) return; // 내가 노예면 내가 한 걸 앎
    const used = CheatRules.CHEATS.filter((c) => ev.cheated[c]).map((c) => CheatRules.ACTION_NAMES[c]);
    const baits = CheatRules.BAITS.filter((c) => ev.done[c]).map((c) => CheatRules.ACTION_NAMES[c]);
    if (used.length) turnNotes.push(`상대는 ${used.join("·")}${ev.info.source ? " — 카드를 봤다" : ev.info.blocked ? " — 내 방어에 막혔다" : ""}`);
    if (baits.length) turnNotes.push(`미끼였던 것: ${baits.join("·")}`);
    if (!used.length && !baits.length) turnNotes.push("상대는 이번 턴 속임수를 안 썼다");
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function showResult(mode) {
    resultMode = mode; clearToasts();
    const title = $("result-title"), lines = [];
    let asking = false;
    if (mode === "match") {
      const w = lastMatchEnd.winner !== undefined ? lastMatchEnd.winner : game.winner, reason = lastMatchEnd.reason || game.end_reason;
      title.textContent = w === 0 ? "매치 승리!" : w === 1 ? "매치 패배" : "무승부";
      title.style.color = w === 0 ? "#7dff8a" : w === 1 ? "#ff6b5e" : "#fff";
      lines.push(`<div class="cards">칩 나 ${game.chips[0]} : ${game.chips[1]} 상대 ${reason === "CHIPS" ? "(상대 칩 소진)" : `(${CheatRules.MAX_ROUNDS}판 끝)`}</div>`);
      lines.push(`<div class="line">${game.round_index + 1}판 · 들킨 횟수 — 나 ${game.strikes[0]}번 · 상대 ${game.strikes[1]}번</div>`);
      $("btn-result").textContent = "새 매치 ▶";
    } else {
      const r = lastReveal.result || 0, cards = lastReveal.cards || [-1, -1], nm = (c) => (c < 0 ? "?" : RankCards.CARD_NAMES[c]);
      asking = game.ask && meKing();
      title.textContent = game.void_next ? "결과 무효!" : r > 0 ? "이겼다!" : r < 0 ? "졌다" : "비김";
      title.style.color = game.void_next ? (meKing() ? "#7dff8a" : "#ff6b5e") : r > 0 ? "#7dff8a" : r < 0 ? "#ff6b5e" : "#d9d9d9";
      lines.push(`<div class="cards">나 <b>${nm(cards[0])}</b> &nbsp;vs&nbsp; 상대 <b>${nm(cards[1])}</b></div>`);
      if (game.void_next) lines.push('<div class="line">속임수가 밝혀져 이 결과는 무효 — 칩 없이 같은 턴을 다시 (낸 카드는 손으로)</div>');
      else if (asking) {
        const w = r > 0 ? 0 : 1, amt = r !== 0 ? Math.min(game.bet * RankCards.WIN_POINTS[game.sides[w]], game.chips[1 - w]) : 0;
        lines.push(`<div class="line">${r !== 0 ? `이 결과면 ${w === 0 ? "내가" : "상대가"} 칩 +${amt}` : "비김 — 같은 판, 남은 카드로 다음 턴"} · 고르면 확정</div>`);
        const seen = [];
        if (game.seen.includes("object")) seen.push("물건을 들었다");
        if (game.seen.includes("signal")) seen.push("딴 데로 손짓했다");
        if (game.attention_seen) seen.push("술잔을 쏟았다(4초 못 봄)");
        const L = (k) => game.exp_left[k][0];
        lines.push(`<div class="ask"><b>속임수를 밝힐까요?</b> <span class="muted">(이번 턴 상대: ${seen.length ? seen.join(" · ") : "수상한 모습 못 봄"})</span>` +
          `<div class="ask-sub">반사경·협력자 밝혀내기 = 그 속임수를 썼으면 걸림 (각각 매치 ${L("mirror")}·${L("acc")}번 남음) · 거짓말탐지기 = 무엇이든 썼으면 확실히 (${L("detector")}번 남음) · 미끼였으면 헛짚음<br>` +
          `걸리면 ${r > 0 ? "압수만 (<b>이긴 결과는 그대로</b>)" : "압수 + <b>이 결과 무효</b>(같은 턴 다시)"}</div></div>`);
      } else if (lastRoundEnd.winner !== undefined) {
        lines.push(`<div class="line">${lastRoundEnd.winner === 0 ? "내가" : "상대가"} 칩 +${lastRoundEnd.amount} (건 ${game.bet} × ${lastRoundEnd.mult}) → 칩 <b>${lastRoundEnd.chips[0]} : ${lastRoundEnd.chips[1]}</b></div>`);
      } else lines.push('<div class="line">같은 판, 남은 카드로 다음 턴</div>');
      for (const n of turnNotes) lines.push(`<div class="line">${esc(n)}</div>`);
      $("btn-result").textContent = game.void_next ? "다시 고르기 ▶" : game.round_over ? "다음 판 ▶" : "다음 턴 ▶";
    }
    $("ask-row").hidden = !asking; $("btn-result").hidden = asking;
    if (asking) for (const k of ["mirror", "acc", "detector"]) { const b = $("btn-exp-" + k); b.disabled = game.why_not(0, "expose", k) !== ""; }
    $("result-lines").innerHTML = lines.join("");
    $("result").hidden = false;
  }

  // ───────────────────────── 매 프레임 표시 ─────────────────────────
  function setText(id, s) { if (cache[id] !== s) { cache[id] = s; $(id).textContent = s; } }
  function setHTML(id, s) { if (cache["h:" + id] !== s) { cache["h:" + id] = s; $(id).innerHTML = s; } }
  function refresh() {
    const ph = game.phase, king = meKing();
    const role = ph === Phase.IDLE ? "-" : king ? '<span class="role-king">왕 (방어)</span>' : '<span class="role-slave">노예 (공격)</span>';
    setHTML("score", `<div class="opp">${ph === Phase.IDLE ? "준비" : `${game.round_index + 1}판`} · 상대: ${OPP_NAMES[opponentKind]}</div>` +
      `<div class="big">칩 ${game.chips[0]} : ${game.chips[1]}</div><div>당신: ${role}${game.bet ? ` · 이번 판 <b>${game.bet}</b>칩` : ""}</div>`);
    let title = "", sub = "", myMove = false;
    if (ph === Phase.IDLE) title = "시작 칩을 정하고 시작하세요";
    else if (ph === Phase.BET) title = "이번 판에 걸 칩을 정하세요";
    else if (ph === Phase.KING_TURN && king) { title = "내 차례 — 카드를 골라 내세요"; sub = "고르는 동안 바꿔치기(X)·가리기(C)·손으로 감싸기(Z) · 상대의 수상한 모습을 보세요"; myMove = true; }
    else if (ph === Phase.KING_TURN) { title = "상대(왕)가 고르는 중 — 지금 속임수!"; sub = game.attention_on() ? `시선 끌기 중 ${Math.max(0, game.attention_until - game.t).toFixed(1)}초 — 속임수가 확실·안 보임` : "반사경(S)·협력자(A) = 미니게임 · 미끼 빈 물건(E)·딴짓(D) · 시선 끌기(F)"; myMove = true; }
    else if (ph === Phase.SLAVE_TURN && king) { title = "상대가 고르는 중…"; sub = "결과를 본 뒤 밝혀내기·거짓말탐지기를 쓸 수 있어요"; }
    else if (ph === Phase.SLAVE_TURN) { title = "내 차례 — 카드를 내세요"; sub = game.info.source ? `알아낸 상대 카드: ${RankCards.CARD_NAMES[game.info.card]}` : game.pending ? "미니게임을 끝내면 낼 수 있어요" : "상대 카드를 모름"; myMove = true; }
    else if (ph === Phase.REVEALED && game.ask && king) { title = "결과를 봤다 — 속임수를 밝힐까요?"; sub = "1 반사경 · 2 협력자 · 3 거짓말탐지기 · Enter 넘어가기"; myMove = true; }
    else if (ph === Phase.REVEALED) title = "공개!";
    else if (ph === Phase.MATCH_OVER) title = "매치 끝";
    setText("title", title); setText("sub", sub);
    $("title").classList.toggle("mine", myMove);
    const active = ph === Phase.KING_TURN || ph === Phase.SLAVE_TURN, untimed = !game.time_limit && active;
    const left = active && game.time_limit ? game.time_left() : 1, total = active && game.time_limit ? game.limit : 1;
    $("timer-fill").style.width = (active ? Math.max(0, Math.min(1, left / total)) * 100 : 0) + "%";
    const fill = myMove && !untimed ? (left < 5 ? "hurry" : "mine") : myMove ? "mine" : "theirs";
    if (cache.fill !== fill) { cache.fill = fill; $("timer-fill").className = fill; }
    setText("timer-text", untimed ? "제한 없음" : active ? left.toFixed(1) + "초" : "");
    refreshSuspect(ph, king);
    refreshActions(ph, king);
  }
  function refreshSuspect(ph, king) {
    if (ph === Phase.IDLE) { setText("sus-title", "의심 게이지"); setText("lamp-label", ""); setText("sus-lines", ""); $("call-fill").style.width = "0%"; return; }
    const s = game.slave, g = game.gauge[s], full = g >= CheatRules.GAUGE_MAX;
    setText("sus-title", king ? "상대 의심 게이지" : "내 의심 게이지");
    $("sus-title").style.color = king ? "var(--king)" : "var(--slave)";
    $("call-fill").style.width = g + "%";
    const lamp = full ? "on" : ""; if (cache.lamp !== lamp) { cache.lamp = lamp; $("lamp").className = lamp; }
    setText("lamp-label", full ? "가득 — 속임수·미끼·시선 끌기 못 함" : `${Math.round(g)} / 100 · 미니게임 난이도 ${Math.round(game.difficulty(s) * 100)}%`);
    const k = game.king, seen = [];
    if (game.seen.includes("object")) seen.push("물건"); if (game.seen.includes("signal")) seen.push("손짓"); if (game.attention_seen) seen.push("술잔");
    const tools = `왕 결과 뒤: 반사경 ${game.exp_left.mirror[k]} · 협력자 ${game.exp_left.acc[k]} · 탐지기 ${game.exp_left.detector[k]}`;
    const defs = `왕 방어: 바꿔치기 ${game.def_left.fake[k]} · 가리기 ${game.def_left.cover[k]} · 감싸기 ${game.def_left.wrap[k]}`;
    const lost = [game.lost_tool.mirror[s] ? "반사경 압수됨" : "", game.lost_tool.acc[s] ? "협력자 떠남" : ""].filter(Boolean).join(" · ");
    setText("sus-lines", `${king ? "이번 턴 본 것" : "상대가 본 것"}: ${seen.length ? seen.join(" · ") : "없음"}\n${tools}\n${defs}${lost ? "\n" + lost : ""}`);
  }
  function subText(id, desc) {
    if (CheatRules.KING_DEFENSES.includes(id)) return game.defense[id] ? "준비됨" : `${desc}`;
    if (id === "attention") return `${desc} · 세 판마다 1번`;
    return desc;
  }
  function refreshActions(ph, king) {
    const role = king ? "king" : "slave";
    setText("act-head", ph === Phase.IDLE || ph === Phase.BET ? "내 행동" : king ? "내 행동 — 왕 (방어)" : "내 행동 — 노예 (공격)");
    $("act-head").style.color = ph === Phase.IDLE ? "" : king ? "var(--king)" : "var(--slave)";
    setText("act-hint", king ? "카드를 고르는 동안 · 매치에 각각 1번" : "상대가 카드를 고르는 동안 · 속임수는 미니게임");
    for (const [id, r, , , desc] of ACTIONS) {
      const e = actionEls[id], show = r === role && ph === Phase.KING_TURN;
      if (e.btn.hidden === show) e.btn.hidden = !show;
      if (!show) continue;
      const why = game.why_not(0, id);
      e.btn.disabled = why !== "";
      e.btn.classList.toggle("on", !!game.defense[id] || (id === "attention" && game.slave === 0 && game.attention_on()));
      const sub = why === "" ? subText(id, desc) : shortWhy(id, why);
      if (e.sub.textContent !== sub) e.sub.textContent = sub;
    }
  }

  // ───────────────────────── 시작 ─────────────────────────
  function build() {
    $("rules-setup").innerHTML = RULES_HTML; $("rules-help").innerHTML = RULES_HTML;
    $("setup-note").textContent = `칩은 게임 점수예요 (실제 돈과 무관) · 키: 왕 X·C·Z / 노예 S·A·E·D·F / 미니게임 Space·화살표 · 결과 1·2·3·Enter`;
    $("start-chips").min = CheatRules.START_CHIPS_MIN; $("start-chips").max = CheatRules.START_CHIPS_MAX; $("start-chips").value = CheatRules.START_CHIPS;
    const list = $("act-list");
    for (const [id, role, name, key] of ACTIONS) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "act " + role; b.id = "act-" + id; b.hidden = true;
      b.innerHTML = `<span class="name">${name}</span><span class="sub"></span><span class="key">${key}</span>`;
      b.addEventListener("click", () => act(id));
      list.appendChild(b); actionEls[id] = { btn: b, sub: b.querySelector(".sub") };
    }
    $("btn-new").addEventListener("click", () => { opponentKind = $("opp").value; newMatch(); });
    $("chk-time").addEventListener("change", () => { if (!game) return; game.set_time_limit($("chk-time").checked); toast($("chk-time").checked ? "턴 시간 제한 켬 — 차례마다 30초" : "턴 시간 제한 끔", "info"); });
    $("btn-help").addEventListener("click", toggleHelp); $("btn-help-close").addEventListener("click", toggleHelp);
    $("btn-opts").addEventListener("click", toggleOpts); $("btn-opts-close").addEventListener("click", toggleOpts);
    $("btn-opts-all").addEventListener("click", () => setAllAllow(true)); $("btn-opts-none").addEventListener("click", () => setAllAllow(false));
    buildOpts();
    $("btn-start").addEventListener("click", setupStart);
    $("btn-result").addEventListener("click", resultBtn);
    for (const k of ["mirror", "acc", "detector", "pass"]) $("btn-exp-" + k).addEventListener("click", () => answer(k));
    $("btn-bet").addEventListener("click", placeBet);
    $("bet-minus").addEventListener("click", () => stepBet(-1)); $("bet-plus").addEventListener("click", () => stepBet(1));
    $("bet-max").addEventListener("click", () => { $("bet-n").value = game.max_bet(); });
    $("mini-stop").addEventListener("click", miniStop);
    for (const b of document.querySelectorAll("#mini-pad [data-arrow]")) b.addEventListener("click", () => miniArrow(b.dataset.arrow));
    window.addEventListener("resize", fit); fit();
  }
  function fit() {
    const availW = Math.max(200, window.innerWidth - 32), availH = Math.max(150, window.innerHeight - 24);
    const s = Math.min(availW / W, availH / H);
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
      if (!ui) lastGameMouse = mouse;
      view.gaze = ui ? "" : gazeAt(mouse);
      view.hover_index = myCardTurn() && !ui ? cardAt(mouse) : -1;
      if (!paused()) { for (let i = 0; i < speed; i++) { game.tick(dt, view.gaze); tickMini(dt); } }
      drain();
      const spot = $("spot"); spot.hidden = !$("chk-spot").checked || !$("setup").hidden;
      if (!spot.hidden) spot.style.background = `radial-gradient(circle at ${lastGameMouse[0]}px ${lastGameMouse[1]}px, rgba(0,0,0,0) 115px, rgba(0,0,0,0.62) 210px)`;
      refresh(); drawTable();
    }
    requestAnimationFrame(frame);
  }
  // 시험용 손잡이 (Playwright)
  window.__gm = { get game() { return game; }, get view() { return view; }, get mini() { return mini; }, newMatch, setupStart, placeBet, act, answer, miniStop, miniArrow, toggleOpts,
    get oppAllow() { return oppAllow; }, setSpeed(n) { speed = Math.max(1, Math.min(16, Math.floor(n))); } };
  build(); newMatch();
  GameLog.info("WEB", { event: "ready", version: "v0.16.0-web.1", start_chips: CheatRules.START_CHIPS, min_chips: CheatRules.START_CHIPS_MIN });
  requestAnimationFrame(frame);
})();
