// VERSION: v1.3 — 2026-12-01 — SOXL 본전 편: 그림 경로 이 편 · 자막 = SRT 조각(C.subs — 2줄 규칙) · 실루엣 빛 테두리(.spr.sil). 앞 편 scene_kit v1.2 를 복사.
// 이전 v1.2 — 2026-11-30 — 자막 글을 <span> 에 넣음 (검은 상자 배경 — 장면 파일 .sub span CSS · 사용자 지시 "자막 배경은 검은색으로 하고").
// 이전 v1.1 — 2026-11-30 — 자막을 다음 문장 시작까지 유지 (문장 사이 쉼마다 꺼졌다 켜지던 것 — 완성 mp4 점검에서 찾음 · 마지막 문장은 END 까지).
// 이전 v1.0 — 2026-11-30 — SOXL 가짜 반등 편 장면 공통 부품 (ch45.html v0.1 의 부품을 그대로 떼어 냄 — 도입~3장 ch03.html 이 씀).
//   쓰는 법: 장면 파일이 gsap · <자료>.js · sprites/sprites.js 뒤에 window.SCENE_DATA = {sent:[{n,s,e,text}] …} 를 정하고 이 파일을 읽음.
//   부품: shot(배경판 장면) · focus(카메라) · filt · spr/state/cycle(물건·사람 조각과 상태 칸) · show/hide/popIn/slideIn · big/lbl/tag/stamp/bubble/box ·
//         flash/shake/redPulse/rings · chip(장 이름표) · 자막(문장마다) · chart(선 그래프)/bars(하루 막대) · checklist(확인 목록) · S/E/W(문장·낱말 시각).
//   연구·교육용 — 투자 권유 아님.
"use strict";
const ST = document.getElementById("st");
const tl = gsap.timeline({ paused: true }); window.tl = tl;
const el = (html, p) => { const t = document.createElement("template"); t.innerHTML = html.trim(); const n = t.content.firstChild; (p || ST).appendChild(n); return n; };
const IMG = "../../../stock/source/soxl-hoebok-2026-12-01/images/";
const SP = "sprites/";
const C = window.SCENE_DATA;
const SN = {}; C.sent.forEach(x => { SN[x.n] = x; });
const S = n => SN[n].s, E = n => SN[n].e;
const W = (n, w) => { const x = SN[n]; const i = x.text.indexOf(w); return i < 0 ? x.s : +(x.s + (x.e - x.s) * (i / x.text.length)).toFixed(2); };
const END = C.sent[C.sent.length - 1].e + (window.END_PAD || 2.0);
const r1 = v => (Math.round(v * 10) / 10).toFixed(1), r2 = v => (Math.round(v * 100) / 100).toFixed(2);

// ───────── 기본 부품
function shot(a, b, plate, o) {                         // 배경판 장면: a 에 나타남 · b 에 사라짐
  o = o || {};
  const sc = el(`<div class="lay sc"></div>`);
  const shk = el(`<div class="lay"></div>`, sc);
  const cam = el(`<div class="lay cam"></div>`, shk);
  const wld = el(`<div class="lay wld"></div>`, cam);
  const img = plate ? el(`<img class="bg" src="${IMG}${plate}.jpg" alt="">`, wld) : null;
  if (img && o.filter) gsap.set(img, { filter: o.filter });
  if (img) tl.fromTo(img, { scale: 1, transformOrigin: o.origin || "50% 50%" }, { scale: 1 + (o.drift == null ? 0.05 : o.drift), duration: Math.max(1, b - a), ease: "none" }, a);
  if (o.dim) el(`<div class="lay" style="background:rgba(4,7,14,${o.dim})"></div>`, wld);
  el(`<div class="lay vig"></div>`, sc);
  const top = el(`<div class="lay"></div>`, sc);      // 카메라 밖 (글자·목록)
  tl.to(sc, { opacity: 1, duration: 0.4 }, a);
  tl.to(sc, { opacity: 0, duration: 0.4 }, b - 0.3);
  return { sc, shk, cam, wld, img, top, a, b };
}
function focus(P, t, fx, fy, z, dur) {                  // 세계 (fx, fy) 를 가운데로 z 배
  const x = Math.min(0, Math.max(1920 - 1920 * z, 960 - fx * z)), y = Math.min(0, Math.max(1080 - 1080 * z, 540 - fy * z));
  tl.to(P.cam, { scale: z, x, y, duration: dur || 1.2, ease: "power2.inOut" }, t);
}
const filt = (P, t, f, d) => P.img && tl.to(P.img, { filter: f, duration: d || 0.8 }, t);
function spr(par, names, cx, bottom, h, o) {           // 물건·사람 조각 (가운데 x · 바닥 y · 높이 h) — names[0] 이 처음 보임
  o = o || {};
  const [w0, h0] = window.SPR[names[0]]; const w = h * w0 / h0;
  const n = el(`<div class="spr" style="left:${cx - w / 2}px;top:${bottom - h}px;width:${w}px;height:${h}px;opacity:0"></div>`, par);
  n._imgs = names.map((nm, i) => el(`<img src="${SP}${nm}.png" alt="" class="${i === 0 ? "on" : ""}">`, n));
  if (o.flip) gsap.set(n, { scaleX: -1 });
  if (/^SIL-/.test(names[0])) n.classList.add("sil");
  return n;
}
function state(n, t, k) { n._imgs.forEach((im, i) => tl.set(im, { opacity: i === k ? 1 : 0 }, t)); }
function cycle(n, a, b, fps, seq) { let k = 0; for (let t = a; t < b; t += 1 / fps) { state(n, +t.toFixed(3), seq[k % seq.length]); k++; } }
const show = (n, t, d) => tl.to(n, { opacity: 1, duration: d || 0.35 }, t);
const hide = (n, t, d) => tl.to(n, { opacity: 0, duration: d || 0.3 }, t);
const popIn = (n, t, d) => tl.fromTo(n, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: d || 0.45, ease: "back.out(1.7)" }, t);
const slideIn = (n, t, dx, dy, d) => tl.fromTo(n, { opacity: 0, x: dx || 0, y: dy || 0 }, { opacity: 1, x: 0, y: 0, duration: d || 0.6, ease: "power3.out" }, t);
function big(par, html, x, y, t, b, size, cls) {
  const n = el(`<div class="big ${cls || ""}" style="left:${x}px;top:${y}px;font-size:${size || 120}px">${html}</div>`, par);
  tl.fromTo(n, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }, t);
  if (b) hide(n, b); return n;
}
function lbl(par, html, x, y, t, b, cls, size) {
  const n = el(`<div class="lbl ${cls || ""}" style="left:${x}px;top:${y}px;${size ? `font-size:${size}px` : ""}">${html}</div>`, par);
  tl.fromTo(n, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35 }, t); if (b) hide(n, b); return n;
}
function tag(par, html, x, y, t, b, cls) {
  const n = el(`<div class="tag ${cls || ""}" style="left:${x}px;top:${y}px">${html}</div>`, par);
  popIn(n, t, 0.35); if (b) hide(n, b); return n;
}
function stamp(par, html, x, y, t, b) { const n = el(`<div class="stamp" style="left:${x}px;top:${y}px">${html}</div>`, par); slideIn(n, t, -30, 0, 0.4); if (b) hide(n, b); return n; }
function bubble(par, text, x, y, t, b) { const n = el(`<div class="bub" style="left:${x}px;top:${y}px">${text}</div>`, par); tl.fromTo(n, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, t); if (b) hide(n, b); return n; }
function box(par, html, x, y, t, b) { const n = el(`<div class="box" style="left:${x}px;top:${y}px">${html}</div>`, par); popIn(n, t, 0.45); if (b) hide(n, b); return n; }
const FX = el(`<div class="lay fx" style="background:#fff"></div>`);
function flash(t, color) { tl.set(FX, { background: color || "#fff" }, t); tl.fromTo(FX, { opacity: 0 }, { opacity: 0.55, duration: 0.06, immediateRender: false }, t); tl.to(FX, { opacity: 0, duration: 0.35 }, t + 0.06); }
function shake(P, t, dur, amp) {
  const k = [], n = Math.round((dur || 0.5) / 0.05); amp = amp || 14;
  for (let i = 0; i < n; i++) { const f = 1 - i / n; k.push({ x: (i % 2 ? -1 : 1) * amp * f, y: ((i % 3) - 1) * amp * 0.5 * f, duration: 0.05 }); }
  k.push({ x: 0, y: 0, duration: 0.05 }); tl.to(P.shk, { keyframes: k }, t);
}
function redPulse(P, a, b) {
  const n = el(`<div class="lay fx" style="box-shadow:inset 0 0 220px 40px rgba(255,40,30,.5)"></div>`, P.sc);
  const reps = Math.max(1, Math.floor((b - a) / 0.9));
  tl.fromTo(n, { opacity: 0 }, { opacity: 1, duration: 0.45, yoyo: true, repeat: reps * 2 - 1, ease: "sine.inOut", immediateRender: false }, a);
}
function rings(par, x, y, t, color, n) {
  for (let k = 0; k < (n || 3); k++) {
    const r = el(`<div class="a" style="left:${x - 40}px;top:${y - 40}px;width:80px;height:80px;border-radius:50%;border:5px solid ${color || "#FFD400"};opacity:0"></div>`, par);
    tl.fromTo(r, { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 2.8, duration: 1.2, ease: "power1.out", immediateRender: false }, t + k * 0.35);
  }
}
function chip(text, a, b) { const n = el(`<div class="chip"><i></i>${text}</div>`); slideIn(n, a, -40, 0, 0.5); hide(n, b); }
// 자막
// 자막은 다음 문장이 시작할 때까지 그대로 (문장 사이 쉼에 꺼졌다 켜지지 않게 — srt_tool '자막 사이 빈 시간 없음' · 마지막 문장은 영상 끝까지)
(C.subs || C.sent).forEach((x, i, A) => { const nx = A[i + 1]; const n = el(`<div class="sub"><span>${x.text}</span></div>`); tl.set(n, { opacity: 1 }, x.s); tl.set(n, { opacity: 0 }, nx ? nx.s : Math.max(x.e, END)); });

// ───────── 그래프
function chart(par, data, bx, o) {                      // 선 그래프 — data [[날짜, 값]] · bx {x,y,w,h}
  o = o || {};
  const vs = data.map(d => d[1]); const mn = o.min ?? Math.min(...vs), mx = o.max ?? Math.max(...vs);
  const X = i => bx.x + i * bx.w / (data.length - 1), Y = v => bx.y + bx.h - (v - mn) * bx.h / (mx - mn);
  const idx = d => { let k = data.findIndex(p => p[0] >= d); return k < 0 ? data.length - 1 : k; };
  const svg = el(`<svg class="lay" viewBox="0 0 1920 1080" style="overflow:visible"></svg>`, par);
  const seg = (i0, i1, color, w, dash) => {
    const pts = data.slice(i0, i1 + 1).map((p, k) => `${X(i0 + k).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
    const pl = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    pl.setAttribute("points", pts); pl.setAttribute("fill", "none"); pl.setAttribute("stroke", color); pl.setAttribute("stroke-width", w || 7);
    pl.setAttribute("stroke-linejoin", "round"); pl.setAttribute("stroke-linecap", "round"); if (dash) pl.setAttribute("stroke-dasharray", dash);
    svg.appendChild(pl); return pl;
  };
  const draw = (pl, t, d) => { const L = pl.getTotalLength(); tl.fromTo(pl, { strokeDasharray: `0 ${L + 5}` }, { strokeDasharray: `${L + 5} 0`, duration: d || 1, ease: "power1.inOut" }, t); };
  const dot = (d, color, r, t) => { const i = idx(d); const c = el(`<div class="a" style="left:${X(i) - (r || 13)}px;top:${Y(data[i][1]) - (r || 13)}px;width:${2 * (r || 13)}px;height:${2 * (r || 13)}px;border-radius:50%;background:${color};opacity:0"></div>`, par); popIn(c, t, 0.3); return { x: X(i), y: Y(data[i][1]), n: c }; };
  const pt = d => { const i = idx(d); return { x: X(i), y: Y(data[i][1]) }; };
  return { svg, X, Y, idx, seg, draw, dot, pt, data };
}
function bars(par, rows, bx, t0, dt, o) {               // 하루 막대 — rows [[날짜, %]] · 0 기준선
  o = o || {}; const mx = o.max || Math.max(...rows.map(r => Math.abs(r[1])));
  const zy = bx.y + bx.h / 2, bw = bx.w / rows.length;
  el(`<div class="a" style="left:${bx.x}px;top:${zy}px;width:${bx.w}px;height:2px;background:rgba(255,255,255,.25)"></div>`, par);
  return rows.map((r, i) => {
    const h = Math.abs(r[1]) / mx * bx.h / 2; const up = r[1] >= 0;
    const n = el(`<div class="a" style="left:${bx.x + i * bw + bw * 0.15}px;top:${up ? zy - h : zy}px;width:${bw * 0.7}px;height:${Math.max(2, h)}px;background:${up ? (o.upColor || "#9AA7BF") : (o.dnColor || "#E06A5E")};border-radius:3px;opacity:0;transform-origin:50% ${up ? "100%" : "0%"}"></div>`, par);
    tl.fromTo(n, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.25 }, t0 + i * (dt || 0.03));
    return { n, x: bx.x + i * bw + bw / 2, top: up ? zy - h : zy, bot: up ? zy : zy + h, r };
  });
}
// 확인 목록 — items [[이름]] · 상태 표시 set(i, t, "x"|"v"|"hi")
function checklist(par, items, x, y, t, size, instant) {
  const n = el(`<div class="ck" style="left:${x}px;top:${y}px;${size ? `transform:scale(${size});transform-origin:0 0` : ""}"></div>`, par);
  const rows = items.map(it => el(`<div class="row"><div class="mk"><span class="x rd">✕</span><span class="v tl">✓</span></div><div>${it}</div></div>`, n));
  show(n, t, 0.2); if (instant) rows.forEach(r => tl.set(r, { opacity: 1 }, t)); else rows.forEach((r, i) => slideIn(r, t + i * 0.35, -40, 0, 0.45));
  return {
    n, rows,
    mark: (i, tt, k) => { const s = rows[i].querySelector(k === "x" ? ".x" : ".v"); tl.fromTo(s, { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, tt); tl.to(rows[i], { borderColor: k === "x" ? "#FF4D3D" : "#22C7B0", duration: 0.2 }, tt); },
    hi: (i, tt) => tl.to(rows[i], { borderColor: "#FFD400", scale: 1.05, duration: 0.25 }, tt),
    showAll: tt => rows.forEach(r => tl.set(r, { opacity: 1, x: 0 }, tt)),
  };
}

