// VERSION: v0.19.1-web.1 — 2026-12-03 — 비김 카드 그대로 · 포인트 들키면 속임수 ✗ 시험 더함
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 새 시험: 가위바위보 카드(4·3·2 무작위·설정) · 선승(설정) · 번갈아 먼저 · 포인트(5곳·설정) · 나중 사람 속임수(표시)·딴짓(포인트 아닌 곳)·표시 2곳까지·시선 끌기(표시 없음·1번) ·
//   먼저 낸 사람 바꿔치기(둘 다 고른 뒤)·밝혀내기(표시된 곳 — 맞으면 무효·다시)·거짓말탐지기(1번·알려만) · AI 난이도
// 이전 VERSION: v0.18.1-web.1 — 2026-12-02 — 왕/노예 카드 · 칩 · 수단 숨길 곳 시험 (이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/core.test.js
"use strict";
const { GameLog, RPS, CheatRules, AiBrain, GambleMatch, Phase, makeRng } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const first = (m, t) => m.events.find((e) => e.type === t) || null;
const { ROCK, PAPER, SCISSORS } = RPS.Card;
const inert = () => { const b = new AiBrain("low"); for (const k of ["cheat", "bluff", "attention", "swap", "expose", "detector"]) b.allow[k] = false; return b; };
// 사람(0) 대 AI(1) · 사람이 먼저(first0) 또는 나중 · 손패를 정해 줌
const mk = (seed, opt = {}) => {
  const m = new GambleMatch(); m.setup(seed, null, opt.ai || inert(), opt.cfg);
  m.start_first = opt.humanFirst === false ? 1 : 0; m.hands = [[3, 3, 3], [3, 3, 3]]; m.point = [opt.p0 ?? 1, opt.p1 ?? 2];
  m.start(); if (m.brains[m.actor()]) m.plan[m.actor()].at = 99; return m;
};
const tests = {
  rules() {
    check(RPS.resolve(ROCK, SCISSORS) === 1 && RPS.resolve(SCISSORS, PAPER) === 1 && RPS.resolve(PAPER, ROCK) === 1 && RPS.resolve(ROCK, ROCK) === 0, "바위 > 가위 > 보 > 바위");
    check(eq(CheatRules.CONFIG.counts, [4, 3, 2]) && CheatRules.CONFIG.wins === 4 && CheatRules.CONFIG.spots === 5 && CheatRules.MAX_MARKS === 2, "기본: 4·3·2장 · 4선승 · 5곳 · 표시 2곳까지");
  },
  setup_random() {
    const seen = new Set(); let ok = true;
    for (let s = 0; s < 60; s++) { const m = new GambleMatch(); m.setup(s, null, inert()); for (const h of m.hands) { if (eq(h.slice().sort(), [2, 3, 4]) === false) ok = false; seen.add(h.join()); } if (!(m.point[0] >= 0 && m.point[0] < 5)) ok = false; }
    check(ok && seen.size === 6, `가위·바위·보에 4·3·2장 무작위 (조합 ${seen.size}/6) · 포인트 5곳 중 하나`);
    const m = new GambleMatch(); m.setup(1, null, inert(), { counts: [5, 2, 1], wins: 3, spots: 7, ai_level: "high" });
    check(eq(m.hands[0].slice().sort(), [1, 2, 5]) && m.cfg.wins === 3 && m.spot_names.length === 7 && m.cfg.ai_level === "high", "개수·선승·곳 수·난이도 설정");
    const bad = CheatRules.normalize({ counts: [0, 3], wins: 99, spots: 1 }); check(eq(bad.counts, [4, 3, 2]) && bad.wins === 9 && bad.spots === 2, "잘못된 설정은 고침");
  },
  order() {
    const m = mk(2);
    check(m.phase === Phase.FIRST_PICK && m.first === 0 && m.why_not(1, "pick", ROCK) === "not_your_turn", "먼저 내는 사람이 고름 (상대는 기다림)");
    m.pick(ROCK); check(m.phase === Phase.SECOND_PICK && m.actor() === 1, "그다음 다른 사람이 고름");
    m.pick_by(1, SCISSORS); m.swap(-1); m.judge("pass");
    check(eq(m.score, [1, 0]) && eq(m.hands[0], [2, 3, 3]), "공개 → 이긴 쪽 1점 · 낸 카드는 손에서 빠짐 (승부가 난 판만)");
    m.next(); check(m.first === 1 && m.phase === Phase.FIRST_PICK, "다음 판은 먼저 내는 사람이 바뀜");
  },
  cheat_and_marks() {
    const m = mk(3, { humanFirst: false, p0: 1 }); m.pick_by(1, PAPER);
    check(m.why_not(1, "cheat") === "not_second" && m.why_not(0, "cheat") === "", "속임수는 나중 사람만");
    const r = m.act("cheat"); check(r.ok && r.card === PAPER && eq(m.marks, [1]), "속임수 → 먼저 낸 카드가 보임 · 내 포인트에 표시");
    check(m.why_not(0, "bluff", 1) !== "" && m.why_not(0, "bluff", 3) === "", "딴짓은 포인트가 아닌 곳만");
    m.act("bluff", 3); check(eq(m.marks, [1, 3]) && m.why_not(0, "bluff", 4) === "marks_full", "표시는 2곳까지");
    check(m.why_not(0, "attention") === "done", "속임수는 한 번");
    const m2 = mk(4, { humanFirst: false, p0: 0 }); m2.pick_by(1, ROCK);
    m2.act("bluff", 2); m2.act("bluff", 4); check(m2.why_not(0, "cheat") === "marks_full" && m2.why_not(0, "attention") === "", "딴짓 2곳이면 표시 속임수 ✗ · 시선 끌기는 됨");
    const r2 = m2.act("attention"); check(r2.card === ROCK && eq(m2.marks, [2, 4]) && m2.attention_left[0] === 0, "시선 끌기 = 표시 없이 속임수");
    m2.pick(PAPER); m2.next && 0; // 바꿔치기 물음은 AI
    const m3 = mk(5, { humanFirst: false }); m3.attention_left[0] = 0; m3.pick_by(1, ROCK); check(m3.why_not(0, "attention") === "no_uses", "시선 끌기는 매치 1번");
  },
  swap() {
    const m = mk(6); m.pick(ROCK); m.pick_by(1, PAPER);
    check(m.phase === Phase.SWAP_ASK && m.why_not(0, "swap", SCISSORS) === "" && m.why_not(1, "swap", ROCK) === "not_now", "둘 다 고른 뒤 먼저 낸 사람에게 바꿔치기 물음");
    m.swap(SCISSORS); check(m.picked[0] === SCISSORS && m.result === 1 && m.phase === Phase.REVEALED, "바꾼 카드로 공개 (가위 > 보)");
    m.judge("pass"); check(eq(m.hands[0], [3, 3, 2]), "바꾼 카드가 손에서 빠짐");
    const m2 = mk(7); m2.pick(ROCK); m2.pick_by(1, PAPER); m2.swap(-1); check(m2.picked[0] === ROCK && m2.result === -1, "안 바꾸면 그대로");
  },
  expose() {
    const ai = new AiBrain("low"); ai.allow.bluff = false; ai.allow.attention = false; ai.allow.swap = false;
    const m = mk(8, { p1: 2 }); m.pick(ROCK); m.act_by(1, "cheat"); m.act_by(1, "bluff", 4); m.pick_by(1, PAPER); m.swap(-1);
    check(m.ask && m.why_not(0, "judge", "spot:2") === "" && m.why_not(0, "judge", "spot:0") === "not_marked", "결과 뒤 표시된 곳만 고를 수 있음");
    const r = m.judge("spot:2"); check(r.hit && m.void_next && eq(m.score, [0, 0]), "포인트 적중 → 결과 무효");
    m.next(); check(m.phase === Phase.FIRST_PICK && m.round_index === 0 && eq(m.hands[0], [3, 3, 3]) && m.first === 0, "같은 판 다시 (카드는 손에)");
    const m2 = mk(9, { p1: 2 }); m2.pick(ROCK); m2.act_by(1, "cheat"); m2.act_by(1, "bluff", 4); m2.pick_by(1, PAPER); m2.swap(-1);
    const r2 = m2.judge("spot:4"); check(!r2.hit && eq(m2.score, [0, 1]), "딴짓한 곳을 고르면 헛짚음 · 결과 그대로");
  },
  detector() {
    const m = mk(10, { p1: 2 }); m.pick(ROCK); m.act_by(1, "attention"); m.pick_by(1, PAPER); m.swap(-1);
    const r = m.judge("detector"); check(r.cheated === true && m.ask && m.marks.length === 0, "거짓말탐지기 → 썼다 (시선 끌기여도) · 다시 판단");
    check(m.why_not(0, "judge", "detector") === "no_uses", "매치 1번");
    m.judge("pass"); check(eq(m.score, [0, 1]), "넘어가면 결과 그대로 (무효 없음)");
    const m2 = mk(11); m2.pick(ROCK); m2.pick_by(1, PAPER); m2.swap(-1); check(m2.judge("detector").cheated === false, "안 썼으면 안 썼다");
  },
  match_end() {
    const m = mk(12, { cfg: { wins: 2 } });
    for (let i = 0; i < 6 && !m.is_over(); i++) {
      if (m.first === 0) { m.pick(ROCK); m.pick_by(1, SCISSORS); m.swap(-1); m.judge("pass"); }
      else { m.plan[1].at = 99; m.pick_by(1, SCISSORS); m.pick(ROCK); }
      if (!m.is_over() && m.phase === Phase.REVEALED) m.next(); if (m.brains[m.actor()]) m.plan[m.actor()].at = 99;
    }
    check(m.is_over() && m.winner === 0 && m.end_reason === "WINS" && m.score[0] === 2, "2선승 → 끝");
  },
  ai_levels() {
    const low = new AiBrain("low"), high = new AiBrain("high");
    check(high.cheat > low.cheat && high.attention > low.attention && high.smart > low.smart && high.memory && !low.memory, "상 > 하 (속임수·시선 끌기·카드 고르기·기억)");
    const r = makeRng(1); check(high.choose(r, [1, 1, 1], ROCK) === PAPER, "상대 카드를 알면 이기는 카드");
    let sw = 0, other = 0; for (let i = 0; i < 200; i++) { const c = high.decide_swap(makeRng(i), { can: true, marks: [1], mine: ROCK, hand: [1, 1, 1] }); if (c === SCISSORS) sw++; else if (c !== -1) other++; }
    check(sw > 140 && other === 0 && high.decide_swap(makeRng(1), { can: true, marks: [], mine: ROCK, hand: [1, 1, 1] }) === -1, `표시를 보면 바꿔치기 — 상대가 보를 냈다고 보고 가위로 (${sw}/200) · 표시 없으면 안 바꿈`);
    let n = 0; for (let i = 0; i < 200; i++) if (high.decide_judge(makeRng(i), { marks: [1], can_detector: false, can_expose: true, result_for_me: -1 }) === "spot:1") n++;
    check(n > 120, `졌고 표시가 있으면 밝혀내기 (${n}/200)`);
    check(new AiBrain("mid").decide_judge(makeRng(3), { marks: [1], can_detector: false, can_expose: true, result_for_me: 1 }) === "pass", "이긴 결과는 무효로 안 함");
  },
  fixes_191() {
    const m = mk(20); m.pick(ROCK); m.pick_by(1, ROCK); m.swap(-1); m.judge("pass");
    check(eq(m.hands[0], [3, 3, 3]) && eq(m.hands[1], [3, 3, 3]) && eq(m.score, [0, 0]), "비기면 카드 개수 그대로");
    const g = mk(21, { p1: 2 }); g.pick(ROCK); g.act_by(1, "cheat"); g.pick_by(1, PAPER); g.swap(-1); g.judge("spot:2");
    check(g.point_found[1] && eq(g.hands[1], [3, 3, 3]), "포인트 적중 → 무효 · 카드 그대로 · 들킴 기록");
    g.next(); g.pick(ROCK);
    check(g.why_not(1, "cheat") === "point_found" && g.why_not(1, "attention") === "point_found" && g.why_not(1, "bluff", 0) === "", "포인트 들킨 사람은 속임수·시선 끌기 ✗ (딴짓은 됨)");
  },
  determinism() {
    const ev = (s) => { const m = new GambleMatch(); m.setup(s, new AiBrain("high"), new AiBrain("mid")); m.run_auto(); return JSON.stringify(m.events); };
    check(ev(5) === ev(5) && ev(5) !== ev(6), "같은 시드 = 같은 매치");
  },
  auto_sane() {
    let ok = true, r = 0;
    for (let s = 1; s <= 200; s++) { const m = new GambleMatch(); m.setup(s, new AiBrain("high"), new AiBrain("low")); m.run_auto(); ok = ok && m.is_over() && (m.end_reason === "WINS" || m.end_reason === "CARDS") && m.round_count <= 61; r += m.round_index + 1; }
    check(ok, "AI 대 AI 200판 정상"); console.log(`[TEST] auto avg_rounds=${(r / 200).toFixed(1)}`);
  },
};
const t0 = Date.now();
for (const [name, fn] of Object.entries(tests)) { const b = F; try { fn(); } catch (e) { F++; console.error(`  FAIL: ${name} threw ${e.stack}`); } console.log(`[TEST] name=${name} result=${F === b ? "PASS" : "FAIL"}`); }
console.log(`[TEST] checks_passed=${P} checks_failed=${F} ms=${Date.now() - t0}`);
process.exit(F > 0 ? 1 : 0);
