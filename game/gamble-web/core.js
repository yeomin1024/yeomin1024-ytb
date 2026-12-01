// VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조 (사용자 지시 아래): 칩 매치(시작 칩 최소 6 · 판마다 원하는 만큼 걸기 · 상대 칩이 0 이 되면 끝) ·
//   왕(고르는 중) = 바꿔치기·가리기(반사경 안 통함)·손으로 감싸기(협력자 안 통함) 매치에 1번씩 · 왕(결과 뒤) = 밝혀내기(반사경·협력자 골라서, 각각 매치에 1번)·거짓말탐지기(매치에 1번 — 속임수를 썼으면 확실히) ·
//   노예(왕이 고르는 중) = 딴짓하기(미끼)·협력자 사용하기·반사경 들기·빈 물건 들기(미끼)·시선 끌기(그동안 속임수 확실·안 보임) — 속임수·미끼는 미니게임을 해야 됨 ·
//   의심 게이지(시선 끌기·딴짓·물건 들기·시선이 물건에 가면 오름, 다 차면 그 행동 못 함, 높을수록 미니게임 어려움)
//   지운 것: 시선 머묾 엿보기·'!'·협력자 교섭/보기·뒤돌아보기·상대 보기·무작위로 내기·든 물건 고르기·판단 시간 — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없앰 · 결과를 본 왕에게 '속임수를 밝힐까?'(반사경만) — 이전 이력은 CHANGELOG.md
//
// 사용자 지시 2026-12-01 (v0.16.0):
//   "왕턴 / 카드 선택 중 일때 - 바꿔치기 - 가리기(엿보기 안통함) - ? (협력자 안통함) /
//    결과 확인 - 밝혀내기 -> 반사경, 협력자 선택(각각 한번씩만 가능) - 거짓말탐지기(상대가 속임수를 썼을 때 속임수 확정적 밝힘) /
//    2. 노예턴 / 상대가 카드 선택 중 일때 - 딴짓하기 - 협력자 사용하기(부르기, 보기 없애고) - 반사경 들기 - 빈물건 들기 - 시선 끌기(속임수 확정적으로 할 수 있음) /
//    딴짓하기는 간단한 미니게임 / 속임수를 사용하려면 각각 미니게임을 완수해야 됨 - 미니게임 결과에 따라 - 의심 게이지가 올라가면 난이도 상승 /
//    의심 게이지는 어떻게 상승 시선 끌기, 딴짓하거나 시선이 물건에 가기만 하면 점점 / 의심게이지가 다 차면 그 행동들을 못한다 /
//    상대 칩을 다 소진 할때까지한다 칩 최소 6개까지는 걸어야 한다 / 한 판마다 칩을 원하는 수량만큼 걸 수 있다"
//   답: 왕 방어 '매치에 각각 1번' · 거짓말탐지기 '매치에 1번이야 못맞추면 못맞추는거고' · 딴짓하기 = 미끼 · "전체 한 게임 최소 6개라고 게임 안에 1판 당이 아니라"
//   → 시작 칩(매치 전체) 최소 6 · 판 걸기는 1 이상 원하는 만큼 (두 사람 중 적은 칩까지) · 이긴 쪽이 건 칩 × (왕 측 1 · 노예 측 2)를 가져감
// 한 턴 = 왕 턴(왕이 고름 · 노예는 그동안 속임수) → 노예 턴(노예가 고름 · 알아낸 카드가 보임) → 공개 → 왕: 밝혀내기·거짓말탐지기·넘어가기 → 확정
// 난수: 시드 고정 mulberry32 (같은 시드 = 같은 매치). 연구·교육용 데모 — 실제 돈과 관계없음 (칩은 게임 점수).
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

  // ───────────────────────── 카드 ─────────────────────────
  const Card = { CITIZEN: 0, KING: 1, ASSASSIN: 2 };
  const Team = { KING_SIDE: 0, ASSASSIN_SIDE: 1 };
  const CARD_NAMES = { 0: "시민", 1: "왕", 2: "암살자" };
  const SIDE_NAMES = { 0: "왕 측", 1: "암살자 측" };
  const WIN_POINTS = { 0: 1, 1: 2 }; // 이긴 쪽이 가져가는 칩 = 건 칩 × 이 값 (노예 측은 이기기 어려워 2배)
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
  };

  // ───────────────────────── 값 ─────────────────────────
  const clampf = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const CheatRules = {
    START_CHIPS_MIN: 6, START_CHIPS: 20, START_CHIPS_MAX: 200, // 매치 전체에 가져오는 칩 (사용자 지시 "칩 최소 6개" — 매치 전체)
    MIN_BET: 1, AI_BET: 3, MAX_ROUNDS: 60,                     // 판 걸기 1 이상 · AI 끼리일 때 걸기 · 안전장치 (판수가 넘으면 칩 많은 쪽)
    TURN_SECONDS: 30.0,                                        // 턴 시간 제한 (설정에서 켤 때만)
    ATTENTION_EVERY_ROUNDS: 3, ATTENTION_SECONDS: 4.0,         // 시선 끌기: 세 판마다 1번 · 4초 동안 노예 행동이 안 보이고 속임수가 확실 (미니게임 없음)
    GAUGE_MAX: 100,
    GAUGE_ADD: { idle: 16, acc: 30, mirror: 26, empty: 20, attention: 30, fail: 20 }, // 행동마다 의심 게이지 · 미니게임 실패는 더 (값은 3,000 매치 시뮬레이션 — README 4번)
    GAUGE_GAZE_PER_SEC: 10,   // 내 시선이 내 물건(반사경·빈 물건)에 있는 동안 1초에
    GAUGE_ROUND_DECAY: 10,    // 새 판마다 내려감 (25 면 딜러 → 정직 70/29 — 많이 속이면 게이지가 쌓여 막히게)
    SLAVE_ACTIONS: ["idle", "acc", "mirror", "empty", "attention"],
    KING_DEFENSES: ["fake", "cover", "wrap"],
    EXPOSE_KINDS: ["mirror", "acc", "detector"],
    CHEATS: ["mirror", "acc"], BAITS: ["empty", "idle"],
    // 왕 눈에 보이는 모양 — 반사경 들기 = 빈 물건 들기 ('물건') · 협력자 사용 = 딴짓 ('손짓') → 미끼가 통함
    LOOK_OF: { mirror: "object", empty: "object", acc: "signal", idle: "signal" },
    LOOK_TEXT: { object: "상대가 손에 물건을 들었다", signal: "상대가 딴 데로 손짓한다", attention: "상대가 술잔을 쏟았다 — 잠깐 못 봄" },
    ACTION_NAMES: { idle: "딴짓하기", acc: "협력자 사용하기", mirror: "반사경 들기", empty: "빈 물건 들기", attention: "시선 끌기",
      fake: "바꿔치기", cover: "가리기", wrap: "손으로 감싸기", detector: "거짓말탐지기" },
    // 미니게임: 반사경·빈 물건 = 타이밍(움직이는 막대를 칸에서 멈춤) · 협력자·딴짓 = 순서(화살표를 차례로)
    MINIGAME_OF: { mirror: "timing", empty: "timing", acc: "sequence", idle: "sequence" },
    difficulty: (gauge) => clampf(gauge / 100, 0, 1),
    // 난이도 d (0~1) → 미니게임 값 (게이지가 높을수록 어려움)
    minigame_params(kind, d) {
      if (CheatRules.MINIGAME_OF[kind] === "timing") return { type: "timing", zone: +(0.30 - 0.20 * d).toFixed(3), speed: +(0.7 + 1.1 * d).toFixed(3) };
      const easy = kind === "idle"; // 딴짓은 '간단한 미니게임'
      return { type: "sequence", length: (easy ? 3 : 4) + Math.round((easy ? 2 : 3) * d), seconds: +((easy ? 4.0 : 4.5) - 1.6 * d).toFixed(2) };
    },
    // 상대(AI)가 할 수 있는 행동 — 화면 옵션에서 하나씩 켜고 끔 (AiBrain.allow) · [키, 이름, 쪽]
    AI_ACTIONS: [
      ["idle", "딴짓하기 (미끼)", "slave"], ["acc", "협력자 사용하기", "slave"], ["mirror", "반사경 들기", "slave"],
      ["empty", "빈 물건 들기 (미끼)", "slave"], ["attention", "시선 끌기", "slave"],
      ["fake", "바꿔치기", "king"], ["cover", "가리기", "king"], ["wrap", "손으로 감싸기", "king"],
      ["expose_mirror", "밝혀내기 — 반사경", "king"], ["expose_acc", "밝혀내기 — 협력자", "king"], ["detector", "거짓말탐지기", "king"],
    ],
  };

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

  // ───────────────────────── AI ─────────────────────────
  // slave = [cheat_rate, bait_rate, attention_rate, skill(미니게임), mirror_pref(반사경 vs 협력자), gauge_cap(이 위면 안 함)]
  // king  = [defense_rate, expose_rate, detector_rate]
  const PRESETS = {
    honest: [[0, 0, 0, 0.8, 0.5, 60], [0.35, 0.6, 0.5]],
    cheater: [[0.5, 0.25, 0.35, 0.8, 0.6, 85], [0.3, 0.5, 0.45]],
    watcher: [[0.3, 0.1, 0.2, 0.75, 0.4, 50], [0.5, 0.7, 0.6]],
    gambler: [[0.4, 0.55, 0.45, 0.7, 0.5, 95], [0.3, 0.5, 0.45]],
    inert: [[0, 0, 0, 1.0, 0.5, 100], [0, 0, 0]],
  };
  class AiBrain {
    constructor() { this.display_name = "AI"; this.allow = {}; this.configure("honest"); }
    configure(kind) {
      let p = PRESETS[kind];
      if (!p) { GameLog.warn("AI", { problem: "unknown_preset", kind }); p = PRESETS.honest; }
      this.display_name = kind;
      [this.cheat_rate, this.bait_rate, this.attention_rate, this.skill, this.mirror_pref, this.gauge_cap] = p[0];
      [this.defense_rate, this.expose_rate, this.detector_rate] = p[1];
    }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    // 왕이 고르는 동안 할 행동 계획 — 늘 난수 다섯 개 (ctx.can(행동) = 지금 쓸 수 있나)
    slave_plan(rng, ctx) {
      const r_cheat = rng.randf(), r_kind = rng.randf(), r_bait = rng.randf(), r_bkind = rng.randf(), r_att = rng.randf();
      const steps = [];
      let cheat = "";
      if (r_cheat < this.cheat_rate) {
        const want = r_kind < this.mirror_pref ? "mirror" : "acc", other = want === "mirror" ? "acc" : "mirror";
        if (ctx.can(want) && this.allowed(want)) cheat = want; else if (ctx.can(other) && this.allowed(other)) cheat = other;
      }
      if (r_bait < this.bait_rate) {
        const b = r_bkind < 0.5 ? "empty" : "idle";
        if (this.allowed(b)) steps.push(b);
      }
      if (cheat) {
        if (r_att < this.attention_rate && ctx.can("attention") && this.allowed("attention")) steps.push("attention");
        steps.push(cheat);
      }
      return steps;
    }
    // 미니게임 결과 (AI) — 난수 하나 · 난이도가 높을수록 실패
    play_minigame(rng, d) { return rng.randf() < clampf(this.skill * (1 - 0.55 * d), 0.05, 0.98); }
    // 왕이 낼 때 방어 — 늘 난수 세 개 (ctx.seen = 이번 턴 본 모양들)
    king_defense(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      const obj = ctx.seen.includes("object"), sig = ctx.seen.includes("signal"), any = obj || sig || ctx.attention_seen;
      return {
        cover: obj && ctx.left.cover > 0 && this.allowed("cover") && r1 < this.defense_rate + 0.3,
        wrap: sig && ctx.left.wrap > 0 && this.allowed("wrap") && r2 < this.defense_rate + 0.3,
        fake: any && ctx.left.fake > 0 && this.allowed("fake") && r3 < this.defense_rate * 0.6,
      };
    }
    // 결과를 본 뒤 — 늘 난수 세 개. ctx: lost(왕이 짐) · seen 모양 · attention_seen · left
    decide_expose(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      const obj = ctx.seen.includes("object"), sig = ctx.seen.includes("signal");
      const clues = (obj ? 1 : 0) + (sig ? 1 : 0) + (ctx.attention_seen ? 1 : 0);
      if (clues === 0 && !ctx.lost) return "pass";
      const w = ctx.lost ? 1.0 : 0.45;
      if (ctx.left.detector > 0 && this.allowed("detector") && r1 < this.detector_rate * w * Math.min(1, (clues + (ctx.lost ? 1 : 0)) / 2.5)) return "detector";
      if (obj && !sig && ctx.left.mirror > 0 && this.allowed("expose_mirror") && r2 < this.expose_rate * w) return "mirror";
      if (sig && !obj && ctx.left.acc > 0 && this.allowed("expose_acc") && r2 < this.expose_rate * w) return "acc";
      if (obj && sig && r3 < this.expose_rate * w) {
        if (ctx.left.mirror > 0 && this.allowed("expose_mirror") && r2 < 0.5) return "mirror";
        if (ctx.left.acc > 0 && this.allowed("expose_acc")) return "acc";
      }
      return "pass";
    }
    choose_card(rng, hand, side, info) {
      if (info && info.opp_card !== undefined && info.opp_card >= 0) return AiBrain.best_response(hand, side, info.opp_card);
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
  }

  // ───────────────────────── 매치 ─────────────────────────
  const SIM_DT = 0.05, AUTO_GUARD = 2000000;
  const Phase = { IDLE: 0, KING_TURN: 1, SLAVE_TURN: 2, BET: 3, REVEALED: 4, MATCH_OVER: 5 };
  const STAT_KEYS = ["info", "info_blocked", "info_fake", "cheats", "cheat_fails", "baits", "attentions", "caught", "voids",
    "defenses", "exposes", "expose_hits", "detectors", "detector_hits", "chips_won", "rounds_won", "timeouts"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.start_chips = CheatRules.START_CHIPS; this.chips = [0, 0]; this.bet = 0;
      this.hands = [[], []]; this.sides = [Team.KING_SIDE, Team.ASSASSIN_SIDE]; this.king = 0; this.slave = 1;
      this.round_index = -1; this.turn_in_round = 0; this.global_turn = 0; this.round_over = false;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0.0; this.limit = CheatRules.TURN_SECONDS; this.time_limit = false;
      this.gauge = [0, 0];                    // 자리마다 의심 게이지 (노예일 때 오르고 새 판마다 내려감)
      this.gaze = ["", ""];                   // 사람 시선 ("obj" = 내 물건)
      const two = (v) => [v, v];
      this.def_left = { fake: two(1), cover: two(1), wrap: two(1) };     // 왕 방어 — 매치에 각각 1번
      this.exp_left = { mirror: two(1), acc: two(1), detector: two(1) }; // 밝혀내기 반사경·협력자 · 거짓말탐지기 — 매치에 각각 1번
      this.lost_tool = { mirror: two(false), acc: two(false) };         // 들켜서 못 쓰게 된 것 (반사경 압수 · 협력자 떠남)
      this.attention_block = two(-1);
      this.strikes = two(0);
      this.plan = [{}, {}]; this.events = []; this._cursor = 0;
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._reset_turn();
    }
    _reset_turn() {
      this.committed = [-1, -1]; this.revealed = false;
      this.defense = { fake: false, cover: false, wrap: false };      // 이번 턴 왕이 켠 방어
      this.done = { idle: false, acc: false, mirror: false, empty: false, attention: false }; // 이번 턴 노예가 한 행동 (성공·실패 상관없이)
      this.cheated = { mirror: false, acc: false };                    // 이번 턴 성공한 속임수
      this.seen = [];                                                  // 이번 턴 왕이 본 모양 ("object"·"signal")
      this.attention_until = -1.0; this.attention_seen = false;
      this.info = { card: -1, source: "", fake: false, blocked: "" }; // 노예가 알아낸 카드
      this.pending = null;                                             // 사람이 하는 미니게임 {act, params}
      this.ask = false; this.void_next = false; this.pending_result = 0; this.answer = "";
    }

    setup(seed, brain0, brain1, start_chips = CheatRules.START_CHIPS) {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      this.start_chips = Math.round(clampf(Number(start_chips) || CheatRules.START_CHIPS, CheatRules.START_CHIPS_MIN, CheatRules.START_CHIPS_MAX));
      this.chips = [this.start_chips, this.start_chips];
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._name(0), seat1: this._name(1), chips: this.start_chips, asked: start_chips, win_mult: WIN_POINTS });
    }
    start() { this._begin_round(); }
    is_over() { return this.phase === Phase.MATCH_OVER; }
    pop_events() { const out = this.events.slice(this._cursor); this._cursor = this.events.length; return out; }
    actor() { return this.phase === Phase.KING_TURN ? this.king : this.slave; }
    max_bet() { return Math.max(CheatRules.MIN_BET, Math.min(this.chips[0], this.chips[1])); }
    time_left() { return this.time_limit ? Math.max(this.limit - this.t, 0.0) : Infinity; }
    set_time_limit(on) { this.time_limit = !!on; GameLog.info("SETUP", { time_limit: this.time_limit }); return { ok: true }; }
    attention_block_now() { return Math.floor(Math.max(this.round_index, 0) / CheatRules.ATTENTION_EVERY_ROUNDS); }
    attention_next_round() { return (this.attention_block_now() + 1) * CheatRules.ATTENTION_EVERY_ROUNDS + 1; }
    attention_on() { return this.t < this.attention_until; }
    difficulty(seat = this.slave) { return CheatRules.difficulty(this.gauge[seat]); }
    king_lost(res = this.pending_result) { return res !== 0 && (res > 0 ? 0 : 1) !== this.king; }

    // ── 판 걸기 ──
    set_bet(n) {
      if (this.phase !== Phase.BET) return this._refuse("bet", 0, "not_bet_phase");
      const v = Math.round(Number(n));
      if (!(v >= CheatRules.MIN_BET && v <= this.max_bet())) return this._refuse("bet", 0, "range=" + CheatRules.MIN_BET + "~" + this.max_bet());
      this.bet = v;
      GameLog.info("BET", { round: this.round_index + 1, bet: v, chips0: this.chips[0], chips1: this.chips[1], max: this.max_bet() });
      this._emit({ type: "bet", bet: v });
      this._begin_turn(false);
      return { ok: true };
    }

    tick(dt, seat0_gaze = "") {
      if (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN) return;
      this.t += dt;
      if (!this.brains[0]) this.gaze[0] = seat0_gaze;
      // 시선이 내 물건에 있으면 의심 게이지가 점점 (사람 노예 · 시선 끌기 중엔 안 오름)
      const s = this.slave;
      if (!this.brains[s] && this.gaze[s] === "obj" && !this.attention_on()) this._gauge(s, CheatRules.GAUGE_GAZE_PER_SEC * dt, "gaze", false);
      for (let seat = 0; seat < 2; seat++) {
        if (this.brains[seat]) { this._ai_tick(seat); if (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN) return; }
      }
      if (this.time_limit && this.t >= this.limit && this.committed[this.actor()] === -1 && !(this.pending && this.actor() === this.slave)) this._timeout();
    }

    // ── 사람(자리 0) 행동 ──
    commit(card) {
      if (this.brains[0] || this.actor() !== 0) return this._refuse("commit", 0, "not_your_turn");
      return this.commit_by(0, card);
    }
    defend(kind) { return this.defend_by(0, kind); }
    act(kind) { return this.act_by(0, kind); }
    // 사람이 미니게임을 끝냄 (화면이 결과를 알려 줌)
    finish_act(success) {
      if (!this.pending || this.slave !== 0 || this.brains[0]) return this._refuse("finish_act", 0, "no_minigame");
      const p = this.pending; this.pending = null;
      this._resolve_act(0, p.act, !!success, false);
      return { ok: true, success: !!success };
    }
    answer_expose(choice) { return this._answer(0, choice, "manual"); }
    next() {
      if (this.phase !== Phase.REVEALED) { this._refuse("next", -1, "phase=" + this.phase); return; }
      if (this.ask) { this._refuse("next", this.king, "asking"); return; }
      if (this.void_next) { this.void_next = false; this._begin_turn(true); return; }
      if (this.round_over) this._begin_round(); else this._begin_turn(false);
    }
    run_auto() {
      if (!this.brains[0] || !this.brains[1]) throw new Error("run_auto 는 AI 둘");
      this.start();
      let guard = 0;
      while (this.phase !== Phase.MATCH_OVER && guard < AUTO_GUARD) {
        if (this.phase === Phase.REVEALED) this.next();
        else if (this.phase === Phase.BET) this.set_bet(Math.min(CheatRules.AI_BET, this.max_bet()));
        else this.tick(SIM_DT);
        guard++;
      }
      if (guard >= AUTO_GUARD) GameLog.warn("MATCH", { problem: "auto_guard", seed: this.seed_value, phase: this.phase });
    }

    // 행동을 지금 할 수 있는지 — "" 이면 가능. 행동 함수와 화면 버튼이 같은 규칙을 씀
    why_not(seat, action, arg = "") {
      if (CheatRules.SLAVE_ACTIONS.includes(action)) {
        if (seat !== this.slave) return "not_slave";
        if (this.phase !== Phase.KING_TURN || this.committed[this.king] !== -1) return "king_choosing_only";
        if (this.pending) return "busy";
        if (this.done[action]) return "done";
        if (this.gauge[seat] >= CheatRules.GAUGE_MAX) return "gauge_full";
        if ((action === "mirror" || action === "acc") && this.lost_tool[action][seat]) return action === "mirror" ? "mirror_lost" : "acc_lost";
        if (action === "attention" && this.attention_block[seat] === this.attention_block_now()) return "attention_used";
        return "";
      }
      if (CheatRules.KING_DEFENSES.includes(action)) {
        if (seat !== this.king) return "not_king";
        if (this.phase !== Phase.KING_TURN || this.committed[seat] !== -1) return "choosing_only";
        if (this.defense[action]) return "done";
        if (this.def_left[action][seat] <= 0) return "no_uses";
        return "";
      }
      if (action === "expose") {
        if (seat !== this.king) return "not_king";
        if (!this.ask) return "after_result";
        if (arg === "pass") return "";
        if (!CheatRules.EXPOSE_KINDS.includes(arg)) return "unknown=" + arg;
        if (this.exp_left[arg][seat] <= 0) return "no_uses";
        return "";
      }
      if (action === "commit") {
        if (seat !== this.actor() || this.committed[seat] !== -1 || (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN)) return "not_your_turn";
        if (seat === this.slave && this.pending) return "busy";
        return "";
      }
      return "unknown_action=" + action;
    }
    // 결과 뒤에 쓸 게 하나라도 남았나
    can_expose(seat = this.king) { return CheatRules.EXPOSE_KINDS.some((k) => this.exp_left[k][seat] > 0); }

    // ── 자리 공통 행동 ──
    commit_by(seat, card) {
      const w = this.why_not(seat, "commit");
      if (w) return this._refuse("commit", seat, w);
      if (!this.hands[seat].includes(card)) return this._refuse("commit", seat, "card_not_in_hand=" + card);
      this.committed[seat] = card;
      GameLog.info("COMMIT", { seat, role: seat === this.king ? "king" : "slave", t: +this.t.toFixed(2), card: CARD_NAMES[card], defense: this.defense, info: this.info.source || "none" });
      this._emit({ type: "commit", seat });
      if (this.phase === Phase.KING_TURN) {
        this._deliver_info(); // 노예가 성공한 속임수가 있으면 지금 카드를 봄
        this._start_phase(Phase.SLAVE_TURN);
      } else this._reveal();
      return { ok: true };
    }
    defend_by(seat, kind) {
      const w = this.why_not(seat, kind);
      if (w) return this._refuse(kind, seat, w);
      this.defense[kind] = true; this.def_left[kind][seat] -= 1; this.stats.defenses[seat] += 1;
      GameLog.info("DEFENSE", { seat, kind, t: +this.t.toFixed(2), left: this.def_left[kind][seat] });
      this._emit({ type: "defense", seat, kind });
      return { ok: true };
    }
    // 노예 행동 — 시선 끌기는 바로 · 나머지는 미니게임 (시선 끌기 중이면 미니게임 없이 성공 · 안 보임)
    act_by(seat, kind) {
      const w = this.why_not(seat, kind);
      if (w) return this._refuse(kind, seat, w);
      this.done[kind] = true;
      if (kind === "attention") {
        this.attention_block[seat] = this.attention_block_now(); this.attention_until = this.t + CheatRules.ATTENTION_SECONDS;
        this.attention_seen = true; this.stats.attentions[seat] += 1;
        this._gauge(seat, CheatRules.GAUGE_ADD.attention, "attention", true);
        GameLog.info("ATTENTION", { seat, t: +this.t.toFixed(2), until: +this.attention_until.toFixed(2), round: this.round_index + 1, next_round: this.attention_next_round(), gauge: +this.gauge[seat].toFixed(1) });
        this._emit({ type: "attention", seat, until: this.attention_until });
        return { ok: true };
      }
      if (this.attention_on()) { this._resolve_act(seat, kind, true, true); return { ok: true, auto: true }; } // 시선 끌기 중: 확실 · 안 보임
      const d = this.difficulty(seat), params = CheatRules.minigame_params(kind, d);
      GameLog.info("ACT", { seat, kind, event: "start", t: +this.t.toFixed(2), gauge: +this.gauge[seat].toFixed(1), difficulty: +d.toFixed(2), params });
      if (this.brains[seat]) { this._resolve_act(seat, kind, this.brains[seat].play_minigame(this.rng, d), false); return { ok: true }; }
      this.pending = { act: kind, params, difficulty: d };
      this._emit({ type: "minigame", seat, kind, params });
      return { ok: true, minigame: params };
    }
    // 행동 결과: 성공 → 속임수면 카드를 알아낼 준비 · 미끼는 모양만 / 실패 → 게이지 더 / 시선 끌기 중이 아니면 왕에게 모양이 보임
    _resolve_act(seat, kind, success, hidden) {
      const look = CheatRules.LOOK_OF[kind];
      this._gauge(seat, CheatRules.GAUGE_ADD[kind] + (success ? 0 : CheatRules.GAUGE_ADD.fail), kind, true);
      if (!hidden) { if (!this.seen.includes(look)) this.seen.push(look); this._emit({ type: "signal", seat, look }); }
      if (success && CheatRules.CHEATS.includes(kind)) { this.cheated[kind] = true; this.stats.cheats[seat] += 1; }
      else if (success) this.stats.baits[seat] += 1;
      else this.stats.cheat_fails[seat] += 1;
      GameLog.info("ACT", { seat, kind, event: success ? "success" : "fail", hidden, look: hidden ? "none" : look, gauge: +this.gauge[seat].toFixed(1), t: +this.t.toFixed(2) });
      this._emit({ type: "act_result", seat, kind, success, hidden });
      if (this.committed[this.king] !== -1) this._deliver_info(); // 왕이 이미 냈으면 바로
    }
    // 노예가 알아낸 카드 — 가리기는 반사경을, 손으로 감싸기는 협력자를 막음 · 바꿔치기면 가짜가 보임
    _deliver_info() {
      if (this.info.source || this.committed[this.king] === -1) return;
      const src = this.cheated.mirror && !this.defense.cover ? "mirror" : this.cheated.acc && !this.defense.wrap ? "acc" : "";
      if (!src) {
        const blocked = (this.cheated.mirror && this.defense.cover) ? "cover" : (this.cheated.acc && this.defense.wrap) ? "wrap" : "";
        if (blocked && !this.info.blocked) {
          this.info.blocked = blocked; this.stats.info_blocked[this.slave] += 1;
          GameLog.info("INFO", { seat: this.slave, event: "blocked", by: blocked });
          this._emit({ type: "info_blocked", seat: this.slave, by: blocked });
        }
        return;
      }
      const real = this.committed[this.king], card = this.defense.fake ? this._fake_of(real) : real;
      this.info = { card, source: src, fake: this.defense.fake, blocked: "" };
      this.stats.info[this.slave] += 1; if (this.defense.fake) this.stats.info_fake[this.slave] += 1;
      GameLog.info("INFO", { seat: this.slave, source: src, shown: CARD_NAMES[card], fake: this.defense.fake });
      this._emit({ type: "info", seat: this.slave, source: src, card });
    }
    _fake_of(card) { return card === Card.CITIZEN ? RankCards.special_of(this.sides[this.king]) : Card.CITIZEN; }
    _gauge(seat, add, why, log) {
      const before = this.gauge[seat];
      this.gauge[seat] = clampf(before + add, 0, CheatRules.GAUGE_MAX);
      if (log) GameLog.debug("GAUGE", { seat, why, add, before: +before.toFixed(1), after: +this.gauge[seat].toFixed(1) });
      if (before < CheatRules.GAUGE_MAX && this.gauge[seat] >= CheatRules.GAUGE_MAX) {
        GameLog.info("GAUGE", { seat, event: "full", why });
        this._emit({ type: "gauge_full", seat });
      }
    }

    // ── 진행 ──
    _begin_round() {
      this.round_index += 1;
      if (this.round_index >= CheatRules.MAX_ROUNDS) { this.round_index -= 1; this._finish_by_chips(); return; }
      const s0 = this.round_index % 2 === 0 ? Team.KING_SIDE : Team.ASSASSIN_SIDE; // 판마다 진영을 바꿈
      this.sides = [s0, RankCards.other_side(s0)];
      this.king = s0 === Team.KING_SIDE ? 0 : 1; this.slave = 1 - this.king;
      this.hands = [RankCards.new_hand(this.sides[0]), RankCards.new_hand(this.sides[1])];
      this.turn_in_round = 0; this.round_over = false;
      this._reset_turn();
      for (let s = 0; s < 2; s++) this.gauge[s] = Math.max(0, this.gauge[s] - CheatRules.GAUGE_ROUND_DECAY);
      GameLog.info("DEAL", { round: this.round_index + 1, king: this.king, slave: this.slave, chips0: this.chips[0], chips1: this.chips[1], gauge: this.gauge.map((g) => +g.toFixed(1)) });
      this._emit({ type: "round_start", sides: this.sides.slice(), king: this.king });
      this.phase = Phase.BET; this.bet = 0;
      this._emit({ type: "bet_needed", max: this.max_bet() });
      if (this.brains[0]) this.set_bet(Math.min(CheatRules.AI_BET, this.max_bet())); // AI 끼리면 자동 (사람이 있으면 화면에서 고름)
    }
    _begin_turn(replay) {
      if (this.hands[0].length === 0 || this.hands[1].length === 0) { GameLog.warn("TURN", { problem: "empty_hand" }); this.round_over = true; this.phase = Phase.REVEALED; return; }
      this.global_turn += 1;
      if (!replay) this.turn_in_round += 1;
      this._reset_turn();
      GameLog.info("TURN", { round: this.round_index + 1, turn: this.turn_in_round, global_turn: this.global_turn, replay, bet: this.bet });
      this._emit({ type: "turn_start", turn_in_round: this.turn_in_round, replay });
      this._start_phase(Phase.KING_TURN);
    }
    _start_phase(ph) {
      this.phase = ph; this.t = 0.0; this.limit = CheatRules.TURN_SECONDS;
      GameLog.info("PHASE", { phase: ph === Phase.KING_TURN ? "king" : "slave", actor: this.actor() });
      this._emit({ type: "phase_start", phase: ph, actor: this.actor() });
      // 왕 계획을 먼저 (노예 계획이 왕이 낼 시각을 씀)
      const order = [this.king, this.slave];
      for (const s of order) this.plan[s] = this.brains[s] ? this._make_plan(s, ph) : {};
    }
    _make_plan(s, ph) {
      const b = this.brains[s];
      if (ph === Phase.KING_TURN) {
        if (s === this.king) return { commit_at: this.rng.randf_range(3.0, 8.0) };
        // 노예: 왕이 낼 때까지 할 행동들과 시각 (사람 왕이면 언제 낼지 몰라 1~5초 사이)
        const end = this.brains[this.king] ? this.plan[this.king].commit_at : 5.0;
        const steps = b.slave_plan(this.rng, { can: (k) => this.why_not(s, k) === "" });
        const times = steps.map(() => this.rng.randf_range(0.6, Math.max(0.8, end - 0.4))).sort((x, y) => x - y);
        for (let i = 1; i < steps.length; i++) if (steps[i - 1] === "attention") times[i] = Math.min(times[i - 1] + 0.3, end - 0.1); // 시선 끌기 바로 뒤에 속임수
        return { steps, times, i: 0 };
      }
      if (s === this.slave) return { commit_at: this.rng.randf_range(1.5, 4.0) };
      return {};
    }
    _ai_tick(s) {
      const p = this.plan[s];
      if (this.phase === Phase.KING_TURN) {
        if (s === this.king) {
          if (this.committed[s] === -1 && this.t >= p.commit_at) this._ai_king_commit(s);
          return;
        }
        while (p.steps && p.i < p.steps.length && this.t >= p.times[p.i]) {
          const k = p.steps[p.i++];
          if (this.why_not(s, k) === "" && this.gauge[s] < this.brains[s].gauge_cap) this.act_by(s, k);
        }
        return;
      }
      if (s === this.slave && this.committed[s] === -1 && this.t >= p.commit_at) {
        const info = this.info.source ? { opp_card: this.info.card } : {};
        this.commit_by(s, this.brains[s].choose_card(this.rng, this.hands[s], this.sides[s], info));
      }
    }
    _ai_king_commit(s) {
      const d = this.brains[s].king_defense(this.rng, { seen: this.seen, attention_seen: this.attention_seen,
        left: { fake: this.def_left.fake[s], cover: this.def_left.cover[s], wrap: this.def_left.wrap[s] } });
      for (const k of ["fake", "cover", "wrap"]) if (d[k] && this.why_not(s, k) === "") this.defend_by(s, k);
      this.commit_by(s, this.brains[s].choose_card(this.rng, this.hands[s], this.sides[s], {}));
    }
    _timeout() {
      const who = this.actor();
      this.stats.timeouts[who] += 1;
      const card = this.hands[who][this.rng.randi_range(0, this.hands[who].length - 1)];
      GameLog.warn("TIMEOUT", { seat: who, t: this.t, auto_card: CARD_NAMES[card] });
      this._emit({ type: "timeout", seat: who, card });
      this.commit_by(who, card);
    }

    // ── 공개 · 결과 뒤 밝혀내기 ──
    _tools_left(k) { return { mirror: this.exp_left.mirror[k], acc: this.exp_left.acc[k], detector: this.exp_left.detector[k] }; }
    _reveal() {
      const c0 = this.committed[0], c1 = this.committed[1];
      if (!this.hands[0].includes(c0) || !this.hands[1].includes(c1)) { GameLog.warn("REVEAL", { problem: "card_not_in_hand", c0, c1 }); return; }
      const res = RankCards.resolve(c0, c1);
      this.phase = Phase.REVEALED; this.revealed = true; this.pending_result = res; this.pending = null;
      GameLog.info("REVEAL", { round: this.round_index + 1, turn: this.turn_in_round, card0: CARD_NAMES[c0], card1: CARD_NAMES[c1], result: res, info: this.info.source || "none", fake: this.info.fake });
      this._emit({ type: "reveal", cards: [c0, c1], result: res });
      const k = this.king;
      if (this.can_expose(k)) {
        this.ask = true;
        GameLog.info("ASK", { event: "ask", king: k, lost: this.king_lost(res), seen: this.seen, attention: this.attention_seen, left: this._tools_left(k) });
        this._emit({ type: "ask_expose", king: k, lost: this.king_lost(res) });
        if (this.brains[k]) {
          const choice = this.brains[k].decide_expose(this.rng, { lost: this.king_lost(res), seen: this.seen, attention_seen: this.attention_seen, left: this._tools_left(k) });
          this._answer(k, this.why_not(k, "expose", choice) === "" ? choice : "pass", "ai");
        }
        return;
      }
      this._settle("no_tools");
    }
    // 왕의 선택: "mirror"·"acc" = 밝혀내기(그 속임수를 썼으면 적중) · "detector" = 거짓말탐지기(무엇이든 썼으면 적중) · "pass"
    _answer(by, choice, how) {
      const w = this.why_not(by, "expose", choice);
      if (w) return this._refuse("expose", by, w);
      this.ask = false; this.answer = choice;
      if (choice === "pass") {
        GameLog.info("ASK", { event: "pass", king: by, how });
        this._emit({ type: "expose_pass", by, how });
        this._settle("pass");
        return { ok: true, hit: false };
      }
      this.exp_left[choice][by] -= 1;
      const s = this.slave;
      const caught = choice === "detector" ? CheatRules.CHEATS.filter((c) => this.cheated[c]) : this.cheated[choice] ? [choice] : [];
      const hit = caught.length > 0, king_won = this.pending_result !== 0 && !this.king_lost();
      if (choice === "detector") { this.stats.detectors[by] += 1; if (hit) this.stats.detector_hits[by] += 1; }
      else { this.stats.exposes[by] += 1; if (hit) this.stats.expose_hits[by] += 1; }
      if (hit) { for (const c of caught) this.lost_tool[c][s] = true; this.strikes[s] += 1; this.stats.caught[s] += 1; }
      GameLog.info("EXPOSE", { by, choice, how, hit, caught, used: this.cheated, left: this.exp_left[choice][by], king_won });
      this._emit({ type: "expose", by, choice, hit, caught, how, king_won });
      if (hit && !king_won) { // 걸렸고 왕이 이긴 결과가 아니면 → 이 결과 무효 (점수 없이 같은 턴 다시)
        this.stats.voids[s] += 1; this.void_next = true; this.round_over = false;
        GameLog.info("VOID", { round: this.round_index + 1, turn: this.turn_in_round, by: choice });
        this._emit({ type: "turn_void", by: choice });
        this._emit_summary();
      } else this._settle(hit ? "hit_king_won" : "miss");
      return { ok: true, hit, caught };
    }
    // 결과 확정: 카드 빼기 · 칩 (이긴 쪽이 건 칩 × 배수, 진 쪽 칩까지) · 칩이 0 이면 매치 끝
    _settle(why) {
      const c0 = this.committed[0], c1 = this.committed[1], res = this.pending_result;
      this.hands[0].splice(this.hands[0].indexOf(c0), 1);
      this.hands[1].splice(this.hands[1].indexOf(c1), 1);
      this._emit_summary();
      GameLog.info("SETTLE", { why, round: this.round_index + 1, turn: this.turn_in_round, result: res });
      if (res === 0) return;
      const w = res > 0 ? 0 : 1, l = 1 - w, mult = WIN_POINTS[this.sides[w]];
      const amount = Math.min(this.bet * mult, this.chips[l]);
      this.chips[w] += amount; this.chips[l] -= amount; this.round_over = true;
      this.stats.chips_won[w] += amount; this.stats.rounds_won[w] += 1;
      GameLog.info("ROUND", { round: this.round_index + 1, winner: w, side: SIDE_NAMES[this.sides[w]], bet: this.bet, mult, amount, chips0: this.chips[0], chips1: this.chips[1] });
      this._emit({ type: "round_end", winner: w, amount, mult, chips: this.chips.slice() });
      if (this.chips[l] <= 0) this._end_match(w, "CHIPS");
    }
    _emit_summary() {
      this._emit({ type: "turn_summary", slave: this.slave, done: Object.assign({}, this.done), cheated: Object.assign({}, this.cheated), info: Object.assign({}, this.info), defense: Object.assign({}, this.defense) });
    }
    _end_match(w, reason) {
      this.winner = w; this.end_reason = reason; this.phase = Phase.MATCH_OVER;
      GameLog.info("MATCH", { event: "end", winner: w, reason, chips0: this.chips[0], chips1: this.chips[1], rounds: this.round_index + 1, strikes0: this.strikes[0], strikes1: this.strikes[1] });
      this._emit({ type: "match_end", winner: w, reason, chips: this.chips.slice() });
    }
    _finish_by_chips() {
      const w = this.chips[0] > this.chips[1] ? 0 : this.chips[1] > this.chips[0] ? 1 : 2;
      this._end_match(w, "ROUNDS");
    }
    _emit(ev) { ev.round = this.round_index; ev.turn = this.global_turn; this.events.push(ev); }
    _refuse(action, seat, why) { GameLog.warn("REFUSE", { action, seat, why }); return { ok: false, why }; }
    _name(seat) { return this.brains[seat] ? this.brains[seat].display_name : "human"; }
  }

  return { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, SIM_DT, STAT_KEYS, makeRng };
});
