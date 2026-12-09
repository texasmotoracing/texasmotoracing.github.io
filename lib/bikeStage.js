/**
 * The 3D stage behind "The bike, taken apart" (same idea as longhornbajaracing.com).
 * Plain JS on purpose: three.js ships without TypeScript types, and this keeps the build free of @types/three.
 *
 * The model is public/models/tmr_bike.glb, exported from the master SolidWorks assembly by
 * MotoStudent_IX_CAD/_tools/web (one mesh per component, grouped by system, vehicle coordinates in metres:
 * origin at the front-tyre contact patch, +x forward, +y up, +z to the rider's right).
 *
 * Scroll drives everything through update(s), where s runs from 0 (title) to 7 (closing line):
 *   0 "The bike" · 1 "Taken apart" · 2–6 one chapter per system · 7 "Designed and built by students"
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Livery, by the material names written into the GLB. [colour (sRGB), metalness, roughness, clearcoat]
const LIVERY = {
  frame: ['#BF5700', 0.25, 0.42, 0.6], alu: ['#A9ADB3', 0.9, 0.32, 0], engine: ['#26282C', 0.55, 0.5, 0],
  engine2: ['#3A3C41', 0.7, 0.4, 0], fork: ['#C9A13E', 0.95, 0.22, 0.3], clamp: ['#1C1D20', 0.6, 0.4, 0],
  shock: ['#232427', 0.7, 0.35, 0], spring: ['#E8792B', 0.4, 0.35, 0.4], rim: ['#141417', 0.45, 0.4, 0.3],
  tyre: ['#0D0D0F', 0, 0.88, 0], disc: ['#BFC2C7', 1, 0.28, 0], caliper: ['#C8102E', 0.3, 0.35, 0.5],
  seat: ['#121214', 0, 0.95, 0], body: ['#F4F2EE', 0.05, 0.32, 1], body2: ['#0C1727', 0.15, 0.3, 1],
  screen: ['#15181E', 0.1, 0.05, 1],
};

// Where each part flies to when the bike comes apart (metres, vehicle axes). Matched against node names.
const EXPLODE = [
  ['side_fairing|:l', [0.1, -0.02, -0.42]], ['side_fairing|:r', [0.1, -0.02, 0.42]],
  ['carenat', [0.42, 0.22, 0]], ['cupula', [0.55, 0.42, 0]], ['part1', [0, 0.38, 0]],
  ['tail_structure', [-0.42, 0.3, 0]], ['seat_pad', [-0.12, 0.55, 0]], ['guardabarros', [0.34, 0.16, 0]],
  ['fuel_tank', [0, 0.5, 0]], ['seat_subframe', [-0.3, 0.16, 0]], ['cradle', [0, -0.16, 0]],
  ['swingarm', [-0.26, -0.12, 0]], ['chain_adjusters', [-0.5, -0.04, 0]], ['rocker', [-0.05, -0.3, 0]],
  ['dogbones', [-0.12, -0.34, 0]], ['rearset', [0, -0.2, 0]], ['rear_tyre', [-0.55, 0, 0]],
  ['rear_wheel', [-0.55, 0, 0]], ['front_wheel', [0.4, 0, 0]], ['brakes|disc', [0.4, 0, -0.12]],
  ['brakes|caliper', [0.3, 0.05, 0.1]], ['horquilla|fork', [0.22, 0.08, 0]], ['horquilla|clamp', [0.16, 0.3, 0]],
  ['amortisseur', [-0.06, 0.24, 0]], ['solo_motor', [0, -0.12, 0]],
];

const norm = (s) => s.toLowerCase().replace(/[\s.]+/g, '_');
const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const lerp = (a, b, t) => a + (b - a) * t;

// Splits a symmetric mesh into its left and right halves (by triangle centroid z) so they can part sideways.
function splitLR(mesh) {
  const g = mesh.geometry; const pos = g.attributes.position; const idx = g.index.array;
  const L = []; const R = [];
  for (let i = 0; i < idx.length; i += 3) {
    const z = pos.getZ(idx[i]) + pos.getZ(idx[i + 1]) + pos.getZ(idx[i + 2]);
    (z < 0 ? L : R).push(idx[i], idx[i + 1], idx[i + 2]);
  }
  return [L, R].map((list, k) => {
    const ng = new THREE.BufferGeometry();
    ng.setAttribute('position', pos); ng.setIndex(list);
    const m = new THREE.Mesh(ng, mesh.material); m.name = mesh.name + (k ? ':r' : ':l'); m.userData = { ...mesh.userData };
    return m;
  });
}

export async function createBikeStage(canvas, { url, cameras, chapters, onReady = null }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-1.2, 3.2, 2.2); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc896, 1.8); rim.position.set(2.5, 1.4, -2.5); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9db4d8, 0.5); fill.position.set(0, 1, 3); scene.add(fill);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
  const gltf = await new GLTFLoader().loadAsync(url);
  const mats = {};
  const parts = [];
  const meshes = [];
  gltf.scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const L = LIVERY[o.material.name];
    if (L) {
      mats[o.material.name] ??= new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(L[0]), metalness: L[1], roughness: L[2], clearcoat: L[3], clearcoatRoughness: 0.15,
        side: THREE.DoubleSide, transparent: o.material.name === 'screen', opacity: o.material.name === 'screen' ? 0.72 : 1,
      });
      o.material = mats[o.material.name];
    }
    const pieces = /side_fairing/i.test(o.name) ? splitLR(o) : [o];
    if (pieces.length > 1) { o.parent.add(...pieces); o.parent.remove(o); }
    for (const m of pieces) {
      m.geometry = toCreasedNormals(m.geometry, THREE.MathUtils.degToRad(32));
      m.geometry.computeBoundingBox();
      const n = norm(m.name);
      const hit = EXPLODE.find(([k]) => k.split('|').every((w) => n.includes(w)));
      const box = m.geometry.boundingBox;
      parts.push({ mesh: m, name: n, system: m.userData.system, centre: box.getCenter(new THREE.Vector3()),
        top: new THREE.Vector3((box.min.x + box.max.x) / 2, box.max.y - (box.max.y - box.min.y) * 0.18, (box.min.z + box.max.z) / 2),
        offset: new THREE.Vector3(...(hit ? hit[1] : [0, 0, 0])) });
    }
  }
  scene.add(gltf.scene);

  let W = 1; let H = 1; let shift = 0;
  const resize = (w, h) => { W = w; H = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };

  // Camera pose for a fractional stage s, eased between the poses in `cameras`.
  const pose = (s) => {
    const i = Math.min(cameras.length - 2, Math.max(0, Math.floor(s)));
    const t = ease(clamp01((s - i - 0.12) / 0.76));
    const a = cameras[i]; const b = cameras[i + 1];
    const mix = (k) => lerp(a[k], b[k], t);
    return { az: mix('az'), el: mix('el'), r: mix('r'), tx: mix('tx'), ty: mix('ty'), shift: mix('shift') };
  };
  const explodeAt = (s) => (s < 0.55 ? 0 : s < 1.6 ? ease((s - 0.55) / 1.05) : s < 6.25 ? 1 : s < 6.95 ? 1 - ease((s - 6.25) / 0.7) : 0);

  let current = 0; let idle = 0;
  const v = new THREE.Vector3();
  function render(s = current) {
    current = s;
    const e = explodeAt(s);
    for (const p of parts) p.mesh.position.copy(p.offset).multiplyScalar(e);
    const c = pose(s);
    const narrow = W < 760;
    const az = THREE.MathUtils.degToRad(c.az + Math.sin(idle) * 2.5); const el = THREE.MathUtils.degToRad(c.el);
    const r = c.r * (narrow ? 1.35 : 1);
    camera.position.set(c.tx + Math.sin(az) * Math.cos(el) * r, c.ty + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r);
    camera.lookAt(c.tx, c.ty, 0);
    shift = narrow ? 0 : c.shift;
    camera.setViewOffset(W, H, -shift * W, narrow ? H * 0.08 : 0, W, H);
    renderer.render(scene, camera);
  }

  // Screen positions of the callouts for the chapter nearest to s (fades in only near the chapter's centre).
  function callouts(s) {
    const ci = Math.round(s) - 2;
    const ch = chapters[ci];
    const vis = ch ? clamp01(1 - Math.abs(s - Math.round(s)) / 0.32) : 0;
    if (!ch || vis <= 0) return [];
    return ch.callouts.map((c) => {
      const p = parts.find((q) => (!c.system || q.system === c.system) && c.match.split('|').every((w) => q.name.includes(w)));
      if (!p) return null;
      v.copy(p.top).add(p.mesh.position).project(camera);
      return { label: c.label, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, opacity: vis };
    }).filter(Boolean);
  }

  let raf = 0; let running = false; let last = 0;
  const loop = (t) => {
    if (!running) return;
    if (t - last > 33) { idle = t / 2400; render(); last = t; }
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  onReady?.();
  return {
    resize, render, callouts, start, stop,
    dispose() { stop(); renderer.dispose(); pmrem.dispose(); },
  };
}
