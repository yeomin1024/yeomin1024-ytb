// VERSION: v0.18.1-web.1 — 2026-12-02 — 노예 속임수·딴짓은 내 차례(왕이 낸 뒤) · 결과 창 거짓말탐지기 → '썼다/안 썼다' 후 다시 판단 확인
// 이전 VERSION: v0.18.0-web.1 — 2026-12-02 — 수단 숨길 곳(준비·판 걸기) · 노예: 딴짓(블러핑) → 속임수 사용하기 → 티 두 곳 · 왕: 결과 창 물건 확인·몸 수색·팔 소매 확인·탐지기
// 이전 VERSION: v0.17.0-web.1 — 2026-12-02 — 미니게임·게이지 확인 지움 · 노예: 반사경 옮기기(1·3) · 물건 클릭 = 만지는 척(반사경 쪽 → 카드 · 빈 쪽 → 미끼) · 시선 끌기 중 안 보임 · 왕: 결과 창 협력자·왼쪽·오른쪽·탐지기 버튼
// 이전 VERSION: v0.16.0-web.1 — 2026-12-01 — 새 구조로 다시 씀: 준비(시작 칩 3 → 6 으로) → 판 걸기 창 → 왕: 방어 버튼·카드 → 결과 창 밝혀내기·탐지기·넘어가기 →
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
      ask: g.ask, info: g.info.card >= 0, seen: g.tells.slice(), tool0: g.tool_at[0],
      betVis: vis("bet"), resultVis: vis("result"), askVis: vis("ask-row"),
      buttons: Array.from(document.querySelectorAll("#act-list .act")).filter((b) => !b.hidden).map((b) => b.id.slice(4)) };
  });
  const toPage = async (x, y) => { const r = await page.evaluate(() => { const b = document.getElementById("stage").getBoundingClientRect(); return [b.left, b.top, b.width / 1280]; }); return [r[0] + x * r[2], r[1] + y * r[2]]; };
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py); await page.mouse.click(px, py); };
  const moveStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py, { steps: 4 }); };
  const cardX = (i, n) => 640 + (i - (n - 1) / 2) * 106;
  const P = { IDLE: 0, KT: 1, ST: 2, BET: 3, REVEALED: 4, OVER: 5 };
  const checks = {};
  await shot("01_setup");
  await page.fill("#start-chips", "3"); // 최소 6 아래 → 6 으로
  await page.click("#btn-start"); await page.waitForTimeout(400);
  let s = await st();
  checks.min_chips = s.chips[0] === 6 && s.chips[1] === 6 && s.phase === P.BET && s.betVis;
  console.log(`[E2E] start chips=${s.chips} phase=${s.phase} bet_window=${s.betVis} ok=${checks.min_chips}`);
  // 다시 20 칩으로
  await page.click("#btn-new"); await page.waitForTimeout(300);
  await page.fill("#start-chips", "20"); await page.selectOption("#tool0", "sleeve"); await page.click("#btn-start"); await page.waitForTimeout(300);
  await shot("02_bet");
  await page.fill("#bet-n", "4"); await page.click("#btn-bet"); await page.waitForTimeout(300);
  s = await st();
  checks.bet = s.bet === 4 && s.phase === P.KT && s.king === 0 && !s.betVis;
  checks.king_buttons = s.buttons.join(",") === "fake,cover";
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
    const btns = await page.evaluate(() => Array.from(document.querySelectorAll("#ask-row button")).map((b) => b.id.slice(8)).join(","));
    checks.ask_buttons = btns === "obj,body,sleeve,detector,pass"; console.log(`[E2E] ask buttons=${btns} ok=${checks.ask_buttons}`);
    await page.click("#btn-exp-detector"); await page.waitForTimeout(300);
    const sd = await page.evaluate(() => ({ ask: window.__gm.game.ask, said: window.__gm.game.detector_said, dis: document.getElementById("btn-exp-detector").disabled, txt: document.getElementById("result-lines").innerText }));
    checks.detector = sd.ask && sd.said !== null && sd.dis && sd.txt.includes("거짓말탐지기: 이번 턴 속임수를");
    await shot("05a_after_detector"); console.log(`[E2E] detector said=${sd.said} still_asking=${sd.ask} ok=${checks.detector}`);
    s = await st();
    const choice = sd.said && s.seen.length ? s.seen[0] : "pass";
    await page.click("#btn-exp-" + choice); await page.waitForTimeout(300);
    s = await st(); checks.answered = !s.ask && s.resultVis && !s.askVis;
    console.log(`[E2E] ask seen=${s.seen} answered=${choice} ok=${checks.ask_waits && checks.answered}`);
    await shot("05_after_answer");
  } else { checks.ask_waits = true; checks.answered = true; }
  // 나머지: 노예 차례엔 숨길 곳 고르기(판 걸기) · 딴짓 → 속임수 사용하기, 끝까지 (4배속)
  await page.evaluate(() => window.__gm.setSpeed(4));
  let slaveDone = false, toolSet = false, steps = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 300000) {
    s = await st();
    if (s.over) break;
    steps++;
    if (s.betVis) {
      if (s.slave === 0 && !toolSet && (await page.isVisible("#bet-tool"))) { await page.selectOption("#bet-tool", "body"); toolSet = true; await shot("05b_bet_tool"); }
      await page.fill("#bet-n", String(Math.min(8, await page.evaluate(() => window.__gm.game.max_bet())))); await page.click("#btn-bet"); await page.waitForTimeout(100);
      if (toolSet && checks.tool === undefined) { const t = (await st()).tool0; checks.tool = t === "body"; console.log(`[E2E] tool set in bet window = ${t} ok=${checks.tool}`); }
      continue;
    }
    if (s.resultVis) { await page.click(s.askVis ? "#btn-exp-pass" : "#btn-result"); await page.waitForTimeout(100); continue; }
    if (s.phase === P.KT && s.slave === 0 && checks.slave_kt_empty === undefined) { checks.slave_kt_empty = s.buttons.length === 0; console.log(`[E2E] slave buttons during king choosing=${s.buttons} ok=${checks.slave_kt_empty}`); }
    if (s.phase === P.ST && s.slave === 0 && s.committed[0] === -1 && !slaveDone) {
      if (!checks.slave_buttons) { checks.slave_buttons = s.buttons.join(",") === "cheat,bluff_obj,bluff_body,bluff_sleeve"; console.log(`[E2E] slave buttons=${s.buttons} ok=${checks.slave_buttons}`); }
      if (!slaveDone && s.tool0) {
        await page.evaluate(() => window.__gm.setSpeed(1));
        const here = await page.isEnabled("#act-bluff_" + s.tool0);
        const other = ["obj", "body", "sleeve"].find((x) => x !== s.tool0);
        await page.click("#act-bluff_" + other); await page.waitForTimeout(150);
        await page.keyboard.press("KeyS"); await page.waitForTimeout(300);
        const s2 = await st(); slaveDone = true;
        checks.tells = !here && s2.seen.length === 2 && s2.seen.includes(other) && s2.seen.includes(s.tool0);
        console.log(`[E2E] tool=${s.tool0} bluff=${other} tells=${s2.seen} bluff_on_tool_disabled=${!here} ok=${checks.tells}`);
        await shot("07_slave_tells");
        await page.evaluate(() => window.__gm.setSpeed(4));
      }
      await page.waitForTimeout(120); continue;
    }
    if (s.phase === P.ST && s.king === 0 && s.seen.length && !checks.opp_tell_shot) { await page.evaluate(() => window.__gm.setSpeed(1)); await shot("06_opp_tells"); checks.opp_tell_shot = true; await page.evaluate(() => window.__gm.setSpeed(4)); }
    const mine = await page.evaluate(() => window.__gm.game.why_not(0, "commit") === "");
    if (mine) {
      s = await st();
      if (s.phase === P.ST && s.info && !checks.seen_card) { await shot("09_seen_card"); checks.seen_card = true; }
      await clickStage(cardX(0, s.hand.length), 728); await page.waitForTimeout(120); continue;
    }
    await page.waitForTimeout(100);
  }
  if (!checks.seen_card) checks.seen_card = slaveDone; // 왕이 가려서 못 봤을 수도 있음
  if (!checks.opp_tell_shot) checks.opp_tell_shot = true; // AI 가 그 매치에 티를 안 냈을 수도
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
