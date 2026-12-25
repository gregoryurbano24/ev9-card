/* Furniture and fixtures, all built from simple shapes. Sizes are in feet.
 * Every builder draws in its own space: x runs along the back, the back is at -z, y is up. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const PI = Math.PI;
export class Kit {
  constructor() { this.mats = new Map(); this.bins = new Map(); this.m = new THREE.Matrix4(); }
  mat(color, o = {}) {
    if (color?.isMaterial) return color;
    const k = color + JSON.stringify(o);
    if (!this.mats.has(k)) this.mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.82, ...o }));
    return this.mats.get(k);
  }
  at(x, y, z, rot = 0) { this.m.makeRotationY(rot).setPosition(x, y, z); return this; }
  put(g, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed(); 
    for (const n of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(n)) g.deleteAttribute(n);
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)); g.applyMatrix4(this.m);
    const M = this.mat(mat); if (!this.bins.has(M)) this.bins.set(M, []); this.bins.get(M).push(g);
  }
  box(w, h, d, x, y, z, mat, r = 0.05) { // y is the bottom
    const s = Math.min(w, h, d); r = Math.min(r, s * 0.45);
    this.put(r > 0.03 ? new RoundedBoxGeometry(w, h, d, r > 0.15 ? 3 : 2, r) : new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z);
  }
  cyl(r1, r2, h, x, y, z, mat, n = 18) { this.put(new THREE.CylinderGeometry(r1, r2, h, n), mat, x, y + h / 2, z); }
  ball(r, x, y, z, mat, sy = 1, n = 14) { const g = new THREE.SphereGeometry(r, n, Math.round(n * 0.7)); g.scale(1, sy, 1); this.put(g, mat, x, y, z); }
  legs(w, d, h, mat, t = 0.14, inset = 0.12, y = 0) { for (const a of [-1, 1]) for (const b of [-1, 1]) this.box(t, h, t, a * (w / 2 - inset), y, b * (d / 2 - inset), mat, 0.03); }
  flush(group) {
    for (const [mat, gs] of this.bins) {
      const m = new THREE.Mesh(mergeGeometries(gs), mat); m.castShadow = !mat.transparent; m.receiveShadow = true; group.add(m);
    }
    this.bins.clear();
  }
}
const tint = (c, k) => "#" + new THREE.Color(c).multiplyScalar(k).getHexString();
const BLACK = "#1b1a1a", WHITE = "#f2f0ea", CHROME = { metalness: 0.9, roughness: 0.25 };

function pillow(K, w, d, x, y, z, c, tilt = 0) { const g = new THREE.SphereGeometry(0.5, 18, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = (v) => Math.sign(v) * Math.pow(Math.abs(v) * 2, 0.55) / 2; p.setXYZ(i, f(p.getX(i)) * w, p.getY(i) * 0.5, f(p.getZ(i)) * d); } g.computeVertexNormals(); K.put(g, c, x, y, z, tilt); }
function drawers(K, w, d, h, y0, rows, cols, c, knob = "#3b3732") {
  K.box(w, h, d, 0, y0, 0, c, 0.06); K.box(w + 0.1, 0.1, d + 0.1, 0, y0 + h, 0, tint(c, 1.06), 0.03);
  const rh = (h - 0.12) / rows, cw = (w - 0.1) / cols;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const x = -w / 2 + 0.05 + cw * (q + 0.5), y = y0 + 0.08 + rh * r; K.box(cw - 0.1, rh - 0.09, 0.08, x, y, d / 2 + 0.02, tint(c, 1.12), 0.03); for (const s of cw > 1.7 ? [-1, 1] : [0]) K.ball(0.055, x + s * cw * 0.28, y + rh / 2, d / 2 + 0.1, knob, 1, 8); }
}
function chair(K, x, z, rot, c, seat) {
  const keep = K.m.clone(); K.m.multiply(new THREE.Matrix4().makeRotationY(rot).setPosition(x, 0, z));
  K.legs(1.45, 1.45, 1.45, c, 0.11, 0.08); K.box(1.5, 0.14, 1.5, 0, 1.45, 0, seat || c, 0.06);
  for (const s of [-1, 1]) K.box(0.11, 1.7, 0.11, s * 0.64, 1.5, -0.66, c, 0.03); for (const y of [2.1, 2.55, 2.95]) K.box(1.3, 0.2, 0.07, 0, y, -0.68, c, 0.03);
  K.m.copy(keep);
}
function leaves(K, x, y, z, r, c, n, rnd) { for (let i = 0; i < n; i++) { const a = i * 2.4, t = 0.35 + rnd() * 0.75, g = new THREE.SphereGeometry(0.5, 7, 5); g.scale(0.34 * r, 0.03, r * (0.8 + rnd() * 0.4)); g.translate(0, 0, r * 0.45); g.rotateX(-t); g.rotateY(a); K.put(g, i % 3 ? c : tint(c, 1.35), x, y + rnd() * r * 0.9, z); } }

export const BUILD = {
  bed(K, w, d, o) {
    const wood = o.wood || "#7a5a3c", c = o.c || "#e8e5de", L = d - 0.25, m = o.style;
    if (m === "iron" || m === "slat") {
      const t = m === "iron" ? 0.09 : 0.13;
      for (const [z, h] of [[-d / 2 + 0.1, m === "iron" ? 3.7 : 3.2], [d / 2 - 0.1, 2.3]]) {
        for (const s of [-1, 1]) K.box(t * 1.6, h, t * 1.6, s * (w / 2 - 0.1), 0, z, wood, 0.05);
        K.box(w - 0.1, t * 1.4, t, 0, h - 0.18, z, wood, 0.04); K.box(w - 0.1, t, t, 0, 1.0, z, wood, 0.03);
        const n = Math.round(w / 0.52); for (let i = 1; i < n; i++) K.box(m === "iron" ? 0.05 : 0.2, h - 1.15, 0.06, -w / 2 + (w * i) / n, 1.0, z, wood, 0.02);
      }
      for (const s of [-1, 1]) K.box(0.12, 0.35, d - 0.2, s * (w / 2 - 0.08), 0.75, 0, wood, 0.03);
    } else {
      K.box(w, 0.75, d, 0, 0.25, 0, wood, 0.08); K.legs(w, d, 0.3, wood, 0.25);
      if (m !== "house") { K.box(w + 0.2, 3.7, 0.32, 0, 0.2, -d / 2 + 0.05, o.head || wood, 0.14); }
      else {
        const t = 0.17, H = 5.1; // open house-shaped frame
        for (const a of [-1, 1]) for (const b of [-1, 1]) K.box(t, H - 1.2, t, a * (w / 2 - t / 2), 0, b * (d / 2 - t / 2), wood, 0.03);
        for (const a of [-1, 1]) K.box(t, t, d, a * (w / 2 - t / 2), H - 1.25, 0, wood, 0.03);
        const len = Math.hypot(w / 2, 1.25), an = Math.atan2(1.25, w / 2);
        for (const b of [-1, 1]) for (const a of [-1, 1]) K.put(new THREE.BoxGeometry(len, t, t), wood, a * w / 4, H - 1.2 + 0.63, b * (d / 2 - t / 2), 0, 0, -a * an);
        K.box(t, t, d, 0, H - 0.02, 0, wood, 0.03); K.box(w, 0.9, 0.12, 0, 0.9, -d / 2 + 0.1, wood, 0.03);
      }
    }
    const top = o.top || 1.95;
    K.box(w - 0.22, top - 0.95, L, 0, 0.95, 0, "#f3f1ec", 0.18);
    K.box(w + 0.05, top - 0.95, L * 0.7, 0, 1.12, d * 0.5 - L * 0.35 - 0.05, c, 0.24);              // duvet
    K.box(w + 0.08, 0.24, 0.95, 0, top + 0.02, d * 0.5 - L * 0.7 + 0.35, o.fold || tint(c, 1.08), 0.11); // folded edge
    if (o.throw) K.box(w + 0.14, top - 0.85, 1.5, 0, 1.12, d / 2 - 1.5, o.throw, 0.24);
    const two = w > 4.4; for (const s of two ? [-1, 1] : [0]) { const pw = two ? w * 0.44 : w * 0.68; pillow(K, pw, 1.35, s * w * 0.235, top + 0.2, -d / 2 + 1.1, o.pillow || "#faf8f3", -0.32); if (o.sham) pillow(K, pw * 0.8, 0.95, s * w * 0.22, top + 0.3, -d / 2 + 1.75, o.sham, -0.5); }
  },
  nightstand(K, w, d, o) { const h = o.h || 1.9, c = o.c || "#7a5a3c"; K.legs(w, d, 0.45, c); drawers(K, w, d, h - 0.55, 0.4, 2, 1, c); },
  dresser(K, w, d, o) { const h = o.h || 2.9, c = o.c || "#8b8074"; K.legs(w, d, 0.4, tint(c, 0.8)); drawers(K, w, d, h - 0.45, 0.35, o.rows || 3, o.cols || 2, c, o.knob); if (o.mirror) { K.box(w * 0.62, 2.1, 0.12, 0, h + 0.2, -d / 2 + 0.08, tint(c, 0.85), 0.05); K.box(w * 0.62 - 0.3, 1.8, 0.05, 0, h + 0.35, -d / 2 + 0.16, K.mat("#cfd8de", { metalness: 0.9, roughness: 0.08 }), 0); } },
  armoire(K, w, d, o) { const h = o.h || 5.2, c = o.c || "#8a5a34"; K.box(w, h, d, 0, 0, 0, c, 0.06); K.box(w + 0.25, 0.2, d + 0.2, 0, h, 0, tint(c, 0.9), 0.06); for (const s of [-1, 1]) { K.box(w / 2 - 0.12, h - 1.5, 0.08, s * w / 4, 1.25, d / 2, tint(c, 1.18), 0.04); K.ball(0.07, s * 0.14, h * 0.55, d / 2 + 0.1, "#c9a24e", 1, 8); } K.box(w - 0.2, 0.85, 0.08, 0, 0.2, d / 2, tint(c, 1.18), 0.04); },
  desk(K, w, d, o) { const c = o.c || "#c9b08a", h = 2.45; K.box(w, 0.14, d, 0, h, 0, c, 0.04); K.legs(w, d, h, o.leg || c, 0.14); K.box(w - 0.3, 0.4, 0.08, 0, h - 0.42, -d / 2 + 0.15, c, 0.02); if (o.drawers) { K.box(1.3, 1.9, d - 0.25, w / 2 - 0.8, h - 1.95, 0, tint(c, 0.95), 0.04); for (let i = 0; i < 3; i++) K.box(1.15, 0.55, 0.06, w / 2 - 0.8, h - 1.9 + i * 0.62, d / 2 - 0.1, tint(c, 1.1), 0.03); } if (o.pc) { K.box(2, 1.15, 0.08, 0, h + 0.55, -d / 2 + 0.45, BLACK, 0.03); K.box(0.7, 0.05, 0.5, 0, h + 0.14, -d / 2 + 0.45, BLACK, 0.02); K.box(0.12, 0.5, 0.08, 0, h + 0.14, -d / 2 + 0.4, BLACK, 0); K.box(1.4, 0.05, 0.45, 0, h + 0.14, 0.2, "#3a3c40", 0.02); } if (o.chair !== false) chair(K, 0, d / 2 + 0.35, PI, o.chair || c, o.seat); },
  table(K, w, d, o) {
    const c = o.c || "#6d4a30", h = o.h || 2.45;
    if (o.round) { K.cyl(w / 2, w / 2, 0.13, 0, h, 0, c, 40); K.cyl(0.22, 0.3, h, 0, 0, 0, c); K.cyl(w * 0.27, w * 0.3, 0.14, 0, 0, 0, c, 24); }
    else { K.box(w, 0.15, d, 0, h, 0, c, 0.05); K.box(w - 0.5, 0.3, d - 0.5, 0, h - 0.3, 0, tint(c, 0.9), 0.02); K.legs(w, d, h, c, 0.22, 0.25); }
    if (o.shelf) K.box(w - 0.4, 0.1, d - 0.4, 0, 0.45, 0, c, 0.03);
    const n = o.chairs || 0; if (o.round) for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + 0.4; chair(K, Math.sin(a) * (w / 2 + 0.45), Math.cos(a) * (w / 2 + 0.45), a + PI, o.cc || c, o.seat); }
    else { const side = Math.floor(n / 2) - (n > 5 ? 1 : 0); for (let i = 0; i < side; i++) { const x = (i - (side - 1) / 2) * (w / side) * 0.9; chair(K, x, d / 2 + 0.4, PI, o.cc || c, o.seat); chair(K, x, -d / 2 - 0.4, 0, o.cc || c, o.seat); } if (n > 5) { chair(K, w / 2 + 0.4, 0, -PI / 2, o.cc || c, o.seat); chair(K, -w / 2 - 0.4, 0, PI / 2, o.cc || c, o.seat); } }
    if (o.bowl) { K.cyl(0.55, 0.3, 0.28, 0, h + 0.13, 0, "#dfe3e0", 20); }
  },
  sofa(K, w, d, o) {
    const c = o.c || "#77736d", arm = 0.62, n = Math.max(1, Math.round((w - 2 * arm) / 2.5)), iw = w - 2 * arm, arms = o.arms ?? 3;
    K.box(w, 0.75, d, 0, 0.28, 0, c, 0.14); K.box(w, 2.35, 0.8, 0, 0.35, -d / 2 + 0.4, c, 0.22);
    if (arms & 1) K.box(arm, 1.75, d, -w / 2 + arm / 2, 0.3, 0, c, 0.2); if (arms & 2) K.box(arm, 1.75, d, w / 2 - arm / 2, 0.3, 0, c, 0.2);
    const x0 = -w / 2 + (arms & 1 ? arm : 0), x1 = w / 2 - (arms & 2 ? arm : 0), cw = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { const x = x0 + cw * (i + 0.5); K.box(cw - 0.06, 0.55, d - 0.85, x, 0.98, 0.38, tint(c, 1.07), 0.17); K.put(new RoundedBoxGeometry(cw - 0.1, 1.35, 0.55, 3, 0.22), tint(c, 1.04), x, 2.1, -d / 2 + 0.98, -0.16); }
    (o.pillows || []).forEach((q, i) => { const s = i % 2 ? 1 : -1, x = s * (iw / 2 - 0.6 - Math.floor(i / 2) * 1.1); const g = new RoundedBoxGeometry(1.25, 1.25, 0.42, 3, 0.2); K.put(g, q, x, 2.05, -d / 2 + 1.42, -0.35, 0, s * 0.12); });
    K.legs(w, d, 0.3, "#2c241e", 0.18, 0.25);
  },
  armchair(K, w, d, o) { const c = o.c || "#5a3b2a"; K.legs(w, d, 0.55, "#241a14", 0.17, 0.2); K.box(w - 0.2, 0.75, d - 0.2, 0, 0.5, 0, c, 0.15); K.box(w - 0.9, 0.42, d - 0.8, 0, 1.2, 0.2, tint(c, 1.12), 0.17); K.put(new RoundedBoxGeometry(w - 0.5, 2.1, 0.6, 3, 0.24), c, 0, 1.9, -d / 2 + 0.38, -0.14); for (const s of [-1, 1]) K.box(0.5, 1.55, d - 0.15, s * (w / 2 - 0.25), 0.5, 0.05, c, 0.18); if (o.pillow) K.put(new RoundedBoxGeometry(1.1, 1.1, 0.35, 3, 0.17), o.pillow, 0, 2.05, -d / 2 + 0.95, -0.3); },
  ottoman(K, w, d, o) { K.box(w, 1.25, d, 0, 0.2, 0, o.c || "#77736d", 0.24); K.legs(w, d, 0.25, "#2c241e", 0.16, 0.25); },
  rug(K, w, d, o) { const y = 0.02; K.box(w, 0.06, d, 0, y, 0, o.b || tint(o.c, 0.8), 0.02); K.box(w - 0.6, 0.07, d - 0.6, 0, y, 0, o.c, 0.02); if (o.in) { K.box(w - 1.4, 0.08, d - 1.4, 0, y, 0, o.in, 0.02); K.box(w - 1.7, 0.085, d - 1.7, 0, y, 0, o.c, 0.02); } if (o.shag) { const n = Math.min(500, Math.round(w * d * 7)); for (let i = 0; i < n; i++) { const g = new THREE.ConeGeometry(0.09, 0.2, 4); K.put(g, i % 2 ? o.c : tint(o.c, 1.2), (o.rnd() - 0.5) * (w - 0.1), 0.14, (o.rnd() - 0.5) * (d - 0.1), (o.rnd() - 0.5) * 0.9, 0, (o.rnd() - 0.5) * 0.9); } } },
  curtain(K, w, d, o) { const h = 5.15, one = o.pw || 1.5; K.put(new THREE.CylinderGeometry(0.05, 0.05, w + 0.4, 8), "#2a2522", 0, h + 0.12, 0, 0, 0, PI / 2); for (const s of o.side ? [o.side] : [-1, 1]) { const g = new THREE.PlaneGeometry(one, h, 28, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / one) * 34) * 0.13); g.computeVertexNormals(); K.put(g, K.mat(o.c || "#d8d2c6", { side: THREE.DoubleSide, roughness: 0.95 }), s * (w / 2 - one / 2), h / 2 + 0.05, 0); } },
  tub(K, w, d) { K.box(w, 1.55, 0.3, 0, 0, d / 2 - 0.15, WHITE, 0.09); K.box(w, 1.55, 0.3, 0, 0, -d / 2 + 0.15, WHITE, 0.09); K.box(0.35, 1.55, d, w / 2 - 0.17, 0, 0, WHITE, 0.09); K.box(0.35, 1.55, d, -w / 2 + 0.17, 0, 0, WHITE, 0.09); K.box(w - 0.3, 0.35, d - 0.3, 0, 0, 0, "#e6e6e2", 0.05); K.box(0.12, 0.12, 0.5, -w / 2 + 0.4, 1.7, 0, K.mat("#c9ced2", CHROME), 0.04); },
  spa(K, w, d, o) { const h = 1.7, c = o.c || "#c4a27e"; const s = new THREE.Shape([[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d * 0.1], [w * 0.1, -d / 2], [-w / 2, -d / 2]].map((p) => new THREE.Vector2(...p))); s.holes.push(new THREE.Path(new THREE.EllipseCurve(-w * 0.06, d * 0.06, w * 0.38, d * 0.36, 0, PI * 2).getPoints(36))); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-PI / 2); K.put(g, c); const e = new THREE.TorusGeometry(1, 0.045, 8, 40); e.rotateX(PI / 2); e.scale(w * 0.38, 2.2, d * 0.36); K.put(e, WHITE, -w * 0.06, h, -d * 0.06); const b = new THREE.CylinderGeometry(1, 0.86, 0.9, 40, 1, true); b.scale(w * 0.38, 1, d * 0.36); K.put(b, K.mat("#efeee9", { side: THREE.DoubleSide }), -w * 0.06, h - 0.45, -d * 0.06); const f = new THREE.CircleGeometry(1, 40); f.rotateX(-PI / 2); f.scale(w * 0.36, 1, d * 0.34); K.put(f, "#e9e8e3", -w * 0.06, 0.85, -d * 0.06); },
  shower(K, w, d, o) { K.box(w, 0.35, d, 0, 0, 0, o.c || "#a9876a", 0.04); K.box(w - 0.4, 0.05, d - 0.4, 0, 0.34, 0, "#6f6a63", 0); const gl = K.mat("#cfe4ea", { transparent: true, opacity: 0.22, roughness: 0.05 }); for (const q of o.glass || ["f", "r"]) q === "f" ? K.box(w, 4.8, 0.05, 0, 0.35, d / 2 - 0.05, gl, 0) : K.box(0.05, 4.8, d, (q === "r" ? 1 : -1) * (w / 2 - 0.05), 0.35, 0, gl, 0); K.cyl(0.25, 0.3, 0.08, -w / 2 + 0.6, 5, 0, K.mat("#c9ced2", CHROME)); },
  toilet(K, w, d) { K.box(1.5, 1.3, 0.62, 0, 1.2, -d / 2 + 0.33, WHITE, 0.12); K.box(1.55, 0.12, 0.68, 0, 2.5, -d / 2 + 0.33, WHITE, 0.05); const g = new THREE.CylinderGeometry(0.72, 0.42, 1.25, 26); g.scale(1, 1, 1.28); K.put(g, WHITE, 0, 0.63, 0.35); const l = new THREE.CylinderGeometry(0.75, 0.75, 0.12, 26); l.scale(1, 1, 1.28); K.put(l, "#fbfaf6", 0, 1.32, 0.35); },
  vanity(K, w, d, o) { const c = o.c || "#d8cfba", h = 2.7, n = o.sinks || 1; K.box(w, h - 0.3, d - 0.15, 0, 0.3, 0, c, 0.04); K.box(w - 0.2, 0.32, d - 0.4, 0, 0, 0, tint(c, 0.6), 0); K.box(w + 0.1, 0.13, d, 0, h, 0.02, o.t || "#cdb48c", 0.04); K.box(w + 0.1, 0.35, 0.08, 0, h + 0.1, -d / 2 + 0.04, o.t || "#cdb48c", 0.02); const k = Math.max(2, Math.round(w / 1.35)); for (let i = 0; i < k; i++) { const x = -w / 2 + (w * (i + 0.5)) / k; K.box(w / k - 0.1, h - 0.85, 0.06, x, 0.42, d / 2 - 0.06, tint(c, 1.1), 0.03); K.ball(0.05, x + w / k * 0.3, h - 0.75, d / 2 + 0.03, "#2a2725", 1, 8); } for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * w, g = new THREE.SphereGeometry(0.6, 24, 8, 0, PI * 2, PI / 2, PI / 2); g.scale(1.15, 0.12, 0.72); K.put(new THREE.CylinderGeometry(0.62, 0.62, 0.03, 28).scale(1.15, 1, 0.75), "#fbfbf9", x, h + 0.14, 0.05); K.put(new THREE.CylinderGeometry(0.5, 0.5, 0.03, 28).scale(1.15, 1, 0.75), "#dfe1df", x, h + 0.15, 0.05); K.cyl(0.05, 0.05, 0.5, x, h + 0.12, -d / 2 + 0.32, K.mat(o.tap || "#2a2725", { metalness: 0.6, roughness: 0.35 })); K.box(0.08, 0.07, 0.5, x, h + 0.56, -d / 2 + 0.52, K.mat(o.tap || "#2a2725", { metalness: 0.6, roughness: 0.35 }), 0.02); } K.box(w * 0.92, 2.05, 0.06, 0, h + 0.55, -d / 2 + 0.04, K.mat("#c9d4db", { metalness: 0.92, roughness: 0.06 }), 0); },
  washer(K, w, d, o) { for (const [i, x] of [[0, -w / 4], [1, w / 4]]) { K.box(w / 2 - 0.08, 3.1, d, x, 0.05, 0, o.c || "#f1f1ef", 0.08); K.put(new THREE.TorusGeometry(0.72, 0.09, 10, 30), "#9aa0a5", x, 1.6, d / 2); K.put(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 30), K.mat("#23282d", { roughness: 0.15, metalness: 0.3 }), x, 1.6, d / 2, PI / 2); K.box(w / 2 - 0.3, 0.35, 0.05, x, 2.65, d / 2, "#33383d", 0.02); } },
  fridge(K, w, d, o) { const c = K.mat(o.c || "#b4b8bb", { metalness: 0.65, roughness: 0.35 }); K.box(w, 5.4, d, 0, 0.05, 0, c, 0.08); K.box(0.03, 3.4, 0.05, 0, 2, d / 2, "#55595d", 0); for (const s of [-1, 1]) K.box(0.08, 2.2, 0.12, s * 0.2, 2.5, d / 2 + 0.08, "#8b9094", 0.03); K.box(w, 0.04, 0.05, 0, 1.95, d / 2, "#55595d", 0); },
  counter(K, w, d, o) { const c = o.c || "#efe9da", h = 2.85, k = Math.max(1, Math.round(w / 1.55)); K.box(w, h - 0.32, d, 0, 0.32, 0, c, 0.03); K.box(w, 0.32, d - 0.35, 0, 0, -0.1, "#4a4743", 0); K.box(w + 0.06, 0.14, d + 0.12, 0, h, 0.04, o.t || "#a98f73", 0.04); for (const side of o.island ? [1, -1] : [1]) for (let i = 0; i < k; i++) { const x = -w / 2 + (w * (i + 0.5)) / k; K.box(w / k - 0.12, h - 1.15, 0.06, x, 0.42, side * (d / 2 + 0.01), tint(c, 1.05), 0.03); K.box(w / k - 0.12, 0.5, 0.06, x, h - 0.62, side * (d / 2 + 0.01), tint(c, 1.05), 0.03); K.ball(0.05, x, h - 0.37, side * (d / 2 + 0.08), "#3a342e", 1, 8); } if (o.sink) { K.box(2.3, 0.05, 1.3, 0, h + 0.12, 0.05, K.mat("#aab0b4", CHROME), 0.02); K.box(2.0, 0.055, 1.0, 0, h + 0.12, 0.05, "#5d6266", 0.02); K.cyl(0.05, 0.05, 1, 0, h + 0.14, -d / 2 + 0.25, K.mat("#c9ced2", CHROME)); } if (o.hob) { K.box(2.5, 0.05, 1.7, 0, h + 0.13, 0, "#17181a", 0.02); for (const a of [-0.65, 0.65]) for (const b of [-0.42, 0.42]) { const g = new THREE.TorusGeometry(0.28, 0.03, 6, 20); g.rotateX(PI / 2); K.put(g, "#4a4d50", a, h + 0.2, b); } } if (o.stools) for (let i = 0; i < o.stools; i++) { const x = ((i + 0.5) / o.stools - 0.5) * w; K.cyl(0.55, 0.55, 0.22, x, 2.1, d / 2 + 0.9, o.sc || "#3b2a20"); for (let a = 0; a < 4; a++) K.box(0.1, 2.1, 0.1, x + (a % 2 ? 0.36 : -0.36), 0, d / 2 + 0.9 + (a > 1 ? 0.36 : -0.36), o.lc || "#5a3a26", 0.02); } },
  bar(K, w, d, o) { const c = "#4d1815", h = 3.35; K.box(w, h, d * 0.62, 0, 0, -d * 0.12, c, 0.06); K.box(w + 0.35, 0.18, d + 0.1, 0, h, 0, K.mat("#5e1f1a", { roughness: 0.3 }), 0.07); const k = Math.round(w / 1.9); for (let i = 0; i < k; i++) K.box(w / k - 0.35, h - 1, 0.07, -w / 2 + (w * (i + 0.5)) / k, 0.5, d * 0.19 + 0.01, tint(c, 1.35), 0.03); K.box(1.7, 0.04, 0.7, -w * 0.3, h + 0.18, 0.1, "#17181a", 0.01); for (let i = 0; i < (o.stools || 3); i++) { const x = ((i + 0.5) / (o.stools || 3) - 0.5) * w * 0.92, z = d / 2 + 0.75; K.cyl(0.62, 0.62, 0.25, x, 2.35, z, K.mat("#141414", { roughness: 0.4 })); K.cyl(0.66, 0.6, 0.16, x, 2.2, z, "#5c2415"); for (const a of [-1, 1]) for (const b of [-1, 1]) K.box(0.13, 2.25, 0.13, x + a * 0.42, 0, z + b * 0.42, "#5c2415", 0.03); for (const a of [-0.45, 0, 0.45]) K.box(0.13, 1.35, 0.09, x + a, 2.5, z + 0.56, "#5c2415", 0.03); K.box(1.25, 0.3, 0.11, x, 3.75, z + 0.56, "#5c2415", 0.05); } },
  shelf(K, w, d, o) { const c = o.c || "#d9c7a6", h = o.h || 4.6, n = o.n || 4; for (const s of [-1, 1]) K.box(0.1, h, d, s * (w / 2 - 0.05), 0, 0, c, 0.02); K.box(w, h, 0.06, 0, 0, -d / 2 + 0.03, tint(c, 0.85), 0); const pal = o.pal || ["#a8443a", "#33608a", "#d9b24c", "#4d7a56", "#e4ded2", "#5b4a6e"]; for (let i = 0; i <= n; i++) { const y = (i * (h - 0.1)) / n; K.box(w, 0.09, d, 0, y, 0, c, 0.02); if (i < n && !o.empty) { let x = -w / 2 + 0.16; while (x < w / 2 - 0.35) { const t = 0.12 + o.rnd() * 0.2, bh = (h / n) * (0.5 + o.rnd() * 0.32); if (o.rnd() > 0.22) K.box(t, bh, d * 0.68, x + t / 2, y + 0.09, -0.05, pal[Math.floor(o.rnd() * pal.length)], 0.015); x += t + 0.015; } } } },
  clothes(K, w, d, o) { K.box(w, 0.09, d, 0, 5.05, 0, WHITE, 0.02); K.put(new THREE.CylinderGeometry(0.05, 0.05, w, 8), K.mat("#b9bec2", CHROME), 0, 4.75, 0, 0, 0, PI / 2); const pal = o.pal || ["#2d3e55", "#8b97a3", "#d9d4ca", "#3a3a3d", "#7c4a44", "#5f7a6b", "#b79a72", "#ece9e3"]; for (let x = -w / 2 + 0.12; x < w / 2 - 0.1; x += 0.17 + o.rnd() * 0.06) K.box(0.13, (o.long ? 3.2 : 2.2) + o.rnd() * 0.7, d * 0.78, x, 0, 0, pal[Math.floor(o.rnd() * pal.length)], 0.04); },
  plant(K, w, d, o) { const h = o.h || 3.2; K.cyl(0.55, 0.42, 1, 0, 0, 0, o.pot || "#e4dfd6", 24); K.cyl(0.5, 0.5, 0.04, 0, 0.98, 0, "#3b2b20", 20); for (const a of [0, 2, 4]) K.put(new THREE.CylinderGeometry(0.035, 0.05, h - 0.6, 6), "#6d5a3c", Math.sin(a) * 0.12, 1 + (h - 0.6) / 2, Math.cos(a) * 0.12, Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12); leaves(K, 0, h * 0.55, 0, 1.15, "#3f6b38", 16, o.rnd); leaves(K, 0, h * 0.85, 0, 0.95, "#4b7a40", 14, o.rnd); },
  art(K, w, d, o) { K.box(w, o.h || 1.5, 0.08, 0, o.y || 3.1, 0, o.f || "#2f2a26", 0.02); K.box(w - 0.22, (o.h || 1.5) - 0.22, 0.03, 0, (o.y || 3.1) + 0.11, 0.045, o.c || "#c9b8a5", 0); if (o.c2) K.box(w * 0.4, (o.h || 1.5) * 0.35, 0.02, 0.05, (o.y || 3.1) + (o.h || 1.5) * 0.3, 0.065, o.c2, 0); },
  crate(K, w, d, o) { const h = o.h || 1.5; K.box(w, h, d, 0, 0, 0, o.c || "#cbb28a", 0.06); (o.toys || ["#d9483b", "#3f8fd2", "#f0b93a", "#59a65b"]).forEach((c, i) => K.ball(0.27, (i - 1.5) * w * 0.2, h + 0.08, (i % 2 - 0.5) * d * 0.3, c, 1, 12)); },
  blocks(K, w, d, o) { (o.pal || ["#d9483b", "#f0b93a", "#59a65b", "#3f8fd2"]).forEach((c, i) => K.box(w, 0.5, d, 0, i * 0.5, 0, c, 0.12)); },
  mantel(K, w, d, o) { const c = o.c || "#1c1b1b"; for (const s of [-1, 1]) K.box(0.85, 4, d, s * (w / 2 - 0.42), 0, 0, c, 0.05); K.box(w, 1.1, d, 0, 2.95, 0, c, 0.04); K.box(w + 0.6, 0.22, d + 0.45, 0, 4.02, 0.1, c, 0.05); K.box(w - 1.6, 2.95, 0.1, 0, 0, 0.05, "#4a4642", 0); K.box(w - 3, 2.1, 0.2, 0, 0.1, 0.12, "#0c0b0b", 0.02); K.box(w + 0.4, 0.12, 1.7, 0, 0, d / 2 + 0.6, "#3a3835", 0.03); },
  tv(K, w, d, o) { const y = o.y || 3; K.box(w, w * 0.57, 0.12, 0, y, 0, BLACK, 0.04); if (o.stand) { K.box(w + 1, 1.7, 1.3, 0, 0, 0, o.stand, 0.05); } },
  rig(K) { K.box(2, 0.05, 4.6, 0, 0.01, 0.3, "#1a1a1c", 0); for (const s of [-1, 1]) K.box(0.14, 0.14, 4, s * 0.75, 0.2, 0.2, BLACK, 0.03); K.box(1.7, 0.45, 1.6, 0, 0.7, 1, BLACK, 0.18); K.put(new RoundedBoxGeometry(1.65, 2.7, 0.5, 3, 0.2), BLACK, 0, 2, 2, 0.28); for (const s of [-1, 1]) K.box(0.13, 2.1, 0.13, s * 0.72, 0.2, -0.75, BLACK, 0.03); K.box(1.6, 0.3, 0.7, 0, 2.1, -0.7, "#2a2b2e", 0.06); K.put(new THREE.TorusGeometry(0.5, 0.075, 10, 26), "#0f0f10", 0, 2.7, -0.25, -0.35); },
  heater(K, w, d) { K.cyl(0.85, 0.85, 4.6, -w / 4, 0.1, 0, "#d9dbdc", 26); K.box(1.9, 4.4, 2.1, w / 4, 0.05, 0, "#8f959a", 0.04); K.cyl(0.35, 0.35, 0.9, w / 4, 4.4, 0, K.mat("#b4b9bd", CHROME)); },
  workbench(K, w, d) { K.box(w, 0.2, d, 0, 2.75, 0, "#b08d5d", 0.03); K.legs(w, d, 2.75, "#5b5f64", 0.2); K.box(w - 0.2, 0.1, d - 0.2, 0, 0.6, 0, "#a8875a", 0.02); for (let i = 0; i < 3; i++) K.box(1.1, 0.8, 0.9, (i - 1) * 1.6, 0.7, 0, ["#c23b2e", "#3a6ea5", "#6f757b"][i], 0.06); },
};
