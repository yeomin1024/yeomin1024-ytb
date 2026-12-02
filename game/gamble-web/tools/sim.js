// VERSION: v0.18.0-web.1 — 2026-12-02 — 칸 바꿈: 반사경 옮기기 → 딴짓(bluff)
// 이전 VERSION: v0.17.0-web.1 — 2026-12-02 — 칸 바꿈: 미니게임 실패 → 반사경 옮기기(mv)
// 이전 VERSION: v0.16.0-web.1 — 2026-12-01 — 칩 매치에 맞춘 칸: 판수 · 남은 칩 · 속임수(성공·실패)·미끼·시선 끌기 · 정보·막힘·가짜 · 왕 방어 · 밝혀내기·탐지기(적중) · 들킴·무효
// 이전 VERSION: v0.10.0-web.1 — 2026-11-29 — 뒤돌아보기 수·방어 수 칸 (그 전 칸은 CHANGELOG)
// 실행: node game/gamble-web/tools/sim.js [매치 수=1000] [시드=42] [시작 칩=20]
"use strict";
const { GameLog, AiBrain, GambleMatch, STAT_KEYS } = require("../core.js");
GameLog.level = GameLog.Level.ERROR;
const n = parseInt(process.argv[2] || "1000", 10), base = parseInt(process.argv[3] || "42", 10), chips = parseInt(process.argv[4] || "20", 10);
const PAIRS = [["honest", "honest"], ["cheater", "honest"], ["honest", "cheater"], ["cheater", "watcher"], ["watcher", "cheater"], ["gambler", "watcher"], ["cheater", "cheater"]];
const mk = (k) => { const b = new AiBrain(); b.configure(k); return b; };
console.log(`[SIM] matches=${n} base_seed=${base} start_chips=${chips}`);
for (const [k0, k1] of PAIRS) {
  const t0 = Date.now(), W = [0, 0, 0], S = {}; let rounds = 0;
  for (const k of STAT_KEYS) S[k] = [0, 0];
  for (let i = 0; i < n; i++) {
    const m = new GambleMatch(); m.setup(base + i, mk(k0), mk(k1), chips); m.run_auto(); W[m.winner]++; rounds += m.round_index + 1;
    for (const k of STAT_KEYS) for (let s = 0; s < 2; s++) S[k][s] += m.stats[k][s];
  }
  const a = (k, s) => (S[k][s] / n).toFixed(2), r = (x, y) => (y ? (x / y).toFixed(2) : "0.00");
  const side = (s) => `s${s}: cheat=${a("cheats", s)} bluff=${a("bluffs", s)} info=${a("info", s)} blk=${a("info_blocked", s)} fk=${a("info_fake", s)} def=${a("defenses", s)} exp=${a("exposes", s)}@${r(S.expose_hits[s], S.exposes[s])} det=${a("detectors", s)}@${r(S.detector_hits[s], S.detectors[s])} caught=${a("caught", s)} voids=${a("voids", s)}`;
  console.log(`[SIM] ${k0} vs ${k1} win=${(100 * W[0] / n).toFixed(1)}/${(100 * W[1] / n).toFixed(1)} rounds=${(rounds / n).toFixed(1)} | ${side(0)} | ${side(1)} (${Date.now() - t0}ms)`);
}
