// The small things that make a house look real: gutters, sills, shutters, metal roof seams, fences, a garden shed, stone edging.
// Everything here is plain geometry, and all of it is merged by material at the end, so it draws in a handful of steps.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { freeAfterUpload, inYard, lean } from "./yard.js";

const rng = (a) => () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
const draw = (w, h, f, ft = 1) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = { ft }; return freeAfterUpload(t); };
const mix = (a, b, t) => a + (b - a) * t;
// A box whose texture keeps its real size in feet.
const slab = (w, h, d, ft = 1, turn) => { const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = f * 4; i < f * 4 + 4; i++) { const a = u.getX(i) * S[f][0] / ft, b = u.getY(i) * S[f][1] / ft; turn ? u.setXY(i, b, a) : u.setXY(i, a, b); } return g; };
const shape = (pts, ft = 1) => { const p = [], u = []; for (const [x, y, z, a, b] of pts) { p.push(x, y, z); u.push((a ?? x) / ft, (b ?? y) / ft); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };

/* ---------- materials ---------- */
export function brickTex(brick, mortar) { // ten feet of running bond with the odd dark, over-fired brick
  return draw(512, 512, (g, w, h) => {
    const r = rng(91), c = new THREE.Color(), rows = 44, H = h / rows, W = w / 16; g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let i = -1; i < 16; i++) {
      const t = r(), dark = t < 0.13; c.set(brick).offsetHSL((r() - 0.5) * 0.018, (r() - 0.5) * 0.1, 0).multiplyScalar(dark ? 0.42 + r() * 0.2 : 0.78 + r() * 0.42);
      const x = i * W + (y % 2) * W / 2; g.fillStyle = "#" + c.getHexString(); g.fillRect(x + 1, y * H + 1, W - 2, H - 2); g.fillStyle = "#ffffff12"; g.fillRect(x + 1, y * H + 1, W - 2, 1.4); g.fillStyle = "#00000030"; g.fillRect(x + 1, y * H + H - 2.4, W - 2, 1.4);
    }
  }, 10);
}
export function sidingTex(color) { return draw(128, 256, (g, w, h) => { const r = rng(17), n = 8, H = h / n; for (let i = 0; i < n; i++) { g.fillStyle = color; g.fillRect(0, i * H, w, H); const s = g.createLinearGradient(0, i * H, 0, i * H + H); s.addColorStop(0, "#0000005c"); s.addColorStop(0.09, "#00000018"); s.addColorStop(0.3, "#ffffff0a"); s.addColorStop(0.9, "#ffffff14"); s.addColorStop(1, "#00000070"); g.fillStyle = s; g.fillRect(0, i * H, w, H); } for (let i = 0; i < 260; i++) { g.fillStyle = r() > 0.5 ? "#ffffff0a" : "#0000000d"; g.fillRect(r() * w, r() * h, 12 + r() * 30, 1); } }, 5); }
const panels = (rects) => draw(64, 128, (g, w, h) => { g.fillStyle = "#e4e4e4"; g.fillRect(0, 0, w, h); for (const [x, y, a, b] of rects) { g.fillStyle = "#6f6f6f"; g.fillRect(x * w, y * h, a * w, b * h); g.fillStyle = "#ffffff"; g.fillRect(x * w + 2, y * h + 2, a * w - 2, b * h - 2); g.fillStyle = "#c9c9c9"; g.fillRect(x * w + 5, y * h + 5, a * w - 10, b * h - 10); } });
const flags = () => draw(256, 256, (g, W0) => { const w = 512, h = 512; g.scale(W0 / w, W0 / w); // dry-laid flagstone in pale joints
  const r = rng(53), tones = ["#8d8f86", "#7f8a86", "#a0977f", "#8a9088", "#9a9482", "#76827f", "#ab9c7c"]; g.fillStyle = "#c9c4b6"; g.fillRect(0, 0, w, h);
  const cut = (x, y, a, b, d) => { if (d > 0 && (a > 190 || b > 190 || (d > 1 && a * b > 13000))) { const k = 0.36 + r() * 0.28; if (a > b * (0.8 + r() * 0.4)) { cut(x, y, a * k, b, d - 1); cut(x + a * k, y, a * (1 - k), b, d - 1); } else { cut(x, y, a, b * k, d - 1); cut(x, y + b * k, a, b * (1 - k), d - 1); } return; } const j = () => 4 + r() * 5; g.fillStyle = tones[Math.floor(r() * tones.length)]; g.beginPath(); g.moveTo(x + j(), y + j()); g.lineTo(x + a - j(), y + j()); g.lineTo(x + a - j(), y + b - j()); g.lineTo(x + j(), y + b - j()); g.closePath(); g.fill(); for (let i = 0; i < 14; i++) { g.fillStyle = r() > 0.5 ? "#ffffff12" : "#00000012"; g.beginPath(); g.ellipse(x + a * r(), y + b * r(), 6 + r() * 26, 3 + r() * 12, r() * 3, 0, 7); g.fill(); } };
  cut(0, 0, w, h, 6);
}, 9);
const stoneTex = () => draw(256, 128, (g, w, h) => { const r = rng(29); g.fillStyle = "#6d6558"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -r() * 30; x < w;) { const l = 24 + r() * 50; g.fillStyle = `hsl(${28 + r() * 14},${12 + r() * 14}%,${46 + r() * 26}%)`; g.fillRect(x + 1, y * 16 + 1, l - 2, 14); g.fillStyle = "#ffffff18"; g.fillRect(x + 1, y * 16 + 1, l - 2, 2); x += l; } }, 4);
// What you see in a window: half-open blinds by day, a warm room behind them at night.
const blinds = (lit) => draw(64, 128, (g, w, h) => {
  if (lit) { const q = g.createRadialGradient(w * 0.5, h * 0.24, 4, w * 0.5, h * 0.42, h * 0.72); q.addColorStop(0, "#ffffff"); q.addColorStop(0.45, "#c4c4c4"); q.addColorStop(1, "#5a5a5a"); g.fillStyle = q; } else g.fillStyle = "#c9ccc9"; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 5) { g.fillStyle = lit ? "#00000042" : "#30383d8c"; g.fillRect(0, y, w, lit ? 1.6 : 2); }
  const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#00000080"); s.addColorStop(0.1, "#00000010"); s.addColorStop(1, "#00000000"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "#00000050"; g.fillRect(0, 0, 3, h); g.fillRect(w - 3, 0, 3, h);
});
export function detailMats(M) {
  const S = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o }), D = { day: blinds(false), lit: blinds(true) };
  D.shutter = S({ color: M.c.shutter, roughness: 0.6, map: panels([[0.14, 0.06, 0.72, 0.4], [0.14, 0.52, 0.72, 0.42]]) });
  D.door = S({ color: M.c.door, roughness: 0.5, map: panels([[0.12, 0.05, 0.33, 0.13], [0.55, 0.05, 0.33, 0.13], [0.12, 0.23, 0.33, 0.36], [0.55, 0.23, 0.33, 0.36], [0.12, 0.65, 0.33, 0.29], [0.55, 0.65, 0.33, 0.29]]) });
  D.brass = S({ color: "#b58b46", metalness: 0.8, roughness: 0.35 }); D.black = S({ color: "#1d1b1b", roughness: 0.55 }); D.cloth = S({ color: "#e9e6de", roughness: 0.95 });
  D.shade = new THREE.MeshBasicMaterial({ color: "#000", vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false, side: THREE.DoubleSide, forceSinglePass: true });
  return D;
}
export const pane = (D, w, h) => { const m = new THREE.MeshStandardMaterial({ color: "#a9b6bb", map: D.day, emissiveMap: D.lit, roughness: 0.1, metalness: 0.55, emissive: "#ffcf8a", emissiveIntensity: 0 }); return m; };

/* ---------- on the house ---------- */
export function trimOut(E, { K, M, D, X, Z, ground }) {
  K.at(0, 0, 0); const bar = (w, h, d, x, y, z, m, rz = 0, rx = 0) => K.put(new THREE.BoxGeometry(w, h, d), m, x, y, z, rx, 0, rz);
  for (const r of E.roofs || []) {
    const o = r.over ?? 1.2, [a, b, c, d] = r.r, x0 = X(a) - o, x1 = X(c) + o, z0 = Z(b) - o, z1 = Z(d) + o, y = r.eave, top = y + r.rise, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, L = x1 - x0, W = z1 - z0;
    if (r.type === "hip") { for (const s of [-1, 1]) { bar(L + 0.7, 0.4, 0.4, xm, y - 0.12, zm + s * (W / 2 + 0.32), M.trim); bar(0.4, 0.4, W + 0.7, xm + s * (L / 2 + 0.32), y - 0.12, zm, M.trim); } }
    if (r.type === "gable") {
      const run = Math.hypot(xm - x0, r.rise), t = Math.atan2(r.rise, xm - x0), nx = Math.sin(t), ny = Math.cos(t);
      for (const s of [-1, 1]) {
        bar(0.3, 0.55, W, xm + s * (L / 2), y - 0.24, zm, M.trim); bar(0.38, 0.38, W, xm + s * (L / 2 + 0.3), y - 0.08, zm, M.trim);
        for (const [z, on] of [[z1, r.front], [z0, r.back]]) if (on) { const q = z > zm ? -1 : 1, at = (k, dz, h, w, m, l = run) => bar(l, h, w, xm + s * ((xm - x0) / 2 + nx * k), y + r.rise / 2 + ny * k, z + q * dz, m, -s * t); at(0.14, -0.06, 0.13, 0.62, M.ridge, run + 0.3); at(-0.86, 0.22, 0.42, 0.24, M.trim, run * 0.95); }
      }
      if ((r.m || "roof") === "metal") { const n = Math.round(W / 1.35); for (const s of [-1, 1]) for (let i = 0; i <= n; i++) bar(run, 0.13, 0.07, xm + s * (xm - x0) / 2, y + r.rise / 2 + 0.05, z0 + (W * i) / n, M.metal, -s * t); }
    }
    if (r.type === "shed") {
      const run = Math.hypot(W, r.rise), t = Math.atan2(r.rise, W), n = Math.max(1, Math.round(L / 1.35)); if (!r.plain && L > 3) bar(L, 0.38, 0.38, xm, y - 0.1, z1 + 0.3, M.trim);
      for (let i = 0; i <= n; i++) bar(0.07, 0.13, run, x0 + (L * i) / n, y + r.rise / 2 + 0.05, zm, M.metal, 0, t);
    }
  }
  for (const [x, y, hi, lo] of E.spouts || []) { bar(0.3, hi - lo, 0.24, X(x), (hi + lo) / 2, Z(y), M.trim); bar(0.3, 0.24, 0.8, X(x), lo + 0.1, Z(y) + 0.35, M.trim); for (const k of [0.25, 0.75]) bar(0.42, 0.1, 0.32, X(x), mix(lo, hi, k), Z(y), M.trim); }
  for (const b of E.boxes || []) if (b[6] === "trim" && b[5] - b[4] > 6 && b[2] - b[0] < 1.6) { // porch columns get a foot and a head
    const w = b[2] - b[0], x = X((b[0] + b[2]) / 2), z = Z((b[1] + b[3]) / 2); for (const [k, h, y] of [[0.42, 0.42, b[4] + 0.21], [0.2, 0.14, b[4] + 0.5], [0.18, 0.16, b[5] - 1.15], [0.46, 0.22, b[5] - 0.75], [0.62, 0.2, b[5] - 0.55]]) bar(w + k, h, w + k, x, y, z, M.trim);
  }
  for (const w of E.windows || []) if (w.f === "front" && !w.color && w.w > 1.5) { // stone sill, and a course of upright bricks over the window
    K.put(new THREE.BoxGeometry(w.w + 1.1, 0.24, 0.55), M.trim, X(w.at), w.z - 0.42, Z(w.p) + 0.3); if (!w.arch) K.put(slab(w.w + 0.9, 0.72, 0.16, 10, true), M.brick, X(w.at), w.z + w.h + 0.72, Z(w.p) + 0.06);
  }
  for (const [x, y, rot] of E.chairs || []) rocker(K, D, X(x), -0.2, Z(y), rot);
  for (const [x, y] of E.pots || []) { const g = ground(x, y) + 0.12; K.at(X(x), g, Z(y)); K.cyl(0.95, 0.68, 1.7, 0, 0, 0, D.black, 16); K.cyl(1.02, 1.02, 0.16, 0, 1.6, 0, D.black, 16); const c = new THREE.ConeGeometry(0.62, 2.9, 9, 5), p = c.attributes.position, r = rng(5); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (0.8 + r() * 0.5), p.getY(i), p.getZ(i) * (0.8 + r() * 0.5)); c.computeVertexNormals(); K.put(c, "#4d6b3a", 0, 3.1, 0); }
  K.at(0, 0, 0);
}
function rocker(K, D, x, y, z, rot) {
  K.at(x, y, z, rot); const b = (w, h, d, X, Y, Z, m = D.black, rx = 0) => K.put(new THREE.BoxGeometry(w, h, d), m, X, Y, Z, rx);
  for (const s of [-0.92, 0.92]) { b(0.1, 0.12, 2.9, s, 0.1, -0.1); b(0.13, 1.9, 0.13, s, 1.05, 0.72); b(0.13, 3.9, 0.13, s, 2, -0.85, D.black, -0.16); b(0.24, 0.09, 1.9, s, 2.05, -0.05); }
  b(1.8, 0.12, 1.7, 0, 1.3, -0.02); for (let i = -3; i <= 3; i++) b(0.14, 2.2, 0.06, i * 0.25, 2.6, -0.98, D.black, -0.16); b(1.9, 0.3, 0.12, 0, 3.8, -1.18, D.black, -0.16); b(1.35, 0.95, 0.34, 0, 1.9, -0.6, D.cloth, -0.3);
}

/* ---------- soft shade where walls meet roofs and ground, which screens can't work out by themselves ---------- */
export function softShade(E, { D, X, Z, ground }) {
  const p = [], c = [], quad = (a, b, d, e, k) => { for (const [v, al] of [[a, k], [b, k], [d, 0], [a, k], [d, 0], [e, 0]]) { p.push(...v); c.push(1, 1, 1, al); } };
  for (const s of E.solids || []) {
    const [a, b, q, d] = s.r, hi = s.z[1], e = 0.05, side = [[[a, d], [q, d], [0, 1]], [[q, b], [a, b], [0, -1]], [[q, d], [q, b], [1, 0]], [[a, b], [a, d], [-1, 0]]];
    for (const [[x0, y0], [x1, y1], [nx, ny]] of side) {
      const P = (x, y, z, o = e) => [X(x) + nx * o, z, Z(y) + ny * o], g0 = ground(x0, y0) + 0.17, g1 = ground(x1, y1) + 0.17; quad(P(x1, y1, hi), P(x0, y0, hi), P(x0, y0, hi - 2.6), P(x1, y1, hi - 2.6), 0.5);
      if (s.z[0] < Math.max(g0, g1) + 1) { quad(P(x0, y0, g0), P(x1, y1, g1), P(x1, y1, g1 + 1.5), P(x0, y0, g0 + 1.5), 0.34); quad(P(x1, y1, g1), P(x0, y0, g0), P(x0, y0, g0, 3), P(x1, y1, g1, 3), 0.42); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 4)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, D.shade); m.userData.keep = m.userData.flat = 1; m.castShadow = false; m.renderOrder = 1; return m;
}

export function underCar(L, W, mat) { // the dark patch a parked car leaves on the ground
  const p = [], c = [], N = 28, at = (i, k) => { const a = (i / N) * Math.PI * 2, s = Math.sin(a), q = Math.cos(a), e = 0.42; return [Math.sign(q) * Math.abs(q) ** e * (L / 2 - 0.5 + k), 0, Math.sign(s) * Math.abs(s) ** e * (W / 2 - 0.5 + k)]; }, ring = [[-W, 0.85], [-0.4, 0.8], [0.5, 0.34], [1.7, 0]];
  for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const [a, x] = ring[k], [b, y] = ring[k + 1], A = k ? at(i, a) : [0, 0, 0], B = k ? at(i + 1, a) : [0, 0, 0], C = at(i + 1, b), E = at(i, b); for (const [v, al] of [[A, x], [B, x], [C, y], [A, x], [C, y], [E, y]]) { p.push(...v); c.push(1, 1, 1, al); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 4)); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.y = 0.06; m.renderOrder = 1; return m;
}

/* ---------- in the yard ---------- */
export function yardExtras(G, E, { K, M, D, X, Z, ground, U }) {
  const bits = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, "YZX"), v = new THREE.Vector3(), s3 = new THREE.Vector3();
  const beam = (w, h, d, x, y, z, ry = 0, rz = 0) => bits.push(m4.clone().compose(v.set(x, y, z), q.setFromEuler(eu.set(0, ry, rz)), s3.set(w, h, d)));
  const span = (a, b, h, t, y0, y1, off = 0) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ry = Math.atan2(-dz, dx); beam(Math.hypot(L, y1 - y0) + 0.05, h, t, (a[0] + b[0]) / 2 + (dz / L) * off, (y0 + y1) / 2, (a[1] + b[1]) / 2 - (dx / L) * off, ry, Math.atan2(y1 - y0, L)); };
  for (const f of E.fences || []) for (let i = 0; i + 1 < f.pts.length; i++) {
    const [A, B] = [f.pts[i], f.pts[i + 1]], L = Math.hypot(B[0] - A[0], B[1] - A[1]), at = (t) => { const x = mix(A[0], B[0], t), y = mix(A[1], B[1], t); return [X(x), Z(y), ground(x, y)]; };
    if (f.gate) { // pickets on two rails with a brace
      const n = Math.round(L / 0.55), a = at(0.04), b = at(0.96); for (let k = 0; k <= n; k++) { const p = at(mix(0.05, 0.95, k / n)); beam(0.28, 4.1, 0.09, p[0], p[2] + 2.3, p[1], Math.atan2(-(b[1] - a[1]), b[0] - a[0])); } for (const h of [1, 3.7]) span(a, b, 0.34, 0.12, a[2] + h, b[2] + h, 0.12); span(a, b, 0.34, 0.1, a[2] + 1, b[2] + 3.7, 0.12); continue;
    }
    const n = Math.max(1, Math.round(L / 8)); for (let k = 0; k <= n; k++) { const p = at(k / n); beam(0.46, 5, 0.46, p[0], p[2] + 2.2, p[1], 0.01); if (k < n) { const b = at((k + 1) / n); for (const h of [0.75, 1.95, 3.15, 4.35]) span(p, b, 0.46, 0.13, p[2] + h, b[2] + h, 0.2); } }
  }
  const wood = bits.length, r = rng(71), c = new THREE.Color();
  for (const line of E.edging || []) for (let i = 0; i + 1 < line.length; i++) { const [A, B] = [line[i], line[i + 1]], L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(L)); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = mix(A[0], B[0], t), y = mix(A[1], B[1], t); beam((L / n) * 0.96, 0.42 + r() * 0.05, 0.5, X(x), ground(x, y) + 0.24, Z(y), Math.atan2(-(B[1] - A[1]), B[0] - A[0]) + (r() - 0.5) * 0.06); } }
  if (bits.length) { // fence and edging stones are one drawing step: same box, own size and color
    const grain = draw(128, 64, (g, w, h) => { const r = rng(37); g.fillStyle = "#dcdcdc"; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = r() > 0.5 ? "#00000024" : "#ffffff40"; g.fillRect(r() * w, r() * h, 20 + r() * 70, 1 + r() * 1.5); } });
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), inYard(new THREE.MeshLambertMaterial({ map: grain }), U), bits.length); bits.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, i < wood ? c.set("#3a302b").multiplyScalar(0.8 + r() * 0.4) : c.set("#c09a6c").multiplyScalar(0.78 + r() * 0.36)); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.keep = 1; G.add(im);
  }
  if (E.shed) shed(E.shed, { K, M, D, X, Z, ground });
}
function shed(o, { K, M, D, X, Z, ground }) {
  const [x, y] = o.at, W = o.w || 9, L = o.d || 13, H = 7.6, R = 3.7, over = 0.7, g = ground(x, y), ft = M.siding.map.userData.ft, stone = new THREE.MeshStandardMaterial({ map: stoneTex(), roughness: 0.95 }); K.at(X(x), g, Z(y), o.turn || 0);
  const b = (w, h, d, px, py, pz, m, rz = 0) => K.put(new THREE.BoxGeometry(w, h, d), m, px, py, pz, 0, 0, rz);
  K.put(slab(W, H + 1.5, L, ft), M.siding, 0, (H - 1.5) / 2, 0); K.put(slab(W + 0.5, 3.4, L + 0.5, 4), stone, 0, 0.2, 0);
  for (const s of [1, -1]) K.put(shape(s > 0 ? [[-W / 2, H, L / 2], [W / 2, H, L / 2], [0, H + R, L / 2]] : [[W / 2, H, -L / 2], [-W / 2, H, -L / 2], [0, H + R, -L / 2]], ft), M.siding);
  const run = Math.hypot(W / 2 + over, R * (1 + (2 * over) / W)), t = Math.atan2(R, W / 2); for (const s of [-1, 1]) { K.put(slab(run, 0.2, L + 1.6, M.roof.map.userData.ft), M.roof, s * (W / 2 + over) / 2, H + R - (R * (1 + (2 * over) / W)) / 2 + 0.16, 0, 0, 0, -s * t); for (const z of [-1, 1]) b(run, 0.5, 0.2, s * (W / 2 + over) / 2, H + R - (R * (1 + (2 * over) / W)) / 2 - 0.1, z * (L / 2 + 0.7), M.trim, -s * t); for (const z of [-1, 1]) b(0.4, H - 1.8, 0.4, s * W / 2, (H + 1.9) / 2, z * L / 2, M.trim); }
  b(5.6, 7.3, 0.2, 0, 3.55, L / 2 + 0.28, M.trim); const glass = K.mat("#33403a", { metalness: 0.7, roughness: 0.15 }); // glazed double doors
  for (const s of [-1, 1]) { b(2.4, 6.7, 0.14, s * 1.26, 3.5, L / 2 + 0.4, M.white); b(1.5, 4.7, 0.06, s * 1.26, 4, L / 2 + 0.47, glass); b(0.09, 4.7, 0.05, s * 1.26, 4, L / 2 + 0.52, M.white); for (let i = 1; i < 5; i++) b(1.5, 0.09, 0.05, s * 1.26, 1.65 + i * 0.94, L / 2 + 0.52, M.white); }
  b(0.5, 0.9, 0.45, 0, 8.4, L / 2 + 0.3, D.black);
  for (const s of [-1, 1]) { b(0.2, 2.9, 2.9, s * (W / 2 + 0.06), 4.9, 0.4, M.trim); b(0.1, 2.4, 2.4, s * (W / 2 + 0.14), 4.9, 0.4, glass); for (const z of [-1, 1]) b(0.14, 2.9, 1, s * (W / 2 + 0.1), 4.9, 0.4 + z * 2.05, D.black); }
  for (const s of [-1, 1]) K.put(slab(5.5, 0.9, 0.7, 4), stone, s * (W / 2 + 2.9), 0.35, L / 2 + 0.6); // low stone wall on both sides
  K.at(0, 0, 0);
}
export const flagstone = () => new THREE.MeshStandardMaterial({ roughness: 0.85, map: flags() });

/* ---------- one drawing step per material; the solid house goes first, so leaves hidden behind it are never painted ---------- */
export function bake(G) {
  G.updateMatrixWorld(true); const bins = new Map(), gone = [], inv = G.matrixWorld.clone().invert(), m4 = new THREE.Matrix4();
  G.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.keep || o.userData.strand || o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || !o.visible || o.geometry.attributes.position.count > 6000) return;
    const src = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(), list = Array.isArray(o.material) ? o.geometry.groups.map((g) => [o.material[g.materialIndex], g]) : [[o.material, null]]; m4.multiplyMatrices(inv, o.matrixWorld);
    for (const [mat, grp] of list) {
      const g = new THREE.BufferGeometry(); for (const [n, k] of [["position", 3], ["normal", 3], ["uv", 2]]) { const a = src.attributes[n]; g.setAttribute(n, new THREE.BufferAttribute(a ? (grp ? a.array.slice(grp.start * k, (grp.start + grp.count) * k) : a.array) : new Float32Array(src.attributes.position.count * k), k)); }
      g.applyMatrix4(m4); const key = mat.uuid + o.castShadow + o.receiveShadow; if (!bins.has(key)) bins.set(key, { mat, cast: o.castShadow, get: o.receiveShadow, gs: [] }); bins.get(key).gs.push(g);
    }
    gone.push(o);
  });
  for (const o of gone) { o.parent.remove(o); o.geometry.dispose(); }
  for (const { mat, cast, get, gs } of bins.values()) { const m = new THREE.Mesh(gs.length > 1 ? mergeGeometries(gs) : gs[0], mat); m.castShadow = cast; m.receiveShadow = get; if (!mat.transparent) m.renderOrder = -3; lean(m.geometry); G.add(m); }
}
