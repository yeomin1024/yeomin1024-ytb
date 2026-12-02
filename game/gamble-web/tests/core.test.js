// VERSION: v0.18.1-web.1 — 2026-12-02 — 시험 바꿈: 속임수·딴짓은 왕이 낸 뒤(노예 차례) · 거짓말탐지기 = 썼는지만 알려 주고 다시 판단(압수·무효 없음)
// 이전 VERSION: v0.18.0-web.1 — 2026-12-02 — 시험 다시 씀: 수단 숨길 곳(물건·몸·팔 소매) · 속임수 사용하기 = 그곳 티 · 딴짓 = 수단 없는 곳 하나 티 · 밝혀내기 물건 확인·몸 수색·팔 소매 확인 · 칩 · 왕 방어 2 · 거짓말탐지기 · AI
// 이전 VERSION: v0.17.0-web.1 — 2026-12-02 — 물건 왼쪽·오른쪽 · 밝혀내기 협력자·왼쪽·오른쪽 시험 (그 전 이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/core.test.js   (실패가 있으면 종료 코드 1)
"use strict";
const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, makeRng } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
const DT = 0.05;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const brain = (kind, kw = {}) => { const b = new AiBrain(); b.configure(kind); Object.assign(b, kw); return b; };
const { KING, CITIZEN, ASSASSIN } = RankCards.Card;
const first = (m, t) => m.events.find((e) => e.type === t) || null;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const run = (m, sec) => { for (let i = 0; i < Math.ceil(sec / DT - 1e-9); i++) m.tick(DT); };
// 사람 노예 (2판) · AI 왕은 오래 고름 · 수단 자리 tool
const sm = (seed, tool = "sleeve", ai = brain("inert"), card = KING) => { const m = new GambleMatch(); m.setup(seed, null, ai, 20, tool); m.round_index = 0; m.start(); m.set_bet(3); m.commit_by(1, card); return m; };
// 사람 왕 (1판) · AI 노예(inert — 스스로 안 함) 수단 자리 tool
const km = (seed, tool = "body") => { const m = new GambleMatch(); m.setup(seed, null, brain("inert"), 20); m.start(); m.tool_at[1] = tool; m.set_bet(3); return m; };
const slaveTurn = (m, card) => { m.commit(card); m.plan[1].commit_at = 30; m.plan[1].steps = []; }; // 사람 왕이 냄 → AI 노예 차례 (스스로는 안 함)

const tests = {
  rules_table() {
    check(RankCards.resolve(KING, CITIZEN) === 1 && RankCards.resolve(CITIZEN, ASSASSIN) === 1 && RankCards.resolve(ASSASSIN, KING) === 1, "왕 > 시민 > 암살자 > 왕");
    check(eq(CheatRules.SPOTS, ["obj", "body", "sleeve"]) && eq(CheatRules.SLAVE_ACTIONS, ["cheat", "bluff_obj", "bluff_body", "bluff_sleeve"]), "숨길 곳 3 · 노예 행동 = 속임수 사용하기 + 딴짓 3곳");
    check(eq(CheatRules.EXPOSE_KINDS, ["obj", "body", "sleeve", "detector"]) && eq(CheatRules.KING_DEFENSES, ["fake", "cover"]), "밝혀내기 = 물건 확인·몸 수색·팔 소매 확인 + 거짓말탐지기 · 왕 방어 바꿔치기·가리기");
    check(CheatRules.START_CHIPS_MIN === 6 && RankCards.WIN_POINTS[1] === 2 && CheatRules.AI_ACTIONS.length === 6, "칩 최소 6 · 노예 측 ×2 · 상대 행동 6가지");
  },
  chips_and_bet() {
    const m = new GambleMatch(); m.setup(1, null, brain("inert"), 3);
    check(eq(m.chips, [6, 6]), "시작 칩 최소 6");
    m.start(); check(m.phase === Phase.BET && !m.set_bet(7).ok && m.set_bet(4).ok, "걸기 1 ~ 적은 쪽 칩");
    m.commit(KING); m.commit_by(1, CITIZEN); m.answer_expose("pass");
    check(eq(m.chips, [10, 2]) && m.round_over, "왕 측 승 × 1");
    m.next(); m.set_bet(2); m.plan[1].commit_at = 30; m.commit_by(1, KING); m.commit(ASSASSIN);
    check(eq(m.chips, [12, 0]) && m.is_over() && m.end_reason === "CHIPS", "노예 측 승 × 2 · 상대 칩 0 → 끝");
  },
  tool_place() {
    const m = new GambleMatch(); m.setup(2, null, brain("inert"), 20, "obj");
    check(m.tool_at[0] === "obj", "준비 때 숨길 곳");
    m.round_index = 0; m.start();
    check(m.phase === Phase.BET && m.set_tool(0, "body").ok && m.tool_at[0] === "body" && m.set_tool(0, "").ok && m.tool_at[0] === "", "판 걸기 때 바꾸거나 빼기");
    m.set_tool(0, "sleeve"); m.set_bet(1); m.plan[1].commit_at = 30;
    check(!m.set_tool(0, "obj").ok && m.tool_at[0] === "sleeve", "턴 중엔 못 바꿈");
    const cnt = (kind) => { let n = 0; for (let sd = 300; sd < 400; sd++) { const g = new GambleMatch(); g.setup(sd, null, brain(kind), 20); g.start(); if (g.slave === 1 && g.tool_at[1]) n++; } return n; };
    check(cnt("honest") === 0 && cnt("cheater") === 100, "AI: 정직은 안 넣고 딜러는 늘 넣음 (판마다 곳을 새로)");
  },
  cheat_tell() {
    const m0 = new GambleMatch(); m0.setup(3, null, brain("inert"), 20, "sleeve"); m0.round_index = 0; m0.start(); m0.set_bet(1); m0.plan[1].commit_at = 30;
    check(m0.phase === Phase.KING_TURN && ["cheat", "bluff_obj"].every((k) => m0.why_not(0, k) === "after_king_commit"), "왕이 고르는 중엔 속임수·딴짓 ✗ (왕이 낸 뒤에)");
    const m = sm(3, "sleeve");
    check(m.phase === Phase.SLAVE_TURN && m.why_not(0, "cheat") === "", "왕이 내면 (내 차례) 속임수 가능");
    check(m.why_not(0, "bluff_sleeve") === "tool_here" && m.why_not(0, "bluff_obj") === "", "수단이 있는 곳엔 딴짓 못 함");
    const r = m.act("cheat");
    check(r.ok && r.spot === "sleeve" && eq(m.tells, ["sleeve"]) && m.cheated && (first(m, "tell") || {}).spot === "sleeve", "속임수 사용하기 → 수단이 든 팔 소매가 티 남");
    check(m.why_not(0, "cheat") === "done", "턴에 한 번");
    check((first(m, "info") || {}).card === KING && m.info.card === KING, "속임수를 쓰면 바로 왕 카드가 보임");
    m.commit(ASSASSIN); check(m.phase === Phase.REVEALED && m.why_not(0, "bluff_obj") === "after_king_commit", "내가 내면 끝");
  },
  bluff() {
    const m = sm(4, "sleeve");
    m.act("bluff_body");
    check(eq(m.tells, ["body"]) && !m.cheated && m.stats.bluffs[0] === 1, "딴짓 — 몸 → 몸이 티 남 (속임수 아님)");
    check(m.why_not(0, "bluff_obj") === "done", "딴짓은 한 곳만");
    m.act("cheat"); check(eq(m.tells, ["body", "sleeve"]), "속임수까지 → 티 두 곳 (왕은 어느 쪽이 진짜인지 모름)");
    const m2 = sm(5, "");
    check(m2.why_not(0, "cheat") === "no_tool" && m2.why_not(0, "bluff_sleeve") === "", "수단을 안 넣었으면 속임수 ✗ · 딴짓은 어디든");
    m2.act("bluff_obj"); check(!first(m2, "info"), "딴짓만으론 카드를 못 봄");
    const m3 = hm_slave_window(6);
    check(m3, "내가 낸 뒤엔 노예 행동 ✗");
  },
  defenses() {
    const m = km(7, "obj"); m.defend("cover"); slaveTurn(m, KING); m.act_by(1, "cheat");
    check(m.info.blocked && m.info.card === -1 && first(m, "info_blocked"), "가리기 → 막힘");
    const m2 = km(8, "obj"); m2.defend("fake"); slaveTurn(m2, KING); m2.act_by(1, "cheat");
    check(m2.info.card === CITIZEN && m2.info.fake, "바꿔치기 → 가짜 (왕 → 시민)");
    const m3 = km(19, "obj"); m3.defend("fake"); slaveTurn(m3, CITIZEN); m3.commit_by(1, CITIZEN); m3.answer_expose("pass"); m3.next(); // 비김 → 같은 판 다음 턴
    check(m3.king === 0 && m3.why_not(0, "fake") === "no_uses" && m3.why_not(0, "cover") === "", "매치에 각각 1번");
  },
  expose() {
    const m = km(9, "body"); slaveTurn(m, KING); m.act_by(1, "cheat"); m.commit_by(1, ASSASSIN);
    check(m.ask && ["obj", "body", "sleeve", "detector", "pass"].every((k) => m.why_not(0, "expose", k) === ""), "결과 뒤: 물건 확인·몸 수색·팔 소매 확인·탐지기·넘어가기");
    const r = m.answer_expose("body");
    check(r.hit && r.where === "body" && m.void_next && eq(m.chips, [20, 20]) && m.tool_lost[1] && m.tool_at[1] === "", "몸 수색 → 수단 발견 · 압수 · 결과 무효");
    m.next(); m.commit(KING); m.plan[1].steps = [];
    check(m.phase === Phase.SLAVE_TURN && m.why_not(1, "cheat") === "tool_lost" && m.exp_left.body[0] === 0, "같은 턴 다시 · 압수돼서 속임수 ✗ · 몸 수색은 다 씀");
    const m2 = km(10, "body"); slaveTurn(m2, KING); m2.act_by(1, "bluff_sleeve"); m2.act_by(1, "cheat"); m2.commit_by(1, ASSASSIN);
    const r2 = m2.answer_expose("sleeve");
    check(!r2.hit && eq(m2.chips, [14, 26]) && m2.exp_left.sleeve[0] === 0 && !m2.tool_lost[1], "딴짓한 소매를 확인 → 헛짚음 (블러핑에 속음) · 결과 그대로");
    const m3 = km(11, "obj"); slaveTurn(m3, CITIZEN); m3.commit_by(1, CITIZEN);
    check(m3.answer_expose("obj").hit, "그 턴에 안 썼어도 수단이 그곳에 있으면 걸림");
    const m4 = km(12, "sleeve"); slaveTurn(m4, KING); m4.act_by(1, "bluff_obj"); m4.act_by(1, "cheat"); m4.commit_by(1, ASSASSIN);
    const r4 = m4.answer_expose("detector");
    check(r4.ok && r4.detector && r4.cheated === true && m4.ask && !m4.tool_lost[1] && !m4.void_next && eq(m4.chips, [20, 20]) && (first(m4, "detector") || {}).cheated === true,
      "거짓말탐지기 → '썼다'만 알려 줌 · 압수·무효 없음 · 다시 판단");
    check(m4.why_not(0, "expose", "detector") === "no_uses" && m4.why_not(0, "expose", "sleeve") === "", "탐지기는 매치 1번 · 이어서 밝혀내기 가능");
    check(m4.answer_expose("sleeve").hit && m4.void_next, "→ 소매 확인 적중 · 결과 무효");
    const m5 = km(13, "sleeve"); slaveTurn(m5, KING); m5.act_by(1, "bluff_obj"); m5.commit_by(1, ASSASSIN);
    const r5 = m5.answer_expose("detector");
    check(r5.cheated === false && m5.ask && m5.exp_left.detector[0] === 0, "딴짓만 했으면 '안 썼다' · 다시 판단");
    m5.answer_expose("pass"); check(eq(m5.chips, [14, 26]) && !m5.ask, "넘어가면 결과 그대로");
    const m6 = km(14, "body"); slaveTurn(m6, KING); m6.act_by(1, "cheat"); m6.commit_by(1, CITIZEN);
    check(m6.answer_expose("body").hit && !m6.void_next && eq(m6.chips, [23, 17]), "왕이 이긴 결과 → 그대로 · 압수만");
    const m7 = km(15); for (const k of CheatRules.EXPOSE_KINDS) m7.exp_left[k][0] = 0; slaveTurn(m7, CITIZEN); m7.commit_by(1, CITIZEN);
    check(!m7.ask, "결과 뒤 도구가 없으면 묻지 않음");
  },
  ai_slave() {
    const b = brain("cheater", { cheat_rate: 1, bluff_rate: 1 });
    let ok = true;
    for (let i = 0; i < 60; i++) {
      const g = new GambleMatch(); g.setup(i, null, brain("inert"), 20); g.start(); g.tool_at[1] = CheatRules.SPOTS[i % 3]; g.set_bet(1); g.commit(CITIZEN);
      const st = b.slave_plan(makeRng(i), { can: (k) => g.why_not(1, k) === "" });
      if (!st.includes("cheat") || st.length !== 2 || st[1] === "bluff_" + g.tool_at[1]) ok = false;
    }
    check(ok, "AI 노예: 속임수 + 수단 없는 곳 딴짓");
    const m = new GambleMatch(); m.setup(16, null, brain("cheater", { cheat_rate: 1, bluff_rate: 1, carry: 1 }), 20); m.start(); m.set_bet(1);
    run(m, 3); check(m.tells.length === 0, "왕(사람)이 고르는 동안엔 아무것도 안 함");
    m.commit(KING); let at = null; for (let i = 0; i < 120 && m.phase === Phase.SLAVE_TURN; i++) { m.tick(DT); if (m.tells.length === 2 && at === null) at = m.committed[1]; }
    check(m.tells.length === 2 && m.cheated && m.tells.includes(m.tool_at[1]) && at === -1, "왕이 낸 뒤 AI 노예가 티 두 곳 → 그 다음에 냄");
    b.set_allowed("cheat", false); b.set_allowed("bluff", false);
    check(b.slave_plan(makeRng(1), { can: () => true }).length === 0, "끈 행동은 안 함");
  },
  ai_king() {
    const k = brain("watcher"), r = makeRng(3), left = { obj: 1, body: 1, sleeve: 1, detector: 1 };
    let c0 = 0, c3 = 0; for (let i = 0; i < 400; i++) { if (k.king_defense(r, { sus: 0, left: { fake: 1, cover: 1 } }).cover) c0++; if (k.king_defense(r, { sus: 3, left: { fake: 1, cover: 1 } }).cover) c3++; }
    check(c3 > c0 && c0 > 20, `가리기는 상대가 전에 티를 많이 냈을수록 (${c0} → ${c3} / 400)`);
    const ka = []; for (let i = 0; i < 100; i++) { ka.push(k.decide_expose(r, { lost: true, tells: ["body", "obj"], left, known: false }), k.decide_expose(r, { lost: false, tells: ["body"], left: { obj: 1, body: 1, sleeve: 1, detector: 0 }, known: true })); }
    check(ka.filter((x, i) => i % 2 === 0).every((x) => x === "pass") && ka.filter((x, i) => i % 2 === 1).every((x) => x === "body"), "탐지기 '안 씀' → 넘어감 · '씀' → 티 난 곳 확인");
    let pass = 0; for (let i = 0; i < 200; i++) if (k.decide_expose(r, { lost: false, tells: [], left }) === "pass") pass++;
    check(pass === 200, "티도 없고 안 졌으면 넘어감");
    const cnt = { obj: 0, body: 0, sleeve: 0 }; for (let i = 0; i < 600; i++) { const c = k.decide_expose(r, { lost: true, tells: ["body", "sleeve"], left }); if (cnt[c] !== undefined) cnt[c]++; }
    check(cnt.obj === 0 && cnt.body > 60 && cnt.sleeve > 60, `티 난 곳만 확인 — 둘이면 반반 (몸 ${cnt.body} · 소매 ${cnt.sleeve} · 물건 ${cnt.obj})`);
    const kb = brain("inert"); kb.set_allowed("cover", false); kb.set_allowed("fake", false);
    const m = new GambleMatch(); m.setup(17, null, kb, 20, "obj"); m.round_index = 0; m.start(); m.set_bet(1); m.plan[1].commit_at = 1.0;
    run(m, 1.1); m.act("cheat"); check(m.phase === Phase.SLAVE_TURN && m.info.card >= 0, "AI 왕이 낸 뒤 (사람) 노예가 속임수 → 카드를 봄");
    const kd = brain("watcher", { detector_rate: 10, expose_rate: 10 });
    const g = new GambleMatch(); g.setup(18, null, kd, 20, "body"); g.round_index = 0; g.start(); g.set_bet(1); g.plan[1].commit_at = 0.1; run(g, 0.2);
    g.act("cheat"); g.act("bluff_obj"); g.commit(ASSASSIN);
    const dev = first(g, "detector"), ex = first(g, "expose");
    check(g.king === 1 && !!dev && dev.cheated && !!ex && ["obj", "body"].includes(ex.choice), `AI 왕: 탐지기('썼다') → 이어서 티 난 곳 확인 (${ex && ex.choice})`);
  },
  timeout() {
    const m = km(18); m.set_time_limit(true); run(m, 30.5); check(first(m, "timeout") && m.phase === Phase.SLAVE_TURN, "시간 제한 켜면 30초에 아무 카드");
  },
  determinism() {
    const ev = (s) => { const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("watcher"), 20); m.run_auto(); return JSON.stringify(m.events); };
    check(ev(777) === ev(777) && ev(777) !== ev(778), "같은 시드 = 같은 매치");
  },
  auto_match_sane() {
    let ok = true, rounds = 0;
    for (let s = 1; s <= 100; s++) {
      const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("gambler"), 20); m.run_auto();
      ok = ok && m.is_over() && m.chips[0] + m.chips[1] === 40; rounds += m.round_index + 1;
    }
    check(ok, "AI 대 AI 100판 정상 (칩 합 그대로)"); console.log(`[TEST] auto_matches=100 avg_rounds=${(rounds / 100).toFixed(1)}`);
  },
};
function hm_slave_window(seed) { const m = sm(seed, "obj", brain("inert"), CITIZEN); m.commit(CITIZEN); return ["cheat", "bluff_body"].every((k) => m.why_not(0, k) === "after_king_commit"); }
const t0 = Date.now();
for (const [name, fn] of Object.entries(tests)) {
  const before = F;
  try { fn(); } catch (e) { F++; console.error(`  FAIL: ${name} threw ${e.stack}`); }
  console.log(`[TEST] name=${name} result=${F === before ? "PASS" : "FAIL"}`);
}
console.log(`[TEST] checks_passed=${P} checks_failed=${F} ms=${Date.now() - t0}`);
process.exit(F > 0 ? 1 : 0);
