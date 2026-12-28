/* Home 3D: a live 3D model of a house for Home Assistant.
 * The house itself comes from the card's settings. No layout is stored in this file. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Kit, BUILD } from "./furn.js";
import { buildCar, buildCharging } from "./cars.js";
import { bake, brickTex, detailMats, flagstone, pane as glassPane, sidingTex, softShade, trimOut, underCar, yardExtras } from "./details.js";
import { freeAfterUpload, lean, plant, season, yardUniforms, groundMaterial, concrete, mulch, horizon } from "./yard.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const LV = { gap: 26 };

const CSS = `
:host{display:block;container-type:inline-size}
*{box-sizing:border-box}
ha-card{position:relative;display:block;overflow:hidden;border:0;border-radius:var(--ha-card-border-radius,20px);background:#1a1d22;color:#f3f4f5;height:calc(100dvh - var(--header-height,56px) - 16px);min-height:520px;font-size:15px;user-select:none;-webkit-user-select:none}
canvas{position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:none;outline:none}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.labels span{position:absolute;left:0;top:0;padding:4px 10px;border-radius:99px;background:#0009;font-size:13px;font-weight:600;white-space:nowrap;transition:opacity .3s}
.labels span.on{background:#fff2d6;color:#3a2700}
.bar{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;pointer-events:none}
.bar>*{pointer-events:auto}
.tabs{display:flex;gap:4px;padding:4px;border-radius:18px;background:#0b0d10d9;max-width:100%;overflow-x:auto;scrollbar-width:none}
button{font:inherit;font-weight:600;color:inherit;border:0;border-radius:14px;min-height:44px;min-width:44px;padding:0 14px;background:#2b2e33;cursor:pointer;white-space:nowrap}
button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.tabs button{flex:none;padding:0 11px;background:none;color:#c3c8cd}.tabs button[aria-pressed=true]{background:#f3f4f5;color:#141517}
.chip{border-radius:99px;background:#0b0d10d9}
.chip.ev{background:#000d;box-shadow:inset 0 0 0 1px var(--n1),0 0 16px -4px var(--n1);display:flex;align-items:center;gap:8px}.chip.ev::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--n1);box-shadow:0 0 9px 2px var(--n1)}.chip.live{background:#5fe3c8;color:#0c2a25}.chip.warn{background:#ff8a66;color:#2b0d03}
.foot{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:8px;justify-content:space-between;align-items:end;pointer-events:none;flex-wrap:wrap}
.foot>*{pointer-events:auto}
.foot .quiet{background:#0b0d10d9}
.sheet{position:absolute;left:12px;bottom:68px;width:min(380px,calc(100% - 24px));max-height:62%;overflow:auto;padding:16px;border-radius:22px;background:#17191df2;display:grid;gap:14px}
.sheet[hidden]{display:none}
.sheet header{display:flex;align-items:center;gap:10px}.sheet h2{margin:0;font-size:20px;flex:1}.sheet small{display:block;font-size:14px;font-weight:400;color:#a9afb5}
.sheet .go{background:#f3f4f5;color:#141517}
.x{background:none;font-size:22px;padding:0}
input[type=range]{width:100%;height:44px;accent-color:#ffc46b;margin:0}
.sw{display:flex;gap:8px;flex-wrap:wrap}.sw button{width:44px;padding:0;border-radius:50%;border:2px solid #ffffff40}
.lamps{display:grid;gap:6px}.lamps button{display:flex;align-items:center;gap:10px;text-align:left;font-weight:500}
.lamps i{width:14px;height:14px;border-radius:50%;background:#55595f;flex:none}
.msg{padding:22px;line-height:1.5}
:host([scene]) ha-card{height:100%;min-height:0;border-radius:inherit;background:none}
:host([scene]) .bar,:host([scene]) .foot,:host([scene]) .sheet,:host([scene]) .labels{display:none!important}
:host([scene]) canvas{touch-action:auto;cursor:pointer}
.wide{text-transform:none}@container (max-width:640px){.quiet.wide{display:none}}
.cartag{position:absolute;left:0;top:0;pointer-events:none;display:grid;gap:1px;padding:7px 13px 8px;border-radius:12px;background:#04100ce0;color:#fff;font-size:14px;line-height:1.25;white-space:nowrap;box-shadow:inset 0 0 0 1px var(--e),0 0 20px -3px var(--e)}.cartag[hidden]{display:none}.cartag b{font-weight:650;color:color-mix(in srgb,var(--e) 55%,#fff)}.cartag span{color:#dfe7e4}
.poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.err{color:#ffb7a5;font-size:14px}.err:empty{display:none}
@container (max-width:560px){.tabs button{padding:0 11px;font-size:14px}.sheet{bottom:64px}}
`;

/* ---------- textures drawn in code ---------- */
function canvasTex(w, h, draw, repeatFt) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData = { ft: repeatFt };
  return freeAfterUpload(t);
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return "#" + c.getHexString(); };
function makeMaterials(colors) {
  const c = { brick: "#8c3d33", mortar: "#a88f84", siding: "#84817d", trim: "#ece9e2", roof: "#474a50", metal: "#2f3236", grass: "#5f8f45", drive: "#b9b5ac", door: "#9fc3c8", shutter: "#26282b", wood: "#b07b45", vinyl: "#a39a90", carpet: "#d6cdbf", tile: "#d6bfa1", hall: "#8b7f74", concrete: "#a5a49f", garage: "#53565b", deck: "#77716a", mulch: "#7a4a35", ...colors };
  const M = (map, extra) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, ...extra });
  const flat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
  const brick = brickTex(c.brick, c.mortar), siding = sidingTex(c.siding);
  const roof = canvasTex(256, 256, (g, w, h) => {
    for (let r = 0; r < 16; r++) for (let i = -1; i < 16; i++) { g.fillStyle = shade(c.roof, 0.78 + rnd() * 0.42); g.fillRect(i * 16 + (r % 2) * 8, r * 16, 16, 15); }
    g.fillStyle = "#0003"; for (let r = 0; r < 16; r++) g.fillRect(0, r * 16 + 14, w, 2);
  }, 8);
  const planks = (col, k) => canvasTex(512, 512, (g, w, h) => {
    const n = 10, pw = w / n;
    for (let i = 0; i < n; i++) { let y = -rnd() * 260; while (y < h) { const l = 200 + rnd() * 210, base = 0.84 + rnd() * 0.3; g.fillStyle = shade(col, base); g.fillRect(i * pw, y, pw, l);
      for (let q = 0; q < 16; q++) { g.fillStyle = shade(col, base * (0.86 + rnd() * 0.2)) + "66"; g.fillRect(i * pw + rnd() * pw, y + rnd() * l * 0.5, 0.8 + rnd() * 1.4, l * (0.3 + rnd() * 0.5)); }
      g.fillStyle = "#0000004d"; g.fillRect(i * pw, y + l - 1.5, pw, 1.5); g.fillRect((i + 1) * pw - 1.2, y, 1.2, l); y += l; } }
  }, k);
  const wood = planks(c.wood, 3.4), vinyl = planks(c.vinyl, 5);
  const carpet = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = c.carpet; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = 90 + rnd() * (w - 180), y = 90 + rnd() * (h - 180), r = 40 + rnd() * 50, q = g.createRadialGradient(x, y, 0, x, y, r), d = rnd() > 0.5; q.addColorStop(0, d ? "#ffffff0b" : "#00000008"); q.addColorStop(1, "#0000"); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 42000; i++) { g.fillStyle = rnd() > 0.5 ? "#ffffff2e" : "#5a504422"; g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
  }, 5);
  const trellis = canvasTex(256, 256, (g, w, h) => { // patterned hall runner carpet
    g.fillStyle = c.hall; g.fillRect(0, 0, w, h); g.strokeStyle = shade(c.hall, 1.75); g.lineWidth = 5; const n = 4, S = w / n;
    for (let i = -1; i <= n; i++) for (let k = -1; k <= n; k++) { const x = (i + (k % 2 ? 0.5 : 0)) * S, y = k * S; g.beginPath(); for (let a = 0; a < 6; a++) { const t = (a / 6) * 6.283 + 0.5236; g[a ? "lineTo" : "moveTo"](x + Math.cos(t) * S * 0.46, y + Math.sin(t) * S * 0.56); } g.closePath(); g.stroke(); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() > 0.5 ? "#ffffff18" : "#00000020"; g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
  }, 2.6);
  const tile = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = shade(c.tile, 0.78); g.fillRect(0, 0, w, h); const n = 4, S = w / n;
    for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { g.fillStyle = shade(c.tile, 0.92 + rnd() * 0.16); g.fillRect(i * S + 2, k * S + 2, S - 4, S - 4); for (let q = 0; q < 26; q++) { g.fillStyle = rnd() > 0.5 ? "#ffffff24" : "#7a5a3a1c"; g.beginPath(); g.ellipse(i * S + 8 + rnd() * (S - 16), k * S + 8 + rnd() * (S - 16), 3 + rnd() * 16, 2 + rnd() * 6, rnd() * 3, 0, 7); g.fill(); } }
  }, 5.6); tile.rotation = 0;
  const grass = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = c.grass; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = shade(c.grass, 0.8 + rnd() * 0.4); g.fillRect(rnd() * w, rnd() * h, 2, 3); }
  }, 16);
  const out = {
    c, brick: M(brick), siding: M(siding), roof: M(roof, { side: THREE.DoubleSide }), wood: M(wood, { roughness: 0.42 }), vinyl: M(vinyl, { roughness: 0.55 }), carpet: M(carpet, { roughness: 1, bumpMap: carpet, bumpScale: 1.2 }), trellis: M(trellis, { roughness: 1 }), tile: M(tile, { roughness: 0.4 }), grass: M(grass),
    trim: flat(c.trim), metal: flat(c.metal, { metalness: 0.3, roughness: 0.6, side: THREE.DoubleSide }), drive: flat(c.drive), door: flat(c.door), shutter: flat(c.shutter),
    concrete: flat(c.concrete), garage: flat(c.garage), deck: flat(c.deck), mulch: flat(c.mulch),
    wall: flat("#e4e1da"), cap: flat("#3d4046", { roughness: 0.6 }), ridge: flat(shade(c.roof, 0.86)), white: flat("#f4f2ec", { roughness: 0.55 }), shrub: flat("#33552f"), leaf: flat("#5f8a45"), leaf2: flat("#4f7a3d"), leaf3: flat("#6f9650"), iron: flat("#1b1c1e", { roughness: 0.5 }), trunk: flat("#6b5846"), step: flat("#b9b2a8"),
  }; out.roof.userData.wet = 0.5; out.drive.userData.wet = out.concrete.userData.wet = 0.36; return out;
}

/* ---------- geometry helpers (everything is in feet) ---------- */
function box(w, h, d, x, y, z, mat, faces) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  const mats = faces || Array(6).fill(mat);
  for (let f = 0; f < 6; f++) { const ft = mats[f].map?.userData.ft || 1; for (let i = 0; i < 4; i++) uv.setXY(f * 4 + i, uv.getX(f * 4 + i) * dims[f][0] / ft, uv.getY(f * 4 + i) * dims[f][1] / ft); }
  const m = new THREE.Mesh(g, faces || mat); m.position.set(x, y, z); return m;
}
function poly(points, tris, mat, uvOf) {
  const g = new THREE.BufferGeometry(), p = [], u = [], ft = mat.map?.userData.ft || 1;
  for (const t of tris) for (const i of t) { p.push(...points[i]); const q = uvOf(points[i]); u.push(q[0] / ft, q[1] / ft); }
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}
function glowTexture() {
  return canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "#ffffffff"); r.addColorStop(0.25, "#ffffff90"); r.addColorStop(0.6, "#ffffff22"); r.addColorStop(1, "#ffffff00"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }, 1);
}

/* ---------- how much detail this device gets ----------
 * Phones and tablets close a page that uses too much memory, so they get a lighter setup that looks nearly the same.
 * If a page is ever closed that way, the next visit steps down a level by itself. */
const TOUCH = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 1;
const LEVELS = {
  high: { px: 6e6, ratio: 2, sun: 4096, lamp: 512, trees: 1, run: 42, rest: 0 },
  medium: { px: 2.3e6, ratio: 2, sun: 2048, lamp: 256, trees: 1, run: 60, rest: 45000 },
  light: { px: 1.5e6, ratio: 1.5, sun: 1024, lamp: 0, trees: 0.6, run: 120, rest: 20000 },
};
const mem = { get: (k) => { try { return localStorage.getItem("home3d-" + k); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem("home3d-" + k) : localStorage.setItem("home3d-" + k, v); } catch { /* private window */ } } };
const autoLevel = () => mem.get("auto") || (TOUCH ? "medium" : "high");
const level = () => { const v = mem.get("detail"); return LEVELS[v] ? v : autoLevel(); };
// A page that ends normally clears this mark. Finding it on arrival means the last visit was cut off.
let checked = false;
function checkLastVisit() {
  if (checked) return; checked = true; const t = +mem.get("open"), n = Date.now() - (+mem.get("cut") || 0) < 7 * 864e5;
  if (TOUCH && t && Date.now() - t < 6 * 3600e3) { if (n) { mem.set("auto", "light"); mem.set("cut", null); } else mem.set("cut", Date.now()); }
  mem.set("open", null); addEventListener("pagehide", () => { mem.set("open", null); mem.set("flight", null); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) mem.set("flight", null); });
}

/* Camera angles for the home page. az: degrees around the house (0 is straight in front, minus is the left side), el: height angle.
 * "of" says what has to fit in the free part of the page. The distance follows from that, so every screen shape gets a full view. */
const SHOTS = {
  home: { az: -26, el: 9, of: "all" }, drive: { az: -62, el: 11, of: "cars" }, porch: { az: 24, el: 9, of: "house" },
  high: { az: -20, el: 40, of: "all" }, back: { view: "back" },
};
// The opening flight: from high above the roof, down across the front lawn, past the driveway, and back to the home view.
const FLIGHT = [{ az: 62, el: 46, of: "all", far: 1.25 }, { az: 25, el: 30, of: "all", far: 0.95 }, { az: -12, el: 16, of: "all", far: 0.8 }, { az: -46, el: 11, of: "all", far: 0.8 }, SHOTS.home];

class Home3DView extends HTMLElement {
  static getStubConfig() { return { house: null }; }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._view = "outside"; this._sel = null; this._t = 0; this._motion = [];
    this.shadowRoot.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) this._act(b.dataset.a, b.dataset.v); });
    this.shadowRoot.addEventListener("input", (e) => { if (e.target.id === "dim") this._dim(+e.target.value); });
  }
  setConfig(config) {
    this._config = config; this._lite = this._still = !!config.scene; this.toggleAttribute("scene", this._lite);
    const house = typeof config.house === "string" ? JSON.parse(config.house) : config.house;
    const key = JSON.stringify(house);
    if (key === this._key) return;
    this._key = key; this._house = house;
    this._dispose(); this._shell();
    if (this.isConnected) this._start();
  }
  set hass(h) { this._hass = h; if (this._scene) this._sync(); }
  /* ---------- pictures and flights for the home page ---------- */
  // Resolves when the scene has a size and the graphics chip is ready. False if this device can't do it.
  async ready() {
    for (let i = 0; i < 300 && this.isConnected && !(this._scene && this._w); i++) await new Promise((f) => setTimeout(f, 20));
    const r = this._r; if (!r || !this._w) return false; if (!this._ready) await this._compile(r);
    return this._r === r && (this._ready = true);
  }
  // True for a day if the device closed the page in the middle of a flight. The button still works then.
  get shaky() { return TOUCH && Date.now() - (+mem.get("flight") || 0) < 864e5; }
  set room(rect) { this._rect = rect; }
  _points(of) {
    if (this._pts?.[of]) return this._pts[of]; const H = this._house, house = [], cars = [];
    for (const r of H.exterior?.roofs || []) { const [a, b, c, d] = r.r; for (const x of [a, c]) for (const y of [b, d]) for (const z of [0, r.eave]) house.push([this.X(x), z, this.Z(y)]); house.push([this.X((a + c) / 2), r.eave + r.rise, this.Z((b + d) / 2)]); }
    for (const g of [this._carG, ...this._others.map((o) => o.g)]) if (g) for (const x of [-9, 9]) for (const z of [-4, 4]) for (const y of [0, 6]) cars.push([g.position.x + x, g.position.y + y, g.position.z + z]);
    const v = (l) => l.map((q) => new THREE.Vector3(...q)), t = cars.length ? { all: v([...house, ...cars]), house: v(house), cars: v([...cars, ...cars.map(([x, y, z]) => [x + 14, y ? 12 : 0, z])]) } : { all: v(house), house: v(house), cars: v(house) };
    this._pts = t; return t[of];
  }
  // Works out where the camera has to stand so that everything asked for fits in the free part of the picture.
  _frame({ az, el, of, far = 1, view }) {
    if (view) { const w = this._house.views[view], a = this._cam.aspect, c = a < 0.9 && w.tall ? { ...w, ...w.tall } : w, at = new THREE.Vector3(...c.look), o = new THREE.Vector3(...c.from).sub(at), d = o.length(); return { az: Math.atan2(o.x, o.z), el: Math.asin(o.y / d), d: d * (a < 1.12 ? Math.min(c.fit || 3, 1.12 / a) : 1), at, sx: 0, sy: 0 }; }
    const pts = this._points(of), [x0, y0, x1, y1] = this._rect || [0.03, 0.05, 0.97, 0.95], a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
    const box = new THREE.Box3().setFromPoints(pts), at = box.getCenter(new THREE.Vector3()), f = 1 / Math.tan((this._cam.fov * Math.PI) / 360), asp = this._cam.aspect;
    const dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), side = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)), up = new THREE.Vector3().crossVectors(dir, side), q = new THREE.Vector3();
    const see = (d) => { let l = 9, r = -9, b = 9, t = -9; for (const p of pts) { q.copy(p).sub(at); const w = d - q.dot(dir), x = ((q.dot(side) / w) * f) / asp, y = (q.dot(up) / w) * f; if (w < 2) return null; l = Math.min(l, x); r = Math.max(r, x); b = Math.min(b, y); t = Math.max(t, y); } return [l, r, b, t]; };
    let lo = 20, hi = 420; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2, v = see(m); if (v && v[1] - v[0] <= 2 * (x1 - x0) && v[3] - v[2] <= 2 * (y1 - y0)) hi = m; else lo = m; }
    const v = see(hi); return { az: a, el: e, d: hi * far, at, sx: x0 + x1 - 1 - (v[0] + v[1]) / 2, sy: 1 - y0 - y1 - (v[2] + v[3]) / 2 };
  }
  _stand(c) {
    const cam = this._cam, e = cam.projectionMatrix.elements; cam.position.set(Math.sin(c.az) * Math.cos(c.el), Math.sin(c.el), Math.cos(c.az) * Math.cos(c.el)).multiplyScalar(c.d).add(c.at); cam.lookAt(c.at);
    cam.updateProjectionMatrix(); e[8] = -c.sx; e[9] = -c.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
    const k = Math.max(1, c.d / 110); if (this._scene.fog) { this._scene.fog.near = 150 * k * (this._mist || 1); this._scene.fog.far = 390 * k * (this._mist || 1); } this._fk = k;
  }
  // One still picture from the given angle.
  async take(id) {
    if (!SHOTS[id] || (SHOTS[id].view && !this._house.views?.[SHOTS[id].view]) || !(await this.ready())) return null; if (this._ext) this._extSet(this._ext.to, 1);
    this._stand(this._frame(SHOTS[id])); this._dirty = 0; this._r.render(this._scene, this._cam);
    const at = (y) => { const v = this._carG.position.clone(); v.y += y; v.project(this._cam); return [(v.x + 1) / 2, (1 - v.y) / 2, v.z < 1]; }, car = this._carG && this._carHome && id !== "back" && id !== "porch" ? { tag: at(8.2), spot: at(1.2) } : null;
    const src = this._photo(id === "home" ? 1800 : 1500, 0.84); return src && { id, src, car };
  }
  // Flies the opening path and ends exactly on the home view. Calls started() once the first frame is on the canvas.
  async fly(ms, started) {
    if (!(await this.ready())) return false; if (this._ext) this._extSet(this._ext.to, 1);
    const r = this._r, path = FLIGHT.map((s) => this._frame(s)), n = path.length - 1, keys = ["az", "el", "d", "sx", "sy"], cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const pose = (t) => { const u = Math.min(n - 1e-6, t * n), i = Math.floor(u), f = u - i, P = (j) => path[Math.max(0, Math.min(n, j))], c = {}; for (const k of keys) c[k] = cr(P(i - 1)[k], P(i)[k], P(i + 1)[k], P(i + 2)[k], f); c.at = path[n].at; return c; };
    this._stand(pose(0)); r.render(this._scene, this._cam); this._drawTag(); started?.();
    mem.set("flight", Date.now());
    return new Promise((end) => {
      const done = (v) => { mem.set("flight", null); end(v); }; let t = 0, last = performance.now(), slow = 0, crawl = 0, n1 = 0;
      const step = (now) => {
        if (this._r !== r || !this.isConnected || document.hidden) return done(false);
        const gap = now - last; last = now; t = Math.min(1, t + Math.min(gap, ++n1 < 4 ? 40 : 300) / ms); if (gap > 250 && ++crawl > 14) t = 1; // too slow to be a flight, so just land
        if (gap > 70 && ++slow === 12 && !this._eased) { this._eased = true; r.setPixelRatio(Math.max(1, r.getPixelRatio() * 0.72)); r.setSize(this._w, this._h, false); } // keep it smooth on slower devices
        if (this._charging && this._evc) this._evc.U.t.value = this._ev.U.cT.value = (now / 1000) % 3600;
        this._stand(pose(0.45 * smooth(t) + 0.55 * (1 - (1 - t) ** 2.4))); r.render(this._scene, this._cam); this._drawTag();
        if (t < 1) requestAnimationFrame(step); else done(true);
      };
      requestAnimationFrame(step);
    });
  }
  // Lets the graphics chip prepare in the background, so the page stays responsive.
  async _compile(r) {
    try { r.compile(this._scene, this._cam); } catch { return; }
    for (let i = 0; i < 200 && this._r === r && !r.info.programs.every((p) => p.isReady()); i++) await new Promise((f) => setTimeout(f, 15));
  }
  _photo(max, q) {
    const c = this._r.domElement, k = Math.min(1, max / c.width), t = document.createElement("canvas"); t.width = c.width * k; t.height = c.height * k; t.getContext("2d").drawImage(c, 0, 0, t.width, t.height);
    const src = t.toDataURL("image/jpeg", q); t.width = 0; return src.length > 5000 ? src : null;
  }
  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }
  connectedCallback() {
    clearInterval(this._min); this._min = setInterval(() => { if (this._scene && this._hass && !document.hidden) this._sync(); }, 30000);
    checkLastVisit(); if (this._house && !this._scene) this._start(); this._loop();
    // In the background the scene is put away, so the device has no reason to close the page.
    this._vis ||= () => { if (document.hidden) { if (TOUCH) this._sleep(); } else this._wake(); };
    this._stir ||= () => { this._touched = performance.now(); this._kick(); };
    document.addEventListener("visibilitychange", this._vis); for (const t of ["pointerdown", "wheel", "scroll"]) window.addEventListener(t, this._stir, { passive: true, capture: true }); this._stir();
  }
  disconnectedCallback() {
    clearInterval(this._min);
    document.removeEventListener("visibilitychange", this._vis); for (const t of ["pointerdown", "wheel", "scroll"]) window.removeEventListener(t, this._stir, { capture: true });
    clearTimeout(this._retry); clearTimeout(this._nap); cancelAnimationFrame(this._raf); this._raf = 0; this._dispose(); this._poster?.remove(); this._poster = null;
  }
  _sleep() {
    if (!this._r) return; const card = this._q("ha-card");
    // Keep a still picture on screen while the live one is away.
    try { this._r.render(this._scene, this._cam); const i = new Image(); i.src = this._photo(1100, 0.8); i.alt = ""; i.className = "poster"; this._poster?.remove(); this._poster = i; card.prepend(i); } catch { /* no picture this time */ }
    this._keep = { p: this._cam.position.clone(), t: this._ctl.target.clone() }; this._dispose();
  }
  _wake() {
    if (this._scene || !this.isConnected || !this._house) return; const keep = this._keep; this._keep = null;
    this._start(); if (!this._r) return; if (keep) { this._cam.position.copy(keep.p); this._ctl.target.copy(keep.t); this._held = true; } this._loop();
  }

  _shell() {
    const H = this._house;
    if (!H) { this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="msg"><b>No house yet.</b><br>This card needs a house layout in its settings.</div></ha-card>`; return; }
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card>
      <div class="labels"></div>
      <div class="bar"><div class="tabs" role="group" aria-label="View"></div><span class="chips" style="display:contents"></span></div>
      <div class="sheet" hidden></div>
      <div class="foot"><span class="left"></span><span class="right" style="display:flex;gap:8px"></span></div></ha-card>`;
    this._labels = {};
    this._tabs();
  }
  _q(s) { return this.shadowRoot.querySelector(s); }
  _tabs() {
    const views = [["outside", "Outside"], ...(this._house.views?.drive ? [["drive", "Driveway"]] : []), ...(this._house.views?.back ? [["back", "Backyard"]] : []), ...[...this._house.floors].sort((a, b) => b.level - a.level).map((f) => [f.id, f.name]), ["all", "All floors"]];
    this._q(".tabs").innerHTML = views.map(([id, n]) => `<button data-a="view" data-v="${id}" aria-pressed="${this._view === id}">${esc(n)}</button>`).join("");
  }

  _start() {
    const H = this._house, card = this._q("ha-card");
    if (!H || !card) return;
    this._sig = null;
    this._lv = LEVELS[level()]; let r; mem.set("open", Date.now());
    try { r = new THREE.WebGLRenderer({ antialias: true, powerPreference: TOUCH ? "default" : "low-power" }); }
    catch { card.insertAdjacentHTML("beforeend", `<div class="msg" style="padding-top:90px">This device can't show 3D graphics.</div>`); return; }
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.06; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; this._drawn = 0;
    // If the device takes its graphics memory back, build the scene again instead of leaving a blank box.
    r.domElement.addEventListener("webglcontextlost", (e) => { if (this._r !== r) return; e.preventDefault(); this._lost = (this._lost || 0) + 1; if (this._lost === 2 && !mem.get("detail")) mem.set("auto", "light"); this._keep = { p: this._cam.position.clone(), t: this._ctl.target.clone() }; this._dispose(); clearTimeout(this._retry); if (this._lost < 6) this._retry = setTimeout(() => { if (!document.hidden) this._wake(); }, 700 * this._lost); });
    card.prepend(r.domElement); this._r = r;
    r.domElement.setAttribute("aria-label", "3D model of the house. Use the room list buttons for the same controls."); r.domElement.setAttribute("role", "img");
    this._scene = new THREE.Scene();
    { const pm = new THREE.PMREMGenerator(r), env = new RoomEnvironment(); this._env = pm.fromScene(env, 0.04); this._scene.environment = this._env.texture; pm.dispose(); }
    this._cam = new THREE.PerspectiveCamera(38, 1, 1, 900);
    this._ctl = new OrbitControls(this._cam, r.domElement);
    Object.assign(this._ctl, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.45, minDistance: 22, maxDistance: 260 });
    this._ctl.addEventListener("start", () => { this._fly = null; this._moved = true; });
    this._ctl.addEventListener("change", () => { this._dirty = 2; this._kick(); });
    this._hemi = new THREE.HemisphereLight("#fff", "#665", 1.2); this._sun = new THREE.DirectionalLight("#fff", 2);
    this._scene.add(this._hemi, this._sun, this._sun.target);
    this._sun.castShadow = true; const sm = Math.min(this._lv.sun, Math.min(innerWidth, innerHeight) > 700 ? 4096 : 2048); this._sun.shadow.mapSize.set(sm, sm); this._sun.shadow.bias = -0.0004; this._sun.shadow.normalBias = 0.05; this._sun.shadow.radius = 3; this._kit = new Kit();
    this._mats = makeMaterials(H.colors);
    this._glow = glowTexture();
    this._cx = H.center[0]; this._cy = H.center[1];
    this._bulbs = {}; this._rooms = {}; this._pick = []; this._panes = []; this._groups = {};
    if (this._lite) for (const f of H.floors) { this._groups[f.id] = new THREE.Group(); for (const r of f.rooms) this._rooms[r.id] = { ...r, fid: f.id, tiles: [], c: new THREE.Vector3() }; }
    else for (const f of H.floors) this._stub(f);
    this._exterior(H.exterior);
    this._car();
    const el = r.domElement; let down; if (this._lite) { this._ctl.enabled = false; el.style.touchAction = "auto"; }
    el.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY, performance.now()]; if (this._edit) this._grab(e); });
    el.addEventListener("pointermove", (e) => { if (this._drag) this._move(e); });
    el.addEventListener("pointerup", (e) => {
      if (this._drag) { this._drop(); return; }
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7 && performance.now() - down[2] < 600) this._tap(e);
    });
    this._ro = new ResizeObserver(() => { const w = card.clientWidth, h = card.clientHeight; if (!w || !h || !this._r) return; const pr = Math.min(devicePixelRatio || 1, this._lv.ratio, Math.sqrt(this._lv.px / (w * h))); if (w === this._w && h === this._h && pr === r.getPixelRatio()) return; this._w = w; this._h = h; r.setPixelRatio(pr); r.setSize(w, h, false); this._cam.aspect = w / h; this._cam.updateProjectionMatrix(); if (this._held) { this._held = false; this._ctl.update(); } else this._go(this._view, true);
      this._dirty = 2; });
    this._ro.observe(card); this._io = new IntersectionObserver((e) => { this._off = !e[e.length - 1].isIntersecting; }); this._io.observe(card);
    this._applyView(true);
    if (this._hass) this._sync();
    this._loop();
    if (!this._still) { const r1 = r; this._ready = false; const go = () => { if (this._r === r1) { this._ready = true; this._dirty = 2; this._born = performance.now(); this._kick(); } }; this._compile(r).then(go, go); }
  }
  _dispose() {
    this._falls?.stop(); this._falls = null; this._wetNow = undefined; this._ready = false; this._pts = null; this._ro?.disconnect(); this._io?.disconnect(); this._off = false; this._ctl?.dispose();
    this._scene?.traverse((o) => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); o.shadow?.dispose?.(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.alphaMap?.dispose(); m?.emissiveMap?.dispose(); m?.dispose?.(); } });
    if (this._r) { this._r.dispose(); this._r.forceContextLoss(); this._r.domElement.remove(); }
    for (const m of Object.values(this._mats || {})) if (m?.isMaterial) { m.map?.dispose(); m.dispose(); }
    this._mats = this._kit = this._glow = null; this._pick = []; this._panes = []; this._w = this._h = 0; this._watch = null; this._shKey = null; if (this._scene) mem.set("open", null);
    this._env?.dispose(); this._skyEnv?.dispose(); this._skyEnv = this._glass = this._skyKey = this._yu = null; this._strands = []; this._screens = null; this._cars = this._carG = this._ev = this._dark = null; this._evc = this._pad = null; this._others = []; this._tag?.remove(); this._tag = null; this._ext = this._sky = null;
    this._r = this._scene = this._ctl = this._env = null;
  }
  _isOut() { return ["outside", "back", "drive"].includes(this._view); }
  X(x) { return x - this._cx; } Z(y) { return y - this._cy; }

  _shapes(list) { // [[outer ring, hole, ...], ...] with rings as flat x,y lists in feet
    const ring = (r) => { const p = []; for (let i = 0; i < r.length; i += 2) p.push(new THREE.Vector2(this.X(r[i]), -this.Z(r[i + 1]))); return p; };
    return list.map(([o, ...h]) => { const s = new THREE.Shape(ring(o)); for (const q of h) s.holes.push(new THREE.Path(ring(q))); return s; });
  }
  // Room names and light lists are needed right away. Walls and furniture wait until the floor is opened.
  _stub(f) {
    const g = new THREE.Group(); g.userData.y = f.y; g.visible = false; this._groups[f.id] = g; this._scene.add(g);
    for (const r of f.rooms) { let cx = 0, cz = 0, area = 0; for (const [a, b, c, d] of r.rects || []) { const s = (c - a) * (d - b); if (s > area) { area = s; cx = this.X((a + c) / 2); cz = this.Z((b + d) / 2); } } if (r.at) { cx = this.X(r.at[0]); cz = this.Z(r.at[1]); } this._rooms[r.id] = { ...r, fid: f.id, tiles: [], c: new THREE.Vector3(cx, 0.5, cz) }; }
  }
  _need(v) {
    if (this._lite || this._isOut()) return; let made = 0;
    for (const f of this._house.floors) if ((v === "all" || v === f.id) && !this._groups[f.id].userData.built) { this._groups[f.id].userData.built = 1; this._floor(f); made = 1; }
    if (made) { this._watch = null; if (this._hass) this._sync(true); }
  }
  _floor(f) {
    const g = this._groups[f.id], M = this._mats, K = this._kit, h = this._house.wall || 5.5, X = (x) => this.X(x), Z = (y) => this.Z(y);
    g.userData.y = f.y;
    const mesh = (geo, mat, cast = true, recv = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; g.add(m); return m; };
    const up = (geo) => geo.rotateX(-Math.PI / 2);
    const wallG = up(new THREE.ExtrudeGeometry(this._shapes(f.shapes || []), { depth: h, bevelEnabled: false })); mesh(wallG, [M.cap, M.wall]);
    if (f.slab) { const sl = up(new THREE.ExtrudeGeometry(this._shapes(f.slab), { depth: 0.65, bevelEnabled: false })); sl.translate(0, -0.69, 0); const u = sl.attributes.uv, p = sl.attributes.position, m = M[f.under || "carpet"], ft = m.map?.userData.ft || 1; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / ft, p.getZ(i) / ft); mesh(sl, [m, M.step]); }
    /* painted faces and white baseboards */
    K.at(0, 0, 0);
    for (const r of [...f.rooms, ...(f.paint || [])]) for (const [a, b, c, d, nx, ny] of r.faces || []) {
      const L = Math.hypot(c - a, d - b), mx = X((a + c) / 2), mz = Z((b + d) / 2), ry = Math.atan2(nx, ny);
      const pg = new THREE.PlaneGeometry(L, h); K.put(pg, K.mat(r.paint || "#d8d5cc", { roughness: 0.94 }), mx + nx * 0.13, h / 2, mz + ny * 0.13, 0, ry);
      K.put(new THREE.BoxGeometry(L, 0.42, 0.07), M.white, mx + nx * 0.16, 0.21, mz + ny * 0.16, 0, ry);
    }
    /* windows: wall below, white frame, glass */
    const glass = K.mat("#c4dcea", { transparent: true, opacity: 0.26, roughness: 0.04, metalness: 0.1 });
    for (const w of f.windows || []) {
      const flat = w[2] - w[0] > w[3] - w[1], L = flat ? w[2] - w[0] : w[3] - w[1], T = flat ? w[3] - w[1] : w[2] - w[0], sill = w[4] ?? 2, n = w[5] || 1;
      K.at(X((w[0] + w[2]) / 2), 0, Z((w[1] + w[3]) / 2), flat ? 0 : Math.PI / 2);
      if (sill) { K.box(L + 0.02, sill, T, 0, 0, 0, M.wall, 0); K.box(L, 0.42, T + 0.34, 0, 0, 0, M.white, 0); K.box(L + 0.5, 0.14, T + 0.7, 0, sill, 0, M.white, 0.03); }
      for (const s of [-1, 1]) K.box(0.24, h - sill, T + 0.3, s * (L / 2 - 0.1), sill, 0, M.white, 0.02);
      for (let i = 1; i < n; i++) K.box(0.24, h - sill, T * 0.8, -L / 2 + (L * i) / n, sill, 0, M.white, 0.02);
      K.box(L, 0.16, T * 0.5, 0, sill + (h - sill) * 0.55, 0, M.white, 0.02); K.box(L, h - sill, 0.06, 0, sill, 0, glass, 0);
      if (w[6]) for (let i = 0; i < 14; i++) K.put(new THREE.BoxGeometry(L - 0.5, 0.03, 0.2), "#fbfaf6", 0, sill + 0.25 + i * ((h - sill - 0.2) / 14), T / 2 + 0.1, 0.5);
    }
    /* doors: casing plus an open leaf */
    for (const [hx, hy, ex, ey, ang, kind] of f.doors || []) {
      const L = Math.hypot(ex - hx, ey - hy), a = Math.atan2(-(ey - hy), ex - hx);
      K.at(X((hx + ex) / 2), 0, Z((hy + ey) / 2), a); for (const s of [-1, 1]) K.box(0.3, h, 0.78, s * (L / 2 + 0.02), 0, 0, M.white, 0.03);
      const leaf = (px, py, len, rot) => { K.at(X(px), 0, Z(py), rot); K.box(len, h - 0.12, 0.14, len / 2, 0.06, 0, M.white, 0.02); for (const s of [-1, 1]) { for (const [y, q] of [[0.45, 1.7], [2.5, 2.4]]) for (const t of [0.29, 0.71]) K.box(len * 0.33, q, 0.03, len * t, y, s * 0.075, "#e4e1d9", 0); K.ball(0.1, len - 0.25, 2.9, s * 0.18, "#2b2725", 1, 10); } };
      if (kind === "open") continue;
      if (kind === "double") { leaf(hx, hy, L / 2 - 0.05, a + ang); leaf(ex, ey, L / 2 - 0.05, a + Math.PI - ang); } else leaf(hx, hy, L - 0.08, a + ang);
    }
    /* stairs and the open space under them */
    const down = new THREE.Group(); if (f.wells) { K.flush(g); down.userData.well = 1; g.add(down); }
    for (const w of f.wells || []) {
      for (const [a, b, c, d] of w.floor) { const pg = up(new THREE.PlaneGeometry(c - a, d - b)), m = M[w.mat || "wood"], u = pg.attributes.uv, ft = m.map?.userData.ft || 1; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (c - a) / ft, u.getY(i) * (d - b) / ft); pg.translate(X((a + c) / 2), w.y, Z((b + d) / 2)); const q = mesh(pg, m, false); q.userData.well = 1; }
      K.at(0, 0, 0); for (const [a, b, c, d, nx, ny] of w.faces) K.put(new THREE.PlaneGeometry(Math.hypot(c - a, d - b), -w.y - 0.02), K.mat(w.paint || "#d8d5cc", { side: THREE.DoubleSide }), X((a + c) / 2), w.y / 2, Z((b + d) / 2), 0, Math.atan2(nx, ny));
    }
    for (const s of f.stairs || []) {
      const [x0, y0, x1, y1, ax, dir, z0 = 0, z1 = 4.5, n = 8] = s, along = ax === "y", len = along ? y1 - y0 : x1 - x0, wide = along ? x1 - x0 : y1 - y0; K.at(0, 0, 0);
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, k = dir > 0 ? i + 1 : n - i, top = lerp(z0, z1, k / n), th = Math.min(top - z0, 1.2) || 0.4, x = along ? (x0 + x1) / 2 : lerp(x0, x1, t), y = along ? lerp(y0, y1, t) : (y0 + y1) / 2; const w = along ? wide : len / n, d = along ? len / n : wide; K.box(w, th, d, X(x), top - th, Z(y), "#efece5", 0); K.box(along ? w : w + 0.08, 0.09, along ? d + 0.08 : d, X(x), top - 0.04, Z(y), s[9] || "#7a4a26", 0.02); if (s[10]) K.box(along ? w * 0.72 : w + 0.1, 0.05, along ? d + 0.1 : d * 0.72, X(x), top + 0.04, Z(y), s[10], 0.02); }
    }
    if (f.wells) K.flush(down);
    for (const [a, b, c, d, w = 0.3] of f.half || []) { const L = Math.hypot(c - a, d - b); K.at(X((a + c) / 2), 0, Z((b + d) / 2), Math.atan2(-(d - b), c - a)); K.box(L, 3.6, w, 0, 0, 0, M.wall, 0.02); K.box(L + 0.1, 0.12, w + 0.14, 0, 3.6, 0, M.white, 0.03); }
    for (const [a, b, c, d, za = 0, zb = 0] of f.rails || []) { // black handrail, white balusters
      const L = Math.hypot(c - a, d - b), dz = zb - za, n = Math.max(2, Math.round(L / 0.42)), dark = K.mat("#191716", { roughness: 0.35 }); K.at(0, 0, 0);
      const ry = Math.atan2(-(d - b), c - a), tilt = Math.atan2(dz, L), my = (za + zb) / 2;
      const bar = (y, w, q, m) => { const geo = new THREE.BoxGeometry(Math.hypot(L, dz), q, w); geo.rotateZ(tilt); geo.rotateY(ry); K.put(geo, m, X((a + c) / 2), my + y, Z((b + d) / 2)); };
      bar(3.05, 0.26, 0.17, dark); bar(0.09, 0.34, 0.16, M.white);
      for (let i = 1; i < n; i++) { const t = i / n; K.box(0.1, 2.9, 0.1, X(lerp(a, c, t)), lerp(za, zb, t) + 0.1, Z(lerp(b, d, t)), M.white, 0.02); }
      for (const t of [0, 1]) { const x = X(lerp(a, c, t)), z = Z(lerp(b, d, t)), y = lerp(za, zb, t); K.box(0.32, 3.35, 0.32, x, y, z, dark, 0.04); K.ball(0.2, x, y + 3.5, z, dark, 0.8, 12); }
    }
    for (const [type, x, y, w, d, rot, o = {}] of f.items || []) { if (!BUILD[type]) continue; K.at(X(x), o.lift || 0, Z(y), -rot * Math.PI / 2); BUILD[type](K, w, d, { ...o, rnd }); }
    K.flush(g);
    for (const r of f.rooms) {
      const mat = M[r.floor || "carpet"].clone(), tiles = []; let cx = 0, cz = 0, area = 0;
      if (r.tint) mat.color.set(r.tint);
      if (r.poly) {
        const geo = up(new THREE.ShapeGeometry(this._shapes(r.poly))), u = geo.attributes.uv, p = geo.attributes.position, ft = mat.map?.userData.ft || 1, q = r.floor === "tile" ? Math.SQRT1_2 : 0;
        for (let i = 0; i < u.count; i++) { const x = p.getX(i) / ft, z = p.getZ(i) / ft; u.setXY(i, q ? (x + z) * q : x, q ? (x - z) * q : z); }
        const t = mesh(geo, mat, false); t.userData.room = r.id; tiles.push(t); this._pick.push(t);
      }
      for (const [a, b, c, d] of r.rects || []) {
        const t = box(c - a, 0.4, d - b, X((a + c) / 2), -0.2, Z((b + d) / 2), mat); t.receiveShadow = true;
        t.userData = { room: r.id }; g.add(t); tiles.push(t); this._pick.push(t);
        const s = (c - a) * (d - b); if (s > area) { area = s; cx = X((a + c) / 2); cz = Z((b + d) / 2); }
      }
      if (r.at) { cx = X(r.at[0]); cz = Z(r.at[1]); }
      const lamp = r.area ? new THREE.PointLight("#ffd9a0", 0, 32, 1.35) : null;
      if (lamp) { lamp.position.set(cx, 4.9, cz); lamp.shadow.mapSize.set(this._lv.lamp || 64, this._lv.lamp || 64); lamp.shadow.bias = -0.004; lamp.shadow.normalBias = 0.08; lamp.shadow.radius = 4; lamp.shadow.camera.near = 0.4; g.add(lamp); }
      Object.assign(this._rooms[r.id], { tiles, mat, lamp, c: new THREE.Vector3(cx, 0.5, cz) });
    }
    this._contact(f, g);
    for (const t of f.screens || []) {
      const m = box(t.size[0], t.size[1], t.size[2], X(t.at[0]), t.at[2], Z(t.at[1]), new THREE.MeshStandardMaterial({ color: "#0b0c0e", emissive: "#6fa8ff", emissiveIntensity: 0, roughness: 0.2 }));
      m.userData = { more: t.entity }; g.add(m); this._pick.push(m); (this._screens ||= []).push({ ...t, m });
    }
    g.traverse((o) => { if (o.isMesh && !this._pick.includes(o)) lean(o.geometry); });
  }
  /* soft darkening where walls and furniture meet the floor */
  _contact(f, g) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [o] of f.shapes || []) for (let i = 0; i < o.length; i += 2) { x0 = Math.min(x0, o[i]); x1 = Math.max(x1, o[i]); y0 = Math.min(y0, o[i + 1]); y1 = Math.max(y1, o[i + 1]); }
    if (x1 < x0) return; x0 -= 1; y0 -= 1; x1 += 1; y1 += 1;
    const S = 1024 / Math.max(x1 - x0, y1 - y0), W = Math.ceil((x1 - x0) * S), H = Math.ceil((y1 - y0) * S), cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"), off = 6000; c.shadowOffsetX = off; c.fillStyle = "#000";
    const ink = (blur, a) => { c.shadowBlur = blur * S; c.shadowColor = `rgba(20,14,10,${a})`; };
    const rings = () => { c.beginPath(); for (const s of f.shapes) for (const r of s) { for (let i = 0; i < r.length; i += 2) c[i ? "lineTo" : "moveTo"]((r[i] - x0) * S - off, (r[i + 1] - y0) * S); c.closePath(); } c.fill("evenodd"); };
    ink(1.7, 0.5); rings(); ink(0.55, 0.35); rings();
    for (const [type, x, y, w, d, rot, o = {}] of f.items || []) { if (["rug", "art", "curtain"].includes(type) || o.lift) continue; const q = rot % 2; ink(0.8, 0.6); const a = q ? d : w, b = q ? w : d; c.fillRect((x - a / 2 - x0) * S - off, (y - b / 2 - y0) * S, a * S, b * S); }
    c.shadowColor = "transparent"; c.globalCompositeOperation = "destination-out"; for (const w of f.wells || []) for (const [a, b, e, d] of w.floor) c.fillRect((a - x0) * S, (b - y0) * S, (e - a) * S, (d - b) * S);
    const t = freeAfterUpload(new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(this.X((x0 + x1) / 2), 0.018, this.Z((y0 + y1) / 2)); m.renderOrder = 1; g.add(m);
  }

  _bulb(id, room, at, index) {
    const g = this._groups[room.fid], b = {};
    let p = at;
    if (!p) { const n = index * 2.4; p = [room.c.x + this._cx + Math.cos(n) * 2.6, room.c.z + this._cy + Math.sin(n) * 2.6, 3]; }
    b.id = id; b.room = room.id; b.p = [...p];
    const kind = p[3] || (p[2] > 4.8 ? "can" : "table"), F = new THREE.Group(), base = new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.4, metalness: 0.4 }), cy = (a, c, h, y, m, n = 24) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(a, c, h, n, 1, m.side === THREE.DoubleSide), m); q.position.y = y; F.add(q); return q; };
    b.kind = kind; b.fix = F;
    b.shade = new THREE.MeshStandardMaterial({ color: "#e9e2d3", roughness: 0.9, side: kind === "can" || kind === "play" ? THREE.FrontSide : THREE.DoubleSide, emissive: "#000" });
    if (kind === "can") { cy(0.34, 0.34, 0.06, 0, b.shade); cy(0.44, 0.44, 0.05, 0.04, this._mats.white); }
    else if (kind === "play") { cy(0.13, 0.13, 1, 0, b.shade); cy(0.2, 0.2, 0.06, -0.5, this._mats.cap); }
    else if (kind === "cone") { cy(0.42, 0.42, Math.max(1, p[2]), -p[2] / 2 + 0.3, b.shade); cy(0.5, 0.5, 0.12, -p[2] + 0.08, this._mats.cap); }
    else { const tall = kind === "floor", low = tall ? p[2] : 1.25; cy(0.045, 0.045, low, -low / 2, base, 8); cy(tall ? 0.55 : 0.3, tall ? 0.6 : 0.36, 0.1, -low + 0.05, base); if (!tall) { const q = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), base); q.position.y = -0.78; F.add(q); } cy(0.4, 0.62, 0.78, 0.12, b.shade, 28); }
    F.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
    b.ball = new THREE.Mesh(new THREE.SphereGeometry(kind === "can" ? 0.2 : 0.17, 12, 8), new THREE.MeshBasicMaterial({ color: "#77797d" }));
    b.hit = new THREE.Mesh(new THREE.SphereGeometry(1.35, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); b.hit.userData = { light: id };
    b.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    b.pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this._glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); b.pool.rotation.x = -Math.PI / 2;
    g.add(F, b.ball, b.hit, b.halo, b.pool); this._pick.push(b.hit); this._bulbs[id] = b; this._place(b);
  }
  _place(b) {
    const x = this.X(b.p[0]), z = this.Z(b.p[1]), y = b.p[2];
    for (const o of [b.fix, b.ball, b.hit, b.halo]) o.position.set(x, y, z);
    b.pool.position.set(x, 0.13, z);
  }

  /* ---------- outside ---------- */
  _exterior(E) {
    const G = new THREE.Group(), M = this._mats; this._out = G; this._scene.add(G);
    if (!E) return;
    const X = (x) => this.X(x), Z = (y) => this.Z(y);
    for (const s of E.solids || []) { const [a, b, c, d] = s.r, m = (k) => M[s[k] || s.m]; G.add(box(c - a, s.z[1] - s.z[0], d - b, X((a + c) / 2), (s.z[0] + s.z[1]) / 2, Z((b + d) / 2), null, [m("right"), m("left"), m("top"), m("m"), m("front"), m("back")])); }
    for (const r of E.roofs || []) {
      const o = r.over ?? 1.2, [a, b, c, d] = r.r, x0 = X(a) - o, x1 = X(c) + o, z0 = Z(b) - o, z1 = Z(d) + o, mat = M[r.m || "roof"], y = r.eave, top = r.eave + r.rise;
      const along = (p) => [p[0], Math.hypot(p[1] - y, 0) * 1.4 + p[2] * 0.0], across = (p) => [p[2], (p[1] - y) * 1.4];
      if (r.type === "gable") {
        const xm = (x0 + x1) / 2;
        G.add(poly([[x0, y, z0], [x0, y, z1], [xm, top, z1], [xm, top, z0], [x1, y, z0], [x1, y, z1]], [[0, 1, 2], [0, 2, 3], [5, 4, 3], [5, 3, 2]], mat, across));
        const k = r.rise / (xm - x0), yi = y + o * k;
        for (const [z, w, flip] of [[Z(d), r.front, 0], [Z(b), r.back, 1]]) if (w) {
          const pts = [[X(a), y - 0.2, z], [X(c), y - 0.2, z], [X(c), yi, z], [xm, top - 0.05, z], [X(a), yi, z]];
          G.add(poly(pts, flip ? [[1, 0, 4], [1, 4, 3], [1, 3, 2]] : [[0, 1, 2], [0, 2, 3], [0, 3, 4]], M[w], (p) => [p[0], p[1]]));
          const zz = flip ? z0 : z1; // white edge boards
          for (const s of [-1, 1]) { const len = Math.hypot(xm - x0, r.rise), t = box(len, 0.75, 0.35, xm + s * (xm - x0) / 2, y + r.rise / 2 - 0.3, zz, M.trim); t.rotation.z = -s * Math.atan2(r.rise, xm - x0); G.add(t); }
        }
      } else if (r.type === "hip") {
        const w = x1 - x0, dd = z1 - z0, k = Math.min(w, dd) / 2, zm = (z0 + z1) / 2, xm = (x0 + x1) / 2;
        const p = w >= dd ? [[x0 + k, top, zm], [x1 - k, top, zm]] : [[xm, top, z0 + k], [xm, top, z1 - k]];
        const pts = [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], p[0], p[1]];
        G.add(...(w >= dd
          ? [poly(pts, [[0, 1, 5], [0, 5, 4], [2, 3, 4], [2, 4, 5]], mat, along), poly(pts, [[1, 2, 5], [3, 0, 4]], mat, across)]
          : [poly(pts, [[1, 2, 4], [1, 4, 5], [3, 0, 5], [3, 5, 4]], mat, across), poly(pts, [[0, 1, 5], [2, 3, 4]], mat, along)]));
        const cap = (p, q) => { const A = new THREE.Vector3(...p), B = new THREE.Vector3(...q), m = box(0.8, 0.26, A.distanceTo(B) + 0.3, 0, 0, 0, M.ridge); m.position.copy(A).add(B).multiplyScalar(0.5); m.lookAt(B); G.add(m); };
        for (const [i, j] of w >= dd ? [[0, 4], [3, 4], [1, 5], [2, 5], [4, 5]] : [[0, 5], [1, 5], [2, 4], [3, 4], [4, 5]]) cap(pts[i], pts[j]);
      } else if (r.type === "shed") G.add(poly([[x0, y, z1], [x1, y, z1], [x1, top, z0], [x0, top, z0]], [[0, 1, 2], [0, 2, 3]], mat, along));
      if (r.type !== "gable" && !r.plain) for (const [w, dd, x, z] of [[x1 - x0, 0.3, (x0 + x1) / 2, z1], [x1 - x0, 0.3, (x0 + x1) / 2, z0], [0.3, z1 - z0, x0, (z0 + z1) / 2], [0.3, z1 - z0, x1, (z0 + z1) / 2]]) G.add(box(w, 0.7, dd, x, y - 0.3, z, M.trim));
    }
    const D = detailMats(M); this._dark = D.shade; const plain = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); return q; };
    for (const w of E.windows || []) {
      const g = new THREE.Group(), pane = !w.color ? glassPane(D) : w.color === "door" ? D.door : new THREE.MeshStandardMaterial({ color: M.c[w.color] || w.color, roughness: 0.5, metalness: 0.05 });
      const n = w.n || 1, pw = w.w / n;
      if (!w.bare) g.add(box(w.w + 0.7, w.h + 0.7, 0.3, 0, 0, 0, M.trim));
      for (let i = 0; i < n; i++) { g.add(w.color === "garage" ? box(pw - 0.35, w.h, 0.2, (i - (n - 1) / 2) * pw, 0, 0.12, pane) : plain(pw - 0.35, w.h, 0.2, (i - (n - 1) / 2) * pw, 0, 0.12, pane)); if (!w.color) g.add(box(pw - 0.35, 0.18, 0.08, (i - (n - 1) / 2) * pw, 0, 0.26, M.trim)); }
      if (w.arch) { const rim = new THREE.Mesh(new THREE.CircleGeometry(w.w / 2 + 0.35, 24, 0, Math.PI), M.trim), a = new THREE.Mesh(new THREE.CircleGeometry(w.w / 2 - 0.15, 24, 0, Math.PI), pane); rim.position.set(0, w.h / 2, 0.16); a.position.set(0, w.h / 2, 0.24); g.add(rim, a); }
      if (w.shutters) for (const s of [-1, 1]) g.add(plain(1.3, w.h + 0.3, 0.25, s * (w.w / 2 + 1.15), 0, 0.05, D.shutter));
      if (w.color === "door") { const k = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), D.brass); k.position.set(w.w / 2 - 0.5, -0.2, 0.32); g.add(k); }
      if (w.color === "garage") { // raised panels with a row of small windows on top
        const cols = Math.round(w.w / 2); pane.map = canvasTex(cols * 128, 512, (g, W, H) => { g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) for (let i = 0; i < cols; i++) { const x = i * 128 + 10, y = r * 128 + 14; if (!r) { g.fillStyle = "#1a222b"; g.fillRect(x, y + 22, 108, 60); g.fillStyle = "#d8d8d8"; for (const k of [27, 54, 81]) g.fillRect(x + k - 2, y + 22, 4, 60); g.fillRect(x, y + 50, 108, 4); g.strokeStyle = "#cfcfcf"; g.lineWidth = 5; g.strokeRect(x, y + 22, 108, 60); } else { g.fillStyle = "#8f8f8f"; g.fillRect(x, y, 108, 98); g.fillStyle = "#f4f4f4"; g.fillRect(x + 3, y + 4, 105, 94); g.fillStyle = "#c6c6c6"; g.fillRect(x + 14, y + 14, 80, 70); g.fillStyle = "#fbfbfb"; g.fillRect(x + 17, y + 18, 77, 66); } } g.fillStyle = "#6a6a6a"; for (let r = 1; r < 4; r++) g.fillRect(0, r * 128 - 2, W, 5); }, 1); pane.map.repeat.set(1 / (pw - 0.35), 1 / w.h); pane.color.multiplyScalar(1.25); pane.needsUpdate = true;
      } else if (w.lines) for (let i = 1; i < w.lines; i++) g.add(box(w.w - 0.4, 0.12, 0.05, 0, -w.h / 2 + (w.h * i) / w.lines, 0.25, M.shutter));
      const y = w.z + w.h / 2, f = w.f;
      if (f === "front") g.position.set(X(w.at), y, Z(w.p) + 0.1); else if (f === "back") { g.position.set(X(w.at), y, Z(w.p) - 0.1); g.rotation.y = Math.PI; }
      else if (f === "right") { g.position.set(X(w.p) + 0.1, y, Z(w.at)); g.rotation.y = Math.PI / 2; } else { g.position.set(X(w.p) - 0.1, y, Z(w.at)); g.rotation.y = -Math.PI / 2; }
      G.add(g); if (!w.color) (this._glass ||= []).push(pane); if (w.room) this._panes.push({ room: w.room, pane });
    }
    for (const b of E.boxes || []) G.add(box(b[2] - b[0], b[5] - b[4], b[3] - b[1], X((b[0] + b[2]) / 2), (b[4] + b[5]) / 2, Z((b[1] + b[3]) / 2), M[b[6]]));
    const K = this._kit; K.at(0, 0, 0);
    const month = this._config.month ?? (new Date().getMonth() + ((this._hass?.config?.latitude ?? 40) < 0 ? 6 : 0)) % 12, S = season(month);
    const U = this._yu = yardUniforms((E.yard_lights || []).reduce((n, q) => n + q.at.length, 0));
    G.add(horizon(S, 226)); plant(G, E, { share: this._lv.trees, X, Z, ground: (x, y) => this._ground(x, y), month, U });
    for (const [a, b, c, d, za, zb] of E.rails || []) { // slim black porch rail
      const L = Math.hypot(c - a, d - b), n = Math.max(2, Math.round(L / 0.36)), ry = Math.atan2(-(d - b), c - a), tilt = Math.atan2(zb - za, L);
      for (const y of [3, 0.35]) { const g = new THREE.BoxGeometry(Math.hypot(L, zb - za), 0.12, 0.12); g.rotateZ(tilt); g.rotateY(ry); K.put(g, M.iron, X((a + c) / 2), (za + zb) / 2 + y, Z((b + d) / 2)); }
      for (let i = 0; i <= n; i++) { const t = i / n; K.put(new THREE.BoxGeometry(0.06, 3, 0.06), M.iron, X(lerp(a, c, t)), lerp(za, zb, t) + 1.5, Z(lerp(b, d, t))); }
    }
    trimOut(E, { K, M, D, X, Z, ground: (x, y) => this._ground(x, y) }); yardExtras(G, E, { K, M, D, X, Z, U, ground: (x, y) => this._ground(x, y) });
    K.flush(G); G.add(softShade(E, { D, X, Z, ground: (x, y) => this._ground(x, y) }));
    const n = 108, W = 460, pg = new THREE.PlaneGeometry(W, W, n, n); pg.rotateX(-Math.PI / 2);
    const p = pg.attributes.position, uv = pg.attributes.uv;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const m = Math.max(Math.abs(x), Math.abs(z)) || 1, l = Math.hypot(x, z) || 1; x *= m / l; z *= m / l; p.setXYZ(i, x, this._ground(x + this._cx, z + this._cy), z); uv.setXY(i, x / 22, z / 22); }
    pg.computeVertexNormals(); const land = new THREE.Mesh(pg, groundMaterial(S, U, Z(E.woods ?? -9999))); land.renderOrder = -2; G.add(land);
    const slab = concrete(); slab.userData.wet = 0.24; slab.color.set("#dedcd8"); const bed = mulch(U); let flag;
    for (const d of E.paths || []) { const [a, b, c, e] = d.r, pg2 = new THREE.PlaneGeometry(c - a, e - b, 12, 12); pg2.rotateX(-Math.PI / 2); const q = pg2.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + (a + c) / 2, y = q.getZ(i) + (b + e) / 2; q.setXYZ(i, X(x), this._ground(x, y) + (d.up || 0.12), Z(y)); } { const u = pg2.attributes.uv, ft = d.m === "mulch" ? 6 : d.m === "flag" ? 9 : 12; for (let i = 0; i < q.count; i++) u.setXY(i, q.getX(i) / ft, q.getZ(i) / ft); } pg2.computeVertexNormals(); G.add(new THREE.Mesh(pg2, d.m === "drive" ? slab : d.m === "mulch" ? bed : d.m === "flag" ? (flag ||= flagstone()) : M[d.m])); }
    G.traverse((o) => { if (o.isMesh) { if (!o.userData.keep) o.castShadow = o.geometry.type !== "PlaneGeometry"; o.receiveShadow = !o.userData.flat; } });
    bake(G);
    this._yardLights(E.yard_lights || [], G);
    this._skyBuild(G); this._lighting(E.lighting, G);
  }
  /* sky: gradient, stars and a moon in its real phase */
  _skyBuild(G) {
    const g = new THREE.Group(), u = { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, cov: { value: 0.3 }, lit: { value: new THREE.Color("#fff") }, shade: { value: new THREE.Color("#9ab") } };
    const dome = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 20), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: "varying float h;varying vec3 vd;void main(){vd=normalize(position);h=vd.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 top,low,lit,shade;uniform float cov;varying float h;varying vec3 vd;float H(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*N(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}void main(){vec3 c=mix(low,top,pow(clamp(h*1.7,0.,1.),.62));if(h>.01){vec2 p=vd.xz/(h+.2)*1.9+vec2(4.3,1.7);float d=F(p),e=F(p+vec2(.22,-.16)),t=1.-cov*.82;float a=smoothstep(t-.2,t+.16,d+.1)*smoothstep(.01,.2,h);c=mix(c,mix(lit,shade,smoothstep(-.12,.2,d-e+.35*(d-t))),a*.9);}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}" }));
    dome.renderOrder = -10; dome.frustumCulled = false; g.add(dome);
    const p = []; for (let i = 0; i < 520; i++) { const a = rnd() * 6.283, y = 0.06 + rnd() * 0.94, r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r * 480, y * 480, Math.sin(a) * r * 480); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: "#dfe8ff", size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false })); stars.renderOrder = -9; stars.frustumCulled = false; g.add(stars);
    const ph = (((Date.now() / 864e5 - 10962.76) / 29.530588) % 1 + 1) % 1; // 0 new, 0.5 full
    const tex = canvasTex(128, 128, (c) => { const im = c.createImageData(128, 128), a = ph * 6.28318; for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const nx = (x - 63.5) / 60, ny = (y - 63.5) / 60, q = nx * nx + ny * ny, i = (y * 128 + x) * 4; if (q > 1) continue; const nz = Math.sqrt(1 - q), l = Math.max(0, nx * Math.sin(a) - nz * Math.cos(a)), v = Math.min(1, 0.1 + 1.5 * l) * (0.96 + 0.04 * Math.sin(nx * 5) * Math.cos(ny * 4)); im.data.set([250 * v, 246 * v, 232 * v, 255 * Math.min(1, (1 - q) * 18)], i); } c.putImageData(im, 0, 0); }, 1);
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, toneMapped: false })), glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glow, color: "#9fb6e6", transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    for (const [o, sc] of [[glow, 95], [moon, 15]]) { o.position.set(296, 136, -352); o.scale.setScalar(sc); o.renderOrder = -8; g.add(o); }
    dome.onBeforeRender = (r, sc, cam) => { g.position.copy(cam.position); g.updateMatrixWorld(); };
    this._sky = { u, dome, stars, moon, glow, full: 1 - Math.abs(ph - 0.5) * 2, g }; G.add(g);
  }
  /* outside lights: roof floods, bed spots, seasonal strings. On from sunset to sunrise. */
  _lighting(L, G) {
    this._ext = null; if (!L) return;
    const X = (x) => this.X(x), Z = (y) => this.Z(y), K = this._kit, M = this._mats, col = L.color || "#ffa24a", E = { k: 0, to: 0, lamps: [], halos: [], lens: new THREE.MeshBasicMaterial({ color: "#4a4540", toneMapped: false }), seasons: [] };
    const halo = (x, y, z, s, o, c = col) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glow, color: c, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false })); h.position.set(x, y, z); h.scale.setScalar(s); G.add(h); E.halos.push([h, o]); };
    K.at(0, 0, 0);
    for (const [x, y, z, ax, ay, az, k = 1, fill] of L.floods || []) {
      const l = new THREE.SpotLight(col, 0, 44, 1.25, 0.9, 1.15); l.position.set(X(x), z + 0.35, Z(y)); l.target.position.set(X(ax), az, Z(ay)); G.add(l, l.target); E.lamps.push([l, 125 * k]);
      if (fill) continue;
      K.box(0.5, 0.3, 0.35, X(x), z, Z(y), M.iron, 0.05); K.put(new THREE.CircleGeometry(0.2, 14), E.lens, X(x), z + 0.32, Z(y), -Math.PI / 2); halo(X(x), z + 0.7, Z(y) - 0.2, 3.4 * Math.sqrt(k), 0.8);
    }
    for (const [x, y, k = 1] of L.spots || []) {
      const g = this._ground(x, y), l = new THREE.PointLight(col, 0, 17, 1.35); l.position.set(X(x), g + 1.6, Z(y) - 0.35); G.add(l); E.lamps.push([l, 24 * k]);
      K.cyl(0.05, 0.05, 0.8, X(x), g, Z(y), M.iron, 6); K.ball(0.17, X(x), g + 0.95, Z(y), E.lens, 1.2, 10); K.cyl(0.24, 0.2, 0.08, X(x), g + 1.14, Z(y), M.iron, 12); halo(X(x), g + 1, Z(y) + 0.1, 2.6, 0.75);
    }
    if (L.porch) { const [x, y, z, k = 1] = L.porch, l = new THREE.PointLight(L.porchColor || col, 0, 30, 1.2); l.position.set(X(x), z, Z(y)); G.add(l); E.lamps.push([l, 13 * k]); E.porch = l; E.porchBase = new THREE.Color(L.porchColor || col); }
    K.flush(G);
    for (const s of L.seasons || []) {
      const g = new THREE.Group(), pts = []; g.visible = false;
      for (const w of s.wreaths || []) { const [x, y, z, r] = w; K.at(X(x), z, Z(y)); for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283, q = new THREE.IcosahedronGeometry(r * 0.26, 0); K.put(q, i % 2 ? "#2f5a33" : "#24482a", Math.cos(a) * r, Math.sin(a) * r, 0, a, a); } K.box(r * 0.5, r * 0.34, 0.14, 0, -r * 1.12, 0.14, "#b3202a", 0.05); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; pts.push([X(x) + Math.cos(a) * r, z + Math.sin(a) * r, Z(y) + r * 0.26, "#ffe2a8"]); } }
      K.flush(g);
      const cs = s.colors || ["#ffd9a0"]; let n = 0;
      for (const line of s.strings || []) for (let i = 0; i + 5 < line.length; i += 3) { const a = line.slice(i, i + 3), b = line.slice(i + 3, i + 6), d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), c = Math.max(1, Math.round(d / (s.gap || 0.5))); for (let q = 0; q < c; q++) { const t = q / c; pts.push([X(lerp(a[0], b[0], t)), lerp(a[2], b[2], t) - Math.sin(t * Math.PI * Math.max(1, Math.round(d / 4))) ** 2 * 0.12, Z(lerp(a[1], b[1], t)), cs[n++ % cs.length]]); } }
      if (pts.length) { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 6, 5), new THREE.MeshBasicMaterial({ toneMapped: false }), pts.length), m = new THREE.Matrix4(); pts.forEach((p, i) => im.setMatrixAt(i, m.makeTranslation(p[0], p[1], p[2]))); im.frustumCulled = false; g.add(im);
        const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(pts.flatMap((p) => p.slice(0, 3)), 3)); pg.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(pts.length * 3), 3));
        const gl = new THREE.Points(pg, new THREE.PointsMaterial({ map: this._glow, size: 1.15, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 })); gl.frustumCulled = false; g.add(gl);
        E.seasons.push({ s, g, im, gl, cols: pts.map((p) => new THREE.Color(p[3])) }); } else E.seasons.push({ s, g });
      G.add(g);
    }
    this._ext = E; this._extSet(0);
  }
  _extSet(k, t = 0) {
    const E = this._ext; if (!E) return; E.k = k; const e = k * k * (3 - 2 * k);
    for (const [l, m] of E.lamps) { l.intensity = m * e; l.visible = e > 0.001; } for (const [h, o] of E.halos) h.material.opacity = o * e;
    E.lens.color.set("#4a4540").lerp(new THREE.Color("#ffe3b8"), e);
    const c = new THREE.Color(), off = new THREE.Color("#3a3a3a");
    for (const q of E.seasons) if (q.g.visible && q.im) { const a = q.gl.geometry.attributes.color; q.cols.forEach((b, i) => { const w = e * (0.72 + 0.28 * Math.sin(t * 1.6 + i * 2.1)); q.im.setColorAt(i, c.copy(off).lerp(b, e).multiplyScalar(e > 0.5 ? 0.75 + 0.5 * w : 1)); a.setXYZ(i, b.r * w, b.g * w, b.b * w); }); q.im.instanceColor.needsUpdate = true; a.needsUpdate = true; }
    this._dirty = Math.max(this._dirty || 0, 2);
  }
  /* floodlights in the yard. They are worked out inside the tree and ground colors, so eight of them cost no more than one. */
  _yardLights(list, G) {
    this._strands = []; const K = this._kit, U = this._yu; let i = 0; K.at(0, 0, 0);
    const beam = canvasTex(64, 128, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = 1 - y / h, half = 0.06 + t * 0.44, d = Math.abs(x / w - 0.5) / half, a = d < 1 ? (1 - d * d) ** 2 * (1 - t) ** 1.7 : 0; im.data.set([255, 255, 255, 255 * a], (y * w + x) * 4); } g.putImageData(im, 0, 0); }, 1);
    for (const { entity, at } of list) {
      const q = { entity, ids: [], lens: new THREE.MeshBasicMaterial({ color: "#333", toneMapped: false }), halo: new THREE.SpriteMaterial({ map: this._glow, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false }), beam: new THREE.SpriteMaterial({ map: beam, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false }) };
      for (const [x, y] of at) {
        const g = this._ground(x, y), px = this.X(x), pz = this.Z(y); U.yP.value[i].set(px, g + 0.9, pz); q.ids.push(i++);
        K.cyl(0.05, 0.05, 0.6, px, g, pz, this._mats.iron, 6); K.put(new THREE.BoxGeometry(0.95, 0.62, 0.3), this._mats.iron, px, g + 0.85, pz, -0.7); K.put(new THREE.PlaneGeometry(0.8, 0.48), q.lens, px, g + 0.95, pz - 0.17, Math.PI - 0.7);
        for (const [m, w, h, cy] of [[q.halo, 5, 5, 0.5], [q.beam, 15, 30, 0]]) { const o = new THREE.Sprite(m); o.center.set(0.5, cy); o.scale.set(w, h, 1); o.position.set(px, g + 0.9, pz - 0.2); o.raycast = () => {}; G.add(o); }
        const hit = new THREE.Mesh(new THREE.SphereGeometry(3, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(px, g + 1, pz); hit.userData = { strand: entity, keep: 1 }; G.add(hit); this._pick.push(hit);
      }
      this._strands.push(q);
    }
    K.flush(G);
  }
  _yardSync() {
    const U = this._yu; if (!U || !this._hass) return; const day = smooth((this._sunNow().el + 6) / 14), k = lerp(1, 0.012, day); let any = 0;
    for (const q of this._strands) {
      const s = this._hass.states[q.entity], on = s?.state === "on", b = on ? 0.25 + 0.75 * (s.attributes.brightness ?? 255) / 255 : 0, c = on ? this._color(s) : new THREE.Color(0, 0, 0); if (on) any = 1;
      // Deep blue looks far brighter to the eye than on a screen, so it is lifted a little.
      const l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b, v = c.clone().multiplyScalar(1 + 1.2 * Math.max(0, 0.35 - l)).lerp(new THREE.Color(1, 1, 1), 0.05);
      for (const i of q.ids) U.yC.value[i].copy(v).multiplyScalar(4.4 * b);
      q.lens.color.set("#2c2c2e"); if (on) q.lens.color.copy(c).lerp(new THREE.Color("#fff"), 0.55); q.halo.color.copy(c); q.halo.opacity = on ? 0.9 * lerp(1, 0.3, day) * b : 0; q.beam.color.copy(v); q.beam.opacity = on ? 0.2 * b * (1 - day) : 0;
    }
    U.yOn.value = any * k;
  }
  /* the sky, blurred into a small picture that the windows can reflect */
  _reflect() {
    if (!this._glass || !this._sky || !this._isOut()) return; const el = this._sunNow().el, key = `${Math.round(el / (Math.abs(el) < 12 ? 2 : 6))}|${this._sky.u.cov.value}`; if (key === this._skyKey) return; this._skyKey = key;
    const sc = new THREE.Scene(), g = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: this._sky.u.low.value.clone().multiplyScalar(0.28) })), d = new THREE.Mesh(this._sky.dome.geometry, this._sky.dome.material); g.rotation.x = -Math.PI / 2; g.position.y = -4; sc.add(d, g);
    const pm = new THREE.PMREMGenerator(this._r), t = pm.fromScene(sc, 0, 1, 900); pm.dispose(); this._skyEnv?.dispose(); this._skyEnv = t; g.geometry.dispose(); g.material.dispose();
    for (const m of this._glass) { m.envMap = t.texture; if (!m.emissiveMap) m.envMapIntensity = 1; m.needsUpdate = true; }
  }
  /* what time of day the outside view shows: the real sun, or a preview */
  _sunNow() {
    const real = window.ev9Look.sun(this._hass);
    return this._peek === "night" ? { el: -20, az: 250, down: true } : this._peek === "day" ? { el: 38, az: 200, down: false } : real;
  }
  _extSync() {
    const E = this._ext; if (!E) return;
    const id = this._house.exterior.lighting.entity, now = new Date(), md = String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    E.to = (id && !this._peek && this._hass?.states[id] ? this._hass.states[id].state === "on" : this._sunNow().down) ? 1 : 0;
    let tint = null; for (const q of E.seasons) { const { from, to } = q.s, on = from <= to ? md >= from && md <= to : md >= from || md <= to; if (q.g.visible !== on) { q.g.visible = on; E.k = -1; } if (on && q.s.porch) tint = q.s.porch; }
    if (E.porch) E.porch.color.copy(tint ? new THREE.Color(tint) : E.porchBase);
    if (E.k < 0 || !this._isOut() || !E.ready) { E.ready = 1; this._extSet(E.to); }
  }
  _ground(x, y) {
    const t = this._house.exterior?.terrain; if (!t) return 0;
    const up = t.rise ? t.rise.h * smooth((t.rise.y0 - y) / (t.rise.y0 - t.rise.y1)) : 0;
    return lerp(t.high, t.low, smooth((t.y0 - y) / (t.y0 - t.y1)) * smooth((x - t.x0) / (t.x1 - t.x0))) + up;
  }

  /* ---------- the car ---------- */
  _car() {
    const c = this._house.car; if (!c) return; const root = this._cars = new THREE.Group(), gy = (x, y) => this._ground(x, y) + 0.12; this._scene.add(root);
    const place = (o) => { const q = buildCar(o, this._glow); q.g.position.set(this.X(o.at[0]), gy(...o.at), this.Z(o.at[1])); q.g.rotation.y = o.turn || 0; q.g.traverse((m) => { if (m.isMesh && !m.userData.soft) m.castShadow = m.receiveShadow = true; }); (this._glass ||= []).push(...q.shiny);
      if (this._dark) q.g.add(underCar(q.m.L, q.m.W, this._dark));
      root.add(q.g); return q; };
    const ev = this._ev = place({ model: "ev9", ...c }), L = ev.m.L, W = ev.m.W, g = this._carG = ev.g; this._gy = gy(...c.at);
    this._others = (this._house.cars || []).map((o) => ({ ...place(o), entity: o.entity }));
    const hit = new THREE.Mesh(new THREE.BoxGeometry(L, 6, W), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 3; hit.userData = { car: 1 }; g.add(hit); this._pick.push(hit);
    const q = this._house.charger;
    if (q) {
      const p = new THREE.Vector3(ev.m.port[0], ev.m.port[1], -W / 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), c.turn || 0).add(g.position);
      this._evc = buildCharging({ car: ev, plug: p.toArray(), wall: [this.X(q.wall[0]), q.wall[2] + this._gy, this.Z(q.wall[1])], door: [this.X(q.door[0]), this.Z(q.door[1])], ground: this._gy, inside: this._gy }); root.add(this._evc.out, this._evc.idle, this._evc.box);
    }
    // seen with a floor plan, the cars need a piece of driveway to stand on
    const d = this._house.exterior?.paths?.[0]?.r; if (d) { this._pad = new THREE.Mesh(new THREE.PlaneGeometry(d[2] - d[0], d[3] - d[1]), new THREE.MeshStandardMaterial({ color: "#6b6a67", roughness: 0.95 })); this._pad.rotation.x = -Math.PI / 2; this._pad.position.set(this.X((d[0] + d[2]) / 2), this._gy - 0.04, this.Z((d[1] + d[3]) / 2)); this._pad.receiveShadow = true; root.add(this._pad); }
    const t = this._tag = document.createElement("div"); t.className = "cartag"; t.hidden = true; this._q("ha-card").append(t);
  }
  /* What the car and the wall charger say. The charger answers faster, so it wins when it is connected. */
  _evse() {
    const e = window.ev9Look.charge(this._hass);
    return this._tryc ? { ...e, on: true, plug: true, pct: e.pct ?? 72, kw: 9.1, left: 95, miles: null } : e;
  }
  /* ---------- live data ---------- */
  _lightsIn(area) {
    const h = this._hass; if (!area) return [];
    const skip = new Set(this._config.hide || []);
    return Object.values(h.entities).filter((e) => e.entity_id.startsWith("light.") && !e.hidden && !skip.has(e.entity_id) && h.states[e.entity_id] && !h.states[e.entity_id].attributes.is_hue_group && (e.area_id || h.devices[e.device_id]?.area_id) === area).map((e) => e.entity_id);
  }
  _name(id) { return (this._hass.states[id]?.attributes.friendly_name || id).trim(); }
  _color(s) { const c = s.attributes.rgb_color || [255, 214, 160]; return new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255).convertSRGBToLinear(); }
  _sync(force) {
    const h = this._hass, H = this._house;
    // Most updates have nothing to do with this picture, so compare only what is drawn here.
    const count = Object.keys(h.states).length;
    if (!this._watch || this._ents !== h.entities || this._count !== count) { this._watch = Object.keys(h.states).filter((id) => /^(light|media_player|lock|device_tracker|weather|climate)\./.test(id) || /motion|occupancy|ev_battery|ev_charg|estimated_charge/.test(id) || h.entities[id]?.platform === "chargepoint"); this._count = count; this._ents = h.entities; force = true; }
    const sun = window.ev9Look.sun(h), sky = Math.round(sun.el * 2) + "/" + Math.round(sun.az / 2);
    if (!force && this._seen && sky === this._skyWas && this._watch.every((id) => h.states[id] === this._seen[id])) return;
    this._skyWas = sky; this._seen = {}; let sig = sky; for (const id of this._watch) { const q = this._seen[id] = h.states[id]; if (!q) continue; const t = q.attributes; sig += id + q.state + (id.startsWith("light.") ? `${t.brightness}${t.rgb_color}${t.effect || ""}` : id.startsWith("weather.") ? t.wind_speed : "") + ";"; }
    if (sig === this._sig && !force) return;
    this._sig = sig;
    for (const r of Object.values(this._rooms)) {
      const ids = this._lightsIn(r.area); r.ids = ids; r.on = 0; r.bri = 0; r.lx = r.ly = r.lk = 0; r.col = new THREE.Color(0, 0, 0);
      const at = H.floors.find((f) => f.id === r.fid).lights || {};
      ids.forEach((id, i) => {
        if (this._lite || !this._groups[r.fid].userData.built) { const s = h.states[id]; if (s.state === "on") { r.on++; r.bri += (s.attributes.brightness ?? 255) / 255; r.col.add(this._color(s)); } return; }
        if (this._bulbs[id] && this._bulbs[id].room !== r.id) this._forget(id);
        if (!this._bulbs[id]) this._bulb(id, r, at[id], i);
        const s = h.states[id], b = this._bulbs[id], on = s.state === "on", k = on ? (s.attributes.brightness ?? 255) / 255 : 0, c = this._color(s);
        b.on = on;
        b.ball.material.color.set(on ? "#fff" : s.state === "unavailable" ? "#4a3030" : "#77797d"); if (on) b.ball.material.color.copy(c).lerp(new THREE.Color("#fff"), 0.45);
        b.halo.material.color.copy(c); b.halo.material.opacity = on ? 0.22 + 0.3 * k : 0; b.halo.scale.setScalar(b.kind === "can" ? 2 + 1.6 * k : 2.6 + 2.4 * k);
        b.shade.emissive.copy(on ? c : new THREE.Color(0, 0, 0)); b.shade.emissiveIntensity = on ? 0.55 + 0.8 * k : 0;
        b.pool.material.color.copy(c); b.pool.material.opacity = on && b.kind === "can" ? 0.08 + 0.16 * k : 0; b.pool.scale.setScalar(7 + 4 * k);
        if (on) { r.lx = (r.lx || 0) + b.p[0] * k; r.ly = (r.ly || 0) + b.p[1] * k; r.lk = (r.lk || 0) + k; }
        if (on) { r.on++; r.bri += k; r.col.add(c); }
      });
      if (r.on) r.col.multiplyScalar(1 / r.on);
      if (r.lamp) { if (r.lk > 0.01) r.lamp.position.set(lerp(this.X(r.lx / r.lk), r.c.x, 0.25), 4.7, lerp(this.Z(r.ly / r.lk), r.c.z, 0.25)); r.lamp.color.copy(r.col); r.lamp.intensity = r.on ? 14 + 26 * Math.min(1, r.bri / Math.max(2, r.ids.length)) : 0; }
    }
    for (const p of this._panes) { const r = this._rooms[p.room]; p.pane.emissiveIntensity = r?.on ? 1.5 : 0; if (r?.on) p.pane.emissive.copy(r.col).lerp(new THREE.Color("#ffcf8a"), 0.35); }
    for (const t of this._screens || []) { const s = h.states[t.entity]?.state, on = s && !["off", "unavailable", "standby", "unknown"].includes(s); t.m.material.emissiveIntensity = on ? 1.3 : 0; }
    this._motion = Object.values(h.states).filter((s) => s.entity_id.startsWith("binary_sensor.") && s.attributes.device_class === "motion" && s.state === "on");
    this._carSync(); this._light(); this._chrome(); this._sheet(); this._shade(); this._dirty = Math.max(this._dirty || 0, 1);
  }
  // Shadows are the most expensive part, so they are redrawn only when something that casts or lights them moves.
  _shade() {
    const p = this._sun.position, key = this._isOut() ? `${this._view}|${this._carHome}|${Math.round(p.x / 3)},${Math.round(p.y / 3)},${Math.round(p.z / 3)}` : `${this._view}|${this._carHome}|${Object.values(this._rooms).map((r) => (r.fid === this._view && r.on ? `${Math.round(r.lamp?.position.x)},${Math.round(r.lamp?.position.z)}` : "")).join()}`;
    if (key !== this._shKey) { this._shKey = key; this._r.shadowMap.needsUpdate = true; }
  }
  _forget(id) { const b = this._bulbs[id]; for (const o of [b.fix, b.ball, b.hit, b.halo, b.pool]) o.removeFromParent(); this._pick = this._pick.filter((o) => o !== b.hit); delete this._bulbs[id]; }
  _kia(domain, key) { const e = Object.values(this._hass.entities).find((x) => x.platform === "kia_uvo" && x.translation_key === key && x.entity_id.startsWith(domain + ".")); return e && this._hass.states[e.entity_id]; }
  // Same neon color as the car's own page.
  _carSync() {
    if (!this._carG) return;
    const home = this._kia("device_tracker", "location")?.state, e = this._es = this._evse(), was = this._charging;
    this._carHome = home === undefined || home === "home" || !!this._tryc; this._carG.visible = this._carHome; this._charging = e.on && this._carHome; this._warm = e.climate;
    for (const o of this._others) if (o.entity) { const st = this._hass.states[o.entity]?.state; o.g.visible = st === undefined || ["home", "on", "unknown", "unavailable"].includes(st); }
    const q = this._evc; 
    if (q) {
      const plug = e.plug && this._carHome, col = new THREE.Color(this._charging ? this._house.charger.color || "#2cf5a0" : "#8fc7ff"); q.out.visible = plug; q.idle.visible = !plug;
      q.U.col.value.copy(col); q.U.a.value = this._charging ? 1 : 0.38; q.U.run.value = this._charging ? 1 : 0; q.U.pct.value = Math.min(1, Math.max(0.01, (e.pct ?? 50) / 100)); q.led.color.set(this._charging ? col : plug ? "#8fc7ff" : "#3f5a74"); this._ev.U.cC.value.copy(col); this._ev.U.cA.value = this._charging ? 1 : 0;
      this._tag.innerHTML = window.ev9Look.chargeText({ ...e, plug }); this._tag.style.setProperty("--e", "#" + col.getHexString());
    }
    if (was !== this._charging) this._dirty = 2;
  }
  _light() {
    const now = this._sunNow(), el = now.el, az = (now.az * Math.PI) / 180; this._extSync();
    const day = smooth((el + 6) / 16), gold = Math.exp(-(((el - 1) / (el < 1 ? 4.5 : 7)) ** 2));
    const inside = !this._isOut();
    // The front of the house faces +z. "facing" is the compass direction of the front.
    const face = ((this._house.facing ?? 180) * Math.PI) / 180, a = az - face;
    this._sun.position.set(-Math.sin(a) * 90, Math.max(14, Math.sin((el * Math.PI) / 180) * 110), Math.cos(a) * 90 + 20);
    this._sun.color.set("#8fa8d8").lerp(new THREE.Color("#fff4e2"), day).lerp(new THREE.Color("#ff9a55"), gold); this._sun.intensity = inside ? 0.7 + 0.55 * day : 0.42 + 3.1 * day;
    // Rain clouds take the edge off the sun: softer light, fainter shadows, a grayer sky and a little haze.
    const sky = Object.values(this._hass?.states || {}).find((q) => q.entity_id.startsWith("weather."))?.state, gray = inside ? 0 : { rainy: 0.8, pouring: 1, "lightning-rainy": 1, lightning: 0.9, hail: 0.9, snowy: 0.75, "snowy-rainy": 0.85, fog: 0.8, cloudy: 0.55 }[sky] || 0; this._sun.intensity *= 1 - 0.62 * gray * day;
    if (inside) { this._sun.position.set(-46, 88, 40); this._sun.color.set("#dbe4f5").lerp(new THREE.Color("#fff3e0"), day); this._sun.intensity = 0.8 + 0.5 * day; }
    const cam = this._sun.shadow.camera, R = inside ? 46 : 78; if (cam.right !== R) { cam.left = cam.bottom = -R; cam.right = cam.top = R; cam.near = 1; cam.far = 260; cam.updateProjectionMatrix(); }
    this._sun.castShadow = this._view !== "all"; this._sun.shadow.intensity = inside ? 0.75 : (0.35 + 0.6 * day) * (1 - 0.6 * gray * day);
    for (const r of Object.values(this._rooms)) if (r.lamp) r.lamp.castShadow = this._lv.lamp > 0 && this._view === r.fid;
    this._scene.environmentIntensity = inside ? 0.3 + 0.08 * day : 0.05 + 0.29 * day;
    this._hemi.intensity = inside ? 0.45 + 0.1 * day : 0.34 + (0.2 + 0.75 * gray) * day; this._hemi.color.set(inside ? "#a9b6cc" : "#6f86ad").lerp(new THREE.Color("#eaf3ff"), day);
    const low = new THREE.Color("#1d2f5c").lerp(new THREE.Color("#c4dcef"), day).lerp(new THREE.Color("#f3a56c"), gold * 0.7), top = new THREE.Color("#050b1f").lerp(new THREE.Color("#5d9bd8"), day).lerp(new THREE.Color("#46608f"), gold * 0.5); low.lerp(new THREE.Color("#a9b4bd"), 0.75 * gray * day); top.lerp(new THREE.Color("#7c8a98"), 0.8 * gray * day);
    const k = this._fk || 1; this._scene.background = inside ? new THREE.Color("#14171c") : low; this._scene.fog = inside ? null : new THREE.Fog(low.clone().multiplyScalar(lerp(0.3, 1, day)), 150 * k * (this._mist = 1 - 0.25 * gray), 390 * k * this._mist);
    if (this._sky) { this._sky.u.top.value.copy(top); this._sky.u.low.value.copy(low); const n = smooth((-el - 3) / 9); this._sky.stars.material.opacity = 0.9 * n; this._sky.moon.material.opacity = smooth((4 - el) / 8); this._sky.glow.material.opacity = 0.5 * n * this._sky.full;
      const w = Object.values(this._hass?.states || {}).find((q) => q.entity_id.startsWith("weather."))?.state, cov = { sunny: 0.28, "clear-night": 0.2, partlycloudy: 0.52, windy: 0.4, cloudy: 0.82, fog: 0.9, rainy: 0.88, pouring: 0.95, lightning: 0.9, "lightning-rainy": 0.95, snowy: 0.88, "snowy-rainy": 0.9, hail: 0.9, "windy-variant": 0.6 }[w] ?? 0.32, u = this._sky.u, dull = smooth((cov - 0.6) / 0.3);
      u.cov.value = cov; u.lit.value.set("#26304c").lerp(new THREE.Color("#ffffff"), day).lerp(new THREE.Color("#ffb98a"), gold * 0.75).multiplyScalar(1 - 0.22 * dull); u.shade.value.set("#10172b").lerp(new THREE.Color("#a9bccd"), day).lerp(new THREE.Color("#8d6f86"), gold * 0.6).multiplyScalar(1 - 0.2 * dull);
      this._sky.stars.material.opacity *= 1 - 0.75 * cov; this._sky.moon.material.opacity *= 1 - 0.7 * dull; this._reflect(); }
    this._weatherSync(inside);
    this._yardSync();
    if (this._ev) { const open = this._hass && this._kia("lock", "door_lock")?.state === "unlocked", q = inside ? 0.12 : lerp(0.42, 0.08, day); this._ev.paint.emissiveIntensity = open ? 1.7 : this._charging ? 0.8 : q; for (const o of this._others) o.paint.emissiveIntensity = q * 0.7; for (const o of [this._ev, ...this._others]) for (const m of o.shiny) m.envMapIntensity = inside ? 2.4 : lerp(0.55, 1.15, day); }
  }
  // Wet concrete and roof while it rains, and the falling rain itself on the outside views of the live page.
  _weatherSync(inside) {
    const w = Object.values(this._hass?.states || {}).find((q) => q.entity_id.startsWith("weather."))?.state, wet = /rain|pouring|hail/.test(w || "");
    if (wet !== this._wetNow) { this._wetNow = wet; const done = new Set(); this._scene.traverse((o) => { for (const m of [o.material].flat()) if (m?.userData.wet && !done.has(m)) { done.add(m); const u = m.userData; u.dry ||= { r: m.roughness, c: m.color.clone() }; m.roughness = wet ? u.wet : u.dry.r; m.color.copy(u.dry.c).multiplyScalar(wet ? 0.5 : 1); } }); }
    if (this._lite || !window.ev9Look?.weather) return;
    if (!this._falls && !inside && w) { this._falls = window.ev9Look.weather(this._r.domElement.parentNode); this._falls.c.style.zIndex = "auto"; this._r.domElement.after(this._falls.c); } this._falls?.set(inside ? "" : w);
  }
  _chrome() {
    const h = this._hass, chips = [];
    const pct = this._kia("sensor", "ev_battery_percentage"), lock = this._kia("lock", "door_lock");
    if (pct && this._config.car_path) chips.push(`<button class="chip ${this._charging ? "live" : lock?.state === "unlocked" ? "warn" : "ev"}" style="--n1:#5b9dff" data-a="car">EV9 ${Math.round(+pct.state) || "–"}%${this._charging ? ", charging" : lock?.state === "unlocked" ? ", unlocked" : ""}</button>`);
    if (this._motion.length) chips.push(`<button class="chip" data-a="more" data-v="${esc(this._motion[0].entity_id)}">Motion: ${esc((h.areas[h.entities[this._motion[0].entity_id]?.area_id || h.devices[h.entities[this._motion[0].entity_id]?.device_id]?.area_id]?.name) || "somewhere")}</button>`);
    this._html(".chips", chips.join(""));
    const ids = this._viewLights(), on = ids.filter((id) => h.states[id]?.state === "on").length;
    const yard = (this._strands || []).map((q) => q.entity).filter((id) => h.states[id] && h.states[id].state !== "unavailable"), lit = yard.some((id) => h.states[id].state === "on");
    if (this._view === "back" && yard.length) this._html(".left", `<button class="quiet" data-a="yard">${lit ? "Turn off the floodlights" : "Turn on the floodlights"}</button>`);
    else this._html(".left", this._edit ? `<button class="quiet">Drag each light to its spot</button>` : on ? `<button class="quiet" data-a="alloff">${on} light${on > 1 ? "s" : ""} on. Turn off</button>` : `<button class="quiet" disabled>All lights off</button>`);
    const canEdit = h.user?.is_admin && !(this._isOut() || this._view === "all");
    if (this._isOut() && this._ext) { const tr = this._view === "drive" && this._evc && (this._tryc || !this._es?.plug) ? `<button class="quiet" data-a="tryc">${this._tryc ? "End preview" : "Preview charging"}</button>` : ""; this._html(".right", `${tr}<button class="quiet" data-a="peek">${this._peek ? "Back to live" : this._sunNow().down ? "See by day" : "See at night"}</button><button class="quiet wide" data-a="detail">Detail: ${mem.get("detail") || "auto"}</button>`); return; }
    this._html(".right", canEdit ? `<button class="quiet" data-a="edit">${this._edit ? "Done" : "Move lights"}</button>` : "");
  }
  _html(sel, html) { const el = this._q(sel); if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
  _viewLights() { const all = (this._isOut() || this._view === "all"); return Object.values(this._rooms).filter((r) => all || r.fid === this._view).flatMap((r) => r.ids || []); }

  /* ---------- room panel ---------- */
  _sheet() {
    const el = this._q(".sheet"), r = this._rooms[this._sel];
    if (!r) { el.hidden = true; return; }
    el.hidden = false;
    if (this._dimming) return;
    const h = this._hass, ids = r.ids || [], on = r.on;
    const b = on ? Math.round((r.bri / on) * 100) : 0;
    const colorful = ids.some((id) => (h.states[id].attributes.supported_color_modes || []).some((m) => ["xy", "hs", "rgb", "rgbw", "rgbww"].includes(m)));
    const sw = [["warm", "#ffb869"], ["soft", "#ffe3bd"], ["bright", "#f1f6ff"], ...(colorful ? [["red", "#ff3b30"], ["blue", "#2f7bff"], ["purple", "#a24bff"], ["green", "#35c26b"]] : [])];
    this._html(".sheet", `<header><h2>${esc(r.name)}<small>${ids.length ? (on ? `${on} of ${ids.length} light${ids.length > 1 ? "s" : ""} on` : "Lights off") : "No lights connected here yet"}</small></h2>${ids.length ? `<button class="go" data-a="room">${on ? "Turn off" : "Turn on"}</button>` : ""}<button class="x" data-a="close" aria-label="Close">×</button></header>
      <div class="err" role="alert">${esc(this._err || "")}</div>
      ${ids.length ? `<label><span style="font-size:14px;color:#a9afb5">Brightness</span><input id="dim" type="range" min="1" max="100" value="${b || 60}"></label><div class="sw">${sw.map(([n, c]) => `<button data-a="tone" data-v="${n}" aria-label="${n}" style="background:${c}"></button>`).join("")}</div>
      <div class="lamps">${ids.map((id) => { const s = h.states[id], c = s.attributes.rgb_color; return `<button data-a="lamp" data-v="${esc(id)}" aria-pressed="${s.state === "on"}"><i style="${s.state === "on" ? `background:rgb(${c || "255,214,160"})` : ""}"></i>${esc(this._name(id))}</button>`; }).join("")}</div>` : ""}`);
  }
  async _call(service, ids, data = {}) {
    this._err = "";
    try { await this._hass.callService("light", service, { entity_id: ids, ...data }); } catch (e) { this._err = `That didn't work: ${e?.message || "unknown error"}`; this._sheet(); }
  }
  _dim(v) {
    this._dimming = true; clearTimeout(this._dt); const r = this._rooms[this._sel];
    this._dt = setTimeout(() => { const on = r.ids.filter((id) => this._hass.states[id].state === "on"); this._call("turn_on", on.length ? on : r.ids, { brightness_pct: v }); setTimeout(() => { this._dimming = false; this._sheet(); }, 900); }, 250);
  }
  _act(a, v) {
    if (!this._scene) { this._wake(); if (!this._scene) return; }
    const r = this._rooms[this._sel];
    if (a === "view") { this._view = v; this._peek = null; if (this._tryc) { this._tryc = false; this._carSync(); } this._sel = null; this._edit = false; this._applyView(); }
    else if (a === "close") { this._sel = null; this._sheet(); }
    else if (a === "room") this._call(r.on ? "turn_off" : "turn_on", r.ids);
    else if (a === "lamp") this._call("toggle", [v]);
    else if (a === "tone") {
      const kelvin = { warm: 2200, soft: 2900, bright: 4800 }[v], rgb = { red: [255, 40, 30], blue: [30, 90, 255], purple: [160, 50, 255], green: [40, 220, 100] }[v];
      const can = (id, k) => (this._hass.states[id].attributes.supported_color_modes || []).some((m) => (k ? m === "color_temp" : ["xy", "hs", "rgb", "rgbw", "rgbww"].includes(m)));
      const ids = r.ids.filter((id) => can(id, !!kelvin)); if (ids.length) this._call("turn_on", ids, kelvin ? { color_temp_kelvin: kelvin } : { rgb_color: rgb });
    } else if (a === "peek") { this._peek = this._peek ? null : this._sunNow().down ? "day" : "night"; this._light(); this._chrome(); this._r.shadowMap.needsUpdate = true; this._dirty = 2; }
    else if (a === "alloff") this._call("turn_off", this._viewLights().filter((id) => this._hass.states[id].state === "on"));
    else if (a === "car") { history.pushState(null, "", this._config.car_path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }
    else if (a === "more") this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: v } }));
    else if (a === "yard") { const ids = this._strands.map((q) => q.entity).filter((id) => this._hass.states[id] && this._hass.states[id].state !== "unavailable"), lit = ids.filter((id) => this._hass.states[id].state === "on"); this._call(lit.length ? "turn_off" : "turn_on", lit.length ? lit : ids); }
    else if (a === "tryc") { this._tryc = !this._tryc; this._sync(true); }
    else if (a === "detail") { const o = [null, "high", "medium", "light"], v2 = o[(o.indexOf(mem.get("detail")) + 1) % 4]; mem.set("detail", v2); if (!v2) { mem.set("auto", null); mem.set("cut", null); } this._lost = 0; this._eased = false; this._sleep(); this._wake(); }
    else if (a === "edit") { this._edit = !this._edit; this._sel = null; this._sheet(); this._chrome(); this._dirty = 2; }
  }

  /* ---------- camera and picking ---------- */
  _applyView(now) {
    const v = this._view, out = this._isOut(), floors = [...this._house.floors].sort((a, b) => a.level - b.level);
    this._out.visible = out; if (this._ctl) this._ctl.maxPolarAngle = out ? 1.6 : 1.45;
    this._need(v);
    if (this._cars) { // outside they stand on the driveway, with a floor plan they stand beside the garage
      const fl = this._groups[this._house.car.floor]; (out ? this._scene : fl).add(this._cars); this._cars.position.y = out ? 0 : -this._gy; if (this._pad) this._pad.visible = !out;
    }
    floors.forEach((f, i) => { const g = this._groups[f.id]; g.visible = v === "all" || v === f.id; g.userData.to = v === "all" ? (i - (floors.length - 1) / 2) * LV.gap : 0; g.position.y = now || v !== "all" ? g.userData.to : 0; });
    this._r.shadowMap.needsUpdate = true;
    for (const g of Object.values(this._groups)) g.traverse((o) => { if (o.userData.well) o.visible = v !== "all"; });
    this._go(v, now); this._tabs(); this._labelSet();
    if (this._hass) { this._light(); this._chrome(); this._sheet(); }
    this._dirty = 2;
  }
  _go(v, now) {
    if (!this._cam) return;
    const a = this._cam.aspect || 1, w = this._house.views?.[v] || {}, c = a < 0.9 && w.tall ? { ...w, ...w.tall } : w, fit = this._lite ? 1.12 : 1.45, k = a < fit ? Math.min(c.fit || 3, fit / a) : 1;
    if (this._scene.fog) { this._scene.fog.near = 150 * k * (this._mist || 1); this._scene.fog.far = 390 * k * (this._mist || 1); } this._fk = k;
    const at = new THREE.Vector3(...(c.look || [0, 0, 0])), from = new THREE.Vector3(...(c.from || [10, 62, 52]));
    from.sub(at).multiplyScalar(k).add(at);
    if (now) { this._cam.position.copy(from); this._ctl.target.copy(at); this._ctl.update(); this._fly = null; }
    else this._fly = { t: 0, p0: this._cam.position.clone(), p1: from, a0: this._ctl.target.clone(), a1: at };
  }
  _ray(e) { const b = this._r.domElement.getBoundingClientRect(), r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1), this._cam); return r; }
  _hit(e) {
    const seen = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
    const hits = this._ray(e).intersectObjects(this._pick.filter(seen), false);
    return hits.find((h) => h.object.userData.light) && hits[0].distance > hits.find((h) => h.object.userData.light).distance - 12 ? hits.find((h) => h.object.userData.light) : hits[0];
  }
  _tap(e) {
    if (this._lite) { this.dispatchEvent(new CustomEvent("scene-tap", { bubbles: true, composed: true })); return; }
    if (this._edit) return;
    if (this._view === "back") { const id = this._hit(e)?.object.userData.strand; if (id) this._call("toggle", [id]); return; }
    if (this._isOut() && this._hit(e)?.object.userData.car) { if (this._view === "drive") this._act("car"); else this._act("view", this._house.views?.drive ? "drive" : this._house.enter || this._house.floors[0].id); return; }
    if (this._view === "drive") return;
    if (this._view === "outside") { this._act("view", this._house.enter || this._house.floors[0].id); return; }
    const u = this._hit(e)?.object.userData;
    if (!u) { this._sel = null; this._sheet(); return; }
    if (u.light) this._call("toggle", [u.light]);
    else if (u.car) this._act("car"); else if (u.more) this._act("more", u.more);
    else if (u.room) { this._sel = u.room; this._sheet(); }
  }
  _grab(e) { const u = this._hit(e)?.object.userData; if (!u?.light) return; this._drag = this._bulbs[u.light]; this._ctl.enabled = false; this._r.domElement.setPointerCapture(e.pointerId); }
  _move(e) {
    const p = new THREE.Vector3(), g = this._groups[this._view];
    if (this._ray(e).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -(g.position.y + this._drag.p[2])), p)) { this._drag.p[0] = Math.round((p.x + this._cx) * 10) / 10; this._drag.p[1] = Math.round((p.z + this._cy) * 10) / 10; this._place(this._drag); this._dirty = 2; }
  }
  async _drop() {
    const b = this._drag; this._drag = null; this._ctl.enabled = true;
    const path = location.pathname.split("/")[1], url_path = path === "lovelace" ? null : path;
    try {
      const c = await this._hass.callWS({ type: "lovelace/config", url_path });
      const walk = (o) => { if (o?.type === this._config.type && o.house) return o; for (const v of Object.values(o || {})) if (v && typeof v === "object") { const f = walk(v); if (f) return f; } };
      const mine = walk(c), f = mine.house.floors.find((x) => x.id === this._rooms[b.room].fid);
      (f.lights ||= {})[b.id] = b.p; this._house.floors.find((x) => x.id === f.id).lights = f.lights; this._key = JSON.stringify(mine.house);
      await this._hass.callWS({ type: "lovelace/config/save", url_path, config: c });
    } catch (e) { this._html(".left", `<button class="quiet">Could not save: ${esc(e?.message || e)}</button>`); }
  }
  _drawTag() {
    const t = this._tag; if (!t) return; const show = this._isOut() && this._view !== "back" && this._evc?.out.visible; if (t.hidden === show) t.hidden = !show; if (!show) return;
    const v = this._carG.position.clone(); v.y += 8.2; v.project(this._cam); const c = this._r.domElement; const hw = (t._w = t.offsetWidth || t._w || 0) / 2 + 10; t.style.transform = `translate(${Math.min(c.clientWidth - hw, Math.max(hw, ((v.x + 1) / 2) * c.clientWidth))}px,${((1 - v.y) / 2) * c.clientHeight}px) translate(-50%,-100%)`; t.style.opacity = v.z > 1 || Math.abs(v.x) > 1.25 ? 0 : 1;
  }
  _labelSet() {
    const box = this._q(".labels"); box.innerHTML = ""; this._labels = {};
    if (this._isOut()) return;
    for (const r of Object.values(this._rooms)) if ((this._view === "all" ? r.area : r.fid === this._view) && !r.nolabel) { const s = document.createElement("span"); s.textContent = r.name; box.append(s); this._labels[r.id] = s; }
  }
  _drawLabels() {
    const w = this._r.domElement.clientWidth, h = this._r.domElement.clientHeight, v = new THREE.Vector3(), used = [];
    const rooms = Object.entries(this._labels).sort(([a], [b]) => (this._rooms[b].ids?.length || 0) - (this._rooms[a].ids?.length || 0));
    for (const [id, el] of rooms) {
      const r = this._rooms[id]; v.copy(r.c); v.y += this._groups[r.fid].position.y; v.project(this._cam);
      const x = ((v.x + 1) / 2) * w, y = ((1 - v.y) / 2) * h, W = el._w ||= el.offsetWidth;
      const clash = used.some((u) => Math.abs(u[0] - x) < (u[2] + W) / 2 + 4 && Math.abs(u[1] - y) < 34);
      el.style.opacity = clash || v.z > 1 ? 0 : 1; if (!clash) used.push([x, y, W]);
      el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; el.classList.toggle("on", !!r.on);
    }
  }
  _loop() {
    if (this._raf || !this.isConnected || this._still) return;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let last = performance.now();
    const tick = (now) => {
      // Run at full speed only while something moves. Otherwise look in a few times a second, which costs next to nothing.
      if (this._dirty > 0 || this._fly || now - (this._busyAt || 0) < 300) this._raf = requestAnimationFrame(tick); else { this._raf = -1; this._nap = setTimeout(() => { this._raf = requestAnimationFrame(tick); }, this._charging ? 50 : 120); }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!this._scene || !this._ready || document.hidden || this._off) return; // nothing to draw while scrolled away
      // Untouched for a while: let the small movements rest. The first tap brings them back.
      const idle = this._lv.rest > 0 && now - (this._touched || 0) > this._lv.rest;
      if (this._fly) { const f = this._fly; f.t = still ? 1 : Math.min(1, f.t + dt / (f.slow || 1.1)); const k = smooth(f.t); this._cam.position.lerpVectors(f.p0, f.p1, k); this._ctl.target.lerpVectors(f.a0, f.a1, k); if (f.t >= 1) this._fly = null; this._dirty = 2; }
      for (const g of Object.values(this._groups)) if (Math.abs(g.position.y - g.userData.to) > 0.02) { g.position.y = still ? g.userData.to : lerp(g.position.y, g.userData.to, 1 - Math.exp(-dt * 6)); this._r.shadowMap.needsUpdate = true; this._dirty = 2; }
// Charging: light runs along the cable and around the car. Slower on the home page and when nobody is touching the screen.
      if (this._charging && this._evc && !still && this._view !== "back" && (this._isOut() || this._groups[this._house.car.floor].visible) && now - (this._ch || 0) > (idle ? 800 : this._lv.run)) { this._ch = now; this._evc.U.t.value = this._ev.U.cT.value = (now / 1000) % 3600; this._dirty = Math.max(this._dirty, 1); }
      const E = this._ext; if (E && this._isOut()) { if (E.k !== E.to) this._extSet(still ? E.to : E.to > E.k ? Math.min(1, E.k + dt / 2.2) : Math.max(0, E.k - dt / 2.2), now / 1000); }
      // Keep the opening view as a picture, so it can appear at once next time.
      if (this._born && !this._dirty && now - this._born > 3000) { this._born = 0; if (this._view === "outside" && !this._peek && !this._tryc && !this._fly && !this._moved) try { this._r.render(this._scene, this._cam); mem.set("pic", JSON.stringify({ up: !window.ev9Look.sun(this._hass).down, w: innerWidth, src: this._photo(1600, 0.8) })); } catch { /* no room for it */ } }
      this._ctl.update(); if (this._isOut() && this._cam.position.y < 3) this._cam.position.y = 3;
      if (this._dirty > 0) {
        this._dirty--; if (this._fly || !this._charging) this._busyAt = now; this._r.render(this._scene, this._cam); if (!this._isOut()) this._drawLabels(); this._drawTag();
        if (this._poster) { this._poster.remove(); this._poster = null; }
        if (!this._told) { this._told = true; this.dispatchEvent(new CustomEvent("scene-drawn")); }
        // Still struggling after a warm-up: lower the sharpness a step rather than stutter.
        if (dt > 0) { this._drawn++; if (this._drawn > 40 && this._last && now - this._last < 400) { this._avg = lerp(this._avg || 16, now - this._last, 0.05); if (this._avg > 110 && !this._eased) { this._eased = true; const pr = Math.max(1, this._r.getPixelRatio() * 0.72); this._r.setPixelRatio(pr); this._r.setSize(this._w, this._h, false); this._dirty = 1; } } this._last = now; }
      }
    };
    this._raf = requestAnimationFrame(tick); this._tick = tick;
  }
  // Something was touched or changed: skip the wait.
  _kick() { this._busyAt = performance.now(); if (this._raf === -1) { clearTimeout(this._nap); this._raf = requestAnimationFrame(this._tick); } }
}
if (!customElements.get("home-3d-view")) customElements.define("home-3d-view", Home3DView);
