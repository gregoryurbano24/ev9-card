/* EV9 Card for Home Assistant. No other plugins needed.
 * Reads the vehicle from the "Kia Uvo / Hyundai Bluelink" (kia_uvo) integration. */
const VERSION = "0.1.0";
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
ha-card{display:block;overflow:hidden;color:var(--primary-text-color,#12262d);background:var(--ha-card-background,var(--card-background-color,#fff));border-radius:var(--ha-card-border-radius,16px)}
.hero{background:#0d4a5a;color:#fff;padding:18px 20px 22px}
.top{display:flex;align-items:center;gap:8px;font-size:15px}
.top b{font-size:18px;flex:1}
.photo{display:block;width:100%;max-height:190px;object-fit:contain;margin:8px 0}
.nums{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:14px 0 10px}
.nums strong{font-size:64px;line-height:1;font-weight:600;letter-spacing:-.02em}
.nums span{font-size:20px}
.nums .pct{font-size:30px;font-weight:600}
.pack{position:relative;height:64px;border:3px solid #fff;border-radius:14px;padding:5px;margin-right:10px}
.pack::after{content:"";position:absolute;right:-11px;top:18px;width:7px;height:22px;background:#fff;border-radius:0 5px 5px 0}
.track{position:relative;height:100%}
.fill{height:100%;border-radius:7px;background:#7fe0cf;transition:width .6s}
.low .fill{background:#ff9d7a}
.on .fill{animation:p 2s ease-in-out infinite}
@keyframes p{50%{opacity:.65}}
.mark{position:absolute;top:-5px;bottom:-5px;width:3px;background:#fff}
.stat{margin-top:12px;font-size:16px}
.body{padding:6px 20px 14px}
.row{display:flex;align-items:center;gap:12px;min-height:68px;border-bottom:1px solid var(--divider-color,#dfe7e9)}
.row:last-child{border:0}
.row>div:first-child{flex:1}
.row b{display:block;font-size:16px}
.row small{display:block;font-size:14px;color:var(--secondary-text-color,#52676e)}
.warn b,.warn small,.err{color:var(--error-color,#b3261e)}
button{font:inherit;font-weight:600;font-size:15px;min-height:44px;min-width:44px;padding:0 16px;border-radius:12px;border:0;cursor:pointer;color:inherit;background:var(--secondary-background-color,#e8eff1)}
button:focus-visible{outline:3px solid var(--primary-color,#0d7f94);outline-offset:2px}
button:disabled{opacity:.45;cursor:default}
.go{background:#0d4a5a;color:#fff}
.sure{background:#b3261e;color:#fff}
.hero button{background:#ffffff26;color:#fff;font-size:14px}
.step{display:flex;align-items:center;gap:4px}
.step button{padding:0;font-size:20px}
.step output{width:52px;text-align:center;font-weight:600}
.err{padding:12px 0;font-size:15px}
.msg{padding:20px;font-size:16px;line-height:1.5}
@container (min-width:620px){
 .wrap{display:grid;grid-template-columns:1.1fr 1fr}
 .hero{display:flex;flex-direction:column;justify-content:center;padding:28px}
 .nums strong{font-size:84px}.pack{height:84px}.pack::after{top:28px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

class Ev9Card extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return {
      schema: [
        { name: "device", selector: { device: { integration: PLATFORM } } },
        { name: "name", selector: { text: {} } },
        { name: "image", selector: { text: {} } },
        { name: "read_only", selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({
        device: "Car (only needed if you have more than one)",
        name: "Name shown on the card",
        image: "Photo of your car, e.g. /local/ev9.png (optional)",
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
  setConfig(config) { this._config = config || {}; this._sig = null; this._draw(); }
  set hass(hass) { this._hass = hass; this._draw(); }
  getCardSize() { return 8; }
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

  _draw(force) {
    if (!this._hass || !this._config) return;
    const s = this._find();
    const sig = JSON.stringify([s, this._busy, this._draft, this._sure, this._error, this._config]);
    if (!force && sig === this._sig) return;
    this._sig = sig;
    this._s = s;
    const focused = this.shadowRoot.activeElement?.dataset?.a;
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card>${s.found ? this._html(s) : `<div class="msg"><b>No Kia found yet.</b><br>Add the Kia Uvo / Hyundai Bluelink integration under Settings, Devices &amp; services, and sign in. Your car will then appear here by itself.</div>`}</ha-card>`;
    if (focused) this.shadowRoot.querySelector(`[data-a="${focused}"]`)?.focus();
  }

  _btn(a, label, cls = "", off = false) {
    const busy = this._busy[a.split(":")[0]];
    return `<button data-a="${a}" class="${cls}" ${off || busy ? "disabled" : ""}>${busy ? "Sending…" : label}</button>`;
  }
  _stepper(key, label, value, suffix, min, max, off) {
    return `<div class="step"><button data-a="${key}:down" aria-label="Lower ${label}" ${off || value <= min ? "disabled" : ""}>−</button><output>${value}${suffix}</output><button data-a="${key}:up" aria-label="Raise ${label}" ${off || value >= max ? "disabled" : ""}>+</button></div>`;
  }

  _html(s) {
    const view = !!this._config.read_only;
    const pct = num(s.battery), range = num(s.range), kw = num(s.power);
    const charging = s.charging?.state === "on", plugged = s.plugged?.state === "on";
    const fast = charging && kw > 25;
    const limitKey = fast ? "limitDc" : "limitAc";
    const limit = this._draft[limitKey] ?? num(s[limitKey]);
    const left = duration(s.minutesLeft);

    const status = charging
      ? `Charging${kw ? ` at ${Math.round(kw * 10) / 10} kW` : ""}${left ? `, about ${left} left` : ""}`
      : plugged ? "Plugged in, not charging"
      : known(s.plugged) ? "Not plugged in" : "Charging status unavailable";

    const when = known(s.updated) ? new Date(s.updated.state) : null;
    const old = when && Date.now() - when > 12 * 3600000;
    const fresh = when && !isNaN(when) ? `${old ? "Old data: " : "Updated "}${ago(when)}` : "Update time unknown";
    const cooling = Date.now() - (this._refreshed || 0) < REFRESH_COOLDOWN;

    const rows = [];
    const row = (title, detail, control = "", warn = false) =>
      rows.push(`<div class="row${warn ? " warn" : ""}"><div><b>${title}</b><small>${detail}</small></div>${view ? "" : control}</div>`);

    if (this._error) rows.push(`<div class="err" role="alert">${esc(this._error)}</div>`);

    const open = s.openings.filter(([, e]) => e?.state === "on").map(([l]) => l);
    const readable = s.openings.some(([, e]) => known(e));
    if (open.length) row(`${open.length === 1 ? `${open[0]} is open` : `${open.length} things are open`}`, open.length > 1 ? open.join(", ") : "Close it before you lock", "", true);

    if (s.lock) {
      const l = s.lock.state;
      if (l === "locked") row("Locked", open.length ? "Something is still open" : readable ? "Everything reported is closed" : "Door status unavailable", this._btn("unlock", this._sure ? "Tap to confirm" : "Unlock", this._sure ? "sure" : ""));
      else if (l === "unlocked") row("Unlocked", "Doors are not locked", this._btn("lock", "Lock", "go"), true);
      else row("Lock status unavailable", "Waiting for the car", this._btn("lock", "Lock"));
    }
    if (s.climate) {
      const on = known(s.climate) && s.climate.state !== "off";
      const a = s.climate.attributes;
      const t = this._temp();
      const off = !known(s.climate) || this._busy.climate;
      row("Climate", on ? `Running${a.temperature ? ` at ${a.temperature}°` : ""}` : known(s.climate) ? "Off" : "Unavailable",
        on ? this._btn("climate:stop", "Stop")
           : this._stepper("temp", "temperature", t, "°", a.min_temp ?? 62, a.max_temp ?? 82, off) + this._btn("climate:start", "Start", "go", off));
    }
    if (s.chargeSwitch && (plugged || charging))
      row("Charging", charging ? "In progress" : "Ready to start", this._btn(charging ? "charge:stop" : "charge:start", charging ? "Stop" : "Start", charging ? "" : "go"));
    for (const [key, label, detail] of [["limitAc", "Home charge limit", "Everyday AC charging"], ["limitDc", "Fast charge limit", "DC stations on the road"]]) {
      const n = this._draft[key] ?? num(s[key]);
      if (n === null) continue;
      const a = s[key].attributes;
      row(label, this._busy[key] ? "Sending…" : view ? `${n}%` : detail, this._stepper(key, label, n, "%", a.min ?? 50, a.max ?? 100, this._busy[key]));
    }
    if (s.tires?.state === "on") row("Tire pressure warning", "Check all four tires", "", true);
    const v12 = num(s.battery12v);
    if (v12 !== null && v12 < 60) row("12V battery is low", `${v12}%. Avoid waking the car until it has been driven or charged`, "", true);

    return `<div class="wrap"><section class="hero${pct !== null && pct <= 20 ? " low" : ""}${charging ? " on" : ""}">
      <div class="top"><b>${esc(s.name)}</b><span>${fresh}</span>${view || !s.refresh ? "" : this._btn("refresh", cooling ? "Asked" : "Refresh", "", cooling)}</div>
      ${this._config.image ? `<img class="photo" alt="" src="${esc(this._config.image)}">` : ""}
      <div class="nums"><div><strong>${range === null ? "–" : Math.round(range)}</strong> <span>${esc(s.range?.attributes.unit_of_measurement || "mi")} range</span></div><div class="pct">${pct === null ? "–" : Math.round(pct) + "%"}</div></div>
      <div class="pack" role="img" aria-label="Battery ${pct === null ? "unknown" : Math.round(pct) + " percent"}"><div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, pct ?? 0))}%"></div>${limit !== null && limit < 100 ? `<div class="mark" style="left:${limit}%"></div>` : ""}</div></div>
      <div class="stat">${status}${limit !== null && (plugged || charging) ? `. Stops at ${limit}%` : ""}</div>
    </section><section class="body">${rows.join("")}</section></div>`;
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
