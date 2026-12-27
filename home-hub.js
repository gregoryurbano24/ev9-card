/* Home Hub: a living home screen for Home Assistant.
 * Rooms, floors and lights come from Home Assistant itself. Nothing about any house is stored here. */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ok = (s) => s && !["unknown", "unavailable", ""].includes(s.state);
const WX = { "clear-night": ["weather-night", "Clear"], cloudy: ["weather-cloudy", "Cloudy"], fog: ["weather-fog", "Foggy"], hail: ["weather-hail", "Hail"], lightning: ["weather-lightning", "Storms"], "lightning-rainy": ["weather-lightning-rainy", "Storms"], partlycloudy: ["weather-partly-cloudy", "Partly cloudy"], pouring: ["weather-pouring", "Heavy rain"], rainy: ["weather-rainy", "Rain"], snowy: ["weather-snowy", "Snow"], "snowy-rainy": ["weather-snowy-rainy", "Sleet"], sunny: ["weather-sunny", "Sunny"], windy: ["weather-windy", "Windy"], "windy-variant": ["weather-windy-variant", "Windy"], exceptional: ["alert", "Alert"] };

const CSS = `
:host{display:block;container-type:inline-size}
ha-card{--n1:#ff1a1a;--n2:#ff5a40}
*{box-sizing:border-box;min-width:0}
ha-card{display:block;border:0;border-radius:0;overflow:hidden;background:#07070c;color:#f4f5f8;font-size:15px;min-height:calc(100dvh - var(--header-height,56px))}
button,a{font:inherit;color:inherit;text-decoration:none;cursor:pointer}
button{border:0;background:none}
button:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:2px}
.hero{position:relative;height:clamp(420px,60vh,680px);overflow:hidden;isolation:isolate;background:#0b1430}
.scene{position:absolute;inset:0;z-index:-3}
.scene{cursor:pointer}.scene>*{position:absolute;inset:0;display:block;width:100%;height:100%}
.scene img{object-fit:cover;opacity:0;transition:opacity 1.2s;will-change:transform}.scene img.on{opacity:1}
.scene home-3d-view{opacity:0;transition:opacity .7s;z-index:1}.flying .scene home-3d-view{opacity:1}
.mark{position:absolute;inset:0;z-index:-1;pointer-events:none;transition:opacity .5s}.mark.off,.flying .mark{opacity:0}
.fly{position:absolute;right:16px;top:16px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#0a0c16b8;box-shadow:inset 0 0 0 1px #ffffff2b;transition:opacity .4s}.fly ha-icon{--mdc-icon-size:24px;width:24px;height:24px;color:#fff}.fly:active{transform:scale(.95)}.flying .fly{opacity:0;pointer-events:none}.fly[hidden]{display:none}
.tag{position:absolute;transform:translate(-50%,-100%);padding:7px 12px;border-radius:10px;background:#0a0f14d9;box-shadow:inset 0 0 0 1px var(--e),0 0 18px -4px var(--e);font-size:14px;line-height:1.3;white-space:nowrap;pointer-events:none}.tag:empty{display:none}.tag b{display:block;color:var(--e)}.tag span{display:block;font-size:13px;color:#e6eaf0}
.spot{position:absolute;width:190px;height:70px;margin:-35px 0 0 -95px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,color-mix(in srgb,var(--e) 55%,transparent),transparent);mix-blend-mode:screen;animation:chg 2.4s ease-in-out infinite}@keyframes chg{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:.9;transform:scale(1.1)}}
.hero::after{content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(90deg,#05060dd9 0,#05060d70 30%,transparent 52%),linear-gradient(transparent 62%,#07070c)}
.hero.day::after{background:linear-gradient(90deg,#0b2340b8 0,#0b234066 28%,transparent 50%),linear-gradient(transparent 70%,#07070c)}
.hi{position:absolute;left:32px;top:26px;max-width:56%;pointer-events:none}
.hi h1{margin:0;font-size:22px;font-weight:600}
.clock{font-size:104px;line-height:1;font-weight:600;letter-spacing:-.035em;font-variant-numeric:tabular-nums;margin:6px 0 4px;text-shadow:0 0 5px #fff8,0 0 18px var(--n1),0 0 52px var(--n1)}
.clock small{font-size:.32em;letter-spacing:0;margin-left:.18em;font-weight:600}
.date{font-size:18px;font-weight:500;color:#e2e5ee}
.wx{display:flex;align-items:center;gap:12px;margin-top:20px;font-size:17px}
.wx ha-icon{--mdc-icon-size:38px;width:38px;height:38px;color:var(--n2);filter:drop-shadow(0 0 9px var(--n2))}
.wx b{font-size:32px;font-weight:600;font-variant-numeric:tabular-nums}
.days{position:absolute;left:22px;bottom:78px;display:flex;gap:2px;pointer-events:none;text-shadow:0 1px 5px #000a}
.days div{display:grid;justify-items:center;gap:4px;width:58px;font-size:14px;color:#dfe3ee}
.days ha-icon{--mdc-icon-size:24px;width:24px;height:24px;color:#fff}.days b{color:#fff;font-weight:600;font-variant-numeric:tabular-nums}
.pills{position:absolute;left:32px;right:32px;bottom:18px;display:flex;flex-wrap:wrap;gap:8px}
.pill{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:99px;background:#0a0c16d9;box-shadow:inset 0 0 0 1px #ffffff2b;font-weight:600}
.pill ha-icon{--mdc-icon-size:20px;width:20px;height:20px;color:var(--n2)}
.pill.sure{background:#d9442f;box-shadow:none}.pill.sure ha-icon{color:#fff}
.body{display:grid;gap:26px;padding:18px 32px 40px}
.floor h2{display:flex;align-items:center;gap:12px;margin:0 0 10px;font-size:18px;font-weight:600}
.floor h2 small{font-size:14px;font-weight:500;color:#a6acbb}
.floor h2::after{content:"";flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--f,#3a3d4c),transparent);box-shadow:0 0 12px var(--f,transparent)}
.rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:12px}
.room{position:relative;overflow:hidden;min-height:158px;border-radius:22px;background:#11121b;isolation:isolate;transition:box-shadow .8s;box-shadow:inset 0 0 0 1px #ffffff14}
.room.on{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--l) 55%,transparent),0 0 26px -10px var(--l)}
.room::before{content:"";position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .9s;background:radial-gradient(90% 105% at 50% 118%,var(--l),transparent 72%),radial-gradient(60% 60% at 100% 0,color-mix(in srgb,var(--l) 45%,transparent),transparent)}
.room.on::before{opacity:var(--k,.6)}
.open{position:absolute;inset:0;display:flex;flex-direction:column;align-items:flex-start;padding:16px;text-align:left;border-radius:22px}
.open ha-icon{--mdc-icon-size:28px;width:28px;height:28px;color:#878da0;transition:color .6s,filter .6s}
.on .open ha-icon{color:#fff;filter:drop-shadow(0 0 8px var(--l))}
.open b{margin-top:auto;font-size:16px;line-height:1.2;font-weight:600;padding-right:8px}
.open small{font-size:14px;color:#b4bac8;margin:3px 0 9px}.on .open small{color:#fff}
.tubes{display:flex;gap:3px;width:100%;height:5px}
.tubes i{flex:1;border-radius:3px;background:#2a2c3a;transition:background .8s,box-shadow .8s}
.tubes i.lit{background:color-mix(in srgb,var(--b) 74%,#fff);box-shadow:0 0 8px 1px var(--b)}
.sw{position:absolute;right:8px;top:8px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#ffffff14}
.sw ha-icon{--mdc-icon-size:22px;width:22px;height:22px;color:#aeb4c3}
.on .sw{background:#fff;box-shadow:0 0 16px var(--l)}.on .sw ha-icon{color:#14151c}
.sw:active,.pill:active{transform:scale(.95)}
.car{position:relative;display:block;overflow:hidden;border-radius:26px;min-height:240px;padding:20px 22px;isolation:isolate;background:radial-gradient(80% 90% at 62% 105%,color-mix(in srgb,var(--n1) 48%,#0b0b14),#0d0d16 70%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n1) 45%,transparent)}
.car h2{margin:0;font-size:16px;font-weight:600}
.car strong{display:block;font-size:58px;line-height:1.02;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums;text-shadow:0 0 4px #fff9,0 0 15px var(--n1),0 0 38px var(--n1)}
.car p{margin:0;font-size:14px;color:#e4e6ee}
.car img{-webkit-mask:linear-gradient(#000 88%,transparent 99%);mask:linear-gradient(#000 88%,transparent 99%);position:absolute;z-index:-1;right:calc(-7% - 26px);bottom:28px;width:calc(74% + 52px);padding:26px 26px 0;filter:drop-shadow(0 0 2px var(--n1)) drop-shadow(0 0 15px color-mix(in srgb,var(--n1) 60%,transparent))}
.batt{position:absolute;left:22px;right:22px;bottom:18px;height:10px;border-radius:6px;background:#ffffff1f}
.batt i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,var(--n2),var(--n1));box-shadow:0 0 14px var(--n1)}
.side{display:grid;gap:12px;align-content:start}
@container (min-width:621px) and (max-width:1320px){.days>div:nth-child(5){display:none}}
/* retro digital dash */
.dash .hero::after{background:linear-gradient(90deg,#000000d9 0,#0000006b 20%,transparent 33%),linear-gradient(transparent 62%,#000)}
ha-card.dash{background:#000}
.dash .clock{display:flex;align-items:flex-end;gap:10px;text-shadow:none;margin:12px 0 14px}.dash .clock small{font-size:24px;line-height:1;margin:0;color:var(--n2);text-shadow:0 0 12px var(--n1)}
.dash .car{background:radial-gradient(70% 62% at 62% 92%,color-mix(in srgb,var(--n1) 52%,#000),transparent 78%),#000;padding-top:36px;min-height:256px;border-radius:16px}
.dash .car .scanbar{position:absolute;left:0;right:0;top:4px;padding:8px 20px;background:none;box-shadow:none}
.dash .car strong{text-shadow:none;margin:8px 0 10px}
.dash .batt{border-radius:0;height:12px;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--n1) 20%,#000) 0 7px,transparent 7px 10px)}
.dash .batt i{border-radius:0;box-shadow:none;-webkit-mask:repeating-linear-gradient(90deg,#000 0 7px,transparent 7px 10px);mask:repeating-linear-gradient(90deg,#000 0 7px,transparent 7px 10px)}
.dash .row{background:#0b0808}.dash .room{background:#0c0a0b}
.open .scanbar{width:100%;padding:0;--h:5px;--gap:#0c0a0b;background:none;box-shadow:none}
.garage{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n1) 45%,transparent)}.garage .open ha-icon{color:var(--n2);filter:drop-shadow(0 0 7px var(--n1))}
.row{display:flex;align-items:center;gap:14px;min-height:64px;width:100%;padding:12px 16px;border-radius:20px;background:#11121b;box-shadow:inset 0 0 0 1px #ffffff14;text-align:left}
.row ha-icon{--mdc-icon-size:26px;width:26px;height:26px;color:var(--n2);filter:drop-shadow(0 0 6px var(--n2));flex:none}
.row b{display:block;font-weight:600}.row small{display:block;font-size:14px;color:#b4bac8}
.err{margin:0 32px;padding:12px 16px;border-radius:14px;background:#5a241b}.err:empty{display:none}
@container (min-width:980px){.body{grid-template-columns:minmax(0,1fr) 350px;align-items:start}}
@container (max-width:620px){
 .hero{height:570px}.hero::after,.hero.day::after{background:linear-gradient(#05060de0 0,#05060d8c 34%,transparent 56%),linear-gradient(transparent 74%,#07070c)}
 .dash .hero::after{background:linear-gradient(#000000cc 0,#00000070 32%,transparent 46%),linear-gradient(transparent 80%,#000)}
 .hi{left:18px;top:18px;max-width:none}.clock{font-size:82px}.wx{margin-top:12px}
 .days{display:none}.pills{left:16px;right:16px;bottom:12px}.pill{padding:0 14px;font-size:14px}
 .body{padding:14px 16px 32px;gap:22px}.rooms{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.err{margin:0 16px}.side{order:-1}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

// The colors and dash parts come from the EV9 card, so a choice made there shows up here too.
const LOOK = () => window.ev9Look || { css: "", id: () => "red", dash: () => false, colors: () => ["#ff1a1a", "#ff5a40"], digits: String, scanner: () => "" };

class HomeHubCard extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return { schema: [{ name: "house_from", selector: { text: {} } }, { name: "house_path", selector: { text: {} } }, { name: "car_path", selector: { text: {} } }, { name: "car_image", selector: { image: { original: true } } }, { name: "neon", selector: { text: {} } }, { name: "dash", default: true, selector: { boolean: {} } }, { name: "tour", default: true, selector: { boolean: {} } }],
      computeLabel: (s) => ({ house_from: "Dashboard that holds your 3D house (its address, such as home-3d)", house_path: "Page to open when the house is tapped", car_path: "Page to open when the car is tapped", car_image: "Photo of your car", neon: "Neon color: red, auto, miami, ice, violet, toxic, ember or rainbow (a color chosen on the EV9 page wins)", dash: "Retro digital dash", tour: "Move the camera: a flight when the page opens, then different angles" })[s.name] };
  }
  constructor() {
    super(); this.attachShadow({ mode: "open" }); this._p = {};
    this.shadowRoot.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) { e.preventDefault(); this._act(b.dataset.a, b.dataset.v); } });
    this.shadowRoot.addEventListener("click", (e) => { if (e.target.closest(".hero") && !e.target.closest("[data-a]") && this._config.house_path) this._go(this._config.house_path); });
    this._vis = () => { if (document.hidden) { clearTimeout(this._turn); this._gone = Date.now(); } else { this._look(this._gone && Date.now() - this._gone > 6e5); this._next(9000); } };
  }
  setConfig(c) { this._config = c || {}; this._built = false; this._p = {}; if (this._hass) this._draw(); }
  set hass(h) { this._hass = h; this._forecast();
    // Skip updates that change nothing, and draw at most a few times a second.
    if (this._due || (this._built && this._was === h.states)) return; const wait = 400 - (Date.now() - (this._drew || 0));
    const go = () => { this._due = 0; this._drew = Date.now(); this._was = this._hass.states; this._draw(); };
    if (wait <= 0) go(); else this._due = setTimeout(go, wait);
  }
  getCardSize() { return 16; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }
  connectedCallback() { document.addEventListener("visibilitychange", this._vis); this._t = setInterval(() => this._time(), 5000); if (this._hass) { this._draw(); this._forecast(); } }
  disconnectedCallback() { document.removeEventListener("visibilitychange", this._vis); this._ro?.disconnect(); this._ro = null; clearTimeout(this._later); clearTimeout(this._turn); this._put(); this._built = false; this._p = {}; clearInterval(this._t); clearTimeout(this._st); this._sure = false; this._fc?.then((u) => u && u()).catch(() => {}); this._fc = null; }

  _q(s) { return this.shadowRoot.querySelector(s); }
  _set(sel, html) { if (this._p[sel] === html) return; const f = this.shadowRoot.activeElement; const k = f?.dataset?.a && `[data-a="${f.dataset.a}"][data-v="${CSS_esc(f.dataset.v || "")}"]`; this._p[sel] = html; const el = this._q(sel); el.innerHTML = html; if (k && !this.shadowRoot.activeElement) el.querySelector(k)?.focus(); }
  _go(path) { history.pushState(null, "", path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }
  /* The house on this page is a set of pictures from different angles. The 3D model is only built for the opening flight, or for a
   * moment when something you would see has changed (lights, cars, charging, weather, the sun). Then it is put away and holds no memory. */
  async _house() {
    const from = this._config.house_from; if (!from) return;
    this._recall();
    this._ro = new ResizeObserver(() => { const w = this.clientWidth; if (w && Math.abs(w - (this._rw || 0)) > 24) { this._rw = w; this._recall(); this._look(); } }); this._ro.observe(this);
    try {
      const c = await this._hass.callWS({ type: "lovelace/config", url_path: from });
      const find = (o) => { if (o?.type === "custom:home-3d-card" && o.house) return o.house; for (const v of Object.values(o || {})) if (v && typeof v === "object") { const f = find(v); if (f) return f; } };
      this._plan = find(c); if (!this._plan) return;
      let k = 7; for (const ch of JSON.stringify(this._plan)) k = (k * 31 + ch.charCodeAt(0)) | 0; this._planId = k; this._q(".fly").hidden = false; this._look(true);
    } catch (e) { console.warn("Home Hub: no 3D house", e); }
  }
  // Everything that would make the picture look different, rounded so that small drifts don't count.
  _sees() {
    const h = this._hass, sun = h.states["sun.sun"], el = sun?.attributes.elevation ?? 30, e = LOOK().charge?.(h) || {}, car = this._carState(), hero = this._q(".hero"), r = (v, n) => Math.round(v / n);
    const lights = Object.values(h.states).filter((s) => s.entity_id.startsWith("light.") && !s.attributes.is_hue_group && s.state === "on").map((s) => s.entity_id + r(s.attributes.brightness ?? 255, 85) + (s.attributes.rgb_color || []).map((v) => r(v, 64)).join("")).sort().join();
    return [LOOK().version, this._planId, r(hero.clientWidth, 24), r(hero.clientHeight, 24), el < -12 ? "night" : r(el, Math.abs(el) < 12 ? 3 : 10), Object.values(h.states).find((s) => s.entity_id.startsWith("weather."))?.state, car?.loc, car?.lock === "unlocked", e.on, e.plug, r(e.pct ?? 0, 10), LOOK().id(), LOOK().colors(LOOK().id())[0], lights, new Date().getMonth()].join("|");
  }
  _calm() { return this._config.tour === false || matchMedia("(prefers-reduced-motion:reduce)").matches; }
  _look(open) {
    if (!this._plan || !this._built || !this.isConnected || document.hidden) return;
    const key = this._sees(), fly = open && !this._calm() && Date.now() - (HomeHubCard.flew || 0) > 9e4;
    if (fly) this._fly = true;
    if (!fly && (key === this._want || (key === this._shown && (this._calm() || this._set3)))) return; this._want = key;
    // The first pictures come right after the page has settled. Later ones wait until you have finished tapping.
    clearTimeout(this._later); this._later = setTimeout(() => this._shoot(), fly || this._shown === undefined ? 600 : this._live ? 300 : 1500);
  }
  // The part of the picture that is free: beside the clock on a wide screen, below it on a phone.
  _room3() {
    const b = this._q(".hero").getBoundingClientRect(), t = this._q(".hi").getBoundingClientRect(), d = this._q(".days").getBoundingClientRect(), p = this._q(".pills").getBoundingClientRect(), low = Math.min(0.94, (p.top - b.top - 8) / b.height);
    return b.width > 620 ? [Math.min(0.42, (Math.max(...[...this._q(".hi").children].map((c) => { const r = document.createRange(); r.selectNodeContents(c); return r.getBoundingClientRect().right; }), d.right) - b.left + 14) / b.width), 0.09, 0.985, Math.max(0.86, low)] : [0.02, Math.min(0.56, (t.bottom - b.top + 14) / b.height), 0.98, low];
  }
  async _shoot() {
    if (this._busy) { this._again = true; return; } this._busy = true; const hero = this._q(".hero");
    try {
      await LOOK().load3d(); if (!this.isConnected || document.hidden) throw 0;
      if (!this._live) { const el = document.createElement("home-3d-view"); el.setConfig({ type: "custom:home-3d-card", scene: true, house: this._plan }); el.hass = this._hass; this._live = el; this._q(".scene").append(el); }
      const v = this._live, here = () => { if (this._live !== v || !this.isConnected || document.hidden) throw 0; }; clearTimeout(this._rest);
      v.hass = this._hass; v.room = this._room3(); if (!(await v.ready())) { here(); throw new Error("3D is not available"); } here();
      const fly = this._fly && (!v.shaky || this._asked); this._fly = this._asked = false;
      if (fly) { HomeHubCard.flew = Date.now(); clearTimeout(this._turn); await v.fly(10500, () => hero.classList.add("flying")); here(); }
      // The home view first, then the other angles a moment apart so the page stays responsive.
      const key = (this._want = this._sees()), home = await v.take("home"); here(); if (!home) throw new Error("no picture");
      this._shown = key; this._save({ ...home, key }); this._set3 = [this._now]; this._show(0, true); await new Promise((f) => setTimeout(f, 250)); hero.classList.remove("flying"); await new Promise((f) => setTimeout(f, 800)); here();
      if (!this._calm()) { const set = [this._now]; for (const id of ["drive", "high", "porch", "back"]) { const p = await v.take(id); here(); if (p) set.push(p); await new Promise((f) => setTimeout(f, 180)); here(); } this._set3 = set; HomeHubCard.kept = { key, w: this._slot(), set }; this._next(11000); }
      this._rest = setTimeout(() => this._put(), 8000);
    } catch (e) { hero?.classList.remove("flying"); this._want = null; this._put(); if (e) console.warn("Home Hub: no 3D house", e); }
    this._busy = false; if (this._again) { this._again = false; this._look(); }
  }
  _put() { clearTimeout(this._rest); this._live?.remove(); this._live = null; }
  // The home view for each way of holding the device is kept on the device, so it is there the moment the page opens.
  _slot() { return "homehub-pic-" + Math.round((this._q(".hero").clientWidth || this.clientWidth || innerWidth) / 200); }
  _save(d) {
    this._now = d; const id = this._slot();
    try { const old = Object.keys(localStorage).filter((k) => k.startsWith("homehub-pic-") && k !== id); while (old.length > 1) localStorage.removeItem(old.shift()); localStorage.setItem(id, JSON.stringify(d)); } catch { /* no room, so it is drawn again next time */ }
  }
  _recall() {
    let d = null; try { d = JSON.parse(localStorage.getItem(this._slot())); } catch { /* none */ } if (!d?.src) return;
    this._now = d; this._shown = d.key; const k = HomeHubCard.kept; this._set3 = k && k.key === d.key && k.w === this._slot() ? k.set : null; this._show(0, true); this._next(9000);
  }
  // Fades to one of the pictures. The home view stands still, the others drift slowly like a camera on a track.
  _show(n, still) {
    const box = this._q(".scene"), p = (this._set3 || [this._now])[n]; if (!box || !p) return; this._at = n;
    const i = new Image(), old = [...box.querySelectorAll("img")], mark = this._q(".mark"); i.alt = ""; i.src = p.src; const live = box.querySelector("home-3d-view"); live ? live.before(i) : box.append(i);
    if (!old.length) { i.style.transition = "none"; i.className = "on"; this._label(); return; }
    mark.classList.add("off"); this._mv?.forEach((a) => a.cancel()); this._mv = null;
    (i.decode?.() || Promise.resolve()).catch(() => {}).then(() => {
      if (!i.isConnected) return; void i.offsetWidth; i.className = "on"; setTimeout(() => old.forEach((o) => o.remove()), 1300);
      const L = { drive: ["scale(1.14) translate(3%,1%)", "scale(1.02)"], high: ["scale(1.02)", "scale(1.12) translate(-2%,-2%)"], porch: ["scale(1.12) translate(-3.5%,0)", "scale(1.12) translate(3.5%,0)"], back: ["scale(1.13) translate(4%,0)", "scale(1.13) translate(-4%,0)"], home: ["scale(1.09)", "scale(1)"] }[p.id || "home"];
      setTimeout(() => { if (this._at !== n) return; this._label(); mark.classList.remove("off"); }, still ? 100 : 900);
      if (!still && !this._calm()) this._mv = [i, mark].map((e) => e.animate([{ transform: L[0] }, { transform: L[1] }], { duration: p.id === "home" ? 6000 : 11500, easing: p.id === "home" ? "cubic-bezier(.2,.6,.2,1)" : "linear", fill: "both" }));
    });
  }
  _next(ms) {
    clearTimeout(this._turn); if (this._calm()) return;
    this._turn = setTimeout(() => {
      const n = this._set3?.length || 0, b = this._q(".hero")?.getBoundingClientRect(); if (document.hidden || !this.isConnected) return;
      if (n < 2 || this._busy || !b || b.bottom < 80) return this._next(4000); // nothing to show yet, or scrolled away
      const k = ((this._at || 0) + 1) % n; this._show(k); this._next(k ? 10000 : 20000);
    }, ms);
  }
  _label() {
    if (!LOOK().charge) return; const e = LOOK().charge(this._hass), c = (this._set3 || [this._now])[this._at || 0]?.car, at = (p) => `left:${(p[0] * 100).toFixed(1)}%;top:${(p[1] * 100).toFixed(1)}%;--e:${e.on ? this._plan?.charger?.color || "#2cf5a0" : "#8fc7ff"}`;
    const show = c && c.tag[2] && c.tag[0] > 0 && c.tag[0] < 1 && c.tag[1] > 0 && c.tag[1] < 1 && e.plug, w = this._q(".hero").clientWidth;
    this._set(".mark", show ? `${e.on ? `<div class="spot" style="${at(c.spot)}"></div>` : ""}<div class="tag" style="${at(c.tag)}">${LOOK().chargeText(e)}</div>` : "");
    // Keep the whole label on the page.
    const t = this._q(".tag"); if (t && show) { const half = (t.offsetWidth / 2 + 10) / w; t.style.left = `${Math.min(1 - half, Math.max(half, c.tag[0])) * 100}%`; }
  }
  _forecast() {
    const id = Object.keys(this._hass.states).find((k) => k.startsWith("weather."));
    if (!id || this._fc || !this.isConnected) return;
    this._fc = this._hass.connection?.subscribeMessage((m) => { this._days = m.forecast; this._draw(); }, { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: id })?.catch(() => null) || null;
  }

  /* ---------- reading the house ---------- */
  _rooms() {
    const h = this._hass, lit = {}, media = {}, move = {}, plays = {}, seen = (e) => e.area_id || h.devices?.[e.device_id]?.area_id;
    for (const e of Object.values(h.entities)) {
      const s = h.states[e.entity_id], a = seen(e); if (!s || !a || e.hidden) continue;
      if (e.entity_id.startsWith("light.") && !s.attributes.is_hue_group && e.platform !== "group") (lit[a] ||= []).push(s);
      if (s.attributes.device_class === "motion" && ok(s)) move[a] = move[a] || s.state === "on";
      if (e.entity_id.startsWith("media_player.")) plays[a] = true;
      if (e.entity_id.startsWith("media_player.") && ["on", "playing", "paused", "buffering"].includes(s.state)) (media[a] ||= []).push(s);
    }
    const floors = Object.values(h.floors || {}).sort((a, b) => (b.level ?? -99) - (a.level ?? -99));
    const by = (f) => Object.values(h.areas).filter((a) => (a.floor_id || null) === f).map((a) => ({ ...a, lights: lit[a.area_id] || [], media: media[a.area_id] || [], move: move[a.area_id], plays: plays[a.area_id] }));
    const out = floors.map((f) => ({ id: f.floor_id, name: f.name, rooms: by(f.floor_id) })), rest = by(null);
    if (rest.length) out.push({ id: "", name: floors.length ? "Around the house" : "Rooms", rooms: rest });
    return out.filter((f) => f.rooms.length);
  }
  _rgb(s) { return s.attributes.rgb_color || [255, 205, 140]; }
  _carState() {
    const h = this._hass, mine = Object.values(h.entities).filter((e) => e.platform === "kia_uvo"), get = (d, k) => { const e = mine.find((x) => x.translation_key === k && x.entity_id.startsWith(d + ".")); return e && h.states[e.entity_id]; };
    const b = get("sensor", "ev_battery_percentage"); if (!b) return null;
    return { pct: ok(b) ? Math.round(+b.state) : null, range: get("sensor", "ev_driving_range"), chg: get("binary_sensor", "ev_battery_is_charging")?.state === "on", plug: get("binary_sensor", "ev_battery_is_plugged_in")?.state, lock: get("lock", "door_lock")?.state, loc: get("device_tracker", "location")?.state, area: h.devices?.[mine[0].device_id]?.area_id, name: h.devices?.[mine[0].device_id]?.name_by_user || "EV9", busy: !!LOOK().charge?.(h).climate };
  }

  /* ---------- drawing ---------- */
  _build() {
    this.shadowRoot.innerHTML = `<style>${LOOK().css}${CSS}</style><ha-card><section class="hero"><div class="scene"></div><div class="mark"></div><div class="hi"><h1></h1><div class="clock"></div><div class="date"></div><div class="wx"></div></div><div class="days"></div><div class="pills"></div><button class="fly" data-a="fly" aria-label="Fly around the house" hidden><ha-icon icon="mdi:rotate-orbit"></ha-icon></button></section><div class="err" role="alert"></div><div class="body"><div class="floors" style="display:grid;gap:26px"></div><div class="side"></div></div></ha-card>`;
    this._built = true; this._put(); this._shown = this._want = undefined; this._set3 = null; this._at = 0; this._busy = this._again = false; this._house();
  }
  _time() {
    if (!this._built || !this._hass) return;
    const d = new Date(), hr = d.getHours(), who = (this._hass.user?.name || "").split(" ")[0]; this._q(".hero").classList.toggle("day", this._hass.states["sun.sun"]?.state === "above_horizon");
    const part = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).split(/\s/);
    this._set("h1", `Good ${hr < 5 ? "night" : hr < 12 ? "morning" : hr < 17 ? "afternoon" : hr < 21 ? "evening" : "night"}${who ? `, ${esc(who)}` : ""}`);
    this._set(".clock", `${this._dash ? `<span role="img" aria-label="${esc(part[0])}">${LOOK().digits(part[0])}</span>` : esc(part[0])}${part[1] ? `<small>${esc(part[1])}</small>` : ""}`);
    const sun = this._hass.states["sun.sun"], up = sun?.state === "above_horizon", next = sun?.attributes[up ? "next_setting" : "next_rising"];
    this._set(".date", `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}${next ? `<br>${up ? "Sunset" : "Sunrise"} ${new Date(next).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : ""}`);
  }
  _draw() {
    if (!this._hass || !this._config || !this.isConnected) return;
    if (!this._built) this._build();
    const L = LOOK(), look = L.id(this._config.neon), card = this._q("ha-card"), [n1, n2] = L.colors(look);
    this._dash = look !== "off" && L.dash(this._config.dash); card.classList.toggle("dash", this._dash);
    card.style.setProperty("--n1", n1); card.style.setProperty("--n2", n2);
    this._time(); if (this._live) this._live.hass = this._hass; this._look(); this._label();
    const h = this._hass, w = Object.values(h.states).find((s) => s.entity_id.startsWith("weather.") && ok(s));
    this._set(".wx", w ? `<ha-icon icon="mdi:${(WX[w.state] || ["thermometer"])[0]}"></ha-icon><b>${Math.round(w.attributes.temperature)}°</b><span>${(WX[w.state] || ["", w.state])[1]}</span>` : "");
    this._set(".days", (this._days || []).slice(0, 5).map((f, i) => `<div><span>${i ? new Date(f.datetime).toLocaleDateString([], { weekday: "short" }) : "Today"}</span><ha-icon icon="mdi:${(WX[f.condition] || ["thermometer"])[0]}"></ha-icon><b>${Math.round(f.temperature)}°</b><span>${f.templow == null ? "" : Math.round(f.templow) + "°"}</span></div>`).join(""));
    this._q(".days").hidden = !this._days?.length; this._q(".days").style.display = this._days?.length ? "" : "none";

    const floors = this._rooms(), all = floors.flatMap((f) => f.rooms), on = all.flatMap((r) => r.lights).filter((s) => s.state === "on"), car = this._carState();
    this._all = on.map((s) => s.entity_id);
    const pill = (a, v, icon, text, cls = "") => `<button class="pill ${cls}" data-a="${a}" data-v="${esc(v)}"><ha-icon icon="mdi:${icon}"></ha-icon>${text}</button>`, pills = [];
    pills.push(on.length ? pill("off", "", "lightbulb-group", this._sure ? `Tap again to turn off all ${on.length}` : `${on.length} light${on.length > 1 ? "s" : ""} on`, this._sure ? "sure" : "") : pill("go", "/light", "lightbulb-group-off", "All lights off"));
    if (car?.lock) pills.push(pill("go", this._config.car_path || "", car.lock === "locked" ? "car-key" : "lock-open-alert", car.lock === "locked" ? "Car locked" : car.lock === "unlocked" ? "Car unlocked" : "Car lock unknown"));
    const move = Object.values(h.states).find((s) => s.entity_id.startsWith("binary_sensor.") && s.attributes.device_class === "motion" && s.state === "on"), ma = move && h.areas[h.entities[move.entity_id]?.area_id || h.devices?.[h.entities[move.entity_id]?.device_id]?.area_id];
    if (move) pills.push(pill("more", move.entity_id, "motion-sensor", `Motion${ma ? ` in ${esc(ma.name)}` : ""}`));
    this._set(".pills", pills.join(""));

    this._set(".floors", floors.map((f) => {
      const n = f.rooms.flatMap((r) => r.lights).filter((s) => s.state === "on"), mix = this._mix(n);
      return `<section class="floor" style="${n.length ? `--f:${mix}` : ""}"><h2>${esc(f.name)}<small>${n.length ? `${n.length} on` : ""}</small></h2><div class="rooms">${f.rooms.map((r) => this._room(r, car)).join("")}</div></section>`;
    }).join(""));

    const side = [];
    if (car) {
      const km = car.range?.attributes.unit_of_measurement === "km", where = car.chg ? "Charging" : car.busy ? "Climate on" : car.plug === "on" ? "Plugged in" : car.loc === "home" ? "At home" : car.loc === "not_home" ? "Out" : "";
      const [a, b] = L.colors(look, car.chg ? "charging" : car.pct !== null && car.pct <= 20 ? "low" : car.lock === "unlocked" ? "alert" : "calm"), miles = ok(car.range) ? Math.round(+car.range.state) : "–";
      side.push(`<a class="car" style="--n1:${a};--n2:${b}${car.chg ? ";--sp:3.8s" : ""}" href="${esc(this._config.car_path || "#")}" data-a="go" data-v="${esc(this._config.car_path || "")}">${this._dash ? L.scanner(22, car.chg || car.busy) : ""}<h2>${esc(car.name)}</h2><strong>${this._dash ? `<span role="img" aria-label="${miles}">${L.digits(miles)}</span>` : miles}</strong><p>${km ? "km" : "miles"} of range</p><p>${[car.pct === null ? "" : car.pct + "%", where].filter(Boolean).join(", ")}</p>${this._config.car_image ? `<img alt="" src="${esc(this._config.car_image)}">` : ""}<div class="batt"><i style="width:${car.pct ?? 0}%"></i></div></a>`);
    }
    const names = new Set();
    for (const r of all) for (const m of r.media) { if (names.size > 2 || names.has(r.area_id)) continue; names.add(r.area_id); const a = m.attributes; side.push(`<button class="row" data-a="more" data-v="${esc(m.entity_id)}"><ha-icon icon="mdi:${/tv/i.test(a.device_class || a.friendly_name) ? "television" : "speaker"}"></ha-icon><span><b>${esc(a.media_title || a.app_name || a.source || `${a.friendly_name || "Media"} is on`)}</b><small>${esc(r.name)}</small></span></button>`); }
    for (const s of Object.values(h.states)) if (s.entity_id.startsWith("todo.") && ok(s)) side.push(`<button class="row" data-a="go" data-v="/todo?entity_id=${esc(s.entity_id)}"><ha-icon icon="mdi:cart-outline"></ha-icon><span><b>${esc(s.attributes.friendly_name || "List")}</b><small>${+s.state ? `${s.state} item${+s.state > 1 ? "s" : ""}` : "Nothing on it"}</small></span></button>`);
    this._set(".side", side.join(""));
    this._set(".err", esc(this._err || ""));
  }
  _mix(on) {
    if (!on.length) return "#3a3d4c"; const t = [0, 0, 0]; let k = 0;
    for (const s of on) { const b = (s.attributes.brightness ?? 255) / 255 + 0.05, c = this._rgb(s); c.forEach((v, i) => { t[i] += v * v * b; }); k += b; }
    return `rgb(${t.map((v) => Math.round(Math.sqrt(v / k))).join()})`;
  }
  _room(r, car) {
    const on = r.lights.filter((s) => s.state === "on"), n = r.lights.length, dead = n && r.lights.every((s) => s.state === "unavailable"), k = on.length ? on.reduce((t, s) => t + (s.attributes.brightness ?? 255) / 255, 0) / n : 0;
    const mine = car && car.area === r.area_id, here = mine && car.loc === "home";
    const text = on.length ? (on.length === n ? (n === 1 ? "On" : `All ${n} on`) : `${on.length} of ${n} on`) : dead ? "Not responding" : n ? "Lights off" : mine ? `${car.name} ${car.loc === "home" ? "is here" : "is out"}` : r.media.length ? "Playing" : r.move !== undefined ? (r.move ? "Motion now" : "No motion") : r.plays ? "Nothing playing" : "No lights yet";
    return `<div class="room ${on.length ? "on" : ""} ${here ? "garage" : ""}" style="--l:${this._mix(on)};--k:${(0.4 + k * 0.5).toFixed(2)}"><a class="open" href="/home/areas-${esc(r.area_id)}" data-a="go" data-v="/home/areas-${esc(r.area_id)}"><ha-icon icon="${esc(r.icon || "mdi:texture-box")}"></ha-icon><b>${esc(r.name)}</b><small>${esc(text)}</small>${here && !n && this._dash ? LOOK().scanner(14, car.chg || car.busy) : ""}<span class="tubes">${r.lights.map((s) => (s.state === "on" ? `<i class="lit" style="--b:rgb(${this._rgb(s).join()})"></i>` : "<i></i>")).join("")}</span></a>${n && !dead ? `<button class="sw" data-a="room" data-v="${esc(r.area_id)}" aria-pressed="${!!on.length}" aria-label="${on.length ? "Turn off" : "Turn on"} ${esc(r.name)} lights"><ha-icon icon="mdi:power"></ha-icon></button>` : ""}</div>`;
  }

  /* ---------- actions ---------- */
  _act(a, v) {
    if (a === "go") return v && this._go(v);
    if (a === "fly") { this._fly = this._asked = true; HomeHubCard.flew = 0; clearTimeout(this._later); return this._shoot(); }
    if (a === "more") return this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: v } }));
    if (a === "room") { const r = this._rooms().flatMap((f) => f.rooms).find((x) => x.area_id === v); if (!r) return; const on = r.lights.filter((s) => s.state === "on"); return this._light(on.length ? "turn_off" : "turn_on", (on.length ? on : r.lights.filter((s) => s.state !== "unavailable")).map((s) => s.entity_id)); }
    if (a === "off") {
      clearTimeout(this._st);
      if (!this._sure) { this._sure = true; this._st = setTimeout(() => { this._sure = false; this._draw(); }, 5000); return this._draw(); }
      this._sure = false; this._light("turn_off", this._all); this._draw();
    }
  }
  async _light(service, ids) {
    this._err = ""; this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "light" }));
    try { await this._hass.callService("light", service, { entity_id: ids }); } catch (e) { this._err = `That didn't work: ${e?.message || "unknown error"}`; this._draw(); }
  }
}
const CSS_esc = (s) => (window.CSS?.escape ? window.CSS.escape(s) : s);
if (!customElements.get("home-hub-card")) customElements.define("home-hub-card", HomeHubCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "home-hub-card", name: "Home Hub", description: "A living home screen: 3D house, glowing rooms, weather and car", preview: false });
