// VERSION: v0.26.1-web.1 — 2026-12-05 — 블라인드 다이스 = 합 큰 쪽 (더블 규칙 없음)
// 이전 VERSION: v0.26.0-web.1 — 2026-12-05 — 블라인드 다이스(친치로링 대신) · 포인트 리셋 · 탐지 차단 · 돋보기 시험
// 이전 VERSION: v0.25.0-web.1 — 2026-12-04 — 친치로링·포커 모드 시험 (족보 · 속임수로 보이는 것 · 바꿔치기 · 다이 · AI 끼리 끝남)
// 이전 VERSION: v0.23.0-web.1 — 2026-12-03 — 바꿔치기 = 고르기 전 미리 걸기(매치 1번) · 0장 종류가 있으면 비겨도 소비 · 손이 비면 1장씩
// 이전 VERSION: v0.22.0-web.1 — 2026-12-03 — 1회용도 막기에 걸림 · 이기거나 비기면 묻지 않고 넘어감 · 지면 물음
// 이전 VERSION: v0.21.0-web.1 — 2026-12-03 — 각자 종류별 6장 · 바꿔치기 = 상대가 고르는 동안(판에 1번) · 카드 개수 확인·포인트 옮기기 없앰 · 1회용 = 그 턴만 남은 곳 중 하나에 임시 포인트(짚히면 무효, 진짜 포인트는 안 들킴)
// 이전 VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력·상자·도구 시험 (이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/core.test.js
"use strict";
const { GameLog, RPS, BlindDice, Poker, CheatRules, AiBrain, GambleMatch, Phase } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (m, t) => m.events.some((e) => e.type === t);
const { ROCK, PAPER, SCISSORS } = RPS.Card;
const inert = () => { const b = new AiBrain("low"); for (const k of ["cheat", "bluff", "attention", "oneshot", "block", "bluff_limit", "stake", "swap", "expose", "detector"]) b.allow[k] = false; return b; };
// 사람(0) 대 AI(1) · 상자를 정해 줌
const mk = (seed, opt = {}) => {
  const m = new GambleMatch(); m.setup(seed, null, opt.ai || inert(), opt.cfg);
  m.start_first = opt.humanFirst === false ? 1 : 0; if (opt.hands) m.hands = opt.hands; m.point = [opt.p0 ?? 1, opt.p1 ?? 2];
  m.start(); if (m.brains[m.actor()]) m.plan[m.actor()].at = 99; return m;
};
// 내가 먼저 · 한 판 끝까지: 내 카드 a, 상대 b
const play = (m, a, b) => { if (m.first === 0) { m.pick(a); m.pick_by(1, b); m.judge("pass"); } else { m.pick_by(1, b); m.pick(a); m.judge_by(1, "pass"); } };
const tests = {
  config() {
    const c = CheatRules.CONFIG; check(c.per_type === 6 && c.hp === 5 && c.spots === 5 && CheatRules.MAX_MARKS === 2, "기본: 각자 종류별 6장 · 생명력 5 · 5곳 · 표시 2곳");
    const m = new GambleMatch(); m.setup(1, null, inert()); check(eq(m.hands, [[6, 6, 6], [6, 6, 6]]), "각자 가위·바위·보 6장씩");
    const n = new GambleMatch(); n.setup(1, null, inert(), { per_type: 3, hp: 3, spots: 6 }); check(eq(n.hands[1], [3, 3, 3]) && eq(n.hp, [3, 3]) && n.spot_names.length === 6, "장수·생명력·곳 수 설정");
    check(CheatRules.normalize({ per_type: 99, hp: 99 }).per_type === 30, "잘못된 설정은 고침");
    check(CheatRules.ONCE.reset === "second" && CheatRules.ONCE.magnify === "first" && CheatRules.ONCE.peek === undefined && CheatRules.ONCE.move === undefined, "카드 개수 확인·포인트 옮기기 없음");
  },
  hp_and_hands() {
    const m = mk(2);
    m.pick(ROCK); check(m.why_not(1, "pick", ROCK) === "", "상대 손은 따로 — 같은 종류도 고름");
    m.pick_by(1, SCISSORS); m.judge("pass");
    check(eq(m.hp, [5, 4]) && eq(m.hands, [[5, 6, 6], [6, 6, 5]]), "진 쪽 생명력 1칸 · 낸 카드는 각자 손에서 빠짐");
    m.next(); check(m.first === 1, "먼저 내는 사람 번갈아");
    m.pick_by(1, PAPER); m.pick(PAPER); m.judge_by(1, "pass"); check(eq(m.hp, [5, 4]) && eq(m.hands, [[5, 6, 6], [6, 6, 5]]), "비기면 생명력·카드 그대로");
    const e = mk(3, { hands: [[0, 6, 6], [6, 6, 6]] }); check(e.why_not(0, "pick", ROCK) === "empty" && e.pick(ROCK).ok === false, "내 손에 없는 종류는 못 냄");
    const k = mk(4, { cfg: { hp: 2 } }); play(k, ROCK, SCISSORS); k.next(); play(k, ROCK, SCISSORS);
    check(k.is_over() && k.winner === 0 && k.end_reason === "HP", "생명력 0 이면 매치 끝");
  },
  swap_before_pick() {
    const m = mk(20); check(m.why_not(0, "swap", PAPER) === "", "먼저 낼 때 카드 고르기 전에 바꿔치기 (막기·제한과 같은 때)");
    check(m.swap(PAPER).ok && m.swap_to === PAPER && m.why_not(0, "pick", PAPER) === "same_as_swap", "진짜 카드 = 보 · 보여 줄 카드는 다른 것");
    m.pick(ROCK); m.act_by(1, "cheat"); check(m.info === ROCK, "상대 속임수엔 보여 준 카드(바위)가 보임");
    m.pick_by(1, PAPER); check(m.picked[0] === PAPER && m.swapped && m.shown === ROCK, "공개 때 진짜 카드(보)로 바뀜");
    check(m.left.swap[0] === 0 && eq(m.hands[0], [6, 6, 6]), "매치 1번 · 비김(0장 종류 없음) → 카드 그대로");
    const f = mk(21); f.pick(ROCK); check(f.why_not(0, "swap", PAPER) === "first_pick_only", "고른 뒤엔 못 검");
    const g = mk(22, { hands: [[3, 0, 0], [6, 6, 6]] }); check(g.why_not(0, "swap", ROCK) === "one_type", "한 종류만 남으면 못 검");
  },
  draw_and_refill() {
    const d = mk(40, { hands: [[2, 0, 3], [6, 6, 6]] }); d.pick(ROCK); d.pick_by(1, ROCK);
    check(eq(d.hands, [[1, 0, 3], [6, 6, 6]]), "비김: 0장 종류가 있는 사람만 카드 소비");
    const r = mk(41, { hands: [[1, 0, 0], [1, 1, 1]] }); r.pick(ROCK); r.pick_by(1, SCISSORS);
    check(eq(r.hands[0], [1, 1, 1]) && !r.is_over() && r.stats.refills[0] === 1, "손이 비면 종류별 1장씩 다시 · 매치 계속");
  },
  ask_only_on_loss() {
    const w = mk(30); w.pick(ROCK); w.act_by(1, "bluff", 0); w.pick_by(1, SCISSORS); check(!w.ask && eq(w.hp, [5, 4]) && w.phase === Phase.REVEALED, "먼저 낸 사람이 이기면 묻지 않고 넘어감");
    const d = mk(31); d.pick(ROCK); d.pick_by(1, ROCK); check(!d.ask && eq(d.hp, [5, 5]), "비겨도 묻지 않음");
    const l = mk(32); l.pick(ROCK); l.pick_by(1, PAPER); check(l.ask && eq(l.hp, [5, 5]), "지면 물음 (판단 전엔 생명력 그대로)");
    l.judge("pass"); check(eq(l.hp, [4, 5]), "넘어가면 그때 1칸");
  },
  stake() {
    const m = mk(6); check(m.act("stake").ok && m.stake_by === 0, "2칸 걸기 — 내 고르는 차례");
    m.pick(ROCK); m.pick_by(1, PAPER); m.judge("pass"); check(eq(m.hp, [3, 5]), "건 판에 지면 2칸 (건 사람이 져도)");
    m.next(); m.pick_by(1, ROCK); check(m.why_not(0, "stake") === "no_uses", "매치에 1번");
    const o = mk(7); check(o.why_not(0, "stake") === "" && o.why_not(1, "stake") === "my_pick_only", "자기 고르는 차례에만");
  },
  block_and_limit() {
    const m = mk(8); check(m.act("block").ok, "먼저 낼 때 속임수 막기");
    m.pick(ROCK); check(m.why_not(1, "cheat") === "blocked" && m.why_not(1, "attention") === "blocked" && m.why_not(1, "oneshot") === "blocked", "막기 → 속임수·시선 끌기·1회용 모두 ✗");
    check(m.why_not(1, "bluff", 0) === "", "딴짓은 막기와 상관없음");
    const l = mk(9); check(l.act("bluff_limit").ok, "블러핑 제한"); l.pick(ROCK);
    check(l.act_by(1, "bluff", 0).ok && l.why_not(1, "bluff", 3) === "bluff_limited", "제한 → 그 턴 딴짓 1번만");
    l.pick_by(1, ROCK); l.judge("pass"); l.next(); l.pick_by(1, ROCK); l.pick(PAPER); l.judge_by(1, "pass"); l.next();
    l.pick(ROCK); check(l.why_not(1, "bluff", 0) === "bluff_limited", "상대가 나중에 내는 둘째 턴에도 (2턴 동안 1번 — 이미 씀)");
    l.pick_by(1, PAPER); l.judge("pass"); l.next(); l.pick_by(1, ROCK); l.pick(ROCK); l.judge_by(1, "pass"); l.next(); l.pick(ROCK);
    check(l.why_not(1, "bluff", 0) === "" && l.bluff_limit[1] === null, "셋째 턴부터 풀림");
    check(l.why_not(0, "bluff_limit") !== "", "제한은 매치에 1번");
  },
  oneshot() {
    const m = mk(10, { humanFirst: false, p0: 1 }); m.brains[1] = null; // 상대 판단을 손으로
    m.pick_by(1, PAPER); m.act("bluff", 3);
    const r = m.act("oneshot"); check(r.ok && r.card === PAPER && m.marks.length === 2, "1회용 속임수 — 카드 보임 · 표시 하나 더");
    const tmp = m.oneshot_spot; check(tmp !== 1 && tmp !== 3 && m.marks.includes(tmp), "임시 포인트 = 진짜 포인트·딴짓한 곳 말고 남은 곳 중 하나 · 그곳에 표시");
    m.pick(SCISSORS); m.judge_by(1, "spot:3", "test"); check(!m.void_next, "딴짓한 곳을 짚으면 헛짚음");
    const n = mk(15, { humanFirst: false, p0: 1 }); n.brains[1] = null; n.pick_by(1, PAPER); n.act("oneshot"); n.pick(SCISSORS); n.judge_by(1, "spot:" + n.oneshot_spot, "test");
    check(n.void_next && n.point_found[0] === false, "임시 포인트를 짚히면 무효 · 진짜 포인트는 안 들킴");
    n.next(); check(n.oneshot_spot === -1, "다음 판(다시 하기)엔 임시 포인트 없어짐");
    n.pick_by(1, PAPER); check(n.why_not(0, "oneshot") === "no_uses", "1회용은 매치 1번");
    const f = mk(11, { humanFirst: false, p0: 1 }); f.brains[1] = null; f.pick_by(1, ROCK); f.act("cheat"); f.pick(PAPER); f.judge_by(1, "spot:1", "test");
    check(f.point_found[0] && f.void_next, "보통 속임수는 포인트 들킴"); f.next(); f.pick_by(1, ROCK);
    check(f.why_not(0, "cheat") === "point_found" && f.why_not(0, "oneshot") === "", "들키면 속임수 ✗ · 1회용은 됨");
  },
  marks_expose_detector() {
    const m = mk(13, { humanFirst: false, p0: 1 }); m.pick_by(1, ROCK);
    m.act("bluff", 0); m.act("cheat"); check(m.marks.length === 2 && m.why_not(0, "bluff", 3) === "marks_full", "표시 2곳까지");
    m.pick(PAPER); check(m.ask === false || m.phase === Phase.REVEALED, "공개");
    const d = mk(14, { p1: 2 }); d.pick(ROCK); d.act_by(1, "cheat"); d.pick_by(1, PAPER); d
    const r = d.judge("detector"); check(r.ok && r.cheated && d.ask, "탐지기 = 썼는지만 · 다시 판단");
    d.judge("spot:2"); check(d.void_next && d.point_found[1] && eq(d.hp, [5, 5]), "밝혀내기 적중 → 무효(생명력 그대로)");
  },
  determinism() {
    const run = () => { const m = new GambleMatch(); m.setup(77, new AiBrain("mid"), new AiBrain("high")); m.run_auto(); return JSON.stringify([m.winner, m.hp, m.hands, m.stats]); };
    check(run() === run(), "같은 시드 = 같은 결과");
  },
  auto_sane() {
    let ok = true;
    for (let s = 0; s < 200; s++) { const m = new GambleMatch(); m.setup(s, new AiBrain(["low", "mid", "high"][s % 3]), new AiBrain("mid")); m.run_auto(); if (!m.is_over() || m.hands.flat().some((x) => x < 0) || m.round_count > 81 || m.end_reason !== "HP") ok = false; }
    check(ok, "AI 끼리 200매치 모두 끝남 · 상자 음수 없음");
  },
  dice_eval() {
    const r = (d) => BlindDice.eval(d).rank;
    check(BlindDice.eval([3, 3]).name === "합 6" && BlindDice.eval([2, 5]).name === "합 7", "블라인드 다이스 이름 = 합");
    check(r([6, 5]) > r([4, 4]) && r([1, 1]) < r([1, 2]) && r([2, 5]) === r([3, 4]) && r([3, 3]) === r([2, 4]), "합 큰 쪽 · 더블 특별 없음 · 같은 합 = 비김");
  },
  dice_flow() {
    const m = mk(5, { cfg: { mode: "dice" } });
    check(m.mode === "dice" && m.why_not(0, "pick", "keep") === "bad_arg", "블라인드 다이스는 굴리기만");
    check(m.pick("roll").ok && m.picked[0].dice.length === 2 && m.phase === Phase.SECOND_PICK, "굴림 = 바로 확정 → 상대 차례");
    check(m.act_by(1, "cheat").ok && m.info.rank === m.picked[0].rank, "속임수 = 먼저 굴린 결과가 보임");
    const w = mk(6, { cfg: { mode: "dice" } }); w.swap("strong"); w.pick("roll"); w.act_by(1, "cheat");
    check(w.info.name === "합 12", "바꿔치기 = 엿보는 상대에겐 가짜 결과");
    w.pick_by(1, "roll"); check(w.revealed && w.swapped, "둘 다 굴리면 동시 공개");
    const e = []; for (const x of m.pop_events()) e.push(x.type); check(!m.events.some((x) => x.type === "roll" && x.dice), "굴린 눈은 공개 전 이벤트에 없음");
  },
  reset_skill() {
    const m = mk(11, { humanFirst: false }); m.pick_by(1, ROCK); m.point_found[0] = true;
    check(m.why_not(0, "cheat") === "point_found", "들킨 상태면 속임수 ✗");
    const old = m.point[0]; check(m.act("reset").ok && m.point[0] !== old && !m.point_found[0], "리셋 = 다른 곳으로 · 들킴 풀림");
    check(m.why_not(0, "cheat") === "" && m.why_not(0, "reset") === "no_uses", "리셋 뒤 속임수 됨 · 매치 1번");
    const n = mk(12, { humanFirst: false }); n.pick_by(1, ROCK); n.act("cheat"); check(n.why_not(0, "reset") === "after_cheat", "속임수 쓴 뒤엔 리셋 ✗");
    const f = mk(13); check(f.why_not(0, "reset") === "not_second", "리셋은 나중에 낼 때만");
  },
  expose_block_skill() {
    const m = mk(14, { humanFirst: true }); m.pick(ROCK); m.act_by(1, "cheat"); check(m.act_by(1, "expose_block").ok, "탐지 차단 씀");
    m.pick_by(1, PAPER); check(m.ask && m.why_not(0, "judge", "spot:" + m.point[1]) === "expose_blocked" && m.why_not(0, "judge", "detector") === "", "차단 판엔 밝혀내기 ✗ · 탐지기는 됨");
    m.judge("pass"); m.next(); check(!m.expose_blocked, "다음 판엔 풀림");
  },
  magnify_skill() {
    const m = mk(15, { humanFirst: true, p1: 2 }); check(m.act("magnify", 2).ok && m.magnify.spot === 2, "돋보기 = 상대 몸 한 곳");
    m.pick(ROCK); m.act_by(1, "cheat");
    const hit = m.events.find((x) => x.type === "magnify_hit"); check(hit && hit.real && hit.by === 0, "그곳에 진짜 속임수 표시 → 바로 앎");
    const n = mk(16, { humanFirst: true, p1: 2 }); n.act("magnify", 3); n.pick(ROCK); n.act_by(1, "bluff", 3);
    const h2 = n.events.find((x) => x.type === "magnify_hit"); check(h2 && !h2.real, "딴짓이면 딴짓이라고 앎");
    check(n.why_not(0, "magnify") !== "", "판에 한 번");
    // AI 먼저 낼 때: 돋보기로 진짜를 봤으면 그곳을 짚음
    const a = mk(17, { humanFirst: false, p0: 1, ai: new AiBrain("high") }); a.brains[1].allow = {}; a.left.magnify[1] = 1; a.act_by(1, "magnify", 1); a.pick_by(1, ROCK);
    a.act("cheat"); a.pick(PAPER);
    check(a.void_next && a.point_found[0], "AI 가 돋보기로 본 포인트를 밝혀냄 → 무효");
  },
  poker_eval() {
    const c = (r, s) => (r - 2) * 4 + s, sc = (h) => Poker.score(h)[0];
    check(sc([c(10, 0), c(11, 0), c(12, 0), c(13, 0), c(14, 0)]) === 8 && sc([c(14, 1), c(2, 0), c(3, 0), c(4, 2), c(5, 3)]) === 4 && sc([c(9, 0), c(9, 1), c(9, 2), c(4, 0), c(4, 1)]) === 6 && sc([c(9, 0), c(9, 1), c(4, 2), c(4, 0), c(7, 1)]) === 2, "포커 족보");
    check(Poker.cmp(Poker.score([c(9, 0), c(9, 1), c(14, 2), c(4, 0), c(7, 1)]), Poker.score([c(9, 2), c(9, 3), c(13, 2), c(4, 1), c(7, 2)])) === 1, "같은 원페어 = 높은 카드");
    check(Poker.card_name(c(14, 0)) === "♠A" && Poker.card_name(c(10, 1)) === "♥10", "카드 이름");
  },
  poker_flow() {
    const m = mk(7, { cfg: { mode: "poker" } });
    check(m.ms.hand[0].length === 5 && m.ms.hand[1].length === 5 && m.ms.deck.length === 42, "5장씩 · 덱 42장");
    check(m.why_not(0, "pick", "fold") === "fold_second_only", "먼저 내는 사람은 다이 ✗");
    check(m.swap().ok && m.ms.sleeve[0] >= 0, "바꿔치기 = 소매 카드 1장");
    m.pick([0, 1]); check(m.phase === Phase.SECOND_PICK && m.ms.deck.length === 39, "교환 2장");
    m.act_by(1, "cheat"); check(m.info.cards.length === 5 && eq(m.info.cards, m.picked[0].cards), "속임수 = 먼저 낸 패 5장");
    m.pick_by(1, "fold"); check(m.result === 0 && eq(m.hp, [5, 5]) && !m.ask, "다이 = 비김 · 생명력 그대로");
  },
  modes_auto() {
    let ok = true;
    for (const mode of ["dice", "poker"]) for (let s = 0; s < 60; s++) { const m = new GambleMatch(); m.setup(s, new AiBrain(["low", "mid", "high"][s % 3]), new AiBrain("mid"), { mode }); m.run_auto(); if (!m.is_over() || m.end_reason !== "HP") ok = false; }
    check(ok, "블라인드 다이스·포커 AI 끼리 60매치씩 모두 생명력으로 끝남");
  },
};
for (const [n, f] of Object.entries(tests)) { const p = P, q = F; f(); console.log(`[TEST] ${n} pass=${P - p} fail=${F - q}`); }
console.log(`[TEST] total pass=${P} fail=${F}`); process.exit(F ? 1 : 0);
