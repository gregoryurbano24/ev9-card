/* Home 3D: a live 3D model of a house for Home Assistant.
 * The house itself comes from the card's settings. No layout is stored in this file. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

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
.chip.live{background:#5fe3c8;color:#0c2a25}.chip.warn{background:#ff8a66;color:#2b0d03}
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
  return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return "#" + c.getHexString(); };
function makeMaterials(colors) {
  const c = { brick: "#8c3d33", mortar: "#a88f84", siding: "#84817d", trim: "#ece9e2", roof: "#474a50", metal: "#2f3236", grass: "#5f8f45", drive: "#b9b5ac", door: "#9fc3c8", shutter: "#26282b", wood: "#b07b45", vinyl: "#a39a90", carpet: "#cfcac2", tile: "#d9d7d2", concrete: "#a5a49f", garage: "#53565b", deck: "#77716a", mulch: "#7a4a35", ...colors };
  const M = (map, extra) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, ...extra });
  const flat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
  const brick = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = c.mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) for (let i = -1; i < 8; i++) { g.fillStyle = shade(c.brick, 0.8 + rnd() * 0.42); g.fillRect(i * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14); }
  }, 5);
  const siding = canvasTex(64, 128, (g, w, h) => {
    for (let r = 0; r < 8; r++) { g.fillStyle = c.siding; g.fillRect(0, r * 16, w, 16); g.fillStyle = shade(c.siding, 0.62); g.fillRect(0, r * 16 + 14, w, 2); }
  }, 5);
  const roof = canvasTex(256, 256, (g, w, h) => {
    for (let r = 0; r < 16; r++) for (let i = 0; i < 16; i++) { g.fillStyle = shade(c.roof, 0.78 + rnd() * 0.42); g.fillRect(i * 16 + (r % 2) * 8, r * 16, 16, 15); }
    g.fillStyle = "#0003"; for (let r = 0; r < 16; r++) g.fillRect(0, r * 16 + 14, w, 2);
  }, 8);
  const wood = canvasTex(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) { let y = -rnd() * 128; while (y < h) { const l = 90 + rnd() * 90; g.fillStyle = shade(c.wood, 0.86 + rnd() * 0.26); g.fillRect(i * 32, y, 31, l - 1); y += l; } }
  }, 6);
  const vinyl = canvasTex(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) { let y = -rnd() * 128; while (y < h) { const l = 90 + rnd() * 90; g.fillStyle = shade(c.vinyl, 0.86 + rnd() * 0.26); g.fillRect(i * 32, y, 31, l - 1); y += l; } }
  }, 6);
  const grass = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = c.grass; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = shade(c.grass, 0.8 + rnd() * 0.4); g.fillRect(rnd() * w, rnd() * h, 2, 3); }
  }, 16);
  return {
    c, brick: M(brick), siding: M(siding), roof: M(roof, { side: THREE.DoubleSide }), wood: M(wood), vinyl: M(vinyl), grass: M(grass),
    trim: flat(c.trim), metal: flat(c.metal, { metalness: 0.3, roughness: 0.6, side: THREE.DoubleSide }), drive: flat(c.drive), door: flat(c.door), shutter: flat(c.shutter),
    carpet: flat(c.carpet), tile: flat(c.tile), concrete: flat(c.concrete), garage: flat(c.garage), deck: flat(c.deck), mulch: flat(c.mulch),
    wall: flat("#eceae6"), cap: flat("#5a5d63"), shrub: flat("#33552f"), leaf: flat("#6f9950"), trunk: flat("#6b5846"), step: flat("#b9b2a8"),
  };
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

class Home3DCard extends HTMLElement {
  static getStubConfig() { return { house: null }; }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._view = "outside"; this._sel = null; this._t = 0; this._motion = [];
    this.shadowRoot.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) this._act(b.dataset.a, b.dataset.v); });
    this.shadowRoot.addEventListener("input", (e) => { if (e.target.id === "dim") this._dim(+e.target.value); });
  }
  setConfig(config) {
    this._config = config; 
    const house = typeof config.house === "string" ? JSON.parse(config.house) : config.house;
    const key = JSON.stringify(house);
    if (key === this._key) return;
    this._key = key; this._house = house;
    this._dispose(); this._shell();
    if (this.isConnected) this._start();
  }
  set hass(h) { this._hass = h; if (this._scene) this._sync(); }
  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }
  connectedCallback() { if (this._house && !this._scene) this._start(); this._loop(); }
  disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = 0; this._dispose(); }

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
    const views = [["outside", "Outside"], ...[...this._house.floors].sort((a, b) => b.level - a.level).map((f) => [f.id, f.name]), ["all", "All floors"]];
    this._q(".tabs").innerHTML = views.map(([id, n]) => `<button data-a="view" data-v="${id}" aria-pressed="${this._view === id}">${esc(n)}</button>`).join("");
  }

  _start() {
    const H = this._house, card = this._q("ha-card");
    if (!H || !card) return;
    this._sig = null;
    let r;
    try { r = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" }); }
    catch { card.insertAdjacentHTML("beforeend", `<div class="msg" style="padding-top:90px">This device can't show 3D graphics.</div>`); return; }
    r.toneMapping = THREE.ACESFilmicToneMapping; r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    card.prepend(r.domElement); this._r = r;
    r.domElement.setAttribute("aria-label", "3D model of the house. Use the room list buttons for the same controls."); r.domElement.setAttribute("role", "img");
    this._scene = new THREE.Scene();
    this._cam = new THREE.PerspectiveCamera(38, 1, 1, 900);
    this._ctl = new OrbitControls(this._cam, r.domElement);
    Object.assign(this._ctl, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.45, minDistance: 22, maxDistance: 260 });
    this._ctl.addEventListener("start", () => { this._fly = null; });
    this._ctl.addEventListener("change", () => { this._dirty = 2; });
    this._hemi = new THREE.HemisphereLight("#fff", "#665", 1.2); this._sun = new THREE.DirectionalLight("#fff", 2);
    this._scene.add(this._hemi, this._sun, this._sun.target);
    this._mats = makeMaterials(H.colors);
    this._glow = glowTexture();
    this._cx = H.center[0]; this._cy = H.center[1];
    this._bulbs = {}; this._rooms = {}; this._pick = []; this._panes = []; this._groups = {};
    for (const f of H.floors) this._floor(f);
    this._exterior(H.exterior);
    this._car();
    const el = r.domElement; let down;
    el.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY, performance.now()]; if (this._edit) this._grab(e); });
    el.addEventListener("pointermove", (e) => { if (this._drag) this._move(e); });
    el.addEventListener("pointerup", (e) => {
      if (this._drag) { this._drop(); return; }
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7 && performance.now() - down[2] < 600) this._tap(e);
    });
    this._ro = new ResizeObserver(() => { const w = card.clientWidth, h = card.clientHeight; if (!w || !h) return; r.setSize(w, h, false); this._cam.aspect = w / h; this._cam.updateProjectionMatrix(); this._go(this._view, true); this._dirty = 2; });
    this._ro.observe(card);
    this._applyView(true);
    if (this._hass) this._sync();
    this._loop();
  }
  _dispose() {
    this._ro?.disconnect(); this._ctl?.dispose();
    this._scene?.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } });
    if (this._r) { this._r.dispose(); this._r.forceContextLoss(); this._r.domElement.remove(); }
    this._r = this._scene = this._ctl = null;
  }
  X(x) { return x - this._cx; } Z(y) { return y - this._cy; }

  _floor(f) {
    const g = new THREE.Group(), M = this._mats, h = this._house.wall || 5.5;
    g.userData.y = f.y;
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.wall, f.walls.length), cap = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.cap, f.walls.length), m4 = new THREE.Matrix4();
    f.walls.forEach(([a, b, c, d], i) => {
      m4.makeScale(c - a, h, d - b).setPosition(this.X((a + c) / 2), h / 2, this.Z((b + d) / 2)); inst.setMatrixAt(i, m4);
      m4.makeScale(c - a + 0.02, 0.14, d - b + 0.02).setPosition(this.X((a + c) / 2), h + 0.07, this.Z((b + d) / 2)); cap.setMatrixAt(i, m4);
    });
    g.add(inst, cap);
    for (const w of f.glass || []) { const p = box(Math.max(w[2] - w[0], 0.3), h - 0.2, Math.max(w[3] - w[1], 0.3), this.X((w[0] + w[2]) / 2), h / 2, this.Z((w[1] + w[3]) / 2), new THREE.MeshStandardMaterial({ color: "#bcd6e4", transparent: true, opacity: 0.3, roughness: 0.1 })); g.add(p); }
    for (const s of f.stairs || []) { const n = 9, along = s[4] === "y"; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, up = (s[5] > 0 ? i + 1 : n - i) * 0.5; g.add(along ? box(s[2] - s[0], up, (s[3] - s[1]) / n, this.X((s[0] + s[2]) / 2), up / 2, this.Z(lerp(s[1], s[3], t)), M.step) : box((s[2] - s[0]) / n, up, s[3] - s[1], this.X(lerp(s[0], s[2], t)), up / 2, this.Z((s[1] + s[3]) / 2), M.step)); } }
    for (const o of f.furniture || []) { const mat = new THREE.MeshStandardMaterial({ color: o[6], roughness: 0.9 }); g.add(box(o[2] - o[0], o[5] - o[4], o[3] - o[1], this.X((o[0] + o[2]) / 2), (o[4] + o[5]) / 2, this.Z((o[1] + o[3]) / 2), mat)); }
    for (const r of f.rooms) {
      const tiles = [], mat = M[r.floor || "carpet"].clone();
      let cx = 0, cz = 0, area = 0;
      for (const [a, b, c, d] of r.rects) {
        const t = box(c - a, 0.4, d - b, this.X((a + c) / 2), -0.2, this.Z((b + d) / 2), mat);
        t.userData = { room: r.id }; g.add(t); tiles.push(t); this._pick.push(t);
        const s = (c - a) * (d - b); if (s > area) { area = s; cx = this.X((a + c) / 2); cz = this.Z((b + d) / 2); }
      }
      const lamp = r.area ? new THREE.PointLight("#ffd9a0", 0, 34, 1.4) : null;
      if (lamp) { lamp.position.set(cx, 7, cz); g.add(lamp); }
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.6, 2, 40), new THREE.MeshBasicMaterial({ color: "#8fd3ff", transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(cx, 0.15, cz); g.add(ring);
      this._rooms[r.id] = { ...r, fid: f.id, tiles, mat, lamp, ring, c: new THREE.Vector3(cx, 0.5, cz) };
    }
    for (const t of f.screens || []) {
      const m = box(t.size[0], t.size[1], t.size[2], this.X(t.at[0]), t.at[2], this.Z(t.at[1]), new THREE.MeshStandardMaterial({ color: "#0b0c0e", emissive: "#6fa8ff", emissiveIntensity: 0, roughness: 0.3 }));
      m.userData = { more: t.entity }; g.add(m); this._pick.push(m); (this._screens ||= []).push({ ...t, m });
    }
    this._groups[f.id] = g; this._scene.add(g);
  }

  _bulb(id, room, at, index) {
    const g = this._groups[room.fid], b = {};
    let p = at;
    if (!p) { const n = index * 2.4; p = [room.c.x + this._cx + Math.cos(n) * 2.6, room.c.z + this._cy + Math.sin(n) * 2.6, 3]; }
    b.id = id; b.room = room.id; b.p = [...p];
    b.ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: "#77797d" }));
    b.hit = new THREE.Mesh(new THREE.SphereGeometry(1.35, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); b.hit.userData = { light: id };
    b.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    b.pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this._glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); b.pool.rotation.x = -Math.PI / 2;
    g.add(b.ball, b.hit, b.halo, b.pool); this._pick.push(b.hit); this._bulbs[id] = b; this._place(b);
  }
  _place(b) {
    const x = this.X(b.p[0]), z = this.Z(b.p[1]), y = b.p[2];
    for (const o of [b.ball, b.hit, b.halo]) o.position.set(x, y, z);
    b.pool.position.set(x, 0.12, z);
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
        const cap = (p, q) => { const A = new THREE.Vector3(...p), B = new THREE.Vector3(...q), m = box(0.55, 0.22, A.distanceTo(B), 0, 0, 0, mat); m.position.copy(A).add(B).multiplyScalar(0.5); m.lookAt(B); G.add(m); };
        for (const [i, j] of w >= dd ? [[0, 4], [3, 4], [1, 5], [2, 5], [4, 5]] : [[0, 5], [1, 5], [2, 4], [3, 4], [4, 5]]) cap(pts[i], pts[j]);
      } else if (r.type === "shed") G.add(poly([[x0, y, z1], [x1, y, z1], [x1, top, z0], [x0, top, z0]], [[0, 1, 2], [0, 2, 3]], mat, along));
      if (r.type !== "gable" && !r.plain) for (const [w, dd, x, z] of [[x1 - x0, 0.3, (x0 + x1) / 2, z1], [x1 - x0, 0.3, (x0 + x1) / 2, z0], [0.3, z1 - z0, x0, (z0 + z1) / 2], [0.3, z1 - z0, x1, (z0 + z1) / 2]]) G.add(box(w, 0.7, dd, x, y - 0.3, z, M.trim));
    }
    for (const w of E.windows || []) {
      const g = new THREE.Group(), pane = new THREE.MeshStandardMaterial({ color: w.color ? M.c[w.color] || w.color : "#2a3a45", roughness: 0.25, metalness: 0.1, emissive: "#ffcf8a", emissiveIntensity: 0 });
      const n = w.n || 1, pw = w.w / n;
      if (!w.bare) g.add(box(w.w + 0.7, w.h + 0.7, 0.3, 0, 0, 0, M.trim));
      for (let i = 0; i < n; i++) { g.add(box(pw - 0.35, w.h, 0.2, (i - (n - 1) / 2) * pw, 0, 0.12, pane)); if (!w.color) g.add(box(pw - 0.35, 0.18, 0.08, (i - (n - 1) / 2) * pw, 0, 0.26, M.trim)); }
      if (w.arch) { const rim = new THREE.Mesh(new THREE.CircleGeometry(w.w / 2 + 0.35, 24, 0, Math.PI), M.trim), a = new THREE.Mesh(new THREE.CircleGeometry(w.w / 2 - 0.15, 24, 0, Math.PI), pane); rim.position.set(0, w.h / 2, 0.16); a.position.set(0, w.h / 2, 0.24); g.add(rim, a); }
      if (w.shutters) for (const s of [-1, 1]) g.add(box(1.3, w.h + 0.3, 0.25, s * (w.w / 2 + 1.15), 0, 0.05, M.shutter));
      if (w.lines) for (let i = 1; i < w.lines; i++) g.add(box(w.w - 0.4, 0.12, 0.05, 0, -w.h / 2 + (w.h * i) / w.lines, 0.25, M.shutter));
      const y = w.z + w.h / 2, f = w.f;
      if (f === "front") g.position.set(X(w.at), y, Z(w.p) + 0.1); else if (f === "back") { g.position.set(X(w.at), y, Z(w.p) - 0.1); g.rotation.y = Math.PI; }
      else if (f === "right") { g.position.set(X(w.p) + 0.1, y, Z(w.at)); g.rotation.y = Math.PI / 2; } else { g.position.set(X(w.p) - 0.1, y, Z(w.at)); g.rotation.y = -Math.PI / 2; }
      G.add(g); if (w.room) this._panes.push({ room: w.room, pane });
    }
    for (const b of E.boxes || []) G.add(box(b[2] - b[0], b[5] - b[4], b[3] - b[1], X((b[0] + b[2]) / 2), (b[4] + b[5]) / 2, Z((b[1] + b[3]) / 2), M[b[6]]));
    for (const s of E.shrubs || []) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s[2], 1), s[3] ? new THREE.MeshStandardMaterial({ color: s[3], roughness: 1 }) : M.shrub); m.position.set(X(s[0]), this._ground(s[0], s[1]) + s[2] * 0.6, Z(s[1])); m.scale.y = 0.85; G.add(m); }
    for (const t of E.trees || []) { const y = this._ground(t[0], t[1]); G.add(box(0.8, t[2], 0.8, X(t[0]), y + t[2] / 2, Z(t[1]), M.trunk)); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(t[2] * (0.34 - i * 0.03), 1), M.leaf); m.position.set(X(t[0]) + (rnd() - 0.5) * t[2] * 0.35, y + t[2] * (0.75 + i * 0.13), Z(t[1]) + (rnd() - 0.5) * t[2] * 0.35); G.add(m); } }
    const n = 70, S = 230, g = new THREE.CircleGeometry(S / 2, 72, 0, Math.PI * 2), pg = new THREE.PlaneGeometry(S, S, n, n); g.dispose(); pg.rotateX(-Math.PI / 2);
    const p = pg.attributes.position, uv = pg.attributes.uv;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const m = Math.max(Math.abs(x), Math.abs(z)) || 1, l = Math.hypot(x, z) || 1; x *= m / l; z *= m / l; p.setXYZ(i, x, this._ground(x + this._cx, z + this._cy), z); uv.setXY(i, x / 16, z / 16); }
    pg.computeVertexNormals(); G.add(new THREE.Mesh(pg, M.grass));
    for (const d of E.paths || []) { const [a, b, c, e] = d.r, pg2 = new THREE.PlaneGeometry(c - a, e - b, 10, 10); pg2.rotateX(-Math.PI / 2); const q = pg2.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + (a + c) / 2, y = q.getZ(i) + (b + e) / 2; q.setXYZ(i, X(x), this._ground(x, y) + (d.up || 0.12), Z(y)); } pg2.computeVertexNormals(); G.add(new THREE.Mesh(pg2, M[d.m])); }
  }
  _ground(x, y) {
    const t = this._house.exterior?.terrain; if (!t) return 0;
    return lerp(t.high, t.low, smooth((t.y0 - y) / (t.y0 - t.y1)) * smooth((x - t.x0) / (t.x1 - t.x0)));
  }

  /* ---------- the car ---------- */
  _car() {
    const c = this._house.car; if (!c) return;
    const g = new THREE.Group(), paint = new THREE.MeshStandardMaterial({ color: c.color || "#3b3d40", metalness: 0.15, roughness: 0.35 }), dark = new THREE.MeshStandardMaterial({ color: "#0d0f11", roughness: 0.25, metalness: 0.4 });
    const L = 16.4, W = 6.5;
    const add = (l, h, w, x, y, m) => { const b = box(l, h, w, x, y, 0, m); g.add(b); return b; };
    add(L, 2, W, 0, 2.1, paint); add(L * 0.66, 1.9, W * 0.9, 1.6, 3.95, dark); add(L * 0.62, 0.22, W * 0.86, 1.7, 4.98, paint); add(L * 0.98, 0.7, W * 1.02, 0, 1.2, dark);
    this._lampF = new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#fff", emissiveIntensity: 0.4 });
    for (const s of [-1, 1]) { g.add(box(0.12, 1.1, 0.35, -L / 2 - 0.02, 2.3, s * (W / 2 - 0.35), this._lampF)); g.add(box(0.12, 1.3, 0.3, L / 2 + 0.02, 2.5, s * (W / 2 - 0.3), new THREE.MeshStandardMaterial({ color: "#a01818", emissive: "#ff2a1a", emissiveIntensity: 0.35 }))); for (const x of [-5, 4.9]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.7, 24), dark); w.rotation.x = Math.PI / 2; w.position.set(x, 1.35, s * (W / 2 - 0.2)); g.add(w); } }
    this._carGlow = new THREE.Mesh(new THREE.PlaneGeometry(26, 15), new THREE.MeshBasicMaterial({ map: this._glow, color: "#5fe3c8", blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false }));
    this._carGlow.rotation.x = -Math.PI / 2; this._carGlow.position.y = 0.2; g.add(this._carGlow);
    g.position.set(this.X(c.at[0]), 0, this.Z(c.at[1])); g.rotation.y = c.turn || 0;
    g.traverse((o) => { if (o.isMesh) { o.userData = { car: 1 }; this._pick.push(o); } });
    this._groups[c.floor].add(g); this._carG = g;
  }

  /* ---------- live data ---------- */
  _lightsIn(area) {
    const h = this._hass; if (!area) return [];
    const skip = new Set(this._config.hide || []);
    return Object.values(h.entities).filter((e) => e.entity_id.startsWith("light.") && !e.hidden && !skip.has(e.entity_id) && h.states[e.entity_id] && !h.states[e.entity_id].attributes.is_hue_group && (e.area_id || h.devices[e.device_id]?.area_id) === area).map((e) => e.entity_id);
  }
  _name(id) { return (this._hass.states[id]?.attributes.friendly_name || id).trim(); }
  _color(s) { const c = s.attributes.rgb_color || [255, 214, 160]; return new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255).convertSRGBToLinear(); }
  _sync() {
    const h = this._hass, H = this._house;
    const sig = Object.values(h.states).filter((s) => /^(light|media_player|lock|sun|device_tracker)\./.test(s.entity_id) || /motion|occupancy|ev_battery|ev_charg/.test(s.entity_id)).map((s) => s.entity_id + s.last_updated).join();
    if (sig === this._sig && this._ents === h.entities) return;
    this._sig = sig; this._ents = h.entities;
    for (const r of Object.values(this._rooms)) {
      const ids = this._lightsIn(r.area); r.ids = ids; r.on = 0; r.bri = 0; r.col = new THREE.Color(0, 0, 0);
      const at = H.floors.find((f) => f.id === r.fid).lights || {};
      ids.forEach((id, i) => {
        if (this._bulbs[id] && this._bulbs[id].room !== r.id) this._forget(id);
        if (!this._bulbs[id]) this._bulb(id, r, at[id], i);
        const s = h.states[id], b = this._bulbs[id], on = s.state === "on", k = on ? (s.attributes.brightness ?? 255) / 255 : 0, c = this._color(s);
        b.on = on;
        b.ball.material.color.set(on ? "#fff" : s.state === "unavailable" ? "#4a3030" : "#77797d"); if (on) b.ball.material.color.copy(c).lerp(new THREE.Color("#fff"), 0.45);
        b.halo.material.color.copy(c); b.halo.material.opacity = on ? 0.45 + 0.45 * k : 0; b.halo.scale.setScalar(3 + 4 * k);
        b.pool.material.color.copy(c); b.pool.material.opacity = on ? 0.1 + 0.22 * k : 0; b.pool.scale.setScalar(9 + 8 * k);
        if (on) { r.on++; r.bri += k; r.col.add(c); }
      });
      if (r.on) r.col.multiplyScalar(1 / r.on);
      if (r.lamp) { r.lamp.color.copy(r.col); r.lamp.intensity = r.on ? 22 + 42 * Math.min(1, r.bri / Math.max(2, r.ids.length)) : 0; }
    }
    for (const p of this._panes) { const r = this._rooms[p.room]; p.pane.emissiveIntensity = r?.on ? 1.5 : 0; if (r?.on) p.pane.emissive.copy(r.col).lerp(new THREE.Color("#ffcf8a"), 0.35); }
    for (const t of this._screens || []) { const s = h.states[t.entity]?.state, on = s && !["off", "unavailable", "standby", "unknown"].includes(s); t.m.material.emissiveIntensity = on ? 1.3 : 0; }
    this._motion = Object.values(h.states).filter((s) => s.entity_id.startsWith("binary_sensor.") && s.attributes.device_class === "motion" && s.state === "on");
    this._carSync(); this._light(); this._chrome(); this._sheet(); this._dirty = 2;
  }
  _forget(id) { const b = this._bulbs[id]; for (const o of [b.ball, b.hit, b.halo, b.pool]) o.removeFromParent(); this._pick = this._pick.filter((o) => o !== b.hit); delete this._bulbs[id]; }
  _kia(domain, key) { const e = Object.values(this._hass.entities).find((x) => x.platform === "kia_uvo" && x.translation_key === key && x.entity_id.startsWith(domain + ".")); return e && this._hass.states[e.entity_id]; }
  _carSync() {
    if (!this._carG) return;
    const home = this._kia("device_tracker", "location")?.state;
    this._carHome = home === undefined || home === "home"; this._carG.visible = this._carHome;
    this._charging = this._kia("binary_sensor", "ev_battery_is_charging")?.state === "on";
    this._lampF.emissiveIntensity = this._kia("lock", "door_lock")?.state === "unlocked" ? 3 : 0.3;
  }
  _light() {
    const sun = this._hass.states["sun.sun"], el = sun?.attributes?.elevation ?? 30, az = ((sun?.attributes?.azimuth ?? 180) * Math.PI) / 180;
    const day = smooth((el + 6) / 16), gold = Math.exp(-(((el - 1) / 7) ** 2));
    const inside = this._view !== "outside";
    // The front of the house faces +z. "facing" is the compass direction of the front.
    const face = ((this._house.facing ?? 180) * Math.PI) / 180, a = az - face;
    this._sun.position.set(-Math.sin(a) * 90, Math.max(14, Math.sin((el * Math.PI) / 180) * 110), Math.cos(a) * 90 + 20);
    this._sun.color.set("#8fa8d8").lerp(new THREE.Color("#fff4e2"), day).lerp(new THREE.Color("#ff9a55"), gold); this._sun.intensity = inside ? 0.7 + 0.55 * day : 0.9 + 1.9 * day;
    if (inside) { this._sun.position.set(-35, 95, 45); this._sun.color.set("#dfe6f2"); this._sun.intensity = 1 + 0.5 * day; }
    this._hemi.intensity = inside ? 1.05 + 0.15 * day : 1.5 + 0.1 * day; this._hemi.color.set(inside ? "#a9b6cc" : "#6f86ad").lerp(new THREE.Color("#eaf3ff"), day);
    const sky = new THREE.Color("#1b2740").lerp(new THREE.Color("#9cc3e6"), day).lerp(new THREE.Color("#c98a6b"), gold * 0.55);
    this._scene.background = inside ? new THREE.Color("#14171c") : sky; this._scene.fog = inside ? null : new THREE.Fog(sky, 200, 420);
  }
  _chrome() {
    const h = this._hass, chips = [];
    const pct = this._kia("sensor", "ev_battery_percentage"), lock = this._kia("lock", "door_lock");
    if (pct && this._config.car_path) chips.push(`<button class="chip ${this._charging ? "live" : lock?.state === "unlocked" ? "warn" : ""}" data-a="car">EV9 ${Math.round(+pct.state) || "–"}%${this._charging ? ", charging" : lock?.state === "unlocked" ? ", unlocked" : ""}</button>`);
    if (this._motion.length) chips.push(`<button class="chip" data-a="more" data-v="${esc(this._motion[0].entity_id)}">Motion: ${esc((h.areas[h.entities[this._motion[0].entity_id]?.area_id || h.devices[h.entities[this._motion[0].entity_id]?.device_id]?.area_id]?.name) || "somewhere")}</button>`);
    this._html(".chips", chips.join(""));
    const ids = this._viewLights(), on = ids.filter((id) => h.states[id]?.state === "on").length;
    this._html(".left", this._edit ? `<button class="quiet">Drag each light to its spot</button>` : on ? `<button class="quiet" data-a="alloff">${on} light${on > 1 ? "s" : ""} on. Turn off</button>` : `<button class="quiet" disabled>All lights off</button>`);
    const canEdit = h.user?.is_admin && !["outside", "all"].includes(this._view);
    this._html(".right", canEdit ? `<button class="quiet" data-a="edit">${this._edit ? "Done" : "Move lights"}</button>` : "");
  }
  _html(sel, html) { const el = this._q(sel); if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
  _viewLights() { const all = ["outside", "all"].includes(this._view); return Object.values(this._rooms).filter((r) => all || r.fid === this._view).flatMap((r) => r.ids || []); }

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
    const r = this._rooms[this._sel];
    if (a === "view") { this._view = v; this._sel = null; this._edit = false; this._applyView(); }
    else if (a === "close") { this._sel = null; this._sheet(); }
    else if (a === "room") this._call(r.on ? "turn_off" : "turn_on", r.ids);
    else if (a === "lamp") this._call("toggle", [v]);
    else if (a === "tone") {
      const kelvin = { warm: 2200, soft: 2900, bright: 4800 }[v], rgb = { red: [255, 40, 30], blue: [30, 90, 255], purple: [160, 50, 255], green: [40, 220, 100] }[v];
      const can = (id, k) => (this._hass.states[id].attributes.supported_color_modes || []).some((m) => (k ? m === "color_temp" : ["xy", "hs", "rgb", "rgbw", "rgbww"].includes(m)));
      const ids = r.ids.filter((id) => can(id, !!kelvin)); if (ids.length) this._call("turn_on", ids, kelvin ? { color_temp_kelvin: kelvin } : { rgb_color: rgb });
    } else if (a === "alloff") this._call("turn_off", this._viewLights().filter((id) => this._hass.states[id].state === "on"));
    else if (a === "car") { history.pushState(null, "", this._config.car_path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }
    else if (a === "more") this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: v } }));
    else if (a === "edit") { this._edit = !this._edit; this._sel = null; this._sheet(); this._chrome(); this._dirty = 2; }
  }

  /* ---------- camera and picking ---------- */
  _applyView(now) {
    const v = this._view, out = v === "outside", floors = [...this._house.floors].sort((a, b) => a.level - b.level);
    this._out.visible = out;
    floors.forEach((f, i) => { const g = this._groups[f.id]; g.visible = v === "all" || v === f.id; g.userData.to = v === "all" ? (i - (floors.length - 1) / 2) * LV.gap : 0; g.position.y = now || v !== "all" ? g.userData.to : 0; });
    this._go(v, now); this._tabs(); this._labelSet();
    if (this._hass) { this._light(); this._chrome(); this._sheet(); }
    this._dirty = 2;
  }
  _go(v, now) {
    if (!this._cam) return;
    const c = this._house.views?.[v] || {}, a = this._cam.aspect || 1, k = a < 1.15 ? Math.min(2, 1.15 / a) : 1;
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
    if (this._edit) return;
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
  _labelSet() {
    const box = this._q(".labels"); box.innerHTML = ""; this._labels = {};
    if (this._view === "outside") return;
    for (const r of Object.values(this._rooms)) if ((this._view === "all" ? r.area : r.fid === this._view) && !r.nolabel) { const s = document.createElement("span"); s.textContent = r.name; box.append(s); this._labels[r.id] = s; }
  }
  _drawLabels() {
    const w = this._r.domElement.clientWidth, h = this._r.domElement.clientHeight, v = new THREE.Vector3(), used = [];
    const rooms = Object.entries(this._labels).sort(([a], [b]) => (this._rooms[b].ids?.length || 0) - (this._rooms[a].ids?.length || 0));
    for (const [id, el] of rooms) {
      const r = this._rooms[id]; v.copy(r.c); v.y += this._groups[r.fid].position.y; v.project(this._cam);
      const x = ((v.x + 1) / 2) * w, y = ((1 - v.y) / 2) * h, W = el._w ||= el.offsetWidth;
      const clash = used.some((u) => Math.abs(u[0] - x) < (u[2] + W) / 2 + 4 && Math.abs(u[1] - y) < 28);
      el.style.opacity = clash || v.z > 1 ? 0 : 1; if (!clash) used.push([x, y, W]);
      el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; el.classList.toggle("on", !!r.on);
    }
  }
  _loop() {
    if (this._raf || !this.isConnected) return;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let last = performance.now();
    const tick = (now) => {
      this._raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!this._scene || document.hidden) return;
      if (this._fly) { const f = this._fly; f.t = still ? 1 : Math.min(1, f.t + dt / 1.1); const k = smooth(f.t); this._cam.position.lerpVectors(f.p0, f.p1, k); this._ctl.target.lerpVectors(f.a0, f.a1, k); if (f.t >= 1) this._fly = null; this._dirty = 2; }
      for (const g of Object.values(this._groups)) if (Math.abs(g.position.y - g.userData.to) > 0.02) { g.position.y = still ? g.userData.to : lerp(g.position.y, g.userData.to, 1 - Math.exp(-dt * 6)); this._dirty = 2; }
      if (this._charging && this._carG?.visible && !still) { this._carGlow.material.opacity = 0.35 + 0.25 * Math.sin(now / 500); this._dirty = Math.max(this._dirty, 1); } else if (this._carGlow) this._carGlow.material.opacity = this._charging ? 0.5 : 0;
      this._ctl.update();
      if (this._dirty > 0) { this._dirty--; this._r.render(this._scene, this._cam); this._drawLabels(); }
    };
    this._raf = requestAnimationFrame(tick);
  }
}
if (!customElements.get("home-3d-card")) customElements.define("home-3d-card", Home3DCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "home-3d-card", name: "Home 3D", description: "A live 3D model of your house", preview: false });
