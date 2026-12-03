// VERSION: v0.19.1-web.1 — 2026-12-03 — 비긴 판·무효 판은 카드 개수 그대로(손으로) · 포인트가 밝혀지면 그 매치 동안 속임수·시선 끌기 못 씀(딴짓은 됨) · 판 끝 요약에 포인트·속임수 여부를 안 보여 줌(거짓말탐지기만 알려 줌) — 사용자 지시 "야 비기거나 무효되면 카드 개수 그대로로 하고 거짓말탐지기는 속임수 여부만 알려주는거야 포인트 위치는 알려주면 안돼 속임수 포인트 들키면 속임수 못쓰도록 해"
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 새 게임 구조: 가위·바위·보 카드(종류별 4·3·2장 무작위 — 바꿀 수 있음) · 9판 4선승(바꿀 수 있음) · 먼저 내는 사람 번갈아 ·
//   자리마다 5곳(바꿀 수 있음) 중 속임수 포인트 하나 · 나중에 내는 사람 = 속임수(먼저 낸 카드가 보이고 포인트에 표시) · 딴짓(포인트가 없는 곳에 표시) · 표시는 턴에 2곳까지 ·
//   시선 끌기(표시 없이 속임수 — 매치 1번) · 먼저 내는 사람 = 바꿔치기(둘 다 고른 뒤 물어봄 → 손의 다른 카드로) · 밝혀내기(결과 뒤 표시된 곳 중 하나 — 맞으면 결과 무효·다시) ·
//   거짓말탐지기(결과 뒤 속임수를 썼는지만 — 매치 1번) · AI 난이도 하·중·상 — 칩·왕/노예 카드는 없앰 · Godot 판은 v0.11.0 그대로
// 이전 VERSION: v0.18.1-web.1 — 2026-12-02 — 왕/노예 카드 · 칩 매치 · 속임수 수단(물건·몸·소매) (이력은 CHANGELOG.md)
//
// 사용자 지시 2026-12-03 (v0.19.0): "-상대와 나의 가위, 바위, 보 카드 개수는 4개, 3개, 2개(개수 수정 가능하도록) 중 무작위 -9판 4선승(수정 가능하도록)
//   -한명이 카드를 고르면 다른 한명이 고름 -카드를 먼저 내는 순서는 번갈아가면서 -상대와 나는 각각 5군데(개수 수정 가능하도록) 중 속임수 포인트가 하나 숨겨져 있다
//   -카드를 나중에 내는 사람은 속임수, 딴짓하기, 시선끌기 사용 가능하다 -속임수를 사용하면 상대가 낸 카드가 보이지만 표시가 뜬다
//   -딴짓하기는 속임수 포인트가 없는 곳을 선택해 표시가 뜨게 할 수 있다 -총 2군데까지만 표시가 뜨드록 할 수 있다
//   -시선끌기를 하면 표시를 띄우지 않고 속임수를 사용할 수 있다(딱한번만 사용가능) -카드를 먼저 내는 사람은 밝혀내기, 바꿔치기, 거짓말탐기지를 사용할 수 있다
//   -바꿔치기는 두 사람이 카드 선택 완료 후 사용여부를 물어보고 사용하면 바꿀 카드를 선택해 선택한 카드를 바꿀 수 있다
//   -결과 확인후 밝혀내기 사용하면 상대의 속임수 포인트를 표시가 된 부분 중 선택할 수 있고 맞을 경우 그 결과를 무효로하고 다시 진행한다
//   -거짓말 탐지기를 사용하면 속임수 사용여부를 알 수 있다(딱 한번만 사용가능) -인공지능 난이도 하,중,상 설정가능하도록"
// 정한 것: 상대 카드 구성은 비공개(남은 장수만) · 포인트는 매치 동안 그대로 · 바꿔치기·밝혀내기는 횟수 제한 없음(지시에 제한 없음 — CONFIG 로 바꿀 수 있음) ·
//   비긴 판은 점수 없이 카드만 씀 · 카드가 다 떨어지면 많이 이긴 쪽(같으면 무승부) · 밝혀내기 적중 = 같은 판을 처음부터(카드는 손으로)
// 한 판 = 먼저 내는 사람이 고름 → 나중 사람이 고름(그동안 속임수·딴짓·시선 끌기) → 바꿔치기 물음(먼저 낸 사람) → 공개 → 판단(밝혀내기·거짓말탐지기·넘어가기) → 확정
// 난수: 시드 고정 mulberry32 (같은 시드 = 같은 매치). 연구·교육용 데모 — 실제 돈과 관계없음.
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

  // ───────────────────────── 카드: 가위·바위·보 ─────────────────────────
  const Card = { ROCK: 0, PAPER: 1, SCISSORS: 2 };
  const CARD_NAMES = { 0: "바위", 1: "보", 2: "가위" };
  const RPS = {
    Card, CARD_NAMES, CARDS: [0, 1, 2],
    // 1 = a 승, -1 = b 승, 0 = 비김 (바위 > 가위 > 보 > 바위)
    resolve(a, b) { if (a === b) return 0; return (a === 0 && b === 2) || (a === 2 && b === 1) || (a === 1 && b === 0) ? 1 : -1; },
    beats: (c) => (c === 0 ? 1 : c === 1 ? 2 : 0),   // c 를 이기는 카드
  };

  const clampf = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  // ───────────────────────── 값 (CONFIG = 준비 화면에서 바꿈) ─────────────────────────
  const SPOT_NAMES_ALL = ["물건", "가슴", "왼쪽 소매", "오른쪽 소매", "모자", "허리", "신발"];
  const CheatRules = {
    CONFIG: { counts: [4, 3, 2], wins: 4, spots: 5, ai_level: "mid", swap_limit: 0, expose_limit: 0 }, // 0 = 제한 없음
    MAX_MARKS: 2, ATTENTION_PER_MATCH: 1, DETECTOR_PER_MATCH: 1, TURN_SECONDS: 30.0,
    SPOT_NAMES_ALL,
    LEVELS: { low: "하", mid: "중", high: "상" },
    SECOND_ACTIONS: ["cheat", "bluff", "attention"],
    ACTION_NAMES: { cheat: "속임수", bluff: "딴짓하기", attention: "시선 끌기(표시 없이 속임수)", swap: "바꿔치기", expose: "밝혀내기", detector: "거짓말탐지기" },
    // 설정값 정리 (잘못된 값은 기본값으로)
    normalize(cfg) {
      const d = CheatRules.CONFIG, c = Object.assign({}, d, cfg || {});
      let counts = Array.isArray(c.counts) ? c.counts.map((x) => Math.round(Number(x))) : d.counts;
      if (counts.length !== 3 || counts.some((x) => !(x >= 1 && x <= 9))) counts = d.counts.slice();
      const total = counts.reduce((a, b) => a + b, 0);
      const wins = Math.round(clampf(Number(c.wins) || d.wins, 1, total));
      const spots = Math.round(clampf(Number(c.spots) || d.spots, 2, SPOT_NAMES_ALL.length));
      const ai_level = CheatRules.LEVELS[c.ai_level] ? c.ai_level : d.ai_level;
      return { counts, wins, spots, ai_level, swap_limit: Math.max(0, Math.round(Number(c.swap_limit) || 0)), expose_limit: Math.max(0, Math.round(Number(c.expose_limit) || 0)) };
    },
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
  const pick = (rng, arr) => arr[Math.min(arr.length - 1, Math.floor(rng.randf() * arr.length))];

  // ───────────────────────── AI (난이도 하·중·상) ─────────────────────────
  // cheat 속임수 · bluff 딴짓 · attention 시선 끌기(중요한 판에) · swap 바꿔치기 · expose 밝혀내기 · detector 탐지기 · smart 카드 고르기 · memory 지난 적중 기억
  const LEVEL_AI = {
    low: { cheat: 0.25, bluff: 0.15, attention: 0.2, swap: 0.25, expose: 0.35, detector: 0.15, smart: 0.0, memory: false },
    mid: { cheat: 0.45, bluff: 0.45, attention: 0.5, swap: 0.55, expose: 0.6, detector: 0.4, smart: 0.5, memory: false },
    high: { cheat: 0.6, bluff: 0.75, attention: 0.9, swap: 0.85, expose: 0.85, detector: 0.65, smart: 0.9, memory: true },
  };
  class AiBrain {
    constructor(level = "mid") { this.allow = {}; this.configure(level); }
    configure(level) { this.level = LEVEL_AI[level] ? level : "mid"; Object.assign(this, LEVEL_AI[this.level]); this.display_name = "AI-" + CheatRules.LEVELS[this.level]; this.hits = {}; }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    // 카드 고르기 — 늘 난수 하나. 상대 카드를 알면 이기는 카드(손에 있으면), 아니면 많이 남은 카드 쪽으로(smart)
    choose(rng, hand, known) {
      const have = RPS.CARDS.filter((c) => hand[c] > 0), r = rng.randf();
      if (known !== undefined && known >= 0) { const w = RPS.beats(known); if (hand[w] > 0) return w; const d = known; if (hand[d] > 0) return d; return have[0]; }
      if (r < this.smart) { let best = have[0]; for (const c of have) if (hand[c] > hand[best]) best = c; return best; }
      return have[Math.min(have.length - 1, Math.floor(rng.randf() * have.length))];
    }
    // 나중에 내는 사람의 계획 — 늘 난수 넷. ctx: can_cheat · can_attention · important(매치 포인트 근처) · free_spots(포인트가 아닌 곳)
    second_plan(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf(), r4 = rng.randf();
      const plan = { cheat: "", bluffs: [] };
      if (ctx.can_attention && this.allowed("attention") && ctx.important && r3 < this.attention) plan.cheat = "attention";
      else if (ctx.can_cheat && this.allowed("cheat") && r1 < this.cheat) plan.cheat = "cheat";
      const room = CheatRules.MAX_MARKS - (plan.cheat === "cheat" ? 1 : 0);
      if (this.allowed("bluff") && r2 < this.bluff && room > 0) plan.bluffs.push(pick({ randf: () => r4 }, ctx.free_spots));
      return plan;
    }
    // 바꿔치기 — 늘 난수 하나. 표시를 봤으면(상대가 내 카드를 봤을 수도) 그 카드를 이기는 카드를 이기는 카드로
    decide_swap(rng, ctx) {
      const r = rng.randf();
      if (!this.allowed("swap") || !ctx.can || ctx.marks.length === 0 || r >= this.swap) return -1;
      const counter = RPS.beats(ctx.mine), to = RPS.beats(counter); // 상대가 내 카드를 이기는 카드를 냈다면 그걸 이기는 카드
      return ctx.hand[to] > 0 && to !== ctx.mine ? to : -1;
    }
    // 결과 뒤 — 늘 난수 셋. known = 탐지기 결과
    decide_judge(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      if (ctx.known === false || ctx.marks.length === 0 && !ctx.can_detector) return "pass";
      const lost = ctx.result_for_me < 0;
      if (ctx.known === undefined && ctx.can_detector && this.allowed("detector") && r1 < this.detector * (lost ? 1 : 0.4)) return "detector";
      if (!ctx.marks.length || !ctx.can_expose || !this.allowed("expose")) return "pass";
      if (!lost && ctx.known !== true) return "pass"; // 이긴·비긴 결과는 무효로 할 까닭이 없음
      if (ctx.known !== true && r2 >= this.expose) return "pass";
      if (this.memory) { const hit = ctx.marks.find((sp) => this.hits[sp]); if (hit !== undefined) return "spot:" + hit; }
      return "spot:" + ctx.marks[Math.min(ctx.marks.length - 1, Math.floor(r3 * ctx.marks.length))];
    }
  }

  // ───────────────────────── 매치 ─────────────────────────
  const SIM_DT = 0.05, AUTO_GUARD = 500000;
  const Phase = { IDLE: 0, FIRST_PICK: 1, SECOND_PICK: 2, SWAP_ASK: 3, REVEALED: 4, MATCH_OVER: 5 };
  const STAT_KEYS = ["cheats", "attentions", "bluffs", "info", "swaps", "exposes", "expose_hits", "detectors", "detector_yes", "voids", "wins", "draws"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.cfg = CheatRules.normalize({});
      this.hands = [[0, 0, 0], [0, 0, 0]]; this.point = [0, 0]; this.spot_names = [];
      this.score = [0, 0]; this.round_index = -1; this.first = 0; this.second = 1; this.start_first = 0;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0; this.time_limit = false;
      this.attention_left = [1, 1]; this.detector_left = [1, 1]; this.point_found = [false, false]; this.round_count = 0; this.swap_used = [0, 0]; this.expose_used = [0, 0];
      this.plan = [{}, {}]; this.events = []; this._cursor = 0;
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._reset_round();
    }
    _reset_round() {
      this.picked = [-1, -1]; this.revealed = false; this.swapped = false;
      this.marks = []; this.mark_t = {};          // 이번 판 표시가 뜬 곳 (나중 사람의 몸 — 자리 번호)
      this.cheated = false; this.cheat_way = ""; this.info = -1; // 속임수(cheat · attention) · 본 카드
      this.ask = false; this.detector_said = null; this.void_next = false; this.result = 0;
    }
    setup(seed, brain0, brain1, cfg) {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      this.cfg = CheatRules.normalize(cfg);
      this.spot_names = SPOT_NAMES_ALL.slice(0, this.cfg.spots);
      for (let s = 0; s < 2; s++) { // 가위·바위·보에 개수를 무작위로 · 포인트 하나
        const order = [0, 1, 2]; for (let i = 2; i > 0; i--) { const j = Math.floor(this.rng.randf() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
        const hand = [0, 0, 0]; order.forEach((card, i) => { hand[card] = this.cfg.counts[i]; });
        this.hands[s] = hand; this.point[s] = Math.floor(this.rng.randf() * this.cfg.spots);
      }
      this.start_first = this.rng.randf() < 0.5 ? 0 : 1; // 1판 먼저 내는 사람은 무작위 (9판이면 먼저 시작한 쪽이 5번 먼저 냄)
      this.attention_left = [CheatRules.ATTENTION_PER_MATCH, CheatRules.ATTENTION_PER_MATCH]; this.detector_left = [CheatRules.DETECTOR_PER_MATCH, CheatRules.DETECTOR_PER_MATCH];
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._name(0), seat1: this._name(1), cfg: this.cfg, start_first: this.start_first, hand0: this._hand_str(0), hand1: this._hand_str(1), point0: this.spot_names[this.point[0]], point1: this.spot_names[this.point[1]] });
    }
    start() { this._begin_round(); }
    is_over() { return this.phase === Phase.MATCH_OVER; }
    pop_events() { const out = this.events.slice(this._cursor); this._cursor = this.events.length; return out; }
    total_cards(s) { return this.hands[s][0] + this.hands[s][1] + this.hands[s][2]; }
    actor() { return this.phase === Phase.FIRST_PICK || this.phase === Phase.SWAP_ASK ? this.first : this.phase === Phase.SECOND_PICK ? this.second : -1; }
    set_time_limit(on) { this.time_limit = !!on; return { ok: true }; }
    time_left() { return this.time_limit ? Math.max(CheatRules.TURN_SECONDS - this.t, 0) : Infinity; }
    can_swap(s = this.first) { return this.cfg.swap_limit === 0 || this.swap_used[s] < this.cfg.swap_limit; }
    can_expose(s = this.first) { return this.cfg.expose_limit === 0 || this.expose_used[s] < this.cfg.expose_limit; }

    tick(dt) {
      if (this.phase !== Phase.FIRST_PICK && this.phase !== Phase.SECOND_PICK) return;
      this.t += dt;
      const a = this.actor();
      if (this.brains[a]) this._ai_tick(a);
      else if (this.time_limit && this.t >= CheatRules.TURN_SECONDS) { const c = RPS.CARDS.find((x) => this.hands[a][x] > 0); GameLog.warn("TIMEOUT", { seat: a, card: CARD_NAMES[c] }); this._emit({ type: "timeout", seat: a }); this.pick_by(a, c); }
    }

    // 지금 할 수 있는지 — "" 이면 가능 (화면 버튼과 같은 규칙)
    why_not(seat, action, arg) {
      switch (action) {
        case "pick":
          if (seat !== this.actor() || (this.phase !== Phase.FIRST_PICK && this.phase !== Phase.SECOND_PICK)) return "not_your_turn";
          if (!(this.hands[seat][arg] > 0)) return "no_card";
          return "";
        case "cheat": case "attention": case "bluff":
          if (seat !== this.second) return "not_second";
          if (this.phase !== Phase.SECOND_PICK) return "second_pick_only";
          if (action !== "bluff" && this.cheated) return "done";
          if (action !== "bluff" && this.point_found[seat]) return "point_found"; // 포인트가 들킴 → 매치 동안 속임수 ✗
          if (action === "attention" && this.attention_left[seat] <= 0) return "no_uses";
          if (action === "cheat" && this.marks.length >= CheatRules.MAX_MARKS && !this.marks.includes(this.point[seat])) return "marks_full";
          if (action === "bluff") {
            if (arg === undefined) return this.marks.length >= CheatRules.MAX_MARKS ? "marks_full" : "";
            if (!(arg >= 0 && arg < this.cfg.spots)) return "bad_spot";
            if (arg === this.point[seat]) return "point_here";
            if (this.marks.includes(arg)) return "done";
            if (this.marks.length >= CheatRules.MAX_MARKS) return "marks_full";
          }
          return "";
        case "swap":
          if (seat !== this.first || this.phase !== Phase.SWAP_ASK) return "not_now";
          if (arg !== -1 && !this.can_swap(seat)) return "no_uses";
          if (arg !== -1 && !(this.hands[seat][arg] > 0 && arg !== this.picked[seat])) return "bad_card";
          return "";
        case "judge":
          if (seat !== this.first || !this.ask) return "after_result";
          if (arg === "pass") return "";
          if (arg === "detector") return this.detector_left[seat] > 0 && this.detector_said === null ? "" : "no_uses";
          if (typeof arg === "string" && arg.startsWith("spot:")) {
            const sp = Number(arg.slice(5));
            if (!this.marks.includes(sp)) return "not_marked";
            if (!this.can_expose(seat)) return "no_uses";
            return "";
          }
          return "unknown=" + arg;
        default: return "unknown_action=" + action;
      }
    }

    // ── 행동 (자리 공통 · 사람은 자리 0) ──
    pick(card) { return this.pick_by(0, card); }
    act(kind, arg) { return this.act_by(0, kind, arg); }
    swap(card) { return this.swap_by(0, card); }      // -1 = 안 바꿈
    judge(choice) { return this.judge_by(0, choice, "manual"); }

    pick_by(seat, card) {
      const w = this.why_not(seat, "pick", card);
      if (w) return this._refuse("pick", seat, w);
      this.picked[seat] = card;
      GameLog.info("PICK", { seat, role: seat === this.first ? "first" : "second", card: CARD_NAMES[card], t: +this.t.toFixed(2), cheated: this.cheated, marks: this.marks.map((m) => this.spot_names[m]) });
      this._emit({ type: "pick", seat });
      if (this.phase === Phase.FIRST_PICK) this._start_phase(Phase.SECOND_PICK);
      else this._start_swap_ask();
      return { ok: true };
    }
    // 나중 사람: cheat = 먼저 낸 카드가 보임 + 포인트에 표시 · attention = 표시 없이 (매치 1번) · bluff(spot) = 포인트가 아닌 곳에 표시
    act_by(seat, kind, arg) {
      const w = this.why_not(seat, kind, arg);
      if (w) return this._refuse(kind, seat, w);
      if (kind === "bluff") { this._mark(seat, arg, "bluff"); this.stats.bluffs[seat] += 1; return { ok: true, spot: arg }; }
      this.cheated = true; this.cheat_way = kind; this.info = this.picked[this.first];
      if (kind === "attention") { this.attention_left[seat] -= 1; this.stats.attentions[seat] += 1; }
      else { this._mark(seat, this.point[seat], "cheat"); this.stats.cheats[seat] += 1; }
      this.stats.info[seat] += 1;
      GameLog.info("CHEAT", { seat, way: kind, saw: CARD_NAMES[this.info], point: this.spot_names[this.point[seat]], marks: this.marks.map((m) => this.spot_names[m]) });
      this._emit({ type: "cheat", seat, way: kind, card: this.info });
      return { ok: true, card: this.info };
    }
    _mark(seat, spot, why) {
      if (!this.marks.includes(spot)) this.marks.push(spot);
      this.mark_t[spot] = this.t;
      GameLog.info("MARK", { seat, spot: this.spot_names[spot], why, marks: this.marks.length });
      this._emit({ type: "mark", seat, spot });
    }
    swap_by(seat, card) {
      const w = this.why_not(seat, "swap", card);
      if (w) return this._refuse("swap", seat, w);
      if (card !== -1) {
        const from = this.picked[seat]; this.picked[seat] = card; this.swapped = true; this.swap_used[seat] += 1; this.stats.swaps[seat] += 1;
        GameLog.info("SWAP", { seat, from: CARD_NAMES[from], to: CARD_NAMES[card], marks: this.marks.map((m) => this.spot_names[m]) });
        this._emit({ type: "swap", seat, from, to: card });
      } else { GameLog.info("SWAP", { seat, used: false }); this._emit({ type: "swap_no", seat }); }
      this._reveal();
      return { ok: true };
    }
    judge_by(seat, choice, how) {
      const w = this.why_not(seat, "judge", choice);
      if (w) return this._refuse("judge", seat, w);
      const s = this.second;
      if (choice === "detector") {
        this.detector_left[seat] -= 1; this.detector_said = this.cheated; this.stats.detectors[seat] += 1; if (this.cheated) this.stats.detector_yes[seat] += 1;
        GameLog.info("DETECTOR", { by: seat, how, cheated: this.cheated, way: this.cheat_way || "none" });
        this._emit({ type: "detector", by: seat, cheated: this.cheated });
        if (this.brains[seat]) this._ai_judge(seat);
        return { ok: true, cheated: this.cheated };
      }
      this.ask = false;
      if (choice === "pass") { GameLog.info("JUDGE", { by: seat, how, choice }); this._emit({ type: "judge_pass", by: seat }); this._settle("pass"); return { ok: true }; }
      const sp = Number(choice.slice(5)), hit = sp === this.point[s];
      this.expose_used[seat] += 1; this.stats.exposes[seat] += 1; if (hit) this.stats.expose_hits[seat] += 1;
      if (this.brains[seat] && hit) this.brains[seat].hits[sp] = true;
      GameLog.info("EXPOSE", { by: seat, how, spot: this.spot_names[sp], hit, point: this.spot_names[this.point[s]], cheated: this.cheated });
      this._emit({ type: "expose", by: seat, spot: sp, hit });
      if (hit) {
        this.stats.voids[s] += 1; this.void_next = true; this.point_found[s] = true;
        GameLog.info("VOID", { round: this.round_index + 1 });
        this._emit({ type: "round_void", spot: sp });
        this._emit_summary();
      } else this._settle("miss");
      return { ok: true, hit };
    }

    // ── 진행 ──
    _begin_round(replay = false) {
      this.round_count += 1;
      if (this.round_count > 60) { this._finish_by_score(); return; } // 안전장치 (비김이 너무 이어지면)
      if (!replay) {
        this.round_index += 1;
        if (this.total_cards(0) === 0 || this.total_cards(1) === 0) { this._finish_by_score(); return; }
      }
      this.first = (this.round_index + this.start_first) % 2; this.second = 1 - this.first; // 먼저 내는 사람 번갈아
      this._reset_round();
      GameLog.info("ROUND", { event: "start", round: this.round_index + 1, first: this.first, replay, score: this.score, hand0: this._hand_str(0), hand1: this._hand_str(1) });
      this._emit({ type: "round_start", first: this.first, replay });
      this._start_phase(Phase.FIRST_PICK);
    }
    next() {
      if (this.phase !== Phase.REVEALED || this.ask) return this._refuse("next", -1, this.ask ? "asking" : "phase");
      if (this.void_next) { this._begin_round(true); return { ok: true }; }
      this._begin_round(false);
      return { ok: true };
    }
    _start_phase(ph) {
      this.phase = ph; this.t = 0;
      this._emit({ type: "phase", phase: ph, actor: this.actor() });
      const a = this.actor();
      this.plan[a] = this.brains[a] ? this._make_plan(a, ph) : {};
    }
    _make_plan(s, ph) {
      const b = this.brains[s];
      if (ph === Phase.FIRST_PICK) return { at: this.rng.randf_range(1.0, 3.0) };
      const need = this.cfg.wins;
      const important = Math.max(this.score[0], this.score[1]) >= need - 1 || this.total_cards(s) <= 3;
      const free = []; for (let i = 0; i < this.cfg.spots; i++) if (i !== this.point[s]) free.push(i);
      const p = b.second_plan(this.rng, { can_cheat: true, can_attention: this.attention_left[s] > 0, important, free_spots: free });
      const steps = []; if (p.cheat) steps.push([p.cheat]); for (const sp of p.bluffs) steps.push(["bluff", sp]);
      const at = this.rng.randf_range(2.0, 4.0), times = steps.map(() => this.rng.randf_range(0.4, at - 0.4)).sort((x, y) => x - y);
      return { at, steps: steps.map((st, i) => ({ st, time: times[i] })).sort(() => 0), i: 0 };
    }
    _ai_tick(s) {
      const p = this.plan[s], b = this.brains[s];
      if (this.phase === Phase.FIRST_PICK) { if (this.t >= p.at) this.pick_by(s, b.choose(this.rng, this.hands[s])); return; }
      while (p.steps && p.i < p.steps.length && this.t >= p.steps[p.i].time) { const [k, arg] = p.steps[p.i++].st; if (this.why_not(s, k, arg) === "") this.act_by(s, k, arg); }
      if (this.t >= p.at) this.pick_by(s, b.choose(this.rng, this.hands[s], this.cheated ? this.info : undefined));
    }
    _start_swap_ask() {
      this.phase = Phase.SWAP_ASK; this.t = 0;
      const f = this.first;
      GameLog.info("SWAP_ASK", { first: f, can: this.can_swap(f), marks: this.marks.map((m) => this.spot_names[m]) });
      this._emit({ type: "swap_ask", first: f });
      if (this.brains[f]) this.swap_by(f, this.brains[f].decide_swap(this.rng, { can: this.can_swap(f), marks: this.marks, mine: this.picked[f], hand: this.hands[f] }));
      else if (!this.can_swap(f) || RPS.CARDS.every((c) => c === this.picked[f] || this.hands[f][c] <= 0)) this.swap_by(f, -1); // 바꿀 카드가 없으면 묻지 않음
    }
    _reveal() {
      const res = RPS.resolve(this.picked[0], this.picked[1]);
      this.phase = Phase.REVEALED; this.revealed = true; this.result = res;
      GameLog.info("REVEAL", { round: this.round_index + 1, card0: CARD_NAMES[this.picked[0]], card1: CARD_NAMES[this.picked[1]], result: res, cheated: this.cheated, swapped: this.swapped });
      this._emit({ type: "reveal", cards: this.picked.slice(), result: res, swapped: this.swapped });
      this.ask = true;
      const f = this.first;
      this._emit({ type: "judge_ask", first: f });
      if (this.brains[f]) this._ai_judge(f);
    }
    _ai_judge(f) {
      for (let g = 0; g < 3 && this.ask; g++) {
        const res_for_me = f === 0 ? this.result : -this.result;
        const c = this.brains[f].decide_judge(this.rng, { marks: this.marks, can_detector: this.detector_left[f] > 0 && this.detector_said === null, can_expose: this.can_expose(f),
          known: this.detector_said === null ? undefined : this.detector_said, result_for_me: res_for_me });
        this.judge_by(f, this.why_not(f, "judge", c) === "" ? c : "pass", "ai");
      }
    }
    _settle(why) {
      const res = this.result;
      if (res !== 0) for (let s = 0; s < 2; s++) this.hands[s][this.picked[s]] -= 1; // 비기면 카드 그대로
      this._emit_summary();
      if (res === 0) this.stats.draws[0] += 1;
      else { const w = res > 0 ? 0 : 1; this.score[w] += 1; this.stats.wins[w] += 1; }
      GameLog.info("SETTLE", { why, round: this.round_index + 1, result: res, score: this.score, left0: this.total_cards(0), left1: this.total_cards(1) });
      this._emit({ type: "round_end", result: res, score: this.score.slice() });
      const need = this.cfg.wins;
      if (this.score[0] >= need || this.score[1] >= need) this._end_match(this.score[0] >= need ? 0 : 1, "WINS");
      else if (this.total_cards(0) === 0 || this.total_cards(1) === 0) this._finish_by_score();
    }
    _emit_summary() { this._emit({ type: "round_summary", second: this.second, cheated: this.cheated, way: this.cheat_way, marks: this.marks.slice(), point: this.point[this.second] }); }
    _finish_by_score() { const w = this.score[0] > this.score[1] ? 0 : this.score[1] > this.score[0] ? 1 : 2; this._end_match(w, "CARDS"); }
    _end_match(w, reason) {
      this.winner = w; this.end_reason = reason; this.phase = Phase.MATCH_OVER;
      GameLog.info("MATCH", { event: "end", winner: w, reason, score: this.score, rounds: this.round_index + 1 });
      this._emit({ type: "match_end", winner: w, reason, score: this.score.slice() });
    }
    run_auto() {
      if (!this.brains[0] || !this.brains[1]) throw new Error("run_auto 는 AI 둘");
      this.start();
      let guard = 0;
      while (this.phase !== Phase.MATCH_OVER && guard++ < AUTO_GUARD) { if (this.phase === Phase.REVEALED) this.next(); else this.tick(SIM_DT); }
      if (guard >= AUTO_GUARD) GameLog.warn("MATCH", { problem: "auto_guard", seed: this.seed_value });
    }
    _hand_str(s) { return RPS.CARDS.map((c) => CARD_NAMES[c] + this.hands[s][c]).join(" "); }
    _emit(ev) { ev.round = this.round_index; this.events.push(ev); }
    _refuse(action, seat, why) { GameLog.warn("REFUSE", { action, seat, why }); return { ok: false, why }; }
    _name(seat) { return this.brains[seat] ? this.brains[seat].display_name : "human"; }
  }

  return { GameLog, RPS, CheatRules, AiBrain, GambleMatch, Phase, SIM_DT, STAT_KEYS, makeRng, LEVEL_AI };
});
