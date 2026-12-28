// Trees, shrubs, ground, fence and yard floodlights. Everything is generated here, no image files.
import * as THREE from "three";

const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// Once a picture or shape is on the graphics chip, the copy in regular memory is not needed any more.
export const freeAfterUpload = (t) => { t.onUpdate = () => { const c = t.image; t.onUpdate = null; if (c?.getContext) setTimeout(() => { t.source.data = { width: c.width, height: c.height, spent: true }; c.width = c.height = 0; }, 0); }; return t; };
export const lean = (g) => { if (!g || g.userData.lean) return; g.userData.lean = 1; g.computeBoundingSphere(); g.computeBoundingBox(); for (const a of Object.values(g.attributes)) a.onUpload(function () { this.array = new this.array.constructor(0); }); };
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

/* ---------- time of year ---------- */
const LEAF = [0.1, 0.08, 0.3, 0.8, 1, 1, 1, 1, 0.97, 0.85, 0.5, 0.15];
const TONE = [["#a97545", "#93623b"], ["#a97545", "#93623b"], ["#a3bf58", "#b9c96a"], ["#a0b96c", "#8fab60"], ["#84a45c", "#779a56"], ["#789a56", "#85a15e", "#6d9050"], ["#76965a", "#829f5e", "#6c8d50"], ["#78975a", "#86a05e", "#6d8d50"], ["#8a9c5c", "#9aa460", "#7b9355"], ["#cf8a2e", "#b9502a", "#d9ad3c", "#86923a", "#c26a28"], ["#a85a25", "#8f3f22", "#b57f32", "#7d5a2c"], ["#b3773f", "#9a6236", "#c08a4c"]];
const TURF = ["#9f9c78", "#a09d79", "#93a06c", "#7f9c62", "#76975a", "#729456", "#719355", "#739456", "#79965a", "#85975f", "#93986a", "#9b9a73"];
export function season(month) { return { m: month, leaf: LEAF[month], tones: TONE[month], turf: TURF[month], bloom: month >= 2 && month <= 4 }; }

/* ---------- drawn textures ---------- */
const tex = (w, h, draw, color = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (color) t.colorSpace = THREE.SRGBColorSpace; return freeAfterUpload(t); };
// The outline and the shading are separate pictures, so edges never pick up a dark fringe.
function foliage(kind, seed) {
  const cut = (shade) => (g, w) => {
    const r = rng(seed); g.fillStyle = shade ? "#b9b9b9" : "#000"; g.fillRect(0, 0, w, w); g.lineCap = "round";
    const ink = (k) => { const v = shade ? Math.round(255 * k) : 255; return `rgb(${v},${v},${v})`; };
    const leaf = (x, y, a, l, b, k) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ink(k); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -b, l, 0); g.quadraticCurveTo(l * 0.45, b, 0, 0); g.fill(); if (shade) { g.strokeStyle = ink(Math.min(1, k * 1.18)); g.lineWidth = 1.2; g.beginPath(); g.moveTo(2, 0); g.lineTo(l * 0.9, 0); g.stroke(); } g.restore(); };
    if (kind === "leaf" || kind === "small") {
      const n = kind === "leaf" ? 74 : 150, L = kind === "leaf" ? 40 : 25;
      for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (w / 2 - L * 0.95); leaf(w / 2 + Math.cos(a) * d, w / 2 + Math.sin(a) * d, a + (r() - 0.5) * 2.2, L * (0.7 + r() * 0.5), L * 0.36, 0.62 + 0.38 * r()); }
    } else if (kind === "pine") {
      for (let i = 0; i < 11; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * w * 0.31, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d; for (let q = 0; q < 38; q++) { const b = r() * 6.283, l = w * (0.11 + r() * 0.08); g.strokeStyle = ink(0.55 + 0.45 * r()); g.lineWidth = 1.9; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(b) * l * 0.6, y + Math.sin(b) * l * 0.6, x + Math.cos(b) * l, y + Math.sin(b) * l + 5); g.stroke(); } }
    } else {
      const go = (x, y, a, l, k) => { if (l < 15) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.strokeStyle = ink(0.7 + 0.2 * r()); g.lineWidth = k; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); const n = 2 + (r() > 0.55 ? 1 : 0); for (let i = 0; i < n; i++) go(X, Y, a + (r() - 0.5) * 1.3, l * (0.68 + r() * 0.2), Math.max(1.1, k * 0.66)); };
      for (const a of [-1.75, -1.2]) go(w / 2, w - 4, a, w * 0.24, 3.4);
    }
  };
  return { map: tex(256, 256, cut(true)), alphaMap: tex(256, 256, cut(false), false) };
}
const bark = (a, b, seed) => tex(128, 256, (g, w, h) => { const r = rng(seed); g.fillStyle = a; g.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { g.fillStyle = r() > 0.5 ? b : "#0003"; g.fillRect(r() * w, r() * h, 1.5 + r() * 3.5, 10 + r() * 46); } });

/* ---------- light and wind shared by everything in the yard ---------- */
export function yardUniforms(n) { const N = Math.max(1, n); return { n: N, yT: { value: 0 }, yW: { value: 0 }, yOn: { value: 0 }, yP: { value: Array.from({ length: N }, () => V(0, -999, 0)) }, yC: { value: Array.from({ length: N }, () => new THREE.Color(0, 0, 0)) }, yD: { value: V(0, 0.8, -0.6).normalize() } }; }
export function inYard(mat, U, { wrap = 0.35, sway = 0, both = false, ground = false, far = false, extra } = {}) {
  mat.onBeforeCompile = (s) => {
    for (const k of ["yT", "yW", "yOn", "yP", "yC", "yD"]) s.uniforms[k] = U[k]; if (extra) Object.assign(s.uniforms, extra);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vYp;uniform float yT,yW;").replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef USE_INSTANCING
float yPh=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
${sway ? `transformed.xz+=yW*transformed.y*transformed.y*vec2(sin(yT*1.1+yPh),cos(yT*.8+yPh*1.3))*.011;${sway > 1 ? "transformed+=yW*.0035*vec3(sin(yT*3.1+position.y*60.+yPh),cos(yT*2.7+position.x*60.),sin(yT*2.3+position.z*60.));" : ""}` : ""}
vYp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vYp=(modelMatrix*vec4(transformed,1.)).xyz;
#endif`);
    let f = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vYp;uniform float yOn;uniform vec3 yP[${U.n}],yC[${U.n}],yD;${ground ? "uniform sampler2D yL;uniform float yE;" : ""}
float yH(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float yN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(yH(i),yH(i+vec2(1,0)),f.x),mix(yH(i+vec2(0,1)),yH(i+vec2(1,1)),f.x),f.y);}
vec3 yard(vec3 p,vec3 n){vec3 s=vec3(0.);if(yOn<.004)return s;for(int i=0;i<${U.n};i++){vec3 d=p-yP[i];float r=length(d);d/=max(r,.01);
${ground ? "float c=.42*exp(-r*r*.012)+.5*smoothstep(-.1,.8,dot(normalize(vec3(d.x,0.,d.z)),vec3(0,0,-1)))*exp(-r*.05);s+=yC[i]*c;" : `float c=smoothstep(.3,.95,dot(d,yD));s+=yC[i]*c*(1./(1.+r*r*.0022))*(${wrap.toFixed(2)}+${(1 - wrap).toFixed(2)}*max(dot(n,-d),0.));`}}return s*yOn;}`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*yard(vYp,inverseTransformDirection(normal,viewMatrix));");
    if (ground) f = f.replace("#include <map_fragment>", `#include <map_fragment>
float yQ=yN(vYp.xz*.09),yM=smoothstep(yE+5.,yE-7.,vYp.z+(yQ-.5)*16.);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(yL,vYp.xz/11.).rgb,yM);
float yB=yN(vYp.xz*.21);diffuseColor.rgb*=.72+.3*yQ+.22*yB;
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.16,1.02,.78),vec3(.84,1.,.8),yB),(1.-yM)*smoothstep(.25,.8,yQ));`);
    if (both) f = f.replace("#include <alphamap_fragment>", "diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv,-1.5).g;");
    if (both) f = f.replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0"));
    if (far) f = f.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("( NUM_POINT_LIGHTS > 0 )", "( 0 > 1 )").replace("( NUM_SPOT_LIGHTS > 0 )", "( 0 > 1 )"));
    s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => [U.n, wrap, sway, both, ground, far].join();
  return mat;
}

/* ---------- growing a tree, one unit tall ---------- */
class Cards { // flat leaf clusters whose light direction follows the crown, which reads as soft foliage
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  add(at, size, r, center, tone, spread = 1, up) {
    const a = up ? up.clone() : V(r() - 0.5, (r() - 0.5) * spread, r() - 0.5).normalize(), b = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(a).normalize(), n = at.clone().sub(center).normalize().add(V(0, 0.25, 0)).normalize();
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => at.clone().addScaledVector(b, x * size / 2).addScaledVector(a, up ? (y + 1) * size / 2 : y * size / 2)), uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(q[i].x, q[i].y, q[i].z); this.n.push(n.x, n.y, n.z); this.u.push(...uv[i]); this.c.push(tone, tone, tone); }
  }
  geo() { const g = new THREE.BufferGeometry(); for (const [k, a, n] of [["position", this.p, 3], ["normal", this.n, 3], ["uv", this.u, 2], ["color", this.c, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); return g; }
}
class Limbs {
  constructor() { this.p = []; this.n = []; this.u = []; }
  seg(a, b, ra, rb, sides) {
    const d = b.clone().sub(a).normalize(), s = Math.abs(d.y) > 0.95 ? V(1, 0, 0) : UP, e = s.clone().cross(d).normalize(), f = d.clone().cross(e), L = a.distanceTo(b);
    const ring = (o, r, i) => { const t = (i / sides) * 6.28319, n = e.clone().multiplyScalar(Math.cos(t)).addScaledVector(f, Math.sin(t)); return [o.clone().addScaledVector(n, r), n]; };
    for (let i = 0; i < sides; i++) { const A = ring(a, ra, i), B = ring(a, ra, i + 1), C = ring(b, rb, i + 1), D = ring(b, rb, i), k = Math.max(1, Math.round(ra * 60)); for (const [q, u, v] of [[A, i, 0], [B, i + 1, 0], [C, i + 1, 1], [A, i, 0], [C, i + 1, 1], [D, i, 1]]) { this.p.push(q[0].x, q[0].y, q[0].z); this.n.push(q[1].x, q[1].y, q[1].z); this.u.push((u / sides) * k, v * L * 9); } }
  }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2)); return g; }
}
function hardwood(seed, { low = 0.3, wide = 0.25, girth = 0.0135, stems = 1, leafSize = 0.1 } = {}) {
  const r = rng(seed), W = new Limbs(), leaf = new Cards(), twig = new Cards(), tips = [], mid = V(0, 0.66, 0);
  const grow = (at, dir, len, rad, depth) => {
    const n = depth === 0 ? 4 : 3; let p = at.clone(), d = dir.clone();
    for (let i = 0; i < n; i++) {
      const q = p.clone().addScaledVector(d, len / n), ra = rad * (1 - (i / n) * 0.45), rb = rad * (1 - ((i + 1) / n) * 0.45); W.seg(p, q, ra, rb, [6, 5, 4, 3][Math.min(3, depth)]);
      p = q; d.add(V((r() - 0.5) * 0.34, 0.09, (r() - 0.5) * 0.34)).normalize();
      if (depth < 3 && i > 0) { const a = r() * 6.283, out = V(Math.cos(a), 0.45 + r() * 0.5, Math.sin(a)).normalize(); grow(p, d.clone().lerp(out, 0.62).normalize(), len * (0.52 + r() * 0.16), rb * 0.62, depth + 1); }
      if (depth >= 2) tips.push([p.clone(), d.clone()]);
    }
    if (depth < 3) grow(p, d.clone().add(V((r() - 0.5) * 0.9, 0.1, (r() - 0.5) * 0.9)).normalize(), len * 0.62, rad * 0.5, depth + 1); else tips.push([p.clone(), d.clone()]);
  };
  for (let s = 0; s < stems; s++) {
    const lean = stems > 1 ? 0.3 : 0.05, a0 = (s / stems) * 6.283 + r(); let p = V(Math.cos(a0) * (stems > 1 ? 0.02 : 0), -0.03, Math.sin(a0) * (stems > 1 ? 0.02 : 0)), d = V(Math.cos(a0) * lean, 1, Math.sin(a0) * lean).normalize(); const top = 0.72, n = 9, rad = girth / Math.sqrt(stems);
    for (let i = 0; i < n; i++) {
      const t = i / n, q = p.clone().addScaledVector(d, top / n), ra = rad * (1 - t * 0.7) * (i === 0 ? 1.35 : 1); W.seg(p, q, ra, rad * (1 - ((i + 1) / n) * 0.7), 8); p = q; d.add(V((r() - 0.5) * 0.09, 0.05, (r() - 0.5) * 0.09)).normalize();
      if (q.y > low) for (let k = 0; k < (stems > 1 ? 1 : 2); k++) { const a = i * 2.4 + k * 3.1 + r() * 0.7, h = (q.y - low) / (top - low); grow(q, V(Math.cos(a), 0.62 + h * 0.9, Math.sin(a)).normalize(), wide * (0.62 - h * 0.28) * (0.8 + r() * 0.4) / Math.sqrt(stems), rad * (0.5 - h * 0.2), 1); }
    }
    grow(p, d, 0.17, rad * 0.3, 1);
  }
  const mixed = tips.map((t) => [r(), t]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const shade = (p) => 0.55 + 0.55 * Math.min(1, V(p.x / 0.3, (p.y - 0.66) / 0.34, p.z / 0.3).length()) * (0.85 + r() * 0.3);
  for (const [p, d] of mixed) { leaf.add(p.clone().addScaledVector(d, 0.012), leafSize * (0.8 + r() * 0.5), r, mid, shade(p)); twig.add(p, leafSize * (0.75 + r() * 0.4), r, mid, 0.8 + r() * 0.3, 1, d); }
  return { wood: W.geo(), leaf: leaf.geo(), twig: twig.geo(), span: 1 };
}
function pine(seed) { // tall bare trunk, open crown near the top
  const r = rng(seed), W = new Limbs(), leaf = new Cards(), rad = 0.0125; let p = V(0, -0.03, 0), d = V((r() - 0.5) * 0.05, 1, (r() - 0.5) * 0.05).normalize();
  for (let i = 0; i < 12; i++) {
    const q = p.clone().addScaledVector(d, 0.084), t = i / 12; W.seg(p, q, rad * (1 - t * 0.75) * (i ? 1 : 1.3), rad * (1 - ((i + 1) / 12) * 0.75), 7); p = q; d.add(V((r() - 0.5) * 0.04, 0.05, (r() - 0.5) * 0.04)).normalize();
    if (q.y < 0.5) { if (q.y > 0.3 && r() > 0.5) { const a = r() * 6.283; W.seg(q, q.clone().add(V(Math.cos(a) * 0.05, 0.005, Math.sin(a) * 0.05)), 0.002, 0.0008, 3); } continue; }
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05 + i * 0.6 + r() * 0.5, h = (q.y - 0.5) / 0.5, L = (0.19 * Math.sin(0.5 + h * 2.3) + 0.02) * (0.7 + r() * 0.5), at = q.clone().addScaledVector(d, -r() * 0.06), e = at.clone().add(V(Math.cos(a) * L, L * (0.12 + h * 0.6), Math.sin(a) * L)); W.seg(at, e, 0.0032, 0.0012, 3);
      for (const f of [0.4, 0.58, 0.74, 0.88, 1, 1.06]) { const o = at.clone().lerp(e, f).add(V((r() - 0.5) * 0.045, r() * 0.022, (r() - 0.5) * 0.045)); leaf.add(o, 0.062 + r() * 0.03, r, V(0, q.y - 0.06, 0), 0.62 + 0.45 * f * (0.8 + r() * 0.3), 0.6); }
    }
  }
  for (let i = 0; i < 9; i++) leaf.add(p.clone().add(V((r() - 0.5) * 0.05, (r() - 0.6) * 0.06, (r() - 0.5) * 0.05)), 0.085, r, V(0, 0.9, 0), 1, 0.8);
  return { wood: W.geo(), leaf: leaf.geo() };
}
function shrub(seed) {
  const r = rng(seed), c = new Cards(); for (let i = 0; i < 230; i++) { const y = 1 - 1.55 * ((i + 0.5) / 230), q = Math.sqrt(1 - y * y), a = i * 2.39996, k = 0.86 + r() * 0.16; c.add(V(Math.cos(a) * q * k, y * k, Math.sin(a) * q * k), 0.42 + r() * 0.16, r, V(0, -0.1, 0), 0.72 + 0.34 * Math.max(0, y) + r() * 0.14); }
  return c.geo();
}

/* ---------- putting it all in place ---------- */
// Leaf shadows are soft and dappled anyway, so only part of the leaves are drawn into the shadow picture.
function thinShadow(im, share) { const g = im.geometry, all = (g.index || g.attributes.position).count, step = g.index ? 3 : 6; let was; im.onBeforeShadow = () => { was = g.drawRange.count; g.setDrawRange(0, Math.floor((Math.min(all, was) * share) / step) * step); }; im.onAfterShadow = () => g.setDrawRange(0, was); }
export function plant(G, E, { X, Z, ground, month, U, share = 1 }) {
  const S = season(month), r = rng(77), dark = {}, out = { S };
  const L = foliage("leaf", 3), N = foliage("pine", 5), T = foliage("twig", 9), B = foliage("small", 12);
  const leafMat = (t, o = {}, at = 0.32) => inYard(new THREE.MeshLambertMaterial({ ...t, vertexColors: true, side: THREE.DoubleSide, alphaTest: at, alphaToCoverage: true, ...o }), U, { wrap: 0.55, sway: 2, both: true, far: true });
  const M = { leaf: leafMat(L), pine: leafMat(N), twig: leafMat(T, { color: "#a5937f" }, 0.16), shrub: inYard(new THREE.MeshLambertMaterial({ ...B, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.32, alphaToCoverage: true }), U, { wrap: 0.5, both: true }), core: inYard(new THREE.MeshLambertMaterial({ color: "#1c2a16" }), U), oak: inYard(new THREE.MeshLambertMaterial({ map: bark("#6e6256", "#8b7e70", 21) }), U, { wrap: 0.25, sway: 1, far: true }), pineBark: inYard(new THREE.MeshLambertMaterial({ map: bark("#6b4b39", "#94705a", 23) }), U, { wrap: 0.25, sway: 1, far: true }) };
  const kinds = { oak: [hardwood(11), hardwood(29, { low: 0.38, wide: 0.21 }), hardwood(47, { low: 0.26, wide: 0.29 })], pine: [pine(5), pine(17)], small: [hardwood(61, { low: 0.24, wide: 0.36, stems: 4, girth: 0.03, leafSize: 0.15 }), hardwood(83, { low: 0.24, wide: 0.34, girth: 0.02, leafSize: 0.14 })] };
  const spots = {}; (E.trees || []).forEach((t, i) => { if (share < 1 && i > 20 && (i * 0.618) % 1 > share) return; const kind = t[3] || ((i * 7) % 5 < 2 ? "pine" : "oak"), v = (t[4] ?? i) % kinds[kind].length; (spots[kind + v] ||= { kind, g: kinds[kind][v], list: [] }).list.push(t); });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  for (const { kind, g, list } of Object.values(spots)) {
    const evergreen = kind === "pine", parts = [[g.wood, evergreen ? M.pineBark : M.oak], ...(g.twig ? [[g.twig, M.twig]] : []), [g.leaf, evergreen ? M.pine : M.leaf]];
    if (!evergreen) g.leaf.setDrawRange(0, Math.floor((g.leaf.attributes.position.count / 6) * S.leaf) * 6);
    if (g.twig) g.twig.setDrawRange(0, Math.floor((g.twig.attributes.position.count / 6) * (S.leaf > 0.75 ? 0 : 0.62)) * 6);
    const seeds = list.map(() => [r() * 6.283, 0.9 + r() * 0.2, r(), r()]);
    parts.forEach(([geo, mat], k) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length), leafy = k === parts.length - 1;
      list.forEach(([x, y, H], i) => { const [a, w, c1, c2] = seeds[i]; m4.compose(V(X(x), ground(x, y), Z(y)), q.setFromAxisAngle(UP, a), V(H * w, H, H * w)); im.setMatrixAt(i, m4); if (leafy) im.setColorAt(i, evergreen ? col.set("#83a35c").lerp(new THREE.Color("#6a8f4e"), c1).multiplyScalar(0.9 + c2 * 0.25) : col.set(S.tones[Math.floor(c1 * S.tones.length)]).multiplyScalar(0.9 + c2 * 0.3)); });
      im.castShadow = true; if (leafy || geo === g.twig) thinShadow(im, leafy ? 0.62 : 0.5); im.userData.flat = leafy || geo === g.twig; im.frustumCulled = false; im.userData.keep = 1; G.add(im);
    });
  }
  const bushes = E.shrubs || [];
  if (bushes.length) {
    const a = new THREE.InstancedMesh(shrub(8), M.shrub, bushes.length), b = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.86, 2), M.core, bushes.length);
    bushes.forEach(([x, y, R, c], i) => { const flower = c && !/^#[0-9a-f]{6}!$/i.test(c); m4.compose(V(X(x), ground(x, y) + R * 0.55, Z(y)), q.setFromAxisAngle(UP, r() * 6.283), V(R * (0.98 + r() * 0.1), R * 0.88, R * (0.98 + r() * 0.1))); a.setMatrixAt(i, m4); b.setMatrixAt(i, m4); a.setColorAt(i, col.set(c ? (flower ? (S.bloom ? c : "#5b7a3c") : c.slice(0, 7))   : "#648d47").multiplyScalar(0.92 + r() * 0.2)); });
    thinShadow(a, 0.4); for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.keep = 1; G.add(m); }
  }
  if (E.fence) {
    const wood = inYard(new THREE.MeshLambertMaterial({ map: tex(256, 128, (g, w, h) => { const z = rng(31); for (let i = 0; i < 16; i++) { g.fillStyle = `hsl(28,${16 + z() * 10}%,${26 + z() * 10}%)`; g.fillRect(i * 16, 0, 16, h); g.fillStyle = "#0009"; g.fillRect(i * 16, 0, 1.6, h); } }) }), U), P = [];
    for (const [x0, y0, x1, y1] of E.fence) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 8); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; P.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.atan2(-(y1 - y0), x1 - x0)]); } }
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(8, 7, 0.25), wood, P.length); P.forEach(([x, y, a], i) => { m4.compose(V(X(x), ground(x, y) + 3, Z(y)), q.setFromAxisAngle(UP, a), V(1, 1, 1)); im.setMatrixAt(i, m4); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.keep = 1; G.add(im);
  }
  return out;
}
export function groundMaterial(S, U, edge) {
  const c = new THREE.Color(S.turf), turf = tex(1024, 1024, (g, w, h) => { const r = rng(2), t = new THREE.Color(); g.fillStyle = S.turf; g.fillRect(0, 0, w, h); g.lineCap = "round"; for (let i = 0; i < 26000; i++) { t.copy(c).offsetHSL((r() - 0.5) * 0.035, (r() - 0.5) * 0.12, (r() - 0.5) * 0.17); g.strokeStyle = "#" + t.getHexString(); g.lineWidth = 1 + r() * 1.6; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 9, y - 5 - r() * 12); g.stroke(); } });
  const litter = tex(512, 512, (g, w, h) => { const r = rng(4), tones = ["#7c5236", "#8d5f3c", "#66442f", "#9a6a43", "#553a29", "#a2764c", "#6b5a37"]; g.fillStyle = "#5e412c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 6.28); g.fillStyle = tones[Math.floor(r() * tones.length)]; g.globalAlpha = 0.85; g.beginPath(); g.ellipse(0, 0, 3 + r() * 6, 1.6 + r() * 2.8, 0, 0, 7); g.fill(); g.restore(); } });
  return inYard(new THREE.MeshLambertMaterial({ map: turf }), U, { ground: true, extra: { yL: { value: litter }, yE: { value: edge } } });
}
export function concrete() { return new THREE.MeshStandardMaterial({ roughness: 0.92, map: tex(512, 512, (g, w, h) => { const r = rng(6); g.fillStyle = "#b8b3a8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 150 + r() * 70; g.fillStyle = `rgba(${v},${v - 4},${v - 12},.35)`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(90,86,78,${0.03 + r() * 0.05})`; g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 70, 14 + r() * 50, r() * 3, 0, 7); g.fill(); } g.fillStyle = "#807b72"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }) }); }
export function mulch(U) { return inYard(new THREE.MeshLambertMaterial({ map: tex(512, 512, (g, w, h) => { const r = rng(14); g.fillStyle = "#3a241a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 6.28); g.fillStyle = ["#5a3626", "#6e4430", "#472a1e", "#7d5038", "#2f1d15"][Math.floor(r() * 5)]; g.fillRect(0, 0, 6 + r() * 14, 2 + r() * 2.5); g.restore(); } }) }), U); }

/* ---------- the far treeline, so the yard doesn't end in empty hills ---------- */
export function horizon(S, radius) {
  const t = tex(2048, 256, (g, w, h) => { const r = rng(40); g.clearRect(0, 0, w, h); const paint = (n, lo, hi, cols, a) => { for (let i = 0; i < n; i++) { const x = r() * w, H = h * (lo + r() * (hi - lo)), pineish = r() < 0.4, W = H * (pineish ? 0.16 : 0.26); g.globalAlpha = a; g.fillStyle = cols[Math.floor(r() * cols.length)]; for (let q = 0; q < 46; q++) { const v = r(), yy = h - H + v * H * (pineish ? 0.55 : 0.75), k = pineish ? 0.25 + v : Math.sin(0.35 + v * 2.5); for (const o of [-w, 0, w]) { g.beginPath(); g.ellipse(x + o + (r() - 0.5) * 2 * W * k, yy, 3 + r() * 9, 2 + r() * 6, r() * 3, 0, 7); g.fill(); } } g.fillRect(x - 1, h - H * 0.7, 2.5, H * 0.7); } };
    const bare = S.leaf < 0.6, cols = bare ? ["#a3a19c", "#989793", "#aca79d", "#8c998c", "#82918a"] : [...S.tones, "#5c7f45"]; g.fillStyle = bare ? "#9b9a94" : "#4f6b3a"; g.fillRect(0, h * 0.72, w, h * 0.28); paint(210, 0.5, 0.95, cols, 0.55); paint(200, 0.35, 0.7, cols, 0.8); g.globalAlpha = 1; });
  t.repeat.set(3, 1); t.wrapT = THREE.ClampToEdgeWrapping;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 58, 72, 1, true), new THREE.MeshLambertMaterial({ map: t, transparent: true, alphaTest: 0.25, side: THREE.BackSide, depthWrite: false, fog: false })); m.position.y = 20; m.userData.keep = 1; m.renderOrder = -5;
  const n = m.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, -1, 0); return m; // seen from the inside, so this points up
}
