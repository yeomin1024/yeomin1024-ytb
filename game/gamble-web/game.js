// VERSION: v0.19.1-web.1 — 2026-12-03 — 판 끝 요약에서 상대 포인트·속임수 여부 지움 · 포인트 들킨 뒤 속임수 버튼 막힘 안내 · 비기면 카드 그대로
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 가위바위보 판 화면: 준비(카드 개수·선승·숨길 곳 수·AI 난이도) · 손패 3묶음(장수) · 상대 몸의 숨길 곳 표시점 + 표시(!) 연출 ·
//   나중에 낼 때 버튼 = 속임수·시선 끌기 + '내 모습' 곳 클릭 = 딴짓 · 먼저 낼 때 = 바꿔치기 물음 창 · 결과 창 = 표시된 곳 밝혀내기·거짓말탐지기·넘어가기 · 상대 행동 켜기·끄기
// 이전 VERSION: v0.18.1-web.1 — 2026-12-02 — 왕/노예·칩 화면 (그 전 이력은 CHANGELOG)
// 규칙은 core.js(GambleCore) 에만. 시험용으로 window.__gm 에 지금 매치를 보여 줌. 연구·교육용 데모 — 실제 돈과 관계없음.
(function () {
  "use strict";
  const { GameLog, RPS, CheatRules, AiBrain, GambleMatch, Phase } = window.GambleCore;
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
  const ACTIONS = [
    ["cheat", "속임수", "S", "먼저 낸 카드가 보임 · 내 포인트에 표시"],
    ["attention", "시선 끌기", "F", "표시 없이 속임수 · 매치 1번"],
  ];
  const RULES_HTML =
    '<h3>판</h3>가위·바위·보 카드 — 종류별 <b>4·3·2장</b>을 무작위로(설정에서 바꿈) · <b>먼저 4승</b>(설정) · 비기거나 무효면 카드는 그대로 · 바위 &gt; 가위 &gt; 보 &gt; 바위<br>' +
    '한 판 = <b>먼저 내는 사람</b>이 고름 → <b>나중 사람</b>이 고름 · 먼저 내는 사람은 판마다 번갈아<br>' +
    '둘 다 몸의 <b>5곳</b>(설정) 중 한 곳에 <b>속임수 포인트</b>가 숨겨져 있음 (내 포인트는 나만 앎)<br><br>' +
    '<span class="s">나중에 내는 사람</span> <b>속임수</b> = 먼저 낸 카드가 보이지만 내 포인트에 <b>표시(!)</b>가 뜸 · <b>딴짓</b> = 포인트가 아닌 곳을 골라 표시를 띄움 · 표시는 <b>2곳까지</b> · <b>시선 끌기</b> = 표시 없이 속임수(매치 1번)<br>' +
    '<span class="k">먼저 내는 사람</span> <b>바꿔치기</b> = 둘 다 고른 뒤 물어봄 → 손의 다른 카드로 바꿈 · 결과를 본 뒤 <b>밝혀내기</b> = 표시된 곳 중 하나 — 포인트면 <b>그 결과 무효 · 다시</b> · 포인트가 들킨 사람은 그 매치 동안 속임수 못 씀 · <b>거짓말탐지기</b> = 속임수를 썼는지만(매치 1번)<br>' +
    '<span class="muted">설정 \'상대 행동\'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 실제 돈과 무관</span>';
  const TOAST_SECONDS = 2.8, TOAST_MAX = 3;

  const $ = (id) => document.getElementById(id);
  const canvas = $("table"), ctx = canvas.getContext("2d");
  let game = null, mouse = [640, 400], overUi = false, clock = 0, speed = 1;
  const ALLOW_KEY = "gamble.oppAllow19";
  let oppAllow = {};
  try { oppAllow = JSON.parse(localStorage.getItem(ALLOW_KEY) || "{}") || {}; } catch (e) { oppAllow = {}; }
  const AI_ACTIONS = [["cheat", "속임수", "slave"], ["bluff", "딴짓", "slave"], ["attention", "시선 끌기", "slave"], ["swap", "바꿔치기", "king"], ["expose", "밝혀내기", "king"], ["detector", "거짓말탐지기", "king"]];
  let notes = [], lastReveal = {}, lastEnd = {}, resultMode = "";
  const toasts = [], actionEls = {}, cache = {};
  const view = { hover_card: -1, hover_spot: -1 };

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
  const cardRect = (c, sz) => [c[0] - sz[0] / 2, c[1] - sz[1] / 2, sz[0], sz[1]];
  const handRect = (i) => { const c = HAND_SLOTS[i], lift = view.hover_card === i ? 14 : 0; return [c[0] - HAND_CARD[0] / 2, c[1] - HAND_CARD[1] / 2 - lift, HAND_CARD[0], HAND_CARD[1]]; };
  const myBoxRect = (i) => [MY_BOX[0] + (i % 4) * 88, MY_BOX[1] + Math.floor(i / 4) * 64, 82, 58];

  // ───────────────────────── 화면 상태 ─────────────────────────
  const myPickTurn = () => game && game.why_not(0, "pick", RPS.CARDS.find((c) => game.hands[0][c] > 0)) === "";
  const iAmSecondNow = () => game && game.second === 0 && game.phase === Phase.SECOND_PICK;
  function cardAt(p) { for (let i = 0; i < 3; i++) if (game.hands[0][i] > 0 && inRect(p, handRect(i))) return i; return -1; }
  function spotAt(p) { if (!game || game.second !== 0 || game.phase === Phase.IDLE) return -1; for (let i = 0; i < game.cfg.spots; i++) if (inRect(p, myBoxRect(i))) return i; return -1; }

  // ───────────────────────── 테이블 ─────────────────────────
  function drawTable() {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    rect(0, 0, W, H, "#0f0d12");
    if (!game || game.phase === Phase.IDLE) return;
    circle(640, 40, 300, rgba([0.15, 0.11, 0.09], 0.55));
    drawOpponent();
    poly([[190, 440], [1090, 440], [1280, 800], [0, 800]], rgba(C_FELT)); line(190, 440, 1090, 440, rgba(C_WOOD), 10);
    rect(505 - 26, 462 - 34, 52, 18, rgba(C_SUIT)); circle(505, 462, 22, rgba(C_SKIN)); rect(775 - 26, 462 - 34, 52, 18, rgba(C_SUIT)); circle(775, 462, 22, rgba(C_SKIN));
    if (game.cfg.spots > 0) { ctx.save(); ctx.translate(OPP_SPOTS[0][0], OPP_SPOTS[0][1]); rect(-17, -10, 34, 46, "rgb(184,184,191)"); poly([[-17, -10], [17, -10], [13, -36], [-21, -36]], "rgb(204,204,214)"); ctx.restore(); }
    // 상대 몸의 곳들 (상대가 나중에 낼 판엔 표시가 뜰 수 있음)
    for (let i = 0; i < game.cfg.spots; i++) {
      const [x, y] = OPP_SPOTS[i], k = game.second === 1 ? markK(i) : 0;
      if (k) markFx(x, y, k);
      else ring(x, y, 9, "rgba(255,255,255,0.18)", 2);
      text(x, y + (i === 4 ? -12 : 34), game.spot_names[i], 12, k ? "rgb(255,190,140)" : "rgba(255,255,255,0.45)", k ? 700 : 500);
    }
    text(400, 520, `상대 남은 카드 ${game.total_cards(1)}장`, 13, "rgba(255,255,255,0.55)", 500);
    // 가운데 카드
    if (game.picked[1] >= 0) drawCard(cardRect(OPP_CARD, [76, 104]), game.picked[1], game.revealed, false);
    if (game.picked[0] >= 0) { const r = cardRect(MY_CARD, [76, 104]); drawCard(r, game.picked[0], true, false); if (!game.revealed) text(r[0] + r[2] + 50, r[1] + 56, "← 내 카드", 13, "rgba(255,255,255,0.6)", 500); }
    if (game.second === 0 && game.info >= 0 && !game.revealed) { const r = cardRect(SEEN_CARD, [64, 88]); rect(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8, "rgba(77,230,255,0.35)"); drawCard(r, game.info, true, false); text(r[0] + 32, r[1] - 8, "엿본 카드", 14, "rgb(128,242,255)"); }
    if (game.swapped && game.revealed) text(game.first === 0 ? MY_CARD[0] - 110 : OPP_CARD[0] - 110, game.first === 0 ? MY_CARD[1] : OPP_CARD[1], "바꿔치기!", 15, "rgb(255,204,102)");
    drawMyBox(); drawHand();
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
      text(r[0] + r[2] / 2, r[1] + 46, pt ? "포인트" : `${i + 1}`, 11, pt ? "rgb(128,242,255)" : "rgba(255,255,255,0.4)", 500);
    }
  }
  function drawHand() {
    const can = myPickTurn();
    for (let i = 0; i < 3; i++) {
      const n = game.hands[0][i], r = handRect(i);
      if (n <= 0) { srect(r[0], r[1], r[2], r[3], "rgba(255,255,255,0.15)", 2); text(r[0] + r[2] / 2, r[1] + 70, `${CN[i]} 0`, 14, "rgba(255,255,255,0.35)", 500); continue; }
      drawCard(r, i, true, can && view.hover_card === i, `${CN[i]} ×${n}`);
    }
  }

  // ───────────────────────── 매치 ─────────────────────────
  function readCfg() {
    return CheatRules.normalize({ counts: [0, 1, 2].map((i) => parseInt($("cnt" + i).value, 10)), wins: parseInt($("cfg-wins").value, 10), spots: parseInt($("cfg-spots").value, 10), ai_level: $("cfg-level").value });
  }
  function newMatch() {
    game = new GambleMatch(); game.set_time_limit($("chk-time").checked);
    notes = []; lastReveal = {}; lastEnd = {}; resultMode = "";
    for (const id of ["result", "help"]) $(id).hidden = true;
    clearToasts(); for (const k of Object.keys(cache)) delete cache[k];
    $("setup").hidden = false;
  }
  function setupStart() {
    if (!game || game.phase !== Phase.IDLE) return;
    const cfg = readCfg();
    $("cnt0").value = cfg.counts[0]; $("cnt1").value = cfg.counts[1]; $("cnt2").value = cfg.counts[2]; $("cfg-wins").value = cfg.wins; $("cfg-spots").value = cfg.spots; $("opp").value = cfg.ai_level;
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
    const sp = spotAt(p); if (sp >= 0 && iAmSecondNow()) { doAct("bluff", sp); return; }
    if (myPickTurn()) { const c = cardAt(p); if (c >= 0) { const r = game.pick(c); if (!r.ok) toast("지금은 못 내요 — " + why(r.why), "info"); drain(); } }
  });
  window.addEventListener("keydown", (e) => {
    if (!game || e.repeat) return;
    const k = e.code;
    if (k === "KeyH" || (k === "Escape" && !$("help").hidden)) { toggleHelp(); return; }
    if (k === "KeyO" || (k === "Escape" && !$("opts").hidden)) { toggleOpts(); return; }
    if (k === "Enter" || k === "NumpadEnter") { if (!$("setup").hidden) setupStart(); else if (!$("result").hidden) resultDefault(); e.preventDefault(); return; }
    if (!$("result").hidden) { const n = parseInt(k.replace("Digit", ""), 10); if (n >= 1) { const b = document.querySelectorAll("#ask-row button")[n - 1]; if (b && !b.disabled) b.click(); } return; }
    if (overlayOpen()) return;
    if (k === "KeyS") doAct("cheat"); else if (k === "KeyF") doAct("attention");
    else if (k.startsWith("Digit") && iAmSecondNow()) doAct("bluff", parseInt(k.slice(5), 10) - 1);
    else if (myPickTurn() && ["KeyQ", "KeyW", "KeyE"].includes(k)) { const c = { KeyQ: 0, KeyW: 1, KeyE: 2 }[k]; const r = game.pick(c); if (!r.ok) toast("지금은 못 내요 — " + why(r.why), "info"); drain(); }
  });
  function doAct(kind, arg) {
    if (!game || paused()) return;
    const r = game.act(kind, arg);
    if (!r.ok) toast("지금은 못 해요 — " + why(r.why), "info");
    drain();
  }
  function why(code) {
    return ({ not_your_turn: "내 차례가 아님", no_card: "그 카드가 없음", not_second: "나중에 낼 때만", second_pick_only: "상대가 먼저 낸 뒤 내가 고를 때만", done: "이번 판에 이미 함",
      no_uses: "다 씀", point_found: "포인트가 들켜서 속임수 못 씀", marks_full: "표시는 2곳까지", point_here: "포인트인 곳 — 딴짓은 다른 곳", bad_spot: "없는 곳", not_now: "지금은 아님", bad_card: "그 카드로 못 바꿈",
      after_result: "결과를 본 뒤에", not_marked: "표시가 안 된 곳" })[code] || code;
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
    else if (game.phase === Phase.SWAP_ASK && game.first === 0 && resultMode !== "swap") showResult("swap");
    else if (game.phase === Phase.REVEALED && resultMode !== "turn") showResult("turn");
  }
  function render(ev) {
    const SN = game.spot_names;
    switch (ev.type) {
      case "round_start": notes = []; resultMode = ""; toast(`${ev.round + 1}판${ev.replay ? " (다시)" : ""} — ${ev.first === 0 ? "내가 먼저 냄" : "상대가 먼저 냄 → 그다음 내가 (속임수 가능)"}`, ev.replay ? "warn" : "info"); break;
      case "mark": if (ev.seat === 1) { toast(`상대 ${SN[ev.spot]}에 표시(!)가 떴다`, "warn"); notes.push(`본 표시: ${SN[ev.spot]}`); } break;
      case "cheat": if (ev.seat === 0) { toast(ev.way === "attention" ? `시선 끌기 — 표시 없이 엿봄: 상대 카드 = ${CN[ev.card]}` : `속임수 — 상대 카드 = ${CN[ev.card]} · 대신 ${SN[game.point[0]]}에 표시`, "good"); notes.push(`엿본 카드: ${CN[ev.card]}`); } break;
      case "swap": if (ev.seat === 0) notes.push(`바꿔치기: ${CN[ev.from]} → ${CN[ev.to]}`); else notes.push("상대가 바꿔치기를 했다!"); break;
      case "detector": { const m = ev.by === 0 ? `거짓말탐지기: 상대는 이번 판 속임수를 ${ev.cheated ? "썼다!" : "안 썼다"}` : `상대가 거짓말탐지기를 썼다 — 내 속임수 ${ev.cheated ? "들킴(무효는 아님)" : "안 쓴 게 드러남"}`; toast(m, ev.by === 0 ? "info" : ev.cheated ? "bad" : "info"); notes.push(m); resultMode = ""; break; }
      case "expose": { const m = ev.by === 0 ? (ev.hit ? `밝혀내기 적중! ${SN[ev.spot]} = 상대 포인트 → 이 결과 무효 · 다시 · 상대는 이제 속임수 못 씀` : `밝혀내기 — ${SN[ev.spot]}는 포인트가 아님 · 결과 그대로`) : (ev.hit ? `들켰다! 상대가 ${SN[ev.spot]}(내 포인트)를 짚음 → 결과 무효 · 다시 · 이제 속임수 못 씀` : `상대가 ${SN[ev.spot]}를 짚음 — 헛짚음`); toast(m, (ev.by === 0) === ev.hit ? "good" : "bad"); notes.push(m); break; }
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
      lines.push(`<div class="cards">나 ${game.score[0]} : ${game.score[1]} 상대 ${game.end_reason === "WINS" ? `(먼저 ${game.cfg.wins}승)` : "(카드 끝)"}</div>`);
      $("btn-result").textContent = "새 매치 ▶ (Enter)"; defaultFn = newMatch;
    } else if (mode === "swap") {
      title.textContent = "바꿔치기 할까요?"; title.style.color = "#ffd060";
      lines.push(`<div class="cards">내 카드 <b>${CN[game.picked[0]]}</b> · 상대도 골랐다</div>`);
      lines.push(`<div class="line">이번 판 상대 표시: ${game.marks.length ? game.marks.map((m) => SN[m]).join(" · ") : "없음"} — 표시가 있으면 상대가 내 카드를 봤을 수도</div>`);
      for (const c of RPS.CARDS) if (c !== game.picked[0] && game.hands[0][c] > 0) buttons.push([`${CN[c]}(으)로 바꾸기`, () => answer(() => game.swap(c))]);
      buttons.push(["그대로", () => answer(() => game.swap(-1)), false, true]);
      $("btn-result").hidden = true; defaultFn = () => answer(() => game.swap(-1));
    } else {
      const r = lastReveal.result || 0, cards = lastReveal.cards || [-1, -1], asking = game.ask && game.first === 0;
      title.textContent = game.void_next ? "결과 무효!" : r > 0 ? "이겼다!" : r < 0 ? "졌다" : "비김";
      title.style.color = game.void_next ? "#ffd060" : r > 0 ? "#7dff8a" : r < 0 ? "#ff6b5e" : "#d9d9d9";
      lines.push(`<div class="cards">나 <b>${CN[cards[0]]}</b> &nbsp;vs&nbsp; 상대 <b>${CN[cards[1]]}</b>${lastReveal.swapped ? " · 바꿔치기" : ""}</div>`);
      if (asking) {
        lines.push(`<div class="ask"><b>속임수를 밝힐까요?</b> <span class="muted">(상대 표시: ${game.marks.length ? game.marks.map((m) => SN[m]).join(" · ") : "없음"})</span>` +
          (game.detector_said !== null ? `<div class="ask-sub"><b style="color:${game.detector_said ? "#ff8a6b" : "#7dff8a"}">거짓말탐지기: 이번 판 속임수를 ${game.detector_said ? "썼다" : "안 썼다"}</b></div>` : "") +
          `<div class="ask-sub">밝혀내기 = 표시된 곳 중 하나 — 상대 포인트면 이 결과 무효·다시 · 거짓말탐지기 = 썼는지만 (${game.detector_left[0]}번 남음)</div></div>`);
        for (const m of game.marks) buttons.push([`${SN[m]} 밝혀내기`, () => answer(() => game.judge("spot:" + m)), game.why_not(0, "judge", "spot:" + m) !== ""]);
        buttons.push(["거짓말탐지기", () => answer(() => game.judge("detector")), game.why_not(0, "judge", "detector") !== ""]);
        buttons.push(["넘어가기", () => answer(() => game.judge("pass")), false, true]);
        $("btn-result").hidden = true; defaultFn = () => answer(() => game.judge("pass"));
      } else {
        lines.push(`<div class="line">점수 <b>나 ${game.score[0]} : ${game.score[1]} 상대</b> (먼저 ${game.cfg.wins}승)</div>`);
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
    setHTML("score", `<div class="opp">${idle ? "준비" : `${game.round_index + 1}판 · 먼저 ${game.cfg.wins}승`} · AI ${CheatRules.LEVELS[game.cfg.ai_level]}</div>` +
      `<div class="big">나 ${game.score[0]} : ${game.score[1]} 상대</div><div>${idle ? "" : first ? '<span class="role-king">내가 먼저 냄</span>' : '<span class="role-slave">내가 나중에 냄</span>'}</div>`);
    let title = "", sub = "", mine = false;
    if (idle) title = "설정을 정하고 시작하세요";
    else if (ph === Phase.FIRST_PICK && first) { title = "내가 먼저 — 카드를 고르세요"; sub = "Q 바위 · W 보 · E 가위 (또는 클릭) · 둘 다 고른 뒤 바꿔치기를 물어봐요"; mine = true; }
    else if (ph === Phase.FIRST_PICK) { title = "상대가 먼저 고르는 중…"; sub = "상대가 고르면 내 차례 — 그때 속임수·딴짓·시선 끌기"; }
    else if (ph === Phase.SECOND_PICK && !first) { title = "내 차례 — 속임수·딴짓 후 카드를 고르세요"; sub = game.info >= 0 ? `엿본 상대 카드: ${CN[game.info]}` : `속임수 S · 시선 끌기 F · 딴짓 = 내 모습의 곳 클릭(숫자 키) · 표시 ${game.marks.length}/2`; mine = true; }
    else if (ph === Phase.SECOND_PICK) { title = "상대가 고르는 중 — 표시(!)를 보세요"; sub = `상대 표시: ${game.marks.length ? game.marks.map((m) => game.spot_names[m]).join(" · ") : "없음"}`; }
    else if (ph === Phase.SWAP_ASK) title = first ? "바꿔치기 할까요?" : "상대가 바꿔치기를 고민 중…";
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
      setText("sus-lines", `내 포인트: ${game.spot_names[game.point[0]]} (나만 앎)\n시선 끌기: 나 ${game.attention_left[0]} · 상대 ${game.attention_left[1]}${game.point_found[0] ? " · 내 포인트 들킴(속임수 ✗)" : ""}${game.point_found[1] ? " · 상대 포인트 밝힘(속임수 ✗)" : ""}\n거짓말탐지기: 나 ${game.detector_left[0]} · 상대 ${game.detector_left[1]}`);
    }
    setText("act-head", idle ? "내 행동" : first ? "내 행동 — 먼저 냄" : "내 행동 — 나중에 냄");
    setText("act-hint", first ? "바꿔치기·밝혀내기·탐지기는 물어볼 때 창에서" : "상대가 고른 뒤 · 표시는 2곳까지");
    for (const [id, , , desc] of ACTIONS) {
      const e = actionEls[id], show = !idle && game.second === 0 && ph === Phase.SECOND_PICK;
      if (e.btn.hidden === show) e.btn.hidden = !show;
      if (!show) continue;
      const w = game.why_not(0, id); e.btn.disabled = w !== "";
      e.btn.classList.toggle("on", game.cheat_way === id);
      const s = w ? why(w) : id === "attention" ? `${desc} (${game.attention_left[0]}번 남음)` : desc; if (e.sub.textContent !== s) e.sub.textContent = s;
    }
  }

  function build() {
    $("rules-setup").innerHTML = RULES_HTML; $("rules-help").innerHTML = RULES_HTML;
    $("setup-note").textContent = "키: 카드 Q·W·E · 속임수 S · 시선 끌기 F · 딴짓 1~7 · 창의 버튼 1~ · Enter";
    const list = $("act-list");
    for (const [id, name, key] of ACTIONS) {
      const b = document.createElement("button"); b.type = "button"; b.className = "act slave"; b.id = "act-" + id; b.hidden = true;
      b.innerHTML = `<span class="name">${name}</span><span class="sub"></span><span class="key">${key}</span>`; b.addEventListener("click", () => doAct(id));
      list.appendChild(b); actionEls[id] = { btn: b, sub: b.querySelector(".sub") };
    }
    $("btn-new").addEventListener("click", () => { $("cfg-level").value = $("opp").value; newMatch(); });
    $("opp").addEventListener("change", () => { $("cfg-level").value = $("opp").value; toast("새 매치부터 적용 — '새 매치'를 누르세요", "info"); });
    $("chk-time").addEventListener("change", () => { if (game) game.set_time_limit($("chk-time").checked); });
    $("btn-help").addEventListener("click", toggleHelp); $("btn-help-close").addEventListener("click", toggleHelp);
    $("btn-opts").addEventListener("click", toggleOpts); $("btn-opts-close").addEventListener("click", toggleOpts);
    $("btn-opts-all").addEventListener("click", () => setAllAllow(true)); $("btn-opts-none").addEventListener("click", () => setAllAllow(false));
    buildOpts();
    $("btn-start").addEventListener("click", setupStart);
    $("btn-result").addEventListener("click", resultDefault);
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
      view.hover_card = !ui && myPickTurn() ? cardAt(mouse) : -1; view.hover_spot = ui ? -1 : spotAt(mouse);
      if (!paused()) for (let i = 0; i < speed; i++) game.tick(dt);
      drain(); refresh(); drawTable();
    }
    requestAnimationFrame(frame);
  }
  window.__gm = { get game() { return game; }, newMatch, setupStart, doAct, resultDefault, toggleOpts, get oppAllow() { return oppAllow; }, setSpeed(n) { speed = Math.max(1, Math.min(16, Math.floor(n))); } };
  build(); newMatch();
  GameLog.info("WEB", { event: "ready", version: "v0.19.1-web.1", cfg: CheatRules.CONFIG });
  requestAnimationFrame(frame);
})();
