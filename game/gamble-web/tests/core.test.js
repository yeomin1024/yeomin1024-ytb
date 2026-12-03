// VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력(5칸·설정·지면 1칸) · 2칸 걸기(1번) · 함께 쓰는 상자(7·6·5 무작위·종류만 고름·다 떨어짐) ·
//   속임수 막기 · 블러핑 제한(2턴 동안 1번) · 포인트 옮기기(들킴 풀림) · 1회용 속임수(포인트 아닌 곳 표시 · 막기·들킴 무시) · 카드 개수 확인 + 이전 규칙(번갈아·표시 2곳·밝혀내기·탐지기)
// 이전 VERSION: v0.19.1-web.1 — 2026-12-03 — 손패·9판 4선승 시험 (이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/core.test.js
"use strict";
const { GameLog, RPS, CheatRules, AiBrain, GambleMatch, Phase } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (m, t) => m.events.some((e) => e.type === t);
const { ROCK, PAPER, SCISSORS } = RPS.Card;
const inert = () => { const b = new AiBrain("low"); for (const k of ["cheat", "bluff", "attention", "oneshot", "move", "block", "bluff_limit", "stake", "peek", "swap", "expose", "detector"]) b.allow[k] = false; return b; };
// 사람(0) 대 AI(1) · 상자를 정해 줌
const mk = (seed, opt = {}) => {
  const m = new GambleMatch(); m.setup(seed, null, opt.ai || inert(), opt.cfg);
  m.start_first = opt.humanFirst === false ? 1 : 0; m.box = opt.box || [6, 6, 6]; m.point = [opt.p0 ?? 1, opt.p1 ?? 2];
  m.start(); if (m.brains[m.actor()]) m.plan[m.actor()].at = 99; return m;
};
// 내가 먼저 · 한 판 끝까지: 내 카드 a, 상대 b
const play = (m, a, b) => { if (m.first === 0) { m.pick(a); m.pick_by(1, b); m.swap(-1); m.judge("pass"); } else { m.pick_by(1, b); m.pick(a); m.judge_by(1, "pass"); } };
const tests = {
  config() {
    const c = CheatRules.CONFIG; check(eq(c.counts, [7, 6, 5]) && c.hp === 5 && c.spots === 5 && CheatRules.MAX_MARKS === 2, "기본: 상자 7·6·5 · 생명력 5 · 5곳 · 표시 2곳");
    const seen = new Set(); for (let s = 0; s < 60; s++) { const m = new GambleMatch(); m.setup(s, null, inert()); seen.add(m.box.join()); if (!eq(m.box.slice().sort(), [5, 6, 7])) seen.add("bad"); }
    check(!seen.has("bad") && seen.size === 6, `종류별 7·6·5장 무작위 (${seen.size}/6)`);
    const m = new GambleMatch(); m.setup(1, null, inert(), { counts: [3, 2, 1], hp: 3, spots: 6 }); check(eq(m.box.slice().sort(), [1, 2, 3]) && eq(m.hp, [3, 3]) && m.spot_names.length === 6, "개수·생명력·곳 수 설정");
    const bad = CheatRules.normalize({ counts: [0, 3], hp: 99 }); check(eq(bad.counts, [7, 6, 5]) && bad.hp === 20, "잘못된 설정은 고침");
  },
  hp_and_box() {
    const m = mk(2);
    m.pick(ROCK); check(m.avail(ROCK) === 5, "고른 카드는 이번 판 동안 상자에서 빠진 셈");
    m.pick_by(1, SCISSORS); m.swap(-1); m.judge("pass");
    check(eq(m.hp, [5, 4]) && eq(m.box, [5, 6, 5]), "진 쪽 생명력 1칸 · 낸 카드는 상자에서 빠짐");
    m.next(); check(m.first === 1, "먼저 내는 사람 번갈아");
    m.pick_by(1, PAPER); m.pick(PAPER); m.judge_by(1, "pass"); check(eq(m.hp, [5, 4]) && eq(m.box, [5, 6, 5]), "비기면 생명력·상자 그대로");
    const e = mk(3, { box: [1, 5, 5] }); e.pick(ROCK); check(e.why_not(1, "pick", ROCK) === "empty" && e.pick_by(1, ROCK).ok === false && has(e, "empty"), "다 떨어진 종류는 못 고름 (상대가 마지막 장을 가져감)");
    const k = mk(4, { cfg: { hp: 2 } }); play(k, ROCK, SCISSORS); k.next(); play(k, ROCK, SCISSORS);
    check(k.is_over() && k.winner === 0 && k.end_reason === "HP", "생명력 0 이면 매치 끝");
    const b = mk(5, { box: [1, 1, 0] }); play(b, ROCK, PAPER); check(b.is_over() && b.end_reason === "BOX" && b.winner === 1, "상자가 비면 생명력 많은 쪽");
  },
  stake() {
    const m = mk(6); check(m.act("stake").ok && m.stake_by === 0, "2칸 걸기 — 내 고르는 차례");
    m.pick(ROCK); m.pick_by(1, PAPER); m.swap(-1); m.judge("pass"); check(eq(m.hp, [3, 5]), "건 판에 지면 2칸 (건 사람이 져도)");
    m.next(); m.pick_by(1, ROCK); check(m.why_not(0, "stake") === "no_uses", "매치에 1번");
    const o = mk(7); check(o.why_not(0, "stake") === "" && o.why_not(1, "stake") === "my_pick_only", "자기 고르는 차례에만");
  },
  block_and_limit() {
    const m = mk(8); check(m.act("block").ok, "먼저 낼 때 속임수 막기");
    m.pick(ROCK); check(m.why_not(1, "cheat") === "blocked" && m.why_not(1, "attention") === "blocked" && m.why_not(1, "oneshot") === "", "막기 → 속임수·시선 끌기 ✗ · 1회용은 됨");
    check(m.why_not(1, "bluff", 0) === "", "딴짓은 막기와 상관없음");
    const l = mk(9); check(l.act("bluff_limit").ok, "블러핑 제한"); l.pick(ROCK);
    check(l.act_by(1, "bluff", 0).ok && l.why_not(1, "bluff", 3) === "bluff_limited", "제한 → 그 턴 딴짓 1번만");
    l.pick_by(1, ROCK); l.swap(-1); l.judge("pass"); l.next(); l.pick_by(1, ROCK); l.pick(PAPER); l.judge_by(1, "pass"); l.next();
    l.pick(ROCK); check(l.why_not(1, "bluff", 0) === "bluff_limited", "상대가 나중에 내는 둘째 턴에도 (2턴 동안 1번 — 이미 씀)");
    l.pick_by(1, PAPER); l.swap(-1); l.judge("pass"); l.next(); l.pick_by(1, ROCK); l.pick(ROCK); l.judge_by(1, "pass"); l.next(); l.pick(ROCK);
    check(l.why_not(1, "bluff", 0) === "" && l.bluff_limit[1] === null, "셋째 턴부터 풀림");
    check(l.why_not(0, "bluff_limit") !== "", "제한은 매치에 1번");
  },
  attack_tools() {
    const m = mk(10, { humanFirst: false, p0: 1 }); m.brains[1] = null; // 상대 판단을 손으로
    m.pick_by(1, PAPER); check(m.act("move", 1).ok === false && m.act("move", 3).ok && m.point[0] === 3, "포인트 옮기기 (같은 곳 ✗)");
    check(m.why_not(0, "move", 4) === "no_uses", "옮기기 매치 1번");
    const r = m.act("oneshot"); check(r.ok && r.card === PAPER && m.marks.length === 1 && m.marks[0] !== 3, "1회용 속임수 — 카드 보임 · 표시는 포인트 아닌 곳");
    check(m.why_not(0, "cheat") === "done", "한 판에 속임수 하나");
    m.pick(SCISSORS); m.swap_by(1, -1); m.judge_by(1, "spot:" + m.marks[0], "test"); check(!m.void_next && m.point_found[0] === false, "1회용 표시를 짚으면 헛짚음");
    // 들킨 뒤 옮기면 다시 속임수
    const f = mk(11, { humanFirst: false, p0: 1 }); f.brains[1] = null; f.pick_by(1, ROCK); f.act("cheat"); f.pick(PAPER); f.swap_by(1, -1); f.judge_by(1, "spot:1", "test");
    check(f.point_found[0] && f.void_next, "포인트 들킴"); f.next(); f.pick_by(1, ROCK); f.pick(ROCK); f.swap_by(1, -1); f.judge_by(1, "pass"); f.next(); f.pick(ROCK); f.pick_by(1, ROCK); f.swap(-1); f.judge("pass"); f.next(); f.pick_by(1, ROCK);
    check(f.why_not(0, "cheat") === "point_found" && f.why_not(0, "oneshot") === "", "들키면 속임수 ✗ · 1회용은 됨");
    f.act("move", 4); check(!f.point_found[0] && f.why_not(0, "cheat") === "", "옮기면 들킴 풀림");
  },
  peek() {
    const m = mk(12, { box: [3, 2, 1] }); const r = m.act("peek"); check(r.ok && eq(r.box, [3, 2, 1]) && m.why_not(0, "peek") === "no_uses", "카드 개수 확인 1번");
  },
  marks_expose_detector() {
    const m = mk(13, { humanFirst: false, p0: 1 }); m.pick_by(1, ROCK);
    m.act("bluff", 0); m.act("cheat"); check(m.marks.length === 2 && m.why_not(0, "bluff", 3) === "marks_full", "표시 2곳까지");
    m.pick(PAPER); check(m.ask === false || m.phase === Phase.REVEALED, "공개");
    const d = mk(14, { p1: 2 }); d.pick(ROCK); d.act_by(1, "cheat"); d.pick_by(1, PAPER); d.swap(-1);
    const r = d.judge("detector"); check(r.ok && r.cheated && d.ask, "탐지기 = 썼는지만 · 다시 판단");
    d.judge("spot:2"); check(d.void_next && d.point_found[1] && eq(d.hp, [5, 5]), "밝혀내기 적중 → 무효(생명력 그대로)");
  },
  determinism() {
    const run = () => { const m = new GambleMatch(); m.setup(77, new AiBrain("mid"), new AiBrain("high")); m.run_auto(); return JSON.stringify([m.winner, m.hp, m.box, m.stats]); };
    check(run() === run(), "같은 시드 = 같은 결과");
  },
  auto_sane() {
    let ok = true;
    for (let s = 0; s < 200; s++) { const m = new GambleMatch(); m.setup(s, new AiBrain(["low", "mid", "high"][s % 3]), new AiBrain("mid")); m.run_auto(); if (!m.is_over() || m.box.some((x) => x < 0) || m.round_count > 81) ok = false; }
    check(ok, "AI 끼리 200매치 모두 끝남 · 상자 음수 없음");
  },
};
for (const [n, f] of Object.entries(tests)) { const p = P, q = F; f(); console.log(`[TEST] ${n} pass=${P - p} fail=${F - q}`); }
console.log(`[TEST] total pass=${P} fail=${F}`); process.exit(F ? 1 : 0);
