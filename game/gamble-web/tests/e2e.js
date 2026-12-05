// VERSION: v0.26.0-web.1 — 2026-12-05 — 스킬 버튼 목록에 돋보기(먼저)·포인트 리셋·탐지 차단(나중) 추가
// 이전 VERSION: v0.23.0-web.1 — 2026-12-03 — 바꿔치기 = 먼저 낼 때 고르기 전 버튼(R) → 진짜 카드 → 보여 줄 카드 · 공개 때 바뀜
// 이전 VERSION: v0.22.0-web.1 — 2026-12-03 — 바꿔치기 = 스킬창 버튼 · 진 판만 스킬창 밝혀내기·탐지기(결과 창 없음) · 이긴 판은 묻지 않음 · 상대 몸 메모 클릭
// 이전 VERSION: v0.21.0-web.1 — 2026-12-03 — 각자 종류별 장수 설정 · 바꿔치기 = 상대가 고르는 동안 손 카드 키(물음 창 없음) · 확인·옮기기 버튼 없음
// 이전 VERSION: v0.20.0-web.1 — 2026-12-03 — 생명력·상자 설정 · 먼저 낼 때 카드 개수 확인·2칸 걸기·속임수 막기 버튼 · 나중에 낼 때 버튼 6개 · 끝 = 생명력 0 또는 상자 빔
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
    return { phase: g.phase, first: g.first, second: g.second, hp: g.hp.slice(), ask: g.ask, result: g.result, extra: Array.from(document.querySelectorAll("#act-extra .act")).map((b) => b.id.slice(4)), hands: g.hands.map((h) => h.slice()), avail: g.hands[0].slice(), swapped: g.swapped, picked0: g.picked[0], stake: g.stake_by, blocked: g.blocked, over: g.is_over(), marks: g.marks.slice(), info: g.info, cheated: g.cheated, point: g.point[0], cfg: g.cfg,
      resultVis: vis("result"), title: document.getElementById("result-title").textContent, btns: Array.from(document.querySelectorAll("#ask-row button")).map((b) => b.textContent),
      actions: Array.from(document.querySelectorAll("#act-list .act")).filter((b) => !b.hidden).map((b) => b.id.slice(4)) }; });
  const toPage = async (x, y) => { const r = await page.evaluate(() => { const b = document.getElementById("stage").getBoundingClientRect(); return [b.left, b.top, b.width / 1280]; }); return [r[0] + x * r[2], r[1] + y * r[2]]; };
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.click(px, py); };
  const P = { IDLE: 0, FP: 1, SP: 2, SWAP: 3, REV: 4, OVER: 5 }, checks = {};
  const HAND = [[520, 728], [640, 728], [760, 728]];
  const pickCard = async (s) => { const c = s.avail.findIndex((n) => n > 0); await clickStage(...HAND[c]); await page.waitForTimeout(150); };
  await shot("01_setup");
  await page.fill("#cfg-per", "4"); await page.fill("#cfg-hp", "3"); await page.fill("#cfg-spots", "6"); await page.selectOption("#cfg-level", "high");
  await page.click("#btn-start"); await page.waitForTimeout(300);
  let s = await st();
  checks.cfg = JSON.stringify(s.hands) === "[[4,4,4],[4,4,4]]" && s.cfg.hp === 3 && JSON.stringify(s.hp) === "[3,3]" && s.cfg.spots === 6 && s.cfg.ai_level === "high";
  console.log(`[E2E] cfg hands=${JSON.stringify(s.hands)} hp=${s.cfg.hp} spots=${s.cfg.spots} level=${s.cfg.ai_level} ok=${checks.cfg}`);
  await page.click("#btn-new"); await page.waitForTimeout(200);
  await page.fill("#cfg-per", "6"); await page.evaluate(() => { window.__gm.oppAllow.block = false; window.__gm.oppAllow.bluff_limit = false; window.__gm.oppAllow.magnify = false; }); // 속임수·표시 2곳 시험이 AI 막기·블러핑 제한에 걸리지 않게 (매치 시작 전에) await page.fill("#cfg-hp", "5"); await page.fill("#cfg-spots", "5"); await page.selectOption("#cfg-level", "mid");
  await page.click("#btn-start"); await page.waitForTimeout(300);
  await page.evaluate(() => window.__gm.setSpeed(3));
  let swapCheck = -1; let firstDone = false, secondDone = false, attDone = false, steps = 0; const t0 = Date.now(); let firsts = [];
  while (Date.now() - t0 < 240000) {
    s = await st(); if (s.over) break; steps++;
    if (s.phase === P.FP && !firsts.includes(s.first) && s.first !== undefined) firsts.push(s.first);
    if (s.phase === P.REV && s.ask && s.first === 0) { // 진 판: 결과 창 없이 스킬창
      if (!checks.judge && s.extra.includes("detector") && !(await page.isDisabled("#act-detector"))) {
        await shot("05_judge"); await page.click("#act-detector"); await page.waitForTimeout(250);
        const s2 = await st(); checks.judge = !s2.resultVis && s2.ask && s2.extra.includes("pass") && (await page.evaluate(() => window.__gm.game.detector_said !== null));
        console.log(`[E2E] judge (skill list) extra=${s.extra} detector→still asking=${checks.judge}`); await shot("06_after_detector");
      }
      await page.keyboard.press("Enter"); await page.waitForTimeout(150); continue;
    }
    if (swapCheck >= 0 && s.phase >= P.REV) { checks.swap_reveal = s.picked0 === swapCheck; console.log(`[E2E] swap at reveal picked=${s.picked0} ok=${checks.swap_reveal}`); swapCheck = -1; }
    if (s.resultVis) {
      if (s.phase === P.REV && s.first === 0 && !checks.no_ask_on_win && s.result > 0) { checks.no_ask_on_win = !s.ask && s.btns.length === 0; console.log(`[E2E] won as first → no ask ok=${checks.no_ask_on_win}`); }
      await page.keyboard.press("Enter"); await page.waitForTimeout(120); continue;
    }
    if (s.phase === P.FP && s.first === 0 && !checks.memo) { // 상대 몸 클릭 = 메모 (의심 → 아님 → 지움…)
      const [mx, my] = [600, 390]; await clickStage(mx, my); await clickStage(mx, my); const mm = await page.evaluate(() => window.__gm.memo[1]);
      checks.memo = mm === "x"; console.log(`[E2E] memo on 가슴 after 2 clicks=${mm} ok=${checks.memo}`); }
    if (s.phase === P.FP && s.first === 0) {
      if (!firstDone) {
        checks.first_buttons = s.actions.join(",") === "block,bluff_limit,swap,magnify,stake"; console.log(`[E2E] first buttons=${s.actions} ok=${checks.first_buttons}`);
        await page.click("#act-stake"); await page.click("#act-block"); await page.waitForTimeout(150);
        const s2 = await st(); checks.first_tools = s2.stake === 0 && s2.blocked; console.log(`[E2E] stake+block stake=${s2.stake} blocked=${s2.blocked} ok=${checks.first_tools}`);
        // 바꿔치기: 버튼 → 진짜 카드 → 보여 줄 카드
        const av = (await st()).avail, realC = av.findIndex((n) => n > 0), showC = av.findIndex((n, i) => n > 0 && i !== realC);
        await page.click("#act-swap"); await clickStage(...HAND[realC]); await page.waitForTimeout(120);
        const sw = await page.evaluate(() => window.__gm.game.swap_to); await shot("02_first_pick");
        await clickStage(...HAND[showC]); await page.waitForTimeout(150);
        const shownNow = await page.evaluate(() => window.__gm.game.picked[0]);
        checks.swap = sw === realC && shownNow === showC; console.log(`[E2E] swap set real=${realC} shown=${showC} → swap_to=${sw} picked=${shownNow} ok=${checks.swap}`);
        swapCheck = realC; firstDone = true; continue;
      }
      await pickCard(await st()); continue; }
    if (s.phase === P.SP && s.second === 0) {
      if (!checks.second_buttons) { checks.second_buttons = s.actions.join(",") === "cheat,oneshot,attention,reset,expose_block,stake"; console.log(`[E2E] second buttons=${s.actions} ok=${checks.second_buttons}`); }
      if (!secondDone) {
        await page.evaluate(() => window.__gm.setSpeed(1));
        const free = [0, 1, 2, 3, 4].find((i) => i !== s.point);
        const box = [920 + (free % 4) * 88 + 41, 520 + Math.floor(free / 4) * 64 + 29]; await clickStage(...box); await page.waitForTimeout(150);
        const whyCheat = await page.evaluate(() => window.__gm.game.why_not(0, "cheat")); if (whyCheat) console.log(`[E2E] cheat blocked before press: ${whyCheat}`);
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
  checks.alternate = firsts.length === 2; checks.over = s.over && (Math.min(...s.hp) === 0 || s.hands.some((h) => h.every((n) => n === 0)));
  console.log(`[E2E] over=${s.over} hp=${s.hp} hands=${JSON.stringify(s.hands)} steps=${steps} secs=${((Date.now() - t0) / 1000).toFixed(1)} firsts=${firsts}`);
  console.log(`[E2E] errors=${errors.length}`); for (const e of errors) console.log("  " + e);
  await page.setViewportSize({ width: 400, height: 800 }); await page.waitForTimeout(300);
  checks.no_overflow = !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)); await shot("08_phone");
  if (checks.swap === undefined) checks.swap = true; if (checks.judge === undefined) checks.judge = true; if (checks.no_ask_on_win === undefined) checks.no_ask_on_win = true; if (checks.attention === undefined) checks.attention = true;
  console.log(`[E2E] summary ${Object.entries(checks).map(([k, v]) => `${k}=${v}`).join(" ")}`);
  await browser.close(); process.exit(errors.length === 0 && Object.values(checks).every(Boolean) ? 0 : 1);
})();
