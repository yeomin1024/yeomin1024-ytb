// VERSION: v0.17.0-web.1 — 2026-12-02 — 의심 게이지·미니게임 없앰 · 노예 물건 = 왼쪽·오른쪽 둘 (반사경은 하나 — 넣기·빼기로 옮김) · '만지는 척'을 물건마다 ·
//   왕 눈엔 만지기·반사경 넣고 빼기 모두 '그 쪽 물건을 만짐' · 밝혀내기 = 협력자 / 왼쪽 물건 / 오른쪽 물건 중 하나(각각 매치 1번) · 거짓말탐지기·왕 방어 3·시선 끌기·칩 매치는 그대로 — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조: 칩 매치 · 왕 방어 3 + 결과 뒤 밝혀내기·거짓말탐지기 · 노예 행동 5 + 미니게임 · 의심 게이지 (이력은 CHANGELOG.md)
//
// 사용자 지시 2026-12-02 (v0.17.0): "의심게이지, 미니게임 삭제하고 물건은 왼쪽, 오른쪽 2개가 있고 만지는 척 하기로 각각 선택할 수 있고 반사경도 넣거나 뺄 수 있도록 해
//   밝혀내기 할 때는 3가지 중 하나야 협력자, 왼쪽/오른쪽 물건을 선택하는걸로 수정해"
// 사용자 지시 2026-12-01 (v0.16.0, 그대로인 것): 왕 고르는 중 바꿔치기·가리기(반사경 안 통함)·?(협력자 안 통함 = 손으로 감싸기) 매치에 각각 1번 ·
//   결과 확인 뒤 거짓말탐지기(매치 1번 — 속임수를 썼으면 확실히, 못 맞추면 못 맞추는 것) · 노예 딴짓하기(미끼)·협력자 사용하기·시선 끌기 ·
//   칩: 시작 칩(매치 전체) 최소 6 · 판마다 원하는 만큼 걸기 · 상대 칩을 다 소진할 때까지
// 한 턴 = 왕 턴(왕이 고름 · 노예는 그동안 만지기·반사경 옮기기·협력자·딴짓·시선 끌기) → 노예 턴(노예가 고름 · 알아낸 카드가 보임) → 공개 → 왕: 밝혀내기·거짓말탐지기·넘어가기 → 확정
// 반사경: 노예가 그 물건을 '만지는 척'하면 왕이 낸 카드가 보임 (가리기면 막힘 · 바꿔치기면 가짜). 반사경이 든 물건을 밝혀내면 압수 (그 턴에 안 만졌어도 — 물건 안에 있으니까)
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

  const clampf = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  // ───────────────────────── 값 ─────────────────────────
  const CheatRules = {
    START_CHIPS_MIN: 6, START_CHIPS: 20, START_CHIPS_MAX: 200, // 매치 전체에 가져오는 칩 (사용자 지시 "칩 최소 6개" — 매치 전체)
    MIN_BET: 1, AI_BET: 3, MAX_ROUNDS: 60,                     // 판 걸기 1 이상 · AI 끼리일 때 걸기 · 안전장치 (판수가 넘으면 칩 많은 쪽)
    TURN_SECONDS: 30.0,                                        // 턴 시간 제한 (설정에서 켤 때만)
    ATTENTION_EVERY_ROUNDS: 3, ATTENTION_SECONDS: 4.0,         // 시선 끌기: 세 판마다 1번 · 4초 동안 노예 행동이 왕에게 안 보임
    SIDES: ["left", "right"], SIDE_NAMES: { left: "왼쪽", right: "오른쪽" },
    // 노예 행동: 만지는 척(왼·오) · 반사경 넣기/빼기(왼·오 — 다른 쪽에 있으면 옮김) · 협력자 · 딴짓(미끼) · 시선 끌기 — 턴마다 각각 1번
    SLAVE_ACTIONS: ["touch_left", "touch_right", "mirror_left", "mirror_right", "acc", "idle", "attention"],
    KING_DEFENSES: ["fake", "cover", "wrap"],
    EXPOSE_KINDS: ["acc", "left", "right", "detector"], // 밝혀내기 = 협력자 / 왼쪽 물건 / 오른쪽 물건 (각각 매치 1번) + 거짓말탐지기 (매치 1번)
    CHEATS: ["mirror", "acc"],
    // 왕 눈에 보이는 모양 — 만지기와 반사경 넣고 빼기는 '그 쪽 물건을 만짐'으로 똑같이 · 협력자 = 딴짓 ('손짓')
    LOOK_OF: { touch_left: "left", mirror_left: "left", touch_right: "right", mirror_right: "right", acc: "signal", idle: "signal" },
    LOOK_TEXT: { left: "상대가 왼쪽 물건을 만진다", right: "상대가 오른쪽 물건을 만진다", signal: "상대가 딴 데로 손짓한다", attention: "상대가 술잔을 쏟았다 — 잠깐 못 봄" },
    ACTION_NAMES: { touch_left: "왼쪽 물건 만지기", touch_right: "오른쪽 물건 만지기", mirror_left: "왼쪽 반사경 넣기/빼기", mirror_right: "오른쪽 반사경 넣기/빼기",
      acc: "협력자 사용하기", idle: "딴짓하기", attention: "시선 끌기", fake: "바꿔치기", cover: "가리기", wrap: "손으로 감싸기",
      left: "왼쪽 물건 밝혀내기", right: "오른쪽 물건 밝혀내기", detector: "거짓말탐지기" },
    // 상대(AI)가 할 수 있는 행동 — 화면 옵션에서 하나씩 켜고 끔 (AiBrain.allow) · [키, 이름, 쪽]
    AI_ACTIONS: [
      ["mirror", "반사경 쓰기 (든 물건 만지기)", "slave"], ["bait", "빈 물건 만지기 (미끼)", "slave"], ["move", "반사경 옮기기", "slave"],
      ["acc", "협력자 사용하기", "slave"], ["idle", "딴짓하기 (미끼)", "slave"], ["attention", "시선 끌기", "slave"],
      ["fake", "바꿔치기", "king"], ["cover", "가리기", "king"], ["wrap", "손으로 감싸기", "king"],
      ["expose_obj", "밝혀내기 — 물건", "king"], ["expose_acc", "밝혀내기 — 협력자", "king"], ["detector", "거짓말탐지기", "king"],
    ],
  };
  const other = (side) => (side === "left" ? "right" : "left");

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
  // slave = [cheat_rate, bait_rate, attention_rate, mirror_pref(반사경 vs 협력자), move_rate(반사경 옮기기), carry(매치 시작 때 반사경을 넣을 확률)]
  // king  = [defense_rate, expose_rate, detector_rate]
  const PRESETS = {
    honest: [[0, 0, 0, 0.5, 0, 0], [0.5, 0.8, 0.6]], // v0.17.0: 확인 0.6→0.8 · 탐지기 0.5→0.6 · 방어 0.35→0.5 (딜러 → 정직 60.4/37.1 이라 — README 4번)
    cheater: [[0.55, 0.3, 0.3, 0.65, 0.25, 1.0], [0.3, 0.5, 0.45]],
    watcher: [[0.3, 0.15, 0.2, 0.45, 0.15, 0.7], [0.5, 0.7, 0.6]],
    gambler: [[0.45, 0.55, 0.4, 0.5, 0.35, 0.8], [0.3, 0.5, 0.45]],
    inert: [[0, 0, 0, 0.5, 0, 0], [0, 0, 0]],
  };
  class AiBrain {
    constructor() { this.display_name = "AI"; this.allow = {}; this.configure("honest"); }
    configure(kind) {
      let p = PRESETS[kind];
      if (!p) { GameLog.warn("AI", { problem: "unknown_preset", kind }); p = PRESETS.honest; }
      this.display_name = kind;
      [this.cheat_rate, this.bait_rate, this.attention_rate, this.mirror_pref, this.move_rate, this.carry] = p[0];
      [this.defense_rate, this.expose_rate, this.detector_rate] = p[1];
    }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    // 왕이 고르는 동안 할 행동 계획 — 늘 난수 여섯 개. ctx: can(행동) · mirror_at(반사경 자리 "" | left | right)
    slave_plan(rng, ctx) {
      const r_cheat = rng.randf(), r_kind = rng.randf(), r_bait = rng.randf(), r_bkind = rng.randf(), r_att = rng.randf(), r_move = rng.randf();
      const steps = [];
      let at = ctx.mirror_at;
      // 반사경 옮기기 (밝혀내기를 피하려고) — 왕 눈엔 그 쪽 물건을 만지는 걸로 보임
      if (at && r_move < this.move_rate && this.allowed("move") && ctx.can("mirror_" + other(at))) { steps.push("mirror_" + other(at)); at = other(at); }
      let cheat = "";
      if (r_cheat < this.cheat_rate) {
        const useMirror = at && ctx.can("touch_" + at) && this.allowed("mirror");
        const useAcc = ctx.can("acc") && this.allowed("acc");
        if (useMirror && (r_kind < this.mirror_pref || !useAcc)) cheat = "touch_" + at; else if (useAcc) cheat = "acc"; else if (useMirror) cheat = "touch_" + at;
      }
      if (r_bait < this.bait_rate) {
        const empty = at ? other(at) : r_bkind < 0.5 ? "left" : "right";
        if (r_bkind < 0.6 && this.allowed("bait") && ctx.can("touch_" + empty)) steps.push("touch_" + empty);
        else if (this.allowed("idle") && ctx.can("idle")) steps.push("idle");
      }
      if (cheat) {
        if (r_att < this.attention_rate && ctx.can("attention") && this.allowed("attention")) steps.push("attention");
        steps.push(cheat);
      }
      return steps;
    }
    // 왕이 낼 때 방어 — 늘 난수 세 개 (ctx.seen = 이번 턴 본 모양들)
    king_defense(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      const obj = ctx.seen.includes("left") || ctx.seen.includes("right"), sig = ctx.seen.includes("signal"), any = obj || sig || ctx.attention_seen;
      return {
        cover: obj && ctx.left.cover > 0 && this.allowed("cover") && r1 < this.defense_rate + 0.3,
        wrap: sig && ctx.left.wrap > 0 && this.allowed("wrap") && r2 < this.defense_rate + 0.3,
        fake: any && ctx.left.fake > 0 && this.allowed("fake") && r3 < this.defense_rate * 0.6,
      };
    }
    // 결과를 본 뒤 — 늘 난수 세 개. ctx: lost · seen · attention_seen · left {acc,left,right,detector}
    decide_expose(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      const L = ctx.seen.includes("left"), R = ctx.seen.includes("right"), sig = ctx.seen.includes("signal");
      const clues = (L || R ? 1 : 0) + (sig ? 1 : 0) + (ctx.attention_seen ? 1 : 0);
      if (clues === 0 && !ctx.lost) return "pass";
      const w = ctx.lost ? 1.0 : 0.45;
      if (ctx.left.detector > 0 && this.allowed("detector") && r1 < this.detector_rate * w * Math.min(1, (clues + (ctx.lost ? 1 : 0)) / 2.5)) return "detector";
      if (r2 >= this.expose_rate * w) return "pass";
      const objs = [L ? "left" : "", R ? "right" : ""].filter((x) => x && ctx.left[x] > 0);
      const canAcc = sig && ctx.left.acc > 0 && this.allowed("expose_acc");
      const canObj = objs.length > 0 && this.allowed("expose_obj");
      if (canObj && (!canAcc || r3 < 0.5)) return objs[Math.min(Math.floor(r3 * 2 * objs.length) % objs.length, objs.length - 1)];
      if (canAcc) return "acc";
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
  const STAT_KEYS = ["info", "info_blocked", "info_fake", "cheats", "baits", "moves", "attentions", "caught", "voids",
    "defenses", "exposes", "expose_hits", "detectors", "detector_hits", "chips_won", "rounds_won", "timeouts"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.start_chips = CheatRules.START_CHIPS; this.chips = [0, 0]; this.bet = 0;
      this.hands = [[], []]; this.sides = [Team.KING_SIDE, Team.ASSASSIN_SIDE]; this.king = 0; this.slave = 1;
      this.round_index = -1; this.turn_in_round = 0; this.global_turn = 0; this.round_over = false;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0.0; this.limit = CheatRules.TURN_SECONDS; this.time_limit = false;
      const two = (v) => [v, v];
      this.mirror_at = two("");                                          // 자리마다 반사경이 든 물건 ("" = 없음 · left · right)
      this.def_left = { fake: two(1), cover: two(1), wrap: two(1) };     // 왕 방어 — 매치에 각각 1번
      this.exp_left = { acc: two(1), left: two(1), right: two(1), detector: two(1) }; // 밝혀내기 협력자·왼쪽·오른쪽 · 거짓말탐지기 — 매치에 각각 1번
      this.lost_tool = { mirror: two(false), acc: two(false) };         // 들켜서 못 쓰게 된 것 (반사경 압수 · 협력자 떠남)
      this.attention_block = two(-1);
      this.strikes = two(0);
      this.plan = [{}, {}]; this.events = []; this._cursor = 0;
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._reset_turn();
    }
    _reset_turn() {
      this.committed = [-1, -1]; this.revealed = false;
      this.defense = { fake: false, cover: false, wrap: false };
      this.done = {}; for (const k of CheatRules.SLAVE_ACTIONS) this.done[k] = false; // 이번 턴 노예가 한 행동
      this.cheated = { mirror: false, acc: false };                    // 이번 턴 한 속임수 (반사경 든 물건을 만짐 · 협력자)
      this.seen = [];                                                  // 이번 턴 왕이 본 모양 ("left"·"right"·"signal")
      this.attention_until = -1.0; this.attention_seen = false;
      this.info = { card: -1, source: "", fake: false, blocked: "" };
      this.ask = false; this.void_next = false; this.pending_result = 0; this.answer = "";
    }

    setup(seed, brain0, brain1, start_chips = CheatRules.START_CHIPS, mirror0 = "") {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      this.start_chips = Math.round(clampf(Number(start_chips) || CheatRules.START_CHIPS, CheatRules.START_CHIPS_MIN, CheatRules.START_CHIPS_MAX));
      this.chips = [this.start_chips, this.start_chips];
      for (let s = 0; s < 2; s++) {
        const b = this.brains[s];
        if (b) { const r1 = this.rng.randf(), r2 = this.rng.randf(); this.mirror_at[s] = r1 < b.carry ? (r2 < 0.5 ? "left" : "right") : ""; }
        else this.mirror_at[s] = CheatRules.SIDES.includes(mirror0) ? mirror0 : "";
      }
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._name(0), seat1: this._name(1), chips: this.start_chips, asked: start_chips, mirror0: this.mirror_at[0] || "none", mirror1: this.mirror_at[1] || "none", win_mult: WIN_POINTS });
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
    king_lost(res = this.pending_result) { return res !== 0 && (res > 0 ? 0 : 1) !== this.king; }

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

    tick(dt) {
      if (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN) return;
      this.t += dt;
      for (let seat = 0; seat < 2; seat++) {
        if (this.brains[seat]) { this._ai_tick(seat); if (this.phase !== Phase.KING_TURN && this.phase !== Phase.SLAVE_TURN) return; }
      }
      if (this.time_limit && this.t >= this.limit && this.committed[this.actor()] === -1) this._timeout();
    }

    // ── 사람(자리 0) 행동 ──
    commit(card) {
      if (this.brains[0] || this.actor() !== 0) return this._refuse("commit", 0, "not_your_turn");
      return this.commit_by(0, card);
    }
    defend(kind) { return this.defend_by(0, kind); }
    act(kind) { return this.act_by(0, kind); }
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
        if (this.done[action]) return "done";
        if (action.startsWith("mirror_") && this.lost_tool.mirror[seat]) return "mirror_lost";
        if (action === "acc" && this.lost_tool.acc[seat]) return "acc_lost";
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
        return "";
      }
      return "unknown_action=" + action;
    }
    can_expose(seat = this.king) { return CheatRules.EXPOSE_KINDS.some((k) => this.exp_left[k][seat] > 0); }

    commit_by(seat, card) {
      const w = this.why_not(seat, "commit");
      if (w) return this._refuse("commit", seat, w);
      if (!this.hands[seat].includes(card)) return this._refuse("commit", seat, "card_not_in_hand=" + card);
      this.committed[seat] = card;
      GameLog.info("COMMIT", { seat, role: seat === this.king ? "king" : "slave", t: +this.t.toFixed(2), card: CARD_NAMES[card], defense: this.defense, info: this.info.source || "none" });
      this._emit({ type: "commit", seat });
      if (this.phase === Phase.KING_TURN) { this._deliver_info(); this._start_phase(Phase.SLAVE_TURN); }
      else this._reveal();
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
    // 노예 행동 — 바로 됨 (미니게임 없음). 시선 끌기 중이면 왕에게 안 보임
    act_by(seat, kind) {
      const w = this.why_not(seat, kind);
      if (w) return this._refuse(kind, seat, w);
      this.done[kind] = true;
      if (kind === "attention") {
        this.attention_block[seat] = this.attention_block_now(); this.attention_until = this.t + CheatRules.ATTENTION_SECONDS;
        this.attention_seen = true; this.stats.attentions[seat] += 1;
        GameLog.info("ATTENTION", { seat, t: +this.t.toFixed(2), until: +this.attention_until.toFixed(2), round: this.round_index + 1, next_round: this.attention_next_round() });
        this._emit({ type: "attention", seat, until: this.attention_until });
        return { ok: true };
      }
      let what = kind;
      if (kind.startsWith("touch_")) {
        const side = kind.slice(6);
        if (this.mirror_at[seat] === side) { this.cheated.mirror = true; this.stats.cheats[seat] += 1; what = "touch_mirror"; }
        else { this.stats.baits[seat] += 1; what = "touch_empty"; }
      } else if (kind.startsWith("mirror_")) {
        const side = kind.slice(7), before = this.mirror_at[seat];
        this.mirror_at[seat] = before === side ? "" : side; this.stats.moves[seat] += 1;
        what = before === side ? "mirror_out" : before ? "mirror_moved" : "mirror_in";
      } else if (kind === "acc") { this.cheated.acc = true; this.stats.cheats[seat] += 1; }
      else this.stats.baits[seat] += 1; // 딴짓
      const hidden = this.attention_on(), look = CheatRules.LOOK_OF[kind];
      if (!hidden) { if (!this.seen.includes(look)) this.seen.push(look); this._emit({ type: "signal", seat, look }); }
      GameLog.info("ACT", { seat, kind, what, hidden, look: hidden ? "none" : look, mirror_at: this.mirror_at[seat] || "none", t: +this.t.toFixed(2) });
      this._emit({ type: "act", seat, kind, what, hidden, mirror_at: this.mirror_at[seat] });
      if (this.committed[this.king] !== -1) this._deliver_info();
      return { ok: true, what, hidden };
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

    // ── 진행 ──
    _begin_round() {
      this.round_index += 1;
      if (this.round_index >= CheatRules.MAX_ROUNDS) { this.round_index -= 1; this._finish_by_chips(); return; }
      const s0 = this.round_index % 2 === 0 ? Team.KING_SIDE : Team.ASSASSIN_SIDE;
      this.sides = [s0, RankCards.other_side(s0)];
      this.king = s0 === Team.KING_SIDE ? 0 : 1; this.slave = 1 - this.king;
      this.hands = [RankCards.new_hand(this.sides[0]), RankCards.new_hand(this.sides[1])];
      this.turn_in_round = 0; this.round_over = false;
      this._reset_turn();
      GameLog.info("DEAL", { round: this.round_index + 1, king: this.king, slave: this.slave, chips0: this.chips[0], chips1: this.chips[1], mirror_slave: this.mirror_at[this.slave] || "none" });
      this._emit({ type: "round_start", sides: this.sides.slice(), king: this.king });
      this.phase = Phase.BET; this.bet = 0;
      this._emit({ type: "bet_needed", max: this.max_bet() });
      if (this.brains[0]) this.set_bet(Math.min(CheatRules.AI_BET, this.max_bet()));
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
      for (const s of [this.king, this.slave]) this.plan[s] = this.brains[s] ? this._make_plan(s, ph) : {};
    }
    _make_plan(s, ph) {
      const b = this.brains[s];
      if (ph === Phase.KING_TURN) {
        if (s === this.king) return { commit_at: this.rng.randf_range(3.0, 8.0) };
        const end = this.brains[this.king] ? this.plan[this.king].commit_at : 5.0;
        const steps = b.slave_plan(this.rng, { can: (k) => this.why_not(s, k) === "", mirror_at: this.mirror_at[s] });
        const times = steps.map(() => this.rng.randf_range(0.6, Math.max(0.8, end - 0.4))).sort((x, y) => x - y);
        for (let i = 1; i < steps.length; i++) if (steps[i - 1] === "attention") times[i] = Math.min(times[i - 1] + 0.3, end - 0.1);
        return { steps, times, i: 0 };
      }
      if (s === this.slave) return { commit_at: this.rng.randf_range(1.5, 4.0) };
      return {};
    }
    _ai_tick(s) {
      const p = this.plan[s];
      if (this.phase === Phase.KING_TURN) {
        if (s === this.king) { if (this.committed[s] === -1 && this.t >= p.commit_at) this._ai_king_commit(s); return; }
        while (p.steps && p.i < p.steps.length && this.t >= p.times[p.i]) { const k = p.steps[p.i++]; if (this.why_not(s, k) === "") this.act_by(s, k); }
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
    _tools_left(k) { const o = {}; for (const x of CheatRules.EXPOSE_KINDS) o[x] = this.exp_left[x][k]; return o; }
    _reveal() {
      const c0 = this.committed[0], c1 = this.committed[1];
      if (!this.hands[0].includes(c0) || !this.hands[1].includes(c1)) { GameLog.warn("REVEAL", { problem: "card_not_in_hand", c0, c1 }); return; }
      const res = RankCards.resolve(c0, c1);
      this.phase = Phase.REVEALED; this.revealed = true; this.pending_result = res;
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
    // 왕의 선택: "acc" = 협력자(이번 턴 썼으면) · "left"/"right" = 그 물건에 반사경이 들었으면 · "detector" = 이번 턴 속임수를 썼으면 · "pass"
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
      let caught = [];
      if (choice === "detector") caught = CheatRules.CHEATS.filter((c) => this.cheated[c]);
      else if (choice === "acc") caught = this.cheated.acc ? ["acc"] : [];
      else caught = this.mirror_at[s] === choice ? ["mirror"] : [];
      const hit = caught.length > 0, king_won = this.pending_result !== 0 && !this.king_lost();
      if (choice === "detector") { this.stats.detectors[by] += 1; if (hit) this.stats.detector_hits[by] += 1; }
      else { this.stats.exposes[by] += 1; if (hit) this.stats.expose_hits[by] += 1; }
      if (hit) {
        for (const c of caught) { this.lost_tool[c][s] = true; if (c === "mirror") this.mirror_at[s] = ""; }
        this.strikes[s] += 1; this.stats.caught[s] += 1;
      }
      GameLog.info("EXPOSE", { by, choice, how, hit, caught, used: this.cheated, mirror_at: this.mirror_at[s] || "none", left: this.exp_left[choice][by], king_won });
      this._emit({ type: "expose", by, choice, hit, caught, how, king_won });
      if (hit && !king_won) {
        this.stats.voids[s] += 1; this.void_next = true; this.round_over = false;
        GameLog.info("VOID", { round: this.round_index + 1, turn: this.turn_in_round, by: choice });
        this._emit({ type: "turn_void", by: choice });
        this._emit_summary();
      } else this._settle(hit ? "hit_king_won" : "miss");
      return { ok: true, hit, caught };
    }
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
      this._emit({ type: "turn_summary", slave: this.slave, done: Object.assign({}, this.done), cheated: Object.assign({}, this.cheated), info: Object.assign({}, this.info),
        defense: Object.assign({}, this.defense), mirror_at: this.mirror_at[this.slave] });
    }
    _end_match(w, reason) {
      this.winner = w; this.end_reason = reason; this.phase = Phase.MATCH_OVER;
      GameLog.info("MATCH", { event: "end", winner: w, reason, chips0: this.chips[0], chips1: this.chips[1], rounds: this.round_index + 1, strikes0: this.strikes[0], strikes1: this.strikes[1] });
      this._emit({ type: "match_end", winner: w, reason, chips: this.chips.slice() });
    }
    _finish_by_chips() { const w = this.chips[0] > this.chips[1] ? 0 : this.chips[1] > this.chips[0] ? 1 : 2; this._end_match(w, "ROUNDS"); }
    _emit(ev) { ev.round = this.round_index; ev.turn = this.global_turn; this.events.push(ev); }
    _refuse(action, seat, why) { GameLog.warn("REFUSE", { action, seat, why }); return { ok: false, why }; }
    _name(seat) { return this.brains[seat] ? this.brains[seat].display_name : "human"; }
  }

  return { GameLog, RankCards, CheatRules, AiBrain, GambleMatch, Phase, SIM_DT, STAT_KEYS, makeRng };
});
