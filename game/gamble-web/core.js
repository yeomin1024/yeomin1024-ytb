// VERSION: v0.18.1-web.1 — 2026-12-02 — 속임수·딴짓은 왕이 카드를 낸 뒤(노예 차례 — 노예가 내기 전)에 · 거짓말탐지기 = 속임수를 썼는지만 알려 줌(압수·무효 없음) → 다시 판단(밝혀내기·넘어가기) — 사용자 지시 "야 속임수를 상대가 선택한 후에 해야지 그리고 거짓말탐지기는 속임수 여부만 알려주는거고 무효는 아니고 판단 페이즈로 돌아가는거야 다시 수정해"
// 이전 VERSION: v0.18.0-web.1 — 2026-12-02 — 속임수 수단(반사경)을 물건·몸·팔 소매 중 한 곳에 숨김 · 노예 행동 = 속임수 사용하기(수단이 든 곳이 티 남) · 딴짓하기(수단이 없는 한 곳을 골라 똑같이 티 — 블러핑) ·
//   밝혀내기 = 물건 확인 · 몸 수색 · 팔 소매 확인 (각각 매치 1번 · 수단이 그곳에 있으면 압수) · 협력자·시선 끌기·왼쪽/오른쪽 물건·손으로 감싸기 없앰 · 거짓말탐지기·바꿔치기·가리기·칩 매치 그대로 — Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.17.0-web.1 — 2026-12-02 — 물건 왼쪽·오른쪽 + 반사경 넣기·빼기 + 만지는 척 · 밝혀내기 협력자·왼쪽·오른쪽 (이력은 CHANGELOG.md)
//
// 사용자 지시 2026-12-02 (v0.18.0): "속임수 수단을 물건, 몸, 팔 소매 중 하나에 넣을 수 있다 / 상대가 속임수를 사용하면 수단은 넣은 곳이 티가 난다 /
//   그것을 가리기 위해 수단이 없는 곳 한 곳을 선택해 딴짓(블러핑)을 할 수 있다 / 따라서 속임수를 사용하는 입장에서는 속임수 사용하기, 딴짓하기 /
//   티가 나는 연출을 넣어라 / 밝혀내기도 3가지로 변경해 - 물건 확인 - 몸 수색 - 팔 소매 확인"
// 사용자 지시 2026-12-01 (그대로인 것): 왕 고르는 중 바꿔치기·가리기(엿보기 안 통함) 매치에 각각 1번 · 결과 확인 뒤 거짓말탐지기(매치 1번 — 속임수를 썼으면 확실히) ·
//   칩: 시작 칩(매치 전체) 최소 6 · 판마다 원하는 만큼 걸기 · 상대 칩을 다 소진할 때까지
// 한 턴 = 왕 턴(왕이 고름 · 방어) → 노예 턴(왕이 낸 뒤 — 속임수 사용·딴짓 → 노예가 고름) → 공개 → 왕 판단: 밝혀내기·거짓말탐지기(알려만 줌 → 다시 판단)·넘어가기 → 확정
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
    SPOTS: ["obj", "body", "sleeve"],                          // 속임수 수단을 숨기는 곳
    SPOT_NAMES: { obj: "물건", body: "몸", sleeve: "팔 소매" },
    // 노예 행동: 속임수 사용하기(수단이 든 곳이 티) · 딴짓하기(수단이 없는 곳 하나 — 같은 티) — 턴마다 각각 1번
    SLAVE_ACTIONS: ["cheat", "bluff_obj", "bluff_body", "bluff_sleeve"],
    KING_DEFENSES: ["fake", "cover"],
    EXPOSE_KINDS: ["obj", "body", "sleeve", "detector"], // 밝혀내기 = 물건 확인 · 몸 수색 · 팔 소매 확인 (각각 매치 1번) + 거짓말탐지기 (매치 1번 — 썼는지만 알려 주고 다시 판단)
    // 왕 눈에 보이는 티 (속임수든 딴짓이든 그곳이면 똑같음)
    TELL_TEXT: { obj: "상대 물건이 들썩이며 번쩍인다", body: "상대 품(가슴께)이 불룩하게 움찔한다", sleeve: "상대 팔 소매가 꿈틀하며 번쩍인다" },
    ACTION_NAMES: { cheat: "속임수 사용하기", bluff_obj: "딴짓 — 물건", bluff_body: "딴짓 — 몸", bluff_sleeve: "딴짓 — 팔 소매",
      fake: "바꿔치기", cover: "가리기", obj: "물건 확인", body: "몸 수색", sleeve: "팔 소매 확인", detector: "거짓말탐지기" },
    // 상대(AI)가 할 수 있는 행동 — 화면 옵션에서 하나씩 켜고 끔 (AiBrain.allow) · [키, 이름, 쪽]
    AI_ACTIONS: [
      ["cheat", "속임수 사용하기", "slave"], ["bluff", "딴짓하기 (블러핑)", "slave"],
      ["fake", "바꿔치기", "king"], ["cover", "가리기", "king"],
      ["expose", "밝혀내기 (물건·몸·소매)", "king"], ["detector", "거짓말탐지기", "king"],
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
  // slave = [cheat_rate, bluff_rate, carry(수단을 넣을 확률)] · king = [defense_rate, expose_rate, detector_rate]
  const PRESETS = {
    honest: [[0, 0, 0], [0.5, 0.8, 0.6]],
    cheater: [[0.6, 0.55, 1.0], [0.3, 0.5, 0.45]],
    watcher: [[0.3, 0.3, 0.7], [0.5, 0.7, 0.6]],
    gambler: [[0.45, 0.8, 0.85], [0.3, 0.5, 0.45]],
    inert: [[0, 0, 0], [0, 0, 0]],
  };
  class AiBrain {
    constructor() { this.display_name = "AI"; this.allow = {}; this.configure("honest"); }
    configure(kind) {
      let p = PRESETS[kind];
      if (!p) { GameLog.warn("AI", { problem: "unknown_preset", kind }); p = PRESETS.honest; }
      this.display_name = kind;
      [this.cheat_rate, this.bluff_rate, this.carry] = p[0];
      [this.defense_rate, this.expose_rate, this.detector_rate] = p[1];
    }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    // 판 시작 때 수단을 숨길 곳 — 늘 난수 둘
    pick_spot(rng, lost) {
      const r1 = rng.randf(), r2 = rng.randf();
      if (lost || r1 >= this.carry) return "";
      return CheatRules.SPOTS[Math.min(2, Math.floor(r2 * 3))];
    }
    // 왕이 고르는 동안 할 행동 — 늘 난수 셋. 딴짓은 수단이 없는 곳 중 하나 · 속임수와 순서는 섞임
    slave_plan(rng, ctx) {
      const r_cheat = rng.randf(), r_bluff = rng.randf(), r_where = rng.randf();
      const steps = [];
      if (r_cheat < this.cheat_rate && ctx.can("cheat") && this.allowed("cheat")) steps.push("cheat");
      if (r_bluff < this.bluff_rate && this.allowed("bluff")) {
        const free = CheatRules.SPOTS.filter((sp) => ctx.can("bluff_" + sp));
        if (free.length) steps.push("bluff_" + free[Math.min(free.length - 1, Math.floor(r_where * free.length))]);
      }
      return steps;
    }
    // 왕이 낼 때 방어 — 늘 난수 둘. 속임수는 낸 뒤에 오므로 티를 보기 전 (상대가 지난 턴들에 티를 낸 횟수 ctx.sus 로 조금 더)
    king_defense(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), bonus = Math.min(0.3, 0.1 * ctx.sus);
      return {
        cover: ctx.left.cover > 0 && this.allowed("cover") && r1 < this.defense_rate * 0.35 + bonus,
        fake: ctx.left.fake > 0 && this.allowed("fake") && r2 < this.defense_rate * 0.2 + bonus * 0.5,
      };
    }
    // 결과를 본 뒤 — 늘 난수 셋. 티가 난 곳 중 하나를 확인 (둘이면 반반 — 블러핑에 속을 수 있음)
    // ctx.known = 거짓말탐지기 결과 (true 썼음 · false 안 씀 · undefined 모름)
    decide_expose(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      const tells = ctx.tells.filter((sp) => ctx.left[sp] > 0);
      if (ctx.known === false) return "pass";
      if (ctx.known === true) return tells.length && this.allowed("expose") ? tells[Math.min(tells.length - 1, Math.floor(r3 * tells.length))] : "pass";
      if (ctx.tells.length === 0 && !ctx.lost) return "pass";
      const w = ctx.lost ? 1.0 : 0.45;
      if (ctx.left.detector > 0 && this.allowed("detector") && r1 < this.detector_rate * w * Math.min(1, (ctx.tells.length + (ctx.lost ? 1 : 0)) / 2.5)) return "detector";
      if (!tells.length || !this.allowed("expose") || r2 >= this.expose_rate * w) return "pass";
      return tells[Math.min(tells.length - 1, Math.floor(r3 * tells.length))];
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
  const STAT_KEYS = ["info", "info_blocked", "info_fake", "cheats", "bluffs", "caught", "voids",
    "defenses", "exposes", "expose_hits", "detectors", "detector_hits", "chips_won", "rounds_won", "timeouts"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.start_chips = CheatRules.START_CHIPS; this.chips = [0, 0]; this.bet = 0;
      this.hands = [[], []]; this.sides = [Team.KING_SIDE, Team.ASSASSIN_SIDE]; this.king = 0; this.slave = 1;
      this.round_index = -1; this.turn_in_round = 0; this.global_turn = 0; this.round_over = false;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0.0; this.limit = CheatRules.TURN_SECONDS; this.time_limit = false;
      const two = (v) => [v, v];
      this.tool_at = two("");                                            // 자리마다 수단을 숨긴 곳 ("" = 안 넣음 · obj · body · sleeve)
      this.tool_lost = two(false);                                       // 들켜서 압수됨 (매치 동안)
      this.def_left = { fake: two(1), cover: two(1) };                   // 왕 방어 — 매치에 각각 1번
      this.exp_left = { obj: two(1), body: two(1), sleeve: two(1), detector: two(1) }; // 밝혀내기 3 · 거짓말탐지기 — 매치에 각각 1번
      this.strikes = two(0); this.tells_seen = two(0);  // 자리마다 지금까지 티를 낸 턴 수 (AI 왕 방어 참고)
      this.plan = [{}, {}]; this.events = []; this._cursor = 0;
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._reset_turn();
    }
    _reset_turn() {
      this.committed = [-1, -1]; this.revealed = false;
      this.defense = { fake: false, cover: false };
      this.done = {}; for (const k of CheatRules.SLAVE_ACTIONS) this.done[k] = false; this.bluffed = false;
      this.cheated = false;                                            // 이번 턴 속임수를 씀
      this.tells = []; this.tell_t = {};                               // 이번 턴 티가 난 곳 · 그 시각 (연출)
      this.info = { card: -1, fake: false, blocked: false };
      this.ask = false; this.void_next = false; this.pending_result = 0; this.answer = ""; this.detector_said = null; // 거짓말탐지기 결과 (이번 판단)
    }

    setup(seed, brain0, brain1, start_chips = CheatRules.START_CHIPS, tool0 = "") {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      this.start_chips = Math.round(clampf(Number(start_chips) || CheatRules.START_CHIPS, CheatRules.START_CHIPS_MIN, CheatRules.START_CHIPS_MAX));
      this.chips = [this.start_chips, this.start_chips];
      if (!brain0) this.tool_at[0] = CheatRules.SPOTS.includes(tool0) ? tool0 : "";
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._name(0), seat1: this._name(1), chips: this.start_chips, asked: start_chips, tool0: this.tool_at[0] || "none", win_mult: WIN_POINTS });
    }
    start() { this._begin_round(); }
    is_over() { return this.phase === Phase.MATCH_OVER; }
    pop_events() { const out = this.events.slice(this._cursor); this._cursor = this.events.length; return out; }
    actor() { return this.phase === Phase.KING_TURN ? this.king : this.slave; }
    max_bet() { return Math.max(CheatRules.MIN_BET, Math.min(this.chips[0], this.chips[1])); }
    time_left() { return this.time_limit ? Math.max(this.limit - this.t, 0.0) : Infinity; }
    set_time_limit(on) { this.time_limit = !!on; GameLog.info("SETUP", { time_limit: this.time_limit }); return { ok: true }; }
    king_lost(res = this.pending_result) { return res !== 0 && (res > 0 ? 0 : 1) !== this.king; }

    // 수단을 숨길 곳 — 판 걸기 때 (내가 노예일 판) · 상대는 모름
    set_tool(seat, spot) {
      if (this.phase !== Phase.BET && this.phase !== Phase.IDLE) return this._refuse("tool", seat, "bet_phase_only");
      if (this.tool_lost[seat]) return this._refuse("tool", seat, "tool_lost");
      if (spot !== "" && !CheatRules.SPOTS.includes(spot)) return this._refuse("tool", seat, "unknown=" + spot);
      this.tool_at[seat] = spot;
      GameLog.info("TOOL", { seat, at: spot || "none", round: this.round_index + 1 });
      return { ok: true };
    }
    set_bet(n) {
      if (this.phase !== Phase.BET) return this._refuse("bet", 0, "not_bet_phase");
      const v = Math.round(Number(n));
      if (!(v >= CheatRules.MIN_BET && v <= this.max_bet())) return this._refuse("bet", 0, "range=" + CheatRules.MIN_BET + "~" + this.max_bet());
      this.bet = v;
      GameLog.info("BET", { round: this.round_index + 1, bet: v, chips0: this.chips[0], chips1: this.chips[1], max: this.max_bet(), slave_tool: this.tool_at[this.slave] || "none" });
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
        if (this.phase !== Phase.SLAVE_TURN || this.committed[seat] !== -1) return "after_king_commit"; // 왕이 낸 뒤 · 내가 내기 전
        if (action === "cheat") {
          if (this.done.cheat) return "done";
          if (this.tool_lost[seat]) return "tool_lost";
          if (!this.tool_at[seat]) return "no_tool";
          return "";
        }
        if (this.bluffed) return "done";                                   // 딴짓은 한 곳만
        if (this.tool_at[seat] === action.slice(6)) return "tool_here";    // 수단이 있는 곳엔 딴짓 못 함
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
      GameLog.info("COMMIT", { seat, role: seat === this.king ? "king" : "slave", t: +this.t.toFixed(2), card: CARD_NAMES[card], defense: this.defense, cheated: this.cheated });
      this._emit({ type: "commit", seat });
      if (this.phase === Phase.KING_TURN) this._start_phase(Phase.SLAVE_TURN);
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
    // 노예 행동 — 속임수 사용하기 = 수단이 든 곳이 티 · 딴짓하기 = 고른 (수단 없는) 곳이 똑같이 티
    act_by(seat, kind) {
      const w = this.why_not(seat, kind);
      if (w) return this._refuse(kind, seat, w);
      this.done[kind] = true;
      let spot;
      if (kind === "cheat") { spot = this.tool_at[seat]; this.cheated = true; this.stats.cheats[seat] += 1; }
      else { spot = kind.slice(6); this.bluffed = true; this.stats.bluffs[seat] += 1; }
      if (!this.tells.includes(spot)) this.tells.push(spot);
      this.tell_t[spot] = this.t;
      GameLog.info("ACT", { seat, kind, tell: spot, tool_at: this.tool_at[seat] || "none", t: +this.t.toFixed(2) });
      this._emit({ type: "tell", seat, spot, kind });
      if (kind === "cheat") this._deliver_info(); // 왕은 이미 냈음 → 바로 엿봄
      return { ok: true, spot };
    }
    // 노예가 알아낸 카드 — 가리기면 막힘 · 바꿔치기면 가짜가 보임
    _deliver_info() {
      if (this.info.card >= 0 || this.info.blocked || !this.cheated || this.committed[this.king] === -1) return;
      if (this.defense.cover) {
        this.info.blocked = true; this.stats.info_blocked[this.slave] += 1;
        GameLog.info("INFO", { seat: this.slave, event: "blocked", by: "cover" });
        this._emit({ type: "info_blocked", seat: this.slave });
        return;
      }
      const real = this.committed[this.king], card = this.defense.fake ? this._fake_of(real) : real;
      this.info = { card, fake: this.defense.fake, blocked: false };
      this.stats.info[this.slave] += 1; if (this.defense.fake) this.stats.info_fake[this.slave] += 1;
      GameLog.info("INFO", { seat: this.slave, shown: CARD_NAMES[card], fake: this.defense.fake });
      this._emit({ type: "info", seat: this.slave, card });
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
      const sb = this.brains[this.slave];
      if (sb) this.tool_at[this.slave] = sb.pick_spot(this.rng, this.tool_lost[this.slave]); // AI 는 판마다 숨길 곳을 새로
      GameLog.info("DEAL", { round: this.round_index + 1, king: this.king, slave: this.slave, chips0: this.chips[0], chips1: this.chips[1], slave_tool: this.tool_at[this.slave] || "none" });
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
      if (ph === Phase.KING_TURN) return s === this.king ? { commit_at: this.rng.randf_range(3.0, 8.0) } : {};
      if (s !== this.slave) return {};
      // 노예 차례 (왕이 낸 뒤): 속임수·딴짓을 하고 나서 냄
      const commit_at = this.rng.randf_range(2.5, 5.0);
      const steps = b.slave_plan(this.rng, { can: (k) => this.why_not(s, k) === "" });
      const times = steps.map(() => this.rng.randf_range(0.5, commit_at - 0.5));
      return { commit_at, steps, times, i: 0, order: steps.map((_, i) => i).sort((x, y) => times[x] - times[y]) };
    }
    _ai_tick(s) {
      const p = this.plan[s];
      if (this.phase === Phase.KING_TURN) {
        if (s === this.king && this.committed[s] === -1 && this.t >= p.commit_at) this._ai_king_commit(s);
        return;
      }
      if (s !== this.slave || this.committed[s] !== -1) return;
      while (p.steps && p.i < p.steps.length && this.t >= p.times[p.order[p.i]]) { const k = p.steps[p.order[p.i++]]; if (this.why_not(s, k) === "") this.act_by(s, k); }
      if (this.t >= p.commit_at) {
        const info = this.info.card >= 0 ? { opp_card: this.info.card } : {};
        this.commit_by(s, this.brains[s].choose_card(this.rng, this.hands[s], this.sides[s], info));
      }
    }
    _ai_king_commit(s) {
      const d = this.brains[s].king_defense(this.rng, { sus: this.tells_seen[this.slave], left: { fake: this.def_left.fake[s], cover: this.def_left.cover[s] } });
      for (const k of ["fake", "cover"]) if (d[k] && this.why_not(s, k) === "") this.defend_by(s, k);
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
      if (this.tells.length) this.tells_seen[this.slave] += 1;
      GameLog.info("REVEAL", { round: this.round_index + 1, turn: this.turn_in_round, card0: CARD_NAMES[c0], card1: CARD_NAMES[c1], result: res, cheated: this.cheated, tells: this.tells });
      this._emit({ type: "reveal", cards: [c0, c1], result: res });
      const k = this.king;
      if (this.can_expose(k)) {
        this.ask = true;
        GameLog.info("ASK", { event: "ask", king: k, lost: this.king_lost(res), tells: this.tells, left: this._tools_left(k) });
        this._emit({ type: "ask_expose", king: k, lost: this.king_lost(res) });
        if (this.brains[k]) this._ai_judge(k);
        return;
      }
      this._settle("no_tools");
    }
    // AI 왕의 판단 (거짓말탐지기를 쓰면 그 결과를 알고 다시 판단)
    _ai_judge(k) {
      for (let guard = 0; guard < 3 && this.ask; guard++) {
        const choice = this.brains[k].decide_expose(this.rng, { lost: this.king_lost(), tells: this.tells, left: this._tools_left(k), known: this.detector_said === null ? undefined : this.detector_said });
        this._answer(k, this.why_not(k, "expose", choice) === "" ? choice : "pass", "ai");
      }
    }
    // 왕의 선택: obj·body·sleeve = 그곳에 수단이 있으면 적중(압수 · 결과 무효 — 왕이 이긴 결과면 그대로) · detector = 이번 턴 속임수를 썼는지만 알려 줌(다시 판단) · pass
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
      const s = this.slave, where = this.tool_at[s];
      if (choice === "detector") { // 속임수 여부만 — 압수·무효 없음 → 다시 판단
        this.ask = true; this.detector_said = this.cheated; this.stats.detectors[by] += 1; if (this.cheated) this.stats.detector_hits[by] += 1;
        GameLog.info("DETECTOR", { by, how, cheated: this.cheated, tells: this.tells, left: this.exp_left.detector[by] });
        this._emit({ type: "detector", by, cheated: this.cheated, how });
        if (!this.can_expose(by)) { this.ask = false; this._settle("detector_only"); }
        return { ok: true, detector: true, cheated: this.cheated };
      }
      const hit = where !== "" && where === choice;
      const king_won = this.pending_result !== 0 && !this.king_lost();
      this.stats.exposes[by] += 1; if (hit) this.stats.expose_hits[by] += 1;
      if (hit) { this.tool_lost[s] = true; this.tool_at[s] = ""; this.strikes[s] += 1; this.stats.caught[s] += 1; }
      GameLog.info("EXPOSE", { by, choice, how, hit, tool_was: where || "none", cheated: this.cheated, tells: this.tells, left: this.exp_left[choice][by], king_won });
      this._emit({ type: "expose", by, choice, hit, where, how, king_won });
      if (hit && !king_won) {
        this.stats.voids[s] += 1; this.void_next = true; this.round_over = false;
        GameLog.info("VOID", { round: this.round_index + 1, turn: this.turn_in_round, by: choice });
        this._emit({ type: "turn_void", by: choice });
        this._emit_summary(where);
      } else this._settle(hit ? "hit_king_won" : "miss", where);
      return { ok: true, hit, where };
    }
    _settle(why, where = this.tool_at[this.slave]) {
      const c0 = this.committed[0], c1 = this.committed[1], res = this.pending_result;
      this.hands[0].splice(this.hands[0].indexOf(c0), 1);
      this.hands[1].splice(this.hands[1].indexOf(c1), 1);
      this._emit_summary(where);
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
    _emit_summary(where) {
      this._emit({ type: "turn_summary", slave: this.slave, cheated: this.cheated, tells: this.tells.slice(), tool_at: where || "", info: Object.assign({}, this.info), defense: Object.assign({}, this.defense) });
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
