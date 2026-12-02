// VERSION: v0.17.0-web.1 — 2026-12-02 — 게이지·미니게임 창 없앰 · 노예 물건 왼쪽·오른쪽 둘(반사경 넣기·빼기·옮기기 · 만지는 척) · 상대 물건 둘(만진 쪽에 손·'만졌다!') ·
//   결과 창 = 협력자·왼쪽 물건·오른쪽 물건 밝혀내기·거짓말탐지기·넘어가기 · 준비에 반사경 처음 자리 · 의심 칸 = 이번 턴 본 것·남은 도구
// 이전 VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조 화면: 칩 매치·판 걸기·미니게임·의심 게이지 (그 전 이력은 CHANGELOG)
// 규칙은 core.js(GambleCore) 에만. 시험용으로 window.__gm 에 지금 매치를 보여 줌. 연구·교육용 데모 — 실제 돈과 관계없음 (칩은 게임 점수).
(function () {
  "use strict";
  const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase } = window.GambleCore;
  const W = 1280, H = 800;
  const FONT = '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "WenQuanYi Zen Hei", sans-serif';
  const MAX_DT = 0.1;
  const SN = CheatRules.SIDE_NAMES;

  // ───────────────────────── 좌표 ─────────────────────────
  const HAND_Y = 728, HAND_CARD = [92, 128], HAND_GAP = 106;
  const HEAD = [640, 196], HEAD_R = 62, EYE_L = [615, 190], EYE_R = [665, 190];
  const OPP_CARD = [640, 350], MY_CARD = [640, 560], SEEN_CARD = [760, 350];
  const MY_ITEMS = { left: [420, 560], right: [950, 560] };  // 내 물건 (노예일 때) — 손패(398~914, 664 아래)와 안 겹치게
  const OPP_ITEMS = { left: [455, 505], right: [825, 505] }; // 상대 물건 (상대가 노예일 때 — 화면 기준 왼쪽·오른쪽)
  const C_SKIN = [0.86, 0.72, 0.60], C_HAIR = [0.16, 0.12, 0.10], C_SUIT = [0.13, 0.14, 0.20], C_SHIRT = [0.85, 0.84, 0.80];
  const C_FELT = [0.11, 0.33, 0.22], C_WOOD = [0.36, 0.22, 0.12];

  // 행동 버튼: [id, 역할, 이름, 단축키, 짧은 설명]
  const ACTIONS = [
    ["fake", "king", "바꿔치기", "X", "엿보면 가짜 카드가 보임 · 매치 1번"],
    ["cover", "king", "가리기", "C", "반사경이 안 통함 · 매치 1번"],
    ["wrap", "king", "손으로 감싸기", "Z", "협력자가 안 통함 · 매치 1번"],
    ["touch_left", "slave", "왼쪽 물건 만지는 척", "Q", ""],
    ["touch_right", "slave", "오른쪽 물건 만지는 척", "E", ""],
    ["mirror_left", "slave", "왼쪽에 반사경", "1", ""],
    ["mirror_right", "slave", "오른쪽에 반사경", "3", ""],
    ["acc", "slave", "협력자 사용하기", "A", "왕이 내면 카드 신호"],
    ["idle", "slave", "딴짓하기 (미끼)", "D", "왕 눈엔 협력자 손짓과 같아 보임"],
    ["attention", "slave", "시선 끌기", "F", "4초간 내 행동이 안 보임"],
  ];
  const OPP_NAMES = { cheater: "손버릇 나쁜 딜러", watcher: "눈이 매서운 노인", gambler: "대담한 도박꾼" };
  const RULES_HTML =
    '<h3>매치</h3>칩을 걸고 하는 매치 — 시작 칩 <b>최소 6개</b>(상대도 같은 수). 판마다 걸 칩을 정하고, 이긴 쪽이 <b>건 칩 × 1</b>(왕 측) · <b>× 2</b>(노예 측)를 가져감. <b>상대 칩이 다 떨어지면 끝</b><br>' +
    '카드: 왕 &gt; 시민 &gt; 암살자 &gt; 왕 · 한 턴 = <span class="k">왕</span>이 고름 → <span class="s">노예</span>가 고름 → 공개<br><br>' +
    '<span class="k">왕 — 카드를 고르는 중</span> 바꿔치기(엿봐도 가짜 카드) · 가리기(반사경 안 통함) · 손으로 감싸기(협력자 안 통함) — <b>매치에 각각 1번</b><br>' +
    '<span class="k">왕 — 결과를 본 뒤</span> 밝혀내기 — <b>협력자 / 왼쪽 물건 / 오른쪽 물건</b> 중 하나(각각 매치 1번): 협력자는 그 턴에 썼으면, 물건은 반사경이 들었으면 걸림 · <b>거짓말탐지기</b>(매치 1번 — 그 턴 속임수를 썼으면 확실히) · 걸리면 반사경 압수/협력자 떠남 + <b>그 결과 무효</b>(왕이 이긴 결과면 그대로)<br>' +
    '<span class="s">노예 — 왕이 고르는 중</span> 물건이 <b>왼쪽·오른쪽 둘</b> — 반사경(하나)을 <b>넣거나 빼거나 옮기기</b> · 물건을 <b>만지는 척</b>: 반사경이 든 쪽이면 왕이 낸 카드가 보임, 빈 쪽이면 미끼 · 왕 눈엔 넣고 빼기도 만지기도 \'그 쪽 물건을 만짐\'으로 똑같이 보임<br>' +
    '&nbsp;&nbsp;협력자 사용하기(왕 카드 신호) · 딴짓하기(미끼 — 왕 눈엔 협력자 손짓과 같음) · <b>시선 끌기</b>(세 판마다 1번 — 4초 동안 내 행동이 안 보임) · 각 행동은 턴마다 1번<br>' +
    '<span class="muted">설정 \'상대 행동\'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 칩은 게임 점수이며 실제 돈과 무관</span>';
  const TOAST_SECONDS = 2.8, TOAST_MAX = 3;

  // ───────────────────────── 상태 ─────────────────────────
  const $ = (id) => document.getElementById(id);
  const canvas = $("table"), ctx = canvas.getContext("2d");
  let game = null, opponentKind = "cheater";
  const ALLOW_KEY = "gamble.oppAllow17";
  let oppAllow = {};
  try { oppAllow = JSON.parse(localStorage.getItem(ALLOW_KEY) || "{}") || {}; } catch (e) { oppAllow = {}; }
  let mouse = [640, 400], lastGameMouse = [640, 400], overUi = false, clock = 0, speed = 1;
  const view = { hover_index: -1 };
  let turnNotes = [], lastReveal = {}, lastRoundEnd = {}, lastMatchEnd = {}, resultMode = "";
  const toasts = [], actionEls = {}, cache = {};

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
  const inItem = (p, c) => Math.abs(p[0] - c[0]) <= 50 && Math.abs(p[1] - (c[1] - 10)) <= 62;

  // ───────────────────────── 화면 상태 도우미 ─────────────────────────
  const meKing = () => game.king === 0;
  const myCardTurn = () => (game.phase === Phase.KING_TURN || game.phase === Phase.SLAVE_TURN) && game.why_not(0, "commit") === "";
  const slaveShown = (seat) => game.slave === seat && game.phase !== Phase.BET && game.phase !== Phase.IDLE && game.phase !== Phase.MATCH_OVER;
  function handRect(i, n) {
    const cx = 640 + (i - (n - 1) / 2) * HAND_GAP, lift = i === view.hover_index ? 16 : 0;
    return [cx - HAND_CARD[0] / 2, HAND_Y - HAND_CARD[1] / 2 - lift, HAND_CARD[0], HAND_CARD[1]];
  }
  function cardAt(p) { const n = game.hands[0].length; for (let i = 0; i < n; i++) if (inRect(p, handRect(i, n))) return i; return -1; }
  function itemAt(p) { if (!game || !slaveShown(0)) return ""; for (const sd of CheatRules.SIDES) if (inItem(p, MY_ITEMS[sd])) return sd; return ""; }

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
    if (game.committed[1] !== -1) { const r = cardRect(OPP_CARD, [70, 100]); drawCard(r, game.committed[1], game.revealed, false); defenseMarks(r, 1); }
    if (game.committed[0] !== -1) { const r = cardRect(MY_CARD, [70, 100]); drawCard(r, game.committed[0], true, false); defenseMarks(r, 0); if (!game.revealed) text(r[0] + r[2] + 52, r[1] + r[3] / 2 + 5, "← 내 카드", 13, "rgba(255,255,255,0.6)", 500); }
    if (game.slave === 0 && game.info.source && !game.revealed) {
      const r = cardRect(SEEN_CARD, [62, 88]);
      rect(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8, "rgba(77,230,255,0.35)"); drawCard(r, game.info.card, true, false);
      text(r[0] + r[2] / 2, r[1] - 8, game.info.source === "mirror" ? "반사경으로 본 카드" : "협력자 신호", 14, "rgb(128,242,255)");
    }
    if (game.king === 0 && game.phase === Phase.KING_TURN && game.committed[0] === -1) drawKingPrep();
    if (slaveShown(0)) drawMyItems();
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
    line(EYE_L[0] - 14, EYE_L[1] - 17, EYE_L[0] + 12, EYE_L[1] - 17, rgba(C_HAIR), 4);
    line(EYE_R[0] - 12, EYE_R[1] - 17, EYE_R[0] + 14, EYE_R[1] - 17, rgba(C_HAIR), 4);
    line(h[0] - 16, h[1] + 36, h[0] + 16, h[1] + 36, "rgb(115,51,51)", 3);
    if (game.slave === 1 && game.phase === Phase.KING_TURN && game.attention_on()) {
      rect(h[0] - 52, h[1] - 26, 104, 30, rgba(C_HAIR));
      text(h[0], h[1] + 100, "술잔을 쏟았다 — 상대가 안 보임", 16, "rgb(255,178,128)");
    } else if (game.slave === 1 && game.seen.includes("signal") && !game.revealed) { // 협력자·딴짓 = 손짓
      const hand = [h[0] - HEAD_R - 14, h[1] + 22 + Math.sin(clock * 10) * 6];
      line(540, 330, hand[0] + 4, hand[1] + 12, rgba(C_SUIT), 18);
      circle(hand[0], hand[1], 16, rgba(dk(C_SKIN, 0.1)));
      text(hand[0] - 34, hand[1] - 34, "?", 34, "rgb(255,153,77)");
    }
  }
  // 상대 손·물건: 상대가 노예면 물건 둘 — 이번 턴 만진 쪽엔 손이 올라감 (반사경이 들었는지는 안 보임)
  function drawOpponentHands() {
    for (const hc of [[505, 462], [775, 462]]) { rect(hc[0] - 26, hc[1] - 34, 52, 18, rgba(C_SUIT)); circle(hc[0], hc[1], 22, rgba(C_SKIN)); }
    if (slaveShown(1)) for (const sd of CheatRules.SIDES) {
      const c = OPP_ITEMS[sd];
      drawItem(c, sd === "left" ? "lighter" : "cigcase", 1.0);
      if (game.seen.includes(sd) && !game.revealed) {
        ellipse(c[0] + 10, c[1] + 12, 18, 13, rgba(C_SKIN)); ring(c[0], c[1] - 6, 46, 0, Math.PI * 2, "rgba(255,153,77,0.85)", 3);
        text(c[0], c[1] + 60, "만졌다!", 14, "rgb(255,178,128)");
      } else text(c[0], c[1] + 60, SN[sd] + " 물건", 12, "rgba(255,255,255,0.5)", 500);
    }
    let n = game.hands[1].length; if (game.committed[1] !== -1) n -= 1;
    for (let i = 0; i < n; i++) drawCard([452 + i * 14, 400 - i * 2, 34, 50], -1, false, false);
  }
  function drawItem(c, look, sc) {
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(sc, sc);
    if (look === "lighter") { rect(-17, -10, 34, 48, "rgb(184,184,191)"); srect(-17, -10, 34, 48, "rgb(77,77,82)", 2); poly([[-17, -10], [17, -10], [13, -40], [-21, -40]], "rgb(204,204,214)"); rect(-13, -36, 22, 22, "rgba(191,224,255,0.6)"); }
    else { rect(-26, -14, 52, 40, "rgb(191,173,102)"); srect(-26, -14, 52, 40, "rgb(89,77,38)", 2); rect(-22, -10, 44, 10, "rgba(230,217,153,0.7)"); }
    ctx.restore();
  }
  // 내 물건 (노예일 때): 왼쪽 라이터 · 오른쪽 담뱃갑 — 반사경이 든 쪽 표시는 나만 보임 · 물건 클릭 = 만지는 척
  function drawMyItems() {
    const hov = itemAt(lastGameMouse), can = game.phase === Phase.KING_TURN;
    for (const sd of CheatRules.SIDES) {
      const c = MY_ITEMS[sd], has = game.mirror_at[0] === sd;
      drawItem(c, sd === "left" ? "lighter" : "cigcase", 1.25);
      if (has) { ring(c[0], c[1] - 6, 58, 0, Math.PI * 2, "rgba(128,242,255,0.75)", 3); text(c[0], c[1] - 72, "반사경 있음", 14, "rgb(128,242,255)"); }
      text(c[0], c[1] + 66, `${SN[sd]} 물건${has ? "" : " (빈 것)"}`, 13, "rgba(255,255,255,0.6)", 500);
      if (game.done["touch_" + sd]) text(c[0], c[1] + 86, "만지는 척 했음", 12, "rgb(255,204,102)", 500);
      else if (can && hov === sd && game.why_not(0, "touch_" + sd) === "") text(c[0], c[1] + 86, "클릭: 만지는 척", 12, "rgb(255,230,115)");
    }
    if (game.lost_tool.mirror[0]) text(640, 652, "반사경 압수됨 — 넣을 반사경이 없음", 13, "rgba(255,255,255,0.5)", 500);
  }
  function drawKingPrep() {
    const on = ["fake", "cover", "wrap"].filter((k) => game.defense[k]).map((k) => CheatRules.ACTION_NAMES[k]);
    if (on.length) text(640, 600, on.join(" · ") + " 준비됨 — 이제 카드를 고르세요", 16, "rgb(255,204,102)");
    else text(640, 600, "카드를 클릭해 내세요 · 고르는 동안 방어(바꿔치기·가리기·손으로 감싸기)", 14, "rgba(255,255,255,0.55)", 500);
  }
  function defenseMarks(r, seat) {
    if (seat !== game.king) return;
    const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, mine = seat === 0;
    if (game.defense.cover) { circle(cx, cy, 20, "rgb(179,26,26)"); ring(cx, cy, 15, 0, Math.PI * 2, "rgba(255,255,255,0.9)", 3); }
    if (game.defense.wrap) { ellipse(cx - 30, cy + 10, 16, 26, rgba(C_SKIN)); ellipse(cx + 30, cy + 10, 16, 26, rgba(C_SKIN)); }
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
    const brain = new AiBrain(); brain.configure(opponentKind);
    game = new GambleMatch();
    game.set_time_limit($("chk-time").checked);
    applyAllow(brain);
    game._pending_brain = brain;
    turnNotes = []; lastReveal = {}; lastRoundEnd = {}; lastMatchEnd = {}; resultMode = "";
    for (const id of ["result", "help", "bet"]) $(id).hidden = true;
    clearToasts(); for (const k of Object.keys(cache)) delete cache[k];
    $("setup").hidden = false;
  }
  function setupStart() {
    if (!game || game.phase !== Phase.IDLE) return;
    const want = parseInt($("start-chips").value, 10);
    const chips = Math.max(CheatRules.START_CHIPS_MIN, Math.min(CheatRules.START_CHIPS_MAX, Number.isFinite(want) ? want : CheatRules.START_CHIPS));
    if (want !== chips) toast(`시작 칩은 ${CheatRules.START_CHIPS_MIN}~${CheatRules.START_CHIPS_MAX}개 — ${chips}개로 시작`, "info");
    $("start-chips").value = chips;
    game.setup(Math.floor(Date.now() % 1000000), null, game._pending_brain, chips, $("mirror0").value);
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
  const overlayOpen = () => ["setup", "help", "result", "opts", "bet"].some((id) => !$(id).hidden);
  const paused = () => !$("help").hidden || !$("opts").hidden; // 규칙·상대 행동 창을 보는 동안 시간 멈춤

  // ───────────────────────── 입력 ─────────────────────────
  function stagePoint(e) { const r = $("stage").getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  window.addEventListener("pointermove", (e) => { mouse = stagePoint(e); overUi = !!(e.target && e.target.closest && e.target.closest(".ui")); });
  canvas.addEventListener("pointerdown", (e) => {
    if (!game || e.button !== 0 || overlayOpen()) return;
    const p = stagePoint(e); mouse = p; overUi = false; lastGameMouse = p;
    const sd = itemAt(p);
    if (sd && game.phase === Phase.KING_TURN) { act("touch_" + sd); return; } // 내 물건 클릭 = 만지는 척
    if (myCardTurn()) { const idx = cardAt(p); if (idx >= 0) { const r = game.commit(game.hands[0][idx]); if (!r.ok) toast("지금은 못 내요 — " + shortWhy("commit", r.why), "info"); drain(); } }
  });
  window.addEventListener("keydown", (e) => {
    if (!game || e.repeat) return;
    const k = e.code;
    if (k === "KeyH" || (k === "Escape" && !$("help").hidden)) { toggleHelp(); return; }
    if (k === "KeyO" || (k === "Escape" && !$("opts").hidden)) { toggleOpts(); return; }
    if (k === "Enter" || k === "NumpadEnter" || k === "KeyN") {
      if (!$("setup").hidden) setupStart(); else if (!$("bet").hidden) placeBet(); else if (!$("result").hidden) resultBtn();
      e.preventDefault(); return;
    }
    if (!$("result").hidden && game.ask && meKing()) { const c = { Digit1: "acc", Digit2: "left", Digit3: "right", Digit4: "detector" }[k]; if (c) answer(c); return; }
    if (overlayOpen()) return;
    const map = { KeyX: "fake", KeyC: "cover", KeyZ: "wrap", KeyQ: "touch_left", KeyE: "touch_right", Digit1: "mirror_left", Digit3: "mirror_right", KeyA: "acc", KeyD: "idle", KeyF: "attention" };
    if (map[k]) act(map[k]);
  });
  function act(id) {
    if (!game || paused()) return;
    if (CheatRules.KING_DEFENSES.includes(id)) { const r = game.defend(id); if (!r.ok) toast("지금은 못 해요 — " + shortWhy(id, r.why), "info"); drain(); return; }
    const r = game.act(id);
    if (!r.ok) toast("지금은 못 해요 — " + shortWhy(id, r.why), "info");
    else if (id.startsWith("mirror_")) toast({ mirror_in: "반사경을 넣었다", mirror_out: "반사경을 뺐다", mirror_moved: "반사경을 옮겼다" }[r.what] +
      ` — 이제 ${game.mirror_at[0] ? SN[game.mirror_at[0]] + " 물건에" : "어느 물건에도 없음"}${r.hidden ? " (안 보임)" : " · 왕 눈엔 그 쪽 물건을 만짐"}`, "info");
    drain();
  }
  function shortWhy(id, code) {
    const m = {
      not_slave: "노예일 때만", not_king: "왕일 때만", king_choosing_only: "상대(왕)가 고르는 중에만", choosing_only: "카드를 고르는 중에만",
      done: "이번 턴에 이미 함", mirror_lost: "반사경 압수됨", acc_lost: "협력자가 떠남",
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
      case "defense": if (me) toast(`${name(ev.kind)} 준비`, "good"); break;
      case "signal": if (!me) { toast(CheatRules.LOOK_TEXT[ev.look], "warn"); turnNotes.push("본 것: " + CheatRules.LOOK_TEXT[ev.look]); } break;
      case "attention":
        if (me) toast("시선 끌기 — 4초 동안 상대가 내 행동을 못 봄", "good");
        else { toast(CheatRules.LOOK_TEXT.attention, "warn"); turnNotes.push("본 것: 상대가 술잔을 쏟았다 (4초 못 봄)"); }
        break;
      case "act":
        if (me && ev.what === "touch_mirror") toast(`반사경 쪽을 만지는 척 — 상대가 내면 카드가 보임${ev.hidden ? " (안 보임)" : ""}`, "good");
        else if (me && ev.what === "touch_empty") toast(`빈 물건을 만지는 척 — 미끼${ev.hidden ? " (안 보임)" : ""}`, "info");
        else if (me && ev.kind === "acc") toast("협력자에게 신호 — 상대가 내면 카드가 보임", "good");
        break;
      case "info": if (me) { const c = RankCards.CARD_NAMES[ev.card]; toast(`${ev.source === "mirror" ? "반사경" : "협력자 신호"}: 상대 카드 = ${c}`, "good"); turnNotes.push(`${ev.source === "mirror" ? "반사경" : "협력자"}로 본 카드: ${c}`); } break;
      case "info_blocked": if (me) { const msg = ev.by === "cover" ? "상대가 가렸다 — 반사경이 안 통함" : "상대가 손으로 감쌌다 — 협력자가 안 통함"; toast(msg, "warn"); turnNotes.push(msg); } break;
      case "timeout": toast(`${me ? "내" : "상대"} 시간 초과 — 아무 카드나 냈다`, me ? "bad" : "info"); break;
      case "expose": renderExpose(ev); break;
      case "expose_pass": if (ev.by !== 0) turnNotes.push("상대는 결과를 보고 넘어갔다"); break;
      case "turn_summary": noteSummary(ev); break;
      case "reveal": lastReveal = ev; break;
      case "round_end": lastRoundEnd = ev; break;
      case "match_end": lastMatchEnd = ev; break;
    }
  }
  const EXPOSE_NAME = { acc: "협력자 밝혀내기", left: "왼쪽 물건 밝혀내기", right: "오른쪽 물건 밝혀내기", detector: "거짓말탐지기" };
  function renderExpose(ev) {
    const what = EXPOSE_NAME[ev.choice];
    const lost = (ev.caught || []).map((c) => (c === "mirror" ? "반사경 압수" : "협력자 떠남")).join(" · ");
    let msg, tone;
    if (ev.by === 0) { msg = ev.hit ? `${what} 적중! ${lost}${ev.king_won ? " · 이긴 결과는 그대로" : " · 이 결과 무효"}` : `${what} — 헛짚음 · 결과 그대로`; tone = ev.hit ? "good" : "bad"; }
    else { msg = ev.hit ? `들켰다! 상대의 ${what} — ${lost}${ev.king_won ? " · 상대가 이긴 결과는 그대로" : " · 이 결과 무효"}` : `상대 ${what} 헛짚음 — 결과 그대로`; tone = ev.hit ? "bad" : "good"; }
    toast(msg, tone); turnNotes.push(msg);
  }
  function noteSummary(ev) {
    if (ev.slave === 0) return; // 내가 노예면 내가 한 걸 앎
    const used = [ev.cheated.mirror ? "반사경" : "", ev.cheated.acc ? "협력자" : ""].filter(Boolean);
    const baits = [...CheatRules.SIDES.filter((sd) => ev.done["touch_" + sd] && !(ev.cheated.mirror && ev.mirror_at === sd)).map((sd) => SN[sd] + " 빈 물건 만지기"), ev.done.idle ? "딴짓하기" : ""].filter(Boolean);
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
        for (const sd of CheatRules.SIDES) if (game.seen.includes(sd)) seen.push(`${SN[sd]} 물건을 만졌다`);
        if (game.seen.includes("signal")) seen.push("딴 데로 손짓했다");
        if (game.attention_seen) seen.push("술잔을 쏟았다(4초 못 봄)");
        const L = (k) => game.exp_left[k][0];
        lines.push(`<div class="ask"><b>속임수를 밝힐까요?</b> <span class="muted">(이번 턴 상대: ${seen.length ? seen.join(" · ") : "수상한 모습 못 봄"})</span>` +
          `<div class="ask-sub">협력자 = 그 턴에 썼으면 · 왼쪽/오른쪽 물건 = 반사경이 들었으면 걸림 (남은 횟수 ${L("acc")}·${L("left")}·${L("right")}) · 거짓말탐지기 = 그 턴 속임수를 썼으면 확실히 (${L("detector")}번)<br>` +
          `걸리면 ${r > 0 ? "압수만 (<b>이긴 결과는 그대로</b>)" : "압수 + <b>이 결과 무효</b>(같은 턴 다시)"}</div></div>`);
      } else if (lastRoundEnd.winner !== undefined) {
        lines.push(`<div class="line">${lastRoundEnd.winner === 0 ? "내가" : "상대가"} 칩 +${lastRoundEnd.amount} (건 ${game.bet} × ${lastRoundEnd.mult}) → 칩 <b>${lastRoundEnd.chips[0]} : ${lastRoundEnd.chips[1]}</b></div>`);
      } else lines.push('<div class="line">같은 판, 남은 카드로 다음 턴</div>');
      for (const n of turnNotes) lines.push(`<div class="line">${esc(n)}</div>`);
      $("btn-result").textContent = game.void_next ? "다시 고르기 ▶" : game.round_over ? "다음 판 ▶" : "다음 턴 ▶";
    }
    $("ask-row").hidden = !asking; $("btn-result").hidden = asking;
    if (asking) for (const k of CheatRules.EXPOSE_KINDS) $("btn-exp-" + k).disabled = game.why_not(0, "expose", k) !== "";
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
    if (ph === Phase.IDLE) title = "시작 칩과 반사경 자리를 정하고 시작하세요";
    else if (ph === Phase.BET) title = "이번 판에 걸 칩을 정하세요";
    else if (ph === Phase.KING_TURN && king) { title = "내 차례 — 카드를 골라 내세요"; sub = "고르는 동안 바꿔치기(X)·가리기(C)·손으로 감싸기(Z) · 상대가 어느 물건을 만지는지 보세요"; myMove = true; }
    else if (ph === Phase.KING_TURN) { title = "상대(왕)가 고르는 중 — 지금 속임수!"; sub = game.attention_on() ? `시선 끌기 중 ${Math.max(0, game.attention_until - game.t).toFixed(1)}초 — 내 행동이 안 보임` : "만지는 척 Q·E(물건 클릭) · 반사경 넣기/빼기 1·3 · 협력자 A · 딴짓 D · 시선 끌기 F"; myMove = true; }
    else if (ph === Phase.SLAVE_TURN && king) { title = "상대가 고르는 중…"; sub = "결과를 본 뒤 밝혀내기(협력자·왼쪽·오른쪽)·거짓말탐지기"; }
    else if (ph === Phase.SLAVE_TURN) { title = "내 차례 — 카드를 내세요"; sub = game.info.source ? `알아낸 상대 카드: ${RankCards.CARD_NAMES[game.info.card]}` : game.info.blocked ? "상대가 막아서 못 봤다" : "상대 카드를 모름"; myMove = true; }
    else if (ph === Phase.REVEALED && game.ask && king) { title = "결과를 봤다 — 속임수를 밝힐까요?"; sub = "1 협력자 · 2 왼쪽 물건 · 3 오른쪽 물건 · 4 거짓말탐지기 · Enter 넘어가기"; myMove = true; }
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
    $("call-bar").hidden = true;
    if (ph === Phase.IDLE) { setText("sus-title", "속임수 상황"); setText("lamp-label", ""); setText("sus-lines", ""); return; }
    const k = game.king;
    setText("sus-title", king ? "상대(노예) 모습" : "내 속임수 상태");
    $("sus-title").style.color = king ? "var(--king)" : "var(--slave)";
    const lamp = game.seen.length || game.attention_seen ? "on" : ""; if (cache.lamp !== lamp) { cache.lamp = lamp; $("lamp").className = lamp; }
    const seen = [];
    for (const sd of CheatRules.SIDES) if (game.seen.includes(sd)) seen.push(SN[sd] + " 물건");
    if (game.seen.includes("signal")) seen.push("손짓"); if (game.attention_seen) seen.push("술잔");
    setText("lamp-label", `${king ? "이번 턴 본 것" : "상대가 본 것"}: ${seen.length ? seen.join(" · ") : "없음"}`);
    const mine = !king ? `반사경: ${game.lost_tool.mirror[0] ? "압수됨" : game.mirror_at[0] ? SN[game.mirror_at[0]] + " 물건에" : "안 넣음"}${game.lost_tool.acc[0] ? " · 협력자 떠남" : ""}\n` : "";
    const L = (x) => game.exp_left[x][k];
    setText("sus-lines", `${mine}왕 결과 뒤: 협력자 ${L("acc")} · 왼쪽 ${L("left")} · 오른쪽 ${L("right")} · 탐지기 ${L("detector")}\n왕 방어: 바꿔치기 ${game.def_left.fake[k]} · 가리기 ${game.def_left.cover[k]} · 감싸기 ${game.def_left.wrap[k]}`);
  }
  function subText(id, desc) {
    if (CheatRules.KING_DEFENSES.includes(id)) return game.defense[id] ? "준비됨" : desc;
    if (id === "attention") return `${desc} · 세 판마다 1번`;
    if (id.startsWith("touch_")) return game.mirror_at[0] === id.slice(6) ? "반사경이 든 쪽 → 왕 카드가 보임" : "빈 쪽 → 미끼 (왕 눈엔 같음)";
    if (id.startsWith("mirror_")) { const sd = id.slice(7), at = game.mirror_at[0]; return at === sd ? "지금 여기 있음 → 누르면 빼기" : at ? `${SN[at]}에서 옮기기` : "넣기"; }
    return desc;
  }
  function refreshActions(ph, king) {
    const role = king ? "king" : "slave";
    setText("act-head", ph === Phase.IDLE || ph === Phase.BET ? "내 행동" : king ? "내 행동 — 왕 (방어)" : "내 행동 — 노예 (공격)");
    $("act-head").style.color = ph === Phase.IDLE ? "" : king ? "var(--king)" : "var(--slave)";
    setText("act-hint", king ? "카드를 고르는 동안 · 매치에 각각 1번" : "상대가 카드를 고르는 동안 · 행동마다 턴에 1번");
    for (const [id, r, , , desc] of ACTIONS) {
      const e = actionEls[id], show = r === role && ph === Phase.KING_TURN;
      if (e.btn.hidden === show) e.btn.hidden = !show;
      if (!show) continue;
      const why = game.why_not(0, id);
      e.btn.disabled = why !== "";
      e.btn.classList.toggle("on", !!game.defense[id] || (id === "attention" && game.slave === 0 && game.attention_on()) || (id.startsWith("mirror_") && game.mirror_at[0] === id.slice(7)));
      const sub = why === "" ? subText(id, desc) : shortWhy(id, why);
      if (e.sub.textContent !== sub) e.sub.textContent = sub;
    }
  }

  // ───────────────────────── 시작 ─────────────────────────
  function build() {
    $("rules-setup").innerHTML = RULES_HTML; $("rules-help").innerHTML = RULES_HTML;
    $("setup-note").textContent = `칩은 게임 점수예요 (실제 돈과 무관) · 키: 왕 X·C·Z / 노예 Q·E(만지는 척)·1·3(반사경)·A·D·F · 결과 1~4·Enter`;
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
    for (const k of [...CheatRules.EXPOSE_KINDS, "pass"]) $("btn-exp-" + k).addEventListener("click", () => answer(k));
    $("btn-bet").addEventListener("click", placeBet);
    $("bet-minus").addEventListener("click", () => stepBet(-1)); $("bet-plus").addEventListener("click", () => stepBet(1));
    $("bet-max").addEventListener("click", () => { $("bet-n").value = game.max_bet(); });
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
      view.hover_index = myCardTurn() && !ui ? cardAt(mouse) : -1;
      if (!paused()) for (let i = 0; i < speed; i++) game.tick(dt);
      drain();
      const spot = $("spot"); spot.hidden = !$("chk-spot").checked || !$("setup").hidden;
      if (!spot.hidden) spot.style.background = `radial-gradient(circle at ${lastGameMouse[0]}px ${lastGameMouse[1]}px, rgba(0,0,0,0) 115px, rgba(0,0,0,0.62) 210px)`;
      refresh(); drawTable();
    }
    requestAnimationFrame(frame);
  }
  window.__gm = { get game() { return game; }, get view() { return view; }, newMatch, setupStart, placeBet, act, answer, toggleOpts,
    get oppAllow() { return oppAllow; }, setSpeed(n) { speed = Math.max(1, Math.min(16, Math.floor(n))); } };
  build(); newMatch();
  GameLog.info("WEB", { event: "ready", version: "v0.17.0-web.1", start_chips: CheatRules.START_CHIPS, min_chips: CheatRules.START_CHIPS_MIN });
  requestAnimationFrame(frame);
})();
