/* EV9 Card for Home Assistant. No other plugins needed.
 * Reads the vehicle from the "Kia Uvo / Hyundai Bluelink" (kia_uvo) integration. */
const VERSION = "0.2.0";
const PLATFORM = "kia_uvo";
const CONFIRM_MS = 5000;        // unlock must be tapped twice within this time
const LIMIT_SEND_DELAY = 1500;  // several taps on a limit become one command
const REFRESH_COOLDOWN = 300000; // waking the car too often drains its 12V battery

// name -> [domain, translation_key used by the integration]
const PARTS = {
  battery: ["sensor", "ev_battery_percentage"],
  range: ["sensor", "ev_driving_range"],
  power: ["sensor", "ev_charging_power"],
  minutesLeft: ["sensor", "ev_estimated_current_charge_duration"],
  updated: ["sensor", "last_updated_at"],
  battery12v: ["sensor", "car_battery_percentage"],
  charging: ["binary_sensor", "ev_battery_is_charging"],
  plugged: ["binary_sensor", "ev_battery_is_plugged_in"],
  tires: ["binary_sensor", "tire_pressure_all_warning_is_on"],
  lock: ["lock", "door_lock"],
  climate: ["climate", "climate_control"],
  chargeSwitch: ["switch", "ev_charging"],
  limitAc: ["number", "ev_charge_limits_ac"],
  limitDc: ["number", "ev_charge_limits_dc"],
  refresh: ["button", "force_refresh"],
  odometer: ["sensor", "odometer"],
  service: ["sensor", "next_service_distance"],
};
const OPENINGS = {
  front_left_door_is_open: "Front left door",
  front_right_door_is_open: "Front right door",
  back_left_door_is_open: "Back left door",
  back_right_door_is_open: "Back right door",
  trunk_is_open: "Trunk",
  hood_is_open: "Hood",
  sunroof_is_open: "Sunroof",
};

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const known = (s) => s && !["unknown", "unavailable", ""].includes(s.state);
const num = (s) => (known(s) && Number.isFinite(+s.state) ? +s.state : null);

function ago(date) {
  const m = Math.max(0, Math.round((Date.now() - date) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 2880) return `${Math.round(m / 60)} hr ago`;
  return `${Math.round(m / 1440)} days ago`;
}
function duration(s) {
  let m = num(s);
  if (!m) return "";
  const unit = s.attributes.unit_of_measurement;
  if (unit === "h") m *= 60;
  if (unit === "s") m /= 60;
  m = Math.round(m);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr ${m % 60} min`;
}

const CSS = `
:host{display:block;container-type:inline-size}
*{box-sizing:border-box;min-width:0}
ha-card{display:block;overflow:hidden;border:0;border-radius:var(--ha-card-border-radius,20px);background:#141517;color:#f3f4f5;--glow:#cfd6dc;--dim:#a9afb5}
.wrap{display:grid}
/* studio */
.stage{position:relative;overflow:hidden;min-height:430px;display:flex;flex-direction:column;background:#1b1d20;isolation:isolate}
.stage.charging{--glow:#5fe3c8}.stage.low{--glow:#ff8a66}
.wall,.floor,.aura,.streak{position:absolute;pointer-events:none}
.wall{inset:0 0 27% 0;z-index:-3;background:radial-gradient(70% 95% at 50% 82%,#c9ced3 0,#8b9198 28%,#41454a 62%,#1b1d20 100%)}
.night .wall{background:radial-gradient(70% 95% at 50% 84%,#8f979f 0,#545a61 30%,#292c30 64%,#141517 100%)}
.floor{inset:73% 0 0 0;z-index:-3;background:linear-gradient(#5d6268,#26282b 45%,#141517)}
.night .floor{background:linear-gradient(#3d4146,#1d1f21 45%,#141517)}
.aura{inset:0;z-index:-2;opacity:0;transition:opacity 1.2s;background:radial-gradient(62% 60% at 50% 66%,var(--glow),transparent 72%)}
.charging .aura{opacity:.55}.low .aura{opacity:.42}
.top{display:flex;align-items:center;gap:10px;padding:18px 20px 0;font-size:15px;text-shadow:0 1px 6px #0009}
.top b{font-size:19px;flex:1}
.nums{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:10px 20px 0;text-shadow:0 2px 14px #000a}
.nums strong{font-size:84px;line-height:.95;font-weight:600;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.nums small{display:block;font-size:16px;font-weight:500}
.nums .pct{text-align:right;font-size:34px;line-height:1.1;font-weight:600;padding-top:6px}
.car{position:relative;width:min(100%,900px);margin:auto auto 0;transform:translate(calc(2% + var(--px,0px)),0)}
.car img{display:block;width:100%;height:auto;-webkit-user-drag:none}
.car svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.enter .car{animation:arrive 1.3s cubic-bezier(.16,.8,.24,1)}
@keyframes arrive{from{transform:translateX(70%);opacity:0}}
.lights,.cabin{opacity:0;transition:opacity .9s}
.lit .lights{opacity:1}.warm .cabin,.cool .cabin{opacity:.8}
.enter:not(.lit) .lights{animation:hello 2.4s 1s both}
@keyframes hello{0%,30%,60%,100%{opacity:0}12%,45%{opacity:1}}
.cabin{fill:#ffb066}.cool .cabin{fill:#7cc4ff}
.warm .cabin,.cool .cabin{animation:breathe 4s ease-in-out infinite}
@keyframes breathe{50%{opacity:.45}}
.streak{left:0;right:0;bottom:13%;height:3px;opacity:0;overflow:hidden;z-index:1;transition:opacity .8s}
.streak i{display:block;width:45%;height:100%;background:linear-gradient(90deg,transparent,var(--glow),#fff,transparent)}
.charging .streak{opacity:1}.charging .streak i{animation:run 2.2s linear infinite}
@keyframes run{from{transform:translateX(230%)}to{transform:translateX(-110%)}}
.gap{flex:1;min-height:24px}
.base{padding:12px 20px 20px;background:linear-gradient(transparent,#141517 38%);margin-top:-14px;z-index:2}
.bar{position:relative;height:14px;border-radius:7px;background:#ffffff24;margin:12px 0 12px}
.fill{position:relative;overflow:hidden;height:100%;border-radius:7px;background:#e9edf0;transition:width 1.4s cubic-bezier(.2,.8,.2,1)}
.charging .fill,.low .fill{background:var(--glow)}
.charging .fill::after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,#fffc,transparent);animation:shine 2s linear infinite}
@keyframes shine{from{transform:translateX(-100%)}to{transform:translateX(280%)}}
.mark{position:absolute;top:-5px;bottom:-5px;width:3px;margin-left:-1px;border-radius:2px;background:#fff}
.stat{font-size:16px;font-weight:500}
/* panel */
.panel{padding:4px 16px 18px;background:#141517}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.tile{display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:18px;background:#212327}
.tile.wide{grid-column:1/-1}
.tile.alert{background:#4a211b}
.head{display:flex;align-items:center;gap:12px}
.head ha-icon{--mdc-icon-size:26px;width:26px;height:26px;flex:none;color:var(--dim)}
.on .head ha-icon{color:#ffb066}.live .head ha-icon{color:#5fe3c8}.alert .head ha-icon{color:#ff9d86}
.head b{display:block;font-size:16px;line-height:1.25}
.head small{display:block;font-size:14px;line-height:1.35;color:var(--dim)}
.alert small{color:#ffd0c5}
.ctl{display:flex;gap:8px;margin-top:auto}
.limits{display:grid;gap:10px}
.limit{display:flex;align-items:center;gap:10px;justify-content:space-between;font-size:15px}
.limit b{display:block;font-weight:600}.limit small{color:var(--dim);font-size:14px}
button{font:inherit;font-weight:600;font-size:15px;min-height:46px;min-width:46px;padding:0 16px;border-radius:14px;border:0;cursor:pointer;color:#f3f4f5;background:#34373c;transition:transform .12s,background .2s}
button:active{transform:scale(.96)}
button:focus-visible{outline:3px solid #fff;outline-offset:2px}
button:disabled{opacity:.42;cursor:default}
.ctl button{flex:1}
.go{background:#f3f4f5;color:#141517}
.sure{background:#d9442f;color:#fff}
.top button{background:#0006;font-size:14px;min-height:44px}
.step{display:flex;align-items:center;gap:2px;flex:none}
.step button{padding:0;font-size:21px;flex:none}
.step output{width:54px;text-align:center;font-weight:600;font-variant-numeric:tabular-nums}
.facts{display:flex;flex-wrap:wrap;gap:6px 22px;padding:16px 4px 0;font-size:14px;color:var(--dim)}
.facts b{color:#f3f4f5;font-weight:600}
.err{margin:0 0 10px;padding:12px 14px;border-radius:14px;background:#4a211b;font-size:15px}
.err:empty{display:none}
.msg{padding:22px;font-size:16px;line-height:1.5}
@container (max-width:430px){.nums strong{font-size:74px}.stage{min-height:400px}}
@container (min-width:820px){
 .wrap{grid-template-columns:minmax(0,1.75fr) minmax(330px,1fr)}
 .stage{min-height:600px}.nums{padding:16px 32px 0}.top{padding:26px 32px 0}.base{padding:12px 32px 30px}
 .nums strong{font-size:132px}.nums .pct{font-size:52px}.nums small{font-size:19px}
 .panel{padding:24px 22px;align-self:stretch;display:flex;flex-direction:column;justify-content:center}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

// Light overlays drawn over the photo, in the photo's own coordinates (1024 x 454, facing left).
const LIGHTS = `<svg viewBox="0 0 1024 454" preserveAspectRatio="none" aria-hidden="true">
<defs><clipPath id="left"><path d="M-300 0H215V454H-300Z"/></clipPath><linearGradient id="heat" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient><mask id="heatm"><path d="M250 90H870V195H250Z" fill="url(#heat)"/></mask>
<radialGradient id="lamp"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#eaf3ff" stop-opacity=".5"/><stop offset="1" stop-color="#eaf3ff" stop-opacity="0"/></radialGradient></defs>
<g class="cabin" style="mix-blend-mode:screen" fill-opacity=".8"><path mask="url(#heatm)" d="M539 106H617V190H494ZM634 109 742 119 754 189 637 190ZM754 121 853 137 808 189H771ZM275 181 380 105 520 93 437 180Z"/></g>
<g class="lights" style="mix-blend-mode:screen"><ellipse cx="205" cy="272" rx="420" ry="62" fill="url(#lamp)" clip-path="url(#left)" opacity=".75"/>
<circle cx="212" cy="260" r="120" fill="url(#lamp)"/>
<g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M312 207 262 220 243 290 179 303" stroke-width="22" opacity=".2"/><path d="M312 207 262 220 243 290 179 303" stroke-width="12" opacity=".35"/><path d="M312 207 262 220 243 290 179 303" stroke-width="5"/></g></g></svg>`;

class Ev9Card extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return {
      schema: [
        { name: "device", selector: { device: { integration: PLATFORM } } },
        { name: "name", selector: { text: {} } },
        { name: "image", selector: { image: { original: true } } },
        { name: "light_effects", selector: { boolean: {} } },
        { name: "read_only", selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({
        device: "Car (only needed if you have more than one)",
        name: "Name shown on the card",
        image: "Photo of your car (a PNG with a see-through background looks best)",
        light_effects: "Light up the headlights and windows (photo must be the front view, facing left)",
        read_only: "Hide the controls (view only)",
      })[s.name],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._busy = {};
    this._draft = {};
    this._timers = {};
    this.shadowRoot.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]");
      if (b && !b.disabled) this._act(b.dataset.a);
    });
  }
  setConfig(config) { this._config = config || {}; this._sig = null; this._built = false; this._draw(); }
  set hass(hass) { this._hass = hass; this._draw(); }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  connectedCallback() { this._clock = setInterval(() => this._draw(true), 60000); this._draw(true); }
  disconnectedCallback() {
    clearInterval(this._clock);
    Object.values(this._timers).forEach(clearTimeout);
    this._timers = {}; this._draft = {}; this._sure = false;
  }

  _find() {
    const mine = Object.values(this._hass.entities || {}).filter((e) => e.platform === PLATFORM);
    const isBattery = (e) => e.translation_key === "ev_battery_percentage";
    const device = this._config.device || mine.find(isBattery)?.device_id || mine[0]?.device_id;
    const car = mine.filter((e) => e.device_id === device);
    const get = (domain, key) => {
      const e = car.find((x) => x.translation_key === key && x.entity_id.startsWith(domain + "."));
      return e && this._hass.states[e.entity_id];
    };
    const s = {};
    for (const [k, [d, t]] of Object.entries(PARTS)) s[k] = get(d, t);
    s.openings = Object.entries(OPENINGS).map(([k, label]) => [label, get("binary_sensor", k)]);
    s.found = car.length > 0;
    s.name = this._config.name || this._hass.devices?.[device]?.name_by_user || this._hass.devices?.[device]?.name || "EV9";
    return s;
  }

  _build() {
    const image = this._config.image;
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
      <section class="stage enter"><div class="wall"></div><div class="floor"></div><div class="aura"></div>
        <div class="top"></div>
        <div class="nums"><div><strong>–</strong><small></small></div><div class="pct"></div></div>
        <div class="gap"></div>
        ${image ? `<div class="car"><img alt="" src="${esc(image)}">${this._config.light_effects ? LIGHTS : ""}</div>` : ""}
        <div class="streak"><i></i></div>
        <div class="base"><div class="bar" role="img"><div class="fill" style="width:0"></div><div class="mark" hidden></div></div><div class="stat"></div></div>
      </section>
      <section class="panel"><div class="err" role="alert"></div><div class="tiles"></div><div class="facts"></div></section>
    </div></ha-card>`;
    this._parts = {};
    const stage = this._q(".stage");
    stage.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      stage.style.setProperty("--px", `${((e.clientX - r.left) / r.width - 0.5) * -14}px`);
    });
    // The arrival animation plays once, not every time the data changes.
    setTimeout(() => stage.classList.remove("enter"), 3600);
    this._built = true;
  }
  _q(sel) { return this.shadowRoot.querySelector(sel); }
  // Only touches the page when something changed, so animations keep running.
  _set(sel, html) {
    if (this._parts[sel] === html) return;
    this._parts[sel] = html;
    const focused = this.shadowRoot.activeElement?.dataset?.a;
    const el = this._q(sel);
    el.innerHTML = html;
    if (focused && !this.shadowRoot.activeElement) el.querySelector(`[data-a="${focused}"]`)?.focus();
  }
  _count(to) {
    const el = this._q(".nums strong");
    if (this._shown === to && el.textContent !== "–") return;
    cancelAnimationFrame(this._raf);
    const from = this._shown ?? 0;
    this._shown = to;
    if (to === null) { el.textContent = "–"; return; }
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || document.hidden) { el.textContent = to; return; }
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - start) / 1200));
      el.textContent = Math.round(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  _draw(force) {
    if (!this._hass || !this._config) return;
    const s = this._find();
    const sun = this._hass.states["sun.sun"]?.state;
    const sig = JSON.stringify([s, sun, this._busy, this._draft, this._sure, this._error]);
    if (!force && sig === this._sig) return;
    this._sig = sig;
    this._s = s;
    if (!s.found) {
      this._built = false;
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="msg"><b>No Kia found yet.</b><br>Add the Kia Uvo / Hyundai Bluelink integration under Settings, Devices &amp; services, and sign in. Your car will then appear here by itself.</div></ha-card>`;
      return;
    }
    if (!this._built) { this._shown = undefined; this._build(); }
    this._update(s, sun);
  }

  _btn(a, label, cls = "", off = false) {
    const busy = this._busy[a.split(":")[0]];
    return `<button data-a="${a}" class="${cls}" ${off || busy ? "disabled" : ""}>${busy ? "Sending…" : label}</button>`;
  }
  _stepper(key, label, value, suffix, min, max, off) {
    return `<div class="step"><button data-a="${key}:down" aria-label="Lower ${label}" ${off || value <= min ? "disabled" : ""}>−</button><output>${value}${suffix}</output><button data-a="${key}:up" aria-label="Raise ${label}" ${off || value >= max ? "disabled" : ""}>+</button></div>`;
  }

  _update(s, sun) {
    const view = !!this._config.read_only;
    const pct = num(s.battery), range = num(s.range), kw = num(s.power);
    const charging = s.charging?.state === "on", plugged = s.plugged?.state === "on";
    const fast = charging && kw > 25;
    const limitKey = fast ? "limitDc" : "limitAc";
    const limit = this._draft[limitKey] ?? num(s[limitKey]);
    const left = duration(s.minutesLeft);
    const lock = s.lock?.state;
    const climateOn = known(s.climate) && s.climate.state !== "off";
    const open = s.openings.filter(([, e]) => e?.state === "on").map(([l]) => l);
    const readable = s.openings.some(([, e]) => known(e));
    const temp = s.climate ? this._temp() : 70;
    const warm = temp >= (temp < 45 ? 21 : 70);

    // Scene
    const stage = this._q(".stage");
    const on = (name, yes) => stage.classList.toggle(name, !!yes);
    on("charging", charging);
    on("low", !charging && pct !== null && pct <= 20);
    on("lit", lock === "unlocked" || open.length);
    on("warm", climateOn && warm);
    on("cool", climateOn && !warm);
    on("night", sun === "below_horizon");

    const when = known(s.updated) ? new Date(s.updated.state) : null;
    const old = when && Date.now() - when > 12 * 3600000;
    const fresh = when && !isNaN(when) ? `${old ? "Old data: " : "Updated "}${ago(when)}` : "Update time unknown";
    const cooling = Date.now() - (this._refreshed || 0) < REFRESH_COOLDOWN;
    this._set(".top", `<b>${esc(s.name)}</b><span>${fresh}</span>${view || !s.refresh ? "" : this._btn("refresh", cooling ? "Asked" : "Refresh", "", cooling)}`);
    this._count(range === null ? null : Math.round(range));
    const unit = s.range?.attributes.unit_of_measurement || "mi";
    this._set(".nums small", unit === "km" ? "kilometers of range" : "miles of range");
    this._set(".pct", pct === null ? "–" : `${Math.round(pct)}%`);
    this._q(".fill").style.width = `${Math.max(0, Math.min(100, pct ?? 0))}%`;
    this._q(".bar").setAttribute("aria-label", `Battery ${pct === null ? "unknown" : Math.round(pct) + " percent"}`);
    const mark = this._q(".mark");
    mark.hidden = limit === null || limit >= 100;
    mark.style.left = `${limit ?? 0}%`;
    const status = charging
      ? `Charging${kw ? ` at ${Math.round(kw * 10) / 10} kW` : ""}${left ? `, about ${left} left` : ""}`
      : plugged ? "Plugged in, not charging"
      : known(s.plugged) ? "Not plugged in" : "Charging status unavailable";
    this._set(".stat", `${status}${limit !== null && (plugged || charging) ? `. Stops at ${limit}%` : ""}`);

    // Controls
    const tiles = [];
    const tile = (icon, title, detail, control = "", cls = "") =>
      tiles.push(`<div class="tile ${cls}"><div class="head"><ha-icon icon="mdi:${icon}"></ha-icon><div><b>${title}</b><small>${detail}</small></div></div>${control && !view ? `<div class="ctl">${control}</div>` : ""}</div>`);

    if (open.length) tile("car-door", open.length === 1 ? `${open[0]} is open` : `${open.length} things are open`, open.length > 1 ? open.join(", ") : "Close it before you lock", "", "alert wide");
    if (s.lock) {
      if (lock === "locked") tile("lock", "Locked", open.length ? "Something is open" : readable ? "All closed" : "Doors unknown", this._btn("unlock", this._sure ? "Tap to confirm" : "Unlock", this._sure ? "sure" : ""));
      else if (lock === "unlocked") tile("lock-open-variant", "Unlocked", "Not secured", this._btn("lock", "Lock", "go"), "alert");
      else tile("lock-question", "Lock unknown", "Waiting for the car", this._btn("lock", "Lock"));
    }
    if (s.chargeSwitch && (plugged || charging))
      tile("ev-station", charging ? "Charging" : "Plugged in", charging ? "In progress" : "Ready to start", this._btn(charging ? "charge:stop" : "charge:start", charging ? "Stop" : "Start", charging ? "" : "go"), charging ? "live" : "");
    else if (known(s.plugged)) tile("ev-plug-ccs1", "Unplugged", "Plug in to charge");
    if (s.climate) {
      const a = s.climate.attributes;
      const off = !known(s.climate) || this._busy.climate;
      tile(climateOn ? "fan" : "car-seat-heater", "Climate", climateOn ? `Running${a.temperature ? ` at ${a.temperature}°` : ""}` : known(s.climate) ? "Set the cabin before you leave" : "Unavailable",
        climateOn ? this._btn("climate:stop", "Stop")
          : this._stepper("temp", "temperature", temp, "°", a.min_temp ?? 62, a.max_temp ?? 82, off) + this._btn("climate:start", "Start", "go", off), `wide${climateOn ? " on" : ""}`);
    }
    const limits = [["limitAc", "Home limit", "Everyday charging"], ["limitDc", "Fast limit", "DC stations"]].map(([key, label, detail]) => {
      const n = this._draft[key] ?? num(s[key]);
      if (n === null) return "";
      const a = s[key].attributes;
      return `<div class="limit"><span><b>${label}</b><small>${this._busy[key] ? "Sending…" : detail}</small></span>${view ? `<b>${n}%</b>` : this._stepper(key, label, n, "%", a.min ?? 50, a.max ?? 100, this._busy[key])}</div>`;
    }).join("");
    if (limits) tiles.push(`<div class="tile wide limits">${limits}</div>`);
    if (s.tires?.state === "on") tile("car-tire-alert", "Tire pressure warning", "Check all four tires", "", "alert wide");
    const v12 = num(s.battery12v);
    if (v12 !== null && v12 < 60) tile("car-battery", "12V battery is low", `${v12}%. Avoid waking the car until it has been driven or charged`, "", "alert wide");
    this._set(".err", this._error ? esc(this._error) : "");
    this._set(".tiles", tiles.join(""));

    const fact = (label, value) => (value ? `<span>${label} <b>${value}</b></span>` : "");
    const dist = (e) => (num(e) === null ? "" : `${Math.round(num(e)).toLocaleString()} ${esc(e.attributes.unit_of_measurement || "")}`);
    this._set(".facts", fact("Odometer", dist(s.odometer)) + fact("Next service in", dist(s.service)) + fact("Tires", s.tires?.state === "off" ? "OK" : "") + fact("12V battery", v12 === null ? "" : `${Math.round(v12)}%`));
  }

  _temp() {
    const a = this._s?.climate?.attributes || {};
    const v = this._draft.temp ?? a.temperature ?? (a.max_temp && a.max_temp < 50 ? 21 : 70);
    return Math.round(v * 2) / 2;
  }

  _act(action) {
    const [what, dir] = action.split(":");
    const s = this._s;
    if (this._config.read_only) return;
    if (what === "unlock") {
      clearTimeout(this._timers.sure);
      if (!this._sure) {
        this._sure = true;
        this._timers.sure = setTimeout(() => { this._sure = false; this._draw(); }, CONFIRM_MS);
        return this._draw();
      }
      this._sure = false;
      return this._send(what, "lock", "unlock", s.lock);
    }
    if (what === "lock") return this._send(what, "lock", "lock", s.lock);
    if (what === "refresh") { this._refreshed = Date.now(); return this._send(what, "button", "press", s.refresh); }
    if (what === "charge") return this._send(what, "switch", dir === "start" ? "turn_on" : "turn_off", s.chargeSwitch);
    if (what === "climate") {
      // One call sets the temperature and starts, so the car is not started twice.
      return dir === "start"
        ? this._send(what, "climate", "set_temperature", s.climate, { temperature: this._temp(), hvac_mode: "auto" })
        : this._send(what, "climate", "set_hvac_mode", s.climate, { hvac_mode: "off" });
    }
    if (what === "temp") {
      const a = s.climate.attributes;
      const step = (a.target_temp_step || 1) * (dir === "up" ? 1 : -1);
      this._draft.temp = Math.min(a.max_temp ?? 82, Math.max(a.min_temp ?? 62, this._temp() + step));
      return this._draw();
    }
    if (what === "limitAc" || what === "limitDc") {
      const a = s[what].attributes;
      const now = this._draft[what] ?? num(s[what]);
      this._draft[what] = Math.min(a.max ?? 100, Math.max(a.min ?? 50, now + (a.step || 10) * (dir === "up" ? 1 : -1)));
      clearTimeout(this._timers[what]);
      this._timers[what] = setTimeout(async () => {
        const value = this._draft[what];
        if (value !== num(this._s[what])) await this._send(what, "number", "set_value", this._s[what], { value });
        delete this._draft[what];
        this._draw();
      }, LIMIT_SEND_DELAY);
      this._draw();
    }
  }

  async _send(key, domain, service, entity, data = {}) {
    if (!entity || this._busy[key]) return;
    this._busy[key] = true;
    this._error = null;
    this._draw();
    try {
      await this._hass.callService(domain, service, { entity_id: entity.entity_id, ...data });
    } catch (err) {
      this._error = `Kia didn't accept that: ${err?.message || "unknown error"}. Check the car before trying again.`;
      if (key === "refresh") this._refreshed = 0;
    }
    delete this._busy[key];
    this._draw();
  }
}

if (!customElements.get("ev9-card")) customElements.define("ev9-card", Ev9Card);
window.customCards = window.customCards || [];
window.customCards.push({ type: "ev9-card", name: "EV9 Card", description: "Range, charging, climate and locks for a Kia EV", preview: false });
console.info(`EV9 Card ${VERSION}`);
