// VERSION: v0.24.1-web.1 — 2026-12-03 — 페이지를 claude.ai 페이지와 같은 보안 정책(CSP)으로 엶 — data: 읽기 막힘 같은 실패를 여기서 잡게
// 이전 VERSION: v0.24.0-web.1 — 2026-12-03 — 3D 방 시험 (새 파일): 로컬 서버로 열고 CDN(three.js) 요청은 로컬 사본으로 돌림
//   확인: 3D 붙음 · 곳 7개(모자·신발 보임) · 3D 손 묶음을 화면에서 클릭해 카드 냄 · 3D 몸에 투영된 상대 곳 클릭 = 메모 · 상대 카드 공개 전 앞면 그림 없음 ·
//         V 로 2D ↔ 3D · 한 매치 끝까지(생명력) · 오류 0 · 장면 사진
// 사용: node game/gamble-web/tests/e2e3d.js <사진 폴더> <three 폴더(npm i three@0.160.0 → node_modules/three)>
// 연구·교육용 데모 — 실제 돈과 무관.
"use strict";
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const outDir = process.argv[2] || "/tmp/shots3d";
const threeDir = process.argv[3];
if (!threeDir || !fs.existsSync(path.join(threeDir, "build/three.module.js"))) { console.error("[E2E3D] three 폴더가 필요해요 (npm i three@0.160.0 → node_modules/three)"); process.exit(2); }
fs.mkdirSync(outDir, { recursive: true });
// claude.ai 페이지의 보안 정책 (2026-12-03 확인한 것 — connect-src 에 data: 없음)
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net/npm/; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "img-src 'self' data: blob:; font-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self' blob: https://fonts.googleapis.com https://fonts.gstatic.com; worker-src 'self' blob:";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".css": "text/css; charset=utf-8" };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html");
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  const head = { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" };
  if (path.extname(f) === ".html") head["Content-Security-Policy"] = CSP;
  res.writeHead(200, head); fs.createReadStream(f).pipe(res);
});
(async () => {
  await new Promise((r) => server.listen(0, r));
  const port = server.address().port, t0 = Date.now();
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const page = await browser.newPage({ viewport: { width: 1312, height: 824 }, deviceScaleFactor: 1 });
  const errors = [], logs = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error") errors.push("console: " + t); if (/\[(VIEW3D|VIEW)\]/.test(t)) logs.push(t); });
  await page.route("https://cdn.jsdelivr.net/npm/three@0.160.0/**", (route) => route.fulfill({ path: path.join(threeDir, route.request().url().split("three@0.160.0/")[1]), contentType: "text/javascript" }));
  await page.route("https://fonts.googleapis.com/**", (r) => r.fulfill({ body: "", contentType: "text/css" }));
  await page.goto(`http://127.0.0.1:${port}/index.html`);
  await page.waitForFunction(() => window.__gm && (window.__gm.view3d.on || window.__gm.view3d.state === "fail"), null, { timeout: 60000 });
  const shot = async (name) => { await page.screenshot({ path: path.join(outDir, name + ".png") }); console.log(`[E2E3D] shot=${name}`); };
  const P = await page.evaluate(() => window.GambleCore.Phase);
  const st = () => page.evaluate(() => { const g = window.__gm.game; return { phase: g.phase, first: g.first, second: g.second, hp: g.hp.slice(), ask: g.ask, hands: g.hands.map((h) => h.slice()), picked: g.picked.slice(), revealed: g.revealed, over: g.is_over(), spots: g.cfg.spots,
    resultVis: !document.getElementById("result").hidden, setupVis: !document.getElementById("setup").hidden, v3: window.__gm.view3d.state, on: window.__gm.view3d.on }; });
  const toPage = (x, y) => page.evaluate(([x, y]) => { const r = document.getElementById("stage").getBoundingClientRect(); return [r.left + x * r.width / 1280, r.top + y * r.height / 800]; }, [x, y]);
  const clickStage = async (x, y) => { const [px, py] = await toPage(x, y); await page.mouse.move(px, py, { steps: 3 }); await page.waitForTimeout(60); await page.mouse.click(px, py); };
  const anchors = () => page.evaluate(() => window.__gm.view3d.anchors);
  const checks = { attached: false, click3d: false, memo3d: false, opp_face_hidden: false, toggle: false, over: false };
  checks.attached = (await st()).v3 === "on";
  console.log(`[E2E3D] view3d=${(await st()).v3} ok=${checks.attached}`);
  // 준비: 곳 7개(모자·신발까지) · 생명력 3 · 장수 3 (빨리 끝나게) · AI 막기·블러핑 제한 끔(e2e.js 와 같음)
  await page.fill("#cfg-per", "3"); await page.fill("#cfg-hp", "3"); await page.fill("#cfg-spots", "7");
  await page.evaluate(() => { window.__gm.oppAllow.block = false; window.__gm.oppAllow.bluff_limit = false; });
  await shot("01_setup_over_3d");
  await page.click("#btn-start"); await page.waitForTimeout(500);
  await page.mouse.move(...(await toPage(640, 430))); await page.waitForTimeout(900);
  await shot("02_room_first_turn");
  let s, steps = 0, clicked = 0, toggled = false;
  await page.evaluate(() => window.__gm.setSpeed(4));
  while (Date.now() - t0 < 420000) {
    s = await st(); if (s.over) break; steps++;
    if (s.phase === P.REVEALED && s.ask && s.first === 0) { await page.keyboard.press("Enter"); await page.waitForTimeout(120); continue; }
    if (s.resultVis) { await page.keyboard.press("Enter"); await page.waitForTimeout(100); continue; }
    // 상대가 낸 카드: 공개 전엔 앞면 그림이 없어야 (뒷면 무늬만)
    if (!checks.opp_face_hidden && s.picked[1] >= 0 && !s.revealed) {
      const face = await page.evaluate(() => window.__room3d.oppPick.userData.face);
      checks.opp_face_hidden = face === -1; console.log(`[E2E3D] opp picked hidden face=${face} ok=${checks.opp_face_hidden}`);
    }
    // 상대 몸 곳(3D 위치에 투영) 클릭 = 메모 '의심'
    if (!checks.memo3d && s.phase === P.FIRST_PICK && s.first === 0) {
      const a = await anchors(); const [x, y] = a.spots[1];
      await page.evaluate(() => window.__gm.setSpeed(1));
      await clickStage(x, y); await page.waitForTimeout(150);
      const mm = await page.evaluate(() => window.__gm.memo[1]); checks.memo3d = mm === "q";
      await shot("03_memo_on_3d_chest"); console.log(`[E2E3D] memo click on projected chest (${x.toFixed(0)},${y.toFixed(0)}) memo=${mm} ok=${checks.memo3d}`);
      await clickStage(x, y); await clickStage(x, y); await clickStage(x, y); // 아님 → 포인트 → 지움 (원래대로)
      await page.evaluate(() => window.__gm.setSpeed(4));
      continue;
    }
    const mine = await page.evaluate(() => { const g = window.__gm.game; return g.actor() === 0 && (g.phase === 1 || g.phase === 2) && g.picked[0] === -1; });
    if (mine) {
      const c = s.hands[0].findIndex((n) => n > 0); const a = await anchors(); const [x, y] = a.handCard[c];
      await clickStage(x, y); await page.waitForTimeout(150);
      const after = await st();
      if (after.picked[0] === c || after.phase !== s.phase) { clicked++; if (!checks.click3d) { checks.click3d = after.picked[0] === c || after.revealed; console.log(`[E2E3D] 3D hand click card=${c} picked=${after.picked[0]} ok=${checks.click3d}`); } }
      if (!toggled && clicked === 2) {
        await page.keyboard.press("KeyV"); await page.waitForTimeout(250); const v2d = await page.evaluate(() => window.__gm.view3d.on); await shot("05_toggle_2d");
        await page.keyboard.press("KeyV"); await page.waitForTimeout(250); const v3d = await page.evaluate(() => window.__gm.view3d.on);
        checks.toggle = !v2d && v3d; toggled = true; console.log(`[E2E3D] toggle V → 2D on=${v2d} → 3D on=${v3d} ok=${checks.toggle}`);
      }
      if (clicked === 3) await shot("04_after_reveal");
      continue;
    }
    await page.waitForTimeout(60);
  }
  s = await st(); checks.over = s.over;
  await shot("06_end");
  const fps = await page.evaluate(() => new Promise((r) => { let n = 0; const t = performance.now(); const f = () => { n++; if (performance.now() - t < 1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); }));
  console.log(`[E2E3D] over=${s.over} hp=${s.hp} steps=${steps} clicked=${clicked} fps≈${fps} (소프트웨어 GL) secs=${((Date.now() - t0) / 1000).toFixed(1)}`);
  for (const l of logs) console.log("  " + l);
  console.log(`[E2E3D] checks=${JSON.stringify(checks)}`);
  console.log(`[E2E3D] errors=${errors.length}`); for (const e of errors) console.log("  " + e);
  await browser.close(); server.close();
  process.exit(errors.length || Object.values(checks).some((v) => !v) ? 1 : 0);
})().catch((e) => { console.error("[E2E3D] FAIL", e); server.close(); process.exit(1); });
