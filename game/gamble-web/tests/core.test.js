// VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조 시험으로 다시 씀: 칩(시작 최소 6 · 판 걸기 · 칩 0 이면 끝 · 노예 측 2배) · 왕 방어 3가지(매치 1번씩 · 막는 것) ·
//   노예 행동 5가지(왕이 고르는 중만 · 미니게임 · 미끼 · 시선 끌기 = 확실·안 보임) · 의심 게이지(오름·다 차면 못 함·난이도) · 결과 뒤 밝혀내기·거짓말탐지기 · AI 계획·결정 · 결정성
// 이전 VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없음 · 공개 뒤 '속임수를 밝힐까?' 시험 (그 전 이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/core.test.js   (실패가 있으면 종료 코드 1)
"use strict";
const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, makeRng } = require("../core.js");
GameLog.level = GameLog.Level.ERROR; // 시험 중 일부러 내는 거절 경고는 숨김
const DT = 0.05;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const brain = (kind, kw = {}) => { const b = new AiBrain(); b.configure(kind); Object.assign(b, kw); return b; };
const { KING, CITIZEN, ASSASSIN } = RankCards.Card;
const first = (m, t) => m.events.find((e) => e.type === t) || null;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const run = (m, sec, g = "") => { for (let i = 0; i < Math.ceil(sec / DT - 1e-9); i++) m.tick(DT, g); };
// 사람(자리 0) · AI(자리 1) 매치 — opt.round = 1 이면 사람이 노예 (2판)
const hm = (seed, ai, opt = {}) => {
  const m = new GambleMatch(); m.setup(seed, null, ai || brain("inert"), opt.chips || 20);
  if (opt.round === 1) m.round_index = 0;
  m.start(); m.set_bet(opt.bet || 3);
  if (m.brains[m.king]) m.plan[m.king].commit_at = opt.king_at || 30.0; // AI 왕은 오래 고르게
  return m;
};
// 사람 왕 · AI 노예 (inert = 미니게임 늘 성공)
const km = (seed) => { const m = new GambleMatch(); m.setup(seed, null, brain("inert"), 20); m.start(); m.set_bet(3); return m; };

const tests = {
  rules_table() {
    check(RankCards.resolve(KING, CITIZEN) === 1 && RankCards.resolve(CITIZEN, ASSASSIN) === 1 && RankCards.resolve(ASSASSIN, KING) === 1 && RankCards.resolve(CITIZEN, CITIZEN) === 0, "왕 > 시민 > 암살자 > 왕");
    check(CheatRules.START_CHIPS_MIN === 6 && RankCards.WIN_POINTS[0] === 1 && RankCards.WIN_POINTS[1] === 2, "시작 칩 최소 6 · 이긴 칩 왕 측 ×1 · 노예 측 ×2");
    check(eq(CheatRules.SLAVE_ACTIONS, ["idle", "acc", "mirror", "empty", "attention"]) && eq(CheatRules.KING_DEFENSES, ["fake", "cover", "wrap"]) && eq(CheatRules.EXPOSE_KINDS, ["mirror", "acc", "detector"]),
      "노예 행동 5 · 왕 방어 3 · 결과 뒤 3");
    check(CheatRules.LOOK_OF.mirror === CheatRules.LOOK_OF.empty && CheatRules.LOOK_OF.acc === CheatRules.LOOK_OF.idle && CheatRules.LOOK_OF.mirror !== CheatRules.LOOK_OF.acc, "왕 눈엔 반사경 = 빈 물건 · 협력자 = 딴짓 (미끼)");
    check(CheatRules.AI_ACTIONS.length === 11, "상대 행동 켜기·끄기 11가지");
  },
  chips_and_bet() {
    const m = new GambleMatch(); m.setup(1, null, brain("inert"), 3);
    check(m.chips[0] === 6 && m.chips[1] === 6, "시작 칩은 6 아래로 못 함 (3 → 6)");
    m.start(); check(m.phase === Phase.BET && m.max_bet() === 6, "판 시작 = 걸기 (최대 = 적은 쪽 칩)");
    check(!m.set_bet(0).ok && !m.set_bet(7).ok && m.phase === Phase.BET, "1 미만·가진 칩 넘게는 못 걺");
    check(m.set_bet(4).ok && m.bet === 4 && m.phase === Phase.KING_TURN && m.king === 0, "4개 걸기 → 왕 턴 (1판은 사람이 왕)");
    m.commit(KING); m.commit_by(1, CITIZEN); // 왕 승
    check(m.phase === Phase.REVEALED && m.ask && m.answer_expose("pass").ok && eq(m.chips, [10, 2]) && m.round_over, "왕 측 승 → 건 칩 × 1 (4)");
    m.next(); check(m.phase === Phase.BET && m.max_bet() === 2 && m.king === 1, "다음 판: 다시 걸기 · 최대는 적은 쪽 칩(2)");
    m.set_bet(2); m.plan[1].commit_at = 30; m.commit_by(1, KING); m.commit(ASSASSIN); // 노예(사람) 승
    check(eq(m.chips, [12, 0]) && m.is_over() && m.winner === 0 && m.end_reason === "CHIPS", "노예 측 승 → ×2 (상대 칩까지) · 상대 칩 0 → 매치 끝");
    const m2 = km(2); m2.set_bet; m2.commit(CITIZEN); m2.commit_by(1, ASSASSIN); m2.answer_expose("pass");
    check(eq(m2.chips, [23, 17]), "시민 > 암살자 = 왕 측 승 ×1");
  },
  king_defenses() {
    const m = hm(3);
    check(m.defend("cover").ok && m.defend("wrap").ok && m.defend("fake").ok && m.defense.cover && m.defense.wrap && m.defense.fake, "고르는 중 가리기·손으로 감싸기·바꿔치기");
    check(m.why_not(0, "cover") === "done", "같은 턴 두 번 ✗");
    m.commit(CITIZEN); check(m.why_not(0, "fake") === "choosing_only", "낸 뒤엔 못 함");
    m.commit_by(1, CITIZEN); m.answer_expose("pass"); m.next();
    check(m.phase === Phase.KING_TURN && ["fake", "cover", "wrap"].every((k) => m.why_not(0, k) === "no_uses"), "매치에 각각 1번 — 다음 턴엔 없음");
    const m2 = hm(4, brain("inert"), { round: 1 }); check(m2.why_not(0, "cover") === "not_king", "노예는 방어 못 함");
  },
  slave_actions_window() {
    const m = hm(5, brain("inert"), { round: 1 });
    check(m.slave === 0 && m.phase === Phase.KING_TURN && CheatRules.SLAVE_ACTIONS.every((k) => m.why_not(0, k) === ""), "왕이 고르는 중엔 노예 행동 5가지 모두 됨");
    m.commit_by(1, CITIZEN);
    check(m.phase === Phase.SLAVE_TURN && CheatRules.SLAVE_ACTIONS.every((k) => m.why_not(0, k) === "king_choosing_only"), "왕이 내면 (내 차례엔) 못 함");
    const m2 = hm(6); check(m2.why_not(0, "mirror") === "not_slave", "왕은 노예 행동 못 함");
  },
  minigame_mirror() {
    const m = hm(7, brain("inert"), { round: 1 });
    const r = m.act("mirror");
    check(r.ok && r.minigame && r.minigame.type === "timing" && m.pending && m.why_not(0, "acc") === "busy" && !m.cheated.mirror, "반사경 들기 → 타이밍 미니게임 (하는 동안 다른 행동 ✗)");
    check(m.finish_act(true).ok && m.cheated.mirror && eq(m.seen, ["object"]) && m.gauge[0] === CheatRules.GAUGE_ADD.mirror, "성공 → 반사경 준비 · 왕은 '물건'을 봄 · 게이지 +");
    m.commit_by(1, KING);
    const ev = first(m, "info"); check(ev && ev.source === "mirror" && ev.card === KING && m.info.card === KING, "왕이 내면 왕 카드가 보임");
    check(m.why_not(0, "mirror") === "king_choosing_only", "왕이 낸 뒤엔 ✗");
  },
  minigame_fail_and_bait() {
    const m = hm(8, brain("inert"), { round: 1 });
    m.act("acc"); const p = m.pending.params;
    check(p.type === "sequence" && p.length >= 4, "협력자 = 순서 미니게임");
    m.finish_act(false);
    check(!m.cheated.acc && eq(m.seen, ["signal"]) && m.gauge[0] === CheatRules.GAUGE_ADD.acc + CheatRules.GAUGE_ADD.fail && m.stats.cheat_fails[0] === 1, "실패 → 속임수 없음 · 모양은 보임 · 게이지 더");
    check(m.why_not(0, "acc") === "done", "턴에 한 번");
    m.act("empty"); m.finish_act(true); m.act("idle"); m.finish_act(true);
    check(!m.cheated.mirror && m.stats.baits[0] === 2 && eq(m.seen.slice().sort(), ["object", "signal"]), "빈 물건·딴짓 = 미끼 (속임수 아님, 모양만)");
    m.commit_by(1, CITIZEN); check(!first(m, "info"), "미끼로는 카드를 못 봄");
  },
  defenses_block() {
    const cases = [["mirror", "cover", "", "cover"], ["mirror", "wrap", "mirror", ""], ["acc", "wrap", "", "wrap"], ["acc", "cover", "acc", ""]];
    for (const [cheat, def, want_src, want_block] of cases) {
      const m = km(9); m.defend(def); m.act_by(1, cheat); m.commit(KING);
      check(m.info.source === want_src && m.info.blocked === want_block, `${cheat} vs ${def} → ${want_src || "막힘 " + want_block}`);
    }
    const m = km(10); m.defend("fake"); m.act_by(1, "mirror"); m.commit(KING);
    check(m.info.source === "mirror" && m.info.card === CITIZEN && m.info.fake, "바꿔치기 → 가짜가 보임 (왕 → 시민)");
  },
  attention() {
    const m = hm(11, brain("inert"), { round: 1 });
    check(m.act("attention").ok && m.attention_on() && m.seen.length === 0 && m.gauge[0] === CheatRules.GAUGE_ADD.attention, "시선 끌기 → 4초 · 게이지 +");
    const r = m.act("acc");
    check(r.ok && r.auto && !m.pending && m.cheated.acc && m.seen.length === 0 && !first(m, "signal"), "시선 끌기 중 속임수 = 미니게임 없이 확실 · 왕에게 안 보임");
    run(m, 4.1); check(!m.attention_on(), "4초 뒤 끝");
    m.act("mirror"); check(!!m.pending, "끝난 뒤엔 다시 미니게임");
    check(m.why_not(0, "attention") === "busy" || m.why_not(0, "attention") === "done", "턴에 한 번");
    m.finish_act(true); m.commit_by(1, CITIZEN); m.commit(CITIZEN);
    if (m.ask) m.answer_expose("pass");
    m.next(); if (m.phase === Phase.BET) { m.set_bet(1); } if (m.brains[m.king]) m.plan[m.king].commit_at = 30;
    check(m.round_index <= 2 && m.why_not(m.slave, "attention") !== "", "같은 세 판 묶음엔 다시 못 씀 (4판부터)");
    check(m.attention_next_round() === 4, "다음 묶음 = 4판");
  },
  gauge() {
    const m = hm(12, brain("inert"), { round: 1 });
    const d0 = m.difficulty(0), p0 = CheatRules.minigame_params("mirror", d0), s0 = CheatRules.minigame_params("acc", d0);
    run(m, 2.0, "obj"); check(Math.abs(m.gauge[0] - 2 * CheatRules.GAUGE_GAZE_PER_SEC) < 0.6, `시선이 내 물건에 있으면 점점 오름 (${m.gauge[0].toFixed(1)})`);
    run(m, 1.0, ""); const g = m.gauge[0]; run(m, 1.0, ""); check(m.gauge[0] === g, "딴 데 보면 안 오름");
    m.gauge[0] = 80; const p1 = CheatRules.minigame_params("mirror", m.difficulty(0)), s1 = CheatRules.minigame_params("acc", m.difficulty(0));
    check(p1.zone < p0.zone && p1.speed > p0.speed && s1.length > s0.length && s1.seconds < s0.seconds, "게이지가 높을수록 미니게임이 어려움 (칸 좁게·빠르게·길게·짧은 시간)");
    m.gauge[0] = 100;
    check(CheatRules.SLAVE_ACTIONS.every((k) => m.why_not(0, k) === "gauge_full"), "게이지가 다 차면 그 행동들 못 함");
    m.commit_by(1, CITIZEN); m.commit(CITIZEN); if (m.ask) m.answer_expose("pass"); m.next();
    check(m.gauge[0] === 100 - CheatRules.GAUGE_ROUND_DECAY || m.phase === Phase.KING_TURN, "새 판마다 조금 내려감");
    const m2 = hm(13, brain("inert"), { round: 1 }); m2.gauge[0] = 100; m2.commit_by(1, CITIZEN); m2.commit(ASSASSIN); m2.next();
    check(m2.phase === Phase.BET && m2.gauge[0] === 100 - CheatRules.GAUGE_ROUND_DECAY, `새 판 게이지 −${CheatRules.GAUGE_ROUND_DECAY}`);
  },
  expose_after_result() {
    const m = km(14); m.act_by(1, "mirror"); m.commit(KING); m.commit_by(1, ASSASSIN);
    check(m.phase === Phase.REVEALED && m.ask && eq(m.chips, [20, 20]) && m.why_not(0, "expose", "acc") === "", "공개 → 물음 (칩은 답할 때까지 그대로)");
    m.next(); check(m.ask && m.phase === Phase.REVEALED, "답하기 전엔 다음 ✗");
    const r = m.answer_expose("mirror");
    check(r.ok && r.hit && m.void_next && eq(m.chips, [20, 20]) && m.lost_tool.mirror[1] && m.strikes[1] === 1 && m.exp_left.mirror[0] === 0, "반사경 밝혀내기 적중 → 결과 무효 · 반사경 압수");
    m.next(); check(m.phase === Phase.KING_TURN && m.hands[0].length === 5 && m.why_not(1, "mirror") === "mirror_lost", "같은 턴 다시 · 노예는 반사경을 더 못 씀");
    const m2 = km(15); m2.act_by(1, "mirror"); m2.commit(KING); m2.commit_by(1, ASSASSIN);
    const r2 = m2.answer_expose("acc");
    check(r2.ok && !r2.hit && eq(m2.chips, [14, 26]) && m2.exp_left.acc[0] === 0 && !m2.lost_tool.mirror[1], "협력자로 짚으면 헛짚음 → 결과 그대로 (노예 측 +6) · 협력자 밝혀내기는 씀");
    const m3 = km(16); m3.act_by(1, "acc"); m3.commit(KING); m3.commit_by(1, ASSASSIN);
    const r3 = m3.answer_expose("detector");
    check(r3.ok && r3.hit && eq(r3.caught, ["acc"]) && m3.void_next && m3.lost_tool.acc[1], "거짓말탐지기 → 협력자 확실히 · 결과 무효");
    const m4 = km(17); m4.act_by(1, "empty"); m4.commit(KING); m4.commit_by(1, ASSASSIN);
    const r4 = m4.answer_expose("detector");
    check(r4.ok && !r4.hit && m4.exp_left.detector[0] === 0 && eq(m4.chips, [14, 26]), "미끼만 했으면 탐지기도 헛짚음 · 1번 씀");
    const m5 = km(18); m5.act_by(1, "mirror"); m5.commit(KING); m5.commit_by(1, CITIZEN);
    const r5 = m5.answer_expose("mirror");
    check(r5.hit && !m5.void_next && eq(m5.chips, [23, 17]) && m5.lost_tool.mirror[1], "왕이 이긴 결과 → 결과 그대로 · 반사경만 압수");
    const m6 = km(19); m6.exp_left.mirror[0] = 0; m6.exp_left.acc[0] = 0; m6.exp_left.detector[0] = 0; m6.commit(CITIZEN); m6.commit_by(1, CITIZEN);
    check(m6.phase === Phase.REVEALED && !m6.ask && !first(m6, "ask_expose"), "결과 뒤 도구가 없으면 묻지 않음");
    check(m.why_not(1, "expose", "mirror") === "not_king" && m6.why_not(0, "expose", "pass") === "after_result", "왕만 · 물을 때만");
  },
  ai_slave_plan() {
    const b = brain("cheater", { cheat_rate: 1.0, bait_rate: 1.0, attention_rate: 1.0 });
    let att = 0, cheat = 0, order = true;
    for (let i = 0; i < 50; i++) { const s = b.slave_plan(makeRng(i), { can: () => true }); if (s.includes("attention")) att++; if (s.includes("mirror") || s.includes("acc")) cheat++; if (s.indexOf("attention") !== s.length - 2) order = false; }
    check(att === 50 && cheat === 50 && order, "계획: 속임수 · 시선 끌기는 속임수 바로 앞");
    b.set_allowed("mirror", false); b.set_allowed("acc", false); b.set_allowed("attention", false);
    let none = true; for (let i = 0; i < 50; i++) { const s = b.slave_plan(makeRng(i), { can: () => true }); if (s.some((k) => ["mirror", "acc", "attention"].includes(k))) none = false; }
    check(none, "끈 행동은 안 함");
    const m = new GambleMatch(); m.setup(20, null, brain("cheater", { cheat_rate: 1.0, attention_rate: 0, bait_rate: 0, skill: 1.0 }), 20); m.start(); m.set_bet(1);
    run(m, 5.5); check(m.stats.cheats[1] + m.stats.cheat_fails[1] === 1 && m.seen.length === 1, "AI 노예: 왕(사람)이 고르는 동안 속임수 · 모양이 보임");
  },
  ai_king() {
    const k = brain("watcher");
    let cover = 0; const r = makeRng(3);
    for (let i = 0; i < 200; i++) if (k.king_defense(r, { seen: ["object"], attention_seen: false, left: { fake: 1, cover: 1, wrap: 1 } }).cover) cover++;
    check(cover > 120, `물건을 보면 가리기 (${cover}/200)`);
    const left = { mirror: 1, acc: 1, detector: 1 };
    let pass = 0; for (let i = 0; i < 200; i++) if (k.decide_expose(r, { lost: false, seen: [], attention_seen: false, left }) === "pass") pass++;
    check(pass === 200, "단서도 없고 안 졌으면 넘어감");
    let used = 0; for (let i = 0; i < 200; i++) if (k.decide_expose(r, { lost: true, seen: ["object"], attention_seen: false, left }) !== "pass") used++;
    check(used > 80, `졌고 물건을 봤으면 자주 밝혀내기·탐지기 (${used}/200)`);
    const m = new GambleMatch(); m.setup(21, null, brain("inert"), 20); m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 1.0;
    m.act("mirror"); m.finish_act(true); run(m, 1.1);
    check(m.phase === Phase.SLAVE_TURN && m.info.source === "mirror", "AI 왕이 내면 (사람) 노예가 카드를 봄");
  },
  timeout() {
    const m = hm(22); m.set_time_limit(true); run(m, 30.5);
    check(first(m, "timeout") && m.phase === Phase.SLAVE_TURN, "시간 제한 켜면 30초에 아무 카드");
    const m2 = hm(23); run(m2, 40); check(m2.phase === Phase.KING_TURN && !first(m2, "timeout"), "기본(끔)은 기다림");
  },
  determinism() {
    const ev = (s) => { const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("watcher"), 20); m.run_auto(); return JSON.stringify(m.events); };
    check(ev(777) === ev(777) && ev(777) !== ev(778), "같은 시드 = 같은 매치");
  },
  auto_match_sane() {
    let ok = true, rounds = 0, caught = 0;
    for (let s = 1; s <= 100; s++) {
      const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("gambler"), 20); m.run_auto();
      ok = ok && m.is_over() && (m.end_reason === "CHIPS" || m.end_reason === "ROUNDS") && m.chips[0] + m.chips[1] === 40 && (m.end_reason !== "CHIPS" || Math.min(...m.chips) === 0);
      rounds += m.round_index + 1; caught += m.strikes[0] + m.strikes[1];
    }
    check(ok, "AI 대 AI 100판 정상 (칩 합 그대로 · 한쪽 칩 0 이면 끝)"); console.log(`[TEST] auto_matches=100 avg_rounds=${(rounds / 100).toFixed(1)} caught_total=${caught}`);
  },
};
const t0 = Date.now();
for (const [name, fn] of Object.entries(tests)) {
  const before = F;
  try { fn(); } catch (e) { F++; console.error(`  FAIL: ${name} threw ${e.stack}`); }
  console.log(`[TEST] name=${name} result=${F === before ? "PASS" : "FAIL"}`);
}
console.log(`[TEST] checks_passed=${P} checks_failed=${F} ms=${Date.now() - t0}`);
process.exit(F > 0 ? 1 : 0);
