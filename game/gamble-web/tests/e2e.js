// VERSION: v0.15.0-web.1 — 2026-11-30 — 판단 시간 없음: 노예가 내면 바로 결과 창 → '속임수를 밝힐까요?' 예·아니오 확인(답할 때까지 기다림 · '!' 면 예) · 왕 노예 턴 버튼 = 뒤돌아보기만
// 이전 VERSION: v0.14.0-web.1 — 2026-11-30 — 든 물건 하나: 노예 버튼에서 놓기(lighter·lighter_plain) 빠짐 · 물건 자리 좌표(상대 손 800,440 · 내 손 1040,560) · 준비 화면 고르기 하나 · 물건 확인 매치 1번 확인
// 이전 VERSION: v0.12.0-web.1 — 2026-11-29 — 먼저 5점(선취제)이라 매치 길이가 달라짐 — 확인 내용은 그대로
// 이전 VERSION: v0.11.0-web.1 — 2026-11-29 — 노예 턴 버튼에 교섭 더함 (시선 끌기 중에만 켜짐)
// 이전 VERSION: v0.10.0-web.1 — 2026-11-29 — 확인 바꿈: 고르는 중 버튼 5개(방어는 경고 전 잠김) · 뒤돌아보기 켜고 끄기(뒤 화면) · 상대 행동 창(O) 체크·모두 켜기 · AI 왕이 뒤를 볼 때 화면
// 이전 VERSION: v0.9.0-web.1 — 2026-11-29 — 확인 바꿈: [상대 보기] 켜고 끄기 · 단계마다 보이는 버튼 · 뒤돌아보기 · 협력자 교섭·협력자 보기 누르고 있기 (부르기 확인은 지움)
// 이전 VERSION: v0.8.2-web.1 — 2026-11-29 — 확인 더함: '턴 시간 제한' 기본 꺼짐 → 내 왕 턴·내 판단이 시간이 지나도 기다리는지
// 이전 VERSION: v0.8.0-web.1 — 2026-11-27 — 브라우저(Playwright Chromium)에서 실제로 한 매치를 눌러 보며 확인 + 화면 찍기
// 실행: node game/gamble-web/tests/e2e.js [화면 저장 폴더]
// 확인: 페이지 오류 0 · 준비 → 왕(내 테이블 ↔ 상대 보기) → 상대 테이블(불빛·뒤돌아보기) → 판단 → 결과 → … → 매치 끝까지 · 엿보기 게이지·'!' · 협력자 교섭·보기(누르고 있기)
"use strict";
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const outDir = process.argv[2] || path.join(__dirname, "shots");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1312, height: 824 }, deviceScaleFactor: 1 });
  const errors = [], seen = {};
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html"));
  await page.waitForFunction(() => window.__gm && window.__gm.game);
  await page.waitForTimeout(1200); // 글꼴
  const shot = async (name) => { await page.screenshot({ path: path.join(outDir, name + ".png") }); console.log(`[E2E] shot=${name}`); };
  const st = () => page.evaluate(() => {
    const g = window.__gm.game;
    return { phase: g.phase, king: g.king, slave: g.slave, actor: g.actor(), committed: g.committed.slice(), hand: g.hands[0].slice(),
      objects0: g.objects[0].slice(), objects1: g.objects[1].slice(), marks: g.marks.slice(), over: g.is_over(), result: !document.getElementById("result").hidden,
      view: window.__gm.view.mode, peekOpp: window.__gm.view.peek_opp, scores: g.scores.slice(), strikes: g.strikes.slice(), round: g.round_index,
      lookingBack0: g.looking_back[0], lookingBack1: g.looking_back[1], alerted0: g.alerted[0],
      coverDisabled: document.getElementById("act-cover").disabled, coverSub: document.querySelector("#act-cover .sub").textContent,
      negotiating: g.negotiating[0], deal: g.acc_deal[0], lamp0: g.acc_lamp[0], lamp1: g.acc_lamp[1], caughtMe: g.strikes[0],
      info: g.info_done, infoSource: g.info_source, gaze0: g.gaze[0], gaze1: g.gaze[1], ask: g.ask_expose, voidNext: g.void_next,
      askVisible: !document.getElementById("ask-row").hidden, resultBtnVisible: !document.getElementById("btn-result").hidden,
      buttons: Array.from(document.querySelectorAll("#act-list .act")).filter((b) => !b.hidden).map((b) => b.id.slice(4)) };
  });
  const toPage = async (x, y) => {
    const r = await page.evaluate(() => { const b = document.getElementById("stage").getBoundingClientRect(); return [b.left, b.top, b.width / 1280]; });
    return [r[0] + x * r[2], r[1] + y * r[2]];
  };
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py); await page.mouse.click(px, py); };
  const moveStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py, { steps: 4 }); };
  const cardX = (i, n) => 640 + (i - (n - 1) / 2) * 106;
  const M_OBJ = [[1040, 560]], T_OBJ = [[800, 440]]; // 내가 든 물건 · 상대가 든 물건 (game.js 와 같게)
  const P = { IDLE: 0, KT: 1, ST: 2, JUDGE: 3, REVEALED: 4, OVER: 5 };
  const btnCheck = {}; // 단계마다 보이는 버튼 = 기대값
  const WANT = { "king,1": "view_opp,turnaround,random,cover,fake", "king,2": "turnaround",
    "slave,1": "negotiate,attention", "slave,2": "negotiate,acc_look,attention" };
  const noteButtons = (s) => {
    const key = `${s.king === 0 ? "king" : "slave"},${s.phase}`;
    if (!WANT[key] || btnCheck[key] !== undefined) return;
    btnCheck[key] = s.buttons.join(",") === WANT[key];
    console.log(`[E2E] buttons ${key} = ${s.buttons.join(",")} ok=${btnCheck[key]}`);
  };

  await shot("01_setup");
  const setupOpts = await page.evaluate(() => Array.from(document.querySelectorAll("#setup select")).map((x) => x.options.length));
  const setupOk = setupOpts.length === 1 && setupOpts[0] === 4;
  console.log(`[E2E] setup selects=${setupOpts.length} options=${setupOpts} ok=${setupOk}`);
  await page.click("#btn-start");
  await page.waitForTimeout(400);
  let s = await st();
  const heldOk = s.objects0.length === 1 && s.objects0[0] === "lighter" && s.objects1.length === 1;
  console.log(`[E2E] start phase=${s.phase} king=${s.king} view=${s.view} objects0=${s.objects0} objects1=${s.objects1} held_ok=${heldOk}`);
  // 1판: 내가 왕 — 내 테이블에서 카드 고르기
  await moveStage(640, 200); await page.waitForTimeout(300);
  await moveStage(cardX(0, s.hand.length), 728); await page.waitForTimeout(300);
  await shot("02_king_choose_mine");
  // 턴 시간 제한 끔(기본): 8배속으로 40초 넘게 기다려도 내 왕 턴이 그대로인지
  const timeChecked = await page.isChecked("#chk-time");
  await page.evaluate(() => window.__gm.setSpeed(8));
  await page.waitForTimeout(5200);
  await page.evaluate(() => window.__gm.setSpeed(1));
  s = await st();
  const timerText = await page.textContent("#timer-text");
  const untimedOk = !timeChecked && s.phase === P.KT && timerText === "제한 없음";
  console.log(`[E2E] untimed_king_wait checkbox=${timeChecked} phase=${s.phase} timer="${timerText}" ok=${untimedOk}`);
  noteButtons(s);
  const lockedOk = s.coverDisabled && !s.alerted0;
  console.log(`[E2E] defense_locked_before_alert disabled=${s.coverDisabled} sub="${s.coverSub}" ok=${lockedOk}`);
  // 상대 행동 창 (O): 열기 → '반사경 엿보기' 끄기 → AI 에 바로 적용 → 모두 켜기 → 닫기
  await page.keyboard.press("KeyO"); await page.waitForTimeout(300);
  await shot("02b_opts");
  await page.click('#opts input[data-key="peek"]'); await page.waitForTimeout(100);
  const peekOff = await page.evaluate(() => window.__gm.game.brains[1].allow.peek === false && window.__gm.oppAllow.peek === false);
  await page.click("#btn-opts-all"); await page.waitForTimeout(100);
  const allOn = await page.evaluate(() => Object.values(window.__gm.game.brains[1].allow).every((v) => v !== false) && document.querySelectorAll("#opts input:checked").length === 11);
  await page.click("#btn-opts-close"); await page.waitForTimeout(200);
  const optsOk = peekOff && allOn && (await page.isHidden("#opts"));
  console.log(`[E2E] opts peek_off=${peekOff} all_on=${allOn} ok=${optsOk}`);
  // 고르는 중 뒤돌아보기 (W) → 뒤 화면 → 다시 W → 내 카드
  await page.keyboard.press("KeyW"); await page.waitForTimeout(500);
  s = await st();
  const backChoosing = s.view === "back" && s.lookingBack0;
  await shot("02c_king_back_choosing");
  await page.keyboard.press("KeyW"); await page.waitForTimeout(300);
  s = await st();
  const backChoosingOk = backChoosing && s.view === "mine" && !s.lookingBack0;
  console.log(`[E2E] back_while_choosing ok=${backChoosingOk}`);
  // [상대 보기] 켜기 → 상대 테이블 (내 시선 = 상대를 봄) → 끄기 → 내 카드
  await page.keyboard.press("KeyV"); await page.waitForTimeout(500);
  s = await st();
  const viewOn = s.view === "theirs" && s.peekOpp && s.gaze0 === "face";
  await shot("03_king_view_opp");
  await page.keyboard.press("KeyV"); await page.waitForTimeout(300);
  s = await st();
  const viewOk = viewOn && s.view === "mine" && !s.peekOpp;
  console.log(`[E2E] view_opp on=${viewOn} back=${s.view} ok=${viewOk} lamp1=${s.lamp1}`);
  await clickStage(cardX(0, s.hand.length), 728);
  await page.waitForTimeout(300);
  s = await st();
  console.log(`[E2E] after_commit phase=${s.phase} view=${s.view} gaze1=${s.gaze1}`);
  noteButtons(s);
  await moveStage(640, 190); // 상대 얼굴 위 — '클릭: 뒤돌아보기'
  await page.waitForTimeout(250);
  await shot("04_watch_ai_hover_turn");
  let turned = false;
  s = await st();
  if (s.phase === P.ST) {
    await clickStage(640, 190); await page.waitForTimeout(500);
    s = await st();
    const ev = await page.evaluate(() => window.__gm.game.events.filter((e) => e.type === "turn_back").length);
    await shot("05_king_back_after_commit");
    turned = ev > 0 && (s.view === "back" || s.phase === P.KT); // 적중이면 무효 → 다시 고름
    if (s.view === "back") { await clickStage(640, 400); await page.waitForTimeout(300); s = await st(); turned = turned && s.view !== "back"; }
    console.log(`[E2E] turnaround_clicked turn_back=${ev} view_after=${s.view} ok=${turned}`);
  }
  // 노예가 내면 바로 결과 창 → '속임수를 밝힐까요?' (판단 시간 없음) — 답할 때까지 기다리는지 · '!' 가 떴으면 예, 아니면 아니오
  let askSeen = false, askWaitOk = false, sawMark = false;
  for (let i = 0; i < 400; i++) {
    s = await st();
    if (s.marks.some(Boolean)) sawMark = true;
    if (s.result || s.over || s.phase === P.KT) break;
    await page.waitForTimeout(100);
  }
  s = await st();
  if (s.result && s.askVisible) {
    askSeen = s.phase === P.REVEALED && s.ask && !s.resultBtnVisible;
    await shot("06_ask_after_reveal");
    await page.evaluate(() => window.__gm.setSpeed(8)); await page.waitForTimeout(1500); await page.evaluate(() => window.__gm.setSpeed(1));
    const s2 = await st(); askWaitOk = s2.phase === P.REVEALED && s2.ask && s2.askVisible;
    const yes = sawMark || s.marks.some(Boolean);
    await page.click(yes ? "#btn-ask-yes" : "#btn-ask-no"); await page.waitForTimeout(400);
    s = await st();
    await shot("07_after_answer");
    console.log(`[E2E] ask seen=${askSeen} waits=${askWaitOk} answered=${yes ? "yes" : "no"} void_next=${s.voidNext} ask_after=${s.ask} result_btn=${s.resultBtnVisible} left=${await page.evaluate(() => window.__gm.game.inspect_left[0])}`);
  } else console.log(`[E2E] ask not shown (result=${s.result} phase=${s.phase} — 상대 물건이 없거나 확인을 다 씀)`);
  if (s.result) { await shot("08_result"); }
  // 나머지는 4배속으로 끝까지
  await page.evaluate(() => window.__gm.setSpeed(4));
  let peekShot = false, negShot = false, accShot = false, mineSlaveShot = false, aiBackShot = false, steps = 0, negLog = "", accLog = "";
  const t0 = Date.now();
  const hold = async (id, ms1, name, ms2) => {
    const loc = page.locator("#act-" + id);
    if (!(await loc.isVisible()) || (await loc.isDisabled())) return false;
    await page.evaluate(() => window.__gm.setSpeed(1));
    const box = await loc.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down(); await page.waitForTimeout(ms1);
    await shot(name); await page.waitForTimeout(ms2); await page.mouse.up();
    await page.evaluate(() => window.__gm.setSpeed(4));
    await page.waitForTimeout(150);
    return true;
  };
  while (Date.now() - t0 < 240000) {
    s = await st();
    if (s.over) break;
    steps++;
    if (s.result) { await page.click(s.askVisible ? "#btn-ask-no" : "#btn-result"); await page.waitForTimeout(150); continue; }
    noteButtons(s);
    if (s.slave === 0 && s.lookingBack1 && !aiBackShot) { await page.evaluate(() => window.__gm.setSpeed(1)); await shot("17_ai_king_back"); aiBackShot = true; await page.evaluate(() => window.__gm.setSpeed(4)); }
    const myTurn = (s.phase === P.KT || s.phase === P.ST) && s.actor === 0 && s.committed[0] === -1;
    if (s.phase === P.KT && s.slave === 0 && !negShot && !s.deal) {
      // 상대(왕)가 고르는 중 — 협력자 교섭 버튼을 2.5초 넘게 누르고 있기
      if (await hold("negotiate", 900, "09_negotiate_hold", 1900)) {
        negShot = true; s = await st(); negLog = `deal=${s.deal} lamp0=${s.lamp0}`; console.log(`[E2E] negotiate ${negLog}`); continue;
      }
    }
    if (myTurn && s.phase === P.ST && s.deal && !accShot) {
      // 내가 고르는 중 — 협력자 보기 1.8초 누르고 있기
      if (!mineSlaveShot) { await moveStage(640, 600); await page.waitForTimeout(100); await shot("10_slave_mine_deal"); mineSlaveShot = true; }
      if (await hold("acc_look", 900, "11_acc_look_hold", 1300)) {
        accShot = true; s = await st(); accLog = `info=${s.infoSource} strikes=${s.strikes}`; console.log(`[E2E] acc_look ${accLog}`); continue;
      }
    }
    if (myTurn && s.phase === P.ST && !peekShot) {
      const mi = s.objects0.findIndex((k) => k === "lighter" || k === "cigcase");
      if (mi >= 0) {
        if (!mineSlaveShot) { await moveStage(640, 600); await page.waitForTimeout(100); await shot("10_slave_mine"); mineSlaveShot = true; }
        await moveStage(M_OBJ[mi][0], M_OBJ[mi][1] - 10); await page.waitForTimeout(200);
        await shot("12_peek_gauge"); await page.waitForTimeout(500);
        await shot("13_peek_done"); peekShot = true;
        s = await st(); console.log(`[E2E] peek info=${s.info}`);
      }
    }
    if (myTurn) {
      s = await st();
      if ((s.phase === P.KT || s.phase === P.ST) && s.actor === 0 && s.committed[0] === -1) { await clickStage(cardX(0, s.hand.length), 728); }
      await page.waitForTimeout(150); continue;
    }
    await page.waitForTimeout(120);
  }
  s = await st();
  await page.waitForTimeout(300);
  await shot("14_match_over");
  const evc = await page.evaluate(() => { const c = {}; for (const e of window.__gm.game.events) c[e.type] = (c[e.type] || 0) + 1; return c; });
  console.log(`[E2E] over=${s.over} rounds=${s.round + 1} scores=${s.scores} strikes=${s.strikes} steps=${steps} secs=${((Date.now() - t0) / 1000).toFixed(1)}`);
  console.log(`[E2E] events=${JSON.stringify(evc)}`);
  console.log(`[E2E] errors=${errors.length}`); for (const e of errors) console.log("  " + e);
  // 폰 너비에서 가로 스크롤 없는지
  await page.setViewportSize({ width: 400, height: 800 });
  await page.waitForTimeout(300);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await shot("15_phone_width");
  console.log(`[E2E] phone_horizontal_overflow=${overflow}`);
  const buttonsOk = Object.values(btnCheck).every(Boolean) && Object.keys(btnCheck).length >= 4;
  const inspectOnce = await page.evaluate(() => window.__gm.game.stats.inspect[0] <= 1 && window.__gm.game.stats.inspect[1] <= 1);
  console.log(`[E2E] summary ask_seen=${askSeen} ask_waits=${askWaitOk} setup=${setupOk} held=${heldOk} inspect_once=${inspectOnce} locked=${lockedOk} opts=${optsOk} back_choosing=${backChoosingOk} ai_king_back_seen=${aiBackShot} view_opp=${viewOk} turnaround=${turned} buttons=${buttonsOk} (${Object.keys(btnCheck).length} phases) negotiate=${negShot}(${negLog}) acc_look=${accShot}(${accLog})`);
  await browser.close();
  process.exit(errors.length === 0 && s.over && !overflow && setupOk && heldOk && inspectOnce && untimedOk && askSeen && askWaitOk && viewOk && turned && buttonsOk && negShot && lockedOk && optsOk && backChoosingOk ? 0 : 1);
})();
