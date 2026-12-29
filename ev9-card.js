/* EV9 Card for Home Assistant. No other plugins needed.
 * Reads the vehicle from the "Kia Uvo / Hyundai Bluelink" (kia_uvo) integration. */
const VERSION = "0.17.0";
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
  tracker: ["device_tracker", "location"],
  engine: ["binary_sensor", "engine_is_running"],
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

const clock = (d) => new Date(d).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
// Small per-device memory (countdown, dismissed tips). Works without it if storage is blocked.
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem("ev9-card:" + k)); } catch { return null; } },
  set(k, v) { try { v === null ? localStorage.removeItem("ev9-card:" + k) : localStorage.setItem("ev9-card:" + k, JSON.stringify(v)); } catch { /* fine */ } },
};
const DULL = ["cloudy", "fog", "rainy", "pouring", "lightning-rainy", "snowy", "snowy-rainy", "hail", "lightning"];
const SKYWORD = { "clear-night": "clear", partlycloudy: "partly cloudy", "lightning-rainy": "storms", lightning: "storms", pouring: "heavy rain", rainy: "rain", snowy: "snow", "snowy-rainy": "sleet", "windy-variant": "windy", exceptional: "" };

function skyFor(elevation, isDown) {
  if (elevation === undefined || elevation === null) return isDown ? "night" : "day";
  return elevation < -6 ? "night" : elevation < 8 ? "golden" : "day";
}
function miles(a, b, c, d) {
  const r = Math.PI / 180;
  const h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 7918 * Math.asin(Math.sqrt(h));
}
// What "Get ready" does for the weather outside (always in Fahrenheit here).
function comfortFor(outside, seats) {
  const c = { label: [], data: {} };
  if (outside === null) return c;
  if (outside <= 50) {
    if (seats) { c.data.flseat = "7"; c.data.frseat = "7"; c.label.push("warm front seats"); }
    c.data.steering_wheel = "2"; c.label.push("warm steering wheel");
    if (outside <= 36) { c.data.defrost = true; c.data.heating = "4"; c.label.push("defrost"); }
  } else if (outside >= 80 && seats) {
    c.data.flseat = "4"; c.data.frseat = "4"; c.label.push("cooled front seats");
  }
  return c;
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
/* sky and weather */
.day .wall{background:radial-gradient(75% 90% at 50% 88%,#dfe7ee 0,#9fb0bf 34%,#566370 72%,#2c343c 100%)}
.golden .wall{background:radial-gradient(80% 80% at 50% 96%,#ffd3a1 0,#d98d63 26%,#6b5560 60%,#23242c 100%)}
.golden .floor{background:linear-gradient(#6d5a52,#2a2726 45%,#141517)}
.dull .wall{background:radial-gradient(75% 90% at 50% 88%,#b6bcc1 0,#81888e 34%,#474c51 72%,#25282b 100%)}
.night .wall{background:radial-gradient(75% 85% at 50% 92%,#7d8896 0,#404a58 32%,#1c222c 68%,#0f1217 100%)}
.stars{position:absolute;inset:0 0 40% 0;z-index:-3;opacity:0;transition:opacity 1.5s;background-image:radial-gradient(1.4px 1.4px at 12% 22%,#fff,transparent),radial-gradient(1px 1px at 27% 48%,#fff,transparent),radial-gradient(1.6px 1.6px at 41% 14%,#fff,transparent),radial-gradient(1px 1px at 58% 36%,#fff,transparent),radial-gradient(1.5px 1.5px at 71% 18%,#fff,transparent),radial-gradient(1px 1px at 83% 44%,#fff,transparent),radial-gradient(1.4px 1.4px at 93% 26%,#fff,transparent)}
.night:not(.dull) .stars{opacity:.85}
.ridge{position:absolute;left:0;bottom:27%;width:200%;height:17%;z-index:-3;opacity:.5;fill:#14181d}
.ridge.near{height:9%;opacity:.8;fill:#0f1215}
.moving .ridge{animation:drift 40s linear infinite}.moving .ridge.near{animation-duration:14s}
@keyframes drift{to{transform:translateX(50%)}}
.road{position:absolute;left:0;bottom:19%;width:200%;height:4px;z-index:-1;opacity:0;background:repeating-linear-gradient(90deg,#ffffffb0 0 60px,transparent 60px 150px)}
.moving .road{opacity:.8;animation:road .9s linear infinite}
@keyframes road{from{transform:translateX(-300px)}to{transform:translateX(0)}}
.moving .car img{animation:ride 1.1s ease-in-out infinite}
@keyframes ride{50%{transform:translateY(-2px)}}
/* reactions */
.turn{opacity:0}.blink .turn{animation:turn .42s 4 steps(2,jump-none)}
@keyframes turn{from{opacity:1}to{opacity:0}}
.flash .lights{animation:hello 1.6s both}
.scan{position:absolute;top:8%;bottom:14%;left:0;width:22%;opacity:0;background:linear-gradient(90deg,transparent,#ffffff38,transparent);pointer-events:none}
.busy .scan{opacity:1;animation:scan 1.7s ease-in-out infinite}
@keyframes scan{from{transform:translateX(-100%)}to{transform:translateX(460%)}}
.car{cursor:pointer}
.chips{display:flex;flex-wrap:wrap;gap:8px;padding:12px 20px 0}
.chips span{padding:6px 12px;border-radius:99px;background:#0007;font-size:14px;font-weight:500}
.chips .good{background:#5fe3c8;color:#0c2a25}.chips .count{background:#f3f4f5;color:#141517;font-variant-numeric:tabular-nums;font-weight:600}
/* panel */
.tip{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:12px 12px 12px 16px;border-radius:18px;background:#e9edf0;color:#141517;font-size:15px;font-weight:500}
.tip span{flex:1}.tip button{background:#141517;color:#fff}.tip .x{background:none;color:#141517;padding:0;font-size:20px}
.tip-box:empty{display:none}
.quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px}
.quick:empty{display:none}
.quick button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:88px;padding:10px 4px;border-radius:20px;font-size:14px;line-height:1.2;background:#2b2e33}
.quick ha-icon{--mdc-icon-size:28px;width:28px;height:28px}
.quick .hot{background:#ffb066;color:#2a1600}.quick .go{background:#f3f4f5;color:#141517}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px;padding:4px;border-radius:16px;background:#141517}
.seg button{background:none;color:var(--dim);padding:0 8px}
.seg button[aria-pressed=true]{background:#f3f4f5;color:#141517;opacity:1}
.setrow{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:15px}
.setrow .seg{flex:0 1 210px}
.link{background:none;color:var(--dim);min-height:44px;padding:0;text-align:left;font-weight:500;font-size:14px}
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
 .stage{min-height:600px}.nums{padding:16px 32px 0}.top{padding:26px 32px 0}.chips{padding:14px 32px 0}.base{padding:12px 32px 30px}
 .nums strong{font-size:132px}.nums .pct{font-size:52px}.nums small{font-size:19px}
 .panel{padding:24px 22px;align-self:stretch;display:flex;flex-direction:column;justify-content:center}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

/* ---------- neon ---------- */
// [id, name, color 1, color 2]. "auto" follows what the car is doing, "custom" is a color the viewer picks.
const NEON = [
  ["red", "Red", "#ff1a1a", "#ff5a40"],
  ["auto", "Auto", "", ""],
  ["miami", "Miami", "#ff2fa0", "#22e6ff"],
  ["ice", "Ice", "#38d9ff", "#7d7bff"],
  ["violet", "Violet", "#b44dff", "#ff3fd0"],
  ["toxic", "Toxic", "#8dff3a", "#19ffc2"],
  ["ember", "Ember", "#ff4a26", "#ffb224"],
  ["rainbow", "Rainbow", "#ff2fa0", "#22e6ff"],
  ["custom", "My color", "", ""],
  ["off", "Off", "", ""],
];
// What "auto" and "red" do when something is going on with the car.
const MOODS = {
  auto: { charging: ["#19ffa8", "#38d9ff"], low: ["#ff2d3f", "#ff8a24"], alert: ["#ff7a1a", "#ff2fa0"], warm: ["#ff6a1f", "#ffc04a"], cool: ["#38d9ff", "#8fb8ff"], calm: ["#ff2fa0", "#22e6ff"] },
  red: { charging: ["#ff1a1a", "#ffb020"], low: ["#ff8a00", "#ff1a1a"], alert: ["#ff1a1a", "#ffb020"] },
};
const lum = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
// A dark pick would leave the numbers unreadable on black, so it is lightened until they are clear.
const bright = (hex) => {
  let c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); const top = Math.max(...c), out = (v) => "#" + v.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
  if (lum(hex) >= 0.17) return hex;
  c = top < 12 ? [255, 255, 255] : c.map((v) => v * 255 / top); // same hue at full strength, then toward white if still needed
  for (let k = 0; k <= 1; k += 0.06) { const h = out(c.map((v) => v + (255 - v) * k)); if (lum(h) >= 0.17) return h; }
  return "#ffffff";
};
const inkOn = (hex) => (lum(hex) > 0.17 ? "#0b0710" : "#fff");
// A 1980s style seven-segment number. Unlit segments stay faintly visible, like the real thing.
const LIT = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg", "–": "g" };
const BARS = { a: "M10 2H50L41 13H19Z", b: "M53 5V47L47 52 42 46V16Z", c: "M53 57V99L42 88V58L47 52Z", d: "M10 102H50L41 91H19Z", e: "M7 57V99L18 88V58L13 52Z", f: "M7 5V47L13 52 18 46V16Z", g: "M12 52 18 47H42L48 52 42 57H18Z" };
const digits = (text) => {
  let x = 14, out = "";
  for (const ch of String(text)) {
    if (ch === ":") { out += `<g class="lit" transform="translate(${x})"><path d="M4 30h11v11H4zM4 64h11v11H4z"/></g>`; x += 26; continue; }
    out += `<g transform="translate(${x})">${Object.entries(BARS).map(([k, d]) => `<path class="${LIT[ch]?.includes(k) ? "lit" : ""}" d="${d}"/>`).join("")}</g>`; x += 64;
  }
  return `<svg class="seg7" viewBox="0 0 ${x + 2} 104" aria-hidden="true"><g transform="translate(6) skewX(-6)">${out}</g></svg>`;
};
// The sweeping light: one bright head with a fading tail runs out, a second runs back. Dark gaps on top make the segments.
// Only two things move, which phones and tablets can do without redrawing the page.
// It rests as a steady glow and only sweeps while something is going on (charging, climate, driving, a command, talking).
const scanner = (n = 24, live = false) => `<div class="scanbar${live ? " go" : ""}" style="--n:${n}" aria-hidden="true"><div><i></i><i></i></div></div>`;
const DASH_CSS = `
.seg7{display:block;height:.8em;width:auto;overflow:visible;fill:var(--n1)}
.seg7 path{opacity:.1}.seg7 .lit{opacity:1;fill:color-mix(in srgb,var(--n1) 84%,#fff)}.seg7 g.lit path{opacity:1}
.seg7{filter:drop-shadow(0 0 7px color-mix(in srgb,var(--n1) 75%,transparent)) drop-shadow(0 0 26px color-mix(in srgb,var(--n1) 55%,transparent))}
.scanbar{--h:9px;padding:7px 8px;background:#000;box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--n1) 35%,transparent)}
.scanbar>div{position:relative;height:var(--h);overflow:hidden;background:color-mix(in srgb,var(--n1) 15%,#000)}
.scanbar>div::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--gap,#000) 0 4px,transparent 4px) 0 0/calc((100% - 4px)/var(--n)) 100%}
.scanbar i{position:absolute;top:0;bottom:0;left:0;width:34%;transform:translateX(97%);opacity:.6;background:linear-gradient(90deg,transparent,var(--n1) 50%,transparent)}.scanbar i+i{display:none}
.scanbar.go i,.live .scanbar i{display:block;opacity:1;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--n1) 30%,transparent) 35%,var(--n1) 82%,color-mix(in srgb,var(--n1) 55%,#fff));will-change:transform;transform:translateX(-101%);animation:sweep var(--sp,2.6s) linear infinite}
.scanbar.go i+i,.live .scanbar i+i{background:linear-gradient(270deg,transparent,color-mix(in srgb,var(--n1) 30%,transparent) 35%,var(--n1) 82%,color-mix(in srgb,var(--n1) 55%,#fff));transform:translateX(295%);animation:sweepback var(--sp,2.6s) linear infinite}
@keyframes sweep{0%{transform:translateX(-100%)}50%{transform:translateX(194%)}67%,100%{transform:translateX(295%)}}
@keyframes sweepback{0%{transform:translateX(0)}17%{transform:translateX(-101%)}17.01%,49.9%{transform:translateX(295%)}50%{transform:translateX(294%)}100%{transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){.scanbar.go i,.live .scanbar i{transform:translateX(97%)}}
`;
// Shared with the home page and the 3D house, so one choice colors all of them. Colors only, nothing here reaches the car.
const look = {
  id: (fallback) => { const v = store.get("look") || fallback || "red"; return NEON.some((n) => n[0] === v) ? v : "red"; },
  dash: (fallback) => store.get("dash") ?? fallback !== false,
  colors(id, mood = "calm") {
    if (id === "custom") { const a = bright(store.get("custom") || "#ff1a1a"); return [a, `color-mix(in srgb,${a} 60%,#fff)`]; }
    if (id === "off") return ["#cfd6dc", "#cfd6dc"];
    return MOODS[id]?.[mood] || MOODS[id]?.calm || NEON.find((n) => n[0] === id).slice(2);
  },
  digits, scanner, css: DASH_CSS,
  // What the car and a ChargePoint home charger say about charging right now. The charger is quicker, so it wins when it is there.
  charge(h) {
    const num = (s) => (s && !isNaN(parseFloat(s.state)) ? parseFloat(s.state) : null), all = Object.values(h.entities);
    const kia = (d, k) => { const e = all.find((x) => x.platform === "kia_uvo" && x.translation_key === k && x.entity_id.startsWith(d + ".")); return e && h.states[e.entity_id]; };
    const cp = all.filter((e) => e.platform === "chargepoint").map((e) => h.states[e.entity_id]).filter(Boolean), of = (end) => cp.find((s) => s.entity_id.endsWith(end) && !["unknown", "unavailable"].includes(s.state));
    const pct = num(kia("sensor", "ev_battery_percentage"));
    let on = kia("binary_sensor", "ev_battery_is_charging")?.state === "on", plug = on || kia("binary_sensor", "ev_battery_is_plugged_in")?.state === "on", kw = num(kia("sensor", "ev_charging_power")), left = on ? num(kia("sensor", "ev_estimated_current_charge_duration")) : null, miles = null;
    const cable = of("_charging_cable"), st = of("_charging_status");
    if (cable) { plug = /^plugged/i.test(cable.state); const p = num(of("_power_output")); on = plug && (/^charging/i.test(st?.state || "") || p > 0.2); if (p !== null) kw = p; miles = num(of("_miles_added")); if (!on) left = null; }
    const cl = kia("climate", "climate_control") || h.states[all.find((x) => x.platform === "kia_uvo" && x.entity_id.startsWith("climate."))?.entity_id];
    return { on, plug, pct, kw, left, miles, climate: !!cl && !["off", "unknown", "unavailable"].includes(cl.state) };
  },
  chargeText(e) {
    if (!e.plug) return "";
    const time = e.left > 0 ? `${e.left >= 60 ? Math.floor(e.left / 60) + " hr " : ""}${Math.round(e.left % 60)} min left` : "";
    return `<b>${e.on ? "Charging" : "Plugged in"}${e.pct === null ? "" : ` ${Math.round(e.pct)}%`}</b>${e.on ? `<span>${[e.kw > 0.1 ? `${e.kw.toFixed(1)} kW` : "", time, e.miles >= 1 ? `${Math.round(e.miles)} miles added` : ""].filter(Boolean).join(", ")}</span>` : ""}`;
  },
  // The 3D engine is by far the largest file, so it is only fetched when a page really needs it.
  load3d: () => (look._3d ||= import(new URL(`./home-3d.js?v=${VERSION}`, import.meta.url)).catch((e) => { look._3d = null; throw e; })),
  /* Where the sun is right now, worked out from this device's own clock and the home's location. The server's sun reading is only a
   * fallback, because it stops while the server is asleep and can come back hours behind. */
  sun(h) {
    const lat = h?.config?.latitude, lon = h?.config?.longitude, min = Math.floor(Date.now() / 6e4);
    if (typeof lat !== "number" || typeof lon !== "number") { const s = h?.states["sun.sun"], a = s?.attributes || {}, el = a.elevation ?? 30, down = s ? s.state === "below_horizon" || (s.state !== "above_horizon" && el < -0.83) : false; return { el, az: a.azimuth ?? 180, down, next: a[down ? "next_rising" : "next_setting"] ? new Date(a[down ? "next_rising" : "next_setting"]) : null }; }
    const id = `${min}|${lat}|${lon}`; if (look._sun?.id === id) return look._sun;
    const at = (t) => {
      const R = Math.PI / 180, d = t / 864e5 + 2440587.5 - 2451545, g = (357.529 + 0.98560028 * d) * R, L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = (23.439 - 3.6e-7 * d) * R;
      const dec = Math.asin(Math.sin(e) * Math.sin(L)), H = (280.46061837 + 360.98564736629 * d + lon) * R - Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), p = lat * R;
      return { el: Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H)) / R, az: (Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(p) - Math.sin(p) * Math.cos(H)) / R + 360) % 360 };
    };
    const t0 = min * 6e4, now = at(t0), down = now.el < -0.833; let next = look._sun?.next, was = look._sun;
    if (!was || was.down !== down || was.lat !== lat || !next || next < t0 || next - t0 > 9e7) { next = null; for (let t = t0; t < t0 + 1728e5 && !next; t += 6e5) if (at(t + 6e5).el < -0.833 !== down) { let a = t, b = t + 6e5; while (b - a > 2e4) { const m = (a + b) / 2; if (at(m).el < -0.833 !== down) b = m; else a = m; } next = new Date(b); } }
    return (look._sun = { id, lat, ...now, down, next });
  },
  weather: (box) => new Weather(box),
  version: VERSION,
};
window.ev9Look = look;
// Registered so the browser can fade from one neon color to the next.
for (const [name, v] of [["--n1", "#ff1a1a"], ["--n2", "#ff5a40"]]) try { window.CSS.registerProperty({ name, syntax: "<color>", inherits: true, initialValue: v }); } catch { /* already there, or not supported */ }
const HEX = (() => {
  const R = 62, H = R * Math.sqrt(3), out = [];
  for (let c = 0; c < 12; c++) for (let r = 0; r < 5; r++) {
    if ((c * 7 + r * 5) % 9 === 0 || (c < 4 && r < 2)) continue; // gaps, and quiet space behind the numbers
    const x = 60 + c * R * 1.5, y = 30 + r * H + (c % 2 ? H / 2 : 0);
    const d = Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${(x + Math.cos(i * Math.PI / 3) * (R - 5)).toFixed(1)} ${(y + Math.sin(i * Math.PI / 3) * (R - 5)).toFixed(1)}`).join("") + "Z";
    out.push(`<g class="hx ${(c + r) % 3 === 0 ? "b" : ""}" style="--i:${(c * 3 + r * 5) % 13}"><path d="${d}" stroke-width="15" opacity=".13"/><path d="${d}" stroke-width="7" opacity=".3"/><path d="${d}" stroke-width="2.4"/><path class="core" d="${d}" stroke-width="1"/></g>`);
  }
  return `<svg class="hex" viewBox="0 0 1130 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out.join("")}</svg>`;
})();
const NEON_CSS = `
.hex,.grid,.under,.car .mirror,.tube,.spill{display:none}
.neo{transition:--n1 1.2s,--n2 1.2s}
.neo.rainbow{animation:spectrum 14s linear infinite paused}.neo.rainbow.live{animation-play-state:running}
@keyframes spectrum{0%,100%{--n1:#ff2fa0;--n2:#22e6ff}20%{--n1:#ff8a1f;--n2:#ff2fa0}40%{--n1:#9dff3a;--n2:#ffb224}60%{--n1:#19ffc2;--n2:#8dff3a}80%{--n1:#5b7bff;--n2:#c04dff}}
.neo ha-card,.neo.wrap{background:#08080d}
.neo .stage{background:#08080d;--glow:var(--n1)}
.neo .wall{background:radial-gradient(62% 72% at 52% 96%,color-mix(in srgb,var(--n1) 46%,#0b0b14) 0,color-mix(in srgb,var(--n2) 16%,#0b0b13) 46%,#07070c 100%)}
.neo .floor{background:linear-gradient(color-mix(in srgb,var(--n1) 30%,#0a0a11),#08080d 62%)}
.neo .stars,.neo .ridge{opacity:0}
.neo .hex{display:block;position:absolute;inset:0 0 27% 0;width:100%;height:73%;z-index:-3;fill:none;stroke:var(--n1);opacity:.62;-webkit-mask:linear-gradient(100deg,transparent 14%,#000 52%),linear-gradient(#000,#000);mask:linear-gradient(100deg,transparent 14%,#000 52%)}
.hex .b{stroke:var(--n2)}.hex .core{stroke:#fff;opacity:.75}
.live .hx{animation:hum 6s calc(var(--i)*-.9s) ease-in-out infinite}
@keyframes hum{0%,100%{opacity:1}50%{opacity:.42}}
.enter .hx{animation:strike 1.1s calc(var(--i)*.09s) both}
@keyframes strike{0%,18%,30%,46%{opacity:0}12%,24%,40%{opacity:.9}100%{opacity:1}}
.neo .grid{display:block;position:absolute;left:-40%;right:-40%;top:73%;height:60%;z-index:-2;transform:perspective(420px) rotateX(64deg);transform-origin:50% 0;overflow:hidden;-webkit-mask:linear-gradient(#000,transparent 82%);mask:linear-gradient(#000,transparent 82%);opacity:.5}
.neo .grid::before{content:"";position:absolute;left:0;right:0;top:-74px;bottom:0;background:linear-gradient(90deg,color-mix(in srgb,var(--n2) 70%,transparent) 0 2px,transparent 2px) 50% 0/74px 74px,linear-gradient(color-mix(in srgb,var(--n2) 70%,transparent) 0 2px,transparent 2px) 0 0/74px 74px}
.neo .moving .grid::before,.neo .moving.stage .grid::before,.neo .show .grid::before,.neo .charging .grid::before{will-change:transform;animation:roll 1.1s linear infinite}
.neo .charging .grid::before{animation-duration:4s}
@keyframes roll{to{transform:translateY(74px)}}
.neo .aura{opacity:.34;mix-blend-mode:screen}
.neo .tube{display:block;position:absolute;left:0;right:0;top:73%;height:3px;margin-top:-2px;z-index:-2;background:linear-gradient(90deg,var(--n2),#fff 30%,#fff 70%,var(--n1));box-shadow:0 0 10px 2px var(--n1),0 0 34px 8px color-mix(in srgb,var(--n1) 55%,transparent);opacity:.85}
.neo .car>img:not(.mirror){filter:drop-shadow(0 0 1.5px var(--n1)) drop-shadow(0 0 12px color-mix(in srgb,var(--n1) 60%,transparent)) drop-shadow(0 -3px 22px color-mix(in srgb,var(--n2) 34%,transparent))}
.neo .under{display:block;position:absolute;z-index:-1;left:3%;right:1%;bottom:-7%;height:26%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--n1) 35%,#fff),var(--n1) 22%,color-mix(in srgb,var(--n1) 62%,transparent) 42%,color-mix(in srgb,var(--n1) 24%,transparent) 66%,color-mix(in srgb,var(--n1) 6%,transparent) 86%,transparent);opacity:.95}.neo.live .under{animation:pulse 4.5s ease-in-out infinite}
@keyframes pulse{50%{opacity:.68;transform:scaleX(.96)}}
.neo.live .charging .under{animation-duration:1.8s}.neo .low .under{opacity:.7}
.neo .car .mirror{display:block;position:absolute;left:0;top:calc(100% - 3.2%);transform:scaleY(-1);opacity:.3;filter:blur(2.5px) saturate(1.4);-webkit-mask:linear-gradient(transparent 52%,#000);mask:linear-gradient(transparent 52%,#000);pointer-events:none}
.neo .spill{display:block;position:absolute;inset:0;pointer-events:none;-webkit-mask:var(--img) 0 0/100% 100% no-repeat;mask:var(--img) 0 0/100% 100% no-repeat;mix-blend-mode:multiply;background:linear-gradient(transparent 66%,color-mix(in srgb,var(--n1) 82%,#000) 84%,color-mix(in srgb,var(--n1) 45%,#000))}
.neo .base{background:linear-gradient(transparent,#08080dcc 45%,#08080d);z-index:2;position:relative}
.neo .nums strong{color:#fff;text-shadow:0 0 5px #fff9,0 0 16px var(--n1),0 0 42px var(--n1),0 0 84px color-mix(in srgb,var(--n1) 70%,transparent)}
.neo .nums .pct{text-shadow:0 0 4px #fff8,0 0 14px var(--n2),0 0 36px var(--n2)}
.neo .enter .nums strong{animation:sign 1.7s .2s both}
@keyframes sign{0%,14%,22%,34%,42%{opacity:.12}10%,18%,38%{opacity:1}50%,100%{opacity:1}}
.neo .bar{background:#ffffff14;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n2) 40%,transparent)}
.neo .fill{overflow:visible;background:linear-gradient(90deg,var(--n2),var(--n1));box-shadow:0 0 12px var(--n1),0 0 30px color-mix(in srgb,var(--n1) 60%,transparent)}
.neo .charging .fill{overflow:hidden}
.neo .streak i{background:linear-gradient(90deg,transparent,var(--n2),#fff,transparent)}
.neo .chips span:not(.good):not(.count){box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n2) 55%,transparent)}
.neo .panel{background:#08080d}
.neo .tile:not(.alert),.neo .quick button:not(.go):not(.hot){background:#12121b;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n1) 42%,transparent),0 0 16px -7px var(--n1)}
.neo .quick button:not(.go):not(.hot) ha-icon,.neo .tile:not(.alert) .head ha-icon{color:var(--n2);filter:drop-shadow(0 0 5px var(--n2))}
.neo .quick .go{background:var(--n1);color:var(--ink,#0b0710);box-shadow:0 0 22px -3px var(--n1)}
.neo .seg{background:#08080d}.neo .tile:not(.alert) button:not(.go):not(.sure):not(.link):not(.sw):not([aria-pressed]){background:#23232f}
.neo .seg button[aria-pressed=true]{background:var(--n2);color:#080b10}
.neo.live .show .under{animation:party .8s linear infinite}.neo.live .show .hx{animation:hum .55s calc(var(--i)*-.12s) infinite}
.neo.dash .show .grid::before{animation-duration:.35s}
.neo .show .car>img:not(.mirror){animation:bob .5s ease-in-out infinite}
.neo .show .lights{animation:hello 1.7s infinite}.neo .show .turn{animation:turn .8s infinite steps(2,jump-none)}
.neo.party{animation:spectrum 1.8s linear infinite}
@keyframes party{50%{opacity:.35;transform:scale(1.12,1.25)}}@keyframes bob{50%{transform:translateY(-3px)}}
.paint{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.paint .sw{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:64px;padding:6px 0;background:none!important;box-shadow:none;font-size:13px;font-weight:500;color:#c9ccd6;border-radius:14px}
.paint i{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--a),var(--b))}
.paint .sw[aria-pressed=true]{color:#fff;font-weight:600}.paint .sw[aria-pressed=true] i{box-shadow:0 0 0 3px #08080d,0 0 0 5px #fff}
.paint .auto i{background:conic-gradient(#19ffc2,#38d9ff,#b44dff,#ff2fa0,#ffb224,#19ffc2)}
.paint .rainbow i{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.paint .off i{background:none;border:2px solid #8a8f98}
.paint .custom{position:relative;cursor:pointer}.paint .custom i{display:grid;place-items:center;background:var(--a)}.paint .custom i::after{content:"+";font:600 20px/1 inherit;font-style:normal;color:var(--k)}
.paint .custom input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0}
.paint .custom:focus-within{outline:3px solid #fff;outline-offset:2px}
.tile .setrow .seg{min-width:190px}
.voices{font:inherit;font-weight:600;font-size:15px;min-height:46px;width:210px;padding:0 12px;border:0;border-radius:10px;background:#241d1e;color:#f3f4f5}
/* ---------- retro digital dash: works in any color ---------- */
.scanbar,.voice{display:none}.say:empty{display:none}
.dash .scanbar{display:block;grid-column:1/-1;position:relative;z-index:3}
.dash.fast{--sp:.95s}.dash.slow{--sp:3.8s}
.dash ha-card,.dash.wrap,.dash .stage,.dash .panel{background:#000}
.dash .wall{background:radial-gradient(58% 60% at 54% 100%,color-mix(in srgb,var(--n1) 62%,#000) 0,color-mix(in srgb,var(--n1) 20%,#000) 42%,transparent 78%),#000}
.dash .wall::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#000 0 5px,transparent 5px 13px);-webkit-mask:linear-gradient(transparent 20%,#000);mask:linear-gradient(transparent 20%,#000);opacity:.8}
.dash .hex{display:none}
.dash .floor{background:linear-gradient(color-mix(in srgb,var(--n1) 26%,#000),#000 60%)}
.dash .grid{opacity:.62}.dash .grid::before{background:linear-gradient(90deg,var(--n1) 0 2px,transparent 2px) 50% 0/74px 74px,linear-gradient(var(--n1) 0 2px,transparent 2px) 0 0/74px 74px}
.dash .tube{background:linear-gradient(90deg,transparent,var(--n1) 12%,#fff 50%,var(--n1) 88%,transparent)}
.dash .base{background:linear-gradient(transparent,#000c 45%,#000)}
.dash .nums{align-items:center}
.dash .nums strong,.dash .nums .pct{text-shadow:none}.dash .nums strong{display:block;min-height:.8em;margin-bottom:8px}
.dash .nums .pct{display:flex;align-items:flex-end;gap:4px;padding:0;font-size:46px;color:var(--n1)}.dash .pct .seg7{fill:var(--n2)}.dash .pct .seg7 .lit{fill:color-mix(in srgb,var(--n2) 88%,#fff)}.dash .pct small{font-size:20px;line-height:1;color:var(--n2);font-weight:600}
.dash .enter .nums strong{animation:none}
.dash .voice{display:grid;justify-items:center;gap:7px;padding:10px 12px 8px;border-radius:14px;background:#000;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n1) 45%,transparent),0 0 22px -8px var(--n1);font-size:14px;color:#f3f4f5;line-height:1}
.vb{display:flex;align-items:center;gap:5px;height:66px}
.vb i{position:relative;width:14px;height:52px;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--n1) 17%,#000) 0 4px,transparent 4px 6px)}
.vb i:nth-child(2){height:64px}
.vb i::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--n1) 82%,#fff) 0 4px,transparent 4px 6px);clip-path:inset(46% 0);filter:drop-shadow(0 0 4px var(--n1))}
.talking .vb i::after{animation:talk .62s steps(9) infinite alternate}.talking .vb i:nth-child(2)::after{animation:talk2 .44s steps(9) infinite alternate}.talking .vb i:nth-child(3)::after{animation-delay:-.05s}
.dash .enter .vb i::after{animation:talk 1s steps(9) 2}
@keyframes talk{0%{clip-path:inset(44% 0)}30%{clip-path:inset(18% 0)}55%{clip-path:inset(38% 0)}80%{clip-path:inset(8% 0)}100%{clip-path:inset(28% 0)}}
@keyframes talk2{0%{clip-path:inset(38% 0)}25%{clip-path:inset(4% 0)}50%{clip-path:inset(26% 0)}75%{clip-path:inset(0 0)}100%{clip-path:inset(14% 0)}}
@container (min-width:820px){.dash .nums{align-items:flex-start}.vb{height:120px;gap:8px}.vb i{width:24px;height:94px}.vb i:nth-child(2){height:118px}.dash .voice{padding:16px 20px 12px;font-size:16px}.dash .nums .pct{font-size:84px}.dash .pct small{font-size:30px}.say{margin:16px 32px 0!important;font-size:19px!important}}
.say{margin:12px 20px 0;padding:10px 14px;border-radius:10px;background:#000c;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n1) 45%,transparent);font-size:16px;font-weight:500;line-height:1.35;color:color-mix(in srgb,var(--n1) 45%,#fff);text-shadow:0 0 12px var(--n1);max-width:520px}
.dash .bar{height:18px;border-radius:0;box-shadow:none;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--n1) 17%,#000) 0 9px,transparent 9px 12px)}
.dash .fill{border-radius:0;box-shadow:none;background:linear-gradient(90deg,var(--n2),var(--n1));-webkit-mask:repeating-linear-gradient(90deg,#000 0 9px,transparent 9px 12px);mask:repeating-linear-gradient(90deg,#000 0 9px,transparent 9px 12px);overflow:hidden}
.dash .mark{top:-4px;bottom:-4px}
.dash .tile:not(.alert),.dash .quick button:not(.go):not(.hot){background:#0b0808}
.dash .quick button,.dash .tile,.dash .seg,.dash .seg button,.dash .ctl button{border-radius:10px}
.dash .seg{background:#000;box-shadow:inset 0 0 0 1px #ffffff1c}
.dash .tile:not(.alert) button:not(.go):not(.sure):not(.link):not(.sw):not([aria-pressed]){background:#241d1e}
.dash .tile.alert{background:#2e1d00;box-shadow:inset 0 0 0 1px #ffb020}.dash .alert .head ha-icon{color:#ffb020}.dash .alert small{color:#ffe0a6}
.dash .sure{background:#ffb020;color:#1c1100}
.dash .tip{border-radius:10px}
.eye{display:none}.dash .eye{display:block;position:absolute;left:5.6%;top:53.6%;width:10.8%;height:1.2%;pointer-events:none;background:color-mix(in srgb,var(--n1) 34%,transparent)}
.eye i{position:absolute;left:-8%;top:50%;width:16%;height:0;transform:translateX(312%);opacity:.75}.live .eye i{opacity:1;will-change:transform;animation:eye calc(var(--sp,2.6s)/2) ease-in-out infinite alternate}
.eye i::before,.eye i::after{content:"";position:absolute;left:50%;top:0;transform:translate(-50%,-50%)}
.eye i::before{width:700%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--n1) 80%,transparent),color-mix(in srgb,var(--n1) 28%,transparent) 36%,transparent)}
.eye i::after{width:340%;height:9px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--n1) 35%,#fff) 30%,var(--n1) 62%,transparent)}
@keyframes eye{from{transform:translateX(0)}to{transform:translateX(625%)}}
@media(pointer:coarse){.live .hx,.enter .hx,.neo.live .show .hx{animation:none}.neo.rainbow{animation-timing-function:steps(5)}}
`;

// Light overlays drawn over the photo, in the photo's own coordinates (1024 x 454, facing left).
const LIGHTS = `<svg viewBox="0 0 1024 454" preserveAspectRatio="none" aria-hidden="true">
<defs><clipPath id="left"><path d="M-300 0H215V454H-300Z"/></clipPath><linearGradient id="heat" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient><mask id="heatm"><path d="M250 90H870V195H250Z" fill="url(#heat)"/></mask>
<radialGradient id="amber"><stop offset="0" stop-color="#ffc46b"/><stop offset=".4" stop-color="#ff9a1f" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient><radialGradient id="lamp"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#eaf3ff" stop-opacity=".5"/><stop offset="1" stop-color="#eaf3ff" stop-opacity="0"/></radialGradient></defs>
<g class="cabin" style="mix-blend-mode:screen" fill-opacity=".8"><path mask="url(#heatm)" d="M539 106H617V190H494ZM634 109 742 119 754 189 637 190ZM754 121 853 137 808 189H771ZM275 181 380 105 520 93 437 180Z"/></g>
<g class="lights" style="mix-blend-mode:screen"><ellipse cx="205" cy="272" rx="420" ry="62" fill="url(#lamp)" clip-path="url(#left)" opacity=".75"/>
<circle cx="212" cy="260" r="120" fill="url(#lamp)"/>
<g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M312 207 262 220 243 290 179 303" stroke-width="22" opacity=".2"/><path d="M312 207 262 220 243 290 179 303" stroke-width="12" opacity=".35"/><path d="M312 207 262 220 243 290 179 303" stroke-width="5"/></g></g>
<g class="turn" style="mix-blend-mode:screen"><circle cx="267" cy="238" r="70" fill="url(#amber)"/><path d="M272 222 262 262" stroke="#ffb347" stroke-width="12" stroke-linecap="round"/><circle cx="905" cy="235" r="50" fill="url(#amber)"/></g></svg>`;
const RIDGE = (d, cls) => `<svg class="ridge ${cls}" viewBox="0 0 2400 100" preserveAspectRatio="none" aria-hidden="true" style="left:-100%"><path d="${d}"/><path transform="translate(1200)" d="${d}"/></svg>`;
const FAR = "M0 100V62C90 40 170 48 260 30S430 12 540 38 720 70 830 44 1040 26 1200 62V100Z";
const NEAR = "M0 100V70L40 52 70 66 110 40 150 62 200 48 250 70 320 56 380 72 430 46 470 64 540 50 600 70 660 58 720 74 780 50 830 66 890 44 940 64 1000 54 1060 72 1130 56 1200 70V100Z";

// Voices come from the phone, tablet or computer itself, so each device offers its own list.
const MALE = { "en-GB": ["Daniel", "Arthur", "Oliver", "Jamie", "Ryan", "George", "Thomas", "UK English Male"], "en-US": ["Evan", "Aaron", "Nathan", "Guy", "David", "Mark", "Google US English"] };
const FEMALE = /female|kate|serena|martha|stephanie|hazel|susan|sonia|libby|maisie|catherine|fiona|moira|samantha|zira|aria|jenny/i;
const voices = () => { try { return (window.speechSynthesis?.getVoices() || []).filter((v) => /^en/i.test(v.lang)); } catch { return []; } };
function voiceFor(pick) {
  const all = voices(), code = (v) => v.lang.replace("_", "-"), exact = all.find((v) => v.voiceURI === pick); if (exact) return exact;
  const want = pick === "us" ? "en-US" : "en-GB", mine = all.filter((v) => code(v) === want), best = (list) => list.find((v) => /premium/i.test(v.name + v.voiceURI)) || list.find((v) => /enhanced|natural|neural/i.test(v.name + v.voiceURI)) || list[0];
  return best(mine.filter((v) => MALE[want].some((n) => v.name.includes(n)) && !/female/i.test(v.name))) || best(mine.filter((v) => !FEMALE.test(v.name))) || null;
}

class Ev9Card extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return {
      schema: [
        { name: "device", selector: { device: { integration: PLATFORM } } },
        { name: "name", selector: { text: {} } },
        { name: "image", selector: { image: { original: true } } },
        { name: "light_effects", selector: { boolean: {} } },
        { name: "neon", selector: { select: { mode: "dropdown", options: NEON.filter((n) => n[0] !== "custom").map(([value, label]) => ({ value, label })) } } },
        { name: "dash", default: true, selector: { boolean: {} } },
        { name: "weather", selector: { entity: { domain: "weather" } } },
        { name: "seat_comfort", default: true, selector: { boolean: {} } },
        { name: "read_only", selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({
        device: "Car (only needed if you have more than one)",
        name: "Name shown on the card",
        image: "Photo of your car (a PNG with a see-through background looks best)",
        light_effects: "Light up the headlights and windows (photo must be the front view, facing left)",
        neon: "Neon lighting (adds a color picker to the card)",
        dash: "Retro digital dash: scanner light, digital numbers and a voice (in any neon color)",
        weather: "Weather to show in the scene (found automatically)",
        seat_comfort: "Use heated and cooled front seats with Get ready",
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
    this._queue = Promise.resolve();
    this._leave = store.get("leave") || 10;
    this.shadowRoot.addEventListener("click", (e) => {
      if (e.target.closest(".car")) this._neonOn() ? this._show() : this._play("flash", 1700); // just a wave hello, nothing goes to the car
      const b = e.target.closest("button[data-a]");
      if (b && !b.disabled) this._act(b.dataset.a);
    });
    // "My color": show it live while choosing, remember it when done.
    for (const type of ["input", "change"]) this.shadowRoot.addEventListener(type, (e) => {
      if (type === "change" && e.target.matches?.(".voices")) { store.set("voice", e.target.value); this._hush(); return; }
      if (!e.target.matches?.(".custom input")) return;
      store.set("custom", e.target.value); store.set("look", "custom");
      if (type === "change") this._draw(true); else this._neon(this._mood);
    });
  }
  setConfig(config) { this._config = config || {}; this._sig = null; this._built = false; this._draw(); }
  // Home Assistant reports every change in the house. Two or three looks a second are plenty here.
  set hass(hass) {
    this._hass = hass; if (this._due) return; const wait = 350 - (Date.now() - (this._drew || 0));
    const go = () => { this._due = 0; this._drew = Date.now(); if (this.isConnected || !this._built) this._draw(); };
    if (wait <= 0) go(); else this._due = setTimeout(go, wait);
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  connectedCallback() {
    this._clock = setInterval(() => this._draw(true), 60000);
    this._tick = setInterval(() => this._countdown(), 1000);
    this._draw(true);
    // Browsers load their voice list a moment late.
    voices(); this._vc = () => this._built && this._draw(true); window.speechSynthesis?.addEventListener?.("voiceschanged", this._vc);
  }
  disconnectedCallback() {
    window.speechSynthesis?.removeEventListener?.("voiceschanged", this._vc);
    clearInterval(this._clock);
    clearInterval(this._tick);
    Object.values(this._timers).forEach(clearTimeout);
    this._timers = {}; this._draft = {}; this._sure = false; this._hush();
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
    s.device = device;
    const wid = this._config.weather || Object.keys(this._hass.states).find((k) => k.startsWith("weather."));
    const w = wid && this._hass.states[wid];
    s.weather = known(w) ? { state: w.state, temp: Number.isFinite(w.attributes.temperature) ? w.attributes.temperature : null, unit: w.attributes.temperature_unit } : null;
    s.found = car.length > 0;
    s.name = this._config.name || this._hass.devices?.[device]?.name_by_user || this._hass.devices?.[device]?.name || "EV9";
    return s;
  }

  _build() {
    const image = this._config.image;
    this.shadowRoot.innerHTML = `<style>${CSS}${DASH_CSS}${NEON_CSS}</style><ha-card><div class="wrap">${this._config.neon ? scanner(40) : ""}
      <section class="stage enter"><div class="wall"></div><div class="stars"></div>${RIDGE(FAR, "far")}${RIDGE(NEAR, "near")}${this._config.neon ? HEX : ""}<div class="floor"></div><div class="grid"></div><div class="tube"></div><div class="aura"></div><div class="road"></div>
        <div class="top"></div>
        <div class="nums"><div><strong></strong><small></small></div>${this._config.neon ? `<button class="voice" data-a="talk"><span class="vb"><i></i><i></i><i></i></span><span class="vl">Talk</span></button>` : ""}<div class="pct"></div></div>
        <div class="chips"></div><div class="say" role="status"></div>
        <div class="gap"></div>
        ${image ? `<div class="car">${this._config.neon ? `<div class="under"></div><img class="mirror" alt="" src="${esc(image)}">` : ""}<img alt="" src="${esc(image)}">${this._config.neon ? `<div class="spill" style="--img:url('${esc(encodeURI(image))}')"></div>` : ""}${this._config.light_effects ? LIGHTS + (this._config.neon ? '<div class="eye"><i></i></div>' : "") : ""}<div class="scan"></div></div>` : ""}
        <div class="streak"><i></i></div>
        <div class="base"><div class="bar" role="img"><div class="fill" style="width:0"></div><div class="mark" hidden></div></div><div class="stat"></div></div>
      </section>
      <section class="panel"><div class="err" role="alert"></div><div class="tip-box"></div><div class="quick"></div><div class="tiles"></div><div class="facts"></div></section>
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
  _neonPick() { return this._config.neon ? look.id(this._config.neon) : "off"; }
  _neonOn() { return this._neonPick() !== "off"; }
  _dashOn() { return this._neonOn() && look.dash(this._config.dash); }
  // Colors only. Nothing here is sent to the car.
  _neon(mood) {
    const wrap = this._q(".wrap"), id = this._neonPick(), on = id !== "off", dash = this._dashOn();
    this._mood = mood;
    wrap.classList.toggle("neo", on);
    wrap.classList.toggle("dash", dash);
    wrap.classList.toggle("rainbow", id === "rainbow");
    // Numbers are drawn differently on the digital dash, so redraw them when that changes.
    if (this._wasDash !== dash) { this._wasDash = dash; if (this._shown !== undefined) this._digits(this._shown); }
    if (!on) return;
    const [a, b] = look.colors(id, mood);
    wrap.style.setProperty("--n1", a); wrap.style.setProperty("--n2", b); wrap.style.setProperty("--ink", inkOn(a));
  }
  _show() {
    this._play("show", 5200);
    const wrap = this._q(".wrap"), mono = ["red", "custom"].includes(this._neonPick());
    wrap.classList.add("fast"); if (!mono) wrap.classList.add("party");
    clearTimeout(this._timers.party); this._timers.party = setTimeout(() => { wrap.classList.remove("party"); this._draw(true); }, 5200);
  }
  _digits(v) {
    const el = this._q(".nums strong"), text = v === null || v === undefined ? "–" : String(v);
    if (this._dashOn()) { el.innerHTML = digits(text); el.setAttribute("role", "img"); el.setAttribute("aria-label", text); }
    else { el.textContent = text; el.removeAttribute("role"); el.removeAttribute("aria-label"); }
  }

  /* ---------- the voice: reads the dash aloud, sends nothing to the car ---------- */
  _script() {
    const s = this._s, h = new Date().getHours(), who = (this._hass.user?.name || "").split(" ")[0], pct = num(s.battery), range = num(s.range), out = [];
    out.push(`Good ${h < 12 ? "morning" : h < 17 ? "afternoon" : "evening"}${who ? `, ${who}` : ""}.`);
    const when = known(s.updated) ? new Date(s.updated.state) : null, hrs = when ? Math.floor((Date.now() - when) / 3600000) : 0;
    if (hrs >= 3) out.push(`I should mention, my last report is ${hrs >= 48 ? `${Math.round(hrs / 24)} days` : `${hrs} hours`} old.`);
    if (pct === null && range === null) out.push("I'm afraid I can't read my battery at the moment.");
    else out.push(`${pct === null ? "" : `My battery is at ${Math.round(pct)} percent. `}${range === null ? "" : `That gives us about ${Math.round(range)} ${s.range.attributes.unit_of_measurement === "km" ? "kilometers" : "miles"} of range.`}`.trim());
    if (s.charging?.state === "on") { const left = duration(s.minutesLeft); out.push(`I'm charging${left ? `, with about ${left.replace("hr", "hours").replace("min", "minutes")} to go` : ""}.`); }
    else if (s.plugged?.state === "on") out.push("I'm plugged in.");
    else if (pct !== null && pct <= 20) out.push("I would suggest a charge before long.");
    const open = s.openings.filter(([, e]) => e?.state === "on").map(([l]) => l.toLowerCase());
    if (open.length) out.push(`You may want to know these are still open: ${open.join(", ")}.`);
    if (s.lock?.state === "unlocked") out.push("My doors are unlocked."); else if (s.lock?.state === "locked" && !open.length) out.push("All doors are locked and secure.");
    if (s.tires?.state === "on") out.push("I recommend checking my tire pressure.");
    const t = s.weather?.temp ?? null, f = t === null ? null : s.weather.unit === "°C" ? t * 1.8 + 32 : t;
    if (t !== null) out.push(`It's ${Math.round(t)} degrees outside.${f <= 40 && !this._climateOn && !this._config.read_only ? " Tap Get ready, and I shall warm the cabin." : ""}`);
    out.push("Standing by.");
    return out;
  }
  _hush() {
    this._talk = (this._talk || 0) + 1; this._speaking = false;
    try { if (this._utter) window.speechSynthesis.cancel(); } catch { /* no voice on this device */ }
    this._utter = null;
    const wrap = this._built && this._q(".wrap"); if (!wrap) return;
    wrap.classList.remove("talking"); this._live(); this._q(".say").textContent = ""; const l = this._q(".vl"); if (l) l.textContent = "Talk";
  }
  async _speak() {
    if (this._speaking) return this._hush();
    this._hush(); const me = this._talk, lines = this._script(), synth = window.speechSynthesis;
    this._speaking = true; this._q(".wrap").classList.add("talking"); this._live(); this._q(".vl").textContent = "Stop";
    for (const line of lines) {
      if (this._talk !== me) return;
      this._q(".say").textContent = line;
      // Phones only allow speech that starts with the tap itself, so the first line is spoken before anything waits.
      await new Promise((done) => {
        const read = 500 + line.length * 60; let heard = false;
        if (!synth || !window.SpeechSynthesisUtterance) return setTimeout(done, read);
        const u = this._utter = new SpeechSynthesisUtterance(line);
        const pick = store.get("voice") || "uk", v = voiceFor(pick);
        // With no match the phone is asked for its own default British (or American) voice.
        if (v) u.voice = v; u.lang = v?.lang || (pick === "us" ? "en-US" : "en-GB"); u.rate = 0.97; u.pitch = 0.92;
        u.onstart = () => { heard = true; }; u.onend = done; u.onerror = () => setTimeout(done, heard ? 0 : read);
        synth.speak(u); setTimeout(() => { if (!heard) done(); }, Math.max(read, 2500)); setTimeout(done, 4000 + line.length * 130);
      });
    }
    if (this._talk === me) this._hush();
  }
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
    if (this._shown === to) return;
    cancelAnimationFrame(this._raf);
    const from = this._shown ?? 0;
    this._shown = to;
    if (to === null) return this._digits(null);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || document.hidden) return this._digits(to);
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - start) / 1200));
      this._digits(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1) this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  _draw(force) {
    if (!this._hass || !this._config) return;
    const s = this._find();
    const sunNow = look.sun(this._hass);
    const sun = skyFor(sunNow.el, sunNow.down);
    const sig = JSON.stringify([s, sun, this._leave, this._more, this._note, this._busy, this._draft, this._sure, this._error]);
    if (!force && sig === this._sig) return;
    this._sig = sig;
    this._s = s;
    if (!s.found) {
      this._built = false;
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="msg"><b>No Kia found yet.</b><br>Add the Kia Uvo / Hyundai Bluelink integration under Settings, Devices &amp; services, and sign in. Your car will then appear here by itself.</div></ha-card>`;
      return;
    }
    if (!this._built) { this._shown = this._wasDash = undefined; this._build(); }
    this._update(s, sun);
  }

  _btn(a, label, cls = "", off = false) {
    const busy = this._busy[a.split(":")[0]];
    return `<button data-a="${a}" class="${cls}" ${off || this._working() ? "disabled" : ""}>${busy ? "Sending…" : label}</button>`;
  }
  _working() { return Object.keys(this._busy).length > 0; }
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
    for (const k of ["night", "golden", "day"]) on(k, sun === k);
    const home = s.tracker?.state === "home" || !known(s.tracker);
    const driving = !home && s.engine?.state === "on" && !climateOn;
    on("dull", s.weather && DULL.includes(s.weather.state));
    on("moving", driving);
    on("busy", this._working());
    if (driving && sun === "night") on("lit", true);
    this._neon(charging ? "charging" : pct !== null && pct <= 20 ? "low" : lock === "unlocked" || open.length ? "alert" : climateOn ? (warm ? "warm" : "cool") : "calm");
    this._q(".wrap").classList.toggle("fast", driving || this._working() || stage.classList.contains("show"));
    this._q(".wrap").classList.toggle("slow", charging);
    this._active = charging || driving || climateOn; this._live();

    const when = known(s.updated) ? new Date(s.updated.state) : null;
    const old = when && Date.now() - when > 12 * 3600000;
    const fresh = when && !isNaN(when) ? `${old ? "Old data: " : "Updated "}${ago(when)}` : "Update time unknown";
    const cooling = Date.now() - (this._refreshed || 0) < REFRESH_COOLDOWN;
    this._set(".top", `<b>${esc(s.name)}</b><span>${fresh}</span>${view || !s.refresh ? "" : this._btn("refresh", cooling ? "Asked" : "Refresh", "", cooling)}`);
    this._count(range === null ? null : Math.round(range));
    const unit = s.range?.attributes.unit_of_measurement || "mi";
    this._set(".nums small", unit === "km" ? "kilometers of range" : "miles of range");
    this._set(".pct", this._dashOn() ? `<span role="img" aria-label="${pct === null ? "Battery unknown" : Math.round(pct) + " percent"}">${digits(pct === null ? "–" : Math.round(pct))}</span><small aria-hidden="true">%</small>` : pct === null ? "–" : `${Math.round(pct)}%`);
    this._q(".fill").style.width = `${Math.max(0, Math.min(100, pct ?? 0))}%`;
    this._q(".bar").setAttribute("aria-label", `Battery ${pct === null ? "unknown" : Math.round(pct) + " percent"}`);
    const mark = this._q(".mark");
    mark.hidden = limit === null || limit >= 100;
    mark.style.left = `${limit ?? 0}%`;
    // The car's estimate was true when it last reported, so count from then.
    const mins = num(s.minutesLeft) && when ? num(s.minutesLeft) * ({ h: 60, s: 1 / 60 }[s.minutesLeft.attributes.unit_of_measurement] || 1) : 0;
    const doneAt = mins ? +when + mins * 60000 : 0;
    const full = plugged && !charging && limit !== null && pct !== null && pct >= limit - 1;
    const status = charging
      ? `Charging${kw ? ` at ${Math.round(kw * 10) / 10} kW` : ""}${doneAt > Date.now() ? `, done around ${clock(doneAt)}` : left && !when ? `, about ${left} left` : ""}`
      : full ? "Charged and ready"
      : plugged ? "Plugged in, not charging"
      : known(s.plugged) ? "Not plugged in" : "Charging status unavailable";
    this._set(".stat", `${status}${limit !== null && (plugged || charging) ? `. Stops at ${limit}%` : ""}`);

    // Chips over the scene
    const out = s.weather?.temp ?? null;
    const outF = out === null ? null : s.weather.unit === "°C" ? out * 1.8 + 32 : out;
    const chips = [];
    if (this._note) chips.push(`<span class="good" role="status">${esc(this._note)}</span>`);
    if (driving) chips.push("<span>On the road</span>");
    else if (s.tracker && !home) {
      const z = this._hass.states["zone.home"]?.attributes, t = s.tracker.attributes;
      const d = z && Number.isFinite(t.latitude) ? miles(z.latitude, z.longitude, t.latitude, t.longitude) : null;
      const km = unit === "km";
      chips.push(`<span>${d === null ? "Away from home" : `About ${Math.max(1, Math.round(km ? d * 1.609 : d))} ${km ? "km" : "mi"} from home`}</span>`);
    } else if (known(s.tracker)) chips.push("<span>At home</span>");
    if (out !== null) chips.push(`<span>${Math.round(out)}° ${esc(SKYWORD[s.weather.state] ?? s.weather.state)}</span>`);
    this._set(".chips", chips.join("") + '<span class="count" hidden></span>');
    this._climateOn = climateOn;
    this._countdown();

    // Controls
    const comfort = comfortFor(outF, this._config.seat_comfort !== false);
    const canClimate = known(s.climate);
    const cold = outF !== null && outF <= 50, hot = outF !== null && outF >= 80;
    const quick = (a, icon, label, cls = "", off = false) => {
      const busy = this._busy[a.split(":")[0]];
      return `<button data-a="${a}" class="${cls}" ${off || this._working() ? "disabled" : ""}><ha-icon icon="mdi:${icon}"></ha-icon>${busy ? "Sending…" : label}</button>`;
    };
    const secure = lock === "locked" && !climateOn;
    this._set(".quick", view ? "" : [
      s.climate ? (climateOn ? quick("stop", "fan-off", "Stop climate", "hot") : quick("ready", cold ? "fire" : hot ? "snowflake" : "car-key", "Get ready", "go", !canClimate)) : "",
      s.climate ? quick("defrost", "car-defrost-front", "Defrost", "", !canClimate || climateOn) : "",
      s.lock ? quick("secure", secure ? "shield-check" : "shield-lock", secure ? "Secured" : "Lock up", "", secure || !known(s.lock)) : "",
      s.tracker ? quick("find", "map-marker", "Find car") : "",
    ].join(""));

    // One timely suggestion at most
    const today = new Date().toDateString();
    const tip = view || this._working() ? null : [
      old && s.refresh && !cooling && ["old", "These readings are getting old.", "refresh", "Refresh"],
      pct !== null && pct <= 20 && !plugged && ["low", home ? "Battery is low. Plug in before tomorrow." : "Battery is low. Plan a charge soon.", "", ""],
      canClimate && !climateOn && home && outF !== null && (outF <= 40 || outF >= 88) && ["temp", `It's ${Math.round(out)}° outside.`, "ready", outF <= 40 ? "Warm it up" : "Cool it down"],
      num(s.limitAc) === 100 && this._draft.limitAc === undefined && ["limit", "Home charging fills to 100%.", "preset:80", "Use 80%"],
    ].filter(Boolean).find(([id]) => store.get("tip-" + id) !== today);
    this._set(".tip-box", tip ? `<div class="tip"><span>${tip[1]}</span>${tip[2] ? this._btn(tip[2], tip[3]) : ""}<button class="x" data-a="dismiss:${tip[0]}" aria-label="Hide this until tomorrow">×</button></div>` : "");

    const tiles = [];
    const tile = (icon, title, detail, control = "", cls = "") =>
      tiles.push(`<div class="tile ${cls}"><div class="head"><ha-icon icon="mdi:${icon}"></ha-icon><div><b>${title}</b><small>${detail}</small></div></div>${control && !view ? control : ""}</div>`);
    const ctl = (html) => `<div class="ctl">${html}</div>`;

    if (open.length) tile("car-door", open.length === 1 ? `${open[0]} is open` : `${open.length} things are open`, open.length > 1 ? open.join(", ") : "Close it before you lock", "", "alert wide");
    if (s.lock) {
      if (lock === "locked") tile("lock", "Locked", open.length ? "Something is open" : readable ? "All closed" : "Doors unknown", ctl(this._btn("unlock", this._sure ? "Tap to confirm" : "Unlock", this._sure ? "sure" : "")));
      else if (lock === "unlocked") tile("lock-open-variant", "Unlocked", "Not secured", ctl(this._btn("lock", "Lock", "go")), "alert");
      else tile("lock-question", "Lock unknown", "Waiting for the car", ctl(this._btn("lock", "Lock")));
    }
    if (s.chargeSwitch && (plugged || charging))
      tile("ev-station", charging ? "Charging" : full ? "Charged" : "Plugged in", charging ? "In progress" : full ? "Ready to drive" : "Ready to start", ctl(this._btn(charging ? "charge:stop" : "charge:start", charging ? "Stop" : "Start", charging || full ? "" : "go")), charging || full ? "live" : "");
    else if (known(s.plugged)) tile("ev-plug-ccs1", "Unplugged", limit === null ? "Plug in to charge" : `Will charge to ${limit}%`);
    if (s.climate) {
      const a = s.climate.attributes;
      const plan = [`${temp}°`, ...comfort.label].join(", ");
      const seg = [10, 20, 30].map((m) => `<button data-a="leave:${m}" aria-pressed="${this._leave === m}">${m}</button>`).join("");
      tile(climateOn ? "fan" : "car-seat-heater", climateOn ? "Climate is running" : "Get ready", climateOn ? (a.temperature ? `Set to ${a.temperature}°` : "On") : canClimate ? `Will set ${plan}` : "Unavailable",
        climateOn ? "" : `<div class="setrow"><span>Cabin</span>${this._stepper("temp", "temperature", temp, "°", a.min_temp ?? 62, a.max_temp ?? 82, !canClimate)}</div><div class="setrow"><span>Run (min)</span><div class="seg">${seg}</div></div>`, `wide${climateOn ? " on" : ""}`);
    }
    const ac = this._draft.limitAc ?? num(s.limitAc);
    if (ac !== null && !view) {
      const p = (n, label) => `<button data-a="preset:${n}" aria-pressed="${ac === n}" ${this._working() ? "disabled" : ""}>${label} ${n}%</button>`;
      const fine = !this._more ? "" : [["limitAc", "Home limit", "Everyday charging"], ["limitDc", "Fast limit", "DC stations"]].map(([key, label, detail]) => {
        const n = this._draft[key] ?? num(s[key]);
        if (n === null) return "";
        const a = s[key].attributes;
        return `<div class="limit"><span><b>${label}</b><small>${this._busy[key] ? "Sending…" : detail}</small></span>${this._stepper(key, label, n, "%", a.min ?? 50, a.max ?? 100, this._busy[key])}</div>`;
      }).join("");
      tile("battery-charging-80", "Charge to", this._busy.limitAc ? "Sending…" : `Home limit is ${ac}%`, `<div class="seg">${p(80, "Daily")}${p(100, "Trip")}</div>${fine}<button class="link" data-a="more" aria-expanded="${!!this._more}">${this._more ? "Hide exact limits" : "Set exact limits"}</button>`, "wide");
    }
    if (this._config.neon) {
      const pick = this._neonPick();
const mine = store.get("custom") || "#ff1a1a", dash = look.dash(this._config.dash);
      const swatch = ([id, label, a, b]) => id === "custom"
        ? `<label class="sw custom" aria-pressed="${pick === id}" style="--a:${esc(bright(mine))};--k:${inkOn(bright(mine))}"><i></i>${label}<input type="color" value="${esc(mine)}" aria-label="Choose your own neon color"></label>`
        : `<button class="sw ${id}" data-a="neon:${id}" aria-pressed="${pick === id}" style="--a:${a || "#888"};--b:${b || "#888"}"><i></i>${label}</button>`;
      const style = pick === "off" ? "" : `<div class="setrow"><span>Dash</span><div class="seg"><button data-a="dash:1" aria-pressed="${dash}">Retro</button><button data-a="dash:0" aria-pressed="${!dash}">Modern</button></div></div>${window.speechSynthesis && dash ? `<label class="setrow"><span>Voice</span><select class="voices" aria-label="Voice">${[["uk", "British"], ["us", "American"], ...voices().map((v) => [v.voiceURI, `${v.name.replace(/^(Microsoft|Google) /, "").replace(/ - English.*$/, "")} (${v.lang.slice(-2)})`])].map(([id, n]) => `<option value="${esc(id)}" ${id === (store.get("voice") || "uk") ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>` : ""}`;
      tiles.push(`<div class="tile wide"><div class="head"><ha-icon icon="mdi:led-strip-variant"></ha-icon><div style="flex:1"><b>Neon</b><small>${pick === "auto" ? "Color follows the car" : pick === "off" ? "Classic studio look" : NEON.find((n) => n[0] === pick)?.[1] || "On"}</small></div>${pick === "off" ? "" : '<button data-a="show">Light show</button>'}</div><div class="paint">${NEON.map(swatch).join("")}</div>${style}</div>`);
    }
    if (s.tires?.state === "on") tile("car-tire-alert", "Tire pressure warning", "Check all four tires", "", "alert wide");
    const v12 = num(s.battery12v);
    if (v12 !== null && v12 < 60) tile("car-battery", "12V battery is low", `${v12}%. Avoid waking the car until it has been driven or charged`, "", "alert wide");
    this._set(".err", this._error ? esc(this._error) : "");
    this._set(".tiles", tiles.join(""));

    const fact = (label, value) => (value ? `<span>${label} <b>${value}</b></span>` : "");
    const dist = (e) => (num(e) === null ? "" : `${Math.round(num(e)).toLocaleString()} ${esc(e.attributes.unit_of_measurement || "")}`);
    this._set(".facts", fact("Odometer", dist(s.odometer)) + fact("Next service in", dist(s.service)) + fact("Tires", s.tires?.state === "off" ? "OK" : "") + fact("12V battery", v12 === null ? "" : `${Math.round(v12)}%`));
  }

  _countdown() {
    const el = this._built && this.shadowRoot.querySelector(".count");
    if (!el) return;
    const run = store.get("run");
    if (run && this._climateOn && !run.seen) { run.seen = true; store.set("run", run); }
    // Someone stopped it another way, or it is over.
    if (run && ((run.seen && !this._climateOn) || Date.now() > run.end + 60000)) { store.set("run", null); el.hidden = true; return; }
    el.hidden = !run;
    if (!run) return;
    const s = Math.max(0, Math.ceil((run.end - Date.now()) / 1000));
    el.textContent = s ? `Climate runs ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} more` : "Time to go";
  }
  // Everything that loops hangs off this one class, so the page is completely still when nothing is happening.
  _live() {
    const w = this._built && this._q(".wrap");
    w?.classList.toggle("live", !!(this._active || this._working() || this._speaking || this._q(".stage").classList.contains("show")));
  }
  _play(name, ms) {
    const stage = this._built && this._q(".stage");
    if (!stage) return;
    stage.classList.remove(name);
    void stage.offsetWidth;
    stage.classList.add(name);
    clearTimeout(this._timers[name]);
    this._live();
    this._timers[name] = setTimeout(() => { stage.classList.remove(name); this._live(); }, ms);
  }
  _say(text) {
    this._note = text;
    clearTimeout(this._timers.note);
    this._timers.note = setTimeout(() => { this._note = null; this._draw(); }, 6000);
    this._draw();
  }
  // Only claims it once the car itself reports it.
  _sayLock(want, done, verb) {
    this._say(this._s.lock?.state === want ? done : `${verb} sent, waiting for the car`);
  }
  async _startClimate(key, extra, note) {
    const s = this._s;
    const minutes = this._leave;
    let ok;
    if (this._hass.services?.[PLATFORM]?.start_climate) {
      ok = await this._send(key, PLATFORM, "start_climate", null, { device_id: s.device, climate: true, duration: minutes, heating: "0", defrost: false, ...extra });
    } else {
      // Older integrations: the climate entity cannot set seats or a run time.
      ok = await this._send(key, "climate", "set_temperature", s.climate, { temperature: extra.temperature, hvac_mode: "auto" });
    }
    if (!ok) return;
    if (this._hass.services?.[PLATFORM]?.start_climate) store.set("run", { end: Date.now() + minutes * 60000 });
    this._play("flash", 1700);
    this._say(note);
  }

  _temp() {
    const a = this._s?.climate?.attributes || {};
    const v = this._draft.temp ?? a.temperature ?? (a.max_temp && a.max_temp < 50 ? 21 : 70);
    return Math.round(v * 2) / 2;
  }

  _act(action) {
    const [what, dir] = action.split(":");
    const s = this._s;
    if (what === "talk") return this._speak();
    if (what === "dash") { store.set("dash", dir === "1"); if (dir !== "1") this._hush(); this._play("enter", 2200); return this._draw(true); }
    if (what === "neon") { store.set("look", dir); if (dir === "off") this._hush(); if (dir !== "off") this._play("enter", 2200); return this._draw(true); }
    if (what === "show") return this._show();
    if (this._config.read_only) return;
    if (what === "more") { this._more = !this._more; return this._draw(); }
    if (what === "leave") { this._leave = +dir; store.set("leave", this._leave); return this._draw(); }
    if (what === "dismiss") { store.set("tip-" + dir, new Date().toDateString()); return this._draw(true); }
    if (what === "find") return this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: s.tracker.entity_id } }));
    if (this._working() && !["temp", "limitAc", "limitDc"].includes(what)) return;
    if (what === "ready") {
      const w = s.weather;
      const out = w?.temp == null ? null : w.unit === "°C" ? w.temp * 1.8 + 32 : w.temp;
      const c = comfortFor(out, this._config.seat_comfort !== false);
      return this._startClimate("ready", { temperature: this._temp(), ...c.data }, "Climate is starting");
    }
    if (what === "defrost") {
      const max = s.climate.attributes.max_temp ?? 82;
      return this._startClimate("defrost", { temperature: Math.min(max, max < 50 ? 26 : 78), defrost: true, heating: "4" }, "Defrost is starting");
    }
    if (what === "stop") {
      return this._send(what, "climate", "set_hvac_mode", s.climate, { hvac_mode: "off" }).then((ok) => { if (ok) { store.set("run", null); this._say("Climate stopped"); } });
    }
    if (what === "secure") return this._secure();
    if (what === "preset") {
      const value = +dir;
      if (value === num(s.limitAc)) return;
      this._draft.limitAc = value;
      return this._send("limitAc", "number", "set_value", s.limitAc, { value }).then((ok) => { delete this._draft.limitAc; if (ok) this._say(`Home charging set to ${value}%`); this._draw(); });
    }
    if (what === "unlock") {
      clearTimeout(this._timers.sure);
      if (!this._sure) {
        this._sure = true;
        this._timers.sure = setTimeout(() => { this._sure = false; this._draw(); }, CONFIRM_MS);
        return this._draw();
      }
      this._sure = false;
      return this._send(what, "lock", "unlock", s.lock).then((ok) => { if (ok) { this._play("blink", 1800); this._sayLock("unlocked", "Unlocked", "Unlock"); } });
    }
    if (what === "lock") return this._send(what, "lock", "lock", s.lock).then((ok) => { if (ok) { this._play("blink", 900); this._sayLock("locked", "Locked", "Lock"); } });
    if (what === "refresh") { this._refreshed = Date.now(); return this._send(what, "button", "press", s.refresh); }
    if (what === "charge") return this._send(what, "switch", dir === "start" ? "turn_on" : "turn_off", s.chargeSwitch);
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

  async _secure() {
    const s = this._s;
    const climate = known(s.climate) && s.climate.state !== "off";
    if (climate) {
      if (!await this._send("secure", "climate", "set_hvac_mode", s.climate, { hvac_mode: "off" })) return;
      store.set("run", null);
      if (this._s.lock?.state !== "locked") await pause(3000); // Kia ignores a command sent right after another
    }
    if (this._s.lock?.state !== "locked" && !await this._send("secure", "lock", "lock", this._s.lock)) return;
    this._play("blink", 900);
    this._sayLock("locked", climate ? "Locked, climate off" : "Locked", "Lock");
  }

  // Commands go one at a time, because Kia rejects overlapping ones. Resolves to true if accepted.
  _send(key, domain, service, entity, data = {}) {
    if (this._busy[key]) return Promise.resolve(false);
    this._busy[key] = true;
    this._error = null;
    this._draw();
    const run = async () => {
      let ok = true;
      try {
        await this._hass.callService(domain, service, entity ? { entity_id: entity.entity_id, ...data } : data);
      } catch (err) {
        ok = false;
        this._error = `Kia didn't accept that: ${err?.message || "unknown error"}. Check the car before trying again.`;
        if (key === "refresh") this._refreshed = 0;
      }
      delete this._busy[key];
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: ok ? "success" : "failure" }));
      this._draw();
      return ok;
    };
    return (this._queue = this._queue.then(run, run));
  }
}

if (!customElements.get("ev9-card")) customElements.define("ev9-card", Ev9Card);
window.customCards = window.customCards || [];
window.customCards.push({ type: "ev9-card", name: "EV9 Card", description: "Range, charging, climate and locks for a Kia EV", preview: false });
console.info(`EV9 Card ${VERSION}`);

/* Rain, snow and lightning for the house. One small canvas over the picture, drawn about 30 times a second, and only while it is
 * really raining or snowing, the page is open and the picture is on screen. It thins itself out if a device can't keep up. */
const FALLS = { rainy: ["rain", 1], pouring: ["rain", 2], "lightning-rainy": ["rain", 1.7, true], lightning: ["rain", 0, true], hail: ["rain", 1.2], snowy: ["snow", 1], "snowy-rainy": ["rain", 0.8] };
class Weather {
  constructor(box) {
    const c = (this.c = document.createElement("canvas")); c.className = "falls"; c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;opacity:0;transition:opacity 1.5s"; box.append(c); this.g = c.getContext("2d");
    this.seen = true; this.ro = new ResizeObserver(() => this._fit()); this.ro.observe(c);
    this.io = new IntersectionObserver((l) => { this.seen = l.at(-1).isIntersecting; this._go(); }); this.io.observe(c);
    this.vis = () => this._go(); document.addEventListener("visibilitychange", this.vis);
  }
  set(state) { const f = FALLS[state] || null, k = f ? state : ""; if (k === this.k) return; this.k = k; this.f = f; this.c.style.opacity = f ? 1 : 0; if (f) this._fit(); this._go(); }
  _fit() {
    const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h || !this.f) return; const q = Math.min(1.25, devicePixelRatio || 1, Math.sqrt(1.3e6 / (w * h)));
    this.c.width = w * q; this.c.height = h * q; this.g.scale(q, q); this.w = w; this.h = h; this.rings = [];
    const snow = this.f[0] === "snow", n = Math.min(snow ? 160 : 340, Math.round(((w * h) / (snow ? 7000 : 3000)) * this.f[1])), R = Math.random;
    this.d = Array.from({ length: n }, () => { const z = R(); return { z, x: R() * w * 1.2, y: R() * h, g: h * (0.62 + 0.36 * z), s: R() * 6 }; }); this._paint(0, 0);
  }
  _go() {
    const on = this.f && this.seen && !document.hidden && this.c.isConnected; if (!on || this.raf) return; let last = performance.now(), late = 0;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return this._paint(0, 0);
    const step = (now) => {
      if (!this.f || !this.seen || document.hidden || !this.c.isConnected) { this.raf = 0; return; } this.raf = requestAnimationFrame(step); const gap = now - last; if (gap < 30) return; last = now;
      if (gap > 75 && gap < 1000 && ++late > 25 && this.d?.length > 40) { late = 0; this.d.length = Math.round(this.d.length * 0.6); } // lighten the load
      this._paint(Math.min(gap, 80) / 1000, now / 1000);
    };
    this.raf = requestAnimationFrame(step);
  }
  _paint(dt, t) {
    const { g, w, h, d } = this; if (!d) return; g.clearRect(0, 0, w, h);
    if (this.f[0] === "snow") {
      g.fillStyle = "#fff"; for (const p of d) { p.y += (26 + 46 * p.z) * dt; p.x += Math.sin(t * 0.7 + p.s) * 9 * dt; if (p.y > h) { p.y = -6; p.x = Math.random() * w * 1.1; } g.globalAlpha = 0.45 + 0.45 * p.z; g.beginPath(); g.arc(p.x, p.y, 1 + 1.9 * p.z, 0, 7); g.fill(); } g.globalAlpha = 1; return;
    }
    g.strokeStyle = "#eef4fc"; g.lineCap = "round";
    // Three depths, far to near. Each depth is a single stroke, which is what keeps this cheap.
    for (let k = 0; k < 3; k++) {
      g.beginPath(); g.lineWidth = [0.9, 1.3, 1.8][k]; g.globalAlpha = [0.3, 0.45, 0.62][k];
      for (const p of d) {
        if (Math.min(2, (p.z * 3) | 0) !== k) continue; const v = 620 + 620 * p.z, L = 9 + 20 * p.z; p.y += v * dt; p.x -= v * 0.13 * dt;
        if (p.y > p.g) { if (this.rings.length < 46 && dt) this.rings.push([p.x, p.g, 0, p.z]); p.y = -L - Math.random() * h * 0.25; p.x = Math.random() * w * 1.2; p.g = h * (0.6 + 0.24 * p.z + Math.random() * 0.15); }
        g.moveTo(p.x, p.y); g.lineTo(p.x + L * 0.13, p.y - L);
      }
      g.stroke();
    }
    g.lineWidth = 0.9; this.rings = this.rings.filter((r) => (r[2] += dt * 4) < 1); for (const [x, y, a, z] of this.rings) { g.globalAlpha = 0.55 * (1 - a); g.beginPath(); g.ellipse(x, y, (2 + 5 * z) * (0.3 + a), (0.8 + 1.8 * z) * (0.3 + a), 0, 0, 7); g.stroke(); }
    if (this.f[2] && dt) { if (!this.bolt || t > this.bolt + 1) this.bolt = t + 9 + Math.random() * 14; const a = t - this.bolt + 0.6; if (a > 0 && a < 0.6) { g.globalAlpha = 0.3 * (a < 0.12 ? a / 0.12 : 1 - (a - 0.12) / 0.48); g.fillStyle = "#e8f0ff"; g.fillRect(0, 0, w, h); } }
    g.globalAlpha = 1;
  }
  stop() { this.f = null; cancelAnimationFrame(this.raf); this.raf = 0; this.ro.disconnect(); this.io.disconnect(); document.removeEventListener("visibilitychange", this.vis); this.c.width = 0; this.c.remove(); }
}

/* The phone app turns a two-finger swipe into "previous page", which is the same move that slides the 3D model.
 * So the 3D page keeps a spare step in the history, at its own address. A swipe on the model lands on that step, which changes
 * nothing on screen, and is then put back. Going back any other way passes straight through to the page before. */
class SwipeGuard {
  constructor(card) {
    this.card = card; this.fingers = new Set(); this.until = 0; this.path = location.pathname;
    const two = () => { if (this.fingers.size > 1) { this.place(); this.until = performance.now() + 1500; } }, lift = (e) => { this.fingers.delete(e.pointerId); if (e.type === "pointerup") this.place(); };
    this.on = {
      pointerdown: (e) => { if (e.pointerType !== "touch") return; if (e.isPrimary) this.fingers.clear(); const p = e.composedPath(); if (p[0].localName === "canvas" && p.includes(card)) this.fingers.add(e.pointerId); two(); },
      pointermove: (e) => { if (this.fingers.has(e.pointerId)) two(); }, pointerup: lift, pointercancel: lift,
      popstate: () => { if (history.state?.house3d !== "base" || location.pathname !== this.path) return; if (performance.now() < this.until) history.forward(); else history.back(); },
    };
    for (const [k, f] of Object.entries(this.on)) window.addEventListener(k, f, { capture: true, passive: true });
    // Browsers skip steps that were added without a tap, so right after the tap that opened this page is the best moment.
    if (navigator.userActivation?.isActive) this.place();
  }
  place() {
    if (location.pathname !== this.path || history.state?.dialog) return; const s = history.state || {};
    if (s.house3d === "front" && (this.placed || window.navigation?.canGoForward === false)) { this.placed = true; return; }
    if (this.placed && s.house3d === "base") return; // on its way back already
    history.replaceState({ ...s, house3d: "base" }, "", location.href); history.pushState({ ...s, house3d: "front" }, "", location.href); this.placed = true;
  }
  stop() { for (const [k, f] of Object.entries(this.on)) window.removeEventListener(k, f, { capture: true }); }
}

// Stands in for the 3D house until its engine has arrived: the last picture shows at once, the live model takes over when it is ready.
class Home3DCard extends HTMLElement {
  static getStubConfig() { return { house: null }; }
  constructor() { super(); this.attachShadow({ mode: "open" }).innerHTML = `<style>:host{display:block;position:relative}home-3d-view{display:block}.pic{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:1;transition:opacity .35s}.pic.out{opacity:0}.note{display:grid;place-items:center;min-height:300px;color:#c9ced8;font:500 16px system-ui}</style>`; }
  setConfig(c) { this._config = c; if (this._view) this._view.setConfig(c); }
  set hass(h) { this._hass = h; if (this._view) this._view.hass = h; }
  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }
  connectedCallback() { if (navigator.maxTouchPoints > 0) this._guard ||= new SwipeGuard(this); this._open(); }
  disconnectedCallback() { this._guard?.stop(); this._guard = null; }
  async _open() {
    if (this._view || this._busy) return; this._busy = true;
    const root = this.shadowRoot; let pic;
    try { const p = JSON.parse(localStorage.getItem("home3d-pic")), up = !look.sun(this._hass).down; if (p && p.up === up && Math.abs(p.w - innerWidth) < 60) { pic = new Image(); pic.className = "pic"; pic.alt = ""; pic.src = p.src; this.style.minHeight = "60vh"; root.append(pic); } } catch { /* no picture yet */ }
    root.querySelector(".note")?.remove();
    try {
      // Let the page and the picture appear before the heavy work starts.
      await look.load3d(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30)));
      const v = document.createElement("home-3d-view"); v.setConfig(this._config); if (this._hass) v.hass = this._hass;
      if (pic) v.addEventListener("scene-drawn", () => { pic.classList.add("out"); setTimeout(() => pic.remove(), 400); }, { once: true });
      this._view = v; root.append(v); this.style.minHeight = "";
      if (pic) setTimeout(() => pic.remove(), 8000);
    } catch (e) { pic?.remove(); root.insertAdjacentHTML("beforeend", `<div class="note">The 3D house could not load. Pull down to refresh.</div>`); console.warn("Home 3D did not load", e); }
    this._busy = false;
  }
}
if (!customElements.get("home-3d-card")) customElements.define("home-3d-card", Home3DCard);
window.customCards.push({ type: "home-3d-card", name: "Home 3D", description: "A live 3D model of your house", preview: false });

import(new URL(`./home-hub.js?v=${VERSION}`, import.meta.url)).catch((e) => console.warn("home-hub.js did not load", e));
