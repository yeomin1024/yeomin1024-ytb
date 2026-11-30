// VERSION: v0.15.0-web.1 — 2026-11-30 — 시험 바꿈: 판단 시간 없음(바로 공개) · 공개 뒤 '속임수를 밝힐까?'(예 → 반사경이면 결과 무효 / 빈 것이면 결과 그대로 · 아니오) · 답하기 전엔 다음 ✗ · AI 왕은 진 턴에 주로 확인
// 이전 VERSION: v0.14.0-web.1 — 2026-11-30 — 시험 바꿈: 든 물건 하나(놓기 없음) · 물건 확인 매치에 1번 · 빈 물건 미끼가 확인을 씀 · AI 물건 뽑기 · AI 확인 근거('!' 두 번째)
// 이전 VERSION: v0.13.0-web.1 — 2026-11-29 — 시험 바꿈: 시선 끌기 세 판마다 1번 (1~3판에 1번 · 4판부터 다시)
// 이전 VERSION: v0.12.1-web.1 — 2026-11-29 — 시험 더함: 시선 끌기 동안 왕 뒤돌아보기 안 됨 (사람·AI)
// 이전 VERSION: v0.12.0-web.1 — 2026-11-29 — 교섭은 매치 동안 이어짐 · 교섭 횟수 제한 없음 · 시선 끌기가 뒤를 보던 왕을 앞으로 · 점수(왕 1·노예 2) · 먼저 5점(두 판마다 판정) 시험
// 이전 VERSION: v0.11.0-web.1 — 2026-11-29 — 뒤돌아보면 교섭한 노예일 때만 협력자(경고·교섭 멈춤) · 간파 = 협력자 보기 중 손짓 → 협력자 떠남 · 시선 끌기 중 왕이 내도 붙잡음 · 노예 턴 시선 끌기 중 교섭 · 경고 2개 패배·봉인 없앰 시험
// 이전 VERSION: v0.10.0-web.1 — 2026-11-29 — 방어(가리기·바꿔치기·무작위) = 고르는 중 + 속임수 경고 뒤 · 뒤돌아보기 = 켜고 끄는 상태(횟수 제한 없음 · 뒤를 보는 동안 테이블 안 보임 · 그동안 교섭·협력자 보기 = 간파) · 경고 · AI 행동 켜기·끄기 시험
// 이전 VERSION: v0.9.0-web.1 — 2026-11-29 — 협력자 교섭·의심 불·협력자 보기·뒤돌아보기 시험 (부르기·몸 수색 시험은 지움) · 무작위는 고르는 중에만 · 가리기·바꿔치기 매치당 1번
// 이전 VERSION: v0.8.2-web.1 — 2026-11-29 — 시험 더함: 턴 시간 제한 끄기(사람 차례·판단은 기다림, AI 는 제 속도)
// 이전 VERSION: v0.8.0-web.1 — 2026-11-27 — Godot tests/run_tests.gd v0.8.0 과 같은 시험을 웹판 규칙(core.js)에 (Node 로 실행)
// 실행: node game/gamble-web/tests/core.test.js   (실패가 있으면 종료 코드 1)
"use strict";
const { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, makeRng } = require("../core.js");
GameLog.level = GameLog.Level.ERROR; // 시험 중 일부러 내는 거절 경고는 숨김
const DT = 0.05;
let P = 0, F = 0;
const check = (c, m) => { if (c) P++; else { F++; console.error("  FAIL: " + m); } };
const brain = (kind, kw = {}) => { const b = new AiBrain(); b.configure(kind); Object.assign(b, kw); return b; };
const hm = (seed, ai, objs) => { const m = new GambleMatch(); m.setup(seed, null, ai); if (objs) m.set_objects(0, objs); return m; };
const run = (m, sec, g) => { const ph = m.phase; for (let i = 0; i < Math.ceil(sec / DT - 1e-9); i++) { m.tick(DT, g); if (m.phase !== ph) return; } };
const runUntil = (m, cond, g, sec = 40) => { for (let i = 0; i < Math.floor(sec / DT); i++) { if (cond()) return true; m.tick(DT, g); } return cond(); };
const startSlave = (m) => { m.round_index = 0; m.start(); runUntil(m, () => m.phase === Phase.SLAVE_TURN, "table"); };
// 사람 노예 · AI 왕이 고르는 중 (왕은 오래 고르게)
const startKingChoosing = (m) => { m.round_index = 0; m.start(); m.plan[m.king].commit_at = 30.0; m.plan[m.king].random = false; };
const first = (m, t) => m.events.find((e) => e.type === t) || null;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const { KING, CITIZEN, ASSASSIN } = RankCards.Card;

const tests = {
  rules_table() {
    check(RankCards.resolve(KING, CITIZEN) === 1 && RankCards.resolve(CITIZEN, ASSASSIN) === 1 && RankCards.resolve(ASSASSIN, KING) === 1, "왕 > 시민 > 암살자 > 왕");
    check(RankCards.resolve(CITIZEN, CITIZEN) === 0, "시민 = 시민");
    check(CheatRules.is_mirror("lighter") && !CheatRules.is_mirror("lighter_plain") && CheatRules.TURN_SECONDS === 30, "반사경 여부 · 턴 30초");
    check(RankCards.WIN_POINTS[RankCards.Team.KING_SIDE] === 1 && RankCards.WIN_POINTS[RankCards.Team.ASSASSIN_SIDE] === 2 && CheatRules.TARGET_SCORE === 5, "점수: 왕 측 1 · 노예 측 2 · 먼저 5점");
    check(CheatRules.OBJECT_SLOTS === 1 && CheatRules.INSPECTS_PER_MATCH === 1 && eq(Object.keys(CheatRules.OBJECTS), ["lighter", "lighter_plain", "cigcase", "cigcase_plain"]) && CheatRules.PLACES_PER_MATCH === undefined,
      "든 물건 1개 (라이터·담뱃갑 × 반사경·빈 것) · 물건 확인 매치에 1번 · 놓기 없음");
  },
  phases() {
    const m = hm(1, brain("inert")); m.start();
    check(m.king === 0 && m.phase === Phase.KING_TURN && m.actor() === 0 && m.limit === 30, "1판: 사람 왕 턴 30초");
    m.commit(m.hands[0][0]); check(m.phase === Phase.SLAVE_TURN && m.actor() === 1, "그다음 AI 노예 턴");
    run(m, 15.0, "table"); check(m.phase === Phase.REVEALED, "AI 노예가 냄 → 바로 공개 (판단 시간 없음)");
    const m2 = hm(2, brain("inert")); m2.round_index = 0; m2.start();
    check(m2.king === 1 && m2.phase === Phase.KING_TURN && m2.actor() === 1, "2판: AI 왕 턴");
    run(m2, 7.0, "table"); check(m2.phase === Phase.SLAVE_TURN && m2.actor() === 0 && m2.committed[1] !== -1, "그다음 사람 노예 턴");
  },
  defense_while_choosing() {
    const m = hm(3, brain("inert"), ["lighter"]); m.start();
    check(["cover", "fake", "random"].every((a) => m.why_not(0, a) === "no_alert"), "속임수 경고 전엔 가리기·바꿔치기·무작위 잠김");
    check(m.why_not(0, "inspect") === "after_result" && m.why_not(0, "turnaround") === "", "고르는 중: 물건 확인 ✗(결과 뒤에) · 뒤돌아보기 ○");
    m.alerted[0] = true;
    check(["cover", "fake", "random"].every((a) => m.why_not(0, a) === ""), "경고가 뜬 뒤엔 열림");
    check(m.cover().ok && m.fake().ok && m.covered && m.faked && m.phase === Phase.KING_TURN, "고르는 중 가리기·바꿔치기 (카드는 아직)");
    m.commit(m.hands[0][0]);
    check(["cover", "fake", "random"].every((a) => m.why_not(0, a) === "choosing_only") && m.covered && m.faked, "낸 뒤엔 못 함 · 준비한 건 그대로");
    const m2 = hm(30, brain("inert"), []); m2.start(); m2.alerted[0] = true;
    check(m2.play_random().ok && m2.randomized && m2.phase === Phase.SLAVE_TURN && m2.hands[0].includes(m2.committed[0]), "무작위 = 고르는 중 아무 카드나 냄");
  },
  defense_once_per_match() {
    const m = hm(31, brain("inert"), []); m.start(); m.alerted[0] = true;
    check(m.cover().ok && m.fake().ok, "1번째 가리기·바꿔치기");
    m.commit(m.hands[0][0]); m._void_turn("test");
    check(m.why_not(0, "cover") === "no_uses" && m.why_not(0, "fake") === "no_uses", "매치당 1번씩만");
    check(CheatRules.COVERS_PER_MATCH === 1 && CheatRules.FAKES_PER_MATCH === 1, "값 1·1");
  },
  alerts() {
    const m = hm(32, brain("inert"), ["lighter_plain"]); startSlave(m);
    run(m, 1.6, "obj0");
    check(m.marks[0] && m.alerted[1] && !m.alerted[0] && (first(m, "alert") || {}).why === "mark", "'!' 가 뜨면 (그 왕에게) 경고 → 방어 열림");
    const m2 = hm(33, brain("inert", { acc_rate: 1.0 }), []); m2.start();
    runUntil(m2, () => m2.negotiating[1], "table", 10); run(m2, 1.0, "face");
    check(m2.acc_lamp[1] && m2.alerted[0] && (first(m2, "alert") || {}).why === "lamp" && m2.why_not(0, "cover") === "", "의심 불이 켜지면 그 자리에서 열림");
    const m3 = hm(34, brain("inert"), []); m3.round_index = 0; m3.start();
    check(!m3.alerted[1] && m3.why_not(1, "random") === "no_alert", "AI 왕도 경고 전엔 잠김");
  },
  held_object() {
    const m = hm(20, brain("inert"), ["lighter_plain", "cigcase"]); check(eq(m.objects[0], ["lighter_plain"]), "든 물건은 하나만 (첫 것)");
    const m2 = hm(21, brain("inert"), ["glass"]); check(m2.objects[0].length === 0, "놓는 물건(술잔)은 없음");
    const m3 = hm(22, brain("inert"), ["lighter"]); m3.start();
    check(!m3.set_objects(0, ["cigcase"]).ok && eq(m3.objects[0], ["lighter"]), "시작 뒤엔 바꿀 수 없음");
    check(m3.place_object === undefined && m3.why_not(0, "object", "lighter") === "unknown_action=object", "게임 중 놓기 없음");
    // AI 는 매치 시작 때 성향별 확률로 뽑음 (같은 시드 = 같은 물건)
    const held = (kind, seed) => { const g = new GambleMatch(); g.setup(seed, null, brain(kind)); return g.objects[1]; };
    let ok = true, honestMirror = 0, cheaterMirror = 0, lighter = 0;
    for (let sd = 300; sd < 400; sd++) {
      const h = held("honest", sd), c = held("cheater", sd);
      ok = ok && h.length === 1 && c.length === 1 && eq(held("cheater", sd), c);
      if (CheatRules.is_mirror(h[0])) honestMirror++;
      if (CheatRules.is_mirror(c[0])) cheaterMirror++;
      if (c[0].startsWith("lighter")) lighter++;
    }
    check(ok && honestMirror === 0 && cheaterMirror >= 75 && cheaterMirror <= 95 && lighter >= 35 && lighter <= 65,
      `AI 물건 뽑기: 하나 · 정직 반사경 0 · 손버릇 반사경 ${cheaterMirror}/100 (~85) · 라이터 ${lighter}/100 (~50)`);
  },
  peek_gauge() {
    const m = hm(4, brain("inert"), ["lighter"]); startSlave(m);
    run(m, 1.0, "obj0"); const g = m.dwell_progress(); check(!first(m, "info") && g > 0.5 && g < 0.8, "1초: 카드 X, 게이지 ~0.67");
    run(m, 0.1, "table"); run(m, 1.0, "obj0"); check(!first(m, "info"), "눈을 떼면 처음부터");
    run(m, 0.6, "obj0"); const ev = first(m, "info");
    check(ev && ev.card === m.committed[m.king] && ev.source === "peek" && m.marks[0], "1.5초 → 카드 + '!'");
  },
  marks_regardless() {
    const m = hm(5, brain("inert"), ["lighter_plain"]); startSlave(m);
    run(m, 1.6, "obj0"); check(m.marks[0] && !first(m, "info") && m.stats.baits[0] === 1 && m.mark_hist[0] === 1, "빈 물건도 '!' (미끼) · 매치 '!' 수 1");
  },
  negotiate() {
    const m = hm(6, brain("inert", { force_watch: "face" }), []); startKingChoosing(m);
    check(m.phase === Phase.KING_TURN && m.slave === 0 && m.why_not(0, "acc_look") === "my_choosing_only", "왕이 고르는 중 · 협력자 보기는 아직");
    check(m.start_negotiate().ok && m.negotiating[0], "교섭 시작");
    run(m, 1.0, "table"); check(m.acc_lamp[0] && first(m, "negotiation_seen"), "보는 중(돌아보는 0.4초 뒤) 0.5초 → 협력자 의심 불");
    run(m, 1.6, "table"); check(m.acc_deal[0] && !m.negotiating[0] && first(m, "acc_deal"), "2.5초 → 교섭 끝");
    check(m.why_not(0, "negotiate") === "deal", "그 판엔 다시 안 해도 됨");
    const m2 = hm(7, brain("inert", { force_watch: "away" }), []); startKingChoosing(m2); m2.start_negotiate(); run(m2, 2.6, "table");
    check(m2.acc_deal[0] && !m2.acc_lamp[0], "안 볼 때 → 불 없이 교섭");
    const m3 = hm(8, brain("inert", { force_watch: "away" }), []); startKingChoosing(m3); m3.start_negotiate(); run(m3, 1.0, "table"); m3.stop_negotiate();
    check(!m3.acc_deal[0] && m3.why_not(0, "negotiate") === "", "손을 떼면 실패 · 횟수 제한 없음 — 다시 시도 가능");
    const m4 = hm(9, brain("inert", { force_watch: "away" }), []); startKingChoosing(m4); m4.start_negotiate(); run(m4, 1.0, "table");
    m4.commit_by(m4.king, m4.hands[m4.king][0]);
    check(m4.phase === Phase.SLAVE_TURN && m4.negotiating[0], "왕이 내도 하던 교섭은 이어짐");
    run(m4, 1.6, "table"); check(m4.acc_deal[0], "내 차례에 교섭 끝 → 협력자 보기 가능");
    const m5 = hm(10, brain("inert", { force_watch: "away" }), []); startSlave(m5);
    check(m5.why_not(0, "negotiate") === "attention_only", "내 차례엔 시선 끌기 없이 교섭 못 함");
    check(m5.attention().ok && m5.start_negotiate().ok, "시선 끌기 뒤엔 교섭 시작");
    run(m5, 2.6, "table"); check(m5.acc_deal[0] && m5.why_not(0, "acc_look") === "", "교섭 성공 → 협력자 보기");
  },
  attention_holds_turn() {
    const m = hm(28, brain("inert", { force_watch: "face" }), []); m.round_index = 0; m.start();
    m.plan[m.king].commit_at = 1.0; m.plan[m.king].random = false;
    check(m.attention().ok, "왕이 고르는 중 시선 끌기");
    run(m, 1.5, "table");
    check(m.committed[m.king] !== -1 && m.phase === Phase.KING_TURN && m.hold_until > m.t && !!first(m, "hold"), "왕이 냈어도 시선 끌기가 끝날 때까지 넘어가지 않음");
    check(m.start_negotiate().ok, "그동안 나는 계속 행동 (교섭)");
    run(m, 1.6, "table");
    check(m.phase === Phase.SLAVE_TURN && m.negotiating[0], "시선 끌기 끝 → 내 차례 (교섭은 이어짐)");
    const m2 = hm(29, brain("inert"), []); m2.round_index = 0; m2.start(); m2.plan[m2.king].commit_at = 1.0;
    run(m2, 1.2, "table"); check(m2.phase === Phase.SLAVE_TURN && !first(m2, "hold"), "시선 끌기 없으면 바로 넘어감");
  },
  negotiate_ai_seen_by_human_king() {
    const m = hm(26, brain("inert", { acc_rate: 1.0 }), []); m.start();
    check(runUntil(m, () => m.negotiating[1], "table", 10), "AI 노예: 내가 안 볼 때 교섭 시작");
    run(m, 1.0, "face"); check(m.acc_lamp[1], "내가 '상대 보기'로 (돌아보기 0.4초 +) 0.5초 → 의심 불");
    run(m, 1.0, "face"); check(!m.negotiating[1] && !m.acc_deal[1], "보고 있으면 AI 가 반응 뒤 멈춤 (대담함 0)");
  },
  attention_hides_negotiation() {
    const m = hm(27, brain("inert", { force_watch: "face" }), []); startKingChoosing(m);
    check(m.attention().ok && m.start_negotiate().ok, "시선 끌기 → 교섭");
    run(m, 2.6, "table"); check(m.acc_deal[0] && !m.acc_lamp[0], "시선을 끈 3초 동안은 불 안 켜짐");
  },
  acc_look() {
    const m = hm(25, brain("inert"), []); startSlave(m);
    check(m.why_not(0, "acc_look") === "no_deal", "교섭 없으면 못 봄");
    m.acc_deal[0] = true;
    check(m.start_acc_look().ok, "협력자 보기 누름");
    run(m, 1.0, "table"); check(m.gaze[0] === "accomplice" && !first(m, "info") && m.acc_look_progress() > 0.5, "1초: 아직 · 시선 = 협력자");
    m.stop_acc_look(); run(m, 0.1, "table"); m.start_acc_look(); run(m, 1.0, "table"); check(!first(m, "info"), "떼면 처음부터");
    run(m, 0.9, "table"); const ev = first(m, "info");
    check(ev && ev.source === "acc" && ev.card === m.committed[m.king], "1.8초 → 왕 카드");
    m.stop_acc_look(); m.commit(m.hands[0][0]); check(m.phase === Phase.REVEALED && m.why_not(0, "acc_look") === "my_choosing_only", "내면 끝 (바로 공개)");
  },
  turnaround_after_commit() {
    const m = hm(11, brain("inert")); m.start(); m.commit(m.hands[0][0]);
    m.acc_deal[1] = true; m._set_gaze(1, "accomplice");
    const r = m.turnaround();
    check(r.ok && r.hit && m.strikes[1] === 1 && !m.acc_deal[1] && m.phase === Phase.KING_TURN && !m.looking_back[0], "협력자가 카드를 알려 주는 순간 뒤돌아봄 → 간파 · 협력자 떠남 · 무효");
    check(m.alerted[0], "간파 = 경고");
    m.commit(m.hands[0][0]); check(m.why_not(0, "turnaround") === "" && m.why_not(1, "negotiate") === "attention_only", "봉인 없음 — 뒤돌아보기도 그대로, 노예는 다시 교섭할 수 있음");
    const m2 = hm(12, brain("inert")); m2.start(); m2.commit(m2.hands[0][0]);
    m2.acc_deal[1] = true; m2._set_gaze(1, "face");
    const r2 = m2.turnaround();
    check(r2.ok && !r2.hit && m2.looking_back[0] && m2.gaze[0] === "back" && !m2.slave_visible() && m2.pending_time[0] === 0, "왕(나)만 보고 있었으면 그냥 뒤를 보는 중 · 벌칙 없음");
    check(m2.why_not(0, "inspect") === "after_result" && m2.why_not(0, "turnaround") === "looking_back", "뒤를 보는 동안 · 노예 차례엔 물건 확인 ✗");
    m2._set_gaze(1, "accomplice"); m2._check_back("watch");
    check(m2.strikes[1] === 1 && !m2.acc_deal[1] && !m2.looking_back[0], "뒤를 보는 동안 협력자가 손짓하면 바로 간파");
    const m3 = hm(14, brain("inert")); m3.start(); m3.commit(m3.hands[0][0]);
    for (let i = 0; i < 3; i++) { m3.turnaround(); run(m3, 0.2, "table"); m3.turn_front(); run(m3, 0.2, "table"); }
    check(m3.stats.turnaround[0] === 3 && m3.why_not(0, "turnaround") === "" && !first(m3, "expose"), "횟수 제한 없음 · 헛짚어도 밝혀내기 기록 없음");
  },
  turnaround_while_choosing() {
    const m = hm(15, brain("inert", { acc_rate: 1.0 }), []); m.start();
    runUntil(m, () => m.negotiating[1], "table", 10);
    const r = m.turnaround(); const bv = first(m, "back_view");
    check(r.ok && !r.hit && bv && bv.present && m.strikes[1] === 0 && m.alerted[0] && m.acc_seen[0], "교섭 중에 뒤돌아봄 → 협력자가 서 있음 = 속임수 경고 (간파는 아님)");
    const p0 = m.negotiate_progress[1]; run(m, 0.5, "table");
    check(m.negotiating[1] && m.negotiate_progress[1] === p0, "왕이 뒤를 보는 동안 교섭이 멈춤");
    const m1 = hm(20, brain("inert"), []); m1.start(); m1.turnaround();
    check(first(m1, "back_view") && !first(m1, "back_view").present && !m1.alerted[0], "교섭 안 했으면 뒤에 아무도 없음");
    const m2 = hm(16, brain("inert"), []); startKingChoosing(m2);
    m2.start_negotiate(); m2._turnaround(m2.king, "test");
    check(m2.strikes[0] === 0 && m2.negotiating[0] && m2.acc_seen[m2.king] && m2.alerted[m2.king], "AI 왕이 뒤돌아봄 → 내 협력자를 봄 (경고) · 간파는 아님");
    const m3 = hm(17, brain("inert"), []); m3.start(); m3.turnaround(); run(m3, 0.5, "table");
    check(m3.looking_back[0] && m3.phase === Phase.KING_TURN, "고르는 중 뒤를 보는 상태 유지");
    m3.commit(m3.hands[0][0]);
    check(!m3.looking_back[0] && m3.phase === Phase.SLAVE_TURN && (first(m3, "turn_front") || {}).why === "commit", "낼 땐 앞을 봄");
    m3.turnaround(); runUntil(m3, () => m3.phase === Phase.REVEALED, "table");
    check(!m3.looking_back[0] && m3.why_not(0, "turnaround") === "not_now", "노예가 내면 앞을 봄 · 공개 뒤엔 뒤돌아보기 없음");
  },
  back_blinds_table() {
    const m = hm(18, brain("inert"), ["lighter"]); startSlave(m);
    m._turnaround(m.king, "test");
    run(m, 1.6, "obj0");
    check(first(m, "info") && !m.marks[0], "왕이 뒤를 보는 동안 엿보면 카드 ○ · '!' 안 뜸");
    m._turn_front(m.king, "test"); run(m, 0.1, "table"); run(m, 1.6, "obj0");
    check(!m.marks[0] || m.stats.marks[0] === 1, "앞을 보면 다시 셈");
    const m2 = hm(19, brain("inert"), ["lighter"]); startSlave(m2); m2.acc_deal[0] = true;
    m2._turnaround(m2.king, "test");
    check(m2.start_acc_look().ok, "버튼은 눌리지만");
    m2.tick(DT, "table");
    check(m2.strikes[0] === 1 && !m2.acc_deal[0], "뒤를 보는 왕 앞에서 협력자 보기 → 간파");
  },
  ai_turnaround() {
    let hits = 0, wrong = 0;
    for (let seed = 60; seed < 80; seed++) {
      const m = hm(seed, brain("inert", { expose_rate: 10.0, perception: 1.0 }), []); startSlave(m);
      m.acc_deal[0] = true; m.acc_lamp[0] = true;
      m.start_acc_look(); run(m, 1.7, "table");
      const ev = first(m, "expose");
      if (ev && ev.hit) hits++;
      if (ev && ev.kind !== "turnaround") wrong++;
    }
    check(hits >= 14 && wrong === 0, `불이 켜졌으면 AI 왕이 자주 뒤돌아봄 (hit ${hits}/20)`);
    let bait = 0;
    for (let seed = 80; seed < 90; seed++) {
      const m = hm(seed, brain("inert", { expose_rate: 10.0, perception: 1.0 }), []); startSlave(m); m.acc_deal[0] = true; m.acc_lamp[0] = true;
      run(m, 1.0, "face"); if (first(m, "turn_back") && m.strikes[0] === 0) bait++;
    }
    check(bait >= 7, `왕을 쳐다봐도 똑같이 보임 → 미끼 (헛된 뒤돌아보기 ${bait}/10)`);
    const m = hm(91, brain("inert", { expose_rate: 10.0, perception: 1.0 }), []); startSlave(m); m.acc_deal[0] = true;
    run(m, 1.0, "table"); check(!first(m, "turn_back"), "딴 데 보면 뒤돌아보지 않음");
    const m2 = hm(92, brain("inert", { expose_rate: 10.0, perception: 1.0, force_watch: "face" }), []); startSlave(m2); m2.acc_lamp[0] = true;
    run(m2, 0.5, "face"); runUntil(m2, () => !m2.looking_back[m2.king] && !!first(m2, "turn_front"), "table", 4);
    check(!!first(m2, "turn_back") && !m2.looking_back[m2.king], "AI 왕은 1~2.5초 뒤 다시 앞을 봄");
    let kt = 0;
    for (let seed = 93; seed < 103; seed++) {
      const k = hm(seed, brain("inert", { expose_rate: 10.0, perception: 1.0, force_watch: "face" }), []); startKingChoosing(k);
      k.start_negotiate(); run(k, 1.5, "table");
      if (k.acc_seen[k.king] && k.strikes[0] === 0) kt++;
    }
    check(kt >= 7, `고르는 중 교섭 손짓을 보면 AI 왕이 뒤돌아봐 협력자를 봄 (${kt}/10)`);
  },
  ai_allow() {
    const b = brain("cheater"); b.set_allowed("peek", false); b.set_allowed("bait", false); b.set_allowed("attention", false);
    const ok = [];
    for (let i = 0; i < 40; i++) for (const objects of [["lighter"], ["lighter_plain"]]) { const p = b.slave_plan(makeRng(i), { objects, acc_deal: true, lamp: false, covered: false, randomized: false, strikes: 0, attention_left: 1 }); ok.push(p.peek_obj < 0 && p.bait_obj < 0 && !p.attention); }
    check(ok.every(Boolean), "엿보기·미끼·시선 끌기 끔 → 계획에 없음");
    const w = brain("watcher"); w.set_allowed("watch", false);
    let face = 0; const r = makeRng(5);
    for (let i = 0; i < 200; i++) { const g = w.watch_segment(r, 1).target, g2 = w.idle_segment(r).target; if (g === "face" || g === "hands" || g2 === "face") face++; }
    check(face === 0, "지켜보기 끔 → 얼굴·손을 안 봄");
    const k = brain("inert", { expose_rate: 10.0, perception: 1.0 }); k.set_allowed("turnaround", false); k.set_allowed("inspect", false);
    const m = hm(94, k, ["lighter"]); startSlave(m); m.acc_deal[0] = true; m.acc_lamp[0] = true;
    m.start_acc_look(); run(m, 1.9, "table"); m.stop_acc_look(); run(m, 1.6, "obj0"); m.commit(m.hands[0][0]);
    check(!first(m, "turn_back") && !first(m, "expose") && m.strikes[0] === 0, "뒤돌아보기·물건 확인 끔 → 안 함");
    const g = brain("gambler"); g.set_allowed("random", false); g.set_allowed("negotiate", false);
    let any = false; const r2 = makeRng(9);
    for (let i = 0; i < 100; i++) if (g.decide_random(r2, true, 2) || g.decide_negotiate(r2, 0)) any = true;
    check(!any && CheatRules.AI_ACTIONS.length === 11, "무작위·교섭 끔 · 행동 11가지");
  },
  ask_after_reveal() {
    // 노예가 내면 바로 공개 → 결과를 본 왕에게 '속임수를 밝힐까?' (반사경만 — 판단 시간 없음)
    const b = brain("inert"); b.objects = ["lighter"];
    const m = hm(9, b); m.start(); m.commit(KING);
    check(m.why_not(0, "inspect") === "after_result", "노예 차례 중엔 물건 확인 못 함 (결과 뒤에 물음)");
    m.commit_by(1, ASSASSIN);
    const ask = first(m, "ask_expose");
    check(m.phase === Phase.REVEALED && m.revealed && m.ask_expose && ask && ask.lost && eq(m.scores, [0, 0]) && m.hands[0].length === 5 && !first(m, "judge_start"),
      "바로 공개 → 물음 (진 결과 · 점수·카드는 답할 때까지 그대로)");
    m.next(); run(m, 20.0, "table"); check(m.phase === Phase.REVEALED && m.ask_expose, "답하기 전엔 다음으로 못 감 · 시간이 지나도 기다림");
    const r = m.inspect(0);
    check(r.ok && r.hit && m.strikes[1] === 1 && eq(m.objects[1], []) && eq(m.scores, [0, 0]) && m.hands[0].length === 5 && m.hands[1].length === 5 && m.void_next && !m.round_over,
      "예 → 반사경 적중 · 압수 · 이 결과 무효 (점수 없음 · 카드 손에)");
    m.next(); check(m.phase === Phase.KING_TURN && m.turn_in_round === 1 && eq(m.committed, [-1, -1]) && m.round_index === 0, "다음 → 같은 턴 다시 고름");
    m.commit(m.hands[0][0]); check(m.phase === Phase.SLAVE_TURN && m.limit === 20, "노예 다시 고르는 턴 −10초");
    check(m.inspect_left[0] === 0 && m.why_not(0, "inspect") === "no_uses", "물건 확인은 매치에 1번 — 다시 못 함");
    const b2 = brain("inert"); b2.objects = ["cigcase_plain"];
    const m2 = hm(10, b2); m2.start(); m2.commit(KING); m2.commit_by(1, ASSASSIN);
    const r2 = m2.inspect(0);
    check(r2.ok && !r2.hit && m2.checked[1][0] && m2.pending_time[0] === -10 && eq(m2.scores, [0, 2]) && m2.round_over && !m2.ask_expose && eq(m2.objects[1], ["cigcase_plain"]),
      "빈 것 → 헛짚음 · 결과 그대로(상대 +2) · '빈 것 (확인됨)' · 내 다음 −10초");
    check(m2.inspect_left[0] === 0 && !m2.inspect(0).ok, "헛짚어도 1번을 씀");
    const b3 = brain("inert"); b3.objects = ["lighter"];
    const m3 = hm(11, b3); m3.start(); m3.commit(KING); m3.commit_by(1, ASSASSIN);
    check(m3.answer_expose(false).ok && !m3.ask_expose && eq(m3.scores, [0, 2]) && m3.inspect_left[0] === 1 && m3.hands[0].length === 4 && !!first(m3, "expose_declined"), "아니오 → 결과 그대로 · 확인은 남음");
    m3.next(); check(m3.phase === Phase.KING_TURN && m3.round_index === 1, "다음 판");
    const b5 = brain("inert"); b5.objects = ["lighter"];
    const m5 = hm(13, b5); m5.start(); m5.commit(KING); m5.commit_by(1, CITIZEN);
    const r5 = m5.inspect(0);
    check(r5.ok && r5.hit && eq(m5.scores, [1, 0]) && m5.round_over && !m5.void_next && eq(m5.objects[1], []) && m5.strikes[1] === 1 && m5.pending_time[1] === -10,
      "왕이 이긴 결과에서 반사경 적중 → 압수·경고·−10초만, 이긴 결과는 그대로 (밝힌 쪽이 손해 안 봄)");
    const m4 = hm(12, brain("inert")); m4.start(); m4.commit(KING); m4.commit_by(1, CITIZEN);
    check(m4.phase === Phase.REVEALED && !m4.ask_expose && !first(m4, "ask_expose") && m4.hands[0].length === 4 && eq(m4.scores, [1, 0]), "상대 물건이 없으면 묻지 않고 바로 확정");
  },
  bait_wastes_check() {
    // 사람 노예가 빈 물건을 일부러 봄 → '!' → AI 왕이 확인 1번을 헛씀 → 그 뒤 '!' 가 떠도 확인 못 함
    const m = hm(41, brain("inert", { expose_rate: 10.0 }), ["lighter_plain"]); startSlave(m); const k = m.king;
    run(m, 1.6, "obj0"); m.commit(m.hands[0][0]);
    const ev = first(m, "expose");
    check(ev && ev.kind === "inspect" && !ev.hit && ev.after_reveal && m.inspect_left[k] === 0 && m.checked[0][0] && m.pending_time[k] === -10 && m.strikes[0] === 0 && !m.ask_expose,
      "미끼 → 공개 뒤 AI 왕 물건 확인 헛짚음 (1번 씀 · 결과 그대로 · 다음 −10초)");
    m.round_over = false; m.next(); // 시험: 같은 판에서 다시 노예
    runUntil(m, () => m.phase === Phase.SLAVE_TURN, "table"); run(m, 1.6, "obj0"); m.commit(m.hands[0][0]);
    check(m.marks[0] && m.mark_hist[0] === 2 && m.events.filter((e) => e.type === "expose").length === 1 && m.events.filter((e) => e.type === "ask_expose").length === 1,
      "다시 '!' 가 떠도 묻지 않음 (확인이 없음)");
  },
  ai_inspect_evidence() {
    // 물건 확인은 1번뿐 — AI 왕은 그 물건의 첫 '!' 엔 × 0.7, 두 번째부터 그대로 확인
    const w = brain("watcher"); const rate = (ev) => { const r = makeRng(7); let n = 0; for (let i = 0; i < 2000; i++) if (w.decide_inspect(r, [0], [0], ev) === 0) n++; return n / 2000; };
    const p1 = rate(1), p2 = rate(2);
    check(Math.abs(p1 - w.expose_rate * 0.7) < 0.04 && Math.abs(p2 - w.expose_rate) < 0.04, `첫 '!' ${p1.toFixed(2)} (~${(w.expose_rate * 0.7).toFixed(2)}) · 두 번째 ${p2.toFixed(2)} (~${w.expose_rate.toFixed(2)})`);
  },
  defenses() {
    const m = hm(13, brain("inert"), ["lighter"]); startSlave(m); m.acc_deal[0] = true; m._cover(m.king); run(m, 1.6, "obj0");
    check(!first(m, "info") && (first(m, "info_blocked") || {}).why === "cover", "가리기 → 반사경 막힘");
    m.start_acc_look(); run(m, 1.9, "table"); check((first(m, "info") || {}).source === "acc", "가리기는 협력자 못 막음");
    const m2 = hm(14, brain("inert"), ["lighter"]); m2.round_index = 0; m2.start(); m2.acc_deal[0] = true;
    m2._randomize(m2.king); check(m2.phase === Phase.SLAVE_TURN && m2.randomized, "AI 왕 무작위 (고르는 중)");
    run(m2, 1.6, "obj0"); m2.start_acc_look(); run(m2, 2.0, "table");
    check(!first(m2, "info") && m2.hands[m2.king].includes(m2.committed[m2.king]), "무작위 → 둘 다 막힘");
    const m3 = hm(15, brain("inert"), ["lighter"]); startSlave(m3); m3._fake(m3.king); run(m3, 1.6, "obj0");
    const ev = first(m3, "info"); const real = m3.committed[m3.king];
    check(ev && ev.card === m3._fake_of(real) && ev.card !== real, "바꿔치기 → 가짜");
  },
  attention() {
    const m = hm(16, brain("inert", { perception: 1.0, force_watch: "face" }), ["lighter"]); startSlave(m);
    check(m.attention().ok && m.gaze[1] === "away", "시선 끌기 → 딴 곳");
    run(m, 1.6, "obj0"); check(first(m, "info") && !m.marks[0], "그동안 '!' 안 뜸");
    const r = m.attention(); check(!r.ok && r.why === "attention_used" && m.attention_next_round() === 4, "1~3판엔 1번 — 4판부터 다시");
    m.round_over = true; m.phase = Phase.REVEALED; m.next(); // 3판 (내가 왕)
    m.round_over = true; m.phase = Phase.REVEALED; m.next(); // 4판 (노예) — 새 묶음
    check(m.round_index === 3 && m.slave === 0 && m.why_not(0, "attention") === "", "4판(새 세 판)엔 다시 씀");
    check(m.attention().ok && m.why_not(0, "attention") === "attention_used" && m.attention_next_round() === 7, "4~6판에 1번 → 7판부터");
    const m2 = hm(39, brain("inert"), []); m2.round_index = 0; m2.start(); m2.round_index = 2;
    check(m2.why_not(1, "attention") === "not_slave" && m2.attention_block_now() === 0, "묶음 번호: 1~3판 = 0");
  },
  ai_answer() {
    const m = hm(17, brain("inert", { expose_rate: 10.0 }), ["lighter"]); startSlave(m); run(m, 1.6, "obj0"); const h0 = m.hands[0].length; m.commit(m.hands[0][0]);
    const ex = first(m, "expose");
    check(ex && ex.hit && ex.after_reveal && m.strikes[0] === 1 && m.phase === Phase.REVEALED && m.void_next && m.objects[0].length === 0, "AI 왕: 공개 뒤 '!' 반사경 확인 → 압수 · 이 결과 무효");
    m.next(); check(m.phase === Phase.KING_TURN && m.hands[0].length === h0, "다음 → 같은 턴 다시 (카드 그대로)");
    const m2 = hm(18, brain("inert"), ["lighter"]); startSlave(m2); run(m2, 1.6, "obj0"); m2.commit(m2.hands[0][0]);
    check(m2.strikes[0] === 0 && m2.phase === Phase.REVEALED && !m2.ask_expose && !!first(m2, "expose_declined"), "확인 확률 0 → 아니오 · 바로 확정");
    // 진 턴엔 확인, 이긴·비긴 턴엔 아낌 (1번뿐)
    const w = brain("watcher"); const rate = (lost) => { const r = makeRng(8); let n = 0; for (let i = 0; i < 2000; i++) if (w.decide_inspect(r, [0], [0], 2, lost) === 0) n++; return n / 2000; };
    const pl = rate(true), pw = rate(false);
    check(Math.abs(pl - w.expose_rate) < 0.04 && Math.abs(pw - w.expose_rate * 0.75) < 0.04 && pw < pl, `'!' 두 번째: 진 턴 ${pl.toFixed(2)} · 안 진 턴 ${pw.toFixed(2)} (~${(w.expose_rate * 0.75).toFixed(2)})`);
  },
  no_strike_loss_no_seal() {
    const m = hm(19, brain("inert", { expose_rate: 10.0 }), ["lighter"]); startSlave(m); m.strikes[0] = 1; run(m, 1.6, "obj0"); m.commit(m.hands[0][0]);
    check(!m.is_over() && m.strikes[0] === 2 && m.phase === Phase.REVEALED && m.void_next && eq(m.objects[0], []) && m.mark_hist[0] === 0, "두 번 들켜도 패배 없음 · 그 결과 무효 · 든 반사경만 압수");
    m.next(); check(m.phase === Phase.KING_TURN, "같은 턴 다시");
    runUntil(m, () => m.phase === Phase.SLAVE_TURN, "table"); const n0 = m.events.length; run(m, 1.6, "obj0");
    const after = () => m.events.slice(n0).find((e) => e.type === "info") || null;
    check(!after() && m.dwell_progress() < 0, "든 물건이 없으니 엿보기 끝");
    m.brains[m.king].set_allowed("turnaround", false); // 여기선 봉인 여부만 (AI 왕의 간파는 ai_turnaround 시험)
    m.acc_deal[0] = true; m.start_acc_look(); run(m, 1.9, "table");
    check((after() || {}).source === "acc", "봉인 없음 — 협력자는 그대로");
  },
  no_judge_phase() {
    const m = hm(23, brain("inert")); m.start(); m.commit(m.hands[0][0]); runUntil(m, () => m.phase !== Phase.SLAVE_TURN, "table");
    check(m.phase === Phase.REVEALED && !first(m, "judge_start") && m.judge_done === undefined && m.why_not(0, "judge_done") === "unknown_action=judge_done" && m.why_not(0, "turnaround") === "not_now",
      "노예가 내면 바로 공개 — 판단 시간·판단 끝 없음");
    check(CheatRules.JUDGE_SECONDS === undefined && CheatRules.AI_JUDGE_SECONDS === undefined, "판단 시간 값 없음");
  },
  buttons_match_rules() {
    const ids = ["negotiate", "acc_look", "attention", "cover", "random", "fake", "inspect", "turnaround", "turn_front"];
    const state = (kind) => {
      const b = brain("inert"); b.objects = ["lighter_plain"];
      const m = hm(40, b, ["lighter"]);
      if (kind.startsWith("slave")) m.round_index = 0;
      m.start();
      if (kind.startsWith("slave")) m.plan[m.king].commit_at = 3.0;
      if (kind === "king_turn_alerted") m.alerted[0] = true;
      if (kind === "king_back") m.turnaround();
      if (kind === "king_slave_turn") m.commit(m.hands[0][0]);
      else if (kind === "king_slave_turn_back") { m.commit(m.hands[0][0]); m.turnaround(); }
      else if (kind === "king_ask") { m.commit(m.hands[0][0]); runUntil(m, () => m.phase === Phase.REVEALED, "table"); }
      else if (kind.startsWith("slave_slave_turn")) {
        runUntil(m, () => m.phase === Phase.SLAVE_TURN, "table");
        if (kind.endsWith("deal")) m.acc_deal[0] = true;
        if (kind.endsWith("attention")) m.blind_until = m.t + 3.0;
      }
      return m;
    };
    const rule = (id) => (id === "inspect" ? ["inspect", "0"] : [id, ""]);
    const act = (m, id) => ({ negotiate: () => m.start_negotiate(),
      acc_look: () => m.start_acc_look(), attention: () => m.attention(), cover: () => m.cover(), random: () => m.play_random(), fake: () => m.fake(),
      inspect: () => m.inspect(0), turnaround: () => m.turnaround(), turn_front: () => m.turn_front() })[id]().ok;
    for (const st of ["king_turn", "king_turn_alerted", "king_back", "king_slave_turn", "king_slave_turn_back", "king_ask", "slave_king_turn", "slave_slave_turn", "slave_slave_turn_deal", "slave_slave_turn_attention"]) {
      const bad = ids.filter((id) => { const m = state(st); const pred = m.why_not(0, ...rule(id)) === ""; return pred !== !!act(m, id); });
      check(bad.length === 0, `버튼과 규칙이 다름 ${st} ${bad}`);
    }
  },
  ai_ignores_hidden_card() {
    const f = (s, c) => { const m = hm(s, brain("honest")); m.start(); m.commit(c); runUntil(m, () => m.phase === Phase.REVEALED, "table"); const e = first(m, "reveal"); return e ? e.cards[1] : -1; };
    let same = true; for (let s = 100; s < 140; s++) if (f(s, KING) !== f(s, CITIZEN)) same = false;
    check(same, "AI 는 숨긴 카드를 모름");
  },
  timeout() {
    const m = hm(24, brain("inert")); m.start(); run(m, 30.5, "table"); check(first(m, "timeout") && m.phase === Phase.SLAVE_TURN, "30초 초과 → 무작위 카드");
  },
  no_time_limit() {
    const m = hm(50, brain("inert")); m.set_time_limit(false); m.start();
    run(m, 40.0, "table");
    check(m.phase === Phase.KING_TURN && !first(m, "timeout") && m.time_left() === Infinity, "제한 없음: 내 왕 턴 40초가 지나도 기다림");
    m.commit(m.hands[0][0]); runUntil(m, () => m.phase === Phase.REVEALED, "table");
    check(m.phase === Phase.REVEALED, "AI 노예는 제 속도로 냄 → 바로 공개");
    const m2 = hm(51, brain("inert")); m2.round_index = 0; m2.set_time_limit(false); m2.start();
    runUntil(m2, () => m2.phase === Phase.SLAVE_TURN, "table");
    run(m2, 40.0, "table"); check(m2.phase === Phase.SLAVE_TURN && !first(m2, "timeout"), "제한 없음: 내 노예 턴도 기다림");
    m2.commit(m2.hands[0][0]); check(m2.phase === Phase.REVEALED, "내가 내면 바로 공개");
    const m3 = hm(52, brain("inert")); m3.set_time_limit(false); m3.start(); run(m3, 10.0, "table"); m3.set_time_limit(true); run(m3, 21.0, "table");
    check(!!first(m3, "timeout") && m3.phase === Phase.SLAVE_TURN, "도중에 다시 켜면 30초에 시간 초과");
  },
  target_score() {
    const m = new GambleMatch(); m.setup(10, brain("honest"), brain("honest")); m.start();
    const finish = (w) => { // 지금 판을 w 가 이기게 끝냄
      m.committed = [-1, -1]; m.phase = Phase.REVEALED; m.round_over = false;
      const k = m.king, wc = w === k ? RankCards.Card.KING : RankCards.Card.ASSASSIN, lc = RankCards.Card.CITIZEN;
      m.hands[w] = [wc, lc]; m.hands[1 - w] = [lc, lc];
      if (w === k) { m.committed[w] = RankCards.Card.KING; m.committed[1 - w] = lc; }
      else { m.committed[w] = RankCards.Card.ASSASSIN; m.committed[1 - w] = RankCards.Card.KING; m.hands[1 - w] = [RankCards.Card.KING, lc]; }
      m._reveal();
    };
    finish(0); check(eq(m.scores, [1, 0]) && !m.is_over(), "1판: 왕(나) 승 +1");
    m.next(); finish(1); check(eq(m.scores, [1, 1]) && !m.is_over(), "2판: 상대 왕 승 +1 — 두 판 동점");
    m.next(); finish(1); check(eq(m.scores, [1, 3]) && !m.is_over(), "3판: 상대 노예 승 +2 (아직 판정 안 함)");
    m.next(); finish(1); check(eq(m.scores, [1, 4]) && !m.is_over(), "4판: 두 판 끝났지만 5점 전");
    m.next(); finish(0); check(eq(m.scores, [2, 4]) && !m.is_over(), "5판");
    m.next(); finish(1); check(eq(m.scores, [2, 5]) && m.is_over() && m.winner === 1 && m.end_reason === "TARGET", "6판: 두 판이 끝날 때 먼저 5점 → 승");
    const m2 = new GambleMatch(); m2.setup(11, brain("honest"), brain("honest")); m2.start();
    m2.scores = [5, 4]; m2.round_index = 0; m2.round_over = true; m2.phase = Phase.REVEALED; m2.next();
    check(!m2.is_over() && m2.round_index === 1, "첫 판(두 판의 앞)에선 5점이어도 판정 안 함 — 상대도 왕을 한 번 해야");
    const m3 = new GambleMatch(); m3.setup(12, brain("honest"), brain("honest")); m3.start();
    m3.round_index = CheatRules.MAX_ROUNDS - 1; m3.scores = [6, 6]; m3.round_over = true; m3.phase = Phase.REVEALED; m3.next();
    check(m3.is_over() && m3.winner === 2 && m3.end_reason === "SCORE", "최대 판수에서 같으면 무승부");
  },
  deal_persists() {
    const m = hm(35, brain("inert", { force_watch: "away" }), []); startKingChoosing(m);
    m.start_negotiate(); run(m, 2.6, "table"); check(m.acc_deal[0], "2판에 교섭");
    m.round_over = true; m.phase = Phase.REVEALED; m.next(); // 3판 (내가 왕)
    m.round_over = true; m.phase = Phase.REVEALED; m.next(); // 4판 (다시 노예)
    check(m.round_index === 3 && m.slave === 0 && m.acc_deal[0], "다음 판에도 교섭이 이어짐");
    m.plan[m.king].commit_at = 0.2; runUntil(m, () => m.phase === Phase.SLAVE_TURN, "table");
    check(m.start_acc_look().ok, "다시 교섭 없이 협력자 보기");
    run(m, 1.9, "table"); check((first(m, "info") || {}).source === "acc", "→ 왕 카드");
  },
  attention_blocks_king_views() {
    const m = hm(37, brain("inert"), []); m.start();
    check(m.why_not(0, "turnaround") === "", "평소엔 뒤돌아보기 됨");
    m.attention_by(1);
    check(m.why_not(0, "turnaround") === "distracted" && !m.turnaround().ok, "상대가 시선을 끄는 동안 뒤돌아보기 안 됨");
    run(m, 3.1, "table"); check(m.why_not(0, "turnaround") === "", "시선 끌기가 끝나면 다시 됨");
    const m2 = hm(38, brain("inert", { expose_rate: 10.0, perception: 1.0 }), []); startSlave(m2); m2.acc_deal[0] = true; m2.acc_lamp[0] = true;
    m2.attention(); m2.start_acc_look(); run(m2, 2.0, "table");
    check(!first(m2, "turn_back") && (first(m2, "info") || {}).source === "acc", "AI 왕도 시선 끌기 동안엔 못 돌아봄 → 협력자 보기 성공");
  },
  attention_turns_king_front() {
    const m = hm(36, brain("inert", { force_watch: "face" }), []); startKingChoosing(m);
    m._turnaround(m.king, "test"); m.start_negotiate(); const p0 = m.negotiate_progress[0]; run(m, 0.3, "table");
    check(m.looking_back[m.king] && m.negotiate_progress[0] === p0, "왕이 뒤를 보면 교섭 멈춤");
    check(m.attention().ok && !m.looking_back[m.king] && m.gaze[m.king] === "away", "시선 끌기 → 뒤를 보던 왕도 술잔 쪽으로");
    run(m, 2.6, "table"); check(m.acc_deal[0], "→ 교섭이 이어져 끝남");
  },
  determinism() {
    const ev = (s) => { const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("watcher")); m.run_auto(); return JSON.stringify(m.events); };
    check(ev(777) === ev(777) && ev(777) !== ev(778), "같은 시드 = 같은 매치");
  },
  auto_match_sane() {
    let ok = true, c2 = 0;
    for (let s = 1; s <= 100; s++) {
      const m = new GambleMatch(); m.setup(s, brain("cheater"), brain("gambler")); m.run_auto();
      ok = ok && m.is_over() && (m.end_reason === "TARGET" || m.end_reason === "SCORE") && m.round_index < CheatRules.MAX_ROUNDS; c2 += m.strikes[0] + m.strikes[1];
    }
    check(ok, "AI 대 AI 100판 정상 (먼저 5점 · 또는 최대 판수에서 점수)"); console.log(`[TEST] auto_matches=100 caught_total=${c2}`);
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
