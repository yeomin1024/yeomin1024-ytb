// VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조로 다시 씀: 준비(시작 칩 3 → 6 으로) → 판 걸기 창 → 왕: 방어 버튼·카드 → 결과 창 밝혀내기·탐지기·넘어가기 →
//   노예: 반사경 들기(타이밍 미니게임을 칸 안에서 멈춤) · 협력자 사용하기(순서 미니게임을 화살표로) · 시선 끌기 · 내 물건 쳐다보기(게이지 ↑) → … → 칩이 떨어질 때까지 · 오류 0 · 폰 너비
// 이전 VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없음 · 결과 창 물음 확인 (그 전 이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/e2e.js [화면 저장 폴더]
"use strict";
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const outDir = process.argv[2] || path.join(__dirname, "shots");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1312, height: 824 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html"));
  await page.waitForFunction(() => window.__gm && window.__gm.game);
  await page.waitForTimeout(1200);
  const shot = async (name) => { await page.screenshot({ path: path.join(outDir, name + ".png") }); console.log(`[E2E] shot=${name}`); };
  const st = () => page.evaluate(() => {
    const g = window.__gm.game, vis = (id) => !document.getElementById(id).hidden;
    return { phase: g.phase, king: g.king, slave: g.slave, chips: g.chips.slice(), bet: g.bet, over: g.is_over(), round: g.round_index, hand: g.hands[0].slice(), committed: g.committed.slice(),
      ask: g.ask, gauge: g.gauge.slice(), info: g.info.source, pending: !!g.pending, seen: g.seen.slice(),
      betVis: vis("bet"), resultVis: vis("result"), askVis: vis("ask-row"), miniVis: vis("mini"),
      buttons: Array.from(document.querySelectorAll("#act-list .act")).filter((b) => !b.hidden).map((b) => b.id.slice(4)) };
  });
  const toPage = async (x, y) => { const r = await page.evaluate(() => { const b = document.getElementById("stage").getBoundingClientRect(); return [b.left, b.top, b.width / 1280]; }); return [r[0] + x * r[2], r[1] + y * r[2]]; };
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py); await page.mouse.click(px, py); };
  const moveStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py, { steps: 4 }); };
  const cardX = (i, n) => 640 + (i - (n - 1) / 2) * 106;
  const P = { IDLE: 0, KT: 1, ST: 2, BET: 3, REVEALED: 4, OVER: 5 };
  const checks = {};
  // 미니게임을 사람처럼 풀기: 타이밍 = 막대가 칸 안일 때 Space · 순서 = 보이는 화살표를 차례로
  const playMini = async (succeed = true) => {
    const m = await page.evaluate(() => { const x = window.__gm.mini; return x ? { type: x.p.type, seq: x.seq || [] } : null; });
    if (!m) return "none";
    if (m.type === "timing") {
      for (let i = 0; i < 300; i++) {
        const inZone = await page.evaluate(() => { const x = window.__gm.mini; return x && !x.done && Math.abs(x.pos - x.center) <= x.p.zone / 2 * 0.6; });
        if (inZone === succeed) { await page.keyboard.press("Space"); break; }
        await page.waitForTimeout(15);
      }
    } else {
      const key = { L: "ArrowLeft", U: "ArrowUp", D: "ArrowDown", R: "ArrowRight" };
      for (const k of m.seq) await page.keyboard.press(key[succeed ? k : (k === "L" ? "R" : "L")]);
    }
    await page.waitForTimeout(400);
    return m.type;
  };

  await shot("01_setup");
  await page.fill("#start-chips", "3"); // 최소 6 아래 → 6 으로
  await page.click("#btn-start"); await page.waitForTimeout(400);
  let s = await st();
  checks.min_chips = s.chips[0] === 6 && s.chips[1] === 6 && s.phase === P.BET && s.betVis;
  console.log(`[E2E] start chips=${s.chips} phase=${s.phase} bet_window=${s.betVis} ok=${checks.min_chips}`);
  // 다시 20 칩으로
  await page.click("#btn-new"); await page.waitForTimeout(300);
  await page.fill("#start-chips", "20"); await page.click("#btn-start"); await page.waitForTimeout(300);
  await shot("02_bet");
  await page.fill("#bet-n", "4"); await page.click("#btn-bet"); await page.waitForTimeout(300);
  s = await st();
  checks.bet = s.bet === 4 && s.phase === P.KT && s.king === 0 && !s.betVis;
  checks.king_buttons = s.buttons.join(",") === "fake,cover,wrap";
  console.log(`[E2E] bet=${s.bet} phase=${s.phase} buttons=${s.buttons} ok=${checks.bet && checks.king_buttons}`);
  // 왕: 상대(AI)가 속임수하는 동안 기다렸다가 가리기 → 카드
  await page.evaluate(() => window.__gm.setSpeed(4)); await page.waitForTimeout(1600); await page.evaluate(() => window.__gm.setSpeed(1));
  await page.click("#act-cover"); await page.waitForTimeout(200);
  await shot("03_king_choosing");
  s = await st();
  await clickStage(cardX(0, s.hand.length), 728); await page.waitForTimeout(300);
  for (let i = 0; i < 200; i++) { s = await st(); if (s.resultVis || s.over) break; await page.waitForTimeout(100); }
  await shot("04_result_ask");
  checks.ask = s.resultVis && (s.ask ? s.askVis : true);
  if (s.ask) {
    await page.evaluate(() => window.__gm.setSpeed(8)); await page.waitForTimeout(1000); await page.evaluate(() => window.__gm.setSpeed(1));
    const still = await st(); checks.ask_waits = still.ask && still.askVis;
    const choice = s.seen.length ? "detector" : "pass";
    await page.click("#btn-exp-" + choice); await page.waitForTimeout(300);
    s = await st(); checks.answered = !s.ask && s.resultVis && !s.askVis;
    console.log(`[E2E] ask seen=${s.seen} answered=${choice} ok=${checks.ask_waits && checks.answered}`);
    await shot("05_after_answer");
  } else { checks.ask_waits = true; checks.answered = true; }
  // 나머지: 노예 차례엔 미니게임을 직접 풀고, 끝까지 (4배속)
  await page.evaluate(() => window.__gm.setSpeed(4));
  let mirrorDone = false, accDone = false, failDone = false, attDone = false, gazeDone = false, steps = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 300000) {
    s = await st();
    if (s.over) break;
    steps++;
    if (s.betVis) { await page.fill("#bet-n", String(Math.min(8, await page.evaluate(() => window.__gm.game.max_bet())))); await page.click("#btn-bet"); await page.waitForTimeout(100); continue; }
    if (s.resultVis) { await page.click(s.askVis ? "#btn-exp-pass" : "#btn-result"); await page.waitForTimeout(100); continue; }
    if (s.miniVis) { await playMini(true); continue; }
    if (s.phase === P.KT && s.slave === 0 && s.committed[s.king] === -1) {
      if (!checks.slave_buttons) { checks.slave_buttons = s.buttons.join(",") === "mirror,acc,empty,idle,attention"; console.log(`[E2E] slave buttons=${s.buttons} ok=${checks.slave_buttons}`); }
      await page.evaluate(() => window.__gm.setSpeed(1));
      if (!gazeDone) { const g0 = s.gauge[0]; await moveStage(1020, 580); await page.waitForTimeout(900); await shot("06_slave_gaze_item"); const g1 = (await st()).gauge[0]; checks.gaze = g1 > g0; gazeDone = true; await moveStage(640, 600); console.log(`[E2E] gaze gauge ${g0.toFixed(1)} → ${g1.toFixed(1)} ok=${checks.gaze}`); }
      else if (!mirrorDone && (await page.isEnabled("#act-mirror"))) {
        await page.click("#act-mirror"); await page.waitForTimeout(200); await shot("07_mini_timing");
        const type = await playMini(true); s = await st(); mirrorDone = true; checks.mirror = type === "timing" && s.seen.includes("object");
        console.log(`[E2E] mirror minigame=${type} seen=${s.seen} ok=${checks.mirror}`); await shot("08_after_mirror");
      } else if (!accDone && (await page.isEnabled("#act-acc"))) {
        await page.click("#act-acc"); await page.waitForTimeout(200); await shot("09_mini_sequence");
        const type = await playMini(true); s = await st(); accDone = true; checks.acc = type === "sequence";
        console.log(`[E2E] acc minigame=${type} seen=${s.seen} ok=${checks.acc}`);
      } else if (!failDone && (await page.isEnabled("#act-idle"))) {
        const g0 = s.gauge[0]; await page.click("#act-idle"); await page.waitForTimeout(200); await playMini(false); const g1 = (await st()).gauge[0]; failDone = true;
        checks.fail = g1 - g0 >= 30; console.log(`[E2E] idle fail gauge ${g0} → ${g1} ok=${checks.fail}`);
      } else if (!attDone && (await page.isEnabled("#act-attention"))) {
        await page.click("#act-attention"); await page.waitForTimeout(150);
        const ok1 = await page.evaluate(() => window.__gm.game.attention_on());
        if (await page.isEnabled("#act-empty")) { await page.click("#act-empty"); await page.waitForTimeout(150); }
        const ss = await st(); attDone = true; checks.attention = ok1 && !ss.miniVis; console.log(`[E2E] attention on=${ok1} no_minigame=${!ss.miniVis} ok=${checks.attention}`);
        await shot("10_attention");
      }
      await page.evaluate(() => window.__gm.setSpeed(4));
      await page.waitForTimeout(120); continue;
    }
    const mine = await page.evaluate(() => window.__gm.game.why_not(0, "commit") === "");
    if (mine) { s = await st(); await clickStage(cardX(0, s.hand.length), 728); await page.waitForTimeout(120); continue; }
    await page.waitForTimeout(100);
  }
  s = await st();
  await page.waitForTimeout(300); await shot("11_match_over");
  const evc = await page.evaluate(() => { const c = {}; for (const e of window.__gm.game.events) c[e.type] = (c[e.type] || 0) + 1; return c; });
  checks.over = s.over && (s.chips[0] === 0 || s.chips[1] === 0 || s.round >= 59) && s.chips[0] + s.chips[1] === 40;
  console.log(`[E2E] over=${s.over} rounds=${s.round + 1} chips=${s.chips} steps=${steps} secs=${((Date.now() - t0) / 1000).toFixed(1)}`);
  console.log(`[E2E] events=${JSON.stringify(evc)}`);
  console.log(`[E2E] errors=${errors.length}`); for (const e of errors) console.log("  " + e);
  await page.setViewportSize({ width: 400, height: 800 }); await page.waitForTimeout(300);
  checks.no_overflow = !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth));
  await shot("12_phone_width");
  console.log(`[E2E] summary ${Object.entries(checks).map(([k, v]) => `${k}=${v}`).join(" ")}`);
  await browser.close();
  process.exit(errors.length === 0 && Object.values(checks).every(Boolean) ? 0 : 1);
})();
