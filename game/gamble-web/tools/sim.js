// VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력·상자 판: 난이도 조합별 승률 + 새 도구(1회용·옮기기·막기·제한·2칸·확인) 횟수
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 가위바위보 판: AI 난이도 조합별 승률
// 이전 VERSION: v0.18.1-web.1 — 칩 매치 조합별 (이력은 CHANGELOG)
// 실행: node game/gamble-web/tools/sim.js [매치 수=1000] [시드=42]
"use strict";
const { GameLog, AiBrain, GambleMatch, STAT_KEYS } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
const n = parseInt(process.argv[2] || "1000", 10), base = parseInt(process.argv[3] || "42", 10);
const PAIRS = [["low", "low"], ["mid", "mid"], ["high", "high"], ["mid", "low"], ["low", "mid"], ["high", "mid"], ["mid", "high"], ["high", "low"]];
console.log(`[SIM] matches=${n} base_seed=${base}`);
for (const [a, b] of PAIRS) {
  const W = [0, 0, 0], S = {}; let rounds = 0; for (const k of STAT_KEYS) S[k] = [0, 0];
  for (let i = 0; i < n; i++) { const m = new GambleMatch(); m.setup(base + i, new AiBrain(a), new AiBrain(b)); m.run_auto(); W[m.winner]++; rounds += m.round_index + 1; for (const k of STAT_KEYS) for (let s = 0; s < 2; s++) S[k][s] += m.stats[k][s]; }
  const f = (k, s) => (S[k][s] / n).toFixed(2), r = (x, y) => (y ? (x / y).toFixed(2) : "-");
  const side = (s) => `cheat=${f("cheats", s)} one=${f("oneshots", s)} move=${f("moves", s)} block=${f("blocks", s)} lim=${f("bluff_limits", s)} stake=${f("stakes", s)} peek=${f("peeks", s)} att=${f("attentions", s)} bluff=${f("bluffs", s)} swap=${f("swaps", s)} exp=${f("exposes", s)}@${r(S.expose_hits[s], S.exposes[s])} det=${f("detectors", s)} void=${f("voids", s)}`;
  console.log(`[SIM] ${a} vs ${b} win=${(100 * W[0] / n).toFixed(1)}/${(100 * W[1] / n).toFixed(1)} draw=${(100 * W[2] / n).toFixed(1)} rounds=${(rounds / n).toFixed(1)} | s0 ${side(0)} | s1 ${side(1)}`);
}
