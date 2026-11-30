// VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간(JUDGE) 없앰: 노예가 내면 바로 공개 → 결과를 본 왕에게 '속임수를 밝힐까?'(물건 확인 — 반사경만) · 예 = 반사경이면 압수 + 이 결과 무효(점수 없이 같은 턴 다시 — 왕이 이긴 결과는 그대로) / 빈 것이면 결과 그대로 + 확인 1번 씀 · 답할 때까지 점수 안 줌 · 노예 차례 중 물건 클릭 확인 없앰 · AI 왕은 졌을 때 주로 확인 — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.14.0-web.1 — 2026-11-30 — 반사경 = 손에 든 물건 하나(라이터·담뱃갑, 반사경이 들었거나 빈 것 — 겉모양 같음) · 책상에 놓기 없앰(OBJECT_SLOTS 1, place_object·PLACES_PER_MATCH 지움, 술잔·휴대폰 지움) · 물건 확인 매치에 1번(INSPECTS_PER_MATCH 3→1) · AI 물건은 매치 시작 때 성향별 확률로 뽑음 · AI 왕은 '!' 가 두 번째일 때 더 자주 확인(mark_hist) — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.13.0-web.1 — 2026-11-29 — 시선 끌기 = 매치 1번 → 세 판마다 1번 (1~3판·4~6판·… 묶음마다, 안 쓴 건 넘어가지 않음) — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.12.1-web.1 — 2026-11-29 — 시선 끌기 동안 왕은 뒤돌아보기 못 함(why_not "distracted" — 화면의 상대 보기도 꺼짐) — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.12.0-web.1 — 2026-11-29 — 한 번 교섭하면 매치 동안 협력자 보기 (간파되면 떠남) · 교섭 횟수 제한 없앰 · 시선 끌기는 뒤를 보던 왕도 앞으로 돌림(교섭이 멈춰 있던 버그) · 노예 측 승 4점→2점 · 6판 → 먼저 5점 선취제(왕·노예를 한 번씩 한 두 판마다 판정 · 최대 20판) — Godot 판은 v0.11.0 그대로 (사용자 지시 "godot쪽은 수정하지마" · "협력자 교섭 횟수제한 두지마")
// 이전 VERSION: v0.11.0-web.1 — 2026-11-29 — 뒤돌아보면 교섭한 노예일 때만 협력자가 서 있음(보면 속임수 경고 · 교섭은 멈춤) · 간파 = 협력자가 카드를 알려 주는 손짓을 들킴(협력자 보기 중) → 협력자 떠남 · 시선 끌기 중 왕이 내도 끝날 때까지 넘어가지 않음 · 경고 2개 패배 없앰 · 봉인 없앰(들킨 반사경 물건만 압수) · 내 노예 턴에도 시선 끌기 중엔 교섭 — Godot v0.11.0 과 같음
// 이전 VERSION: v0.10.0-web.1 — 2026-11-29 — 왕 방어(가리기·바꿔치기·무작위) = 카드를 고르는 중에만 + 속임수 경고('!'·의심 불·경고)가 한 번이라도 떠야 열림 · 뒤돌아보기 = 켜고 끄는 상태(고르는 중·낸 뒤·판단 때 횟수 제한 없이) — 뒤를 보는 동안 테이블이 안 보이고('!' 안 뜸·물건 확인 못 함) 상대는 그걸 봄, 그동안 상대가 교섭하거나 협력자를 보면 바로 간파 · 상대 AI 행동 켜기·끄기(allow) — Godot v0.10.0 과 같음
// 이전 VERSION: v0.9.0-web.1 — 2026-11-29 — 협력자 = 왕 뒤에 선 사람: 왕 턴에 '협력자 교섭'(2.5초 누르기, 보이면 '협력자 의심' 불) → 내 노예 턴에 '협력자 보기'(1.8초 누르기) · 왕: 무작위는 고르는 중에만 · 낸 뒤 뒤돌아보기(그 순간 협력자를 보고 있으면 적중) · 가리기·바꿔치기 매치당 1번 · 몸 수색·이어폰·가능성 % 없앰 — Godot v0.9.0 과 같음
// 이전 VERSION: v0.8.2-web.1 — 2026-11-29 — 턴 시간 제한 끄기(time_limit=false: 내 차례·내 판단은 내가 고를 때까지 기다림, AI 는 제 속도) — Godot v0.8.2 와 같음
// 이전 VERSION: v0.8.0-web.1 — 2026-11-27 — Godot 데모 v0.8.0 규칙(core/*.gd)을 자바스크립트로 그대로 옮김 (브라우저·Node 공용)
//
// 규칙 원본: game/gamble-demo/core/{rank_cards,cheat_rules,ai_brain,match}.gd — 이름·순서를 그대로 둠 (snake_case 도 그대로)
// 한 턴 = 왕 턴(왕이 고름) → 노예 턴(노예가 고름) → 바로 공개 → (물건 확인이 남았으면) 왕에게 '속임수를 밝힐까?' → 결과 확정   (차례마다 30초)
//   든 물건: 자리마다 손에 하나 (반사경이 든 것 또는 빈 것 — 상대 눈엔 똑같음 · 게임 중 바꾸거나 놓을 수 없음)
//   '!' 표시: 노예 시선이 든 물건에 1.5초 머물면 (반사경·빈 것 같음 — 빈 것은 미끼, 시선 끌기 중엔 안 뜸)
//   협력자(왕 뒤에 선 사람): 왕 턴에 노예가 교섭(2.5초 계속, 왕이 0.5초 넘게 보면 '협력자 의심' 불) → 그 판 동안
//     노예 턴에 협력자를 1.8초 계속 보면 왕 카드 (왕이 그 순간 뒤돌아보면 간파 → 매치 동안 못 씀)
//   밝혀내기: 물건 확인(매치에 1번 · 결과를 본 뒤 물음 — 반사경이면 적중·압수·결과 무효, 빈 것이면 헛짚음·결과 그대로) · 뒤돌아보기(횟수 제한 없음 —
//     뒤를 보는 동안 노예가 협력자를 보면 그 자리에서 적중) — 적중하면 그 턴 무효 → 다시 고름
//   사용자 지시 2026-11-29 (v0.10.0): "바꿔치기, 가리기, 무작위 내기는 내가 카드 선택 중일 때만 하는거야 속임수 경고가 한번이라도 떳으면 가능하고
//     그리고 선택 끝나도 협력자 확인 가능하게 해야지 하면 뒤쪽을 보는거니까 상대 테이블을 못 보는거고 상대도 내가 뒤를 보고 있다는 걸 모션으로 알 수 있으니까
//     그리고 옵션으로 상대가 취할 수 있는 모션을 체크해서 on/off 할 수 있도록 해봐" · "뒤돌아보기는 선택 중, 후에도 계속 사용할 수 있는거야"
//   사용자 지시 2026-11-29 (v0.11.0): "뒤돌아봤을 때 상대가 교섭을 안했으면 협력자가 없어야지 했으면 협력자 있는거고
//     협력자로 카드 보고 있을 때 손짓하는게 들키면 간파한거야 / 시선끌기를 하면 상대가 결정해도 바로 넘어가는게 아니고 시선 끌기가 끝날때까지
//     나한테 행동권이 있어야해 / 2번 경고는 없애고 / 한 번 걸리면 속임수 봉인도 없애 / 내 차례일 때는 물건 말고 카드만 보이도록 해 /
//     그리고 협력자 교섭이 성공해야 그게 협력자 보기가 되는거야 내가 카드 선택 중에도 시선끌기 후 할 수 있으니까 가능하도록 하고"
//   사용자 지시 2026-11-29 (v0.12.0): "한번 교섭하면 그 다음부턴 보기가 계속 되야지 그리고 왜 시선끌기 할 때 교섭안돼
//     그리고 노예판 점수를 좀 줄여 몇 점 선취제로 할건지 정해 수정해"
//   사용자 지시 2026-11-29 (v0.12.1): "그리고 시선 끌기하면 상대보기, 뒤돌아보기도 안되게 해"
//   사용자 지시 2026-11-29 (v0.13.0): "시선 끌기는 세 판마다 한 번씩 쓸 수 있게 해"
//   사용자 지시 2026-11-30 (v0.14.0): "반사경 속임수를 물건 놓는걸로 하지말고 팔에 들고 있는 물건 하나만으로 하게 해
//     빈거 일수도 있고 반사경일 수도 있어 밝혀내기는 딱 한번으로 해" → 밝혀내기 = 물건 확인(매치 1번). 뒤돌아보기는 v0.10.0 지시대로 제한 없음
//   사용자 지시 2026-11-30 (v0.15.0): "그 상대가 고르고 속임수 밝힐 기회 다시 주지 말고 바로 결과를 확인한 후에 속임수 밝힐지 물어보고
//     예를 선택하면 그때 밝히도록 해 이건 반사경만 해당하는거야" → 판단 시간 없앰 · 공개 뒤 물음 (물건 확인만 — 협력자 간파는 그대로)
//   사용자 지시 2026-11-29: "왕 차례 일때 … 무작위 내기는 예외로 선택중 일때만 … 상대쪽 버튼을 클릭하면 상대를 볼 수 있다 …
//     협력자 의심에 불이 들어온다 (협력자 가능성을 없애) … 뒤돌아서 협력자 확인 가능, 상대가 딱 협력자를 보고 있을 때 써야 …
//     가리기, 바꿔치기 가능(전체 한 게임당 1번씩만) … 협력자 교섭하기(수상한 짓)는 상대가 카드를 먼저 고르고 있을 때 …
//     협력자 보기 버튼을 일정 시간 눌러서 상대 카드 확인 가능, 간파당했을 경우 사용하지 못함"
// 난수: 시드 고정 mulberry32 (같은 시드 = 같은 매치). Godot 와 난수 생성기가 달라 같은 시드라도 결과는 다름.
// 연구·교육용 데모 — 실제 돈과 관계없음.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.GambleCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ───────────────────────── 로그 ([STAGE] [t=…ms] key=value) ─────────────────────────
  const GameLog = {
    Level: { DEBUG: 0, INFO: 1, WARNING: 2, ERROR: 3 },
    level: 1,
    t0: Date.now(),
    _fmt(v) {
      if (typeof v === "number") return Number.isInteger(v) ? String(v) : v.toFixed(3);
      if (Array.isArray(v) || (v && typeof v === "object")) return JSON.stringify(v);
      return String(v);
    },
    _out(lv, stage, kv) {
      if (lv < GameLog.level) return;
      const parts = [`[${stage}]`, `[t=${Date.now() - GameLog.t0}ms]`];
      for (const k of Object.keys(kv || {})) parts.push(`${k}=${GameLog._fmt(kv[k])}`);
      const line = parts.join(" ");
      if (lv >= 2) console.warn(line); else console.log(line);
    },
    debug(stage, kv) { GameLog._out(0, stage, kv); },
    info(stage, kv) { GameLog._out(1, stage, kv); },
    warn(stage, kv) { GameLog._out(2, stage, kv); },
  };

  // ───────────────────────── 카드 (rank_cards.gd) ─────────────────────────
  const Card = { CITIZEN: 0, KING: 1, ASSASSIN: 2 };
  const Team = { KING_SIDE: 0, ASSASSIN_SIDE: 1 };
  const CARD_NAMES = { 0: "시민", 1: "왕", 2: "암살자" };
  const SIDE_NAMES = { 0: "왕 측", 1: "암살자 측" };
  // 판 점수 — 사용자 지시 "노예판 점수를 좀 줄여": 노예(암살자) 측 4 → 2 (시뮬레이션으로 정함, README 4번)
  const WIN_POINTS = { 0: 1, 1: 2 };
  const RankCards = {
    Card, Team, CARD_NAMES, SIDE_NAMES, WIN_POINTS,
    special_of: (side) => (side === Team.KING_SIDE ? Card.KING : Card.ASSASSIN),
    other_side: (side) => (side === Team.KING_SIDE ? Team.ASSASSIN_SIDE : Team.KING_SIDE),
    new_hand: (side) => [Card.CITIZEN, Card.CITIZEN, Card.CITIZEN, Card.CITIZEN, side === Team.KING_SIDE ? Card.KING : Card.ASSASSIN],
    // 1 = a 승, -1 = b 승, 0 = 비김. 왕 > 시민 > 암살자 > 왕
    resolve(a, b) {
      if (a === b) return 0;
      const win = (a === Card.KING && b === Card.CITIZEN) || (a === Card.CITIZEN && b === Card.ASSASSIN) || (a === Card.ASSASSIN && b === Card.KING);
      return win ? 1 : -1;
    },
    p_fair_win_at(side, t) {
      if (t < 1 || t > 5) return 0.0;
      return side === Team.ASSASSIN_SIDE ? 1 / 25 : (2 * (5 - t)) / 25;
    },
    p_perfect_win_at(side, t) {
      if (t < 1 || t > 5) return 0.0;
      if (side === Team.KING_SIDE) return t === 1 ? 1.0 : 0.0;
      return 0.2;
    },
  };

  // ───────────────────────── 값 (cheat_rules.gd) ─────────────────────────
  const CheatRules = {
    PEEK_FIX: 1.5, TURN_SECONDS: 30.0, MIN_TURN_SECONDS: 5.0, EXPOSE_CUT: 10.0, EXPOSE_FAIL_CUT: 10.0,
    ATTENTION_SECONDS: 3.0, ATTENTION_EVERY_ROUNDS: 3, // 시선 끌기: 세 판(1~3·4~6·…)마다 1번
    COVERS_PER_MATCH: 1, FAKES_PER_MATCH: 1,          // 사용자 지시 "가리기, 바꿔치기 … 전체 한 게임당 1번씩만"
    RANDOMS_PER_MATCH: 2, INSPECTS_PER_MATCH: 1, // 물건 확인 매치에 1번 (사용자 지시 "밝혀내기는 딱 한번으로 해" — v0.13 까지 3번) · 뒤돌아보기는 횟수 제한 없음
    NEGOTIATE_SECONDS: 2.5, CATCH_SECONDS: 0.5, ACC_LOOK_SECONDS: 1.8, // 교섭 횟수 제한 없음 — 한 번 되면 매치 동안 (v0.12.0)
    TARGET_SCORE: 5, MAX_ROUNDS: 20, // 먼저 5점 (선취제) — 왕·노예를 한 번씩 한 뒤(두 판마다) 판정 · 최대 20판이면 점수로(같으면 무승부)
    OBJECT_SLOTS: 1, TURN_TIME: 0.4, // 판단 시간(JUDGE_SECONDS 5 · AI 1.2) 없앰 v0.15.0 — 노예가 내면 바로 공개 · 경고 2개 패배 없앰 (v0.11.0)
    AI_BACK_SECONDS: [1.0, 2.5], // AI 왕이 한 번 뒤를 보는 시간
    OBJECTS: {
      lighter: { name: "라이터", mirror: true, look: "lighter" },
      lighter_plain: { name: "라이터", mirror: false, look: "lighter" },
      cigcase: { name: "담뱃갑", mirror: true, look: "cigcase" },
      cigcase_plain: { name: "담뱃갑", mirror: false, look: "cigcase" },
    }, // 손에 드는 물건 (v0.14.0 — 술잔·휴대폰은 놓는 물건이라 지움)
    SUSPICION_ADD: { negotiation_seen: 0.5, mark: 0.3, accomplice: 0.8 },
    is_mirror: (kind) => !!(CheatRules.OBJECTS[kind] && CheatRules.OBJECTS[kind].mirror),
    is_watching: (target) => target === "face" || target === "hands",
    // 왕 쪽을 보는 시선 — 왕 얼굴이든 왕 뒤 협력자든 왕 눈엔 똑같이 보임
    is_toward: (target) => target === "face" || target === "accomplice",
    // 상대(AI)가 할 수 있는 행동 — 화면 옵션에서 하나씩 켜고 끔 (AiBrain.allow)
    AI_ACTIONS: [
      ["watch", "나를 지켜보기 (얼굴·손을 봄)", "both"],
      ["peek", "반사경 엿보기 (든 물건)", "slave"], ["bait", "빈 물건 보기 ('!' 미끼)", "slave"],
      ["negotiate", "협력자 교섭", "slave"], ["acc_look", "협력자 보기", "slave"], ["attention", "시선 끌기", "slave"],
      ["random", "무작위로 내기", "king"], ["cover", "가리기", "king"], ["fake", "바꿔치기", "king"],
      ["inspect", "속임수 밝히기 (결과 뒤 물건 확인)", "king"], ["turnaround", "뒤돌아보기", "king"],
    ],
  };

  const clampf = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // 시드 고정 난수 (mulberry32)
  function makeRng(seed) {
    let a = seed >>> 0;
    return {
      randf() {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      randf_range(lo, hi) { return lo + (hi - lo) * this.randf(); },
      randi_range(lo, hi) { return lo + Math.floor(this.randf() * (hi - lo + 1)); },
    };
  }

  // ───────────────────────── AI (ai_brain.gd) ─────────────────────────
  const PRIOR_LOGODDS = -1.7, SUSPICION_MIN = -4.0, SUSPICION_MAX = 6.0, CHEATER_MIX = 0.5, WATCH_FACE_BASE = 0.35;
  const CAUTION = 0.15; // 경고 1개를 받은 뒤 속임수 확률 배수
  const TURN_LAMP = 1.0, TURN_NO_LAMP = 0.12; // 뒤돌아보기: 협력자 의심 불이 켜졌을 때/아닐 때 확인 확률 배수 (× expose_rate)
  // 결과를 본 뒤 (v0.15.0 — 값은 3,000 매치 시뮬레이션, README 4번): 0.25·0.15 면 딜러 → 정직 63.7/34.4 (엿본 노예는 이기기보다 '안 지기'가 많아 왕이 진 턴만 보면 놓침)
  const INSPECT_NOT_LOST = 0.75;    // 이번 턴 안 졌으면(이김·비김) 확인 확률 × 0.75 (1번뿐이라 조금 아낌)
  const INSPECT_LOST_NO_MARK = 0.4; // 졌는데 '!' 가 없었으면 (시선 끌기·뒤를 볼 때 엿봤을 수도) 확인 확률 = expose × 0.4
  const INSPECT_FIRST_MARK = 0.7; // 물건 확인은 매치에 1번 — 그 물건의 첫 '!' 엔 확인 확률 × 0.7, 두 번째부터 그대로 (미끼에 한 번에 덜 낚이게 · 0.5 는 손버릇 대 정직 62:36 이라 0.7 — README 4번)
  // slave = [cheat(엿보기·협력자 보기), negotiate(교섭), bluff, attention, boldness] · king = [cover, random, fake, expose]
  // 마지막 칸 = 손에 들 물건: 숫자 = 매치 시작 때 반사경을 들 확률(라이터·담뱃갑은 반반) · 배열 = 정해진 물건 (시험용)
  const PRESETS = {
    honest: [[0, 0, 0, 0, 0], [0.4, 0.25, 0.3, 0.75], 1.0, 1.0, 0.0],
    cheater: [[0.7, 0.4, 0.3, 0.3, 0.3], [0.2, 0.05, 0.2, 0.5], 0.8, 0.8, 0.85],
    watcher: [[0.25, 0.1, 0.1, 0.3, 0.05], [0.5, 0.2, 0.3, 0.6], 1.4, 1.3, 0.6],
    gambler: [[0.5, 0.3, 0.6, 0.5, 0.6], [0.3, 0.1, 0.4, 0.4], 1.0, 1.0, 0.35],
    inert: [[0, 0, 0, 0, 0], [0, 0, 0, 0], 0.0, 0.0, []],
  };

  class AiBrain {
    constructor() {
      this.display_name = "AI";
      this.suspicion = PRIOR_LOGODDS;
      this.force_watch = "";
      this.allow = {}; // 행동 켜기·끄기 — 없거나 true = 켬 (CheatRules.AI_ACTIONS)
      this.configure("honest");
    }
    configure(kind) {
      let p = PRESETS[kind];
      if (!p) { GameLog.warn("AI", { problem: "unknown_preset", kind }); p = PRESETS.honest; }
      this.display_name = kind;
      const [sl, kg, perception, paranoia, held] = p;
      [this.cheat_rate, this.acc_rate, this.bluff_rate, this.attention_rate, this.boldness] = sl;
      [this.cover_rate, this.random_rate, this.fake_rate, this.expose_rate] = kg;
      this.perception = perception;
      this.paranoia = paranoia;
      // objects = null 이면 매치 시작 때 mirror_p 로 뽑음 (GambleMatch.setup) · 배열이면 그대로 (시험에서 바꿔 넣기도 함)
      this.objects = Array.isArray(held) ? held.slice() : null;
      this.mirror_p = Array.isArray(held) ? -1 : held;
    }
    reaction() { return 0.35 / clampf(this.perception, 0.3, 2.0); }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    _extra() { return Math.max(this.suspicion - PRIOR_LOGODDS, 0.0); }
    idle_segment(rng) {
      const r = rng.randf();
      if (this.force_watch !== "") return { target: this.force_watch, dur: 99.0 }; // 시험용 (난수 수는 같게)
      let target = "face";
      if (r >= 0.4) target = r < 0.75 ? "own_card" : "away";
      if (target === "face" && !this.allowed("watch")) target = "own_card"; // 지켜보기 끔
      return { target, dur: rng.randf_range(0.6, 1.8) };
    }
    watch_segment(rng, opp_strikes) {
      if (this.force_watch !== "") return { target: this.force_watch, dur: 99.0 };
      const bonus = opp_strikes >= 1 ? 0.2 : 0.0;
      const p_face = clampf(WATCH_FACE_BASE + 0.12 * this._extra() * this.paranoia + bonus, 0.1, 0.85);
      const r = rng.randf();
      let target = "away";
      if (r < p_face) target = "face";
      else {
        const rest = (r - p_face) / Math.max(1.0 - p_face, 0.001);
        if (rest < 0.4) target = "hands";
        else if (rest < 0.65) target = "own_card";
      }
      let dur = target === "face" ? rng.randf_range(0.6, 1.6) : rng.randf_range(0.7, 2.2);
      if ((target === "face" || target === "hands") && !this.allowed("watch")) target = "own_card"; // 지켜보기 끔 (난수 수는 같게)
      dur /= clampf(0.6 + 0.4 * this.perception, 0.5, 1.5);
      return { target, dur };
    }
    king_think(rng) { return rng.randf_range(2.0, 6.0); }
    // 고르는 중 무작위로 낼지 — 난수 하나
    decide_random(rng, threat, random_left) {
      const r = rng.randf();
      return this.allowed("random") && threat && random_left > 0 && r < this.random_rate + 0.05 * this._extra() * this.paranoia;
    }
    // 고르는 중(속임수 경고가 뜬 뒤) 가리기·바꿔치기 — 늘 난수 두 개
    king_defense(rng, ctx) {
      const threat = ctx.opp_objects > 0 || ctx.lamp;
      const ex = 0.1 * this._extra() * this.paranoia;
      const r2 = rng.randf(), r3 = rng.randf();
      const use_cover = this.allowed("cover") && ctx.opp_objects > 0 && ctx.cover_left > 0 && r2 < this.cover_rate + ex;
      const use_fake = this.allowed("fake") && threat && ctx.fake_left > 0 && r3 < this.fake_rate + ex * 0.5;
      return { cover: use_cover, fake: use_fake };
    }
    // 물건 확인 (결과를 본 뒤 한 번 — v0.15.0) — 늘 난수 두 개. evidence = 그 물건에 이 매치 동안 뜬 '!' 수 (이번 턴 포함)
    // lost = 이번 턴 왕이 졌음 (노예 암살자 > 왕) — 졌을 때 확인해 반사경이면 결과가 무효
    decide_inspect(rng, marked, unchecked, evidence = 0, lost = true) {
      const r1 = rng.randf(), r2 = rng.randf();
      if (!this.allowed("inspect")) return -1;
      const why = lost ? 1.0 : INSPECT_NOT_LOST;
      if (marked.length > 0) {
        const base = this.expose_rate * (evidence >= 2 ? 1.0 : INSPECT_FIRST_MARK) * why;
        const p = clampf(base + 0.08 * this._extra() * this.paranoia * why, 0.0, 0.95);
        return r1 < p ? marked[Math.min(Math.floor(r2 * marked.length), marked.length - 1)] : -1;
      }
      if (unchecked.length === 0) return -1;
      const p2 = clampf((lost ? INSPECT_LOST_NO_MARK * this.expose_rate : 0.0) + 0.04 * this._extra() * this.paranoia * why, 0.0, 0.3);
      return r1 < p2 ? unchecked[Math.min(Math.floor(r2 * unchecked.length), unchecked.length - 1)] : -1;
    }
    // 노예가 이쪽을 볼 때마다 한 번: 뒤돌아볼지 (의심 불이 켜졌으면 훨씬 자주) — 난수 하나
    decide_turnaround(rng, lamp) {
      const r = rng.randf();
      return this.allowed("turnaround") && r < clampf(this.expose_rate * (lamp ? TURN_LAMP : TURN_NO_LAMP) + 0.03 * this._extra() * this.paranoia, 0.0, 0.9);
    }
    on_seen(kind) {
      const delta = (CheatRules.SUSPICION_ADD[kind] || 0.0) * Math.max(this.paranoia, 0.3);
      this.suspicion = clampf(this.suspicion + delta, SUSPICION_MIN, SUSPICION_MAX);
      return delta;
    }
    on_expose_result(hit) {
      this.suspicion = hit ? PRIOR_LOGODDS : clampf(this.suspicion - 1.0, SUSPICION_MIN, SUSPICION_MAX);
    }
    decide_negotiate(rng, strikes) { const r = rng.randf(); return this.allowed("negotiate") && r < this.acc_rate * (strikes >= 1 ? CAUTION : 1.0); }
    // 노예 턴 계획 — 늘 난수 네 개 + commit_at
    slave_plan(rng, ctx) {
      const objs = ctx.objects;
      let mirror_idx = -1, decoy_idx = -1;
      objs.forEach((o, i) => {
        const m = CheatRules.is_mirror(o);
        if (m && mirror_idx < 0) mirror_idx = i;
        if (!m && decoy_idx < 0) decoy_idx = i;
      });
      const rate = this.cheat_rate * (ctx.strikes >= 1 ? CAUTION : 1.0);
      const can_peek = mirror_idx >= 0 && !ctx.covered && !ctx.randomized;
      const can_acc = ctx.acc_deal && !ctx.randomized;
      const acc_rate = rate * (ctx.lamp ? this.boldness : 1.0); // 의심 불이 켜졌으면 대담한 만큼만
      const plan = { peek_obj: -1, bait_obj: -1, acc_look: false, attention: false, commit_at: 0.0 };
      const r_peek = rng.randf(), r_bait = rng.randf(), r_att = rng.randf(), r_acc = rng.randf();
      if (can_peek && r_peek < rate && this.allowed("peek")) plan.peek_obj = mirror_idx;
      if (can_acc && r_acc < acc_rate && this.allowed("acc_look")) plan.acc_look = true;
      if (decoy_idx >= 0 && r_bait < this.bluff_rate && this.allowed("bait")) plan.bait_obj = decoy_idx;
      plan.attention = r_att < this.attention_rate && ctx.attention_left > 0 && this.allowed("attention");
      plan.commit_at = rng.randf_range(5.0, 12.0);
      return plan;
    }
    choose_card(rng, hand, side, info) {
      if (info && info.opp_card !== undefined) return AiBrain.best_response(hand, side, info.opp_card);
      const special = RankCards.special_of(side);
      if (!hand.includes(special)) return Card.CITIZEN;
      if (!hand.includes(Card.CITIZEN)) return special;
      return rng.randf() < 1.0 / hand.length ? special : Card.CITIZEN;
    }
    static best_response(hand, side, opp_card) {
      const special = RankCards.special_of(side);
      let want;
      if (side === Team.KING_SIDE) want = opp_card === Card.ASSASSIN ? Card.CITIZEN : special;
      else want = opp_card === Card.KING ? special : Card.CITIZEN;
      if (hand.includes(want)) return want;
      return hand.includes(special) ? special : Card.CITIZEN;
    }
    on_round_result(opp_won, opp_side, decided_turn) {
      let lr = 1.0 - CHEATER_MIX;
      if (opp_won) {
        const pf = RankCards.p_fair_win_at(opp_side, decided_turn), pp = RankCards.p_perfect_win_at(opp_side, decided_turn);
        lr = pf > 0 ? CHEATER_MIX * pp / pf + (1.0 - CHEATER_MIX) : 1.0;
      }
      const delta = this.paranoia * Math.log(lr);
      this.suspicion = clampf(this.suspicion + delta, SUSPICION_MIN, SUSPICION_MAX);
      return delta;
    }
  }

  // ───────────────────────── 매치 (match.gd) ─────────────────────────
  const SIM_DT = 0.05, AUTO_GUARD = 600000;
  const Phase = { IDLE: 0, KING_TURN: 1, SLAVE_TURN: 2, JUDGE: 3, REVEALED: 4, MATCH_OVER: 5 }; // JUDGE 는 v0.15.0 부터 안 씀 (번호는 그대로)
  const STAT_KEYS = ["info_peek", "info_acc", "info_fake", "marks", "baits", "inspect", "inspect_hit", "turnaround", "turnaround_hit", "caught", "voids",
    "covers", "randoms", "fakes", "attentions", "negotiations", "deals", "negotiation_seen", "negotiate_cancels", "timeouts"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.hands = [[], []]; this.sides = [Team.KING_SIDE, Team.ASSASSIN_SIDE]; this.king = 0; this.slave = 1;
      this.scores = [0, 0]; this.strikes = [0, 0]; this.round_index = -1; this.turn_in_round = 0; this.global_turn = 0;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0.0; this.limit = CheatRules.TURN_SECONDS;
      this.committed = [-1, -1]; this.shown_card = -1;
      this.gaze = ["own_card", "own_card"]; this.gaze_prev = ["own_card", "own_card"]; this.gaze_since = [0.0, 0.0]; this.seg_left = [0.0, 0.0];
      this.objects = [[], []]; this.checked = [[], []]; this.marks = [];
      this.covered = false; this.randomized = false; this.faked = false;
      const two = (v) => [v, v];
      this.cover_left = two(CheatRules.COVERS_PER_MATCH); this.random_left = two(CheatRules.RANDOMS_PER_MATCH);
      this.fake_left = two(CheatRules.FAKES_PER_MATCH); this.attention_block = two(-1); // 자리마다 시선 끌기를 쓴 묶음 번호 (세 판 = 한 묶음)
      this.inspect_left = two(CheatRules.INSPECTS_PER_MATCH); // 물건 확인 매치에 1번 (v0.14.0)
      this.mark_hist = two(0); // 자리마다 든 물건에 이 매치 동안 뜬 '!' 수 (AI 왕의 확인 근거)
      this.target = CheatRules.TARGET_SCORE; // 먼저 이 점수 (시뮬레이션에서 바꿔 볼 수 있음)
      this.alerted = [false, false];      // 왕 자리: 상대에게 속임수 경고('!'·의심 불·경고)가 한 번이라도 떴음 (매치 동안) → 가리기·바꿔치기·무작위 열림
      this.looking_back = [false, false]; // 뒤돌아보는 중 (테이블이 안 보임 · 상대는 앎)
      this.back_since = [0.0, 0.0]; this.back_end = -1.0; this.lamp_t = [-1.0, -1.0];
      this.hold_until = -1.0;           // 시선 끌기 중 왕이 냄 → 이 시각(시선 끌기 끝)까지 왕 턴을 붙잡음
      this.acc_seen = [false, false];   // 왕 자리: 뒤돌아봐서 협력자가 서 있는 걸 봄 (그 판 동안)
      this.negotiating = [false, false]; this.negotiate_progress = [0.0, 0.0]; this.negotiate_watched = [0.0, 0.0];
      this.acc_deal = [false, false];   // 협력자와 교섭 끝 (그 판 동안)
      this.acc_lamp = [false, false];   // 상대(왕)가 교섭하는 걸 봄 → 왕 쪽 '협력자 의심' 불 (그 판 동안)
      this.acc_looking = [false, false]; // 사람이 '협력자 보기'를 누르고 있음
      this.blind_until = -1.0; this.pending_time = [0.0, 0.0];
      this.blocked_sent = false;
      this.ask_expose = false;   // 공개 뒤 왕에게 '속임수를 밝힐까?'(물건 확인)를 묻는 중 — 답할 때까지 점수·카드 그대로
      this.void_next = false;    // 공개 뒤 반사경 적중 → 이 결과 무효, '다음'에서 같은 턴 다시
      this.pending_result = 0;   // 공개한 결과 (1 = 자리 0 승 · -1 = 자리 1 승 · 0 = 비김) — 확정 전
      this.info_done = false; this.info_source = ""; this.info_t = 0.0; this.peeked = false; this.acc_used = false;
      this.plan = [{}, {}];
      this.time_limit = true; // false = 턴 시간 제한 없음 (시험용 — 사람 차례·사람 판단은 고를 때까지 기다림)
      this.round_over = false; this.revealed = false; this.last_award = { seat: -1, points: 0 }; this.events = [];
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._summary_sent = false; this._cursor = 0;
    }

    setup(seed, brain0, brain1) {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      for (let s = 0; s < 2; s++) if (this.brains[s]) this._set_objects_raw(s, this._ai_held(s));
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._brain_name(0), seat1: this._brain_name(1), target: this.target, win_points: WIN_POINTS,
        held0: this.objects[0].join(",") || "none", held1: this.objects[1].join(",") || "none", inspects: CheatRules.INSPECTS_PER_MATCH,
        turn_seconds: CheatRules.TURN_SECONDS, peek_fix: CheatRules.PEEK_FIX, negotiate: CheatRules.NEGOTIATE_SECONDS, acc_look: CheatRules.ACC_LOOK_SECONDS });
    }
    // AI 가 손에 들 물건: 정해져 있으면 그대로, 아니면 난수 둘 (반사경인지 · 라이터/담뱃갑)
    _ai_held(s) {
      const b = this.brains[s];
      if (Array.isArray(b.objects)) return b.objects;
      const r_mirror = this.rng.randf(), r_look = this.rng.randf();
      const look = r_look < 0.5 ? "lighter" : "cigcase", kind = r_mirror < b.mirror_p ? look : look + "_plain";
      GameLog.info("SETUP", { seat: s, held: kind, mirror: CheatRules.is_mirror(kind), mirror_p: b.mirror_p });
      return [kind];
    }
    set_objects(seat, kinds) {
      if (this.phase !== Phase.IDLE) return this._refuse("set_objects", seat, "started");
      this._set_objects_raw(seat, kinds);
      GameLog.info("SETUP", { seat, objects: this.objects[seat].join(",") });
      return { ok: true };
    }
    start() { this._begin_round(); }
    is_over() { return this.phase === Phase.MATCH_OVER; }
    pop_events() { const out = this.events.slice(this._cursor); this._cursor = this.events.length; return out; }
    actor() { return this.phase === Phase.KING_TURN ? this.king : this.slave; }
    time_left() { return this.time_limit ? Math.max(this.limit - this.t, 0.0) : Infinity; }
    // 턴 시간 제한 켜기/끄기 — 언제든 (끄면 시간 초과·판단 시간 끝이 없음, 시간 깎임도 의미 없음)
    set_time_limit(on) {
      this.time_limit = !!on;
      GameLog.info("SETUP", { time_limit: this.time_limit });
      return { ok: true };
    }
    _eff_limit() { return this.time_limit ? this.limit : Infinity; }
    // 지금 노예가 보고 있는 물건의 머묾 진행 0~1 (게이지 그림용)
    dwell_progress() {
      if (this.phase !== Phase.SLAVE_TURN) return -1.0;
      if (this._obj_index(this.slave, this.gaze[this.slave]) < 0) return -1.0;
      return clampf((this.t - this.gaze_since[this.slave]) / CheatRules.PEEK_FIX, 0.0, 1.0);
    }
    // 노예가 협력자를 본 진행 0~1 (협력자 보기 게이지)
    acc_look_progress() {
      if (this.phase !== Phase.SLAVE_TURN || this.gaze[this.slave] !== "accomplice") return -1.0;
      return clampf((this.t - this.gaze_since[this.slave]) / CheatRules.ACC_LOOK_SECONDS, 0.0, 1.0);
    }
    // 왕이 지금 노예 시선을 볼 수 있나 (시선 끌기 중이거나 뒤를 보는 중이면 못 봄)
    // 시선 끌기 묶음 번호 (0 = 1~3판, 1 = 4~6판, …) · 다음 묶음이 시작하는 판(1부터)
    attention_block_now() { return Math.floor(Math.max(this.round_index, 0) / CheatRules.ATTENTION_EVERY_ROUNDS); }
    attention_next_round() { return (this.attention_block_now() + 1) * CheatRules.ATTENTION_EVERY_ROUNDS + 1; }
    slave_visible() { return this.t >= this.blind_until && !this.looking_back[this.king]; }

    tick(dt, seat0_gaze = "") {
      if (!this._active()) return;
      this.t += dt;
      if (!this.brains[0]) this._set_gaze(0, this._human_gaze(seat0_gaze));
      for (let s = 0; s < 2; s++) {
        if (this.brains[s]) {
          this._ai_tick(s, dt);
          if (!this._active()) return;
        }
      }
      if (this._check_back("watch")) return;
      this._update_negotiations(dt);
      if (this.phase === Phase.SLAVE_TURN) {
        this._update_fixation();
        if (!this._active()) return;
      }
      if (this._holding()) {
        if (this.t >= this.hold_until) { GameLog.info("HOLD", { event: "end", t: this.t }); this._start_phase(Phase.SLAVE_TURN); }
        return; // 붙잡는 동안 왕 시간 초과 없음
      }
      if (this.time_limit && this.t >= this.limit) this._timeout();
    }

    // ── 사람(자리 0) 행동 ──
    commit(card) {
      if (this.brains[0] || this.actor() !== 0) return this._refuse("commit", 0, "not_your_turn");
      return this.commit_by(0, card);
    }
    start_negotiate() { return this.start_negotiate_by(0); }
    stop_negotiate() { return this.stop_negotiate_by(0); }
    // 협력자 보기 — 누르고 있는 동안 시선이 협력자(왕 뒤)로
    start_acc_look() {
      const w = this.why_not(0, "acc_look");
      if (w) return this._refuse("acc_look", 0, w);
      this.acc_looking[0] = true;
      GameLog.info("ACC_LOOK", { seat: 0, event: "start", t: this.t });
      return { ok: true };
    }
    stop_acc_look() {
      if (!this.acc_looking[0]) return { ok: false, why: "not_looking" };
      this.acc_looking[0] = false;
      GameLog.info("ACC_LOOK", { seat: 0, event: "stop", t: this.t, info: this.info_source });
      return { ok: true };
    }
    attention() { return this.attention_by(0); }
    play_random() {
      const w = this.why_not(0, "random");
      if (w) return this._refuse("random", 0, w);
      this._randomize(0);
      return { ok: true };
    }
    cover() { const w = this.why_not(0, "cover"); if (w) return this._refuse("cover", 0, w); this._cover(0); return { ok: true }; }
    fake() { const w = this.why_not(0, "fake"); if (w) return this._refuse("fake", 0, w); this._fake(0); return { ok: true }; }
    // 공개 뒤 '속임수를 밝힐까?' — 예(물건 확인) · 아니오 (사람 왕)
    inspect(idx) { return this._answer(0, true, "manual", idx); }
    answer_expose(yes) { return this._answer(0, !!yes, "manual"); }
    turnaround() { return this._turnaround(0, "manual"); }
    turn_front() {
      const w = this.why_not(0, "turn_front");
      if (w) return this._refuse("turn_front", 0, w);
      this._turn_front(0, "manual");
      return { ok: true };
    }
    next() {
      if (this.phase !== Phase.REVEALED) { this._refuse("next", -1, "phase=" + this.phase); return; }
      if (this.ask_expose) { this._refuse("next", this.king, "asking"); return; } // 왕이 '속임수를 밝힐까?' 에 답해야
      if (this.void_next) { this.void_next = false; this._begin_turn(true); return; } // 반사경 적중 → 같은 턴 다시
      if (this.round_over) this._begin_round(); else this._begin_turn(false);
    }
    run_auto() {
      if (!this.brains[0] || !this.brains[1]) throw new Error("run_auto 는 AI 둘");
      this.start();
      let guard = 0;
      while (this.phase !== Phase.MATCH_OVER && guard < AUTO_GUARD) {
        if (this.phase === Phase.REVEALED) this.next(); else this.tick(SIM_DT);
        guard++;
      }
      if (guard >= AUTO_GUARD) GameLog.warn("MATCH", { problem: "auto_guard", seed: this.seed_value, phase: this.phase });
    }

    // 행동을 지금 할 수 있는지 — "" 이면 가능. 행동 함수와 화면 버튼이 같은 규칙을 씀
    why_not(seat, action, arg = "") {
      switch (action) {
        case "negotiate":   // 협력자 교섭: 상대(왕)가 고르는 중 · 또는 내가 고르는 중 시선 끌기 동안
          if (seat !== this.slave) return "not_slave";
          if (!(this.phase === Phase.KING_TURN || (this.phase === Phase.SLAVE_TURN && this.committed[seat] === -1 && this.t < this.blind_until)))
            return this.phase === Phase.SLAVE_TURN ? "attention_only" : "king_choosing_only";
          if (this.negotiating[seat]) return "negotiating";
          if (this.acc_deal[seat]) return "deal";
          break;
        case "stop_negotiate":
          if (!this.negotiating[seat]) return "not_negotiating";
          break;
        case "acc_look":    // 협력자 보기: 내가 고르는 중, 교섭이 됐을 때
          if (seat !== this.slave) return "not_slave";
          if (this.phase !== Phase.SLAVE_TURN || this.committed[seat] !== -1) return "my_choosing_only";
          if (!this.acc_deal[seat]) return "no_deal";
          if (this.acc_looking[seat]) return "looking";
          break;
        case "attention":
          if (seat !== this.slave || !this._active()) return "not_slave";
          if (this.attention_block[seat] === this.attention_block_now()) return "attention_used";
          break;
        case "random": case "cover": case "fake": {   // 왕이 카드를 고르는 중에만 · 속임수 경고가 한 번이라도 떠야
          if (seat !== this.king) return "not_king";
          if (this.phase !== Phase.KING_TURN || this.committed[seat] !== -1) return "choosing_only";
          if (!this.alerted[seat]) return "no_alert";
          const left = action === "random" ? this.random_left[seat] : action === "cover" ? this.cover_left[seat] : this.fake_left[seat];
          if (left <= 0) return "no_uses";
          if ((action === "cover" && this.covered) || (action === "fake" && this.faked)) return "done";
          break;
        }
        case "inspect":     // 물건 확인 = 공개 뒤 '속임수를 밝힐까?' 에 예 (v0.15.0 — 반사경만 · 노예 차례 중엔 못 함)
          if (seat !== this.king) return "not_king";
          if (this.inspect_left[seat] <= 0) return "no_uses"; // 매치에 1번 — '이미 씀'을 먼저 알림 (v0.14.0)
          if (!this.ask_expose) return "after_result";
          if (arg === "") {
            if (this._inspectable().length === 0) return "no_target";
          } else {
            const idx = parseInt(arg, 10);
            if (!(idx >= 0 && idx < this.objects[this.slave].length)) return "no_target";
            if (this.checked[this.slave][idx]) return "checked";
          }
          break;
        case "turnaround":  // 뒤돌아보기: 고르는 중·낸 뒤(노예가 고르는 중) — 횟수 제한 없음 (판단 시간은 v0.15.0 에 없앰)
          if (seat !== this.king) return "not_king";
          if (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN) return "not_now";
          if (this.looking_back[seat]) return "looking_back";
          if (this.t < this.blind_until) return "distracted"; // 노예가 시선을 끄는 동안 (술잔 쪽을 봄)
          break;
        case "turn_front":
          if (!this.looking_back[seat]) return "not_back";
          break;
        default:
          return "unknown_action=" + action;
      }
      return "";
    }

    // ── 자리 공통 행동 ──
    commit_by(seat, card) {
      if (!this._active() || seat !== this.actor() || this.committed[seat] !== -1) return this._refuse("commit", seat, "not_your_turn");
      if (!this.hands[seat].includes(card)) return this._refuse("commit", seat, "card_not_in_hand=" + card);
      if (this.looking_back[seat]) this._turn_front(seat, "commit");
      this.committed[seat] = card;
      GameLog.info("COMMIT", { seat, role: seat === this.king ? "king" : "slave", t: this.t, limit: this.limit, card: CARD_NAMES[card], info: this.info_source, random: this.randomized });
      if (this.phase === Phase.KING_TURN && this.t < this.blind_until) {
        // 노예가 시선을 끄는 중: 끝날 때까지 왕 턴 그대로 (노예는 계속 행동 — 사용자 지시 "시선 끌기가 끝날때까지 나한테 행동권")
        this.hold_until = this.blind_until;
        GameLog.info("HOLD", { t: this.t, until: this.hold_until });
        this._emit({ type: "hold", until: this.hold_until });
      } else if (this.phase === Phase.KING_TURN) this._start_phase(Phase.SLAVE_TURN);
      else this._slave_committed();
      return { ok: true };
    }
    // 협력자 교섭 시작 — 수상한 행동을 NEGOTIATE_SECONDS 계속해야 됨 (횟수 제한 없음 · 대가는 들킬 위험)
    start_negotiate_by(seat) {
      const w = this.why_not(seat, "negotiate");
      if (w) return this._refuse("negotiate", seat, w);
      this.negotiating[seat] = true; this.negotiate_progress[seat] = 0.0; this.negotiate_watched[seat] = 0.0;
      this.stats.negotiations[seat] += 1;
      GameLog.info("NEGOTIATE", { seat, event: "start", t: this.t });
      this._emit({ type: "negotiate_start", seat });
      return { ok: true };
    }
    stop_negotiate_by(seat, why = "released") {
      if (!this.negotiating[seat]) return { ok: false, why: "not_negotiating" };
      this.negotiating[seat] = false; this.stats.negotiate_cancels[seat] += 1;
      GameLog.info("NEGOTIATE", { seat, event: "cancel", why, progress: this.negotiate_progress[seat], seen: this.acc_lamp[seat] });
      this._emit({ type: "negotiate_cancel", seat, why });
      return { ok: true };
    }
    attention_by(seat) {
      const w = this.why_not(seat, "attention");
      if (w) return this._refuse("attention", seat, w);
      this.attention_block[seat] = this.attention_block_now(); this.blind_until = this.t + CheatRules.ATTENTION_SECONDS; this.stats.attentions[seat] += 1;
      const other = 1 - seat;
      if (this.looking_back[other]) this._turn_front(other, "attention"); // 술잔 쪽으로 고개를 돌림 (뒤를 보던 왕도) — 교섭이 멈춰 있던 버그 고침
      if (this.brains[other]) { this._set_gaze(other, "away"); this.seg_left[other] = CheatRules.ATTENTION_SECONDS; }
      GameLog.info("ATTENTION", { seat, t: this.t, until: this.blind_until, round: this.round_index + 1, block: this.attention_block[seat], next_round: this.attention_next_round() });
      this._emit({ type: "attention", seat, until: this.blind_until });
      return { ok: true };
    }

    // ── 진행 ──
    _active() { return this.phase === Phase.KING_TURN || this.phase === Phase.SLAVE_TURN; }
    // 왕이 냈지만 노예의 시선 끌기가 끝날 때까지 왕 턴을 붙잡는 중
    _holding() { return this.phase === Phase.KING_TURN && this.committed[this.king] !== -1; }
    _begin_round() {
      this.round_index += 1;
      if (this.round_index >= CheatRules.MAX_ROUNDS) { this.round_index -= 1; this._finish_by_score(); return; } // 안전장치 (선취가 안 나면 점수로)
      const s0 = this.round_index % 2 === 0 ? Team.KING_SIDE : Team.ASSASSIN_SIDE; // 판마다 진영을 바꿈
      this.sides = [s0, RankCards.other_side(s0)];
      this.king = s0 === Team.KING_SIDE ? 0 : 1; this.slave = 1 - this.king;
      this.hands = [RankCards.new_hand(this.sides[0]), RankCards.new_hand(this.sides[1])];
      this.turn_in_round = 0; this.round_over = false; this.last_award = { seat: -1, points: 0 };
      // 교섭(acc_deal)과 '뒤에서 협력자를 봄'(acc_seen)은 매치 동안 이어짐 — 의심 불만 판마다 새로
      for (let s = 0; s < 2; s++) { this.acc_lamp[s] = false; this.negotiating[s] = false; this.acc_looking[s] = false; this.lamp_t[s] = -1.0; }
      GameLog.info("DEAL", { round: this.round_index + 1, king: this.king, slave: this.slave });
      this._emit({ type: "round_start", sides: this.sides.slice(), king: this.king });
      this._begin_turn(false);
    }
    _begin_turn(replay) {
      if (this.hands[0].length === 0 || this.hands[1].length === 0) {
        GameLog.warn("TURN", { problem: "empty_hand" }); this.round_over = true; this.phase = Phase.REVEALED; return;
      }
      this.global_turn += 1;
      if (!replay) this.turn_in_round += 1;
      this.committed = [-1, -1]; this.shown_card = -1; this.covered = false; this.randomized = false; this.faked = false; this.revealed = false;
      this.ask_expose = false; this.void_next = false; this.pending_result = 0;
      this.info_done = false; this.info_source = ""; this.peeked = false; this.acc_used = false; this.marks = []; this._summary_sent = false;
      for (let s = 0; s < 2; s++) { if (this.negotiating[s]) this.stop_negotiate_by(s, "turn"); this.acc_looking[s] = false; this.looking_back[s] = false; }
      GameLog.info("TURN", { round: this.round_index + 1, turn: this.turn_in_round, global_turn: this.global_turn, replay });
      this._emit({ type: "turn_start", turn_in_round: this.turn_in_round, replay });
      this._start_phase(Phase.KING_TURN);
    }
    _start_phase(ph) {
      this.phase = ph; this.t = 0.0; this.hold_until = -1.0;
      const who = this.actor();
      this.limit = Math.max(CheatRules.TURN_SECONDS + this.pending_time[who], CheatRules.MIN_TURN_SECONDS);
      this.pending_time[who] = 0.0;
      this.gaze_since = [0.0, 0.0]; this.seg_left = [0.0, 0.0]; this.blind_until = -1.0; this.back_end = -1.0;
      if (ph === Phase.SLAVE_TURN) {
        // 진행 중인 교섭은 그대로 이어짐 (v0.11.0 — 내 차례에도 시선 끌기 중엔 교섭 가능)
        this.marks = this.objects[this.slave].map(() => false);
        this.info_done = false; this.info_source = ""; this.peeked = false; this.acc_used = false; this.blocked_sent = false;
      }
      GameLog.info("PHASE", { phase: ph === Phase.KING_TURN ? "king" : "slave", actor: who, limit: this.limit });
      this._emit({ type: "phase_start", phase: ph, actor: who, limit: this.limit });
      for (let s = 0; s < 2; s++) this.plan[s] = this.brains[s] ? this._make_plan(s, ph) : {};
    }
    _make_plan(s, ph) {
      const b = this.brains[s];
      if (ph === Phase.KING_TURN) {
        if (s === this.king) {
          const threat = this.alerted[s];
          return { commit_at: b.king_think(this.rng), random: b.decide_random(this.rng, threat, this.random_left[s]), kt_turn_decided: false, back_until: 0.0 };
        }
        const want = b.decide_negotiate(this.rng, this.strikes[s]);
        const after = this.rng.randf_range(0.3, 2.0);
        return { negotiate: want && this.why_not(s, "negotiate") === "", negotiate_after: after, bold_checked: false, watched_at: -1.0 };
      }
      if (s === this.king) return { glance_key: -1.0, glance_decided: true, back_until: 0.0 };
      return b.slave_plan(this.rng, { objects: this.objects[s], acc_deal: this.acc_deal[s], lamp: this.acc_lamp[s] || this.acc_seen[this.king],
        covered: this.covered, randomized: this.randomized, strikes: this.strikes[s], attention_left: this.attention_block[s] === this.attention_block_now() ? 0 : 1 });
    }
    _ai_tick(s, dt) {
      const p = this.plan[s];
      if (s === this.king && this.looking_back[s]) {  // 뒤를 보는 중: 정한 시간이 지나면 앞을 봄 (그동안 아무것도 안 함)
        if (this.t >= (p.back_until || 0)) this._turn_front(s, "ai");
        return;
      }
      if (this.phase === Phase.KING_TURN) {
        if (s === this.king) {
          if (this.t >= this.blind_until) this._seg_gaze(s, dt, false);
          if (this.committed[s] !== -1) return; // 냈고 시선 끌기 끝을 기다리는 중
          if (this._ai_turn_on_lamp(s, p)) return;
          if (this.t >= Math.min(p.commit_at !== undefined ? p.commit_at : 3.0, this._eff_limit() - 0.5)) this._ai_king_commit(s, p);
          return;
        }
        this._seg_gaze(s, dt, false);
        this._ai_negotiate(s, p);
        return;
      }
      if (s === this.king) {
        if (this.t >= this.blind_until) this._seg_gaze(s, dt, true);
        this._ai_turnaround(s, p);
        return;
      }
      this._ai_slave_gaze(s, dt);
      const commit_at = p.commit_at !== undefined ? p.commit_at : 8.0;
      if (this.t >= Math.min(commit_at, this._eff_limit() - 0.3) || (this.info_done && this.t >= this.info_t + 0.5)) this._ai_slave_commit(s);
    }
    _seg_gaze(s, dt, watching) {
      this.seg_left[s] -= dt;
      if (this.seg_left[s] > 0.0) return;
      const seg = watching ? this.brains[s].watch_segment(this.rng, this.strikes[this.slave]) : this.brains[s].idle_segment(this.rng);
      this._set_gaze(s, seg.target);
      this.seg_left[s] = seg.dur;
    }
    // AI 노예 (왕이 고르는 중): 안 볼 때 교섭 시작 · 교섭 중 왕이 보면 반응 시간 뒤 대담함만큼만 계속
    _ai_negotiate(s, p) {
      if (!this.negotiating[s]) {
        if (p.negotiate && this.t >= p.negotiate_after && !this._watched_by_opp(s) && !this.looking_back[this.king]) { p.negotiate = false; this.start_negotiate_by(s); }
        return;
      }
      if (!this._watched_by_opp(s)) { p.watched_at = -1.0; return; }
      if (!(p.watched_at >= 0.0)) p.watched_at = this.t;
      if (this.t - p.watched_at >= this.brains[s].reaction() && !p.bold_checked) {
        p.bold_checked = true;
        if (this.rng.randf() >= this.brains[s].boldness) this.stop_negotiate_by(s, "watched");
      }
    }
    // AI 왕 (노예가 고르는 중): 노예가 이쪽(얼굴 또는 뒤)을 볼 때마다, 반응 시간 뒤 한 번 뒤돌아볼지 정함
    _ai_turnaround(k, p) {
      const s = this.slave;
      if (!CheatRules.is_toward(this.gaze[s]) || this.t < this.blind_until) return;
      if (p.glance_key !== this.gaze_since[s]) { p.glance_key = this.gaze_since[s]; p.glance_decided = false; }
      if (p.glance_decided || this.t - this.gaze_since[s] < this.brains[k].reaction()) return;
      p.glance_decided = true;
      if (this.why_not(k, "turnaround") !== "") return;
      if (this.brains[k].decide_turnaround(this.rng, this.acc_lamp[s] || this.acc_seen[k])) this._ai_turn(k, p);
    }
    // AI 왕 (고르는 중): 교섭하는 손짓을 보고 의심 불이 켜지면, 반응 시간 뒤 한 번 뒤돌아볼지 정함 (아직 교섭 중이면 적중)
    _ai_turn_on_lamp(k, p) {
      const s = this.slave;
      if (p.kt_turn_decided || !this.acc_lamp[s] || !this.negotiating[s]) return false;
      if (this.t - this.lamp_t[s] < this.brains[k].reaction()) return false;
      p.kt_turn_decided = true;
      if (this.why_not(k, "turnaround") !== "") return false;
      if (!this.brains[k].decide_turnaround(this.rng, true)) return false;
      this._ai_turn(k, p);
      return true;
    }
    _ai_turn(k, p) {
      p.back_until = this.t + this.rng.randf_range(CheatRules.AI_BACK_SECONDS[0], CheatRules.AI_BACK_SECONDS[1]);
      this._turnaround(k, "ai");
    }
    // AI 노예 (내 차례): 미끼 물건 → 반사경 물건 (시선 끌기는 그 직전) → 협력자 보기 → 한가한 시선
    _ai_slave_gaze(s, dt) {
      this.seg_left[s] -= dt;
      if (this.seg_left[s] > 0.0) return;
      const p = this.plan[s], b = this.brains[s];
      let target = "", dur = 0.0;
      const peek_obj = p.peek_obj !== undefined ? p.peek_obj : -1;
      const want_peek = peek_obj >= 0 && peek_obj < this.objects[s].length && !this.info_done && !this.covered && !this.randomized;
      const want_acc = !!p.acc_look && !this.info_done && this.acc_deal[s] && !this.randomized && !this.looking_back[this.king];
      const bait = p.bait_obj !== undefined ? p.bait_obj : -1;
      if (bait >= 0 && bait < this.objects[s].length) {
        target = "obj" + bait; dur = CheatRules.PEEK_FIX + 0.3; p.bait_obj = -1;
      } else if (want_peek) {
        if (p.attention && this.why_not(s, "attention") === "") { p.attention = false; this.attention_by(s); }
        target = "obj" + peek_obj; dur = CheatRules.PEEK_FIX + 0.25;
      } else if (want_acc) {
        p.acc_look = false;
        if (p.attention && this.why_not(s, "attention") === "") { p.attention = false; this.attention_by(s); }
        target = "accomplice"; dur = CheatRules.ACC_LOOK_SECONDS + 0.25;
      } else {
        const seg = b.idle_segment(this.rng); target = seg.target; dur = seg.dur;
      }
      this._set_gaze(s, target);
      this.seg_left[s] = dur;
    }
    // AI 왕이 낼 때: 속임수 경고가 떴으면 가리기·바꿔치기(난수 두 개) → 무작위면 그걸로, 아니면 고른 카드
    _ai_king_commit(s, p) {
      if (this.alerted[s]) {
        const d = this.brains[s].king_defense(this.rng, { opp_objects: this.objects[this.slave].length, lamp: this.acc_lamp[this.slave],
          cover_left: this.cover_left[s], fake_left: this.fake_left[s] });
        if (d.fake && this.why_not(s, "fake") === "") this._fake(s);
        if (d.cover && this.why_not(s, "cover") === "") this._cover(s);
      }
      if (p.random && this.why_not(s, "random") === "") { this._randomize(s); return; }
      this.commit_by(s, this.brains[s].choose_card(this.rng, this.hands[s], this.sides[s], {}));
    }
    _ai_slave_commit(s) {
      const info = this.info_done ? { opp_card: this.shown_card } : {};
      this.commit_by(s, this.brains[s].choose_card(this.rng, this.hands[s], this.sides[s], info));
    }
    _timeout() {
      const who = this.actor();
      this.stats.timeouts[who] += 1;
      const card = this.hands[who][this.rng.randi_range(0, this.hands[who].length - 1)];
      GameLog.warn("TIMEOUT", { seat: who, t: this.t, limit: this.limit, auto_card: CARD_NAMES[card] });
      this._emit({ type: "timeout", seat: who, card });
      this.commit_by(who, card);
    }
    // 노예가 냄 → 바로 공개 (v0.15.0 — 판단 시간 없앰. 사용자 지시 "상대가 고르고 속임수 밝힐 기회 다시 주지 말고 바로 결과를 확인")
    _slave_committed() {
      if (this.looking_back[this.king]) this._turn_front(this.king, "slave_committed");
      for (let s = 0; s < 2; s++) if (this.negotiating[s]) this.stop_negotiate_by(s, "committed"); // 내면 교섭도 끝
      if (this.brains[this.slave]) this._set_gaze(this.slave, "own_card");
      if (this.brains[this.king]) this._set_gaze(this.king, "face");
      this._reveal();
    }
    // AI 왕: 결과를 보고 물건 확인할지 (졌으면 주로 · '!' 가 두 번째면 더)
    _ai_answer(k, lost) {
      const marked = [];
      for (let i = 0; i < this.marks.length; i++) if (this.marks[i] && !this.checked[this.slave][i]) marked.push(i);
      const evidence = this.mark_hist[this.slave];
      const idx = this.brains[k].decide_inspect(this.rng, marked, this._inspectable(), evidence, lost);
      GameLog.info("ASK", { event: "ai", king: k, lost, marked: marked.length, evidence, pick: idx });
      if (idx >= 0 && this.why_not(k, "inspect", String(idx)) === "") this._answer(k, true, "ai", idx);
      else this._answer(k, false, "ai");
    }
    // 왕의 답: 예 = 물건 확인 (반사경 → 적중·압수·이 결과 무효 / 빈 것 → 헛짚음·결과 확정) · 아니오 = 결과 확정
    _answer(by, yes, how, idx) {
      if (yes) {
        const i = idx !== undefined ? idx : this._inspectable().length > 0 ? this._inspectable()[0] : 0;
        const r = this._inspect(by, i, how);
        if (r.ok && !r.hit) this._settle("miss");
        return r;
      }
      if (by !== this.king || !this.ask_expose) return this._refuse("decline", by, by !== this.king ? "not_king" : "not_asking");
      this.ask_expose = false;
      GameLog.info("ASK", { event: "no", king: by, how, left: this.inspect_left[by] });
      this._emit({ type: "expose_declined", by, how });
      this._settle("declined");
      return { ok: true, hit: false, inspected: false };
    }

    // ── 왕 방어 ──
    _cover(s) {
      this.covered = true; this.cover_left[s] -= 1; this.stats.covers[s] += 1;
      GameLog.info("COVER", { seat: s, t: this.t, left: this.cover_left[s] });
      this._emit({ type: "cover", seat: s });
    }
    // 무작위로 내기 (고르는 중에만): 카드를 안 보고 한 장 냄 — 엿보기·협력자 안 통함 (왕도 자기 카드를 모름)
    _randomize(s) {
      this.randomized = true; this.random_left[s] -= 1; this.stats.randoms[s] += 1;
      const card = this.hands[s][this.rng.randi_range(0, this.hands[s].length - 1)];
      GameLog.info("RANDOM", { seat: s, t: this.t, left: this.random_left[s] });
      this._emit({ type: "random", seat: s });
      this.commit_by(s, card);
    }
    _fake(s) {
      this.faked = true; this.fake_left[s] -= 1; this.stats.fakes[s] += 1;
      GameLog.info("FAKE", { seat: s, t: this.t, left: this.fake_left[s] });
      this._emit({ type: "fake", seat: s });
    }
    _fake_of(card) { return card === Card.CITIZEN ? RankCards.special_of(this.sides[this.king]) : Card.CITIZEN; }
    _inspect(by, idx, how) {
      const w = this.why_not(by, "inspect", String(idx));
      if (w) return this._refuse("inspect", by, w);
      this.ask_expose = false; this.inspect_left[by] -= 1; this.stats.inspect[by] += 1;
      const s = this.slave, kind = this.objects[s][idx], hit = CheatRules.is_mirror(kind);
      if (hit) {
        this.stats.inspect_hit[by] += 1;
        this.objects[s].splice(idx, 1); this.checked[s].splice(idx, 1); this.mark_hist[s] = 0;
        if (idx < this.marks.length) this.marks.splice(idx, 1); // 들킨 반사경 압수 — 든 물건이 하나라 그 매치 동안 엿보기 끝 (협력자는 그대로)
      } else this.checked[s][idx] = true; // 빈 것 — '빈 것 (확인됨)' · 왕의 확인 1번은 씀
      GameLog.info("INSPECT", { by, how, kind, hit, left: this.inspect_left[by], marks_in_match: this.mark_hist[s] });
      return this._expose_result(by, "inspect", hit, how, { obj: idx, obj_kind: kind });
    }
    // 뒤돌아보기 — 켜면 뒤를 보는 상태 (테이블이 안 보임 · 상대가 앎). 켜는 순간이나 뒤를 보는 동안 노예가 교섭(고르는 중)하거나
    // 협력자를 보면(낸 뒤) 바로 적중 → 간파. 횟수 제한 없음 · 헛짚어도 벌칙 없음 (안 보이는 동안이 대가)
    _turnaround(by, how) {
      const w = this.why_not(by, "turnaround");
      if (w) return this._refuse("turnaround", by, w);
      this.looking_back[by] = true; this.back_since[by] = this.t; this.stats.turnaround[by] += 1;
      if (this.brains[by] && !(this.plan[by].back_until > this.t)) this.plan[by].back_until = this.t + CheatRules.AI_BACK_SECONDS[1]; // AI: 언제 앞을 볼지 (보통 _ai_turn 이 정함)
      this._set_gaze(by, "back");
      GameLog.info("TURN_BACK", { seat: by, how, phase: this.phase, t: this.t, slave_gaze: this.gaze[this.slave], negotiating: this.negotiating[this.slave] });
      this._emit({ type: "turn_back", seat: by });
      const hit = this._check_back(how);
      if (!hit) this._see_back(by);
      return { ok: true, hit };
    }
    _turn_front(by, why) {
      if (!this.looking_back[by]) return;
      this.looking_back[by] = false; this.back_end = this.t; this.seg_left[by] = 0.0;
      if (this.brains[by]) this._set_gaze(by, "own_card");
      GameLog.info("TURN_FRONT", { seat: by, why, t: this.t, looked: +(this.t - this.back_since[by]).toFixed(2) });
      this._emit({ type: "turn_front", seat: by, why });
    }
    // 뒤에 협력자가 있나 — 노예가 교섭했거나(교섭 끝) 교섭 중일 때만 서 있음
    acc_present() { return this.acc_deal[this.slave] || this.negotiating[this.slave]; }
    // 뒤를 봤을 때: 협력자가 서 있으면 속임수 경고 (간파는 아님 — 협력자가 카드를 알려 주는 손짓을 봐야 간파)
    _see_back(k) {
      const present = this.acc_present();
      GameLog.info("BACK_VIEW", { seat: k, present, negotiating: this.negotiating[this.slave], t: this.t });
      this._emit({ type: "back_view", seat: k, present });
      if (!present || this.acc_seen[k]) return;
      this.acc_seen[k] = true;
      if (this.brains[k]) this.brains[k].on_seen("accomplice");
      this._alert(k, "accomplice");
    }
    // 간파: 왕이 뒤를 보는데 협력자가 카드를 알려 주는 손짓을 함 (= 노예가 협력자 보기 중) → 협력자 떠남 · 그 턴 무효
    _check_back(how) {
      const k = this.king, s = this.slave;
      if (!this.looking_back[k]) return false; // 켜는 순간("딱 볼 때")과 뒤를 보는 동안 계속 봄
      const signaling = this.phase === Phase.SLAVE_TURN && this.gaze[s] === "accomplice" && this.acc_deal[s];
      if (!signaling) return false;
      this.stats.turnaround_hit[k] += 1;
      this.looking_back[k] = false; this.back_end = this.t;
      this.acc_deal[s] = false; this.acc_looking[s] = false; this.acc_seen[k] = false; // 협력자가 들켜 떠남 (봉인은 없음 — 다시 교섭할 수 있음)
      this._emit({ type: "turn_front", seat: k, why: "caught" });
      this._expose_result(k, "turnaround", true, how, { what: "signaling" });
      return true;
    }
    _expose_result(by, kind, hit, how, extra) {
      const s = this.slave;
      if (hit) { this.strikes[s] += 1; this.stats.caught[s] += 1; this.pending_time[s] -= CheatRules.EXPOSE_CUT; this._alert(by, kind); }
      else this.pending_time[by] -= CheatRules.EXPOSE_FAIL_CUT;
      if (this.brains[by]) this.brains[by].on_expose_result(hit);
      const ev = Object.assign({ type: "expose", by, kind, hit, how, strikes: this.strikes.slice(), after_reveal: this.phase === Phase.REVEALED }, extra);
      GameLog.info("EXPOSE", { by, kind, how, hit, phase: this.phase, t: this.t, strikes: this.strikes[s],
        slave_pending: this.pending_time[s], king_pending: this.pending_time[by], extra });
      this._emit(ev);
      if (hit) this._void_turn(kind); // 들키면 그 턴 무효 (경고 2개 패배는 없앰)
      return { ok: true, hit };
    }
    _void_turn(kind) {
      if (this.phase === Phase.REVEALED && this.pending_result !== 0 && !this.king_lost()) {
        // 공개 뒤 반사경 적중인데 왕이 이긴 결과 — 결과는 그대로 (밝힌 왕이 손해 보지 않게 · 압수·경고·노예 −10초는 그대로)
        GameLog.info("VOID", { round: this.round_index + 1, turn: this.turn_in_round, by: kind, skipped: "king_won" });
        this._settle("hit_king_won");
        return;
      }
      this.stats.voids[this.slave] += 1;
      GameLog.info("VOID", { round: this.round_index + 1, turn: this.turn_in_round, by: kind });
      this._emit({ type: "turn_void", kind, after_reveal: this.phase === Phase.REVEALED });
      if (this.phase === Phase.REVEALED) { // 공개 뒤 반사경 적중: 카드는 손에 그대로 · 점수 없음 → '다음'에서 같은 턴 다시
        this._emit_turn_summary(); this.void_next = true; this.round_over = false; return;
      }
      this._begin_turn(true);
    }

    // ── 시선·협력자 ──
    // 사람(자리 0) 시선: 협력자 보기를 누르고 있으면 협력자 · 뒤를 보는 중이면 뒤 · 아니면 화면이 준 곳
    _human_gaze(g) {
      if (this.acc_looking[0]) return "accomplice";
      if (this.looking_back[0]) return "back";
      return g !== "" ? g : "table";
    }
    // 속임수 경고 ('!'·의심 불·경고) — 왕 자리 seat 에 한 번이라도 뜨면 그 매치 동안 가리기·바꿔치기·무작위가 열림
    _alert(seat, why) {
      if (this.alerted[seat]) return;
      this.alerted[seat] = true;
      GameLog.info("ALERT", { seat, why, t: this.t, round: this.round_index + 1 });
      this._emit({ type: "alert", seat, why });
    }
    _obj_index(seat, g) {
      if (typeof g !== "string" || !g.startsWith("obj")) return -1;
      const idx = parseInt(g.slice(3), 10);
      return idx >= 0 && idx < this.objects[seat].length ? idx : -1;
    }
    _inspectable() {
      const out = [];
      for (let i = 0; i < this.objects[this.slave].length; i++) if (!this.checked[this.slave][i]) out.push(i);
      return out;
    }
    _watched_by_opp(seat) {
      const other = 1 - seat;
      return CheatRules.is_watching(this.gaze[other]) && !this._turning(other) && this.t >= this.blind_until;
    }
    // 노예 턴: 협력자 보기(1.8초) · 반사경(1.5초) · '!' 표시
    _update_fixation() {
      const s = this.slave, k = this.king;
      const g = this.gaze[s];
      if (g === "accomplice") {
        if (this.acc_deal[s] && !this.info_done && this.t - this.gaze_since[s] >= CheatRules.ACC_LOOK_SECONDS) {
          if (this.randomized) {
            if (!this.blocked_sent) { this.blocked_sent = true; this._emit({ type: "info_blocked", seat: s, source: "acc", why: "random" }); }
          } else { this._give_info("acc"); this.acc_used = true; }
        }
        return;
      }
      const idx = this._obj_index(s, g);
      if (idx < 0) return;
      const dur = this.t - this.gaze_since[s];
      const vis = this.looking_back[k] ? -1.0 : this.t - Math.max(this.gaze_since[s], this.blind_until, this.back_end); // 뒤를 보는 동안·돌아선 뒤 새로
      const kind = this.objects[s][idx];
      const real = CheatRules.is_mirror(kind);
      if (real && !this.info_done && dur >= CheatRules.PEEK_FIX) {
        if (this.randomized || this.covered) {
          if (!this.blocked_sent) {
            this.blocked_sent = true;
            this._emit({ type: "info_blocked", seat: s, source: "peek", why: this.randomized ? "random" : "cover" });
          }
        } else { this._give_info("peek"); this.peeked = true; }
      }
      if (vis >= CheatRules.PEEK_FIX && idx < this.marks.length && !this.marks[idx]) {
        this.marks[idx] = true; this.stats.marks[s] += 1; this.mark_hist[s] += 1;
        if (!CheatRules.is_mirror(kind)) this.stats.baits[s] += 1;
        GameLog.info("MARK", { slave: s, obj: idx, kind, t: this.t, in_match: this.mark_hist[s] });
        this._emit({ type: "mark", seat: s, obj: idx });
        if (this.brains[k]) this.brains[k].on_seen("mark");
        this._alert(k, "mark");
      }
    }
    _give_info(source) {
      this.info_done = true; this.info_source = source; this.info_t = this.t;
      this.shown_card = this.faked ? this._fake_of(this.committed[this.king]) : this.committed[this.king];
      this.stats[source === "peek" ? "info_peek" : "info_acc"][this.slave] += 1;
      if (this.faked) this.stats.info_fake[this.slave] += 1;
      GameLog.info("INFO", { seat: this.slave, source, shown: CARD_NAMES[this.shown_card], fake: this.faked, t: this.t });
      this._emit({ type: "info", seat: this.slave, source, card: this.shown_card });
    }
    // 교섭 중: 진행 · 상대(왕)가 CATCH_SECONDS 넘게 보면 '협력자 의심' 불 · 다 되면 교섭 끝(그 판 동안)
    _update_negotiations(dt) {
      for (let s = 0; s < 2; s++) {
        if (!this.negotiating[s]) continue;
        const other = 1 - s;
        if (this.looking_back[other]) continue; // 왕이 뒤(협력자)를 보는 동안엔 교섭이 멈춤
        this.negotiate_progress[s] += dt;
        if (this._watched_by_opp(s)) {
          this.negotiate_watched[s] += dt;
          if (!this.acc_lamp[s] && this.negotiate_watched[s] >= CheatRules.CATCH_SECONDS) {
            this.acc_lamp[s] = true; this.lamp_t[s] = this.t; this.stats.negotiation_seen[s] += 1;
            this._alert(other, "lamp");
            if (this.brains[other]) this.brains[other].on_seen("negotiation_seen");
            GameLog.info("NEGOTIATE", { seat: s, event: "seen", t: this.t });
            this._emit({ type: "negotiation_seen", seat: s });
          }
        }
        if (this.negotiate_progress[s] >= CheatRules.NEGOTIATE_SECONDS) {
          this.negotiating[s] = false; this.acc_deal[s] = true; this.stats.deals[s] += 1;
          GameLog.info("NEGOTIATE", { seat: s, event: "deal", t: this.t, seen: this.acc_lamp[s] });
          this._emit({ type: "acc_deal", seat: s });
        }
      }
    }
    _set_gaze(seat, target) {
      if (this.gaze[seat] === target) return;
      this.gaze_prev[seat] = this.gaze[seat]; this.gaze[seat] = target; this.gaze_since[seat] = this.t;
      GameLog.debug("GAZE", { seat, from: this.gaze_prev[seat], to: target, t: this.t });
    }
    _turning(seat) { return this.t - this.gaze_since[seat] < CheatRules.TURN_TIME; }

    // ── 공개·끝 ──
    // 공개 → 왕에게 물건 확인이 남았으면 '속임수를 밝힐까?' (반사경만 — v0.15.0) · 답할 때까지 점수·손 카드는 그대로
    _reveal() {
      const c0 = this.committed[0], c1 = this.committed[1];
      if (!this.hands[0].includes(c0) || !this.hands[1].includes(c1)) { GameLog.warn("REVEAL", { problem: "card_not_in_hand", c0, c1 }); return; }
      const res = RankCards.resolve(c0, c1);
      this.phase = Phase.REVEALED; this.revealed = true; this.acc_looking = [false, false]; this.pending_result = res;
      for (let s = 0; s < 2; s++) if (this.looking_back[s]) this._turn_front(s, "reveal");
      GameLog.info("REVEAL", { round: this.round_index + 1, turn: this.turn_in_round, card0: CARD_NAMES[c0], card1: CARD_NAMES[c1], result: res, faked: this.faked, info: this.info_source });
      this._emit({ type: "reveal", cards: [c0, c1], result: res, faked: this.faked, info: this.info_source, shown: this.shown_card, randomized: this.randomized });
      const k = this.king;
      if (this.inspect_left[k] > 0 && this._inspectable().length > 0) {
        this.ask_expose = true;
        const lost = this.king_lost(res);
        GameLog.info("ASK", { event: "ask", king: k, lost, marks_turn: this.marks.filter(Boolean).length, marks_match: this.mark_hist[this.slave], left: this.inspect_left[k] });
        this._emit({ type: "ask_expose", king: k, lost, marked: this.marks.some(Boolean) });
        if (this.brains[k]) this._ai_answer(k, lost);
        return;
      }
      this._settle("no_check");
    }
    // 이번 턴 왕이 졌나 (결과 res 기준)
    king_lost(res = this.pending_result) { return res !== 0 && (res > 0 ? 0 : 1) !== this.king; }
    // 결과 확정: 낸 카드를 손에서 빼고 점수 · 판 끝 · 선취 판정
    _settle(why) {
      const c0 = this.committed[0], c1 = this.committed[1], res = this.pending_result;
      this.hands[0].splice(this.hands[0].indexOf(c0), 1);
      this.hands[1].splice(this.hands[1].indexOf(c1), 1);
      this._emit_turn_summary();
      GameLog.info("SETTLE", { why, round: this.round_index + 1, turn: this.turn_in_round, result: res, hand0: this.hands[0].length, hand1: this.hands[1].length });
      if (res === 0) return;
      const w = res > 0 ? 0 : 1, pts = WIN_POINTS[this.sides[w]];
      this.scores[w] += pts; this.last_award = { seat: w, points: pts }; this.round_over = true;
      GameLog.info("ROUND", { round: this.round_index + 1, winner: w, points: pts, score0: this.scores[0], score1: this.scores[1], target: this.target });
      this._emit({ type: "round_end", winner: w, points: pts, scores: this.scores.slice() });
      const kb = this.brains[this.king];
      if (kb) {
        const delta = kb.on_round_result(w !== this.king, this.sides[this.slave], this.turn_in_round);
        GameLog.debug("SUSPECT", { seat: this.king, delta, suspicion: kb.suspicion });
      }
      // 선취 판정: 두 판(둘 다 왕·노예 한 번씩)이 끝날 때만 — 먼저 왕을 한 쪽이 유리하지 않게
      if (this.round_index % 2 === 1 && Math.max(this.scores[0], this.scores[1]) >= this.target && this.scores[0] !== this.scores[1])
        this._end_match(this.scores[0] > this.scores[1] ? 0 : 1, "TARGET");
    }
    _emit_turn_summary() {
      if (this._summary_sent) return;
      this._summary_sent = true;
      this._emit({ type: "turn_summary", marks: this.marks.slice(), peeked: this.peeked, acc_used: this.acc_used, info: this.info_source, faked: this.faked,
        covered: this.covered, randomized: this.randomized, slave: this.slave, acc_deal: this.acc_deal[this.slave], lamp: this.acc_lamp[this.slave],
        objects: this.objects[this.slave].slice() });
    }
    _end_match(w, reason) {
      this.winner = w; this.end_reason = reason; this.phase = Phase.MATCH_OVER;
      GameLog.info("MATCH", { event: "end", winner: w, reason, score0: this.scores[0], score1: this.scores[1], strikes0: this.strikes[0], strikes1: this.strikes[1] });
      this._emit({ type: "match_end", winner: w, reason, scores: this.scores.slice() });
    }
    _finish_by_score() {
      let w = 2;
      if (this.scores[0] > this.scores[1]) w = 0; else if (this.scores[1] > this.scores[0]) w = 1;
      this._end_match(w, "SCORE");
    }
    _set_objects_raw(seat, kinds) {
      const out = [];
      for (const k of kinds) if (CheatRules.OBJECTS[k] && out.length < CheatRules.OBJECT_SLOTS) out.push(k);
      this.objects[seat] = out; this.checked[seat] = out.map(() => false);
    }
    _emit(ev) { ev.round = this.round_index; ev.turn = this.global_turn; this.events.push(ev); }
    _refuse(action, seat, why) { GameLog.warn("REFUSE", { action, seat, why }); return { ok: false, why }; }
    _brain_name(seat) { return this.brains[seat] ? this.brains[seat].display_name : "human"; }
  }

  return { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, SIM_DT, STAT_KEYS, makeRng };
});
