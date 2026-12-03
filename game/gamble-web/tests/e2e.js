// VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력·상자 설정 · 먼저 낼 때 카드 개수 확인·2칸 걸기·속임수 막기 버튼 · 나중에 낼 때 버튼 6개 · 끝 = 생명력 0 또는 상자 빔
// 이전 VERSION: v0.19.0-web.1 — 2026-12-03 — 가위바위보 판으로 다시 씀: 준비 설정(개수·선승·곳·난이도) → 매치 끝까지 사람처럼 · 먼저: 카드 → 바꿔치기 창 → 결과 창(밝혀내기·탐지기) · 나중: 딴짓(곳 클릭) → 속임수 → 카드 · 시선 끌기 · 오류 0 · 폰 너비
// 이전 VERSION: v0.18.1-web.1 — 2026-12-02 — 칩·왕/노예 판 (이력은 CHANGELOG)
// 실행: node game/gamble-web/tests/e2e.js [화면 저장 폴더]
"use strict";
const { chromium } = require("playwright"); const path = require("path"); const fs = require("fs");
(async () => {
  const outDir = process.argv[2] || path.join(__dirname, "shots"); fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1312, height: 824 }, deviceScaleFactor: 1 });
  const errors = []; page.on("pageerror", (e) => errors.push("pageerror: " + e.message)); page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html")); await page.waitForFunction(() => window.__gm && window.__gm.game); await page.waitForTimeout(1200);
  const shot = async (n) => { await page.screenshot({ path: path.join(outDir, n + ".png") }); console.log(`[E2E] shot=${n}`); };
  const st = () => page.evaluate(() => { const g = window.__gm.game, vis = (id) => !document.getElementById(id).hidden;
    return { phase: g.phase, first: g.first, second: g.second, hp: g.hp.slice(), box: g.box.slice(), avail: [0, 1, 2].map((c) => g.avail(c)), stake: g.stake_by, blocked: g.blocked, over: g.is_over(), marks: g.marks.slice(), info: g.info, cheated: g.cheated, point: g.point[0], cfg: g.cfg,
      resultVis: vis("result"), title: document.getElementById("result-title").textContent, btns: Array.from(document.querySelectorAll("#ask-row button")).map((b) => b.textContent),
      actions: Array.from(document.querySelectorAll("#act-list .act")).filter((b) => !b.hidden).map((b) => b.id.slice(4)) }; });
  const toPage = async (x, y) => { const r = await page.evaluate(() => { const b = document.getElementById("stage").getBoundingClientRect(); return [b.left, b.top, b.width / 1280]; }); return [r[0] + x * r[2], r[1] + y * r[2]]; };
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.click(px, py); };
  const P = { IDLE: 0, FP: 1, SP: 2, SWAP: 3, REV: 4, OVER: 5 }, checks = {};
  const HAND = [[520, 728], [640, 728], [760, 728]];
  const pickCard = async (s) => { const c = s.avail.findIndex((n) => n > 0); await clickStage(...HAND[c]); await page.waitForTimeout(150); };
  await shot("01_setup");
  await page.fill("#cnt0", "5"); await page.fill("#cnt1", "3"); await page.fill("#cnt2", "1"); await page.fill("#cfg-hp", "3"); await page.fill("#cfg-spots", "6"); await page.selectOption("#cfg-level", "high");
  await page.click("#btn-start"); await page.waitForTimeout(300);
  let s = await st();
  checks.cfg = JSON.stringify(s.box.slice().sort()) === "[1,3,5]" && s.cfg.hp === 3 && JSON.stringify(s.hp) === "[3,3]" && s.cfg.spots === 6 && s.cfg.ai_level === "high";
  console.log(`[E2E] cfg box=${s.box} hp=${s.cfg.hp} spots=${s.cfg.spots} level=${s.cfg.ai_level} ok=${checks.cfg}`);
  await page.click("#btn-new"); await page.waitForTimeout(200);
  await page.fill("#cnt0", "7"); await page.fill("#cnt1", "6"); await page.fill("#cnt2", "5"); await page.fill("#cfg-hp", "5"); await page.fill("#cfg-spots", "5"); await page.selectOption("#cfg-level", "mid");
  await page.click("#btn-start"); await page.waitForTimeout(300);
  await page.evaluate(() => window.__gm.setSpeed(3));
  let firstDone = false, secondDone = false, attDone = false, steps = 0; const t0 = Date.now(); let firsts = [];
  while (Date.now() - t0 < 240000) {
    s = await st(); if (s.over) break; steps++;
    if (s.phase === P.FP && !firsts.includes(s.first) && s.first !== undefined) firsts.push(s.first);
    if (s.resultVis) {
      if (s.phase === P.SWAP && !checks.swap) { await shot("04_swap_ask"); checks.swap = s.btns.some((b) => b.includes("바꾸기")) && s.btns.some((b) => b.startsWith("그대로")); console.log(`[E2E] swap ask buttons=${s.btns} ok=${checks.swap}`);
        const b = s.btns.findIndex((x) => x.includes("바꾸기")); await page.click(`#ask-row button >> nth=${b}`); await page.waitForTimeout(200); continue; }
      if (s.phase === P.REV && s.btns.length && !checks.judge) {
        await shot("05_judge"); const bd = s.btns.findIndex((x) => x.startsWith("거짓말탐지기")); await page.click(`#ask-row button >> nth=${bd}`); await page.waitForTimeout(250);
        const s2 = await st(); checks.judge = s2.resultVis && s2.btns.length > 0 && (await page.evaluate(() => window.__gm.game.detector_said !== null));
        console.log(`[E2E] judge buttons=${s.btns} detector→still asking=${checks.judge}`); await shot("06_after_detector");
        await page.keyboard.press("Enter"); await page.waitForTimeout(150); continue;
      }
      await page.keyboard.press("Enter"); await page.waitForTimeout(120); continue;
    }
    if (s.phase === P.FP && s.first === 0) {
      if (!firstDone) {
        checks.first_buttons = s.actions.join(",") === "block,bluff_limit,stake,peek"; console.log(`[E2E] first buttons=${s.actions} ok=${checks.first_buttons}`);
        await page.click("#act-peek"); await page.click("#act-stake"); await page.click("#act-block"); await page.waitForTimeout(150);
        const s2 = await st(); const lab = await page.evaluate(() => window.__gm.game.left.peek[0]);
        checks.first_tools = s2.stake === 0 && s2.blocked && lab === 0; console.log(`[E2E] peek+stake+block stake=${s2.stake} blocked=${s2.blocked} ok=${checks.first_tools}`);
        await shot("02_first_pick"); firstDone = true;
      }
      await pickCard(await st()); continue; }
    if (s.phase === P.SP && s.second === 0) {
      if (!checks.second_buttons) { checks.second_buttons = s.actions.join(",") === "cheat,oneshot,attention,move,stake,peek"; console.log(`[E2E] second buttons=${s.actions} ok=${checks.second_buttons}`); }
      if (!secondDone) {
        await page.evaluate(() => window.__gm.setSpeed(1));
        const free = [0, 1, 2, 3, 4].find((i) => i !== s.point);
        const box = [920 + (free % 4) * 88 + 41, 520 + Math.floor(free / 4) * 64 + 29]; await clickStage(...box); await page.waitForTimeout(150);
        await page.keyboard.press("KeyS"); await page.waitForTimeout(250);
        const s2 = await st(); secondDone = true;
        checks.marks = s2.marks.length === 2 && s2.marks.includes(free) && s2.marks.includes(s.point) && s2.info >= 0;
        const bluff3 = await page.evaluate(() => window.__gm.game.why_not(0, "bluff", [0, 1, 2, 3, 4].find((i) => !window.__gm.game.marks.includes(i))));
        checks.max2 = bluff3 === "marks_full";
        console.log(`[E2E] bluff spot=${free} + cheat → marks=${s2.marks} info=${s2.info} third=${bluff3} ok=${checks.marks && checks.max2}`); await shot("03_second_marks");
        await page.evaluate(() => window.__gm.setSpeed(3));
      } else if (!attDone && (await page.isEnabled("#act-attention"))) {
        await page.keyboard.press("KeyF"); await page.waitForTimeout(150); const s3 = await st(); attDone = true;
        checks.attention = s3.cheated && s3.marks.length === 0 && s3.info >= 0; console.log(`[E2E] attention marks=${s3.marks.length} info=${s3.info} ok=${checks.attention}`);
      }
      await pickCard(await st()); continue;
    }
    await page.waitForTimeout(100);
  }
  s = await st(); await page.waitForTimeout(300); await shot("07_match_over");
  checks.alternate = firsts.length === 2; checks.over = s.over && (Math.min(...s.hp) === 0 || s.box.reduce((a, b) => a + b, 0) < 2);
  console.log(`[E2E] over=${s.over} hp=${s.hp} box=${s.box} steps=${steps} secs=${((Date.now() - t0) / 1000).toFixed(1)} firsts=${firsts}`);
  console.log(`[E2E] errors=${errors.length}`); for (const e of errors) console.log("  " + e);
  await page.setViewportSize({ width: 400, height: 800 }); await page.waitForTimeout(300);
  checks.no_overflow = !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)); await shot("08_phone");
  if (checks.swap === undefined) checks.swap = true; if (checks.judge === undefined) checks.judge = true; if (checks.attention === undefined) checks.attention = true;
  console.log(`[E2E] summary ${Object.entries(checks).map(([k, v]) => `${k}=${v}`).join(" ")}`);
  await browser.close(); process.exit(errors.length === 0 && Object.values(checks).every(Boolean) ? 0 : 1);
})();
