// VERSION: v0.17.0-web.1 — 2026-12-02 — 시험 바꿈: 게이지·미니게임 시험 지움 · 물건 왼쪽·오른쪽(반사경 넣기·빼기·옮기기 · 만지는 척) · 밝혀내기 협력자·왼쪽·오른쪽 · AI 계획
// 이전 VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조 시험으로 다시 씀: 칩(시작 최소 6 · 판 걸기 · 칩 0 이면 끝 · 노예 측 2배) · 왕 방어 3가지(매치 1번씩 · 막는 것) ·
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
    check(eq(CheatRules.SLAVE_ACTIONS, ["touch_left", "touch_right", "mirror_left", "mirror_right", "acc", "idle", "attention"]) && eq(CheatRules.KING_DEFENSES, ["fake", "cover", "wrap"]) && eq(CheatRules.EXPOSE_KINDS, ["acc", "left", "right", "detector"]),
      "노예 행동 7 · 왕 방어 3 · 결과 뒤 4 (협력자·왼쪽·오른쪽·탐지기)");
    check(CheatRules.LOOK_OF.touch_left === CheatRules.LOOK_OF.mirror_left && CheatRules.LOOK_OF.acc === CheatRules.LOOK_OF.idle && CheatRules.LOOK_OF.touch_left !== CheatRules.LOOK_OF.touch_right, "왕 눈엔 만지기 = 반사경 넣고 빼기 (그 쪽 물건) · 협력자 = 딴짓");
    check(CheatRules.AI_ACTIONS.length === 12, "상대 행동 켜기·끄기 12가지");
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
    check(m.slave === 0 && m.phase === Phase.KING_TURN && CheatRules.SLAVE_ACTIONS.every((k) => m.why_not(0, k) === ""), "왕이 고르는 중엔 노예 행동 7가지 모두 됨 (미니게임·게이지 없음)");
    m.commit_by(1, CITIZEN);
    check(m.phase === Phase.SLAVE_TURN && CheatRules.SLAVE_ACTIONS.every((k) => m.why_not(0, k) === "king_choosing_only"), "왕이 내면 (내 차례엔) 못 함");
    const m2 = hm(6); check(m2.why_not(0, "touch_left") === "not_slave", "왕은 노예 행동 못 함");
    check(CheatRules.GAUGE_MAX === undefined && CheatRules.minigame_params === undefined, "의심 게이지·미니게임 값 없음");
  },
  mirror_place() {
    const m = new GambleMatch(); m.setup(7, null, brain("inert"), 20, "left");
    check(m.mirror_at[0] === "left" && m.mirror_at[1] === "", "준비 때 반사경 자리 (사람 = 왼쪽 · inert AI = 없음)");
    m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 30;
    const r = m.act("mirror_right");
    check(r.ok && r.what === "mirror_moved" && m.mirror_at[0] === "right" && eq(m.seen, ["right"]), "오른쪽에 넣기 → 왼쪽에서 옮겨짐 · 왕 눈엔 '오른쪽 물건을 만짐'");
    check(m.why_not(0, "mirror_right") === "done", "턴마다 각각 1번");
    const r2 = m.act("mirror_left"); check(r2.what === "mirror_moved" && m.mirror_at[0] === "left", "다시 왼쪽으로");
    m.commit_by(1, CITIZEN); m.commit(CITIZEN); m.answer_expose("pass"); m.next(); m.set_bet && m.phase === Phase.BET && m.set_bet(1);
    const m3 = new GambleMatch(); m3.setup(8, null, brain("inert"), 20, "left"); m3.round_index = 0; m3.start(); m3.set_bet(1); m3.plan[1].commit_at = 30;
    check(m3.act("mirror_left").what === "mirror_out" && m3.mirror_at[0] === "", "같은 쪽 = 빼기");
    check(m3.act("mirror_right").what === "mirror_in" && m3.mirror_at[0] === "right", "없을 때 = 넣기");
  },
  touch() {
    const m = new GambleMatch(); m.setup(9, null, brain("inert"), 20, "left"); m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 30;
    const r = m.act("touch_right");
    check(r.ok && r.what === "touch_empty" && !m.cheated.mirror && eq(m.seen, ["right"]) && m.stats.baits[0] === 1, "빈 물건 만지는 척 = 미끼 (오른쪽 만짐으로 보임)");
    const r2 = m.act("touch_left");
    check(r2.what === "touch_mirror" && m.cheated.mirror && eq(m.seen, ["right", "left"]), "반사경 든 물건 만지기 = 속임수 (왕 눈엔 똑같이 '만짐')");
    m.commit_by(1, KING);
    const ev = first(m, "info"); check(ev && ev.source === "mirror" && ev.card === KING, "왕이 내면 왕 카드가 보임");
    const m2 = new GambleMatch(); m2.setup(10, null, brain("inert"), 20, ""); m2.round_index = 0; m2.start(); m2.set_bet(1); m2.plan[1].commit_at = 30;
    m2.act("touch_left"); m2.act("touch_right"); m2.commit_by(1, KING); check(!first(m2, "info"), "반사경을 안 넣었으면 만져도 못 봄");
  },
  acc_and_idle() {
    const m = hm(11, brain("inert"), { round: 1 });
    m.act("idle"); check(!m.cheated.acc && eq(m.seen, ["signal"]), "딴짓 = 미끼 (손짓으로 보임)");
    m.act("acc"); check(m.cheated.acc && eq(m.seen, ["signal"]), "협력자 = 바로 (미니게임 없음) · 똑같이 손짓");
    m.commit_by(1, CITIZEN); check((first(m, "info") || {}).source === "acc", "왕이 내면 협력자 신호");
  },
  defenses_block() {
    const cases = [["touch_left", "cover", "", "cover"], ["touch_left", "wrap", "mirror", ""], ["acc", "wrap", "", "wrap"], ["acc", "cover", "acc", ""]];
    for (const [cheat, def, want_src, want_block] of cases) {
      const m = km(12); m.mirror_at[1] = "left"; m.defend(def); m.act_by(1, cheat); m.commit(KING);
      check(m.info.source === want_src && m.info.blocked === want_block, `${cheat} vs ${def} → ${want_src || "막힘 " + want_block}`);
    }
    const m = km(13); m.mirror_at[1] = "right"; m.defend("fake"); m.act_by(1, "touch_right"); m.commit(KING);
    check(m.info.source === "mirror" && m.info.card === CITIZEN && m.info.fake, "바꿔치기 → 가짜가 보임 (왕 → 시민)");
  },
  attention() {
    const m = new GambleMatch(); m.setup(14, null, brain("inert"), 20, "left"); m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 30;
    check(m.act("attention").ok && m.attention_on(), "시선 끌기 → 4초");
    const r = m.act("touch_left"); m.act("mirror_right");
    check(r.hidden && m.cheated.mirror && m.seen.length === 0 && !first(m, "signal") && m.mirror_at[0] === "right", "시선 끌기 중 만지기·반사경 옮기기는 왕에게 안 보임");
    run(m, 4.1); check(!m.attention_on(), "4초 뒤 끝");
    m.act("acc"); check(eq(m.seen, ["signal"]), "끝난 뒤엔 다시 보임");
    m.commit_by(1, CITIZEN); m.commit(CITIZEN); m.answer_expose("pass"); m.next();
    check(m.attention_next_round() === 4 && m.attention_block[0] === 0, "세 판마다 1번 (4판부터)");
  },
  expose_after_result() {
    // 사람 왕 · AI 노예 반사경 = 왼쪽
    const mk = (seed) => { const m = km(seed); m.mirror_at[1] = "left"; return m; };
    const m = mk(15); m.act_by(1, "touch_left"); m.commit(KING); m.commit_by(1, ASSASSIN);
    check(m.phase === Phase.REVEALED && m.ask && eq(m.chips, [20, 20]) && ["acc", "left", "right", "detector", "pass"].every((k) => m.why_not(0, "expose", k) === ""), "공개 → 물음: 협력자·왼쪽·오른쪽·탐지기·넘어가기");
    m.next(); check(m.ask, "답하기 전엔 다음 ✗");
    const r = m.answer_expose("left");
    check(r.hit && m.void_next && eq(m.chips, [20, 20]) && m.lost_tool.mirror[1] && m.mirror_at[1] === "" && m.exp_left.left[0] === 0, "왼쪽 물건 밝혀내기 → 반사경 → 압수 · 결과 무효");
    m.next(); check(m.phase === Phase.KING_TURN && m.why_not(1, "mirror_left") === "mirror_lost", "같은 턴 다시 · 반사경을 다시 못 넣음");
    const m2 = mk(16); m2.act_by(1, "touch_left"); m2.commit(KING); m2.commit_by(1, ASSASSIN);
    const r2 = m2.answer_expose("right");
    check(!r2.hit && eq(m2.chips, [14, 26]) && m2.exp_left.right[0] === 0 && m2.mirror_at[1] === "left", "빈 쪽(오른쪽) → 헛짚음 · 결과 그대로");
    const m3 = mk(17); m3.act_by(1, "touch_right"); m3.commit(CITIZEN); m3.commit_by(1, CITIZEN);
    check(m3.answer_expose("left").hit, "그 턴에 안 만졌어도 반사경이 든 물건이면 걸림 (물건 안에 있음)");
    const m4 = mk(18); m4.act_by(1, "acc"); m4.commit(KING); m4.commit_by(1, ASSASSIN);
    const r4 = m4.answer_expose("acc"); check(r4.hit && m4.void_next && m4.lost_tool.acc[1], "협력자 밝혀내기 → 협력자 떠남");
    const m5 = mk(19); m5.act_by(1, "touch_left"); m5.commit(KING); m5.commit_by(1, ASSASSIN);
    const r5 = m5.answer_expose("detector"); check(r5.hit && eq(r5.caught, ["mirror"]) && m5.mirror_at[1] === "", "거짓말탐지기 → 이번 턴 쓴 반사경 확실히");
    const m6 = mk(20); m6.act_by(1, "touch_right"); m6.act_by(1, "idle"); m6.commit(KING); m6.commit_by(1, ASSASSIN);
    const r6 = m6.answer_expose("detector"); check(!r6.hit && m6.exp_left.detector[0] === 0 && eq(m6.chips, [14, 26]), "미끼만 했으면 탐지기도 헛짚음 · 1번 씀");
    const m7 = mk(21); m7.act_by(1, "touch_left"); m7.commit(KING); m7.commit_by(1, CITIZEN);
    const r7 = m7.answer_expose("left"); check(r7.hit && !m7.void_next && eq(m7.chips, [23, 17]), "왕이 이긴 결과 → 그대로 · 압수만");
    const m8 = km(22); for (const k of ["acc", "left", "right", "detector"]) m8.exp_left[k][0] = 0; m8.commit(CITIZEN); m8.commit_by(1, CITIZEN);
    check(!m8.ask && !first(m8, "ask_expose"), "결과 뒤 도구가 없으면 묻지 않음");
  },
  ai_slave_plan() {
    const b = brain("cheater", { cheat_rate: 1.0, bait_rate: 1.0, attention_rate: 1.0, mirror_pref: 1.0, move_rate: 0 });
    let ok = true;
    for (let i = 0; i < 50; i++) { const st = b.slave_plan(makeRng(i), { can: () => true, mirror_at: "left" }); if (st[st.length - 1] !== "touch_left" || st[st.length - 2] !== "attention") ok = false; }
    check(ok, "계획: 시선 끌기 → 반사경 든 쪽 만지기");
    let bait = true; for (let i = 0; i < 50; i++) { const st = b.slave_plan(makeRng(i), { can: () => true, mirror_at: "left" }); if (st.includes("touch_right") === false && st.includes("idle") === false) bait = false; }
    check(bait, "미끼 = 빈 쪽 만지기 또는 딴짓");
    const mv = brain("cheater", { move_rate: 1.0, cheat_rate: 1.0, mirror_pref: 1.0, bait_rate: 0, attention_rate: 0 });
    const st = mv.slave_plan(makeRng(3), { can: () => true, mirror_at: "left" });
    check(st[0] === "mirror_right" && st[st.length - 1] === "touch_right", "반사경을 옮기면 옮긴 쪽을 만짐");
    b.set_allowed("mirror", false); b.set_allowed("acc", false); b.set_allowed("attention", false);
    let none = true; for (let i = 0; i < 50; i++) { const s2 = b.slave_plan(makeRng(i), { can: () => true, mirror_at: "left" }); if (s2.some((k) => ["touch_left", "acc", "attention"].includes(k))) none = false; }
    check(none, "끈 행동은 안 함");
    const cnt = (kind) => { let n = 0; for (let sd = 300; sd < 400; sd++) { const g = new GambleMatch(); g.setup(sd, null, brain(kind), 20); if (g.mirror_at[1]) n++; } return n; };
    check(cnt("honest") === 0 && cnt("cheater") === 100, "AI 반사경: 정직은 안 넣고 딜러는 늘 넣음");
  },
  ai_king() {
    const k = brain("watcher");
    let cover = 0; const r = makeRng(3);
    for (let i = 0; i < 200; i++) if (k.king_defense(r, { seen: ["left"], attention_seen: false, left: { fake: 1, cover: 1, wrap: 1 } }).cover) cover++;
    check(cover > 120, `물건을 만지면 가리기 (${cover}/200)`);
    const left = { acc: 1, left: 1, right: 1, detector: 1 };
    let pass = 0; for (let i = 0; i < 200; i++) if (k.decide_expose(r, { lost: false, seen: [], attention_seen: false, left }) === "pass") pass++;
    check(pass === 200, "단서도 없고 안 졌으면 넘어감");
    let side = 0, wrong = 0; for (let i = 0; i < 300; i++) { const c = k.decide_expose(r, { lost: true, seen: ["right"], attention_seen: false, left }); if (c === "right") side++; if (c === "left" || c === "acc") wrong++; }
    check(side > 60 && wrong === 0, `졌고 오른쪽을 만졌으면 오른쪽 밝혀내기 (${side}/300 · 다른 쪽 ${wrong})`);
    const m = new GambleMatch(); m.setup(23, null, brain("inert"), 20, "left"); m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 1.0;
    m.act("touch_left"); run(m, 1.1);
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
