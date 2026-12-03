// VERSION: v0.24.1-web.1 — 2026-12-03 — 모델 버퍼(base64)를 직접 풀어 blob: 주소로 넘김 — claude.ai 페이지 보안 정책(connect-src)이 data: 읽기를 막아
//   GLTFLoader 가 실패 → 2D 로만 뜨던 것 (사용자: "링크 열었는데 2D로만 나와")
// 이전 VERSION: v0.24.0-web.1 — 2026-12-03 — 3D 방 화면 (새 파일): 사용자가 올린 Sketchfab 모델 "The Room"(Delton Hulbert, CC-BY-4.0) 안에서 같은 규칙(core.js v0.23)으로 진행
//   사용자 지시 2026-12-03: "내가 올린 에셋으로 도박 게임 진행하는 방 만들어봐"
//   방 = assets/room/room.json + tex00~34 (.jpg 26 · 투명 있는 .png 9) (콘크리트 벽·천장 단열재·의자·매단 전구·철문 — 원본 텍스처 150MB → 512px JPG, 재질 specular-glossiness → metal-rough ·
//        glTF JSON 에 버퍼는 base64 로 넣음 — claude.ai 페이지가 .glb·.bin 을 올려 주지 않아서)
//   코드로 만든 것: 금속 테이블 · 카드(내 손 3묶음 = 장수만큼 쌓임 · 상대 손 뒷면 · 낸 카드 · 엿본 카드) · 생명력 토큰 · 상대(얼굴 없는 사람 — 빛나는 두 눈)
//     · 상대 몸의 숨길 곳 7곳(라이터·가슴·왼쪽/오른쪽 소매·모자·허리·신발 — 2D 표시·메모는 game.js 가 이 자리에 겹쳐 그림) · 술잔(장식)
//   화면: 낮은 해상도(480×300)로 그린 뒤 4×4 디더링·색 단계·비네트·노이즈 → 확대 (벅샷 룰렛류 PSX 느낌)
//   규칙·버튼·창·표시·메모는 game.js 그대로 — 이 파일은 그리기 · 마우스가 가리키는 손 카드(pick) · 글자 자리(anchors)만.
//   숨긴 정보(상대 포인트·속임수 여부)는 넘겨받지도 그리지도 않음 — 상대가 낸 카드는 공개 전엔 앞면 그림도 안 붙임.
// 연구·교육용 데모 — 실제 돈과 관계없음.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const GV = window.GambleView;
const { GameLog, RPS } = window.GambleCore;
const MODEL_URL = "assets/room/room.json"; // glTF JSON (GLTFLoader 는 확장자가 아니라 내용으로 판단)
const W = 1280, H = 800;            // game.js 무대 좌표
const LOW_W = 480, LOW_H = 300;     // 낮은 해상도 (PSX 느낌)
const CM = 0.01;                    // 모든 위치는 cm 로 적고 world 묶음이 m 로 줄임

// ───────────────────────── 배치 (cm) ─────────────────────────
const TABLE = { w: 130, d: 90, top: 74 };           // 금속 테이블 — 전구 바로 아래 (0, 248, -8)
const CHAIR_Z = -88;                               // 상대 의자 (모델의 의자를 옮김 · +z 를 바라봄)
const EYE = new THREE.Vector3(0, 130, 108);         // 내 눈
const LOOK = new THREE.Vector3(0, 101, -70);        // 기본 시선 = 상대 가슴께 (모자가 위 패널 아래로 오게)
const CARD = [7, 10];
const MY_HAND_Z = 24, MY_STACK_GAP = 15;            // 내 손 3묶음 (바위·보·가위)
const MY_PICK = new THREE.Vector3(0, TABLE.top + 0.15, 8), OPP_PICK = new THREE.Vector3(0, TABLE.top + 0.15, -14);
const SEEN_POS = new THREE.Vector3(19, 92, -10);
const BULB = new THREE.Vector3(0, 246, -8);
const STACK_MAX = 8;                                // 묶음마다 보이는 카드 수 (장수는 글자로)
// 상대 몸의 숨길 곳 (CheatRules.SPOT_NAMES_ALL 순서: 물건·가슴·왼쪽 소매·오른쪽 소매·모자·허리·신발) — 2D 화면과 같은 쪽(화면 왼쪽 = '왼쪽 소매')
const SPOTS = [
  new THREE.Vector3(36, TABLE.top + 4, -30),        // 물건 = 테이블 위 라이터
  new THREE.Vector3(-6, 112, -66),                  // 가슴
  new THREE.Vector3(-21, 84, -42),                  // 왼쪽 소매 (화면 왼쪽 팔)
  new THREE.Vector3(21, 84, -42),                   // 오른쪽 소매
  new THREE.Vector3(0, 165, -72),                   // 모자
  new THREE.Vector3(11, 84, -66),                   // 허리
  new THREE.Vector3(-42, TABLE.top + 6, -33),       // 신발 = 테이블 위에 올린 발 (옆으로 뻗으면 '내 모습' 칸과 겹쳐서)
];

let renderer, scene, world, camera, rt, postScene, postCam, postMat;
let bulbLight, bulbMesh;
const myStacks = [[], [], []], oppStacks = [[], [], []], life = { mine: [], opp: [] };
let myPick, oppPick, seenCard, lighter, opp = {};
const ray = new THREE.Raycaster();
let yaw = 0, pitch = 0;

// ───────────────────────── 카드 그림 (캔버스 텍스처 — 2D drawCard 와 같은 모양) ─────────────────────────
const texCache = new Map();
function cardTexture(card) {
  const key = card < 0 ? "back" : "c" + card;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas"); c.width = 140; c.height = 200;
  const x = c.getContext("2d");
  if (card < 0) {
    x.fillStyle = "#5a1216"; x.fillRect(0, 0, 140, 200);
    x.strokeStyle = "#b8343a"; x.lineWidth = 6; x.strokeRect(10, 10, 120, 180);
    x.lineWidth = 2; for (let i = -200; i < 200; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 200, 200); x.stroke(); }
  } else {
    x.fillStyle = "#efe7d2"; x.fillRect(0, 0, 140, 200);
    x.strokeStyle = "#1a1a1a"; x.lineWidth = 4; x.strokeRect(4, 4, 132, 192);
    const cx = 70, cy = 84, s = 34;
    if (card === 0) { x.fillStyle = "rgb(120,110,100)"; x.beginPath(); x.arc(cx, cy, s, 0, Math.PI * 2); x.fill(); }          // 바위
    else if (card === 1) { x.fillStyle = "rgb(60,120,190)"; x.fillRect(cx - s, cy - s, s * 2, s * 2); }                       // 보
    else { x.strokeStyle = "rgb(200,70,70)"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - s, cy - s); x.lineTo(cx + s, cy + s); x.moveTo(cx + s, cy - s); x.lineTo(cx - s, cy + s); x.stroke(); } // 가위
    x.fillStyle = "#1a1a1a"; x.textAlign = "center";
    x.font = '900 34px "Noto Sans KR", "Malgun Gothic", "WenQuanYi Zen Hei", sans-serif';
    x.fillText(RPS.CARD_NAMES[card], 70, 172);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
// 카드 = 앞면(+y) · 뒷면(-y) 두 장
function makeCard(scale = 1) {
  const g = new THREE.Group();
  const geo = new THREE.PlaneGeometry(CARD[0] * scale, CARD[1] * scale);
  const front = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cardTexture(-1), roughness: 0.75, emissive: 0x000000 }));
  front.rotation.x = -Math.PI / 2; front.receiveShadow = true;
  const back = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cardTexture(-1), roughness: 0.75 }));
  back.rotation.x = Math.PI / 2; back.receiveShadow = true;
  g.add(front, back); g.userData = { front, back, face: null, flip: Math.PI };
  return g;
}
function setFace(g, card) { if (g.userData.face !== card) { g.userData.face = card; g.userData.front.material.map = cardTexture(card); g.userData.front.material.needsUpdate = true; } }

// ───────────────────────── 만들기 ─────────────────────────
function std(color, rough = 0.8, metal = 0, extra = {}) { return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }); }
function box(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function noiseTexture(base, spots, n = 900) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  x.fillStyle = base; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < n; i++) { x.fillStyle = spots[i % spots.length]; x.globalAlpha = Math.random() * 0.35; x.fillRect(Math.random() * 128, Math.random() * 128, 1 + Math.random() * 3, 1 + Math.random() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; return t;
}
function buildTable() {
  const metal = std(0x4a4f4a, 0.55, 0.65, { map: noiseTexture("#5b605a", ["#2a2b28", "#7a6a50", "#8a8f88"]) });
  world.add(box(TABLE.w, 4, TABLE.d, metal, 0, TABLE.top - 2, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) world.add(box(4, TABLE.top - 4, 4, metal, sx * (TABLE.w / 2 - 6), (TABLE.top - 4) / 2, sz * (TABLE.d / 2 - 6)));
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(108, 68), std(0x1d3a2b, 1, 0, { map: noiseTexture("#1f3d2d", ["#10241a", "#2b5340"], 1400) }));
  felt.rotation.x = -Math.PI / 2; felt.position.set(0, TABLE.top + 0.05, 0); felt.receiveShadow = true; world.add(felt);
  // 장식: 술잔
  const glass = new THREE.Group();
  glass.add(new THREE.Mesh(new THREE.CylinderGeometry(3, 2.5, 8, 14, 1, true), std(0xcfe6e0, 0.1, 0, { transparent: true, opacity: 0.35, side: THREE.DoubleSide })));
  const drink = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.5, 4.5, 14), std(0x8a4a12, 0.2, 0, { transparent: true, opacity: 0.8 })); drink.position.y = -1.6; glass.add(drink);
  glass.position.set(-50, TABLE.top + 4, -8); world.add(glass);
}
function buildCards() {
  for (let c = 0; c < 3; c++) for (let i = 0; i < STACK_MAX; i++) { const g = makeCard(1); setFace(g, c); g.userData.front.userData.cardType = c; world.add(g); myStacks[c].push(g); }
  for (let c = 0; c < 3; c++) for (let i = 0; i < STACK_MAX; i++) { const g = makeCard(0.9); world.add(g); oppStacks[c].push(g); }
  myPick = makeCard(1.15); oppPick = makeCard(1.15); world.add(myPick, oppPick);
  seenCard = makeCard(0.85); seenCard.userData.front.material.emissive = new THREE.Color(0x2fb8d0); seenCard.userData.front.material.emissiveIntensity = 0.35; world.add(seenCard);
}
function buildLife() {
  // 생명력 = 붉게 빛나는 토큰 (내 쪽·상대 쪽) — 20칸까지
  const geo = new THREE.CylinderGeometry(1.9, 1.9, 1.2, 14);
  const mat = std(0x7a0f0f, 0.35, 0.2, { emissive: 0xc0281e, emissiveIntensity: 0.55 });
  for (const k of ["mine", "opp"]) for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.visible = false; world.add(m); life[k].push(m); }
}
function buildLighter() {
  // '물건' 곳 = 상대 앞 테이블 위 은색 라이터 (2D 화면과 같은 물건)
  lighter = new THREE.Group();
  lighter.add(box(3, 4.6, 1.6, std(0xb8b8bf, 0.25, 0.9), 0, 2.3, 0));
  const lid = box(3, 2, 1.6, std(0xccccd6, 0.2, 0.9), 0, 5.6, -0.2); lid.rotation.x = -0.5; lighter.add(lid);
  lighter.position.copy(SPOTS[0]).add(new THREE.Vector3(0, -4, 0)); lighter.rotation.y = 0.4;
  world.add(lighter);
}
// 상대: 얼굴 없는 사람 (어두운 머리 + 빛나는 두 눈) — 팔·다리는 두 마디 캡슐
function limb(r, mat) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, 1, 4, 8), mat); m.castShadow = true; m.userData.r = r; world.add(m); return m; }
function setLimb(m, a, b) {
  const d = new THREE.Vector3().subVectors(b, a), len = Math.max(0.01, d.length());
  m.position.copy(a).addScaledVector(d, 0.5);
  m.scale.set(1, len / (1 + 2 * m.userData.r), 1); // 캡슐 전체 높이(몸통 1 + 양끝 반구) → 두 점 사이 길이
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
}
function buildOpponent() {
  const suit = std(0x1c1d24, 0.85), skin = std(0x3c3430, 0.95), dark = std(0x0e0d10, 0.7);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(17, 34, 6, 12), suit); torso.scale.set(1.15, 1, 0.7); torso.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(5, 6, 10, 10), skin); neck.castShadow = true;
  const head = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(11, 18, 14), skin); skull.scale.set(0.95, 1.12, 1); skull.castShadow = true; head.add(skull);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xdfe6ff });
  const eyes = [-4, 4].map((x) => { const e = new THREE.Mesh(new THREE.SphereGeometry(1.25, 10, 8), eyeMat); e.position.set(x, 1.5, 10.2); head.add(e); return e; });
  // 모자 (숨길 곳 '모자' — 곳이 5개 넘을 때만, 2D 와 같음)
  const hat = new THREE.Group();
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 1.4, 24), dark); brim.position.y = 10; hat.add(brim);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(10, 11, 11, 20), dark); crown.position.y = 16; hat.add(crown);
  hat.traverse((o) => { if (o.isMesh) o.castShadow = true; }); head.add(hat);
  world.add(torso, neck, head);
  const legs = [limb(7, suit), limb(6, suit)], boot = box(10, 7, 17, dark, 0, 0, 0); world.add(boot);
  opp = {
    torso, neck, head, eyes, eyeMat, hat, legs, boot,
    arms: [0, 1].map(() => ({ up: limb(5.5, suit), lo: limb(4.6, suit), hand: (() => { const h = new THREE.Mesh(new THREE.SphereGeometry(4.2, 12, 8), skin); h.scale.set(1, 0.7, 1.3); h.castShadow = true; world.add(h); return h; })() })),
    yaw: 0,
  };
}

// ───────────────────────── 낮은 해상도 + 디더링 ─────────────────────────
function buildPost() {
  rt = new THREE.WebGLRenderTarget(LOW_W, LOW_H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: THREE.HalfFloatType });
  postMat = new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: rt.texture }, res: { value: new THREE.Vector2(LOW_W, LOW_H) }, time: { value: 0 }, exposure: { value: 1.6 }, levels: { value: 22.0 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform vec2 res; uniform float time, exposure, levels; varying vec2 vUv;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
      float bayer(vec2 p){ int x = int(mod(p.x, 4.0)), y = int(mod(p.y, 4.0)); int i = x + y * 4;
        float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return m[i] / 16.0; }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
      void main(){
        vec2 px = floor(vUv * res);
        vec3 c = texture2D(tDiffuse, (px + 0.5) / res).rgb * exposure;
        c = aces(c);
        c = pow(c, vec3(1.0 / 2.2));
        c *= vec3(1.0, 0.97, 0.9);                           // 누런 전구 빛
        float v = distance(vUv, vec2(0.5)); c *= smoothstep(0.85, 0.28, v);   // 비네트
        c += (hash(px) - 0.5) * 0.035;                        // 노이즈
        c = floor(c * levels + bayer(px)) / levels;           // 4×4 디더링 + 색 단계
        gl_FragColor = vec4(c, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  postScene = new THREE.Scene(); postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));
}

// ───────────────────────── 시작 ─────────────────────────
// 방 모델 읽기: room.json(같은 출처 fetch) → base64 버퍼를 직접 풀어 blob: 주소로 바꿈 → GLTFLoader.parse
//   (GLTFLoader 에 data: 주소를 주면 fetch 로 읽는데, claude.ai 페이지의 connect-src 엔 data: 가 없어 막힘 — blob: 은 허용)
async function loadRoom() {
  const res = await fetch(MODEL_URL);
  if (!res.ok) throw new Error(`모델 ${MODEL_URL} HTTP ${res.status}`);
  const json = await res.json(), blobs = [];
  for (const b of json.buffers || []) {
    const m = /^data:[^;,]*;base64,/.exec(b.uri || "");
    if (!m) continue;
    const bin = atob(b.uri.slice(m[0].length)), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    b.uri = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" })); blobs.push(b.uri);
  }
  const base = new URL(MODEL_URL, location.href).href.replace(/[^/]*$/, "");
  try { return await new GLTFLoader().parseAsync(JSON.stringify(json), base); }
  finally { for (const u of blobs) URL.revokeObjectURL(u); }
}

async function init() {
  const t0 = performance.now();
  const canvas = document.getElementById("room3d");
  GameLog.info("VIEW3D", { stage: "load_start", model: MODEL_URL, three: THREE.REVISION });
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // 색 변환·톤매핑은 postMat 이 직접
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  scene = new THREE.Scene(); scene.background = new THREE.Color(0x020203); scene.fog = new THREE.Fog(0x020203, 3.5, 8);
  world = new THREE.Group(); world.scale.setScalar(CM); scene.add(world);
  camera = new THREE.PerspectiveCamera(60, W / H, 0.05, 30);

  const gltf = await loadRoom();
  let meshes = 0;
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return; meshes++;
    o.receiveShadow = true; o.castShadow = !/wallsAndFloor|ceiling/.test(o.name);
    if (/chair/.test(o.name)) o.userData.chair = true;
  });
  world.add(gltf.scene);
  // 의자를 테이블 맞은편으로 (모델에선 방 한가운데 · +z 를 바라봄 = 나를 바라봄)
  // 노드 부모가 회전·축소돼 있어(Sketchfab 내보내기) 월드 좌표로 옮긴 뒤 부모 좌표로 되돌림
  world.updateMatrixWorld(true);
  const chairs = []; gltf.scene.traverse((o) => { if (o.userData.chair) chairs.push(o); });
  for (const o of chairs) { const wp = o.getWorldPosition(new THREE.Vector3()); wp.z += CHAIR_Z * CM; o.position.copy(o.parent.worldToLocal(wp)); }
  const tLoad = performance.now() - t0;

  buildTable(); buildCards(); buildLife(); buildLighter(); buildOpponent(); buildPost();
  bulbLight = new THREE.PointLight(0xffc98a, 9, 0, 2); bulbLight.position.copy(BULB).multiplyScalar(CM).add(new THREE.Vector3(0, -0.06, 0));
  bulbLight.castShadow = true; bulbLight.shadow.mapSize.set(512, 512); bulbLight.shadow.bias = -0.002; bulbLight.shadow.camera.near = 0.05;
  scene.add(bulbLight);
  bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(4, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c8 })); bulbMesh.position.copy(BULB).add(new THREE.Vector3(0, -4, 0)); world.add(bulbMesh);
  const fill = new THREE.PointLight(0x5f8a78, 0.9, 0, 2); fill.position.set(0, 1.6, -2.4); scene.add(fill); // 철문 쪽 희미한 초록빛
  scene.add(new THREE.HemisphereLight(0x2a3340, 0x0a0806, 0.25));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { for (const t of texCache.values()) t.dispose(); texCache.clear(); for (const g of [...myStacks.flat(), ...oppStacks.flat(), myPick, oppPick, seenCard]) { const f = g.userData.face; g.userData.face = null; setFace(g, f === null ? -1 : f); } });

  GameLog.info("VIEW3D", { stage: "ready", ms_load: Math.round(tLoad), ms_total: Math.round(performance.now() - t0), meshes, low_res: `${LOW_W}x${LOW_H}` });
  window.__room3d = { scene, world, camera, opp, oppPick, model: gltf.scene, THREE }; // 시험·디버그용 손잡이
  GV.attach(api);
}

// ───────────────────────── 매 프레임 ─────────────────────────
const tmp = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
function lerp(a, b, k) { return a + (b - a) * k; }

function update(s) {
  const { game, view, clock } = s, dt = s.dt || 0.016, k = 1 - Math.exp(-dt * 10);
  const revealed = game.revealed, spots = game.cfg.spots;
  // 카메라: 마우스 쪽으로 고개를 조금만 (가리키던 카드·곳이 커서 밑에서 빠져나가지 않게)
  const mx = s.mouse[0] / W - 0.5, my = s.mouse[1] / H - 0.5;
  yaw = lerp(yaw, -mx * 0.14, 1 - Math.exp(-dt * 3)); pitch = lerp(pitch, -my * 0.12, 1 - Math.exp(-dt * 3));
  camera.position.set(EYE.x * CM, EYE.y * CM + Math.sin(clock * 1.3) * 0.004, EYE.z * CM);
  tmp.copy(LOOK).sub(EYE).normalize(); tmp.applyAxisAngle(UP, yaw);
  tmp.applyAxisAngle(new THREE.Vector3().crossVectors(tmp, UP).normalize(), pitch);
  camera.lookAt(camera.position.clone().add(tmp));

  // 전구: 가끔 깜빡임
  const fl = Math.sin(clock * 23) * Math.sin(clock * 7.1) > 0.92 ? 0.45 : 1;
  bulbLight.intensity = 9 * fl * (0.96 + Math.sin(clock * 3) * 0.04); bulbMesh.material.color.setScalar(fl < 1 ? 0.5 : 1);

  // 내 손 3묶음 (장수만큼 쌓임 — 위 카드를 가리키면 묶음이 들림) · 낸 카드는 이미 손에서 빠져 있음
  const canPick = s.myPickTurn;
  for (let c = 0; c < 3; c++) {
    const n = game.hands[0][c], hov = canPick && view.hover_card === c, x = (c - 1) * MY_STACK_GAP;
    for (let i = 0; i < STACK_MAX; i++) {
      const g = myStacks[c][i]; g.visible = i < Math.min(n, STACK_MAX); if (!g.visible) continue;
      const target = new THREE.Vector3(x + i * 0.25, TABLE.top + 0.6 + i * 0.35 + (hov ? 2.5 : 0), MY_HAND_Z - i * 0.25 - (hov ? 2 : 0));
      g.position.lerp(target, k); g.rotation.set(0.5, -(c - 1) * 0.08, 0);
      g.userData.front.material.emissive.setHex(hov && i === Math.min(n, STACK_MAX) - 1 ? 0x6a5410 : 0x000000);
    }
  }
  // 상대 손 3묶음 (뒷면 — 장수는 공개 정보)
  for (let c = 0; c < 3; c++) {
    const n = game.hands[1][c];
    for (let i = 0; i < STACK_MAX; i++) {
      const g = oppStacks[c][i]; g.visible = i < Math.min(n, STACK_MAX); if (!g.visible) continue;
      setFace(g, -1); g.position.set((c - 1) * 10 + 2, TABLE.top + 0.2 + i * 0.32, -33 - (c - 1) * 0.5); g.rotation.set(0, Math.PI + (c - 1) * 0.15, Math.PI);
    }
  }
  // 낸 카드: 내 것 = 앞면 · 상대 것 = 공개 전 뒷면(앞면 그림도 안 붙임) → 공개 때 뒤집힘
  myPick.visible = game.picked[0] >= 0; if (myPick.visible) { setFace(myPick, game.picked[0]); myPick.position.copy(MY_PICK); myPick.rotation.set(0, 0, 0); }
  oppPick.visible = game.picked[1] >= 0;
  if (oppPick.visible) {
    setFace(oppPick, revealed ? game.picked[1] : -1);
    oppPick.userData.flip = lerp(oppPick.userData.flip, revealed ? 0 : Math.PI, 1 - Math.exp(-dt * 8));
    oppPick.position.copy(OPP_PICK).add(new THREE.Vector3(0, Math.sin(oppPick.userData.flip) * 4, 0));
    oppPick.rotation.set(0, Math.PI, oppPick.userData.flip);
  } else oppPick.userData.flip = Math.PI;
  // 엿본 카드 (내가 나중에 내는 판 · 속임수로 본 것) — 공중에 푸른빛
  seenCard.visible = game.second === 0 && game.info >= 0 && !revealed;
  if (seenCard.visible) { setFace(seenCard, game.info); seenCard.position.copy(SEEN_POS).add(new THREE.Vector3(0, Math.sin(clock * 2) * 0.8, 0)); seenCard.rotation.set(0.9, -0.25, 0); }
  // 생명력 토큰
  const row = (arr, n, x0, z0) => { for (let i = 0; i < arr.length; i++) { const m = arr[i]; m.visible = i < n; if (m.visible) m.position.set(x0 + (i % 5) * 4.4, TABLE.top + 0.6 + Math.floor(i / 5) * 1.25, z0 + Math.floor(i / 5) * 0.3); } };
  row(life.mine, game.hp[0], -54, 30); row(life.opp, game.hp[1], 16, -22);
  // 숨길 곳 물건: 라이터(물건) · 모자 · 신발 — 곳 수에 들 때만 (2D 와 같음)
  lighter.visible = spots > 0; opp.hat.visible = spots > 4;
  updateOpponent(s, k, spots);
}

function updateOpponent(s, k, spots) {
  const { clock } = s;
  opp.yaw = lerp(opp.yaw, Math.sin(clock * 0.7) * 0.12, k);
  const base = new THREE.Vector3(0, 60, CHAIR_Z + 6);
  opp.torso.position.set(base.x, base.y + 36, base.z); opp.torso.rotation.set(0.12, opp.yaw * 0.25, 0);
  opp.neck.position.set(0, base.y + 70, base.z + 4);
  opp.head.position.set(0, base.y + 86, base.z + 6); opp.head.rotation.set(0.12, opp.yaw, 0);
  const blink = (clock % 4.3) < 0.12 ? 0.1 : 1; for (const e of opp.eyes) e.scale.set(1, blink, 1);
  const sh = [new THREE.Vector3(-22, base.y + 62, base.z + 6), new THREE.Vector3(22, base.y + 62, base.z + 6)];
  const hands = [new THREE.Vector3(-16, 77, -34), new THREE.Vector3(16, 77, -34)];
  for (let i = 0; i < 2; i++) {
    const a = opp.arms[i], h = hands[i], s0 = sh[i];
    const elbow = new THREE.Vector3().addVectors(s0, h).multiplyScalar(0.5).add(new THREE.Vector3(i ? 9 : -9, -12, 4));
    setLimb(a.up, s0, elbow); setLimb(a.lo, elbow, h); a.hand.position.copy(h);
  }
  // 다리: 한쪽(화면 왼쪽) 발을 테이블 위에 올림 — '신발' 곳이 있을 때만
  const showShoe = spots > 6;
  for (const l of opp.legs) l.visible = showShoe; opp.boot.visible = showShoe;
  if (showShoe) {
    const hip = new THREE.Vector3(-12, base.y + 6, base.z + 4), knee = new THREE.Vector3(-30, 96, -54), foot = SPOTS[6].clone().add(new THREE.Vector3(0, -1, -4));
    setLimb(opp.legs[0], hip, knee); setLimb(opp.legs[1], knee, foot);
    opp.boot.position.copy(SPOTS[6]).add(new THREE.Vector3(0, -2.5, 1)); opp.boot.rotation.set(0, 0.3, 0);
  }
}

function project(v) { const p = v.clone().multiplyScalar(CM).project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }

const api = {
  render(s) {
    const c = renderer.domElement, want = s.canvasSize;
    if (c.width !== want[0] || c.height !== want[1]) renderer.setSize(want[0], want[1], false);
    update(s);
    postMat.uniforms.time.value = (s.clock || 0) % 100;
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  },
  // 무대 좌표 p → 가리키는 내 손 카드 종류 (0 바위 · 1 보 · 2 가위, 없으면 −1)
  pick(p) {
    if (!camera) return { card: -1 };
    ray.setFromCamera(new THREE.Vector2(p[0] / W * 2 - 1, -(p[1] / H * 2 - 1)), camera);
    const objs = []; for (let c = 0; c < 3; c++) for (const g of myStacks[c]) if (g.visible) objs.push(g.userData.front);
    const hit = ray.intersectObjects(objs, false)[0];
    return { card: hit ? hit.object.userData.cardType : -1 };
  },
  // 2D 글자·표시를 붙일 자리 (무대 좌표) — 상대 곳은 game.js 가 클릭 판정에도 씀
  anchors() {
    if (!camera) return null;
    return {
      spots: SPOTS.map((v) => project(v)),
      myCard: project(MY_PICK), oppCard: project(OPP_PICK), seen: project(SEEN_POS.clone().add(new THREE.Vector3(0, 9, 0))),
      hand: [0, 1, 2].map((c) => project(new THREE.Vector3((c - 1) * MY_STACK_GAP, TABLE.top, MY_HAND_Z + 6))),
      handTop: [0, 1, 2].map((c) => project(new THREE.Vector3((c - 1) * MY_STACK_GAP, TABLE.top + 6, MY_HAND_Z - 6))),
      // 묶음 맨 위 카드 가운데 (없으면 null) — 시험·글자 자리
      handCard: [0, 1, 2].map((c) => { const v = myStacks[c].filter((g) => g.visible); if (!v.length) return null; const p = v[v.length - 1].getWorldPosition(new THREE.Vector3()); const q = p.project(camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }),
    };
  },
};

if (GV && GV.register) {
  GV.register(() => init().catch((e) => { GameLog.warn("VIEW3D", { stage: "fail", why: String(e && e.message || e), next: "2D 화면으로 진행 — 로컬 서버로 열었는지·네트워크(cdn.jsdelivr.net) 확인" }); GV.fail(String(e && e.message || e)); }));
}
