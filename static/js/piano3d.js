// Learnmusic 首頁互動 3D 三角鋼琴（Three.js，程式建模，不需外部模型檔）
// 拖曳旋轉、點琴鍵或用電腦鍵盤 A–K 彈奏、捲動時琴蓋打開、可播放 I–IV–V–I 終止式。
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const W = 1.5, L = 1.9;              // 琴身寬、長（公尺）
const CASE_B = 0.62, CASE_H = 0.30;  // 琴身底部高度、琴身高度
const TOP = CASE_B + CASE_H;
const KEY_Y = 0.74;

function outline() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(W, 0); s.lineTo(W, 0.32);
  s.bezierCurveTo(W, 0.9, 0.62 * W, 1.05, 0.52 * W, 1.42);
  s.bezierCurveTo(0.44 * W, 1.72, 0.36 * W, L, 0.2 * W, L);
  s.quadraticCurveTo(0, L, 0, L - 0.22);
  s.lineTo(0, 0);
  return s;
}

function offsetPoly(pts, t) {
  let area = 0;
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a.x * b.y - b.x * a.y; }
  const sgn = area > 0 ? 1 : -1, n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p = pts[(i - 1 + n) % n], c = pts[i], q = pts[(i + 1) % n];
    const e1 = new THREE.Vector2(c.x - p.x, c.y - p.y).normalize(), e2 = new THREE.Vector2(q.x - c.x, q.y - c.y).normalize();
    const nx = -(e1.y + e2.y) * sgn, ny = (e1.x + e2.x) * sgn, len = Math.hypot(nx, ny) || 1;
    out.push(new THREE.Vector2(c.x + nx / len * t, c.y + ny / len * t));
  }
  return out;
}

function depthAt(poly, x) {
  let best = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if ((a.x - x) * (b.x - x) <= 0 && a.x !== b.x) { const y = a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x); if (y > best) best = y; }
  }
  return best;
}

function scoreTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 340;
  const g = c.getContext('2d');
  g.fillStyle = '#f6f0e2'; g.fillRect(0, 0, 512, 340);
  g.strokeStyle = '#333'; g.fillStyle = '#222'; g.lineWidth = 1.4;
  for (let sys = 0; sys < 4; sys++) {
    const y0 = 34 + sys * 78;
    for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(24, y0 + l * 8); g.lineTo(488, y0 + l * 8); g.stroke(); }
    g.font = '40px serif'; g.fillText(sys % 2 ? '𝄢' : '𝄞', 26, y0 + 32);
    for (let k = 0; k < 14; k++) {
      const x = 80 + k * 29, y = y0 + 32 - ((k * 5 + sys * 3) % 9) * 4;
      g.beginPath(); g.ellipse(x, y, 5, 3.6, -0.4, 0, 6.283); g.fill();
      g.beginPath(); g.moveTo(x + 4.5, y); g.lineTo(x + 4.5, y - 24); g.stroke();
      if (k % 4 === 3) { g.beginPath(); g.moveTo(x + 14, y0); g.lineTo(x + 14, y0 + 32); g.stroke(); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// 簡單的鋼琴音色合成（Web Audio）
let actx, master;
function audio() {
  if (!actx) {
    actx = window.__lmAudio || (window.__lmAudio = new (window.AudioContext || window.webkitAudioContext)());
    master = actx.createGain(); master.gain.value = 0.22;
    const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    master.connect(lp); lp.connect(actx.destination);
  }
  if (actx.state !== 'running') actx.resume();
  return actx;
}
function tone(midi, when = 0, vel = 1) {
  const ac = audio(), t = ac.currentTime + when, f = 440 * Math.pow(2, (midi - 69) / 12);
  const dur = Math.max(0.8, 3.2 - (midi - 40) * 0.035);
  const g = ac.createGain(); g.connect(master);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.006);
  g.gain.exponentialRampToValueAtTime(vel * 0.35, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  [[1, 1], [2, 0.45], [3, 0.2], [4, 0.1], [5, 0.05]].forEach(([h, a]) => {
    if (f * h > 9000) return;
    const o = ac.createOscillator(), og = ac.createGain();
    o.type = 'sine'; o.frequency.value = f * h * (1 + (h - 1) * 0.0008);
    og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.05);
  });
}


// 曲目（皆為公版古典／傳統曲，簡化改編）。格式：音名:拍數，和弦用 + 連接，R 為休止。
const SONGS = {
  twinkle: { bpm: 112, score:
    'C3+C4:1 C4:1 E3+G4:1 G4:1 F3+A4:1 A4:1 E3+G4:2 D3+F4:1 F4:1 C3+E4:1 E4:1 G2+D4:1 D4:1 C3+C4:2 ' +
    'C3+G4:1 G4:1 F3+F4:1 F4:1 C3+E4:1 E4:1 G2+D4:2 C3+G4:1 G4:1 F3+F4:1 F4:1 C3+E4:1 E4:1 G2+D4:2 ' +
    'C3+C4:1 C4:1 E3+G4:1 G4:1 F3+A4:1 A4:1 E3+G4:2 D3+F4:1 F4:1 C3+E4:1 E4:1 G2+D4:1 D4:1 C3+G3+C4:3' },
  joy: { bpm: 120, score:
    'C3+E4:1 E4:1 F4:1 G4:1 G2+G4:1 F4:1 E4:1 D4:1 C3+C4:1 C4:1 D4:1 E4:1 G2+E4:1.5 D4:0.5 D4:2 ' +
    'C3+E4:1 E4:1 F4:1 G4:1 G2+G4:1 F4:1 E4:1 D4:1 C3+C4:1 C4:1 D4:1 E4:1 G2+D4:1.5 C4:0.5 C3+G3+C4:3' },
  elise: { bpm: 132, score:
    'E5:0.5 D#5:0.5 E5:0.5 D#5:0.5 E5:0.5 B4:0.5 D5:0.5 C5:0.5 A2+A4:1 E3:0.5 A3:0.5 C4:0.5 E4:0.5 A4:0.5 ' +
    'E2+B4:1 E3:0.5 G#3:0.5 E4:0.5 G#4:0.5 B4:0.5 A2+C5:1 E3:0.5 A3:0.5 E4:0.5 ' +
    'E5:0.5 D#5:0.5 E5:0.5 D#5:0.5 E5:0.5 B4:0.5 D5:0.5 C5:0.5 A2+A4:1 E3:0.5 A3:0.5 C4:0.5 E4:0.5 A4:0.5 ' +
    'E2+B4:1 E3:0.5 G#3:0.5 E4:0.5 C5:0.5 B4:0.5 A2+A4:2' },
  bach: { bpm: 76, arp: [
    'C4 E4 G4 C5 E5', 'C4 D4 A4 D5 F5', 'B3 D4 G4 D5 F5', 'C4 E4 G4 C5 E5',
    'C4 E4 A4 E5 A5', 'C4 D4 F#4 A4 D5', 'B3 D4 G4 D5 G5', 'B3 C4 E4 G4 C5',
    'A3 C4 E4 G4 C5', 'D3 A3 D4 F#4 C5', 'G3 B3 D4 G4 B4'], end: 'C3+G3+C4+E4+G4+C5:4' },
};
function midiOf(n) {
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); if (!m) return null;
  return 12 * (Number(m[3]) + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}
function parseScore(song) {
  const ev = []; let t = 0;
  const push = (tok) => { const [ns, d] = tok.split(':'); const dur = Number(d);
    if (ns !== 'R') ev.push({ t, notes: ns.split('+').map(midiOf), dur }); t += dur; };
  if (song.arp) {
    for (const bar of song.arp) { const n = bar.split(' ');
      for (let r = 0; r < 2; r++) [0, 1, 2, 3, 4, 2, 3, 4].forEach((i) => push(n[i] + ':0.25')); }
    song.end.split(' ').forEach(push);
  } else song.score.trim().split(/\s+/).forEach(push);
  return { ev, total: t };
}

export function init(stage) {
  const canvas = document.createElement('canvas');
  canvas.className = 'piano-canvas';
  canvas.setAttribute('aria-label', '可互動的 3D 三角鋼琴，拖曳旋轉，點擊琴鍵彈奏');
  stage.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(2.3, 2.35, 4.1); camera.lookAt(0, 0.62, -0.1);

  const key = new THREE.SpotLight(0xffe2b0, 38, 12, 0.55, 0.6, 1.6);
  key.position.set(1.6, 4.2, 2.2); key.target.position.set(0, 0.6, -0.3);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.radius = 4;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x7f9dff, 1.6); rim.position.set(-3, 2.5, -3); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0x8899cc, 0x221811, 0.5));

  const floor = new THREE.Mesh(new THREE.CircleGeometry(2.6, 48), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // 材質
  const black = new THREE.MeshPhysicalMaterial({ color: 0x050507, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd4a24c, roughness: 0.28, metalness: 1 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.7, envMapIntensity: 0.4 });
  const lidM = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.3, envMapIntensity: 0.25, side: THREE.DoubleSide });
  const ivory = new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.35 });
  const ebony = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: 0.3, clearcoat: 0.6 });
  const pressedM = new THREE.MeshStandardMaterial({ color: 0xf0c060, roughness: 0.3, emissive: 0x8a5a10, emissiveIntensity: 0.6 });
  const ivoryHL = new THREE.MeshStandardMaterial({ color: 0xfff0cc, roughness: 0.35, emissive: 0x6b4a10, emissiveIntensity: 0.35 });
  const ebonyHL = new THREE.MeshPhysicalMaterial({ color: 0x3a2a12, roughness: 0.3, clearcoat: 0.6, emissive: 0x2a1a04, emissiveIntensity: 0.5 });
  const felt = new THREE.MeshStandardMaterial({ color: 0x7a1530, roughness: 0.95 });

  const turn = new THREE.Group(); scene.add(turn);
  const piano = new THREE.Group(); piano.position.set(-W / 2, 0, L / 2 - 0.25); turn.add(piano);
  const shadowed = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const add = (m, x, y, z) => { m.position.set(x, y, z); piano.add(shadowed(m)); return m; };

  // 琴身外框（中空）
  const shape = outline();
  const outer = shape.getPoints(28); if (outer[0].distanceTo(outer[outer.length - 1]) < 1e-4) outer.pop();
  const inner = offsetPoly(outer, 0.045);
  const rimShape = new THREE.Shape(outer); rimShape.holes.push(new THREE.Path(inner));
  const rimMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(rimShape, { depth: CASE_H, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2, curveSegments: 1 }), black);
  rimMesh.rotation.x = -Math.PI / 2; add(rimMesh, 0, CASE_B, 0);
  const bottom = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(outer)), black);
  bottom.rotation.x = -Math.PI / 2; add(bottom, 0, CASE_B + 0.002, 0);

  // 響板、鐵骨、琴弦
  const sbY = TOP - 0.13;
  const sb = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(inner)), wood);
  sb.rotation.x = -Math.PI / 2; sb.position.y = sbY; sb.receiveShadow = true; piano.add(sb);
  const plate = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(offsetPoly(inner, 0.07))), new THREE.MeshStandardMaterial({ color: 0xa8792e, roughness: 0.4, metalness: 0.85, envMapIntensity: 0.6 }));
  plate.rotation.x = -Math.PI / 2; plate.position.y = sbY + 0.03; piano.add(plate);
  add(new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.04, 0.12), gold), W / 2, sbY + 0.05, -0.14);
  const sv = [];
  for (let x = 0.07; x < W - 0.07; x += 0.011) {
    const d = depthAt(inner, x) - 0.09; if (d < 0.35) continue;
    sv.push(x, sbY + 0.07, -0.2, x, sbY + 0.07, -d);
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3));
  piano.add(new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: 0xc9c9c9, transparent: true, opacity: 0.35 })));
  // 制音器毛氈
  add(new THREE.Mesh(new THREE.BoxGeometry(W - 0.16, 0.02, 0.05), felt), W / 2, sbY + 0.085, -0.26);

  // 琴蓋（以低音側為軸）
  const lidPivot = new THREE.Group(); lidPivot.position.set(0, TOP + 0.004, 0); piano.add(lidPivot);
  const lid = shadowed(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 28 }), lidM));
  lid.rotation.x = -Math.PI / 2; lidPivot.add(lid);
  const stickX = 0.62 * W, stickZ = -0.9;
  const stick = add(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 1, 10), black), stickX, TOP, stickZ);

  // 鍵盤
  const keybed = add(new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, 0.06, 0.2), black), W / 2, KEY_Y - 0.045, 0.09);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.2), black), -0.025, KEY_Y, 0.09);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.2), black), W + 0.025, KEY_Y, 0.09);
  add(new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, 0.03, 0.025), black), W / 2, KEY_Y - 0.03, 0.2);
  add(new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, 0.01, 0.006), felt), W / 2, KEY_Y + 0.006, 0.004);
  const wk = W / 52, keys = new Map(), pickables = [];
  const whiteG = new THREE.BoxGeometry(wk * 0.93, 0.022, 0.15); whiteG.translate(0, 0, 0.075);
  const blackG = new THREE.BoxGeometry(wk * 0.58, 0.024, 0.095); blackG.translate(0, 0, 0.0475);
  let wi = 0;
  for (let m = 21; m <= 108; m++) {
    const isB = [1, 3, 6, 8, 10].includes(m % 12);
    const mesh = new THREE.Mesh(isB ? blackG : whiteG, isB ? ebony : ivory);
    if (isB) mesh.position.set(wi * wk, KEY_Y + 0.02, 0.006);
    else { mesh.position.set((wi + 0.5) * wk, KEY_Y, 0.006); wi++; }
    mesh.userData = { midi: m, base: mesh.material, t: 0 };
    mesh.castShadow = true; mesh.receiveShadow = true;
    piano.add(mesh); keys.set(m, mesh); pickables.push(mesh);
  }

  // 譜架與樂譜
  const desk = new THREE.Group(); desk.position.set(W / 2, TOP + 0.01, -0.16); desk.rotation.x = -0.28; piano.add(desk);
  const deskB = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.3, 0.014), black)); deskB.position.y = 0.15; desk.add(deskB);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.33), new THREE.MeshStandardMaterial({ map: scoreTexture(), roughness: 0.9 }));
  paper.position.set(0, 0.17, 0.009); paper.rotation.z = 0.01; desk.add(paper);

  // 琴腳、輪子、踏瓣
  const legG = new THREE.CylinderGeometry(0.05, 0.034, CASE_B - 0.04, 16);
  [[0.08, -0.12], [W - 0.08, -0.12], [0.3 * W, -L + 0.34]].forEach(([x, z]) => {
    add(new THREE.Mesh(legG, black), x, (CASE_B - 0.04) / 2 + 0.04, z);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.025, 16), gold), x, 0.05, z);
    add(new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 10), gold), x, 0.028, z);
  });
  add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.05), black), W / 2, 0.33, -0.42);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.08), black), W / 2, 0.06, -0.38);
  [-0.06, 0, 0.06].forEach((dx) => add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, 0.11), gold), W / 2 + dx, 0.075, -0.3));
  // 品牌金字（簡化成金色細條）
  add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.002), gold), W / 2, KEY_Y + 0.1, 0.002);

  // 尺寸
  function resize() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.fov = r.width / r.height < 1.1 ? 42 : 32;
    camera.updateProjectionMatrix();
  }
  resize(); new ResizeObserver(resize).observe(stage);

  // 互動：拖曳旋轉、點擊琴鍵
  let rotY = -0.35, target = -0.35, dragging = false, moved = 0, lastX = 0, idle = 0, hoverX = 0;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit && hit.object.userData.midi;
  }
  canvas.addEventListener('pointerdown', (e) => {
    const m = pick(e);
    if (m) { press(m); e.preventDefault(); return; }
    dragging = true; moved = 0; lastX = e.clientX; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect(); hoverX = ((e.clientX - r.left) / r.width) - 0.5;
    canvas.style.cursor = pick(e) ? 'pointer' : (dragging ? 'grabbing' : 'grab');
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    target += dx * 0.008; idle = 0;
  });
  const up = () => { dragging = false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  const pressed = new Set();
  function press(m, hold = 0.35, vel = 1, when = 0) {
    const k = keys.get(m); if (!k) return;
    tone(m, when, vel);
    setTimeout(() => { k.material = pressedM; k.userData.t = hold; pressed.add(k); }, when * 1000);
  }
  // 電腦鍵盤：白鍵 A S D F G H J K L ;，黑鍵（半音）W E T Y U O P；Z／X 切換八度
  const map = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16 };
  const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const nm = (m) => NAMES[m % 12] + (Math.floor(m / 12) - 1);
  let oct = 0;
  const label = stage.parentElement.querySelector('.oct-label');
  function setOct(o) {
    oct = Math.max(-3, Math.min(2, o));
    const lo = 60 + oct * 12, hi = lo + 16;
    for (const [m, k] of keys) {
      const isB = [1, 3, 6, 8, 10].includes(m % 12), inR = m >= lo && m <= hi;
      k.userData.base = inR ? (isB ? ebonyHL : ivoryHL) : (isB ? ebony : ivory);
      if (!pressed.has(k)) k.material = k.userData.base;
    }
    if (label) label.textContent = nm(lo) + '–' + nm(hi);
    if (typeof buildStrip === 'function' && strip) buildStrip();
    stage.parentElement.querySelectorAll('[data-oct]').forEach((b) => { b.disabled = (b.dataset.oct < 0 && oct <= -3) || (b.dataset.oct > 0 && oct >= 2); });
  }
  // 觸控琴鍵（手機、平板也能彈；與 3D 琴鍵同步）
  const strip = document.createElement('div'); strip.className = 'piano-keys'; strip.setAttribute('aria-label', '觸控琴鍵');
  stage.after(strip);
  const octBox = stage.querySelector('.piano-oct'); if (octBox) strip.after(octBox);
  function buildStrip() {
    const lo = 60 + oct * 12; strip.innerHTML = ''; let w = 0;
    const whites = [], blacks = [];
    for (let m = lo; m <= lo + 16; m++) {
      const isB = [1, 3, 6, 8, 10].includes(m % 12);
      const b = document.createElement('button'); b.type = 'button'; b.dataset.m = m;
      b.className = isB ? 'pk b' : 'pk w'; b.setAttribute('aria-label', nm(m));
      if (isB) { b.style.left = 'calc(' + (w / 10 * 100) + '% - 3.2%)'; blacks.push(b); }
      else { if (m % 12 === 0) b.textContent = nm(m); whites.push(b); w++; }
    }
    whites.concat(blacks).forEach((b) => strip.appendChild(b));
  }
  const held = new Map();
  strip.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.pk'); if (!b) return; e.preventDefault();
    press(Number(b.dataset.m)); b.classList.add('on'); held.set(e.pointerId, b);
  });
  const release = (e) => { const b = held.get(e.pointerId); if (b) { b.classList.remove('on'); held.delete(e.pointerId); } };
  strip.addEventListener('pointerup', release); strip.addEventListener('pointercancel', release); strip.addEventListener('pointerleave', release);
  stage.parentElement.querySelectorAll('[data-oct]').forEach((b) => b.addEventListener('click', () => setOct(oct + Number(b.dataset.oct))));
  setOct(0);
  let kbActive = false;
  new IntersectionObserver((en) => { kbActive = en[0].isIntersecting; }).observe(stage);
  window.addEventListener('keydown', (e) => {
    if (!kbActive || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const c = e.key.toLowerCase();
    if (c === 'z') { setOct(oct - 1); return; }
    if (c === 'x') { setOct(oct + 1); return; }
    if (c in map) { press(60 + oct * 12 + map[c]); e.preventDefault(); }
  });

  // 終止式 I–IV–V–I（C 大調）
  const chords = [[48, 64, 67, 72], [53, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72]];
  function cadence() {
    chords.forEach((c, i) => c.forEach((m) => press(m, 0.8, 0.7, i * 0.95)));
  }

  // 曲目播放
  let timers = [], playing = null, onEnd = null;
  function stopSong() { timers.forEach(clearTimeout); timers = []; playing = null; if (onEnd) { const f = onEnd; onEnd = null; f(); } }
  function playSong(id, done) {
    stopSong(); const song = SONGS[id]; if (!song) return;
    audio(); const { ev, total } = parseScore(song), spb = 60 / song.bpm;
    playing = id; onEnd = done || null;
    ev.forEach((e) => timers.push(setTimeout(() => e.notes.forEach((m) => press(m, Math.max(0.12, e.dur * spb * 0.8), 0.6)), e.t * spb * 1000)));
    timers.push(setTimeout(stopSong, (total * spb + 1.2) * 1000));
  }
  function toggleSong(id, done) { if (playing === id) { stopSong(); return false; } playSong(id, done); return true; }

  // 捲動開蓋
  let lidT = 0, lidA = 0;
  function scrollLid() {
    const r = stage.getBoundingClientRect();
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    lidT = Math.min(1, Math.max(0, (p - 0.18) / 0.32));
  }
  addEventListener('scroll', scrollLid, { passive: true }); scrollLid();

  // 迴圈（只在畫面內時繪製）
  let visible = true, last = performance.now();
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(loop); } }).observe(stage);
  function loop(now) {
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    idle += dt;
    if (!dragging && idle > 2.5) target += (-0.35 + Math.sin(now / 4000) * 0.35 + hoverX * 0.3 - target) * 0.01;
    rotY += (target - rotY) * 0.12; turn.rotation.y = rotY;
    lidA += (lidT * 0.62 - lidA) * 0.08; lidPivot.rotation.z = lidA;
    const h = stickX * Math.tan(lidA);
    stick.visible = h > 0.05; stick.scale.y = Math.max(0.001, h); stick.position.set(stickX, TOP + h / 2, stickZ);
    for (const k of pressed) {
      k.userData.t -= dt; k.rotation.x += ((k.userData.t > 0 ? 0.055 : 0) - k.rotation.x) * 0.45;
      if (k.userData.t <= 0 && k.rotation.x < 0.002) { k.rotation.x = 0; k.material = k.userData.base; pressed.delete(k); }
    }
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  stage.classList.remove('loading'); stage.classList.add('live');
  return { cadence, press, playSong, stopSong, toggleSong };
}
