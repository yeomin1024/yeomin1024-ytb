// VERSION: v0.26.1-web.1 — 2026-12-05 — 블라인드 다이스 더블 규칙 없앰 → 합이 큰 쪽이 이김 · 같으면 비김 (사용자 지시 "더블 관련 규칙은 없애고 그냥 큰수가 이기는걸로 수정해") — BlindDice.eval
// 이전 VERSION: v0.26.0-web.1 — 2026-12-05 — 친치로링 → 블라인드 다이스(주사위 2개 · 가린 채 굴림 · 동시 공개 · 더블 > 합 큰 쪽 · 같으면 비김) ·
//   공격 쪽 새 스킬 '포인트 리셋'(내 포인트 무작위 재배정 · 들킴 풀림 · 매치 1번) · '탐지 차단'(이번 판 상대 밝혀내기 ✗ · 매치 1번) ·
//   방어 쪽 새 스킬 '돋보기'(상대 몸 한 곳 지정 → 거기 표시가 뜨면 진짜 속임수인지 딴짓인지 바로 앎 · 매치 1번)
//   사용자 지시 "속임수 사용쪽은 속임수 포인트 위치 리셋(속임수 포인트 위치 랜덤 재배정), 탐지 차단(1턴 동안 상대 밝혀내기 못함 ), 방어쪽은 돋보기 사용(5군데 중 한 곳은 딴짓하면 바로
//   속임수 여부 알 수 있음) 추가하고 그리고 친치로링을 빼고 블라인드 다이스로 게임 변경해 룰은 선공, 후공 정해서 주사위 2개 던져서 가린 후 동시에 결과를 확인해서 높은 수가 나오는쪽이 승리,
//   또는 같은 수가 동시에 나오면 승리야 결과가 같으면 비기는 거고 이 룰로 하면 속임수, 방어 메커니즘은 그대로 해도 돼 수정해봐"
//   정한 것: 리셋은 그 판 속임수 쓰기 전에만(표시가 뜬 옛 곳을 버리는 것 막음) · 새 곳 = 지금 곳 말고 무작위 · 리셋은 상대에게 알림 · 돋보기 = 먼저 낼 때 고르기 전 ·
//     둘 다 더블이면 큰 더블 · 내 주사위도 공개 때까지 가려짐 · 탐지 차단은 속임수 막기에 안 걸림 · 거짓말탐지기는 차단 안 됨
// 이전 VERSION: v0.25.0-web.1 — 2026-12-04 — 게임 모드 추가: 친치로링(주사위 3개 · 3번까지 굴림) · 포커(5장 드로우 · 교환 1번) — 속임수 틀(포인트·표시·딴짓·막기·밝혀내기·탐지기·생명력)은 그대로
//   사용자 지시 "친치로링, 포커도 각각 웹게임 방식으로 빠르게 구현해봐 밸런스 검증같은거 하지말고"
//   정한 것: 친치로링 속임수 = 먼저 굴린 결과가 보임 · 바꿔치기 = 엿보는 상대에게 가짜 결과(약하게 '눈 1' / 강하게 '시고로') ·
//     포커 속임수 = 먼저 낸 패 5장이 보임 · 바꿔치기 = 소매 카드 1장(공개 때 가장 좋아지게 1장 바꿈) · 나중 사람만 '다이'(그 판 비김)
// 이전 VERSION: v0.24.x-web.1 — 2026-12-03 — (3D 방 — core.js 안 바뀜)
// 이전 VERSION: v0.23.0-web.1 — 2026-12-03 — 비김 = 손에 한 종류가 0장인 사람은 카드 소비 · 손이 비면 종류별 1장씩 다시 받음(매치는 생명력으로만 끝남) ·
//   바꿔치기 = 먼저 낼 때 카드 고르기 전(막기·블러핑 제한과 같은 때 · 매치 1번) — 진짜 카드를 먼저 정하고 보여 줄 카드를 냄, 공개 때 바뀜
//   사용자 지시 "한 종류가 없고 비겼을 때는 비겨도 카드 소비하도록 해 그리고 카드 다 소비되면 다시 종류별로 1장씩 주고 그리고 내 부위도 밝혀내기로 확인된 곳 표시하고
//   바꿔치기도 블러핑 제한, 속임수 막기랑 같은 타이밍에 하도록 해 왜 따로 목록에 하는거야 수정해"
// 이전 VERSION: v0.22.0-web.1 — 2026-12-03 — 1회용 속임수도 속임수 막기에 걸림 · 먼저 낸 사람이 이긴·비긴 판은 밝혀내기 묻지 않고 넘어감(진 판만 물음) ·
//   사람이 먼저 낸 판엔 AI 가 4.5~7초 뒤에 냄(바꿔치기 틈) — 사용자 지시 "1회용 속임수도 속임수 막기에 걸리게 해 그리고 바꿔치기 내가 선택하기 전에 사용하도록 하라고 왜 안돼 그리고 밝혀내기 거짓말 탐지기도
//   스킬이랑 같은 목록에 넣어 이겼으면 물어보지 말고 그냥 넘어가고 졌으면 물어봐서 스킬창에서 쓰도록 해 그리고 밝혀내기로 정보를 얻은 곳은 표시하고 내가 임의로 표시하고 지울수도 있게해"
// 이전 VERSION: v0.21.0-web.1 — 2026-12-03 — 카드 = 각자 종류별 6장(설정) · 바꿔치기 = 상대가 고르는 동안(판에 1번) · 카드 개수 확인·포인트 옮기기 없앰 ·
//   1회용 속임수 = 그 턴만 남은 곳 중 하나에 임시 포인트(표시 · 짚히면 적중 → 무효) — 사용자 지시 아래 (2차 "아니 1회용 속임수는 남은 곳중 하나 들어가는거라고")
// 사용자 지시 2026-12-03 (v0.21.0): "바꿔치기는 카드 선택 중에 할 수 있도록 수정하고 / 카드는 각자 종류별 6개씩 가지고 있는걸로 하자 / 카드 보는 스킬은 없애자 /
//   그리고 속임수 옮기는거 없애자 / 그리고 1회용 속임수는 1턴만 동안만 5군데에 속임수 포인트가 생기는거고 그것도 똑같이 걸리면 무효야 수정해"
// 정한 것(v0.21): 바꿔치기 = 먼저 낸 사람이 '상대가 고르는 동안' 손의 다른 카드로 · 판에 1번 · 상대는 공개 때 앎 · 1회용 적중은 진짜 포인트를 들킨 것으로 치지 않음 ·
//   1회용 임시 포인트 = 진짜 포인트·이미 표시된 곳을 뺀 남은 곳 중 무작위 · 막기·들킴과 상관없이 씀(그대로) · 한쪽 손이 비면 생명력 많은 쪽
// 이전 VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력 5칸 · 2칸 걸기 · 함께 쓰는 상자 7·6·5 · 막기·블러핑 제한 · 옮기기·1회용 · 카드 개수 확인
// 이전 VERSION: v0.19.1-web.1 — 2026-12-03 — 가위바위보 9판 4선승 · 각자 손패 (이력은 CHANGELOG.md)
//
// 사용자 지시 2026-12-03 (v0.20.0): "-9판 5선승으로 하지말고 생명력 칸을 5칸(수정가능하도록)씩하고 이기면 상대 한칸 없어지게 하자 / 상대, 나 각각 딱 한번 생명력 2칸 걸기 사용할 있게하자 /
//   그리고 종류별 카드 개수가 랜덤으로 7개, 6개, 5개 중 결정되고 상대와 내가 박스에서 종류만 선택해서 쓰는걸로 변경하자 / 방어 - 속임수 사용못하게 하기 1번 - 블러핑 횟수 제한(2턴 동안 1번만 블러핑 가능하도록) /
//   공격 - 속임수 포인트 옮기기 1번 - 1회용 속임수 / 공용 - 종류별 카드 개수 확인 1번"
// 이전 지시(그대로): 먼저 내는 사람 번갈아 · 5곳 중 포인트 · 나중 사람 속임수(표시)·딴짓·시선 끌기(1번) · 표시 2곳까지 · 먼저 낸 사람 바꿔치기·밝혀내기(맞으면 무효)·거짓말탐지기(썼는지만, 1번) ·
//   비김·무효면 카드 그대로 · 포인트 들키면 속임수 못 씀 · AI 하·중·상
// 정한 것: 2칸 걸기 = 내 고르는 차례에 선언 → 그 판 진 쪽이 2칸 · 1회용 속임수 = 카드가 보이고 표시는 포인트가 아닌 곳(무작위)에 — 속임수 막기·포인트 들킴과 상관없이 씀 ·
//   포인트 옮기기 = 들킨 상태도 풀림 · 상자에 없는 종류를 고르면 '다 떨어짐'(다시 고름) · 상자가 비면 생명력 많은 쪽
// 난수: 시드 고정 mulberry32. 연구·교육용 데모 — 실제 돈과 관계없음.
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

  // ───────────────────────── 모드 (v0.24) ─────────────────────────
  const MODE_NAMES = { rps: "가위바위보", dice: "블라인드 다이스", poker: "포커" };
  const shuffle = (rng, a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng.randf() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // 블라인드 다이스 (v0.26.1): 주사위 2개를 가린 채 굴림 → 둘 다 굴리면 동시 공개 · 합이 큰 쪽이 이김 · 같으면 비김 (더블 규칙 없음)
  const BlindDice = {
    FAKE: { weak: [1, 2], strong: [6, 6] },
    eval(d) { return { rank: d[0] + d[1], name: `합 ${d[0] + d[1]}` }; },
    make(d) { return Object.assign({ dice: d.slice() }, BlindDice.eval(d)); },
    label(v) { return `${v.name} (${v.dice.join("·")})`; },
    begin_round(m) { m.ms = { rolled: [false, false] }; },
    pick_why(m, seat, arg) { return arg === "roll" ? "" : "bad_arg"; },
    apply(m, seat) {
      const d = [0, 0].map(() => 1 + Math.floor(m.rng.randf() * 6)); m.ms.rolled[seat] = true;
      m.picked[seat] = BlindDice.make(d);
      GameLog.info("ROLL", { seat, dice: d, hand: m.picked[seat].name, hidden: true });
      m._emit({ type: "roll", seat }); // 굴린 눈은 공개 때까지 가려짐 (굴린 사람도)
      return true;
    },
    swap_why(m, seat, arg) { return arg === undefined || arg === "weak" || arg === "strong" ? "" : "bad_arg"; },
    on_swap() {},
    swap_label(arg) { return arg === "weak" ? "가짜 결과: 약하게" : "가짜 결과: 강하게"; },
    info_of(m) { return m.swap_to !== -1 ? BlindDice.make(BlindDice.FAKE[m.swap_to]) : m.picked[m.first]; },
    reveal(m) {
      if (m.swap_to !== -1) {
        const f = m.first, fake = BlindDice.make(BlindDice.FAKE[m.swap_to]); m.shown = fake; m.swapped = true;
        GameLog.info("SWAP", { seat: f, event: "reveal", shown: BlindDice.label(fake), real: BlindDice.label(m.picked[f]) });
        m._emit({ type: "swap", seat: f, from_label: "가짜 " + fake.name, to_label: BlindDice.label(m.picked[f]) });
      }
      const a = m.picked[0].rank, b = m.picked[1].rank; return a === b ? 0 : a > b ? 1 : -1;
    },
    timeout_arg() { return "roll"; },
    ai_swap_arg(m) { return m.rng.randf() < 0.5 ? "weak" : "strong"; },
    // AI: 엿본 결과가 약하면(합 6 이하) 굴리기 전에 2칸 걸기 — 결과는 운이라 엿본 정보는 걸기 판단에만 쓰임
    ai_play(m, s, b, known) {
      if (known && known.rank <= 6 && m.why_not(s, "stake") === "" && b.allowed("stake") && m.rng.randf() < b.smart + 0.2) m.act_by(s, "stake");
      m.pick_by(s, "roll");
    },
    hand_str(m) { return m.ms ? `굴림 ${m.ms.rolled.map((x) => (x ? "O" : "-")).join("·")}` : "-"; },
  };

  // 포커: 52장 · 5장씩 · 교환 1번(0~5장) · 나중 사람은 '다이'(그 판 비김) 가능
  const Poker = {
    SUITS: ["♠", "♥", "♦", "♣"], CAT: ["하이카드", "원페어", "투페어", "트리플", "스트레이트", "플러시", "풀하우스", "포카드", "스트레이트 플러시"],
    rank: (c) => (c >> 2) + 2, suit: (c) => c & 3,
    card_name(c) { const r = (c >> 2) + 2; return Poker.SUITS[c & 3] + ({ 10: "10", 11: "J", 12: "Q", 13: "K", 14: "A" }[r] || String(r)); },
    // 점수 = [족보, 비교 순서 …] — 앞에서부터 큰 쪽이 이김
    score(h) {
      const rs = h.map(Poker.rank).sort((a, b) => b - a), cnt = {};
      for (const r of rs) cnt[r] = (cnt[r] || 0) + 1;
      const groups = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || b - a);
      const flush = h.every((c) => Poker.suit(c) === Poker.suit(h[0])), uniq = [...new Set(rs)];
      let st = 0; if (uniq.length === 5) { if (uniq[0] - uniq[4] === 4) st = uniq[0]; else if (uniq[0] === 14 && uniq[1] === 5) st = 5; }
      const c0 = cnt[groups[0]], c1 = groups.length > 1 ? cnt[groups[1]] : 0;
      if (st && flush) return [8, st];
      if (c0 === 4) return [7, ...groups];
      if (c0 === 3 && c1 === 2) return [6, ...groups];
      if (flush) return [5, ...rs];
      if (st) return [4, st];
      if (c0 === 3) return [3, ...groups];
      if (c0 === 2 && c1 === 2) return [2, ...groups];
      if (c0 === 2) return [1, ...groups];
      return [0, ...rs];
    },
    cmp(a, b) { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d > 0 ? 1 : -1; } return 0; },
    hand_name(h) { return Poker.CAT[Poker.score(h)[0]]; },
    label(v) { return v.fold ? "다이" : `${v.cards.map(Poker.card_name).join(" ")} = ${Poker.hand_name(v.cards)}`; },
    begin_round(m) {
      const deck = shuffle(m.rng, Array.from({ length: 52 }, (_, i) => i));
      m.ms = { deck, hand: [deck.splice(0, 5), deck.splice(0, 5)], sleeve: [-1, -1], drawn: [-1, -1] };
    },
    pick_why(m, seat, arg) {
      if (arg === "fold") return seat === m.second ? "" : "fold_second_only";
      if (!Array.isArray(arg) || arg.length > 5 || new Set(arg).size !== arg.length || arg.some((i) => !(Number.isInteger(i) && i >= 0 && i < 5))) return "bad_arg";
      return "";
    },
    apply(m, seat, arg) {
      if (arg === "fold") { m.picked[seat] = { fold: true, cards: m.ms.hand[seat].slice() }; GameLog.info("DRAW", { seat, fold: true }); m._emit({ type: "draw", seat, fold: true }); return true; }
      for (const i of arg) m.ms.hand[seat][i] = m.ms.deck.pop();
      m.ms.drawn[seat] = arg.length;
      GameLog.info("DRAW", { seat, n: arg.length, hand: Poker.label({ cards: m.ms.hand[seat] }) });
      m._emit({ type: "draw", seat, n: arg.length });
      m.picked[seat] = { cards: m.ms.hand[seat].slice() }; return true;
    },
    swap_why(m, seat, arg) { return arg === undefined || arg === "sleeve" ? "" : "bad_arg"; },
    on_swap(m, seat) { m.ms.sleeve[seat] = m.ms.deck.pop(); },
    swap_label(arg, m, seat) { return "소매 카드 " + Poker.card_name(m.ms.sleeve[seat]); },
    info_of(m) { return { cards: m.picked[m.first].cards.slice() }; },
    // 소매 카드: 공개 때 패의 한 장과 바꿔 가장 좋아지면 바꿈 (안 좋아지면 그대로)
    best_with(cards, extra) {
      let best = cards, bs = Poker.score(cards);
      for (let i = 0; i < 5; i++) { const t = cards.slice(); t[i] = extra; const sc = Poker.score(t); if (Poker.cmp(sc, bs) > 0) { best = t; bs = sc; } }
      return best;
    },
    reveal(m) {
      const f = m.first, sl = m.ms.sleeve[f];
      if (sl >= 0 && !m.picked[f].fold) {
        const before = m.picked[f].cards, after = Poker.best_with(before, sl);
        if (after !== before) {
          m.shown = { cards: before }; m.picked[f] = { cards: after }; m.swapped = true;
          GameLog.info("SWAP", { seat: f, event: "reveal", shown: Poker.label(m.shown), real: Poker.label(m.picked[f]), sleeve: Poker.card_name(sl) });
          m._emit({ type: "swap", seat: f, from_label: Poker.label(m.shown), to_label: Poker.label(m.picked[f]) });
        } else GameLog.info("SWAP", { seat: f, event: "reveal_unused", sleeve: Poker.card_name(sl) });
      }
      if (m.picked[0].fold || m.picked[1].fold) return 0;
      return Poker.cmp(Poker.score(m.picked[0].cards), Poker.score(m.picked[1].cards));
    },
    timeout_arg() { return []; },
    ai_swap_arg() { return "sleeve"; },
    // 바꿀 카드: 스트레이트 이상 그대로 · 같은 무늬 4장이면 남은 1장 · 짝이 있으면 짝 없는 카드 · 아니면 낮은 3장
    ai_discard(h) {
      const sc = Poker.score(h); if (sc[0] >= 4) return [];
      const idx = [0, 1, 2, 3, 4], sc4 = [0, 0, 0, 0]; for (const c of h) sc4[Poker.suit(c)] += 1;
      const fs = sc4.findIndex((n) => n === 4); if (fs >= 0 && sc[0] < 2) return idx.filter((i) => Poker.suit(h[i]) !== fs);
      const cnt = {}; for (const c of h) cnt[Poker.rank(c)] = (cnt[Poker.rank(c)] || 0) + 1;
      if (sc[0] >= 1) return idx.filter((i) => cnt[Poker.rank(h[i])] === 1);
      return idx.sort((a, b) => Poker.rank(h[a]) - Poker.rank(h[b])).slice(0, 3);
    },
    ai_play(m, s, b, known) {
      const h = m.ms.hand[s], r = m.rng.randf();
      if (s === m.second && known && !known.fold) {
        const ks = Poker.score(known.cards), own = Poker.score(h);
        if (Poker.cmp(own, ks) >= 0) { m.pick_by(s, []); return; }
        if (ks[0] >= 2 && own[0] < ks[0]) { m.pick_by(s, "fold"); return; } // 엿본 패가 투페어 이상이고 내 족보가 낮으면 다이
      } else if (s === m.second && Poker.score(h)[0] === 0 && r < 0.15) { m.pick_by(s, "fold"); return; }
      m.pick_by(s, Poker.ai_discard(h));
    },
    hand_str(m) { return m.ms ? m.ms.hand.map((h) => h.map(Poker.card_name).join(" ")).join(" | ") : "-"; },
  };
  const MODES = { dice: BlindDice, poker: Poker };

  const clampf = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const SPOT_NAMES_ALL = ["물건", "가슴", "왼쪽 소매", "오른쪽 소매", "모자", "허리", "신발"];
  const CheatRules = {
    CONFIG: { mode: "rps", per_type: 6, hp: 5, spots: 5, ai_level: "mid", swap_limit: 0, expose_limit: 0 },
    MAX_MARKS: 2, TURN_SECONDS: 30.0, BLUFF_LIMIT_TURNS: 2,
    SPOT_NAMES_ALL, LEVELS: { low: "하", mid: "중", high: "상" },
    // 한 번씩 쓰는 도구 (매치 동안) — 쪽: first 먼저 내는 사람(방어) · second 나중 사람(공격) · any 둘 다(자기 고르는 차례)
    ONCE: { attention: "second", oneshot: "second", reset: "second", expose_block: "second", block: "first", bluff_limit: "first", swap: "first", magnify: "first", detector: "first", stake: "any" },
    NAMES: { cheat: "속임수", bluff: "딴짓", attention: "시선 끌기", oneshot: "1회용 속임수", block: "속임수 막기", bluff_limit: "블러핑 제한",
      swap: "바꿔치기", expose: "밝혀내기", detector: "거짓말탐지기", stake: "생명력 2칸 걸기",
      reset: "포인트 리셋", expose_block: "탐지 차단", magnify: "돋보기" },
    normalize(cfg) {
      const d = CheatRules.CONFIG, c = Object.assign({}, d, cfg || {});
      return { mode: MODE_NAMES[c.mode] ? c.mode : "rps", per_type: Math.round(clampf(Number(c.per_type) || d.per_type, 1, 30)), hp: Math.round(clampf(Number(c.hp) || d.hp, 1, 20)), spots: Math.round(clampf(Number(c.spots) || d.spots, 2, SPOT_NAMES_ALL.length)),
        ai_level: CheatRules.LEVELS[c.ai_level] ? c.ai_level : d.ai_level, swap_limit: Math.max(0, Math.round(Number(c.swap_limit) || 0)), expose_limit: Math.max(0, Math.round(Number(c.expose_limit) || 0)) };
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
  const LEVEL_AI = {
    low: { cheat: 0.25, bluff: 0.15, attention: 0.2, swap: 0.25, expose: 0.35, detector: 0.15, smart: 0.0, memory: false, tools: 0.15 },
    mid: { cheat: 0.45, bluff: 0.45, attention: 0.5, swap: 0.55, expose: 0.6, detector: 0.4, smart: 0.5, memory: false, tools: 0.35 },
    high: { cheat: 0.6, bluff: 0.75, attention: 0.9, swap: 0.85, expose: 0.85, detector: 0.65, smart: 0.9, memory: true, tools: 0.6 },
  };
  class AiBrain {
    constructor(level = "mid") { this.allow = {}; this.configure(level); }
    configure(level) { this.level = LEVEL_AI[level] ? level : "mid"; Object.assign(this, LEVEL_AI[this.level]); this.display_name = "AI-" + CheatRules.LEVELS[this.level]; this.hits = {}; }
    allowed(key) { return this.allow[key] !== false; }
    set_allowed(key, on) { this.allow[key] = !!on; GameLog.info("AI", { event: "allow", key, on: !!on }); }
    // 카드 고르기 — 늘 난수 둘. avail = 내 손에 있는 종류 · opp = 상대 손 장수(보임)
    choose(rng, avail, known, opp) {
      const r1 = rng.randf(), r2 = rng.randf();
      if (known !== undefined && known >= 0) { const w = RPS.beats(known); if (avail.includes(w)) return w; if (avail.includes(known)) return known; }
      // 상대 손이 2장 넘게 치우쳤을 때만 그 종류를 노림 (치우침이 작으면 무작위 — 같은 AI 끼리 비김만 이어지지 않게, v0.23)
      if (r1 < this.smart && opp && Math.max(...opp) - Math.min(...opp) >= 2) { let most = 0; for (const c of RPS.CARDS) if (opp[c] > opp[most]) most = c; const w = RPS.beats(most); if (avail.includes(w)) return w; }
      return avail[Math.min(avail.length - 1, Math.floor(r2 * avail.length))];
    }
    tool(rng, key, w = 1) { const r = rng.randf(); return this.allowed(key) && r < this.tools * w; }
    second_plan(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf(), r4 = rng.randf();
      const plan = { cheat: "", bluffs: [] };
      if (ctx.can_attention && this.allowed("attention") && ctx.important && r3 < this.attention) plan.cheat = "attention";
      else if (ctx.can_oneshot && this.allowed("oneshot") && ctx.important && r3 < this.tools) plan.cheat = "oneshot";
      else if (ctx.can_cheat && this.allowed("cheat") && r1 < this.cheat) plan.cheat = "cheat";
      const room = CheatRules.MAX_MARKS - (plan.cheat === "cheat" || plan.cheat === "oneshot" ? 1 : 0);
      if (ctx.can_bluff && this.allowed("bluff") && r2 < this.bluff && room > 0) plan.bluffs.push(pick({ randf: () => r4 }, ctx.free_spots));
      return plan;
    }
    decide_judge(rng, ctx) {
      const r1 = rng.randf(), r2 = rng.randf(), r3 = rng.randf();
      if (ctx.known === false || ctx.marks.length === 0 && !ctx.can_detector) return "pass";
      const lost = ctx.result_for_me < 0;
      if (ctx.known === undefined && ctx.can_detector && this.allowed("detector") && r1 < this.detector * (lost ? 1 : 0.4)) return "detector";
      if (!ctx.marks.length || !ctx.can_expose || !this.allowed("expose")) return "pass";
      if (!lost && ctx.known !== true) return "pass";
      if (ctx.known !== true && r2 >= this.expose) return "pass";
      if (this.memory) { const hit = ctx.marks.find((sp) => this.hits[sp]); if (hit !== undefined) return "spot:" + hit; }
      return "spot:" + ctx.marks[Math.min(ctx.marks.length - 1, Math.floor(r3 * ctx.marks.length))];
    }
  }

  // ───────────────────────── 매치 ─────────────────────────
  const SIM_DT = 0.05, AUTO_GUARD = 500000;
  const Phase = { IDLE: 0, FIRST_PICK: 1, SECOND_PICK: 2, SWAP_ASK: 3 /* v0.21 부터 안 씀 */, REVEALED: 4, MATCH_OVER: 5 };
  const STAT_KEYS = ["resets", "expose_blocks", "magnifies", "magnify_hits", "cheats", "oneshots", "attentions", "bluffs", "blocks", "bluff_limits", "stakes", "info", "swaps", "exposes", "expose_hits", "detectors", "refills", "voids", "wins", "draws"];

  class GambleMatch {
    constructor() {
      this.rng = makeRng(0); this.seed_value = 0; this.brains = [null, null];
      this.cfg = CheatRules.normalize({}); this.mode = "rps"; this.ms = null;
      this.hands = [[0, 0, 0], [0, 0, 0]]; this.point = [0, 0]; this.spot_names = [];
      this.hp = [0, 0]; this.round_index = -1; this.first = 0; this.second = 1; this.start_first = 0; this.round_count = 0;
      this.phase = Phase.IDLE; this.winner = -1; this.end_reason = ""; this.t = 0; this.time_limit = false;
      this.left = {}; for (const k of Object.keys(CheatRules.ONCE)) this.left[k] = [1, 1];
      this.point_found = [false, false]; this.swap_used = [0, 0]; this.expose_used = [0, 0];
      this.bluff_limit = [null, null];          // 자리마다 '블러핑 제한' 당함: { until_turn, used }
      this.plan = [{}, {}]; this.events = []; this._cursor = 0;
      this.stats = {}; for (const k of STAT_KEYS) this.stats[k] = [0, 0];
      this._reset_round();
    }
    _reset_round() {
      this.picked = [-1, -1]; this.revealed = false; this.swapped = false; this.swap_to = -1; this.shown = -1;
      this.marks = []; this.mark_t = {};
      this.cheated = false; this.cheat_way = ""; this.info = -1;
      this.blocked = false; this.stake_by = -1;
      this.expose_blocked = false; this.magnify = null; // 탐지 차단 · 돋보기 {spot, by, saw} (v0.26 — 판마다)
      this.ask = false; this.detector_said = null; this.void_next = false; this.result = 0;
    }
    setup(seed, brain0, brain1, cfg) {
      if (!brain1) throw new Error("자리 1 은 AI 여야 함");
      this.seed_value = seed; this.rng = makeRng(seed); this.brains = [brain0, brain1];
      this.cfg = CheatRules.normalize(cfg); this.mode = this.cfg.mode; this.ms = null;
      this.spot_names = SPOT_NAMES_ALL.slice(0, this.cfg.spots);
      this.hands = [[0, 0, 0], [0, 0, 0]].map(() => [this.cfg.per_type, this.cfg.per_type, this.cfg.per_type]);
      for (let s = 0; s < 2; s++) this.point[s] = Math.floor(this.rng.randf() * this.cfg.spots);
      this.hp = [this.cfg.hp, this.cfg.hp];
      this.start_first = this.rng.randf() < 0.5 ? 0 : 1;
      GameLog.info("MATCH", { event: "setup", seed, seat0: this._name(0), seat1: this._name(1), cfg: this.cfg, hands: this._hand_str(), start_first: this.start_first, point0: this.spot_names[this.point[0]], point1: this.spot_names[this.point[1]] });
    }
    start() { this._begin_round(); }
    is_over() { return this.phase === Phase.MATCH_OVER; }
    pop_events() { const out = this.events.slice(this._cursor); this._cursor = this.events.length; return out; }
    cards_left(s) { return this.hands[s][0] + this.hands[s][1] + this.hands[s][2]; }
    // 내 손에 있는 그 종류 장수 (낸 카드는 판이 끝나 승부가 나야 빠짐)
    avail(c, s = this.actor()) { return s >= 0 ? this.hands[s][c] : 0; }
    actor() { return this.phase === Phase.FIRST_PICK ? this.first : this.phase === Phase.SECOND_PICK ? this.second : -1; }
    set_time_limit(on) { this.time_limit = !!on; return { ok: true }; }
    time_left() { return this.time_limit ? Math.max(CheatRules.TURN_SECONDS - this.t, 0) : Infinity; }
    can_expose(s = this.first) { return this.cfg.expose_limit === 0 || this.expose_used[s] < this.cfg.expose_limit; }
    // 블러핑 제한: 당한 사람이 '나중에 내는' 차례 2번 동안 딴짓 합쳐 1번
    bluffs_allowed(s) { const b = this.bluff_limit[s]; return b ? Math.max(0, 1 - b.used) : CheatRules.MAX_MARKS; }

    tick(dt) {
      if (this.phase !== Phase.FIRST_PICK && this.phase !== Phase.SECOND_PICK) return;
      this.t += dt;
      const a = this.actor();
      if (this.brains[a]) this._ai_tick(a);
      else if (this.time_limit && this.t >= CheatRules.TURN_SECONDS) { const c = this.mode === "rps" ? RPS.CARDS.find((x) => this.hands[a][x] > 0) : MODES[this.mode].timeout_arg(this, a); this._emit({ type: "timeout", seat: a }); this.pick_by(a, c); }
    }

    why_not(seat, action, arg) {
      const myPick = seat === this.actor() && (this.phase === Phase.FIRST_PICK || this.phase === Phase.SECOND_PICK) && this.picked[seat] === -1;
      switch (action) {
        case "pick":
          if (!myPick) return "not_your_turn";
          if (this.mode !== "rps") return MODES[this.mode].pick_why(this, seat, arg);
          if (!(this.hands[seat][arg] > 0)) return "empty";
          if (seat === this.first && arg === this.swap_to) return "same_as_swap";
          return "";
        case "stake":
          if (!myPick) return "my_pick_only";
          if (this.left[action][seat] <= 0) return "no_uses";
          if (action === "stake" && this.stake_by >= 0) return "done";
          return "";
        case "block": case "bluff_limit":
          if (seat !== this.first || this.phase !== Phase.FIRST_PICK || this.picked[seat] !== -1) return "first_pick_only";
          if (this.left[action][seat] <= 0) return "no_uses";
          if (action === "block" && this.blocked) return "done";
          return "";
        case "cheat": case "attention": case "oneshot": case "bluff":
          if (seat !== this.second) return "not_second";
          if (this.phase !== Phase.SECOND_PICK || this.picked[seat] !== -1) return "second_pick_only";
          if (action !== "bluff" && this.cheated) return "done";
          if (action !== "bluff" && this.blocked) return "blocked"; // 1회용도 막기에 걸림 (v0.22)
          if ((action === "cheat" || action === "attention") && this.point_found[seat]) return "point_found";
          if ((action === "attention" || action === "oneshot") && this.left[action][seat] <= 0) return "no_uses";
          if (action === "cheat" && this.marks.length >= CheatRules.MAX_MARKS && !this.marks.includes(this.point[seat])) return "marks_full";
          if (action === "oneshot" && this.marks.length >= Math.min(CheatRules.MAX_MARKS, this.cfg.spots)) return "marks_full";
          if (action === "bluff") {
            if (this.bluffs_done >= this.bluffs_allowed(seat)) return "bluff_limited";
            if (arg === undefined) return this.marks.length >= CheatRules.MAX_MARKS ? "marks_full" : "";
            if (!(arg >= 0 && arg < this.cfg.spots)) return "bad_spot";
            if (arg === this.point[seat]) return "point_here";
            if (this.marks.includes(arg)) return "done";
            if (this.marks.length >= CheatRules.MAX_MARKS) return "marks_full";
          }
          return "";
        case "reset": case "expose_block": // 공격 쪽 (v0.26) · 매치 1번 · 리셋은 그 판 속임수 쓰기 전에만
          if (seat !== this.second) return "not_second";
          if (this.phase !== Phase.SECOND_PICK || this.picked[seat] !== -1) return "second_pick_only";
          if (this.left[action][seat] <= 0) return "no_uses";
          if (action === "reset" && this.cheated) return "after_cheat";
          if (action === "expose_block" && this.expose_blocked) return "done";
          return "";
        case "magnify": // 방어 쪽 (v0.26) · 먼저 낼 때 고르기 전 · arg = 상대 몸의 곳
          if (seat !== this.first || this.phase !== Phase.FIRST_PICK || this.picked[seat] !== -1) return "first_pick_only";
          if (this.left.magnify[seat] <= 0) return "no_uses";
          if (this.magnify) return "done";
          if (arg !== undefined && !(Number.isInteger(arg) && arg >= 0 && arg < this.cfg.spots)) return "bad_spot";
          return "";
        case "swap": // 먼저 낼 때 카드 고르기 전 (막기·블러핑 제한과 같은 때) · 매치 1번 · arg = 진짜로 낼 카드
          if (seat !== this.first || this.phase !== Phase.FIRST_PICK || this.picked[seat] !== -1) return "first_pick_only";
          if (this.left.swap[seat] <= 0) return "no_uses";
          if (this.swap_to !== -1) return "done";
          if (this.mode !== "rps") return MODES[this.mode].swap_why(this, seat, arg);
          if (arg === undefined) return this._avail_list(seat).length >= 2 ? "" : "one_type";
          if (!(arg >= 0 && arg < 3) || !(this.hands[seat][arg] > 0)) return "empty";
          if (this._avail_list(seat).length < 2) return "one_type"; // 보여 줄 다른 카드가 있어야 함
          return "";
        case "judge":
          if (seat !== this.first || !this.ask) return "after_result";
          if (arg === "pass") return "";
          if (arg === "detector") return this.left.detector[seat] > 0 && this.detector_said === null ? "" : "no_uses";
          if (typeof arg === "string" && arg.startsWith("spot:")) { const sp = Number(arg.slice(5)); if (this.expose_blocked) return "expose_blocked"; if (!this.marks.includes(sp)) return "not_marked"; if (!this.can_expose(seat)) return "no_uses"; return ""; }
          return "unknown=" + arg;
        default: return "unknown_action=" + action;
      }
    }

    pick(card) { return this.pick_by(0, card); }
    act(kind, arg) { return this.act_by(0, kind, arg); }
    swap(card) { return this.swap_by(0, card); }
    judge(choice) { return this.judge_by(0, choice, "manual"); }

    pick_by(seat, card) {
      const w = this.why_not(seat, "pick", card);
      if (w) { if (w === "empty") this._emit({ type: "empty", seat, card }); return this._refuse("pick", seat, w); }
      if (this.mode !== "rps") { if (!MODES[this.mode].apply(this, seat, card)) return { ok: true, partial: true }; }
      else this.picked[seat] = card;
      GameLog.info("PICK", { seat, role: seat === this.first ? "first" : "second", card: this.label(this.picked[seat]), cheated: this.cheated, marks: this.marks.map((m) => this.spot_names[m]), stake: this.stake_by, blocked: this.blocked });
      this._emit({ type: "pick", seat });
      if (this.phase === Phase.FIRST_PICK) this._start_phase(Phase.SECOND_PICK); else this._reveal();
      return { ok: true };
    }
    act_by(seat, kind, arg) {
      const w = this.why_not(seat, kind, arg);
      if (w) return this._refuse(kind, seat, w);
      const N = CheatRules.NAMES;
      switch (kind) {
        case "stake": this.left.stake[seat] -= 1; this.stake_by = seat; this.stats.stakes[seat] += 1; GameLog.info("TOOL", { seat, kind, round: this.round_index + 1 }); this._emit({ type: "stake", seat }); return { ok: true };
        case "block": this.left.block[seat] -= 1; this.blocked = true; this.stats.blocks[seat] += 1; GameLog.info("TOOL", { seat, kind }); this._emit({ type: "block", seat }); return { ok: true };
        case "bluff_limit": this.left.bluff_limit[seat] -= 1; this.bluff_limit[1 - seat] = { turns: 1, used: 0 }; this.stats.bluff_limits[seat] += 1;
          GameLog.info("TOOL", { seat, kind, turns: CheatRules.BLUFF_LIMIT_TURNS, target: 1 - seat }); this._emit({ type: "bluff_limit", seat }); return { ok: true };
        case "reset": { // 내 포인트를 지금 곳 말고 무작위로 · 들킴 풀림 · 상대 AI 기억도 지움
          const old = this.point[seat], free = []; for (let i = 0; i < this.cfg.spots; i++) if (i !== old) free.push(i);
          this.point[seat] = pick(this.rng, free); this.left.reset[seat] -= 1; this.stats.resets[seat] += 1;
          const was_found = this.point_found[seat]; this.point_found[seat] = false; if (this.brains[1 - seat]) this.brains[1 - seat].hits = {};
          GameLog.info("TOOL", { seat, kind, from: this.spot_names[old], to: this.spot_names[this.point[seat]], was_found });
          this._emit({ type: "reset", seat, was_found }); return { ok: true };
        }
        case "expose_block": this.left.expose_block[seat] -= 1; this.expose_blocked = true; this.stats.expose_blocks[seat] += 1;
          GameLog.info("TOOL", { seat, kind, round: this.round_index + 1 }); this._emit({ type: "expose_block", seat }); return { ok: true };
        case "magnify": {
          const sp = arg === undefined ? Math.floor(this.rng.randf() * this.cfg.spots) : arg;
          this.left.magnify[seat] -= 1; this.magnify = { spot: sp, by: seat, saw: null }; this.stats.magnifies[seat] += 1;
          GameLog.info("TOOL", { seat, kind, spot: this.spot_names[sp] }); this._emit({ type: "magnify", seat, spot: sp }); return { ok: true, spot: sp };
        }
        case "bluff": this._mark(seat, arg, "bluff"); this.bluffs_done += 1; this.stats.bluffs[seat] += 1;
          if (this.bluff_limit[seat]) this.bluff_limit[seat].used += 1; return { ok: true, spot: arg };
      }
      this.cheated = true; this.cheat_way = kind; this.info = this.mode === "rps" ? this.picked[this.first] : MODES[this.mode].info_of(this); this.stats.info[seat] += 1;
      if (kind === "attention") { this.left.attention[seat] -= 1; this.stats.attentions[seat] += 1; }
      else if (kind === "oneshot") {
        this.left.oneshot[seat] -= 1; this.stats.oneshots[seat] += 1;
        // 이 턴만: 남은 곳(진짜 포인트·표시된 곳 말고) 중 하나에 임시 포인트 + 표시 — 그곳을 짚히면 적중(무효)
        const free = []; for (let i = 0; i < this.cfg.spots; i++) if (i !== this.point[seat] && !this.marks.includes(i)) free.push(i);
        this.oneshot_spot = free.length ? pick(this.rng, free) : this.point[seat];
        this._mark(seat, this.oneshot_spot, "oneshot");
      } else { this._mark(seat, this.point[seat], "cheat"); this.stats.cheats[seat] += 1; }
      GameLog.info("CHEAT", { seat, way: kind, saw: this.label(this.info), point: this.spot_names[this.point[seat]], marks: this.marks.map((m) => this.spot_names[m]) });
      this._emit({ type: "cheat", seat, way: kind, card: this.info });
      return { ok: true, card: this.info };
    }
    _mark(seat, spot, why) {
      if (!this.marks.includes(spot)) this.marks.push(spot);
      this.mark_t[spot] = this.t;
      GameLog.info("MARK", { seat, spot: this.spot_names[spot], why, marks: this.marks.length });
      this._emit({ type: "mark", seat, spot });
      // 돋보기: 지정한 곳에 표시가 뜨면 진짜 속임수(포인트·1회용 임시 포인트)인지 딴짓인지 바로 앎
      const mg = this.magnify;
      if (mg && mg.by !== seat && mg.spot === spot && !mg.saw) {
        mg.saw = why; this.stats.magnify_hits[mg.by] += 1;
        GameLog.info("MAGNIFY", { by: mg.by, spot: this.spot_names[spot], saw: why, real: why !== "bluff" });
        this._emit({ type: "magnify_hit", by: mg.by, spot, real: why !== "bluff", why });
      }
    }
    // 바꿔치기 걸기: 진짜로 낼 카드를 정함 → 다음에 고르는 카드는 '보여 줄 카드'(상대 속임수엔 이것이 보임) → 공개 때 진짜 카드로
    swap_by(seat, card) {
      const w = this.why_not(seat, "swap", card);
      if (w) return this._refuse("swap", seat, w);
      if (this.mode !== "rps" && card === undefined) card = this.mode === "poker" ? "sleeve" : "weak";
      this.swap_to = card; this.left.swap[seat] -= 1; this.swap_used[seat] += 1; this.stats.swaps[seat] += 1;
      if (this.mode !== "rps") MODES[this.mode].on_swap(this, seat);
      GameLog.info("SWAP", { seat, event: "set", real: this.mode === "rps" ? CARD_NAMES[card] : MODES[this.mode].swap_label(card, this, seat) });
      this._emit({ type: "swap_set", seat, to: card });
      return { ok: true };
    }
    judge_by(seat, choice, how) {
      const w = this.why_not(seat, "judge", choice);
      if (w) return this._refuse("judge", seat, w);
      const s = this.second;
      if (choice === "detector") {
        this.left.detector[seat] -= 1; this.detector_said = this.cheated; this.stats.detectors[seat] += 1;
        GameLog.info("DETECTOR", { by: seat, how, cheated: this.cheated });
        this._emit({ type: "detector", by: seat, cheated: this.cheated });
        if (this.brains[seat]) this._ai_judge(seat);
        return { ok: true, cheated: this.cheated };
      }
      this.ask = false;
      if (choice === "pass") { this._emit({ type: "judge_pass", by: seat }); this._settle("pass"); return { ok: true }; }
      const sp = Number(choice.slice(5)), temp = sp === this.oneshot_spot, hit = temp || sp === this.point[s]; // 1회용 임시 포인트도 적중
      this.expose_used[seat] += 1; this.stats.exposes[seat] += 1; if (hit) this.stats.expose_hits[seat] += 1;
      if (this.brains[seat] && hit && !temp) this.brains[seat].hits[sp] = true;
      GameLog.info("EXPOSE", { by: seat, how, spot: this.spot_names[sp], hit, temp, point: this.spot_names[this.point[s]] });
      this._emit({ type: "expose", by: seat, spot: sp, hit, temp });
      if (hit) { this.stats.voids[s] += 1; this.void_next = true; if (!temp) this.point_found[s] = true; this._emit({ type: "round_void", spot: sp }); }
      else this._settle("miss");
      return { ok: true, hit };
    }

    _begin_round(replay = false) {
      this.round_count += 1;
      if (this.round_count > 80) { this._finish_by_hp(); return; }
      if (!replay) this.round_index += 1;
      this.first = (this.round_index + this.start_first) % 2; this.second = 1 - this.first;
      this._reset_round(); this.bluffs_done = 0; this.oneshot_spot = -1;
      if (this.mode !== "rps") MODES[this.mode].begin_round(this);
      const bl = this.bluff_limit[this.second];
      if (bl) { bl.turns += 1; if (bl.turns > CheatRules.BLUFF_LIMIT_TURNS) { this.bluff_limit[this.second] = null; GameLog.info("TOOL", { event: "bluff_limit_end", seat: this.second }); } }
      GameLog.info("ROUND", { event: "start", mode: this.mode, round: this.round_index + 1, first: this.first, replay, hp: this.hp, hands: this._hand_str() });
      this._emit({ type: "round_start", first: this.first, replay });
      this._start_phase(Phase.FIRST_PICK);
    }
    next() {
      if (this.phase !== Phase.REVEALED || this.ask) return this._refuse("next", -1, this.ask ? "asking" : "phase");
      this._begin_round(this.void_next);
      return { ok: true };
    }
    _start_phase(ph) {
      this.phase = ph; this.t = 0;
      this._emit({ type: "phase", phase: ph, actor: this.actor() });
      const a = this.actor();
      this.plan[a] = this.brains[a] ? this._make_plan(a, ph) : {};
    }
    _avail_list(s) { return RPS.CARDS.filter((c) => this.hands[s][c] > 0); }
    _make_plan(s, ph) {
      const b = this.brains[s], low = this.hp[0] <= 2 || this.hp[1] <= 2;
      if (ph === Phase.FIRST_PICK) {
        return { at: this.rng.randf_range(1.0, 3.0), stake: this.left.stake[s] > 0 && b.tool(this.rng, "stake", low ? 1.5 : 0.3),
          block: this.left.block[s] > 0 && b.tool(this.rng, "block", low ? 1.5 : 0.4), bluff_limit: this.left.bluff_limit[s] > 0 && b.tool(this.rng, "bluff_limit", 0.5),
          swap: this.left.swap[s] > 0 && b.tool(this.rng, "swap", low ? 1.5 : 0.4),
          magnify: this.left.magnify[s] > 0 && b.tool(this.rng, "magnify", low ? 1.5 : 0.5) };
      }
      const free = []; for (let i = 0; i < this.cfg.spots; i++) if (i !== this.point[s]) free.push(i);
      // 리셋 (v0.26): 포인트가 들켰으면 먼저 리셋해서 다시 속임수를 쓸 수 있게
      const will_reset = this.left.reset[s] > 0 && b.tool(this.rng, "reset", this.point_found[s] ? 2.5 : 0.1);
      const wc = this.why_not(s, "cheat");
      const p = b.second_plan(this.rng, { can_cheat: wc === "" || (will_reset && wc === "point_found"), can_attention: this.why_not(s, "attention") === "", can_oneshot: this.why_not(s, "oneshot") === "",
        can_bluff: this.bluffs_allowed(s) > 0, important: low, free_spots: free });
      const steps = [];
      if (this.left.stake[s] > 0 && b.tool(this.rng, "stake", low ? 1.2 : 0.2)) steps.push(["stake"]);
      if (will_reset) steps.push(["reset"]);
      if (p.cheat) steps.push([p.cheat]); for (const sp of p.bluffs) steps.push(["bluff", sp]);
      if ((p.cheat === "cheat" || p.cheat === "oneshot") && this.left.expose_block[s] > 0 && b.tool(this.rng, "expose_block", low ? 2 : 0.6)) steps.push(["expose_block"]);
      const at = this.rng.randf_range(2.0, 4.0);
      return { at, steps: steps.map((st, i) => ({ st, time: 0.3 + (at - 0.6) * (i + 1) / (steps.length + 1) })), i: 0 };
    }
    _ai_tick(s) {
      const p = this.plan[s], b = this.brains[s];
      if (this.phase === Phase.FIRST_PICK) {
        if (this.t >= p.at) {
          for (const k of ["stake", "block", "bluff_limit", "magnify"]) if (p[k] && this.why_not(s, k) === "") this.act_by(s, k);
          if (this.mode !== "rps") { const M = MODES[this.mode]; if (p.swap && this.why_not(s, "swap") === "") this.swap_by(s, M.ai_swap_arg(this, s)); M.ai_play(this, s, b, undefined); return; }
          const av = this._avail_list(s);
          if (p.swap && this.why_not(s, "swap") === "") { const real = b.choose(this.rng, av, undefined, this.hands[1 - s]); this.swap_by(s, real); this.pick_by(s, pick(this.rng, av.filter((c) => c !== real))); }
          else this.pick_by(s, b.choose(this.rng, av, undefined, this.hands[1 - s]));
        }
        return;
      }
      while (p.steps && p.i < p.steps.length && this.t >= p.steps[p.i].time) { const [k, arg] = p.steps[p.i++].st; if (this.why_not(s, k, arg) === "") this.act_by(s, k, arg); }
      if (this.t >= p.at && this.mode !== "rps") MODES[this.mode].ai_play(this, s, b, this.cheated ? this.info : undefined);
      else if (this.t >= p.at) this.pick_by(s, b.choose(this.rng, this._avail_list(s), this.cheated ? this.info : undefined, this.hands[1 - s]));
    }
    _reveal() {
      let res;
      if (this.mode !== "rps") res = MODES[this.mode].reveal(this);
      else if (this.swap_to >= 0) { // 미리 건 바꿔치기: 보여 준 카드 → 진짜 카드
        const f = this.first, from = this.picked[f]; this.shown = from; this.picked[f] = this.swap_to; this.swapped = true;
        GameLog.info("SWAP", { seat: f, event: "reveal", shown: CARD_NAMES[from], real: CARD_NAMES[this.swap_to], opp_saw: this.info >= 0 ? CARD_NAMES[this.info] : "-" });
        this._emit({ type: "swap", seat: f, from, to: this.swap_to });
      }
      if (this.mode === "rps") res = RPS.resolve(this.picked[0], this.picked[1]);
      this.phase = Phase.REVEALED; this.revealed = true; this.result = res;
      GameLog.info("REVEAL", { round: this.round_index + 1, mode: this.mode, card0: this.label(this.picked[0]), card1: this.label(this.picked[1]), result: res, cheated: this.cheated, swapped: this.swapped, stake: this.stake_by });
      this._emit({ type: "reveal", cards: this.picked.slice(), result: res, swapped: this.swapped });
      // 먼저 낸 사람이 졌을 때만 밝혀내기·탐지기를 물음 — 이기거나 비기면 그냥 넘어감
      const forFirst = this.first === 0 ? res : -res;
      if (forFirst >= 0) { GameLog.info("JUDGE", { event: "skip", first: this.first, result_for_first: forFirst }); this._settle(forFirst > 0 ? "first_won" : "draw"); return; }
      this.ask = true;
      this._emit({ type: "judge_ask", first: this.first });
      if (this.brains[this.first]) this._ai_judge(this.first);
    }
    _ai_judge(f) {
      const mg = this.magnify; // 돋보기로 진짜 속임수를 봤으면 그곳을 바로 짚음 · 딴짓이면 그곳은 뺌
      if (mg && mg.by === f && mg.saw && mg.saw !== "bluff" && this.brains[f].allowed("expose") && this.why_not(f, "judge", "spot:" + mg.spot) === "") { this.judge_by(f, "spot:" + mg.spot, "ai_magnify"); return; }
      for (let g = 0; g < 3 && this.ask; g++) {
        const c = this.brains[f].decide_judge(this.rng, { marks: this.marks.filter((sp) => !(mg && mg.by === f && mg.saw === "bluff" && mg.spot === sp)), can_detector: this.left.detector[f] > 0 && this.detector_said === null, can_expose: this.can_expose(f) && !this.expose_blocked,
          known: this.detector_said === null ? undefined : this.detector_said, result_for_me: f === 0 ? this.result : -this.result });
        this.judge_by(f, this.why_not(f, "judge", c) === "" ? c : "pass", "ai");
      }
    }
    // 결과 확정: 진 쪽 생명력 −1 (2칸 걸기면 −2) · 승부가 나면 둘 다 카드 소비 · 비기면 손에 0장인 종류가 있는 사람만 소비 · 손이 비면 종류별 1장씩
    _settle(why) {
      const res = this.result, spent = [false, false];
      if (this.mode === "rps") for (let s = 0; s < 2; s++) if (res !== 0 || this.hands[s].some((n) => n === 0)) { this.hands[s][this.picked[s]] -= 1; spent[s] = true; }
      let dmg = 0, loser = -1;
      if (res === 0) this.stats.draws[0] += 1;
      else { const w = res > 0 ? 0 : 1; loser = 1 - w; dmg = this.stake_by >= 0 ? 2 : 1; this.hp[loser] = Math.max(0, this.hp[loser] - dmg); this.stats.wins[w] += 1; }
      GameLog.info("SETTLE", { why, round: this.round_index + 1, result: res, loser, dmg, hp: this.hp, spent, hands: this._hand_str() });
      this._emit({ type: "round_end", result: res, loser, dmg, hp: this.hp.slice(), spent });
      if (this.mode === "rps") for (let s = 0; s < 2; s++) if (!this.cards_left(s)) { this.hands[s] = [1, 1, 1]; this.stats.refills[s] += 1; GameLog.info("REFILL", { seat: s, hands: this._hand_str() }); this._emit({ type: "refill", seat: s }); }
      if (this.hp[0] <= 0 || this.hp[1] <= 0) this._end_match(this.hp[0] <= 0 ? 1 : 0, "HP");
    }
    _finish_by_hp() { const w = this.hp[0] > this.hp[1] ? 0 : this.hp[1] > this.hp[0] ? 1 : 2; this._end_match(w, "CAP"); } // 안전장치(80판)만
    _end_match(w, reason) {
      this.winner = w; this.end_reason = reason; this.phase = Phase.MATCH_OVER;
      GameLog.info("MATCH", { event: "end", winner: w, reason, hp: this.hp, rounds: this.round_index + 1 });
      this._emit({ type: "match_end", winner: w, reason, hp: this.hp.slice() });
    }
    run_auto() {
      this.start(); let g = 0;
      while (this.phase !== Phase.MATCH_OVER && g++ < AUTO_GUARD) { if (this.phase === Phase.REVEALED) this.next(); else this.tick(SIM_DT); }
    }
    // 낸 것 이름 (가위바위보 = 카드 이름 · 친치로링 = 족보(눈) · 포커 = 패 = 족보)
    label(v) { if (v === -1 || v === undefined || v === null) return "-"; return this.mode === "rps" ? CARD_NAMES[v] : MODES[this.mode].label(v); }
    _hand_str() { if (this.mode !== "rps") return MODES[this.mode].hand_str(this); return this.hands.map((h) => RPS.CARDS.map((c) => CARD_NAMES[c] + h[c]).join(" ")).join(" | "); }
    _emit(ev) { ev.round = this.round_index; this.events.push(ev); }
    _refuse(action, seat, why) { GameLog.warn("REFUSE", { action, seat, why }); return { ok: false, why }; }
    _name(seat) { return this.brains[seat] ? this.brains[seat].display_name : "human"; }
  }

  return { GameLog, RPS, BlindDice, Poker, MODE_NAMES, CheatRules, AiBrain, GambleMatch, Phase, SIM_DT, STAT_KEYS, makeRng, LEVEL_AI };
});
