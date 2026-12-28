// The cars in the driveway and the charging display. Shapes and markings are drawn in code; no badges or plates.
// Every car faces -x, so its right side is at -z. Sizes are in feet.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { freeAfterUpload, lean } from "./yard.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const curve = (pts) => (x) => { // smooth line through points, without overshoot
  if (x <= pts[0][0]) return pts[0][1]; const n = pts.length; if (x >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 0; while (x > pts[i + 1][0]) i++; const s = (k) => (pts[k + 1][1] - pts[k][1]) / (pts[k + 1][0] - pts[k][0]);
  const m = (k) => { if (k === 0) return s(0); if (k === n - 1) return s(n - 2); const a = s(k - 1), b = s(k); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = pts[i + 1][0] - pts[i][0], t = (x - pts[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * pts[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * pts[i + 1][1] + (t3 - t2) * h * m(i + 1);
};

const MODELS = {
  ev9: {
    L: 16.45, W: 6.5, H: 5.8, axle: [-5.15, 5.02], tire: 1.29, port: [6.35, 3.05],
    belt: [[-8.22, 2.5], [-8.12, 3.05], [-7.85, 3.38], [-7, 3.55], [-4.6, 3.78], [0, 3.86], [7.2, 3.98], [7.9, 3.85], [8.14, 3.5], [8.22, 3.1]],
    floor: [[-8.22, 1.25], [-8, 0.92], [-6, 0.82], [6, 0.82], [7.8, 1.05], [8.22, 1.5]],
    wide: [[-8.22, 2.55], [-8.05, 2.92], [-7.5, 3.14], [-6, 3.24], [5.5, 3.25], [7.3, 3.15], [8, 2.98], [8.22, 2.72]],
    roof: [[-4.7, 3.76], [-3.5, 4.66], [-2.35, 5.33], [-1.5, 5.5], [1.5, 5.6], [5, 5.52], [6.7, 5.36], [7.1, 5.12], [7.5, 4.5], [7.85, 3.9]], cab: [-4.7, 7.85], base: 2.98, top: 2.42,
  },
  suv: {
    L: 14.93, W: 6.04, H: 5.45, axle: [-4.55, 4.3], tire: 1.17, port: null,
    belt: [[-7.46, 2.2], [-7.36, 2.62], [-7, 2.95], [-6, 3.2], [-3.5, 3.5], [0, 3.62], [5.8, 3.86], [6.7, 3.72], [7.25, 3.3], [7.46, 2.8]],
    floor: [[-7.46, 1.2], [-7.1, 0.84], [-5, 0.76], [5, 0.78], [7, 1.02], [7.46, 1.4]],
    wide: [[-7.46, 1.85], [-7.25, 2.35], [-6.7, 2.72], [-5.5, 2.94], [-3, 3], [4.5, 3.02], [6.3, 2.86], [7.1, 2.55], [7.46, 2.15]],
    roof: [[-3.6, 3.48], [-2.4, 4.35], [-1.2, 4.98], [-0.2, 5.2], [1.4, 5.28], [3.6, 5.12], [5.1, 4.86], [5.7, 4.55], [6.65, 3.74]], cab: [-3.6, 6.65], base: 2.78, top: 2.1,
  },
};

/* ---------- paint, glass, seams and lights as one drawing: side, front, back and top ---------- */
const S = 62; // dots per foot
function skin(kind, m, color) {
  const w = 1024, h = 1024, sideH = Math.ceil(m.H * S), face = Math.ceil(m.W * S);
  const make = (glow) => {
    const c = document.createElement("canvas"); const q = glow ? 0.5 : 1; c.width = w * q; c.height = h * q; const g = c.getContext("2d"); g.scale(q, q);
    g.fillStyle = glow ? "#000" : color; g.fillRect(0, 0, w, h); if (glow) g.globalCompositeOperation = "lighter";
    // side: x along the car (front at left), y up
    const X = (x) => (x + m.L / 2) * S, Y = (y) => (m.H - y) * S, line = (pts, wd, col, close) => { g.beginPath(); pts.forEach(([a, b], i) => g[i ? "lineTo" : "moveTo"](a, b)); if (close) g.closePath(); g.lineWidth = wd; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); };
    const fill = (pts, col) => { g.beginPath(); pts.forEach(([a, b], i) => g[i ? "lineTo" : "moveTo"](a, b)); g.closePath(); g.fillStyle = col; g.fill(); };
    const P = (list) => list.map(([a, b]) => [X(a), Y(b)]), seam = "rgba(0,0,0,.62)", ev = kind === "ev9";
    if (!glow) {
      const trim = "#0c0d0f", glass = "#0a0d11";
      fill(P([[-9, 0], [9, 0], [9, ev ? 1.32 : 1.2], [-9, ev ? 1.32 : 1.2]]), trim); if (ev) fill(P([[-3.6, 1.34], [3.5, 1.34], [3.3, 1.62], [-3.4, 1.62]]), "#202327");
      for (const a of m.axle) { const R = m.tire + 0.36; if (ev) fill(P([[a - R - 0.25, 0.6], [a - R + 0.02, 2.0], [a - R * 0.55, 2.78], [a + R * 0.55, 2.78], [a + R - 0.02, 2.0], [a + R + 0.25, 0.6]]), trim); else { g.beginPath(); g.arc(X(a), Y(m.tire), R * S, 0, 7); g.fillStyle = trim; g.fill(); } g.beginPath(); g.arc(X(a), Y(m.tire), (m.tire + 0.17) * S, 0, 7); g.fillStyle = "#020203"; g.fill(); }
      if (ev) {
        fill(P([[-4.35, 3.92], [-2.45, 5.28], [-1.5, 5.4], [6.2, 5.38], [7.05, 4.06]]), glass); fill(P([[4.55, 3.98], [4.95, 5.36], [5.35, 5.36], [5.05, 3.98]]), color);
        for (const [a, b] of [[-0.75, -0.6], [2.55, 2.62]]) fill(P([[a, 3.92], [b, 5.4], [b + 0.24, 5.4], [a + 0.24, 3.92]]), "#040506");
        for (const l of [[[-3.35, 1.7], [-3.5, 3.0], [-3.2, 3.85]], [[-0.6, 1.55], [-0.6, 3.9]], [[2.7, 1.55], [2.7, 3.9]], [[3.5, 2.7], [4.1, 3.2], [4.4, 3.95]]]) line(P(l), 2.2, seam); line(P([[-3.4, 1.62], [3.4, 1.62]]), 2, seam);
        for (const a of [-1.55, 1.75]) { fill(P([[a, 3.2], [a + 0.8, 3.2], [a + 0.8, 3.36], [a, 3.36]]), "#00000059"); line(P([[a, 3.36], [a + 0.8, 3.36]]), 1.5, "#ffffff2e"); }
        line(P([[-7.4, 3.02], [-3, 3.2], [7.2, 3.3]]), 3, "#ffffff17"); line(P([[-7.4, 2.95], [-3, 3.13], [7.2, 3.23]]), 3, "#00000030");
        g.strokeStyle = seam; g.lineWidth = 1.8; g.strokeRect(X(m.port[0] - 0.3), Y(m.port[1] + 0.27), 0.6 * S, 0.54 * S);
      } else {
        fill(P([[-3.15, 3.66], [-1.35, 4.9], [-0.3, 5.06], [3.4, 4.92], [5.1, 4.45], [5.55, 3.98], [4.9, 3.9]]), glass); fill(P([[4.0, 3.86], [3.75, 4.86], [4.02, 4.84], [4.4, 3.88]]), color);
        fill(P([[0.62, 3.7], [0.78, 5.06], [1.06, 5.06], [0.94, 3.7]]), "#050607");
        line(P([[-3.2, 3.62], [0, 3.72], [4.9, 3.86], [5.6, 3.95]]), 2.6, "#c9ced2");
        for (const l of [[[-2.75, 1.3], [-2.9, 2.6], [-2.6, 3.6]], [[0.78, 1.3], [0.78, 3.7]], [[3.1, 1.5], [3.05, 2.4], [3.75, 3.1], [3.95, 3.8]]]) line(P(l), 2, "rgba(0,0,0,.42)");
        for (const a of [-0.4, 2.55]) { fill(P([[a, 3.02], [a + 0.7, 3.06], [a + 0.7, 3.2], [a, 3.16]]), "#00000038"); line(P([[a, 3.17], [a + 0.7, 3.21]]), 2, "#ffffffb0"); }
        g.beginPath(); g.moveTo(X(-6.6), Y(2.62)); g.quadraticCurveTo(X(-1), Y(2.9), X(1), Y(2.2)); g.lineWidth = 7; g.strokeStyle = "#0000001c"; g.stroke();
      }
    }
    // lamps as seen from the side
    if (ev) { fill(P([[-8.3, 2.3], [-8.3, 3.1], [-7.75, 3.2], [-7.95, 2.3]]), glow ? "#5a6470" : "#cfd8df"); fill(P([[8.3, 2.0], [7.62, 2.35], [7.75, 3.1], [7.35, 4.6], [7.55, 4.62], [8.1, 3.3], [8.3, 3.2]]), glow ? "#a00c06" : "#7b0f0c"); }
    else { fill(P([[-7.5, 2.42], [-7.1, 2.78], [-5.95, 2.98], [-6.5, 2.6]]), glow ? "#4a525a" : "#aeb8c0"); fill(P([[7.5, 2.75], [6.0, 2.98], [6.1, 3.2], [7.5, 3.3]]), glow ? "#8a0a06" : "#8d1512"); }
    // front and back squares under the side view
    const F = (ox) => ({ x: (z) => ox + (z + m.W / 2) * S, y: (y) => sideH + 12 + (m.H - y) * S }), box = (f, z0, y0, z1, y1, col, r = 0) => { g.fillStyle = col; g.beginPath(); g.roundRect(f.x(z0), f.y(y1), (z1 - z0) * S, (y1 - y0) * S, r); g.fill(); }, both = (fn) => { fn(1); fn(-1); }, quad = (f, pts, s, col) => fill(pts.map(([z, y]) => [f.x(z * s), f.y(y)]), col);
    const a = F(6), b = F(6 + face + 12);
    if (ev) {
      if (!glow) { box(a, -3.3, 0, 3.3, 1.45, "#0d0e10"); box(a, -2.35, 1.5, 2.35, 2.95, "#101316", 10); for (let i = 0; i < 7; i++) line([[a.x(-2.2), a.y(1.68 + i * 0.18)], [a.x(2.2), a.y(1.68 + i * 0.18)]], 1.4, "#ffffff12"); box(a, -0.75, 1.0, 0.75, 1.5, "#24282d", 3); box(b, -3.3, 0, 3.3, 1.5, "#0d0e10"); box(b, -2.55, 4.05, 2.55, 5.15, "#07090c", 12); line([[b.x(-2.9), b.y(1.75)], [b.x(-2.7), b.y(3.95)], [b.x(2.7), b.y(3.95)], [b.x(2.9), b.y(1.75)]], 2.2, seam); box(b, -0.8, 2.15, 0.8, 2.75, "#1b1e22", 4); }
      both((s) => {
        quad(a, [[2.42, 1.75], [2.42, 3.05], [2.66, 3.12], [2.66, 1.75]], s, glow ? "#dfeaff" : "#f2f6fa"); for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) box(a, Math.min(s * (2.0 - i * 0.28), s * (2.18 - i * 0.28)), 1.82 + k * 0.3, Math.max(s * (2.0 - i * 0.28), s * (2.18 - i * 0.28)), 2.02 + k * 0.3, glow ? "#5d6f88" : "#aab6c2", 2);
        quad(b, [[2.98, 1.95], [2.55, 2.3], [2.72, 3.3], [2.45, 4.7], [2.62, 4.72], [2.95, 3.4]], s, glow ? "#ff1408" : "#a11410");
      });
    } else {
      if (!glow) { fill([[a.x(-1.55), a.y(2.75)], [a.x(1.55), a.y(2.75)], [a.x(1.3), a.y(1.95)], [a.x(0), a.y(1.6)], [a.x(-1.3), a.y(1.95)]], "#0b0c0e"); line([[a.x(-1.62), a.y(2.6)], [a.x(-1.32), a.y(1.92)], [a.x(0), a.y(1.55)], [a.x(1.32), a.y(1.92)], [a.x(1.62), a.y(2.6)]], 4, "#c5cbd0"); box(a, -2.2, 0, 2.2, 1.35, "#15171a", 8); box(b, -3, 0, 3, 1.35, "#15171a"); box(b, -2.1, 3.9, 2.1, 4.75, "#0a0c0f", 12); line([[b.x(-2.4), b.y(1.6)], [b.x(-2.2), b.y(3.8)], [b.x(2.2), b.y(3.8)], [b.x(2.4), b.y(1.6)]], 2, "rgba(0,0,0,.4)"); box(b, -0.75, 1.95, 0.75, 2.5, "#d9dcdf", 3); }
      both((s) => { quad(a, [[1.5, 2.5], [1.6, 2.82], [2.6, 2.98], [2.45, 2.62]], s, glow ? "#cfe0f5" : "#dfe6ec"); quad(b, [[1.15, 2.95], [1.2, 3.3], [2.7, 3.36], [2.6, 2.9]], s, glow ? "#ff1a0c" : "#a81a14"); });
    }
    // roof, seen from above (front at left)
    if (!glow) { const oy = h - 6.6 * S * 0.62, T = (x, z) => [X(x), oy + (z + 3.3) * S * 0.62]; g.fillStyle = color; g.fillRect(0, oy - 8, w, 420); const cab = ev ? [-4.4, -2.0, 6.6, 7.6, 2.5] : [-3.2, -0.9, 5.2, 6.4, 2.15];
      fill([T(cab[0], -cab[4]), T(cab[1], -cab[4] * 0.93), T(cab[1], cab[4] * 0.93), T(cab[0], cab[4])], "#0a0d11"); fill([T(cab[2], -cab[4] * 0.9), T(cab[3], -cab[4]), T(cab[3], cab[4]), T(cab[2], cab[4] * 0.9)], "#0a0d11");
      if (ev) { fill([T(-1.6, -2), T(1.6, -2), T(1.6, 2), T(-1.6, 2)], "#0c0f13"); fill([T(2.1, -2), T(4.8, -2), T(4.8, 2), T(2.1, 2)], "#0c0f13"); } for (const z of [-1, 1]) line([T(-m.L / 2 + 0.7, z * 1.9), T(cab[0], z * 2.35)], 2, "rgba(0,0,0,.35)"); line([T(-m.L / 2 + 0.35, -2.6), T(-m.L / 2 + 0.25, 0), T(-m.L / 2 + 0.35, 2.6)], 2, "rgba(0,0,0,.45)"); }
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return freeAfterUpload(t);
  };
  const oy = h - 6.6 * S * 0.62, uv = (p, n) => {
    const ay = Math.abs(n.y), az = Math.abs(n.z); let u, v; if (n.y < -0.55 && p.y < 2) return [0.5, 1 - ((m.H - 0.5) * S) / h];
    if (n.x < -0.62 && ay < 0.62) { u = 6 + (p.z + m.W / 2) * S; v = sideH + 12 + (m.H - p.y) * S; } else if (n.x > 0.62 && ay < 0.62) { u = 6 + face + 12 + (p.z + m.W / 2) * S; v = sideH + 12 + (m.H - p.y) * S; } else if (ay > 0.6 && ay > az) { u = (p.x + m.L / 2) * S; v = oy + (p.z + 3.3) * S * 0.62; } else { u = (p.x + m.L / 2) * S; v = (m.H - p.y) * S; }
    return [Math.min(w - 2, Math.max(2, u)) / w, 1 - Math.min(h - 2, Math.max(2, v)) / h];
  };
  return { map: make(false), glow: make(true), uv };
}
function shell(m, uv) {
  const belt = curve(m.belt), floor = curve(m.floor), wide = curve(m.wide), roof = curve(m.roof), parts = [];
  const loft = (xs, ring) => {
    const rings = xs.map((x) => ring(x).map(([z, y]) => V(x, y, z))), n = rings[0].length, p = [], idx = [];
    for (const r of rings) for (const q of r) p.push(q.x, q.y, q.z);
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n - 1; k++) { const a = i * n + k, b = a + 1, c = a + n, d = c + 1; idx.push(a, b, c, b, d, c); }
    for (const [i, flip] of [[0, 1], [rings.length - 1, 0]]) { const o = p.length / 3, r = rings[i]; let cy = 0; for (const q of r) { p.push(q.x, q.y, q.z); cy += q.y / n; } const c = p.length / 3; p.push(r[0].x + (flip ? -0.05 : 0.05), cy, 0); for (let k = 0; k < n; k++) { const q = (k + 1) % n; idx.push(...(flip ? [c, o + q, o + k] : [c, o + k, o + q])); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); { const N = g.attributes.normal, P = g.attributes.position; let s = 0; for (let i = 0; i < P.count; i++) s += N.getZ(i) * Math.sign(P.getZ(i)); if (s < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); } } const f = g.toNonIndexed(), P = f.attributes.position, N = f.attributes.normal, u = [];
    const a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), e = V(0, 0, 0); for (let i = 0; i < P.count; i += 3) { a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2); e.copy(b).sub(a).cross(c.clone().sub(a)).normalize(); for (const q of [a, b, c]) u.push(...uv(q, e)); }
    f.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); parts.push(f);
  };
  const spread = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return a + (b - a) * (t < 0.5 ? 2 * t * t * 0.5 + t * 0.5 : 1 - (2 * (1 - t) * (1 - t) * 0.5 + (1 - t) * 0.5)); });
  const half = (pts) => [...pts.map(([z, y]) => [z, y]), ...pts.slice(0, -1).reverse().map(([z, y]) => [-z, y])];
  loft(spread(-m.L / 2, m.L / 2, 56), (x) => { const w = wide(x), t = belt(x), b = floor(x), d = t - b; return half([[w * 0.86, b], [w * 0.95, b + d * 0.06], [w * 0.985, b + d * 0.2], [w, b + d * 0.42], [w * 0.998, b + d * 0.62], [w * 0.982, b + d * 0.8], [w * 0.95, b + d * 0.92], [w * 0.88, b + d * 0.985], [w * 0.7, t + 0.03], [w * 0.35, t + 0.07], [0, t + 0.08]]); });
  loft(spread(m.cab[0], m.cab[1], 44), (x) => { const y0 = belt(x) - 0.06, t = Math.max(y0 + 0.05, roof(x)), k = Math.min(1, (t - y0) / (m.H - y0 - 0.2)), zb = Math.min(m.base, wide(x) * 0.93), zt = zb + (m.top - zb) * k, d = t - y0; return half([[zb, y0], [zb + (zt - zb) * 0.45, y0 + d * 0.45], [zb + (zt - zb) * 0.86, y0 + d * 0.84], [zt * 0.985, y0 + d * 0.94], [zt * 0.92, y0 + d * 0.985], [zt * 0.6, t], [0, t + 0.04 * k]]); });
  return mergeGeometries(parts);
}
const rim = (ev) => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.fillStyle = "#050506"; g.fillRect(0, 0, 256, 256); g.translate(128, 128); g.beginPath(); g.arc(0, 0, 122, 0, 7); g.fillStyle = ev ? "#17191c" : "#7d8388"; g.fill(); g.beginPath(); g.arc(0, 0, 110, 0, 7); g.fillStyle = "#0a0b0c"; g.fill();
  g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fillStyle = "#3a3d40"; g.fill(); const n = ev ? 5 : 5; for (let i = 0; i < n; i++) { g.save(); g.rotate((i / n) * 6.2832); if (ev) { g.beginPath(); g.moveTo(-14, -12); g.lineTo(-44, -114); g.lineTo(44, -114); g.lineTo(14, -12); g.closePath(); g.fillStyle = "#1d2024"; g.fill(); g.beginPath(); g.moveTo(0, -48); g.lineTo(-22, -104); g.lineTo(22, -104); g.closePath(); g.fillStyle = "#050607"; g.fill(); g.strokeStyle = "#8d959c"; g.lineWidth = 3; g.stroke(); } else for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 4, -14); g.lineTo(s * 30, -112); g.lineTo(s * 14, -114); g.lineTo(s * 0, -16); g.closePath(); g.fillStyle = "#a9afb4"; g.fill(); } g.restore(); }
  g.beginPath(); g.arc(0, 0, 17, 0, 7); g.fillStyle = ev ? "#2a2d31" : "#8f959a"; g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return freeAfterUpload(t); };

/* ---------- one car ---------- */
export function buildCar({ model, color }, glow) {
  const kind = model === "ev9" ? "ev9" : "suv", m = MODELS[kind], ev = kind === "ev9", g = new THREE.Group(), k = skin(kind, m, color || (ev ? "#2f3134" : "#d3d6d7")), U = { cT: { value: 0 }, cA: { value: 0 }, cC: { value: new THREE.Color("#2cf5a0") } };
  const pale = new THREE.Color(color || "#444").getHSL({}).l > 0.6;
  const paint = new THREE.MeshStandardMaterial({ map: k.map, emissiveMap: k.glow, emissive: "#fff", emissiveIntensity: 0.12, metalness: pale ? 0.05 : 0.42, roughness: pale ? 0.3 : 0.25, side: THREE.DoubleSide });
  // While charging, a band of light runs from the port to the nose and the edges glow.
  paint.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vCar;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCar=position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vCar;uniform float cT,cA;uniform vec3 cC;").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nfloat dk=1.-smoothstep(.006,.016,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));float up=smoothstep(3.55,3.75,vCar.y);metalnessFactor*=1.-dk;roughnessFactor=mix(roughnessFactor,mix(.62,.05,up),dk);").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nif(cA>.001){float q=fract(cT*.32)*26.-6.,b=exp(-pow((9.-vCar.x-q)*.75,2.));float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.2);totalEmissiveRadiance+=cC*cA*(b*.36+f*.2+(1.-smoothstep(.5,3.4,vCar.y))*.13);}"); };
  const body = new THREE.Mesh(shell(m, k.uv), paint); g.add(body);
  const dark = new THREE.MeshStandardMaterial({ color: "#0c0d0f", roughness: 0.5, metalness: 0.2 }), rubber = new THREE.MeshStandardMaterial({ color: "#111214", roughness: 0.92 }), face = new THREE.MeshStandardMaterial({ map: rim(ev), roughness: 0.35, metalness: 0.45 });
  const C = [], T = [], D = [], R = [], r = m.tire, z = m.W / 2, prof = [[r * 0.72, -0.4], [r * 0.93, -0.4], [r, -0.28], [r, 0.28], [r * 0.93, 0.4], [r * 0.72, 0.4]].map(([a, b]) => new THREE.Vector2(a, b));
  for (const x of m.axle) for (const s of [-1, 1]) { const t = new THREE.LatheGeometry(prof, 30); t.rotateX(Math.PI / 2); t.translate(x, r, s * (z - 0.4)); T.push(t); const f = new THREE.CircleGeometry(r * 0.76, 30); if (s < 0) f.rotateY(Math.PI); f.translate(x, r, s * (z - 0.06)); R.push(f); }
  const bx = (l, h, w, x, y, zz) => { const q = new THREE.BoxGeometry(l, h, w); q.translate(x, y, zz); D.push(q); };
  bx(m.L * 0.9, 0.35, m.W * 0.8, 0, ev ? 0.98 : 0.92, 0);
  for (const s of [-1, 1]) { const mx = ev ? -3.0 : -2.05, my = ev ? 4.02 : 3.75; { const q = new THREE.SphereGeometry(0.5, 14, 10); q.scale(0.42, 0.48, 0.72); q.translate(mx, my, s * (z + 0.22)); C.push(q); } bx(0.16, 0.12, 0.5, mx + 0.1, my - 0.2, s * (z - 0.1)); if (ev) { bx(7.2, 0.09, 0.11, 2.1, 5.72, s * 2.12); for (const x of [-1.4, 2, 5.6]) bx(0.3, 0.16, 0.1, x, 5.62, s * 2.12); } }
  if (ev) bx(0.75, 0.1, 4.5, 6.95, 5.38, 0); else bx(0.7, 0.09, 3.7, 5.6, 4.86, 0);
  const add = (list, mat) => { const q = new THREE.Mesh(mergeGeometries(list.map((x) => (x.index ? x.toNonIndexed() : x))), mat); g.add(q); return q; }; add(T, rubber); add(R, face); add(D, dark); const caps = new THREE.MeshStandardMaterial({ color: ev ? "#121315" : color || "#d3d6d7", roughness: 0.25, metalness: 0.1 }); add(C, caps);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(m.L * 1.22, m.W * 1.5), new THREE.MeshBasicMaterial({ map: glow, color: "#000", transparent: true, opacity: 0.85, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.05; blob.userData.soft = 1; g.add(blob);
  g.traverse((o) => { if (o.isMesh) lean(o.geometry); });
  return { g, m, paint, U, shiny: [paint, face, caps] };
}

/* ---------- charging: cable, ground gauge and charger ---------- */
export function buildCharging({ car, plug, wall, door, ground, inside }) {
  const U = { t: { value: 0 }, a: { value: 0 }, run: { value: 0 }, pct: { value: 0.5 }, col: { value: new THREE.Color("#2cf5a0") } }, out = new THREE.Group(), idle = new THREE.Group(), box = new THREE.Group();
  const rubber = new THREE.MeshStandardMaterial({ color: "#17191b", roughness: 0.6 }), add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };
  const g = ground + 0.12, [px, py, pz] = plug, path = new THREE.CatmullRomCurve3([V(...wall), V(wall[0] - 0.3, wall[1] - 1.6, wall[2] + 0.5), V(door[0] + 0.7, inside + 0.12, door[1] - 0.3), V(door[0] - 0.6, g, door[1]), V(door[0] - 2.6, g, door[1] + 0.35), V((door[0] + px) / 2 + 0.6, g, pz - 2.1), V(px + 1.1, g, pz - 2.15), V(px + 0.35, g + 0.35, pz - 1.75), V(px + 0.05, g + 1.7, pz - 1.15), V(px, py - 0.12, pz - 0.72), V(px, py, pz - 0.3)], false, "centripetal", 0.5);
  out.add(new THREE.Mesh(new THREE.TubeGeometry(path, 90, 0.075, 7), rubber));
  const wire = new THREE.Mesh(new THREE.TubeGeometry(path, 90, 0.2, 7), new THREE.ShaderMaterial({ ...add, uniforms: U, vertexShader: "varying vec2 u;varying vec3 n,e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}", fragmentShader: `uniform float t,a,run;uniform vec3 col;varying vec2 u;varying vec3 n,e;void main(){float s=fract(u.x*5.-t*.9);float p=pow(s,5.)*run;float f=pow(max(0.,dot(normalize(n),normalize(e))),1.4);gl_FragColor=vec4(mix(col,vec3(1.),p*.55),a*f*(.3+1.5*p));}` })); out.add(wire);
  // the plug
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.75, 12), rubber); h.rotation.x = Math.PI / 2; h.position.set(px, py, pz - 0.35); out.add(h);
  // gauge on the ground: a ring around the car, lit up to the battery level
  const L = car.m.L + 3.4, W = car.m.W + 3.4, S = 5, pad = new THREE.Mesh(new THREE.PlaneGeometry(L + S * 2, W + S * 2), new THREE.ShaderMaterial({ ...add, uniforms: { ...U, half_: { value: new THREE.Vector2(L / 2, W / 2) } }, vertexShader: "varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float t,a,run,pct;uniform vec3 col;uniform vec2 half_;varying vec2 p;
float along(vec2 q){vec2 h=half_;float P=4.*(h.x+h.y),s;vec2 k=q/h;if(abs(k.y)>=abs(k.x))s=k.y>0.?h.x-q.x:2.*h.x+2.*h.y+(q.x+h.x);else s=k.x<0.?2.*h.x+(h.y-q.y):4.*h.x+2.*h.y+(q.y+h.y);return s/P;}
void main(){float R=1.8;vec2 d=abs(p)-half_+R;float D=length(max(d,0.))+min(max(d.x,d.y),0.)-R;float s=along(p);float on=1.-smoothstep(pct-.004,pct+.004,s);
float core=1.-smoothstep(.09,.2,abs(D)),halo=exp(-abs(D)*1.15)*.42;float seg=smoothstep(.06,.12,abs(fract(s*48.)-.5)*2.);float w=pow(fract(s-t*.16),10.)*run;float tip=run*exp(-abs(s-pct)*90.)*(.6+.4*sin(t*5.));
float v=(core*mix(.4,1.,1.-seg*0.)+halo)*(.13+on*(.62+1.3*w)+tip*1.4);v+=on*run*.05*smoothstep(0.,-3.,D);gl_FragColor=vec4(mix(col,vec3(1.),core*w*.7),a*v);}` })); pad.rotation.x = -Math.PI / 2; pad.position.set(car.g.position.x, ground + 0.09, car.g.position.z); pad.renderOrder = 2; out.add(pad);
  // the charger on the wall, with its cable hung up when nobody is plugged in
  const shell2 = new THREE.MeshStandardMaterial({ color: "#2b2e31", roughness: 0.45 }), led = new THREE.MeshBasicMaterial({ color: "#7fb8ff", toneMapped: false });
  const c0 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.95, 0.34), shell2); c0.position.set(wall[0], wall[1] + 0.3, wall[2] - 0.08); const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.02), led); c1.position.set(wall[0], wall[1] + 0.12, wall[2] + 0.1); box.add(c0, c1);
  for (let i = 0; i < 3; i++) { const q = new THREE.Mesh(new THREE.TorusGeometry(0.62 + i * 0.09, 0.055, 6, 28), rubber); q.scale.y = 1.35; q.position.set(wall[0], wall[1] - 0.65 - i * 0.1, wall[2] + 0.06 + i * 0.06); idle.add(q); }
  for (const o of [wire, pad]) { o.raycast = () => {}; o.userData.soft = 1; }
  return { out, idle, box, U, led };
}
