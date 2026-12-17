/* 由 src/ 產生（python3 tools/build.py），不要直接改這個檔案 */

(() => {

"use strict";

const THEMES = ["report", "cream", "ink", "mint", "vermilion", "sky", "sakura", "terracotta", "matcha", "lavender", "latte", "concrete", "coral", "lagoon", "mono", "newsprint", "navy", "dusk", "neon", "forest", "wine", "carbon", "abyss", "chalkboard", "aurora", "espresso", "sun", "cobalt", "tomato", "grape"];
const FONTS = {
  "sans": "family=Inter:wght@400;600;800&family=Noto+Sans+TC:wght@400;500;700;900",
  "light": "family=Inter:wght@300;400;600&family=Noto+Sans+TC:wght@300;400;700",
  "heavy": "family=Archivo+Black&family=Noto+Sans+TC:wght@400;500;700;900",
  "tech": "family=Space+Grotesk:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;700;900",
  "geo": "family=Outfit:wght@400;600;800&family=Chiron+Hei+HK:wght@400;600;800",
  "serif": "family=Noto+Serif+TC:wght@700;900&family=Noto+Sans+TC:wght@400;500;700;900",
  "book": "family=EB+Garamond:wght@400;600;700&family=Noto+Serif+TC:wght@400;500;700;900",
  "classic": "family=Playfair+Display:wght@700;900&family=Noto+Serif+TC:wght@700;900&family=Noto+Sans+TC:wght@400;500;700",
  "sung": "family=Fraunces:wght@400;600;800&family=Chiron+Sung+HK:wght@400;600;800",
  "ming": "family=Cactus+Classical+Serif&family=Noto+Serif+TC:wght@400;500;700",
  "kai": "family=LXGW+WenKai+TC:wght@400;700",
  "kai-head": "family=LXGW+WenKai+TC:wght@400;700&family=Noto+Sans+TC:wght@400;500;700",
  "round": "family=Nunito:wght@400;700;900&family=Chiron+GoRound+TC:wght@400;700;900",
  "huninn": "family=Huninn",
  "hand": "family=Iansui&family=LXGW+WenKai+TC:wght@400;700",
  "poster": "family=Bebas+Neue&family=WDXL+Lubrifont+TC&family=Noto+Sans+TC:wght@400;500;700;900",
  "retro": "family=DM+Serif+Display&family=Chocolate+Classical+Sans",
  "mono": "family=JetBrains+Mono:wght@400;700;800&family=Noto+Sans+TC:wght@400;500;700;900"
};

/* ---------- 外觀：網址參數與字體載入 ---------- */

const AXES = ["theme", "font", "look", "bg"];

/** ?theme= &font= &look= &bg= previews a deck in another style without editing it. */
function applyUrlStyle() {
  const query = new URLSearchParams(location.search);
  for (const axis of AXES) if (query.has(axis)) document.body.setAttribute(`data-${axis}`, query.get(axis));
}

/** Load the web font files of the chosen font only. A bundled deck already carries them. */
function loadFont() {
  const families = FONTS[document.body.dataset.font ?? "sans"];
  if (!families || document.getElementById("deck-fonts")) return;
  const sheet = Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: `https://fonts.googleapis.com/css2?${families}&display=swap`,
  });
  document.head.append(sheet);
}

/* ---------- 線條圖示：<i data-icon="book"></i>，大小用 class="lg" 或 "xl"，顏色跟著文字 ---------- */
const ICONS = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 15l-3-3c1-4 4-8 10-9 0 0 1 6-9 12z"/><circle cx="15" cy="9" r="1.5"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4z"/><path d="M12 5v16"/>',
  heart: '<path d="M12 20s-8-4.7-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.3-8 11-8 11z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19 13 11"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  home: '<path d="M3 11 12 4l9 7M5 10v10h14V10"/>',
  trend: '<path d="M3 17 9 11l4 4 8-8M15 7h6v6"/>',
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  puzzle: '<path d="M4 4h6v3a2 2 0 1 0 4 0V4h6v6h-3a2 2 0 1 0 0 4h3v6H4z"/>',
  wave: '<path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3-3 5-2"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  gift: '<rect x="3" y="8" width="18" height="5"/><path d="M5 13v8h14v-8M12 8v13M12 8C10 3 6 4 7.5 6.5S12 8 12 8s3.5 0 4.5-1.5S14 3 12 8"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6"/>',
  edu: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

function drawIcon(el) {
  const shape = ICONS[el.dataset.icon];
  if (!shape) return console.error(`沒有圖示 "${el.dataset.icon}"，可用：${Object.keys(ICONS).join(" ")}`);
  el.classList.add("icon");
  el.innerHTML = `<svg viewBox="0 0 24 24">${shape}</svg>`;
}

/* =====================================================================
   CORE — 圖表與圖解共用：產生標籤、顏色、刻度、出場順序、掛載
   寫法：<figure data-chart="columns"><script type="application/json">{ "labels": […], "values": […] }</script></figure>
   ===================================================================== */

/** All chart and diagram types: name → draw(options, { w, h }) which returns markup. */
const CHARTS = {};

// ---------- markup ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const round = (v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v);

/** tag("rect", { x: 1 }, …) → markup. Empty attributes and children are left out; children are markup, so escape text first. */
function tag(name, attrs, ...children) {
  const list = Object.entries(attrs || {}).filter(([, v]) => v != null && v !== false);
  return `<${name}${list.map(([k, v]) => ` ${k}="${esc(round(v))}"`).join("")}>${children.flat(Infinity).filter((c) => c || c === 0).join("")}</${name}>`;
}
const text = (x, y, content, cls, attrs) => tag("text", { x, y, class: cls, ...attrs }, esc(content));
const line = (d, cls, attrs) => tag("path", { d, class: cls, ...attrs });
const svg = (w, h, ...children) => tag("svg", { viewBox: `0 0 ${round(w)} ${round(h)}`, class: "chart" }, children);

/** Attributes that make an element appear on press `b`, `at` seconds after it. */
const beat = (b, fx, at) => ({ "data-b": b, "data-fx": fx, "data-at": at == null ? null : at.toFixed(2) });

// ---------- colours ----------
const PALETTE = ["accent", "accent-2", "accent-4", "accent-3", "muted"];
const NAMED = [...PALETTE, "good", "bad", "ink", "line"];
/** "accent-2" → var(--accent-2); anything else is used as written. */
const color = (c) => (NAMED.includes(c) ? `var(--${c})` : c);
/** The readable text colour on top of a palette colour. */
const onColor = (c) => (c === "var(--ink)" ? "var(--bg)" : c.replace("var(--", "var(--on-"));
/** Style for a filled box with text in it (class on-fill): palette colours have a tested text colour, mixed ones compute it. */
const filled = (c) => `--fill: ${c}${c.startsWith("var(") ? `; color: ${onColor(c)}` : ""}`;
/** A palette colour mixed with paper: tint("accent", 40) is a light accent. Put text on it with class on-fill. */
const tint = (c, percent) => (percent >= 100 ? color(c) : `color-mix(in srgb, ${color(c)} ${percent}%, var(--paper))`);

// ---------- numbers ----------
/** Formats values with the chart's prefix, unit and thousands separators. Give it all the values to get the same number of decimals everywhere. */
function formatter({ prefix = "", unit = "" }, values = []) {
  const decimals = Math.max(0, ...values.map((v) => (String(v).split(".")[1] ?? "").length));
  const digits = { minimumFractionDigits: Math.min(decimals, 2), maximumFractionDigits: 2 };
  return (v) => prefix + Number(v).toLocaleString("en-US", digits) + unit;
}
const sum = (values) => values.reduce((a, b) => a + b, 0);
const scale = (min, max, from, to) => (v) => from + ((v - min) / (max - min)) * (to - from);

/** Round tick values that cover min…max. */
function ticksFor(min, max, count = 5) {
  const raw = (max - min) / count || 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].find((m) => m * power >= raw * 0.999) * power;
  const out = [];
  for (let i = Math.floor(min / step + 1e-9); i <= Math.ceil(max / step - 1e-9); i++) out.push(+(i * step).toFixed(10));
  return out;
}

/** Estimated width of a text; Chinese characters are one em, others about 0.6. */
const textWidth = (s, size) => sum([...String(s)].map((c) => (c.charCodeAt(0) > 0x2e7f ? 1 : 0.6))) * size;

/** Point at `angle` degrees on a circle; 0 is 12 o'clock, clockwise. */
function polar(cx, cy, r, angle) {
  const a = ((angle - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}
const pathOf = (points) => "M" + points.map((p) => p.map(round).join(" ")).join(" L");

/** Push labels apart so that neighbours are at least `gap` apart; keeps their order. */
function spread(ys, gap) {
  const out = [];
  let last = -Infinity;
  ys.map((y, i) => [y, i]).sort((a, b) => a[0] - b[0]).forEach(([y, i]) => (out[i] = last = Math.max(y, last + gap)));
  return out;
}

// ---------- options every type understands ----------
const missing = (what) => {
  throw new Error(`缺少 "${what}"`);
};
const need = (options, ...keys) => keys.forEach((k) => options[k] ?? missing(k));
const isHighlight = (o, name) => [].concat(o.highlight ?? []).includes(name);

/** When item i appears: beats:[0,1,1,2] = press of every item; beat = first press, step = one item per press, highlightBeat = press for the highlighted ones. */
function beatFor(o, i, name) {
  if (Array.isArray(o.beats)) return o.beats[i];
  if (o.highlightBeat != null && isHighlight(o, name)) return o.highlightBeat;
  return (o.beat ?? 0) + (o.step ? i : 0);
}
/** Delay for item i; items that have a press of their own start at once. */
const delayFor = (o, i, each = 0.1) => (o.step ? 0 : i * each);

/** Series with their colour and press filled in. `values` alone counts as one series. */
function seriesOf(o) {
  if (!o.series) need(o, "values");
  return (o.series ?? [{ values: o.values }]).map((s, i) => ({
    ...s,
    color: color(s.color ?? o.color ?? PALETTE[i % PALETTE.length]),
    beat: s.beat ?? o.beat ?? 0,
  }));
}

/** One row of colour keys above a chart. */
const LEGEND_HEIGHT = 70;
function legend(items, shape) {
  const keys = items.map((s) =>
    tag("span", beat(s.beat ?? 0, "fade", 0), tag("i", { style: `background: ${s.color}`, class: shape }), esc(s.name)),
  );
  return tag("div", { class: "keys" }, keys);
}

// ---------- mounting ----------
/** Room inside an element, without its padding. */
function roomIn(el) {
  const css = getComputedStyle(el);
  const inner = (size, a, b) => size - parseFloat(css[a]) - parseFloat(css[b]);
  return { w: inner(el.clientWidth, "paddingLeft", "paddingRight"), h: inner(el.clientHeight, "paddingTop", "paddingBottom") };
}

function drawChart(figure) {
  const type = figure.dataset.chart;
  const data = figure.querySelector("script");
  try {
    if (!CHARTS[type]) throw new Error(`沒有這種圖表，可用：${Object.keys(CHARTS).join(" ")}`);
    const options = JSON.parse(data.textContent);
    const box = roomIn(figure);
    figure.insertAdjacentHTML("beforeend", CHARTS[type](options, box));
    figure.setAttribute("role", "img");
    if (!figure.hasAttribute("aria-label")) figure.setAttribute("aria-label", describe(figure));
  } catch (e) {
    // show the mistake on the slide: whoever writes the deck sees it at once
    figure.insertAdjacentHTML("beforeend", tag("p", { class: "chart-error" }, esc(`圖表 ${type}：${e.message}`)));
    console.error(`chart ${type}:`, e);
  }
}
/** Screen readers get the slide title and the texts in the picture. */
function describe(figure) {
  const title = figure.closest(".slide")?.querySelector("h1, h2")?.textContent ?? "";
  const words = [...figure.querySelectorAll("text, b, span")].filter((el) => !el.children.length).map((el) => el.textContent);
  return `${title}：${words.join("、")}`.slice(0, 400);
}

/** <td data-bar="412">: a bar whose length is relative to the largest value in the same table. */
function drawTableBars(table) {
  const cells = [...table.querySelectorAll("[data-bar]")];
  const max = Math.max(...cells.map((c) => +c.dataset.bar));
  cells.forEach((c, i) => {
    const press = beat(table.dataset.barBeat ?? 0, "grow", i * 0.08);
    c.innerHTML = tag("span", { class: "ib", style: `width: ${round((c.dataset.bar / max) * 100)}%`, ...press });
  });
}

/* ---------- 有座標軸的圖：columns line spark scatter quadrant waterfall box curves ---------- */

/** A plot area without axes or numbers, for curves that only show a shape. */
function bareAxes(o, { w, h }) {
  return { x0: 0, y0: 30, x1: w, y1: h - 10, Y: scale(o.min ?? 0, o.max ?? 100, o.notes ? h - 120 : h - 24, 40), format: formatter(o), markup: [] };
}

/**
 * Axes and grid for a plot area. Returns the corners, the y scale and the markup.
 * o: min max ticks unit prefix xTitle yTitle    values: all the numbers that must fit
 */
function axes(o, { w, h }, values, { right = 10, fromZero = true } = {}) {
  const low = o.min ?? (fromZero ? Math.min(0, ...values) : Math.min(...values));
  const ticks = o.ticks ?? ticksFor(low, o.max ?? Math.max(...values), 4);
  const [min, max] = [o.min ?? ticks[0], o.max ?? ticks.at(-1)];
  const format = formatter(o);
  const x0 = Math.max(...ticks.map((t) => textWidth(format(t), 26))) + 24;
  const y0 = o.yTitle ? 66 : 46;
  const [x1, y1] = [w - right, h - (o.xTitle ? 96 : 60)];
  const Y = scale(min, max, y1, y0);
  const shown = ticks.filter((t) => t >= min && t <= max);
  const markup = [
    line(shown.filter((t) => t !== min).map((t) => `M${round(x0)} ${round(Y(t))} H${round(x1)}`).join(" "), "grid"),
    shown.map((t) => text(x0 - 14, Y(t) + 9, format(t), "ytick")),
    line(`M${round(x0)} ${y0 - 14} V${round(y1)} H${round(x1 + 8)}`, "axis"),
    o.yTitle && text(x0, 26, `↑ ${o.yTitle}`, "axis-title"),
    o.xTitle && text(x1, h - 6, `${o.xTitle} →`, "axis-title end"),
  ];
  return { x0, y0, x1, y1, Y, format, markup };
}

/** Reference lines: { y: 60, text } across, or { x: 68.6, text } upright, with their own beat. */
function ruleLines(o, a, X) {
  return (o.rules ?? []).map((r) => {
    const label = r.text ?? "";
    const [d, tx, ty] =
      r.x != null
        ? [`M${round(X(r.x))} ${a.y0 - 14} V${round(a.y1)}`, X(r.x) + 12, a.y0 - 2]
        : [`M${round(a.x0)} ${round(a.Y(r.y))} H${round(a.x1)}`, a.x0 + 16, a.Y(r.y) - 14];
    return tag("g", beat(r.beat ?? 0, "fade"), line(d, "dash"), text(tx, ty, label, "note"));
  });
}

/**
 * 直條圖。labels + values 或 series:[{name, values, color, beat, error}]；stacked 堆疊；
 * edges:[20,30,…] 代替 labels 就是直方圖；highlight 強調的標籤，其他變灰；
 * dots:true 畫點不畫長條（軸不從 0 開始、或重點是誤差範圍時）；標籤用 \n 可以分兩行。
 */
CHARTS.columns = (o, box) => {
  const series = seriesOf(o);
  const labels = o.edges ? o.edges.slice(0, -1) : (need(o, "labels"), o.labels);
  const named = series.some((s) => s.name);
  const twoLines = labels.some((l) => String(l).includes("\n"));
  const area = { w: box.w, h: box.h - (named ? LEGEND_HEIGHT : 0) };
  const totals = labels.map((_, i) => sum(series.map((s) => s.values[i])));
  const errorOf = (s, i) => (Array.isArray(s.error) ? s.error[i] : (s.error ?? 0));
  const tops = o.stacked ? totals : series.flatMap((s) => s.values.map((v, i) => v + errorOf(s, i)));
  const a = axes(o, { w: area.w, h: area.h - (twoLines ? 36 : 0) }, tops);
  const band = (a.x1 - a.x0) / labels.length;
  const columns = o.stacked ? 1 : series.length;
  const width = o.edges ? band - 6 : Math.min((band * (columns > 1 ? 0.76 : 0.6)) / columns, 170);
  const size = labels.length > 8 || columns > 2 ? 26 : 32;
  const plainFormat = formatter({ prefix: o.prefix }, series.flatMap((s) => s.values)); // the unit is on the axis
  const out = [];

  labels.forEach((label, i) => {
    const center = a.x0 + (i + 0.5) * band;
    let floor = a.y1;
    series.forEach((s, j) => {
      const plain = series.length === 1 && o.highlight != null && !isHighlight(o, label);
      const fill = plain ? color(o.rest ?? "muted") : s.color;
      const b = series.length === 1 ? (o.series?.[0].beat ?? beatFor(o, i, label)) : s.beat;
      const x = center + (j - (columns - 1) / 2) * (columns > 1 ? width + 8 : 0) - width / 2;
      const top = floor - (a.y1 - a.Y(s.values[i]));
      const at = delayFor(o, i) + (o.stacked ? j * 0.25 : 0);
      const rect = { x, y: top, width, height: Math.max(0, floor - top), rx: o.stacked || o.edges ? 0 : 8 };
      out.push(o.dots
        ? tag("circle", { cx: x + width / 2, cy: top, r: 15, style: `fill: ${fill}`, ...beat(b, "pop", at) })
        : tag("rect", { ...rect, style: `fill: ${fill}`, ...beat(b, "rise", at) }));
      if (o.stacked) return void (floor = top);
      const x2 = x + width / 2;
      const error = errorOf(s, i);
      const valueTop = error ? a.Y(s.values[i] + error) : top;
      if (error) {
        const low = a.Y(s.values[i] - error);
        const d = `M${round(x2)} ${round(low)} V${round(valueTop)} M${round(x2 - 14)} ${round(low)} h28 M${round(x2 - 14)} ${round(valueTop)} h28`;
        out.push(line(d, "whisker", beat(b, "fade", at + 0.5)));
      }
      const strong = fill === "var(--accent)" && (series.length > 1 || o.highlight != null);
      out.push(text(x2, valueTop - 14, plainFormat(s.values[i]), strong ? "vlabel em-fill" : "vlabel", { style: `font-size: ${size}px`, ...beat(b, "fade", at + 0.5) }));
    });
    if (o.stacked) out.push(text(center, floor - 16, round(totals[i]), "vlabel", beat(series.at(-1).beat, "fade", delayFor(o, i) + 0.8)));
    if (!o.edges) {
      const [first, second] = String(label).split("\n");
      out.push(text(center, a.y1 + 46, first, "xtick"), second && text(center, a.y1 + 82, second, "small middle"));
    }
  });

  const X = o.edges && scale(o.edges[0], o.edges.at(-1), a.x0, a.x1);
  if (o.edges) out.push(o.edges.map((e) => text(X(e), a.y1 + 40, e, "xtick")));
  return (named ? legend(series) : "") + svg(area.w, area.h, a.markup, out, ruleLines(o, a, X));
};

/** A smooth curve through the points that never overshoots them (monotone cubic), or straight segments. */
function linePath(points, smooth) {
  if (!smooth) return pathOf(points);
  const slopes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]));
  const tangent = points.map((_, i) => {
    const [a, b] = [slopes[i - 1] ?? slopes[0], slopes[i] ?? slopes.at(-1)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return pathOf(points.slice(0, 1)) + points.slice(1).map(([x, y], i) => {
    const [x0, y0] = points[i];
    const third = (x - x0) / 3;
    return ` C${[x0 + third, y0 + tangent[i] * third, x - third, y - tangent[i + 1] * third, x, y].map(round).join(" ")}`;
  }).join("");
}

/**
 * 折線圖。labels + values 或 series；area 面積；smooth 平滑；dots 每點畫圓；showValues 每點寫數值；
 * band:{from,to,text} 灰色區段；notes:[{at,text,beat,below}] 事件標註；rules 參考線；
 * bare:true 不畫座標軸與標籤，點落在各欄正中央，可以對齊下方的 .grid-5。
 */
CHARTS.line = (o, box) => {
  need(o, "labels");
  const series = seriesOf(o);
  const format = formatter(o, series.flatMap((s) => s.values));
  const named = series.some((s) => s.name);
  const endText = (s) => (s.name ? `${s.name} ${format(s.values.at(-1))}` : (o.endLabel ?? format(s.values.at(-1))));
  const right = named ? Math.max(...series.map((s) => textWidth(endText(s), 32))) + 60 : 40;
  const all = series.flatMap((s) => s.values);
  const a = o.bare ? bareAxes(o, box) : axes(o, box, all, { right, fromZero: o.min == null });
  const inset = Math.min(o.bare ? Infinity : 70, (a.x1 - a.x0) / o.labels.length / 2);
  const X = scale(0, o.labels.length - 1, a.x0 + inset, a.x1 - (named ? 0 : inset));
  const at = (label) => {
    const i = o.labels.indexOf(label);
    if (i < 0) throw new Error(`labels 裡沒有 "${label}"`);
    return i;
  };
  const out = [];

  if (o.band) {
    const half = (X(1) - X(0)) / 2;
    const [from, to] = [X(at(o.band.from)) - half, X(at(o.band.to)) + half];
    out.push(tag("rect", { x: from, y: a.y0 - 14, width: to - from, height: a.y1 - a.y0 + 14, class: "band" }));
    out.push(text((from + to) / 2, a.y1 - 18, o.band.text ?? "", "note middle"));
  }
  const ends = spread(series.map((s) => a.Y(s.values.at(-1))), 40);
  series.forEach((s, k) => {
    const points = s.values.map((v, i) => [X(i), a.Y(v)]);
    const d = linePath(points, o.smooth);
    const [lx, ly] = points.at(-1);
    const paint = `fill: ${s.color}`;
    if (o.area) out.push(line(`${d} L${round(lx)} ${round(a.y1)} L${round(points[0][0])} ${round(a.y1)} Z`, "area", { style: paint, ...beat(s.beat, "fade", 0.8) }));
    out.push(line(d, "line", { pathLength: 1, style: `stroke: ${s.color}`, ...beat(s.beat, "draw") }));
    const dots = o.dots ? points : [points.at(-1)];
    const numbers = o.showValues && points.slice(0, -1).map(([x, y], i) => text(x, y - 30, format(s.values[i]), "note middle"));
    const label = named
      ? text(lx + 28, ends[k] + 11, endText(s), "lab-end", { style: paint })
      : !o.notes && text(lx, ly - 30, endText(s), "lab-end middle", { style: paint });
    out.push(tag("g", beat(s.beat, "fade", 0.9), dots.map(([cx, cy]) => tag("circle", { cx, cy, r: 11, class: "pt", style: paint })), numbers, label));
  });
  for (const n of o.notes ?? []) {
    const i = at(n.at);
    const [x, y, dir] = [X(i), a.Y(series[0].values[i]), n.below ? 1 : -1];
    const stem = line(`M${round(x)} ${round(y + dir * 18)} v${dir * 60}`, "stem");
    out.push(tag("g", beat(n.beat ?? 0, "pop"), stem, text(x, y + dir * 94 + (n.below ? 14 : 0), n.text, "note middle")));
  }
  const size = o.labels.length > 9 ? 26 : 28;
  if (!o.bare) out.push(o.labels.map((l, i) => text(X(i), a.y1 + 46, l, "xtick", { style: `font-size: ${size}px` })));
  return svg(box.w, box.h, a.markup, out, ruleLines(o, a, X));
};

/** 走勢小圖：只有線，放在卡片裡。values；area；rule 參考值；min / max 讓多張圖用同一把尺。 */
CHARTS.spark = (o, { w, h }) => {
  need(o, "values");
  const [min, max] = [o.min ?? Math.min(...o.values), o.max ?? Math.max(...o.values)];
  const X = scale(0, o.values.length - 1, 6, w - 14);
  const Y = scale(min, max, h - 10, 12);
  const paint = color(o.color ?? "accent");
  const points = o.values.map((v, i) => [X(i), Y(v)]);
  const d = pathOf(points);
  const [cx, cy] = points.at(-1);
  return svg(w, h,
    o.rule != null && line(`M0 ${round(Y(o.rule))} H${round(w)}`, "dash faint"),
    o.area && line(`${d} L${round(cx)} ${round(h)} L${round(points[0][0])} ${round(h)} Z`, "area", { style: `fill: ${paint}` }),
    line(d, "line thin", { style: `stroke: ${paint}` }),
    tag("circle", { cx, cy, r: 9, style: `fill: ${paint}` }),
  );
};

/** Least-squares line and correlation of [x, y] points. */
function fitLine(points) {
  const mean = (k) => sum(points.map((p) => p[k])) / points.length;
  const [mx, my] = [mean(0), mean(1)];
  const product = (i, j) => sum(points.map((p) => (p[i] - [mx, my][i]) * (p[j] - [mx, my][j])));
  const slope = product(0, 1) / product(0, 0);
  return { slope, start: my - slope * mx, r: product(0, 1) / Math.sqrt(product(0, 0) * product(1, 1)) };
}

/**
 * 散佈圖／泡泡圖。points:[[x,y],…] 或 [{name,x,y,size}]；x 和 y 各自 {title,min,max,ticks,unit,prefix,log}；
 * trend:true 畫最小平方趨勢線（trendBeat 第幾下）；size 是數值，圓的面積和它成正比。
 */
CHARTS.scatter = (o, box) => {
  need(o, "points");
  const points = o.points.map((p) => (Array.isArray(p) ? { x: p[0], y: p[1] } : p));
  const { x: xo = {}, y: yo = {} } = o;
  const a = axes({ ...yo, yTitle: yo.title, xTitle: xo.title }, box, points.map((p) => p.y), { right: 30, fromZero: false });
  const xs = points.map((p) => p.x);
  const ticks = xo.ticks ?? ticksFor(xo.min ?? Math.min(...xs), xo.max ?? Math.max(...xs));
  const [min, max] = [xo.min ?? ticks[0], xo.max ?? ticks.at(-1)];
  const X = xo.log ? (v) => scale(Math.log(min), Math.log(max), a.x0, a.x1)(Math.log(v)) : scale(min, max, a.x0, a.x1);
  const biggest = Math.max(...points.map((p) => p.size ?? 0));
  const radius = (p) => (biggest ? Math.max(16, Math.sqrt((p.size ?? 0) / biggest) * 92) : 13);
  const format = formatter(xo);
  const dots = points.map((p, i) => {
    const strong = isHighlight(o, p.name);
    const fill = strong ? "var(--accent)" : color(p.name ? "muted" : "accent-4");
    const r = radius(p);
    const [cx, cy] = [X(p.x), a.Y(p.y)];
    const name = p.name && text(cx, cy - r - 14, p.name, strong ? "note middle em-fill" : "note middle");
    const b = beatFor(o, i, p.name);
    return tag("g", beat(b, "pop", delayFor(o, i, p.name ? 0.12 : 0.03)), tag("circle", { cx, cy, r, style: `fill: ${fill}; opacity: ${strong ? 1 : p.name ? 0.55 : 0.75}` }), name);
  });
  let trend;
  if (o.trend) {
    const { slope, start } = fitLine(points.map((p) => [p.x, p.y]));
    const ends = [min + (max - min) * 0.03, min + (max - min) * 0.97].map((v) => [X(v), a.Y(start + slope * v)]);
    trend = line(pathOf(ends), "line", { pathLength: 1, style: "stroke: var(--accent)", ...beat(o.trendBeat ?? o.beat ?? 0, "draw") });
  }
  return svg(box.w, box.h, a.markup, ticks.map((t) => text(X(t), a.y1 + 42, format(t), "xtick")), dots, trend);
};

/** 定位圖。x:["低成本","高成本"]、y:["一體適用","高度個人化"]（都是由低到高）；points:[{name,x,y}]，x、y 是 0–100。 */
CHARTS.quadrant = (o, { w, h }) => {
  need(o, "x", "y", "points");
  const [left, bottom] = [64, 60];
  const X = scale(0, 100, left, w - 4);
  const Y = scale(0, 100, h - bottom, 4);
  const mid = [X(50), Y(50)].map(round);
  const upright = (y, label, end) => text(0, 0, label, end ? "axis-title end" : "axis-title", { transform: `translate(34 ${round(y)}) rotate(-90)` });
  return svg(w, h,
    tag("rect", { x: X(0), y: Y(100), width: X(100) - X(0), height: Y(0) - Y(100), class: "panel" }),
    line(`M${mid[0]} ${round(Y(97))} V${round(Y(3))} M${round(X(2))} ${mid[1]} H${round(X(98))}`, "grid bold"),
    text(X(0), h - 14, `← ${o.x[0]}`, "axis-title"),
    text(X(100), h - 14, `${o.x[1]} →`, "axis-title end"),
    upright(Y(0), `← ${o.y[0]}`),
    upright(Y(100), `${o.y[1]} →`, true),
    o.points.map((p, i) => {
      const strong = isHighlight(o, p.name);
      const [cx, cy, r] = [X(p.x), Y(p.y), strong ? 34 : 20];
      const label = text(cx, cy + r + (strong ? 52 : 38), p.name, strong ? "note middle em-fill large" : "note middle");
      const halo = strong && tag("circle", { cx, cy, r: r + 14, style: "fill: var(--accent-l)" });
      const dot = tag("circle", { cx, cy, r, style: `fill: var(--${strong ? "accent" : "muted"})` });
      return tag("g", beat(beatFor(o, i, p.name), "pop", delayFor(o, i)), halo, dot, label);
    }),
  );
};

/**
 * 瀑布圖。items:[["期初",100],["新客戶",46],["流失",-31],["期末"]]：第一項是起點，沒寫數值的是到那裡為止的合計；
 * 最後可以加一條對照 ["超商時薪",190,"compare"]。highlight 讓某個合計變成重點色。
 */
CHARTS.waterfall = (o, box) => {
  need(o, "items");
  let running = 0;
  const steps = o.items.map(([name, value, compare], i) => {
    if (compare) return { name, value, compare, total: true, from: 0, to: value };
    const total = i === 0 || value == null;
    const from = total ? 0 : running;
    running = total ? (value ?? running) : running + value;
    return { name, value: value ?? running, total, from, to: running };
  });
  const a = axes(o, box, steps.flatMap((s) => [s.from, s.to]));
  const band = (a.x1 - a.x0) / steps.length;
  const width = Math.min(band * 0.7, 180);
  const items = steps.map((s, i) => {
    const center = a.x0 + (i + 0.5) * band;
    const [top, bottom] = [a.Y(Math.max(s.from, s.to)), a.Y(Math.min(s.from, s.to))];
    const bar = s.compare ? "accent-4" : isHighlight(o, s.name) ? "accent" : i ? "ink" : "muted";
    const fill = s.total ? bar : s.value > 0 ? "good" : "bad";
    const sign = !s.total && s.value > 0 ? "+" : "";
    const b = beatFor(o, i, s.name);
    const next = steps[i + 1] && !steps[i + 1].compare && line(`M${round(center + width / 2)} ${round(a.Y(s.to))} h${round(band - width)}`, "dash faint", beat(b, "fade"));
    return [
      tag("rect", { x: center - width / 2, y: top, width, height: bottom - top, rx: 8, style: `fill: var(--${fill})`, ...beat(b, s.total ? "rise" : "fade") }),
      text(center, top - 16, sign + a.format(s.value), "vlabel", beat(b, "fade")),
      next,
      text(center, a.y1 + 46, s.name, "xtick"),
    ];
  });
  return svg(box.w, box.h, a.markup, items);
};

/** Five numbers of a box plot; points further than 1.5 box lengths away are outliers. */
function boxStats(values) {
  const v = [...values].sort((a, b) => a - b);
  const at = (p) => {
    const k = (v.length - 1) * p;
    return v[Math.floor(k)] + (v[Math.ceil(k)] - v[Math.floor(k)]) * (k % 1);
  };
  const [q1, q3] = [at(0.25), at(0.75)];
  const reach = 1.5 * (q3 - q1);
  const inside = v.filter((x) => x >= q1 - reach && x <= q3 + reach);
  return { box: [inside[0], q1, at(0.5), q3, inside.at(-1)], outliers: v.filter((x) => x < q1 - reach || x > q3 + reach) };
}

/** 箱形圖。groups:[{name, values:[原始數據]}]，或直接給 {name, box:[最小,Q1,中位數,Q3,最大], outliers:[…]}。 */
CHARTS.box = (o, box) => {
  need(o, "groups");
  const groups = o.groups.map((g) => ({ outliers: [], ...g, ...(g.values && boxStats(g.values)) }));
  const a = axes(o, box, groups.flatMap((g) => [...g.box, ...g.outliers]), { fromZero: false });
  const band = (a.x1 - a.x0) / groups.length;
  const items = groups.map((g, i) => {
    const x = a.x0 + (i + 0.5) * band;
    const half = Math.min(band * 0.28, 80);
    const [low, q1, middle, q3, high] = g.box.map(a.Y);
    const paint = `--c: var(--${isHighlight(o, g.name) ? "accent" : "accent-4"})`;
    const whisker = `M${round(x)} ${round(low)} V${round(q1)} M${round(x)} ${round(q3)} V${round(high)} M${round(x - half / 2)} ${round(low)} h${round(half)} M${round(x - half / 2)} ${round(high)} h${round(half)}`;
    return [
      tag("g", { class: "boxplot", style: paint, ...beat(beatFor(o, i, g.name), "pop", delayFor(o, i)) },
        line(whisker),
        tag("rect", { x: x - half, y: q3, width: half * 2, height: q1 - q3, rx: 10 }),
        line(`M${round(x - half)} ${round(middle)} h${round(half * 2)}`, "median"),
        g.outliers.map((v) => tag("circle", { cx: x, cy: a.Y(v), r: 10 })),
      ),
      text(x, a.y1 + 46, g.name, "xtick"),
    ];
  });
  return svg(box.w, box.h, a.markup, items);
};

/** Where two straight lines, each given by two points, cross. */
function crossing([[ax, ay], [bx, by]], [[cx, cy], [dx, dy]]) {
  const d = (ax - bx) * (cy - dy) - (ay - by) * (cx - dx);
  const p = ax * by - ay * bx;
  const q = cx * dy - cy * dx;
  return [(p * (cx - dx) - (ax - bx) * q) / d, (p * (cy - dy) - (ay - by) * q) / d];
}

/**
 * 概念曲線圖（供需、成本收益）。座標 0–100；lines:[{name,from:[x,y],to:[x,y],color,beat}]；
 * points:[{at:["D","S₀"],x:"Q₀",y:"W₀",color,beat}] 自動算出兩條線的交點並畫虛線到座標軸。
 */
CHARTS.curves = (o, { w, h }) => {
  need(o, "lines");
  const X = scale(0, 100, 110, w - 90);
  const Y = scale(0, 100, h - 80, 60);
  const place = ([x, y]) => [X(x), Y(y)];
  const find = (name) => o.lines.find((l) => l.name === name) ?? missing(`lines: ${name}`);
  const lines = o.lines.map((l) => {
    const paint = color(l.color ?? "muted");
    const [x, y] = place(l.to);
    return tag("g", beat(l.beat ?? 0, "fade"), line(pathOf([l.from, l.to].map(place)), "line", { style: `stroke: ${paint}` }), text(x + 14, y + 10, l.name, "lab-end", { style: `fill: ${paint}` }));
  });
  const points = (o.points ?? []).map((p) => {
    const [a, b] = p.at.map(find).map((l) => [l.from, l.to]);
    const [x, y] = place(crossing(a, b)).map(round);
    const paint = color(p.color ?? "ink");
    const guide = `${p.y ? `M${X(0)} ${y} H${x}` : ""}${p.x ? ` M${x} ${y} V${Y(0)}` : ""}`;
    return tag("g", { style: `--c: ${paint}`, class: "guide", ...beat(p.beat ?? 0, "fade") },
      line(guide, "dash"), tag("circle", { cx: x, cy: y, r: 12 }),
      p.y && text(X(0) - 16, y + 9, p.y, "note end"), p.x && text(x, Y(0) + 40, p.x, "note middle"));
  });
  const axis = line(`M${X(0)} 44 V${Y(0)} H${round(X(100) + 20)}`, "axis") + line(`M${X(0) - 10} 50 l10 -20 l10 20 Z M${round(X(100) + 14)} ${Y(0) - 10} l20 10 l-20 10 Z`, "arrowhead");
  return svg(w, h, axis, text(X(0) - 16, 44, o.yTitle ?? "", "note end"), text(X(100) + 34, Y(0) + 48, o.xTitle ?? "", "note end"), lines, points);
};

/* ---------- 占比與組成：pie ring gauge share treemap people funnel circles venn ---------- */

/** Pie slice, or a ring segment when inner > 0. */
function slice(cx, cy, r, from, to, inner = 0) {
  const big = to - from > 180 ? 1 : 0;
  const end = Math.min(to, from + 359.99);
  const [a, b, c, d] = [polar(cx, cy, r, from), polar(cx, cy, r, end), polar(cx, cy, inner, end), polar(cx, cy, inner, from)].map((p) => p.map(round).join(" "));
  const back = inner ? `L${c} A${round(inner)} ${round(inner)} 0 ${big} 0 ${d}` : `L${round(cx)} ${round(cy)}`;
  return `M${a} A${round(r)} ${round(r)} 0 ${big} 1 ${b} ${back} Z`;
}

/** Items [[name, value, color?], …] with share, colour and press. */
function partsOf(o) {
  need(o, "items");
  const total = sum(o.items.map((i) => i[1]));
  return o.items.map(([name, value, c], i) => ({
    name, value, percent: (value / total) * 100,
    color: color(c ?? (i === o.items.length - 1 && o.items.length > 2 ? "muted" : PALETTE[i % 4])),
    beat: beatFor(o, i, name), at: delayFor(o, i, 0.15),
  }));
}

/** 圓餅圖。items:[[名稱,數值,顏色?]]；donut:true 變環圈，center 是中間的大字；右側自動列出圖例。 */
CHARTS.pie = (o, { w, h }) => {
  const size = Math.min(h, w * 0.48);
  const [c, r] = [size / 2, size / 2 - 6];
  const inner = o.donut ? r * 0.7 : 0;
  let angle = 0;
  const parts = partsOf(o).map((p) => {
    const from = angle;
    angle += p.percent * 3.6;
    return { ...p, from, to: angle };
  });
  const slices = parts.map((p) => line(slice(c, c, r, p.from, p.to, inner), "slice", { style: `fill: ${p.color}`, ...beat(p.beat, "pop", p.at) }));
  const numbers = !o.donut && parts.filter((p) => p.percent >= 6).map((p) => {
    const [x, y] = polar(c, c, r * 0.66, (p.from + p.to) / 2);
    return text(x, y + 14, `${Math.round(p.percent)}%`, "on-slice", { style: `fill: ${onColor(p.color)}`, ...beat(p.beat, "fade", 0.7) });
  });
  const keys = parts.map((p) =>
    tag("div", { class: "legend", ...beat(p.beat, "left", p.at + 0.3) }, tag("i", { style: `background: ${p.color}` }), tag("b", {}, `${Math.round(p.percent)}%`), esc(p.name)),
  );
  const center = o.donut && text(c, c + size * 0.065, o.center ?? "", "donut-num", { style: `font-size: ${round(size * 0.19)}px`, ...beat(o.beat ?? 0, "fade", 0.5) });
  return tag("div", { class: "pie" }, tag("div", { style: `width: ${round(size)}px` }, svg(size, size, slices, numbers, center)), tag("div", { class: "pie-keys" }, keys));
};

/** 進度環。value（0–max，預設 100）、unit 預設 %、color。多個環就放多個 figure。 */
CHARTS.ring = (o, { w, h }) => {
  need(o, "value");
  const size = Math.min(w, h);
  const [c, thick] = [size / 2, size * 0.105];
  const r = c - thick / 2 - 2;
  const percent = (o.value / (o.max ?? 100)) * 100;
  const ring = { cx: c, cy: c, r, "stroke-width": thick };
  return svg(size, size,
    tag("circle", { ...ring, class: "ring-track" }),
    tag("circle", { ...ring, class: "ring", style: `stroke: ${color(o.color ?? "accent")}`, pathLength: 100, "stroke-dasharray": `${round(percent)} 100`, transform: `rotate(-90 ${round(c)} ${round(c)})` }),
    text(c, c + size * 0.077, formatter({ unit: "%", ...o })(o.value), "donut-num", { style: `font-size: ${round(size * 0.23)}px` }),
  );
};

/** 半圓儀表。value、max（預設 100）、unit（預設 %）、color。 */
CHARTS.gauge = (o, { w, h }) => {
  need(o, "value");
  const format = formatter({ unit: "%", ...o });
  const max = o.max ?? 100;
  const r = Math.min(w / 2, h - 60) * 0.9;
  const [cx, cy, thick] = [w / 2, h - 56, r * 0.18];
  const arc = { d: `M${round(cx - r)} ${round(cy)} a${round(r)} ${round(r)} 0 0 1 ${round(r * 2)} 0`, "stroke-width": thick };
  return svg(w, h,
    tag("path", { ...arc, class: "ring-track" }),
    tag("path", { ...arc, class: "ring flat", style: `stroke: ${color(o.color ?? "accent")}`, pathLength: 100, "stroke-dasharray": `${round((o.value / max) * 100)} 100`, ...beat(o.beat ?? 0, "fade") }),
    text(cx, cy - r * 0.14, format(o.value), "donut-num", { style: `font-size: ${round(r * 0.42)}px`, "data-count": o.value, "data-suffix": o.unit ?? "%", "data-prefix": o.prefix }),
    text(cx - r, cy + 48, "0", "note middle faint"),
    text(cx + r, cy + 48, format(max), "note middle faint"),
  );
};

/**
 * 百分比長條（每列加總 100%）。一列：items:[[名稱,數值]]；多列（問卷量表）：names:[…等級], rows:[[題目,[數值]]]；
 * diverging:true 由「不同意」色過渡到「同意」色。
 */
CHARTS.share = (o) => {
  const rows = o.rows ?? [["", (need(o, "items"), o.items.map((i) => i[1]))]];
  const names = o.names ?? o.items.map((i) => i[0]);
  const both = names.length === 5 ? [["bad", 100], ["bad", 45], ["muted", 100], ["good", 55], ["good", 100]] : [["bad", 100], ["muted", 100], ["good", 100]];
  const fills = names.map((_, j) => {
    if (o.diverging) return both[j][1] === 100 ? `var(--${both[j][0]})` : `color-mix(in srgb, var(--${both[j][0]}) ${both[j][1]}%, var(--paper))`;
    return color(o.items?.[j][2] ?? (j === names.length - 1 && names.length > 2 ? "muted" : PALETTE[j % 4]));
  });
  const bars = rows.map(([name, values], i) => {
    const total = sum(values);
    const parts = values.map((v, j) => tag("span", { class: "on-fill", style: `${filled(fills[j])}; width: ${round((v / total) * 100)}%`, ...(o.rows ? {} : beat(o.beat ?? 0, "fade", j * 0.15)) }, v / total >= 0.055 ? Math.round((v / total) * 100) + (o.rows ? "" : "%") : ""));
    return tag("div", { class: "share-row", ...(o.rows ? beat(beatFor(o, i, name), "wipe") : {}) }, name && tag("b", {}, esc(name)), tag("div", { class: "stack100" }, parts));
  });
  return legend(names.map((name, j) => ({ name, color: fills[j], beat: o.rows ? 0 : (o.beat ?? 0) }))) + tag("div", { class: "share" }, bars);
};

/** Split a rectangle into tiles whose areas follow the values, keeping tiles close to square. */
function squarify(items, x, y, w, h) {
  if (!items.length) return [];
  const total = sum(items.map((i) => i.value));
  const side = Math.min(w, h);
  const worst = (row) => {
    const thick = ((sum(row.map((i) => i.value)) / total) * w * h) / side;
    return Math.max(...row.map((i) => {
      const long = ((i.value / total) * w * h) / thick;
      return Math.max(long / thick, thick / long);
    }));
  };
  let n = 1;
  while (n < items.length && worst(items.slice(0, n + 1)) <= worst(items.slice(0, n))) n++;
  const row = items.slice(0, n);
  const share = sum(row.map((i) => i.value)) / total;
  const wide = w >= h;
  let offset = 0;
  const tiles = row.map((item) => {
    const part = item.value / total / share;
    const tile = wide ? { x, y: y + offset * h, w: w * share, h: h * part } : { x: x + offset * w, y, w: w * part, h: h * share };
    offset += part;
    return { ...item, ...tile };
  });
  const rest = items.slice(n);
  return tiles.concat(wide ? squarify(rest, x + w * share, y, w * (1 - share), h) : squarify(rest, x, y + h * share, w, h * (1 - share)));
}

/** 矩形樹圖。items:[[名稱,數值]]，面積等於占比，自動排版。 */
CHARTS.treemap = (o, { w, h }) => {
  need(o, "items");
  const fills = PALETTE.slice(0, 4).map(color).concat(tint("accent-2", 60), tint("accent-4", 55), tint("accent-3", 55));
  const items = o.items.map(([name, value], i) => ({ name, value, fill: i === o.items.length - 1 ? color("muted") : fills[i % fills.length] })).sort((a, b) => b.value - a.value);
  const tiles = squarify(items, 0, 0, w, h).map((t, i) => {
    const place = `left: ${round(t.x + 4)}px; top: ${round(t.y + 4)}px; width: ${round(t.w - 8)}px; height: ${round(t.h - 8)}px`;
    const size = t.w * t.h > 120000 ? "big-tile" : t.w * t.h < 30000 && "small-tile";
    return tag("div", { class: ["tile on-fill", size].filter(Boolean).join(" "), style: `${filled(t.fill)}; ${place}`, ...beat(beatFor(o, i, t.name), "pop", delayFor(o, i)) }, tag("b", {}, esc(t.name)), tag("span", {}, formatter({ unit: "%", ...o })(t.value)));
  });
  return tag("div", { class: "canvas", style: `height: ${round(h)}px` }, tiles);
};

/**
 * 象形圖：count 個人裡有 value 個；rows 排成幾列。
 * 要標出不同的人：groups:[{at:[2,12], color:"accent-3", beat:1}]，at 是第幾個人（從 1 開始）。
 */
CHARTS.people = (o, { w, h }) => {
  if (!o.groups) need(o, "value");
  const groups = o.groups ?? [{ at: Array.from({ length: o.value }, (_, i) => i + 1), beat: o.beat }];
  const [count, rows] = [o.count ?? 10, o.rows ?? 1];
  const columns = Math.ceil(count / rows);
  const size = Math.min(((h / rows) * 0.88) / 2, (w / columns) * 0.8);
  const step = (w - size) / Math.max(1, columns - 1);
  const height = rows === 1 ? size * 2 : h;
  const down = (height - size * 2) / Math.max(1, rows - 1);
  const person = line("M20 1a11 11 0 0 1 0 22a11 11 0 0 1 0-22zM6 30a14 14 0 0 1 28 0v22h-6v26h-16v-26h-6z");
  return svg(w, height, Array.from({ length: count }, (_, i) => {
    const lit = groups.map((g) => {
      const order = g.at.indexOf(i + 1);
      return order >= 0 && tag("g", { style: `fill: ${color(g.color ?? "accent")}`, ...beat(g.beat ?? 0, "pop", order * 0.12) }, person);
    });
    const [x, y] = [(i % columns) * step, Math.floor(i / columns) * down].map(round);
    return tag("g", { transform: `translate(${x} ${y}) scale(${round(size / 40)})`, style: `fill: var(--${o.groups ? "muted" : "line"})` }, person, lit);
  }));
};

/** 漏斗圖。items:[[名稱,數值]]，自動算每層轉換率。寬度依層次遞減，不代表數值（小數值才看得見）。 */
CHARTS.funnel = (o, { w, h }) => {
  need(o, "items");
  const n = o.items.length;
  const wide = w * 0.64;
  const widthAt = (i) => wide * (1 - (i / n) * 0.72);
  const row = h / n;
  const format = formatter(o);
  const rows = o.items.map(([name, value], i) => {
    const inset = ((widthAt(i) - widthAt(i + 1)) / 2 / widthAt(i)) * 100;
    const cut = `clip-path: polygon(0 0, 100% 0, ${round(100 - inset)}% 100%, ${round(inset)}% 100%)`;
    const bar = tag("b", { class: "on-fill", style: `${filled(tint("accent", 100 - (i * 60) / n))}; width: ${round(widthAt(i))}px; ${cut}` }, format(value));
    const rate = i > 0 && tag("span", { class: "sub" }, `轉換 ${Math.round((value / o.items[i - 1][1]) * 100)}%`);
    return tag("div", { class: "funnel-row", style: `height: ${round(row)}px; grid-template-columns: ${round(wide)}px 1fr`, ...beat(beatFor(o, i, name), "fade", delayFor(o, i)) }, bar, tag("div", {}, esc(name), rate));
  });
  return tag("div", { class: "funnel" }, rows);
};

/** 同心圓。items:[[名稱,數值]] 由大到小，圓面積等於數值比例（TAM / SAM / SOM）；只寫名稱 ["結果","過程","身分"] 就是由外到內的三層。 */
CHARTS.circles = (o, { w, h }) => {
  need(o, "items");
  const size = Math.min(w, h);
  if (typeof o.items[0] === "string") {
    const n = o.items.length;
    return svg(size, size, o.items.map((name, i) => {
      const r = (size / 2 - 2) * (1 - i / n);
      const fill = tint("accent", 16 + (84 * i) / Math.max(1, n - 1));
      const y = i === n - 1 ? size / 2 + 14 : size / 2 - r + size / n / 4 + 14;
      const label = tag("text", { x: size / 2, y, class: "on-fill-text", style: `--fill: ${fill}; font-size: 40px` }, esc(name));
      return tag("g", beat(beatFor(o, i, name), "pop", delayFor(o, i)), tag("circle", { cx: size / 2, cy: size / 2, r, style: `fill: ${fill}` }), label);
    }));
  }
  const format = formatter(o);
  const largest = o.items[0][1];
  const radius = (v) => Math.max(44, Math.sqrt(v / largest) * (size / 2 - 2));
  return svg(size, size, o.items.map(([name, value], i) => {
    const r = radius(value);
    const cy = size - 2 - r;
    const below = i < o.items.length - 1 ? radius(o.items[i + 1][1]) * 2 : 0;
    const room = r * 2 - below;
    const y = below ? cy - r + room * 0.5 : cy;
    const fill = tint("accent", [20, 48, 100][i + 3 - o.items.length] ?? 20);
    const size1 = Math.min(44, room * 0.28);
    const label = (dy, s, t) => tag("text", { x: size / 2, y: y + dy, class: "on-fill-text", style: `--fill: ${fill}; font-size: ${round(s)}px` }, esc(t));
    return tag("g", beat(beatFor(o, i, name), "pop", delayFor(o, i)), tag("circle", { cx: size / 2, cy, r, style: `fill: ${fill}` }), label(-size1 * 0.1, size1, name), label(size1 * 0.95, size1 * 0.68, format(value)));
  }));
};

/** 文氏圖。sets:["A","B"] 或三個；center 是交集裡的字。一下一個時寫 step:true。 */
CHARTS.venn = (o, { w, h }) => {
  need(o, "sets");
  const three = o.sets.length === 3;
  const r = Math.min(h / (three ? 2.75 : 2), w / 3.1) - 4;
  const [cx, d] = [w / 2, r * 0.52];
  const middle = three ? r + d * 0.62 + 2 : h / 2;
  const centers = three ? [[cx - d, r + 2], [cx + d, r + 2], [cx, r + 2 + d * 1.7]] : [[cx - d, h / 2], [cx + d, h / 2]];
  const labels = three ? [[cx - d * 1.6, r * 0.8], [cx + d * 1.6, r * 0.8], [cx, r + 2 + d * 2.7]] : [[cx - d * 1.5, h / 2 + 12], [cx + d * 1.5, h / 2 + 12]];
  const set = ([x, y], i) => [
    tag("circle", { cx: x, cy: y, r, class: "set", style: `--c: ${color(PALETTE[i])}`, ...beat(beatFor(o, i, o.sets[i]), "pop", delayFor(o, i)) }),
    text(...labels[i], o.sets[i], "note middle large", beat(beatFor(o, i, o.sets[i]), "fade", delayFor(o, i))),
  ];
  const core = o.center && tag("g", beat(beatFor(o, o.sets.length, null), "pop"), tag("circle", { cx, cy: middle, r: r * 0.27, style: "fill: var(--ink)" }), text(cx, middle + 12, o.center, "note middle large", { style: "fill: var(--bg)" }));
  return svg(w, h, centers.map(set), core);
};

/* ---------- 一列一項、變化與流向：bars bullet dumbbell slope population rank sankey gantt radar ---------- */

/**
 * 橫條圖。items:[[名稱,數值]]；sort:true 由大到小；highlight 上色；unit。
 * 兩組以上：labels + series:[{name,values,beat}]，note:["−71%",…] 寫在最後一組後面。
 */
CHARTS.bars = (o) => {
  if (o.series) {
    need(o, "labels");
    const series = seriesOf(o);
    const format = formatter(o, series.flatMap((s) => s.values));
    const max = o.max ?? Math.max(...series.flatMap((s) => s.values));
    const row = (label, i) => series.map((s, j) => {
      const note = j === series.length - 1 && o.note ? `　${o.note[i]}` : "";
      const bar = tag("i", { style: `width: ${round((s.values[i] / max) * 80)}%; background: ${s.color}`, ...beat(s.beat, "grow", delayFor(o, i)) });
      return tag("div", { class: "pair" }, bar, tag("span", { class: j > 0 && "em", style: j > 0 && `color: ${s.color}`, ...beat(s.beat, "fade", delayFor(o, i) + 0.4) }, esc(format(s.values[i]) + note)));
    });
    return legend(series) + tag("div", { class: "hbars" }, o.labels.map((l, i) => tag("div", { class: "hbar multi" }, tag("span", {}, esc(l)), tag("div", {}, row(l, i)))));
  }
  need(o, "items");
  const items = o.sort ? [...o.items].sort((a, b) => b[1] - a[1]) : o.items;
  const values = items.map((i) => i[1]);
  const max = o.max ?? Math.max(...values);
  const format = formatter(o, values);
  return tag("div", { class: "hbars" }, items.map(([name, value], i) => {
    const strong = isHighlight(o, name) || (o.highlight == null && "hl");
    const bar = tag("span", { class: "f", style: `width: ${round((value / max) * 100)}%`, ...beat(beatFor(o, i, name), "grow", delayFor(o, i)) });
    return tag("div", { class: strong === "hl" ? "hbar solid" : strong ? "hbar hl" : "hbar" }, tag("span", {}, esc(name)), tag("span", { class: "t" }, bar), tag("span", { class: "val" }, format(value)));
  }));
};

/** 子彈圖：實際值對照目標。items:[{name,value,target,max}]；達標與未達標自動用不同顏色。 */
CHARTS.bullet = (o) => {
  need(o, "items");
  const rows = o.items.map((r, i) => {
    const max = r.max ?? r.target * 1.2;
    const state = r.value >= r.target ? "good" : "bad";
    const track = tag("div", { class: "bullet" }, tag("span", { style: `width: ${round((r.value / max) * 100)}%` }), tag("i", { style: `left: ${round((r.target / max) * 100)}%` }));
    return tag("div", { class: `bullet-row ${state}`, ...beat(beatFor(o, i, r.name), "left", delayFor(o, i)) }, tag("b", {}, esc(r.name)), track, tag("b", { class: "v" }, r.value, tag("small", {}, ` / ${r.target}`)));
  });
  return tag("div", { class: "hbars" }, rows, tag("p", { class: "bullet-key" }, "▬ 實際值", tag("span", {}, "┃ 目標"), tag("span", {}, "底色：差／普通／好")));
};

/** 啞鈴圖。names:["女性","男性"]，items:[[名稱,甲,乙]]，unit；右側自動寫差距，values:true 改成在兩個點上方寫數值。 */
CHARTS.dumbbell = (o, { w, h }) => {
  need(o, "names", "items");
  h -= LEGEND_HEIGHT;
  const format = formatter(o);
  const values = o.items.flatMap((i) => i.slice(1));
  const ticks = o.ticks ?? ticksFor(o.min ?? Math.min(...values), o.max ?? Math.max(...values), 4);
  const x0 = Math.max(...o.items.map((i) => textWidth(i[0], 32))) + 60;
  const X = scale(ticks[0], ticks.at(-1), x0, w - 40);
  const row = (h - 60) / o.items.length;
  const colors = [color("accent-2"), color("accent")];
  const rows = o.items.map(([name, a, b], i) => {
    const y = (i + 0.5) * row;
    const dot = (v, k) => tag("circle", { cx: X(v), cy: y, r: 18, style: `fill: ${colors[k]}` });
    const marks = [line(`M${round(X(a))} ${round(y)} H${round(X(b))}`, "link"), dot(a, 0), dot(b, 1)];
    const labels = o.values ? [a, b].map((v, k) => text(X(v), y - 32, format(v), k ? "note middle em-fill" : "small middle")) : text(X(Math.max(a, b)) + 34, y + 10, `差 ${format(Math.abs(b - a))}`, "small");
    return [text(x0 - 40, y + 11, name, "note end"), tag("g", beat(beatFor(o, i, name), "fade", delayFor(o, i, 0.12)), marks, labels)];
  });
  const grid = line(ticks.map((t) => `M${round(X(t))} 0 V${round(h - 56)}`).join(" "), "grid");
  return legend(o.names.map((name, i) => ({ name, color: colors[i] })), "round") + svg(w, h, grid, ticks.map((t) => text(X(t), h - 12, format(t), "xtick")), rows);
};

/** 斜率圖。labels:["2015","2025"]，items:[[名稱,前,後]]，highlight；標籤重疊時自動錯開。 */
CHARTS.slope = (o, { w, h }) => {
  need(o, "labels", "items");
  const side = Math.max(...o.items.map((i) => textWidth(`${i[0]} ${i[1]}`, 30))) + 50;
  const [x0, x1, y1] = [side, w - side, h - 70];
  const values = o.items.flatMap((i) => i.slice(1));
  const format = formatter(o, values);
  const Y = scale(o.min ?? Math.min(0, ...values), o.max ?? Math.max(...values), y1 - 14, 34);
  const [left, right] = [1, 2].map((k) => spread(o.items.map((i) => Y(i[k])), 38));
  const items = o.items.map(([name, a, b], i) => {
    const strong = isHighlight(o, name);
    const cls = strong ? "note em-fill" : "note";
    return tag("g", { class: strong ? "slope strong" : "slope", ...beat(beatFor(o, i, name), "fade") },
      line(`M${round(x0)} ${round(Y(a))} L${round(x1)} ${round(Y(b))}`), tag("circle", { cx: x0, cy: Y(a), r: 10 }), tag("circle", { cx: x1, cy: Y(b), r: 10 }),
      text(x0 - 24, left[i] + 10, `${name} ${format(a)}`, `${cls} end`), text(x1 + 24, right[i] + 10, `${format(b)} ${name}`, cls));
  });
  return svg(w, h, line(`M${round(x0)} 0 V${round(y1)} M${round(x1)} 0 V${round(y1)}`, "grid bold"), text(x0, h - 14, o.labels[0], "xtick large"), text(x1, h - 14, o.labels[1], "xtick large"), items);
};

/** 人口金字塔。labels 由小到大；left / right:{name, values}；unit。 */
CHARTS.population = (o, { w, h }) => {
  need(o, "labels", "left", "right");
  h -= LEGEND_HEIGHT;
  const n = o.labels.length;
  const [row, gap] = [h / n, Math.max(...o.labels.map((l) => textWidth(l, 26))) / 2 + 24];
  const max = Math.max(...o.left.values, ...o.right.values);
  const K = (w / 2 - gap - 90) / max;
  const format = formatter({}, [...o.left.values, ...o.right.values]);
  const sides = [{ ...o.left, dir: -1, color: color("accent-4") }, { ...o.right, dir: 1, color: color("accent") }];
  const rows = o.labels.map((label, i) => {
    const y = (n - 1 - i) * row;
    const bars = sides.map((s) => {
      const size = s.values[i] * K;
      const inner = w / 2 + s.dir * gap;
      const at = beat(o.beat ?? 0, "fade", (n - 1 - i) * 0.05);
      return tag("g", at, tag("rect", { x: s.dir < 0 ? inner - size : inner, y: y + 5, width: size, height: row - 10, rx: 8, style: `fill: ${s.color}` }), text(inner + s.dir * (size + 14), y + row / 2 + 9, format(s.values[i]), s.dir < 0 ? "small end" : "small"));
    });
    return [bars, text(w / 2, y + row / 2 + 10, label, "xtick")];
  });
  return legend(sides.map((s) => ({ name: s.name, color: s.color }))) + svg(w, h, rows);
};

/** 排名變化。labels 是時間，items:[[名稱,[每期名次]]]，highlight。 */
CHARTS.rank = (o, { w, h }) => {
  need(o, "labels", "items");
  const places = Math.max(...o.items.flatMap((i) => i[1]));
  const right = Math.max(...o.items.map((i) => textWidth(i[0], 32))) + 70;
  const X = scale(0, o.labels.length - 1, 50, w - right);
  const Y = scale(1, places, 30, h - 90);
  // the highlighted line is drawn last, on top
  const order = [...o.items].sort((a, b) => isHighlight(o, a[0]) - isHighlight(o, b[0]));
  const items = order.map(([name, ranks], i) => {
    const strong = isHighlight(o, name);
    const points = ranks.map((r, k) => [X(k), Y(r)]);
    const dot = ([cx, cy], k) => [tag("circle", { cx, cy, r: strong ? 28 : 22 }), text(cx, cy + 10, ranks[k], "rank-no")];
    const [x, y] = points.at(-1);
    return tag("g", { class: strong ? "rank strong" : "rank", ...beat(beatFor(o, i, name), "fade") }, line(pathOf(points)), points.map(dot), text(x + 50, y + 11, name, strong ? "note em-fill" : "note"));
  });
  return svg(w, h, o.labels.map((l, i) => text(X(i), h - 12, l, "xtick")), items);
};

/**
 * 桑基圖。flows:[[來源,去向,數值]]，unit；去向又是別人的來源就自動分成多段。
 * highlight 是要強調的去向；colors:{"打烊剩下":"accent-3"}、beats:{"報廢":1} 可以指定單一節點。
 */
CHARTS.sankey = (o, { w, h }) => {
  need(o, "flows");
  const format = formatter(o);
  const nodes = new Map();
  const nodeFor = (name) => nodes.get(name) ?? nodes.set(name, { name, stage: 0, into: 0, out: 0, usedIn: 0, usedOut: 0 }).get(name);
  const links = o.flows.map(([a, b, value]) => {
    const [from, to] = [nodeFor(a), nodeFor(b)];
    from.out += value;
    to.into += value;
    to.stage = Math.max(to.stage, from.stage + 1);
    return { from, to, value };
  });
  const list = [...nodes.values()];
  const stages = Array.from({ length: Math.max(...list.map((n) => n.stage)) + 1 }, (_, k) => list.filter((n) => n.stage === k));
  const gap = stages.length > 2 ? 70 : 30; // middle stages have their names in the gap
  const K = Math.min(...stages.map((s) => (h - gap * s.length) / sum(s.map((n) => Math.max(n.into, n.out)))));
  const widest = (side) => Math.max(0, ...side.map((n) => textWidth(n.name, 32))) + 24;
  const bar = 34;
  const X = scale(0, stages.length - 1, widest(stages[0]), w - widest(list.filter((n) => !n.out)) - bar);
  const fallback = ["accent-4", "accent-2", "accent-3", "muted", "accent"];
  stages.forEach((stage) => {
    const total = sum(stage.map((n) => Math.max(n.into, n.out) * K)) + gap * (stage.length - 1);
    const source = links.find((l) => l.to === stage[0])?.from;
    let y = stages.length > 2 && source ? Math.min(source.y, h - total) : 0; // start beside the node it comes from
    stage.forEach((n, i) => {
      const strong = isHighlight(o, n.name);
      const own = n.out ? fallback[(i + n.stage) % 5] : "muted";
      Object.assign(n, { x: X(n.stage), y, size: Math.max(n.into, n.out) * K, strong, paint: color(o.colors?.[n.name] ?? (strong ? "accent" : own)) });
      y += n.size + gap;
    });
  });
  const press = (n) => o.beats?.[n.name] ?? (n.into ? beatFor(o, 0, n.name) : 0);
  const flows = links.map(({ from, to, value }, i) => {
    const size = value * K;
    const y0 = round(from.y + from.usedOut + size / 2);
    const y1 = round(to.y + to.usedIn + size / 2);
    from.usedOut += size;
    to.usedIn += size;
    const [x0, x1] = [from.x + bar, to.x].map(round);
    const mid = round((x0 + x1) / 2);
    const paint = stages.length > 2 ? to.paint : from.paint;
    return line(`M${x0} ${y0} C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}`, "flow", { style: `stroke: ${paint}; stroke-width: ${round(size)}; stroke-opacity: ${to.strong ? 0.55 : 0.28}`, ...beat(press(to), "fade", i * 0.05) });
  });
  const boxes = list.map((n) => {
    const name = `note${n.strong ? " em-fill" : ""}`;
    const ink = n.strong && o.colors?.[n.name] ? { style: `fill: ${n.paint}` } : {};
    const [middle, total] = [n.y + n.size / 2, format(Math.max(n.into, n.out))];
    const label = !n.into ? [text(n.x - 20, middle + 2, n.name, `${name} end`), text(n.x - 20, middle + 36, total, "small end")]
      : n.out ? text(n.x + bar / 2, n.y + n.size + 40, `${n.name} ${total}`, `${name} middle`)
      : [text(n.x + bar + 20, middle + 2, n.name, name, ink), text(n.x + bar + 20, middle + 36, total, "small")];
    return tag("g", beat(stages.length > 2 ? press(n) : 0, "fade"), tag("rect", { x: n.x, y: n.y, width: bar, height: n.size, rx: 6, style: `fill: ${n.paint}` }), label);
  });
  return svg(w, h, flows, boxes);
};

/** 甘特圖。labels 是時間格，tasks:[[名稱,從第幾格,幾格,顏色?,長條上的字?]]，milestone:["決賽",格數]，unit 寫在長條上。 */
CHARTS.gantt = (o, { w, h }) => {
  need(o, "labels", "tasks");
  const rows = o.tasks.length + (o.milestone ? 1 : 0);
  const left = Math.max(...o.tasks.map((t) => textWidth(t[0], 32)), o.milestone ? textWidth(o.milestone[0], 32) : 0) + 40;
  const X = scale(1, o.labels.length + 1, left, w);
  const row = Math.min((h - 56) / rows, 84);
  const y = (i) => 56 + i * row;
  const grid = line(o.labels.map((_, i) => `M${round(X(i + 1))} 44 V${round(y(rows))}`).join(" "), "grid");
  const tasks = o.tasks.map(([name, start, length, c, note], i) => {
    const paint = color(c ?? "accent-4");
    const bar = tag("rect", { x: X(start), y: y(i) + 8, width: X(start + length) - X(start), height: row - 16, rx: 10, style: `fill: ${paint}` });
    const label = text(X(start) + 18, y(i) + row / 2 + 9, note ?? length + (o.unit ?? ""), "small solid", { style: `fill: ${onColor(paint)}` });
    return [text(0, y(i) + row / 2 + 11, name, "note"), tag("g", beat(beatFor(o, i, name), "wipe", delayFor(o, i)), bar, label)];
  });
  const end = o.milestone && (() => {
    const [name, at] = o.milestone;
    const [cx, cy] = [X(at + 0.5), y(rows - 1) + row / 2].map(round);
    return tag("g", beat(beatFor(o, rows - 1, name), "pop"), text(0, cy + 11, name, "note em-fill"), line(`M${cx} ${cy - 24} l24 24 l-24 24 l-24 -24 Z`, "em-fill"));
  })();
  return svg(w, y(rows), o.labels.map((l, i) => text((X(i + 1) + X(i + 2)) / 2, 28, l, "xtick")), grid, tasks, end);
};

/** 雷達圖。labels 是面向，series:[{name,values,color,beat}]，max 預設 100。 */
CHARTS.radar = (o, { w, h }) => {
  need(o, "labels", "series");
  h -= LEGEND_HEIGHT;
  const series = seriesOf(o);
  const max = o.max ?? 100;
  const [cx, cy, r] = [w / 2, h / 2, Math.min(h / 2 - 58, w / 2 - 110)];
  const step = 360 / o.labels.length;
  const shape = (values) => values.map((v, i) => polar(cx, cy, (r * v) / max, i * step).map(round).join(",")).join(" ");
  const ring = (k) => tag("polygon", { points: shape(o.labels.map(() => max * k)), class: "grid" });
  const spokes = line(o.labels.map((_, i) => `M${round(cx)} ${round(cy)} L${polar(cx, cy, r, i * step).map(round).join(" ")}`).join(" "), "grid");
  const labels = o.labels.map((l, i) => {
    const [x, y] = polar(cx, cy, r + 34, i * step);
    const side = Math.abs(x - cx) < 5 ? "middle" : x < cx ? "end" : "";
    return text(x, y + (y < cy - 5 ? 4 : y > cy + 5 ? 22 : 11), l, `note ${side}`);
  });
  const shapes = series.map((s) => tag("polygon", { points: shape(s.values), class: "set", style: `--c: ${s.color}`, ...beat(s.beat, "pop") }));
  return legend(series) + svg(w, h, [0.25, 0.5, 0.75, 1].map(ring), spokes, labels, shapes);
};

/* ---------- 一格一格：heat calendar risk month ---------- */

/** Colour key from few to many. */
const densityKey = (c, levels, b) => tag("div", { class: "scale-legend", ...beat(b, "fade") }, tag("span", {}, "少"), levels.map((v) => tag("i", { style: `background: ${c}; opacity: ${v}` })), tag("span", {}, "多"));

/** 熱力圖。rows、cols 是標籤，values 是二維陣列，沒有資料的格子寫 null；顏色深淺依最大值換算；color；numbers:true 在格子裡寫出數值（加 unit）。 */
CHARTS.heat = (o) => {
  need(o, "rows", "cols", "values");
  const all = o.values.flat().filter((v) => v != null);
  const max = o.max ?? Math.max(...all);
  const c = o.color ?? "accent";
  const format = formatter(o, all);
  const cell = (v) => v == null ? tag("span", {}) : tag("span", { class: "on-fill", style: `--fill: ${tint(c, round(Math.max(4, Math.min(96, (v / max) * 100))))}`, title: format(v) }, o.numbers && esc(format(v)));
  const head = [tag("b", {}), ...o.cols.map((t) => tag("b", { class: "center" }, esc(t)))];
  const cells = o.rows.map((name, i) => [tag("b", {}, esc(name)), o.values[i].map(cell)]);
  const grid = `grid-template-columns: auto repeat(${o.cols.length}, 1fr); grid-template-rows: auto repeat(${o.rows.length}, 1fr)`;
  return (o.numbers ? "" : densityKey(color(c), [0.15, 0.45, 0.75, 1], o.beat ?? 0)) + tag("div", { class: "heat", style: grid, ...beat(o.beat ?? 0, "fade") }, head, cells);
};

/** 日曆熱力圖。start:"2026-06-01"（週一），days 是每天一個數字的字串或陣列，0–4 代表由少到多。 */
CHARTS.calendar = (o, { w, h }) => {
  need(o, "start", "days");
  const days = [...o.days].map(Number);
  const weeks = Math.ceil(days.length / 7);
  const [left, top] = [60, 48];
  const step = Math.min((w - left) / weeks, (h - top - 60) / 7);
  const c = color(o.color ?? "accent-2");
  const opacity = [0.08, 0.3, 0.55, 0.78, 1];
  const first = new Date(`${o.start}T00:00`);
  const cells = days.map((level, i) => tag("rect", { x: left + Math.floor(i / 7) * step, y: top + (i % 7) * step, width: step - 8, height: step - 8, rx: 10, style: `fill: ${c}; opacity: ${opacity[level]}` }));
  const months = Array.from({ length: weeks }, (_, k) => {
    const day = new Date(first.getFullYear(), first.getMonth(), first.getDate() + k * 7);
    return day.getDate() <= 7 && text(left + k * step, 26, `${day.getMonth() + 1} 月`, "small");
  });
  const names = ["一", "三", "五", "日"].map((n, i) => text(0, top + i * 2 * step + step / 2 + 4, n, "small"));
  const height = top + 7 * step;
  return tag("div", { style: `height: ${round(height)}px`, ...beat(o.beat ?? 0, "fade") }, svg(w, height, cells, months, names)) + densityKey(c, opacity, o.beat ?? 0);
};

/** 風險矩陣。items:[{name, x:可能性, y:影響, beat}]（1 到 size，預設 5）；格子顏色由 x×y 決定；點上的編號依 items 的順序，旁邊自己放清單。axes:["可能性","影響"]。 */
CHARTS.risk = (o, { w, h }) => {
  need(o, "items");
  const n = o.size ?? 5;
  const [side, up] = o.axes ?? ["可能性", "影響"];
  const [cw, ch] = [(w - 60) / n, (h - 60) / n];
  const level = (x, y) => (x * y) / (n * n);
  const cells = Array.from({ length: n * n }, (_, k) => {
    const [x, y] = [(k % n) + 1, Math.floor(k / n) + 1];
    const v = level(x, y);
    const fill = v >= 0.6 ? tint("bad", 62) : v >= 0.3 ? "color-mix(in srgb, var(--warn) 55%, var(--paper))" : tint("good", 30);
    return tag("rect", { x: 60 + (x - 1) * cw + 4, y: (n - y) * ch + 4, width: cw - 8, height: ch - 8, rx: 10, style: `fill: ${fill}` });
  });
  const seen = {};
  const dots = o.items.map((item, i) => {
    const key = `${item.x},${item.y}`;
    const shift = (seen[key] = (seen[key] ?? -1) + 1) * 66;
    const alone = o.items.filter((r) => `${r.x},${r.y}` === key).length;
    const [cx, cy] = [60 + (item.x - 0.5) * cw + shift - (alone - 1) * 33, (n - item.y + 0.5) * ch];
    return tag("g", beat(item.beat ?? beatFor(o, i, item.name), "pop", delayFor(o, i)), tag("title", {}, esc(item.name)), tag("circle", { cx, cy, r: 30, style: "fill: var(--ink)" }), text(cx, cy + 11, i + 1, "middle", { style: "fill: var(--bg)" }));
  });
  return svg(w, h, cells, dots, text(60 + (w - 60) / 2, h - 12, `${side} →`, "note middle"), text(0, 0, `${up} →`, "note middle", { transform: `translate(30 ${round((h - 60) / 2)}) rotate(-90)` }));
};

/** 月曆。year、month；events:[{day, to, text, color, beat}]，to 是結束日（跨週自動接到下一列）；start:"sun" 從週日開始，預設週一。 */
CHARTS.month = (o, { h }) => {
  need(o, "year", "month", "events");
  const first = o.start === "sun" ? 0 : 1;
  const names = ["日", "一", "二", "三", "四", "五", "六"];
  const lead = (new Date(o.year, o.month - 1, 1).getDay() - first + 7) % 7;
  const days = new Date(o.year, o.month, 0).getDate();
  const weeks = Math.ceil((lead + days) / 7);
  const head = tag("div", { class: "month-head" }, names.map((_, i) => tag("span", {}, names[(i + first) % 7])));
  const rows = Array.from({ length: weeks }, (_, week) => {
    const start = week * 7 - lead + 1;
    const cells = Array.from({ length: 7 }, (_, i) => {
      const day = start + i;
      return tag("i", { style: `grid-area: 1 / ${i + 1} / -1`, class: (day < 1 || day > days) && "out" }, day >= 1 && day <= days && day);
    });
    const lanes = []; // the last column used in every line of this week
    const bars = o.events.map((e, i) => {
      const [from, to] = [Math.max(e.day, start), Math.min(e.to ?? e.day, start + 6)];
      if (from > to) return "";
      let lane = lanes.findIndex((end) => end < from);
      if (lane < 0) lane = lanes.length;
      lanes[lane] = to;
      const c = color(e.color ?? "accent");
      return tag("b", { style: `grid-area: ${lane + 2} / ${from - start + 1} / auto / ${to - start + 2}; background: ${c}; color: ${onColor(c)}`, ...beat(e.beat ?? beatFor(o, i, e.text), "pop", delayFor(o, i)) }, from === e.day || from === start ? esc(e.text) : "");
    });
    return tag("div", { class: "month-week" }, cells, bars);
  });
  return tag("div", { class: "month", style: `height: ${round(h)}px` }, head, rows);
};

/* ---------- 有專門讀法的圖：pareto forecast candles（商業） survival forest（醫學與研究） ---------- */

/** 柏拉圖（80/20）。items:[[原因,次數]]，自動由大到小排並畫累積百分比；cut 是目標線（預設 80），前面那幾項上色；lineBeat 累積線第幾下。 */
CHARTS.pareto = (o, box) => {
  need(o, "items");
  const items = [...o.items].sort((a, b) => b[1] - a[1]);
  const values = items.map((i) => i[1]);
  const total = sum(values);
  const cut = o.cut ?? 80;
  const a = axes(o, box, values, { right: 90 });
  const band = (a.x1 - a.x0) / items.length;
  const P = scale(0, 100, a.y1, a.y0);
  const press = o.beat ?? 0;
  const linePress = o.lineBeat ?? press;
  let before = 0;
  const points = [];
  const bars = items.map(([name, value], i) => {
    const few = (before / total) * 100 < cut;
    before += value;
    const x = a.x0 + (i + 0.5) * band;
    points.push([x, P((before / total) * 100)]);
    const width = Math.min(band * 0.7, 170);
    return [
      tag("rect", { x: x - width / 2, y: a.Y(value), width, height: a.y1 - a.Y(value), rx: 8, style: `fill: ${color(few ? "accent" : "muted")}`, ...beat(press, "rise", i * 0.08) }),
      text(x, a.y1 - 18, a.format(value), "vlabel", { style: `fill: ${onColor(color(few ? "accent" : "muted"))}`, ...beat(press, "fade", 0.5) }),
      text(x, a.y1 + 46, name, "xtick"),
    ];
  });
  const curve = tag("g", beat(linePress, "fade"),
    line(`M${round(a.x0)} ${round(P(cut))} H${round(a.x1)}`, "dash"), text(a.x1 + 14, P(cut) + 9, `${cut}%`, "note"),
    line(pathOf(points), "line", { style: "stroke: var(--ink)" }),
    points.map(([cx, cy]) => tag("circle", { cx, cy, r: 10, class: "pt", style: "fill: var(--ink)" })),
    text(a.x1 + 14, P(100) + 9, "100%", "small"));
  return svg(box.w, box.h, a.markup, bars, curve);
};

/**
 * 情境預測。labels 是全部時間；actual:[已發生的數值]；scenarios:[{name, values:[之後的數值], color, beat}]，由高到低，
 * 從最後一個實際值分岔；最高與最低之間自動塗淡色。
 */
CHARTS.forecast = (o, box) => {
  need(o, "labels", "actual", "scenarios");
  const { labels, actual, scenarios } = o;
  const short = scenarios.find((s) => actual.length + s.values.length !== labels.length);
  if (short) throw new Error(`labels 有 ${labels.length} 個，actual 加「${short.name}」的數值要一樣多`);
  const all = [...actual, ...scenarios.flatMap((s) => s.values)];
  const format = formatter(o, all);
  const endText = (s) => `${s.name} ${format(s.values.at(-1))}`;
  const a = axes(o, box, all, { right: Math.max(...scenarios.map((s) => textWidth(endText(s), 32))) + 50, fromZero: o.min == null });
  const X = scale(0, labels.length - 1, a.x0 + 50, a.x1);
  const at = (values, from) => values.map((v, i) => [X(from + i), a.Y(v)]);
  const past = at(actual, 0);
  const paths = scenarios.map((s) => [past.at(-1), ...at(s.values, actual.length)]);
  const first = Math.min(...scenarios.map((s) => s.beat ?? o.beat ?? 0));
  const ends = spread(paths.map((p) => p.at(-1)[1]), 42);
  return svg(box.w, box.h, a.markup,
    labels.map((l, i) => text(X(i), a.y1 + 46, l, "xtick")),
    line(`M${round(past.at(-1)[0])} ${a.y0 - 14} V${round(a.y1)}`, "dash faint"),
    text(past.at(-1)[0] - 14, a.y0 + 8, "實際", "small end"), text(past.at(-1)[0] + 14, a.y0 + 8, "預測", "small"),
    line(`${pathOf([...paths[0], ...[...paths.at(-1)].reverse()])} Z`, "area", { style: "fill: var(--muted)", ...beat(first, "fade", 0.4) }),
    line(pathOf(past), "line", { pathLength: 1, style: "stroke: var(--ink)", ...beat(0, "draw") }),
    scenarios.map((s, k) => {
      const paint = color(s.color ?? PALETTE[k % PALETTE.length]);
      const [cx, cy] = paths[k].at(-1);
      return tag("g", beat(s.beat ?? o.beat ?? 0, "fade", k * 0.2), line(pathOf(paths[k]), "line dashes", { style: `stroke: ${paint}` }),
        tag("circle", { cx, cy, r: 11, class: "pt", style: `fill: ${paint}` }), text(cx + 26, ends[k] + 11, endText(s), "lab-end", { style: `fill: ${paint}` }));
    }));
};

/** K 線圖。items:[[日期,開,高,低,收]]；up、down 是漲跌顏色，預設紅漲綠跌（台灣慣例），美式寫 "up":"good","down":"bad"；notes:[{at:日期,text,beat}]。 */
CHARTS.candles = (o, box) => {
  need(o, "items");
  const a = axes(o, box, o.items.flatMap((i) => i.slice(1)), { fromZero: false });
  const band = (a.x1 - a.x0) / o.items.length;
  const every = Math.ceil(textWidth(o.items[0][0], 30) / band);
  const X = (i) => a.x0 + (i + 0.5) * band;
  const items = o.items.map(([date, open, high, low, close], i) => {
    const paint = color(close >= open ? (o.up ?? "bad") : (o.down ?? "good"));
    const [top, bottom] = [a.Y(Math.max(open, close)), a.Y(Math.min(open, close))];
    const width = Math.min(band * 0.62, 60);
    return [
      tag("g", beat(o.beat ?? 0, "fade", i * 0.04), line(`M${round(X(i))} ${round(a.Y(high))} V${round(a.Y(low))}`, "whisker", { style: `stroke: ${paint}` }),
        tag("rect", { x: X(i) - width / 2, y: top, width, height: Math.max(4, bottom - top), rx: 3, style: `fill: ${paint}` })),
      i % every === 0 && text(X(i), a.y1 + 46, date, "xtick"),
    ];
  });
  const notes = (o.notes ?? []).map((n) => {
    const i = o.items.findIndex((x) => x[0] === n.at);
    if (i < 0) throw new Error(`items 裡沒有 "${n.at}"`);
    const y = a.Y(o.items[i][2]);
    return tag("g", beat(n.beat ?? 0, "pop"), line(`M${round(X(i))} ${round(y - 12)} v-50`, "stem"), text(X(i), y - 74, n.text, "note middle"));
  });
  return svg(box.w, box.h, a.markup, items, notes);
};

/** 存活曲線（Kaplan–Meier）。groups:[{name, points:[[時間,百分比],…], color, beat}]，第一點寫 [0,100]；xTitle、yTitle；median:true 標出 50%。 */
CHARTS.survival = (o, box) => {
  need(o, "groups");
  const end = Math.max(...o.groups.flatMap((g) => g.points.map((p) => p[0])));
  const a = axes({ min: 0, max: 100, unit: "%", ...o }, box, [0, 100], { right: Math.max(...o.groups.map((g) => textWidth(g.name, 32))) + 50 });
  const X = scale(0, end, a.x0, a.x1);
  const ends = spread(o.groups.map((g) => a.Y(g.points.at(-1)[1])), 42);
  return svg(box.w, box.h, a.markup,
    ticksFor(0, end, 6).filter((t) => t <= end).map((t) => text(X(t), a.y1 + 46, t, "xtick")),
    o.median && [line(`M${round(a.x0)} ${round(a.Y(50))} H${round(a.x1)}`, "dash"), text(a.x0 + 16, a.Y(50) - 14, "中位數 50%", "small")],
    o.groups.map((g, k) => {
      const paint = color(g.color ?? PALETTE[k % PALETTE.length]);
      const d = g.points.map(([t, v], i) => (i ? `H${round(X(t))} V${round(a.Y(v))}` : `M${round(X(t))} ${round(a.Y(v))}`)).join(" ") + ` H${round(a.x1)}`;
      const press = g.beat ?? beatFor(o, k, g.name);
      return [line(d, "line", { pathLength: 1, style: `stroke: ${paint}`, ...beat(press, "draw") }), text(a.x1 + 16, ends[k] + 11, g.name, "lab-end", { style: `fill: ${paint}`, ...beat(press, "fade", 0.8) })];
    }));
};

/**
 * 森林圖（多個研究的效果量與信賴區間）。items:[[研究,效果,下限,上限,權重]]；total:[名稱,效果,下限,上限] 合併結果畫菱形，totalBeat 第幾下；
 * none 是「沒有效果」的位置（預設 1，差值用 0）；log:true 比值用對數軸；sides:["左邊代表","右邊代表"]；ticks。
 */
CHARTS.forest = (o, { w, h }) => {
  need(o, "items");
  const none = o.none ?? 1;
  const rows = [...o.items, ...(o.total ? [o.total] : [])];
  const bounds = rows.flatMap((r) => [r[2], r[3]]).concat(none);
  const of = o.log ? Math.log : (v) => v;
  const ticks = o.ticks ?? (o.log ? [0.1, 0.25, 0.5, 1, 2, 4, 10].filter((t) => t >= Math.min(...bounds) / 2 && t <= Math.max(...bounds) * 2) : ticksFor(Math.min(...bounds), Math.max(...bounds), 5));
  const x0 = Math.max(...rows.map((r) => textWidth(r[0], 30))) + 50;
  const x1 = w - 400;
  const X = (v) => scale(of(ticks[0]), of(ticks.at(-1)), x0, x1)(of(v));
  const row = (h - 120) / rows.length;
  const bottom = h - 100;
  const heaviest = Math.max(...o.items.map((r) => r[4] ?? 1));
  const number = (v) => v.toFixed(2);
  const marks = rows.map(([name, value, low, high, weight], i) => {
    const y = 20 + (i + 0.5) * row;
    const whole = i === o.items.length;
    const press = whole ? beat(o.totalBeat ?? o.beat ?? 0, "pop") : beat(beatFor(o, i, name), "fade", delayFor(o, i));
    const half = 10 + 12 * Math.sqrt((weight ?? 1) / heaviest);
    const shape = whole
      ? line(`M${round(X(low))} ${round(y)} L${round(X(value))} ${round(y - 24)} L${round(X(high))} ${round(y)} L${round(X(value))} ${round(y + 24)} Z`, "", { style: "fill: var(--accent)" })
      : [line(`M${round(X(low))} ${round(y)} H${round(X(high))}`, "whisker"), tag("rect", { x: X(value) - half, y: y - half, width: 2 * half, height: 2 * half, style: "fill: var(--accent-2)" })];
    return tag("g", press, text(0, y + 11, name, whole ? "note em-fill" : "note"), shape,
      text(w, y + 11, `${number(value)} [${number(low)}, ${number(high)}]`, whole ? "note end em-fill" : "note end"));
  });
  const sides = (o.sides ?? []).map((s, i) => text(X(none) + (i ? 30 : -30), h - 8, i ? `${s} →` : `← ${s}`, i ? "note" : "note end"));
  return svg(w, h, line(`M${round(x0)} ${bottom} H${round(x1)}`, "axis"), ticks.map((t) => text(X(t), bottom + 42, t, "xtick")), line(`M${round(X(none))} 0 V${bottom}`, "dash"), marks, sides);
};

/* 台灣縣市：方格地圖的位置與簡化邊界（780×1060，金門、馬祖放大後移到左上角的小框）。
   邊界資料：內政部縣市界（g0v/twgeojson 簡化版），政府資料開放授權條款。 */
const TAIWAN = {
  臺東: { name: "臺東縣", tile: [3, 6], path: "M604 811l3 4-3 0-3-3-4-1 1-4-4-3 0-3 3 1 5-1 0 1 5-1 1 4-4 6zM590 572l7 1 3 3 3-1-6 14-3 22-4 1-5 7-4 16 1 2-6 7 0 5 3 6-2 5 0 6 3 2 4-1-6 4-2-1-4 6-1-1-4 2-3 4 1 2-2 2-4 14-2 2-3 9-6 9-3 1-1 6-8 13-3 2-2 5-7 0-5 4-1 5 3 6 1 5-5 3-2 9-5 3-9 9-12 6-5 5-7 4-3 3-4 11 0 9-7 6-2 5-9 29-8 22-2 7-4 7-1 16 1 11-8 5-2-3-6-2-6-5-4 2-1-4 1-2 2 0 0-2-4-1-4-5 0-2 3 0 2-2-1-6-2-3-5 0-1-4-6-2 4-7-1-1 1-1-1-2 7-2 3-2-4-8 1-2-7-3 1-3-2-3 2-1 2-4-3-4-3-16 2-3-1-5 3-3 0-5 8-13 2-6-2-4 6 1 1-1 2 1 1-2 4 0 3-6 3 1 7-1 3-7-1-7 4-4-1-7-3-3-5-2-3-3 2-9-3-2 2-2-2-2-5-2-3-6 1-3-3-7 1-5-1-3 2-2 1-3 5-4 0-3 3-1 0-7 5-2 0-3-3-4 5-9 1-6-2-3 1-7-3-2 5-3 1-5 4-2-2-5 3-11 3-2 3 0 9-12 4 1 15-6 5 4 1 6 5 10 3 0 5 3 5 0 3 6 2 1 8-3 4 2 2 4 1 4 3 7 0 3 5 1 2 3 3 0 3 1 2 4 0 3 2 2 5-4 7 0 1-2 0-6 2-5-3-4 2-4 3 1 3-12 3-2-1-2 2-4 0-3 5-5 0-9 3-3 0-3 3-1 3-7 3-3 0-1-5-2-1-6 5-10 4-4 2 0 2-3zM607 984l-3-3 2-2 7 2 4-1 4 1 2-2 0 6 2 2-2 1-1 2 1 3 9 5-2 6-6 0-4-6-6 0-6-7-1 0 0-7z" },
  宜蘭: { name: "宜蘭縣", tile: [4, 1], path: "M699 212l5 9 6 3-1 2 0-1-2 1 2-1-4-2-2 2 1 2 2-1-2 2 2 4 0-4 1 1 2-2-3 3 2 1-2 2 1 12-1 1-8 4 0 5 3 1 0 4 3 1-6 1-5 4-1 3-5 7-3 7-1 10-4 11 0 7-23-6-1-2-3 1-3-5-3 0 0-2-1 3-5-6-3 2 2 4 3 1-2 1 1 3-1 0-1-2-1 0-1-2 0 4-3-1-1 2-2 0 2 6-2-2-2 1-6-2-6-5-4 0-3-2-7 1-12-8-4-5-10 1-6 4-3-2-1-5-3-1-4 1-4-3 1-10-3-3 1-1 6-11 4-1 4-3 1-4 2 0 2-4 3-2-2-8 5-5-2-6 2-3 2 1 2-2 7-13-1-3 3-3 9-1 6-3 3 0 1-2 2 0 2-5 6-2 3 1 1-4 2 1 3-3-1 0 0-4 1-2-2-2 2-5-1-4 9-3 0-4 5 0 1-1 3 1 3-2 1 1 4-1 0-2 2-3 5-3 5-4 4 1 4-1 2-3 2 1 3-3-1-5 3-2-1-1 6-2 2 1 4 0 6-6-4-6 2-5 11-1 4-3 8-2 3-3 5 0 1 2-10 4-2 5-4 2-1 2-4 1-1 6-9 8-3 5 0 2-1-1-1 2 1-1 1 0-1 1-3 9-2 17 1 10 4 9 0 12 2 9z" },
  臺北: { name: "臺北市", tile: [3, 0], path: "M621 42l3 4 3 1 0 5-1 3 3 1 0 3 5 7-3 5 0 1 8 4 1 4-4 6 2 2-2 2 1 2 8 5 5-1-1 2-8-1-3 3-4-1-3 2 1 11 5 2-5 3-6-2-5 1-2-7-2 1-3-4-2 3 1-6-4-4-2 0-5 3-1-7 4-5 1-7-5-7-6-2-2-2 0-4 2 0 0-2 6-6 4-7 5 1 0-3 6-2 5-7z" },
  雲林: { name: "雲林縣", tile: [1, 5], path: "M209 558l1 1 0 2-3 0 1-1-1-1-1 3-2 0 2-5-1 0-1 4-2-1 0 2-2-1-1 1 0 5-3 0 1-3-2 2-1 1 4 7-6-9 0-2 22-16 4 3 1 2-4-1-1 3-2 0-1 1 2 0-3 0 2 2-1 1-1-1-3 0 2 1zM369 504l-4 10 1 4 1 1 3-3 2 0-1 4 5 2 4 0 2-3 5 0 3-3 3 4-2 4 3 2 0 8-5 0-2-2-4 0-5 2-2-3-5 2-2-1 2-2-1-3-6 1-2 2-8-1-2 1-7-3-6-1-7-7-1-5-5 0 0 2-2-1-7 2 0-1-3 0-2 1 0 1-3 2-1-3-2 2-2-2-1-2 0 2-5 2-1 3-4 1-2 3-7 1 0 4-2 2-5 0 1 3-6 0 0 4-4 2-1 4-2-1-2-4-4 1 1 8-2 3-4 1-7-3-5 1-10-3 2-4-4-9 2-1-1-5 1-4-1-5-2-1 2-1-2 0 2 0 1-9 5-10 4-6 3 1-4-1-1-6-2 2 1-2-1 0-1 1 1-1 3 0 2-10 5 0 0-5 2-2-5 5-5 2-2-7 1 4 0-1 2 0 3-9-2 1 1-1-2 0-2 2 2-2-5 5 5-6-1-1 3 0 7-5-3 2 2-2-1 0 9 2-5-2 3-4-2-1 3-2 1 1 0 2 3-2 4 3 14 4 14-1 3-2 11 1 6-1 5 4 16 5 12 0 10 2 14 2 4 10 0 5-3 0-1 2 0 6 2 2 0 6-1 4z" },
  桃園: { name: "桃園市", tile: [2, 1], path: "M519 77l6-5 8-2 0-1 1 1 1 0-2-2 1 1 4-1 7 2 0 2 2 2 2 0 1 2 13 4-3 3 3-1 1 1-2 1 2 2 10 0-1 3 2-1 2 2-2 1 3 0-4 1 3 2-1 2 4 3-5 1 3 5-3 2-3-1 1 3-5 3-7-2-4 2-1 1 1 0 1 8-4 3 2 3 4-1-6 4 3 2-2 3 2 1 1-1 1 3 2-1 1 4 2 2-2 2 3 4-5 1-1 2 5 0 6 3 5-3 4 0 2 2 1 3 1 0 4 4 0 5 4 2-8 8 3 10 2 1 3 6 6 3 2 7-6 0-3 3 1 4-7 13-2 2-2-1-5 5-6-2-2-3-1-4 2-4-3-1-1-3 0-7-4 0 0-4-4-5-7 0 3-7-3-4 3-7-2-2-12-6 0-3-3-1-1-4-6 3-1-3-4 1 0-3-1 0-7-3 0-2-7-3 3-5-1-6-5-1-1 2-5-2-2-1 0-3-5 1-9-4 0-9-3-2-3-1-5 2-3-2-4 3-2-1 7-10 0-5 2 0-2 0 11-16 9-3 2-3 8-3 11-3 8-3z" },
  屏東: { name: "屏東縣", tile: [2, 7], path: "M291 908l-2-1 3-4-1-2 5-3 3 2-1 2-7 6zM382 1002l-1-6 3-3 0-5 3 0-3-8 5-2 0-4-5-11 1-3-2-8-3-6 1-4-4-7-6-6 1-1-1 0 1-3-3-11-10-11-6-10-20-13-16-9 0-1-5-4 3 0-1-1-2 1 1-2-1 1 0-2-3-1-1-12 3-8 3-5 1-8 0-4-4-5 1-13 5-17 0-16 4-18 2-2 5 0 4 2 6-1 6 1 15-13 11-3 0 2 3-1 1 6 3 1 2-2 3 0 4-5 6 0 8 5 6 8 4-1 0-4 2 1 6-5 3 0 3 4 1 0 2-1 1 2 2 4-1 3 2 3 6 2 3 4 1 6-4 4 1 7-3 7-7 1-3-1-3 6-4 0-1 2-2-1-1 1-6-1 2 4-2 6-8 13 0 5-3 3 1 5-2 1-1 5 3 6 1 7 3 4-2 4-2 1 2 3-1 3 7 3-1 2 4 8-3 2-7 2 1 2-1 1 1 1-4 7 6 2 1 4 5 0 2 3 1 6-2 2-3 0 0 4 3 1 1 2 4 1 0 2-2 0-1 2 1 4 4-2 6 5 6 2 1 3 5-1 4-4 1 4-1 4 0 5-1 2 1 7-1 8 2 1-3 4 1 6 3 1-1 4-2 2 1 11 2 5-4 2 0 3-3 2 0 3-9 4-1 8 0 3 6 10 1 5-4 1-1-5-3-1-4-5-2 0-3-2-1 1-1-2-4 0-4-5-4 1-2 4 1 4-2 1 0 2-4 0-2-4-2 0 0-14-6-9z" },
  臺中: { name: "臺中市", tile: [2, 3], path: "M325 334l-2 1 4-7-1 0 2-3 1 1 3-6-4-4 5 1 3-4-1-2 8 2-1 0 1-3-3-2 4 0-1-2 1 0 0-1 1 0 1-8 8-9 2-6 5-6 1 1-1-1 2-3 5 4 2 4 5 3 8 11 4 1 0 2 6 2 9 7 12 3 8 8 6 0 5-2 10 1 3-3-2-9 5-3 9 3 4-1 3 2 3-1 8 11 4 0 2-4 4-2 1-2 2 0 2 2 1-1 5-3 3 0 1-3 5-6 7 0 1-4 5-3 2-4 4 0 1 5 4-1 1-4 3-3 0-5 4-2 13-1 3-3 3 3 0 10 3 3 4-1 3 1 3 6 2 1 5-4 9-1 2 3 2-1 1 3-3 2-2 4 0 7-3 4-5 0-2 6-2 0-3 3 2 7-5 1-2 3-2 0 0 2-3 4-4-3-7-1-2 2-4 0-4-5-3 1-3 6-2 1-5-3-3 2-3 0-4 3-4-4-2 3-3 1-4 5-9 0-5 6-9 6-1-1-3 0-1 3-1-3-3 0-8 12-4 1-7-3-8 6-8-3 0 6-3 4 0-8-2-2-4 0-1-2-3 0-4 6 0 10-6 1-4 11-5 3-1 3-7 4-4-4-7 2-4-2-12-7-1 2-2-1-3 0 0-12-2-2-2-8-17-3-4-4-3-4 1-3-5-11-6-3 2-5-2 2-7-3 2 1-2-1 2 1 4-7z" },
  臺南: { name: "臺南市", tile: [1, 6], path: "M351 641l4-8 1 3 4 2 5-2 7 2-1 4-4 6 1 2-1 2-5 4-2 4-3 2-7 16-5 6-7 4-7 8-6 4-1 4-5 0 0 4-2 0 0 4-3 0-7 18-2 1-3-3-4 2-1-1-3 2 1 2-4 2-2 4-5-1-2-3-2 1-1-1-9-1-1 0 0 2-6-2 0 2-1 1-6-4-1-3-3 2-7-3-5 3 0-11-3-5-2 0 1-2-2 0 2-1-2-4-12-10-14-8-2-4-5-4 1-8 7-13 2-11-1-1 1 0-1 0 4-7-1-1 2 0 0-1-2 0 2-3 0-4 1 0 2-16 4-2-1-1 3-7 0-5 9 6 0 2 6 2 2 5 3 0 0-3 7 3 3-3 4-8 5-1 3-3 0-1-2 0 1-3 4 2 2-1-1-4 3-4 5 0 0-3 6 0 4-4 9-1 7-3 4 3 5-3 9 5 2 3 4-2 1 2-4 2 0 3 1-1 5 1 2 4-2 1 0 3 8 2 2 3-5 5 1 4-2 8 3 4-3 5 10 7 3-1 3 2z" },
  基隆: { name: "基隆市", tile: [4, 0], path: "M669 57l3 1 5-2 4 1-3 2 2 0 0-1 4 2-2 1 3 2-1-3 5 1-2 2 1 5-3-1 1 4-2 0-1-1-3-1-2 2-5 1 3 3 0 6 2 1 2 2-3 4-2-1-4 2-3 0-5-4-7-1-2-3 0-2-2 1-5-3-2-3 1 0-2-7-3-1-2-3 14-5 9-6-1 4 7 0 1 1z" },
  連江: { name: "連江縣", tile: [0, 0], path: "M49 112l-2 5-3-1-3 4-2-1-4 3-5-3 3-4-2-1 2-2 0-4 4 1-2 4 3 0 1 3 6-5 0 1 5-1-1 1zM61 80l3 0-4 3 1-3zM55 70l4-2-2 6-3-1 2-3-1 0zM52 112l-1 1 1-2 0 1zM232 38l-4 2-1-3 1-1-1-1-2 1 0-4-2 3 1-5 2 0 2 5 2 0 2-3 1 0 0 2 3 0 1 3-3-1-2 2zM53 184l0 1 2 1 3-1-1 1-4 5-1-1-4 3 5-9zM52 99l1 3-3-1 1-7-1-3 6-2 4-5 4 2-1 3 4-1-2 6-2-4-5 4-2-2-3 1-1 6zM37 185l-2-3 1-1 8 0-5 5-2-1z" },
  南投: { name: "南投縣", tile: [2, 4], path: "M532 339l2-1 3-6 3-1 4 5 4 0 2-2 9 2 2 2 2 7-7 1-5 5-5 1 0 6-2 0 1 1-1 5 4 1 9 6-2 5 1 4-7 6-1 0-3 3 1 4-8 14 2 5 2 0 1 3-1 5 1 12-4 2 1 2 1 4-2 1 1 2-4 2-1 4-2 4 0 5-4 6 1 5-7 4 1 3 7 4-1 4 3 4 0 4 0 7-2 3 1 4-6 19-2 1-4-1-4 3 0 2-7-1 0 4 2 2-1 2-1 0-2 2 1 8-4 3-5-2-5 0-3 3-5-1-2 5-2 1 0 3-4 4 5 4-2 3-9 4-2-1 1-3-2-4-7-2-4 0-5 1-3-2-2 1-6-2-6 0-2 3-4-2-7 1-3-4-2-11-4-5 5-15-2-4-6 1-12-6-6 2 0-2-3-4-3 3-5 0-2 3-4 0-5-2 1-4-2 0-3 3-1-1-1-4 5-14 0-6-2-2 0-6 1-2 3 0 0-5-4-10 12-5-2-5-7 2-5-4 2 1-1-3-3 1 2-1-2-1 1-1-1-1-3 1 4-5-2-4 1 0 1-6 1 0 1-3-2-3 2-1 0-3-2-2 2-2-2-5 1 0-2-1 3 1 3-3 1-6-4-4 1-3 9 0-1-1 3-1 7 3 7-2 4 4 7-4 1-3 5-3 4-11 6-1 0-10 4-6 3 0 1 2 4 0 2 2 0 8 3-4 0-6 8 3 8-6 7 3 4-1 8-12 3 0 1 3 1-3 3 0 1 1 9-6 5-6 9 0 4-5 3-1 2-3 4 4 4-3 3 0 3-2 5 3z" },
  澎湖: { name: "澎湖縣", tile: [0, 6], path: "M33 644l-3-4 11-1-2 6-2-1-1 2 0 3-3-2 0-3zM53 591l1-2-2-3 3 2 2-1 0 5 2 0-2 1 3 0-1 2-2 1 1 3-7-1 3-3-1-4zM77 506l-3 0-2 4-2-2-4 7-6 1 1 8-3 3 1 9-5-1-2 1-6 1 4-5 3 2 3-3 0-3-4-1 1-3 1 2 2 0 0-3 1-2-2-2 3-9 2 0-1-2 3 0-2 4 5 1 5-5-1-2 1-2 4 0 4-2 2 2 2-1 4 6-1 2-3-1 1 2-1 1 1 2 2-1-2 2 1 3 2 0 0 5 2 1 1-3 2 2-2 1 0 6 1 0 3-6 1 1-1 3 1 0 2-6-1 0 3-1 0 3 2 1-1 0 1 2 1 0 1-3 3 5 0 5 3 1 1 3-5 1-2-4-8 1-2 4-3 1-1 2-2 0-2 2 0 2 2 0-2 2 0 3-4-2-5 2 0-5-2-1-2 1-3-5-1 1-1-1 2-4 1 4 2 1-1 2 2 1 1-2 2 0 0 4 3-4 3 2 1-2-1-1 2-1-1-2 2-1-3 0-1-1-5 2-1-1-2 0 0-2 2 1 2-1-1-2 2 0-2-1-1 1-4 0 4-4-2-2 4 0 2-3 0 4-1 0 2 0 0 3 2-2 1 2 1-2-1 0 0-2 2-1-1-4 3-2-4-3 2-1 0-1-2 1-1-1-2 0 2-4-4-6 0-2z" },
  苗栗: { name: "苗栗縣", tile: [1, 3], path: "M523 251l3-1 2 3-1 3 4 3 3 5 4 2 1 2-1 8-4 3 0 4-3 3 0 4-5 1-1-5-4 0-2 4-5 3-1 4-7 0-5 6-1 3-3 0-6 4-2-2-2 0-1 2-4 2-1 3-2 1-3 0-4-4-4-7-3 1-3-2-4 1-9-3-5 3 2 9-3 3-22 1-7-8-12-3-9-7-6-2 0-2-4-1-8-11-5-3-2-4-5-4 2-2 0 1 1-1 0 1 0-2 5-3-1-1 2 0-1-1 5-5 0-4 2 0-2-1 5-7 10-25 4-2 2 2 4-2 0-3-2 1 5-10 0 1-1-1 2 0 2-3 13-2 1-3 7-6-1-1 1 1 2-7 4-4 4 1 4-2 2 5-1 2 5 0 3 3 2-1 1 2 3-2 3 0 0 4-3 4 3 0 1 3 2 3 1 0 2 3 4-1-1 4 5 1 0 1 5 3 2 3 3-2 4 3 2 7-4 8-2 2-2-1 7 6-1 3-3 2 2 8 3-1 4 1 7-4 4 1 2-2 1 2 6 1 2-1 5 0 2-2z" },
  嘉義市: { name: "嘉義市", tile: [0, 5], path: "M310 552l1 0 0-2 2 1 0-1 2 0 3 0 2 5 2-2 3 0 0 3 5 2 0 3 2 2-4 6-7-3-4 6-4 1-3-6-9-1 1-5-3-6 3 0 3-2 0 2 5-3z" },
  新竹縣: { name: "新竹縣", tile: [2, 2], path: "M453 140l9-17 3 1 4-3 3 2 6-2 5 3 0 9 9 4 5-1 0 3 2 1 5 2 1-2 5 1 1 6-3 5 7 3 0 2 7 3 1 0 0 3 4-1 1 3 6-3 1 4 3 1 0 3 12 6 2 2-3 7 3 4-3 7 7 0 4 5 0 4 4 0 0 7 1 3 3 1-2 4 1 4 6 5 5-1 2 5-5 5 2 8-3 2-2 4-2 0-1 4-4 3-4 1-8 14-2 1-13 1 1-8-1-2-4-2-3-5-4-3 1-3-2-3-12 4-6-1-1-2-2 2-6-1-5 4-4-1-3 1-2-8 3-2 1-3-7-6 2 1 2-2 4-8-2-7-4-3-3 2-2-3-5-3 0-1-5-1 1-4-4 1-2-3-1 0-2-3-1-3-3 0 3-4 0-5-3 1-3 2-1-2-2 1-2-2 3-9 3-1 4-5 2 0 3-1-2-2 1-1 2-1 5 2 3 5 3-2-3-9 0-2 1 0-5-5-7-4-7-1-6-6 0-3 4-6z" },
  新北: { name: "新北市", tile: [3, 1], path: "M685 135l-3 3 1 5-3 3-2-1-2 3-4 1-4-1-5 4-5 3-2 3 0 2-4 1-1-1-3 2-3-1-1 1-5 0 0 4-9 3 1 4-2 5 2 2-1 2 1 5-3 2-2-1-1 4-1-1-8 2-2 5-6 2-6 3-3 0-2-7-6-3-3-6-2-1-3-10 7-7 1-1-4-2 0-5-4-4-1 0-1-3-3-2-4 0-4 3-6-3-5 0 1-2 5-1-3-4 2-2-2-2-1-4-2 1-1-3-1 1-2-1 2-3-3-2 6-4-4 1-2-3 4-3-1-8-1 0 1-1 4-2 7 2 5-3-1-3 3 1 3-2-4-4 6-2-4-3 1-2-3-2 3 0 1-1-3-1 2 0-2-2-2 1 1-3-10 0-2-2 2-1-1-1-3 1 3-3-13-4-1-2-2 0-2-2 0-2 3-1 0-2 10 1 15-7 1-2 0 2 2-1-1-2 1 1 1-1-1-1-2-2 4 2 1-1-1-1 1 1 1-1-2-5 3 0-3 0 4-3 2-3 4-5 2-8 8-3 1-3 8-5 0-2 1 2 4-1 2-1 0-3 3 3 5 0 1-2 3 0 5 2 9 7 1 8 4 3-1 1 2-2-1 3 4 5 3 1 1-1 0 1 3-2 0 2 4-4-5 8 2 3 1-1 4 2-9 6-14 5 2 3 3 1 2 7-1 0 3 4 4 2 2-1 0 2 2 3 7 1 5 4 3 0 4-2 2 1 3-4-2-2-2-1 0-6-3-3 5-1 2-2 5 2 1-2-1-2 2 1 1-1 0-3 2 1 4-1-2 2 1 3 1-1 1-1 3-1 16 3 2-1 3 0 0-1 2-1 0 2-3 3 2 0 1 3-3 4 0 4 5 4-2 2 2 0-1 5 1 2 4 4 8-2 4 2 0 2 2-2 2 2 0 3-2 0-8 6-2-2-5 0-3 3-8 2-4 3-11 1-2 5 4 6-6 6-4 0-2-1-5 2z" },
  花蓮: { name: "花蓮縣", tile: [3, 4], path: "M571 620l0 4-5 5 0 3-2 4 1 2-3 2-3 12-3-1-2 5 3 3-2 5 0 6-1 2-7 0-5 4-2-2 0-3-2-4-3-1-3 0-2-3-5-1 0-3-3-7-1-4-2-4-4-2-8 3-2-1-3-6-6 0-4-3-4 0-6-17-4-3-3 1 1-2 4-2 0-5-6-3-2-4-2 1-3-3-4-1 0-2 4-5 2 0-2-2 1-2 7-2-1-3 1-3-5-3 11-5 2-3-5-4 4-4 0-3 2-1 2-5 5 1 3-3 5 0 5 2 4-3-1-8 2-2 1 0 1-2-2-2 0-4 7 1 0-2 4-3 4 1 2-1 2-7 0-5 4-7-1-4 2-6 0-8-3-2 1-6-7-4-1-3 7-4-1-5 4-6 0-5 2-4 1-4 4-2-1-2 2-1-1-4-1-2 4-2-1-12 1-5-1-3-2 0-2-5 8-14-1-4 3-3 1 0 7-6-1-4 2-5-9-6-4-1 1-5-1-1 2 0 0-6 5-1 5-5 7-1-2-7 3-4 0-2 2 0 2-3 5-1-2-7 3-3 2 0 2-6 5 0 3-4 0-7 2-4 3-2 13 8 6-1 3 2 4 0 6 5 6 2 2-1 2 2-2-6 2 0 1-2 3 1 0-4 1 2 1 0 1 2 1 0-1-3 2-1-3-1-2-4 3-2 5 6 1-3 0 2 3 0 3 5 3-1 1 2 16 3 4 3 4 0-1 1-6 8-2 7-4 4-3 1-3 5-9 5-2 4-2 7 2 7-1 4-1 0 1 1-3 4-6 5-3 5 0 11 8 12-5 12 3-9-1-2-1 5-3 3 1 2-2-2-3 7 1 7-4 22-7 17 0 13-6 13 1 5-3 14-2 1-1 6-1 16-5 7-2 10 1 8 2 1 0 2-3 5-2 10-3 1-3-3-7-1-2 3-2 0-4 4-5 10 1 6 5 2 0 1-3 3-3 7-3 1 0 3-3 3 0 5z" },
  高雄: { name: "高雄市", tile: [2, 6], path: "M317 774l1 15-2 9-3 4-2 16 1 4 3 4-1 8-6 16 1 12-7 0 0-1-1 1 0-2-4-3 0-1-1 1-9-8-1 1-2-4-1 1-1-1 1-2-4-3-5 0 3 0 2-1-2-2-2 2 2-2-1-2-14-17 3-2-4-6 0-3 4-6 0-4-3-1 3 1 1 3 2-1-1-5 1-2-3-1 0 4-2 0 1 0 0-5-8-14 1 0-6-14-4 0-3-2 2 2 2 0-2-1 2 1 2-4-3-7-3 0 3 0-1-1 1 0-1-1-1 0 1-3-2 0 2-1-2 0-4-14 5-3 7 3 3-2 1 3 6 4 1-1 0-2 6 2 0-2 1 0 9 1 1 1 2-1 2 3 5 1 2-4 4-2-1-2 3-2 1 1 4-2 3 3 2-1 7-18 3 0 0-4 2 0 0-4 5 0 1-4 6-4 7-8 7-4 5-6 7-16 11-12-1-2 6-8-5-16 1-2 0-6 2 2 2-2 11 4 2-6 2-2 5 1 0-2 6-4 1-5 8 0 5-8 6 0 1-5 3-3 3-5 0-2 10-5 4-5 5-2 2 1 3-2 8-2 11 2 2 4-1 1 0 4 5 3-1 3 1 3-7 3 1 3-5 4-1 3 5 1 2 3 2-1 2 4 6 3 0 4-6 6-4 0-7 4-4-1-9 12-3 0-3 2-3 11 2 5-4 2-1 5-5 3 3 2-1 7 2 3-1 6-5 9 3 4 0 3-5 2 0 7-3 1 0 3-5 4-1 3-2 2 1 3-1 5 3 7-1 3 3 6 5 2 2 1-2 3 3 2-1 4-3-4-2 1-3-3-3-1-7 5-2-1 0 4-4 1-6-8-8-5-6 0-4 5-3 0-2 2-3-1-1-6-3 1 0-2-11 3-15 13-6-1-6 1-4-2-5 0-2 2-4 18z" },
  彰化: { name: "彰化縣", tile: [1, 4], path: "M365 426l2 2 0 3-2 1 1 1 1 4-2 1-1 5-1 1 2 4-4 5 3-1 1 1-1 1 2 1-2 1 3-1 1 3-2-1 5 4 7-2 1 4 1 1-11 5-15-2-10-2-12 0-16-5-5-4-6 1-11-1-3 2-14 1-14-4-4-3 5-7 1 1 1-2 2 1 3-2 9-19-4-1 5-8 2-7 5 0 1-6 4-6-1-2 2 1 0-2 3-1-1-1 1 1 7-4-8 0 0-6 5-3 9 1 2-2-1 0 1-1-1-1 1-7-5 0-2 5-4-1-2 3-2 0 6-9 3-2-1 0 3-1 5-7 7 0 1-2-2-1 3-2-1-1 0-1 1 2 4-6 6 3 5 11-1 3 6 7 18 4 2 8 2 2 0 12 3 0 2 1 1-2 9 6-3 1 1 1-9 0-1 3 4 4-1 6-3 3-3-1 2 1-1 0 2 5-2 2z" },
  嘉義縣: { name: "嘉義縣", tile: [2, 5], path: "M371 618l-1-2-1 0 0 6-1 2 2 6 2 8-7-2-5 2-4-2-1-3-4 8-3-2-3 1-4-3-4-1-2-3 3-5-3-4 2-8-1-4 5-5-2-3-8-2 0-3 2-1-2-4-5-1-1 1 0-3 4-2-1-2-4 2-2-3-9-5-5 3-4-3-7 3-9 1-4 4-3 1-2-2-1 4-5 0-2 3 0 5-2 1-3-2-2 3 2 0 0 1-3 3-5 1-5 9-4 2-5-3 0 3-2 0-3-5-6-2 0-2-9-6 2 0-2-1 2-3 4-6 5-1 0-1-2 1 0-2-1 2 0-2-1 0 3-1 2 2 2-4-1 0-1-4-2 2-1-2 0-5 2-1-3-1 1-2 2-4-1 0 0-2-4 2 0-1 0 2-1-1 3-3 0-4 3-3 0-2 4 0-3-2-10 2-1-2 0-6 7-1 10 3 5-1 7 3 4-1 2-3-1-8 4-1 2 4 2 1 1-4 4-2 0-4 6 0-1-3 5 0 2-2 0-4 7-1 2-3 4-1 1-3 5-2 0-2 1 2 2 2 2-2 1 3 3-2 0-1 2-1 3 0 0 1 7-2 2 1 0-2 5 0 1 5 8 8 5 0 7 3 2-1 8 1 2-2 6-1 1 3-2 2 2 1 5-2 2 3 5-2 4 0 2 2 5 0 0-8-3-2 2-2 6-1 12 5 6-1 2 4-5 15 4 5 0 6 3 8 2 1 7-1 4 2 2-3 6 0 6 2 2-1 3 2 2-1-5 2-3 2-2-1-5 2-4 5-10 5 0 2-3 5-3 3-1 5-6 0-5 8-8 0-1 5-6 4 0 2-5-1-2 2-2 6-11-4-2 2z" },
  金門: { name: "金門縣", tile: [0, 2], path: "M114 321l-11 7-9 17-4 1-9-6-5 0-9-10 9-1 3-6 6-2-5-20-8-5 2-5 13-7 16 14 16 3 7-7-4-6 4 0 5-5-1-11 10-4-2-8 3 3 5-3 6 12 8 1 0 6 6 11 6 0-5 3 2 11 5 3 0 6-7 3 3 4-6 2-2 7-13 5 3-4-4 1 4-2-3-6-10-2 1-2-5-2-9 0-12 4zM58 322l-7 2-2 6-6-1-5 6-8-5 4-2-1-6 6-3 1-10 9-3 12 6-3 10z" },
  新竹市: { name: "新竹市", tile: [1, 2], path: "M442 157l3-5-2-3 3 3 0-2-1 1-2-2 4 0 2 3 0-3 6 6 7 1 5 2 7 7-1 0 0 2 3 9-3 2-2-4-6-3-3 2 2 2-3 1-2 0-4 5-3 1-3 9-6-1 1-2-2-5-4 2-4 0 1-3 4-5-2-4 1-5 4-11z" },
};

/** Colour steps for a map: bins:[25,40,60] or chosen from the values. Returns fill(value) and the key under the map. */
function shades(o, values) {
  const bins = o.bins ?? ticksFor(0, Math.max(...values), 4).slice(1, -1);
  const format = formatter(o);
  const shade = (i) => tint(o.color ?? "accent", 20 + (80 * i) / bins.length);
  const names = [`<${format(bins[0])}`, ...bins.slice(1).map((b, i) => `${bins[i]}–${b}`), `≥${format(bins.at(-1))}`];
  const key = tag("div", { class: "scale-legend", ...beat(o.beat ?? 0, "fade") }, names.map((n, i) => tag("i", { style: `background: ${shade(i)}` }) + tag("span", {}, esc(n))));
  return { fill: (v) => shade(bins.filter((b) => v >= b).length), key };
}

/**
 * 台灣縣市地圖。values:{"臺北市":72,…}（台／臺、有沒有縣市都可以，新竹與嘉義要寫縣或市）；
 * shape:"map" 真實邊界、"tiles" 方格；bins:[25,40,60] 分級；unit；color。
 */
CHARTS.taiwan = (o, { w, h }) => {
  need(o, "values");
  const keyOf = (name) => {
    const n = name.replace("台", "臺");
    return /^(新竹|嘉義)/.test(n) ? n : n.slice(0, 2);
  };
  const values = {};
  for (const [name, v] of Object.entries(o.values)) {
    if (!TAIWAN[keyOf(name)]) throw new Error(`找不到縣市 "${name}"`);
    values[keyOf(name)] = v;
  }
  const format = formatter(o);
  const { fill, key } = shades(o, Object.values(values));
  h -= 60;
  const areas = Object.entries(TAIWAN).filter(([k]) => values[k] != null);

  if (o.shape === "tiles") {
    const step = Math.min(w / 5, h / 8);
    const tiles = areas.map(([k, { tile: [col, row] }]) => {
      const place = `left: ${round(col * step)}px; top: ${round(row * step)}px; width: ${round(step - 8)}px; height: ${round(step - 8)}px`;
      return tag("span", { class: "on-fill", style: `${filled(fill(values[k]))}; ${place}`, ...beat(o.beat ?? 0, "pop", (row + col) * 0.05) }, k, tag("small", {}, format(values[k])));
    });
    return tag("div", { class: "tilemap", style: `width: ${round(step * 5)}px; height: ${round(step * 8)}px` }, tiles) + key;
  }
  const paths = areas.map(([k, { name, path }]) => tag("path", { d: path, class: "county", style: `fill: ${fill(values[k])}` }, tag("title", {}, `${name} ${format(values[k])}`)));
  const inset = tag("rect", { x: 16, y: 16, width: 240, height: 350, rx: 14, class: "inset" });
  const islands = [[40, 228, "馬祖"], [188, 312, "金門"], [118, 585, "澎湖"]].map(([x, y, n]) => text(x, y, n, "small"));
  return tag("div", { class: "map", style: `height: ${round(h)}px`, ...beat(o.beat ?? 0, "fade") }, svg(780, 1060, inset, paths, islands)) + key;
};

/* 世界國界：Natural Earth 1:110m（公有領域），Equal Earth 投影，寬 1600。代碼是 ISO 3166-1 兩碼 */
const WORLD = {
  AE: "M1019 243l1 0 1 2 3-1 3 0 3 0 2-4 3-4 2-3 1 2 1 4-2 0 0 4 1 1-1 1 0 2-1 3 0 2-1 1-13-3-2-5z",
  AF: "M1066 171l2 0 4 1 1 1 3-2 1 1 1-2 2 0 1-1-1-2 1-2 3 1 0 2 1 0 1 5 2 1 2-1 1 0 2-3 3 1 4 0 1 1-2 1-2 1-4 0-4 2-2 2 2 2 1 3-1 2 0 2 0 2-4 0 3 3-3 2-1 3 2 3-2 2-1-1-3 1 0 2-3 0-2 3 1 5-5 2-3-1-1 2-2-1-4 1-8-3 3-5-1-4-4-1-1-3-2-4 1-3-2-1 0-4 0-7 5 2 3-1 0-2 3-1 2-1-1-5 4-1 0-2 2 2z",
  AL: "M882 153l0 1-1 1 0 2-1 2-1 0 0-1-3-2 0-3 0-3 0-2-1 0 0-2 1-3 1 1 1 0 1 1 1 1 0 2 0 1 1 3z",
  AM: "M985 164l-2 0-2-3 0-1-2 0-1-1-1 0-2-2-3-1 0-3-2-1 6-1 1 1 2 1-1 1 2 2 0 2 2 1 2 1z",
  AO: "M858 415l-2 1-1 2 0 2-1 1-1-5 2-2 1-1zM855 423l1-1 2 0 1-1 13 0 1 5 2 3 1 2 1 3 3 0 2-1 2 1 1-2 1-3 3 0 0-1 2 0 0 2 5 0 0 3 1 3-1 3 1 4 1 2 0 7 1 0 2 0 2-1 2 0 1 2-1 3 1 3-1 2 0 2-9 0-1 19 3 5 3 3-8 3-11-1-3-3-17 0-1 1-2-3-3 0-3 1-2 1 0-4 0-5 2-5 0-3 2-5 1-3 2-3 2-3 0-4 0-4-1-2-1-4-1-3 0-1 1-3-1-5-1-4-2-4z",
  AR: "M554 676l2 3 4 3 6 3 5 1-1 2-3 0-2-2-2 0-4 0zM561 563l0 4 0 6 1 5-1 1 1 4 0 3 6 4 1 4 3 2 0 3-2 7-5 2-8 1-4 0 1 3 1 4 1 3-2 1-3 1-5-2-1 2 2 5 4 1 1-1 2 2-3 2-2 3 1 5 0 3-3 0-2 2 0 4 5 3 4 1 1 5-4 2 0 6-2 2-1 2 3 5 4 2-2 0-3-1-9 0-3-3-2-3-2 0-2-2-3-5 2-2 0-3-1-2 0-4-1-7-2-3 1-1-1-2-2-1 1-2-3-2-3-5 1-1-3-7-1-5 0-5 2-1-3-6-2-4 2-4-1-4 1-6-2-5-1-1-4-9 1-6-2-5 1-5 1-5 2-4-1-2 0-2-2-9 4-3 1-6-1-2 3-5 6 2 3 4 1-5 5 0 0 2 10 9 3 1 6 4 5 2 1 3-3 8 5 2 5 1 3-1 3-5 0-5 2-1 2 4 1 4-3 3-2 3-4 5z",
  AT: "M863 117l0 2-2 0 1 1-1 3-1 1-3 0-2 1-3 0-5-2-1-1-4 0 0 1-3 0-2 0-1-1 0-2 1-1 2 2 0-2 4 1 2-1 2 0 1 1 1-1-1-3 1-1 1-2 3 2 2-2 1-1 3 2 2 0 2 1z",
  AU: "M1379 619l2 1-4 6-3 1-4 4 0-1-5 4-1-1-2 0 1-4 2-4 1-4 2-2 2 0 2 2 3-1zM1319 574l-6 2-4 2-2 2-3 3-3 0-3 0-3-1-3 1-3 0-4 3-1 0-3 1-3 2-3 0-2 0-3-4-2-1 2-3 2-1 1-1 1-2 2-4 1-3 0-5 1-3 1-4 0-3 1-2-2-2 2-5-1-4 0-2 1 2 0-5 2 1 0 3 1-3 0-5 0-2-1-1 2-4 1-1 1-3 1-3 3-4-1 4 3-4 4-2 3-2 4-2 2-1 1 1 4-2 2-1 1-1 2-1 2 0 5-1 3-3 2-3 3-3 1-2 1-3 4-5 1 5 2-1-1-3 2-3 1 1 2-4 3-3 1-2 3-1 0-2 2 1 0-2 3-1 2-1 2 3 2 4 3 0 3 0-1-3 3-5 3-1-1-2 3-3 3-2 2 0 4-1 0-3-3-2 3 0 3 1 1 2 4 2 1-1 3 2 3-2 1 1 1-1 2 3-2 3-2 2-2 1 0 2-2 3-2 3 0 1 3 4 3 2 2 2 2 3 1 0 2 1 0 2 4 2 3-2 2-3 2-2 1-4 2-4 0-3 1-2 0-3 2-5 1-1 0-2 1-3 2-3 0-2 2-2 1 3-1 3 1 1 0 3 1 3 0 3-1 2 1 5 3-2 1 2 1 2-1 3 0 5 0 3 1 1 0 5-2 3 1 4 3 3 2 2 3 3-2 1 2 4-1 6 2-1 1 2 1-1-1 7 1 3 2 2 1 5-1 4-1 4-2 3 0 5-3 5-2 2-4 5-1 3-3 4-5 5-5 3-4 4-2 3-5 5-3 2-3 4-3 4-1 2-4 1-4 1-5 2-3 2-4 2-2-2-2-1 3-3-3 1-6 4-3-2-2 0-2-1-2-1-1-4 2-4 0-2 0-2-4-1 3-3 1-4-4 4-4 1 4-3 2-3 3-3 2-4-6 5-3 2-4 4-2-2 1-3 0-4-1-2 1-1-3-4-3 0-3-2-8 0-6 2-5 2z",
  AZ: "M981 148l1 0 3 3 2 0 0-1 2-2 3 3 3 3 2 1 1 1-3 0 0 4 0 2-1 1 0 3-4-2 1-3-1-2-2 1-3 4-1-4-2-1-2-1 0-2-2-2 1-1-2-1-1-1 0-1 4 1 2 1 0-1-2-3zM983 164l-3-1-2-2-1-2 1 0 1 1 2 0 0 1z",
  BA: "M872 144l-4-2-1-2-2-1-2-2-1-2-2-2 1-2 1 1 1-1 2 0 3 1 3 0 1 1 2 0-1 2 2 2 0 2-1 0-1 1-1 1z",
  BD: "M1197 256l1 4-2-1 2 5-2-3-1-3-1-3-3-3-4 0 1 2-1 3-2-1 0 1-2-1-1 0-2-5-2-4-1-4-3-1 1-2 2-2-4-3 1-4 4 2 2 1 1 3 4 1 4 0 3 1-1 5-2 0 0 4 3 2 0-3 1 0z",
  BE: "M822 104l0 3-1 0 0 3-3-2-2 0-3-2-2-2-1 0-1-1 3-1 3 0 3-1 2 2z",
  BF: "M776 324l0-3 1-3 0-2 4-5 0-4 1-1 3 1 1-2 1-1 3-3 1-2 4-2 3-1 1 1 3 0-1 3 1 3 2 4 0 3 6 1-1 4 0 2-3 0-1 3-1 1-4-1-2 0-1 1-2-1-8 1 0 3 1 5-3-2-3 0-1 2-2-2-1-1z",
  BG: "M887 136l1 2 2-1 3 1 5 0 2-1 4-1 3 2 3 0-2 2-1 4 2 3-4-1-3 2 0 2-4 1-3-2-2 1-3 0-1-3-2-2 0-1 0-2 2-1-2-2-1-2z",
  BI: "M935 401l1 2 1 1 0 2-2 1-1 4-2 2-2 0 0-7-1-3 3 1 1-4z",
  BJ: "M812 349l-4 0-1-4 0-13-1-2 0-3-1-2-2-1 1-3 1-1 1-3 3 0 0-2 2-2 2 0 3 4 0 2 1 3-1 2 0 2-2 4-1 2-1 3 0 4z",
  BN: "M1312 354l0 2 0 4-2 0-1 2-2-3 1-2z",
  BO: "M494 451l3 1 2 0 1-2 4-2 2-3 6-1 0 5 0 2 0 4 5 5 5 1 2 3 3 1 2 1 3 0 3 2 0 4 1 1 1 3-2 0 3 7 8 0 0 3 1 3 2 1 2 4-1 5 0 2 0 3-1 2 0-2-5-3-4 0-7 1-1 6 0 3-1 7 0-2-5 0-1 5-3-4-6-2-3 5-3 1-3-8-3-6 0-6-2-2-2-5-2-3 2-7-3-5 1-2-1-2 1-3 0-5 0-4 0-2z",
  BR: "M582 582l-2-3 2-3-3-3-4-3-5-4-2 0-5-4-2 1 4-8 4-5 2-3 3-3-1-4-2-4-2 1 0-3 0-3 0-3-2-1-1 1-2-1-1-2-1-5-1-2-3-1-2 1-4-1-1-8-2-3 1-2 0-3 0-2 1-5-2-4-2-1-1-3 0-3-8 0-3-7 2 0-1-3-1-1 0-4-3-2-3 0-2-1-3-1-2-3-5-1-5-5 0-4 0-2 0-5-6 1-2 3-4 2-1 2-2 0-3-1-3 2-2-1 0-9-3 3-4 0-2-3-3 0 0-3-2-4-2-5 1-1 0-3 2-1 0-3 1-3 0-2 5-4 3-2 1 0 4 0 1-17 1-2-1-4-2-2 0-4 2-1 1 1 0-3-2 0 0-4 8 0 2-2 1 2 1 3 1 0 2 3 4-1 1-1 3-2 2-1 0-2 4-2-1-1-3-1-1-4 0-4-2-1 1-1 3 1 4 2 1-2 3-1 5-2 2-2 0-2 2 0 1 1-1 3 2 1 1 2-2 3 0 5 1 3 0 2 3 3 2 1 0-2 2 0 2-1 1-2 3 1 1 0 2 0 1-1-1-1 0-2 2 1 2-1 3 1 2 2 1-2 1 0 1 2 2-1 2-2 1-4 3-6 1 0 1 3 3 11 2 1 0 4-3 5 1 2 8 1 0 6 4-4 5 2 8 3 2 4-1 3 5-2 9 4 6-1 7 5 6 7 3 2 4 0 2 2 1 7 1 4-1 10-2 4-6 8-3 7-3 5-1 0-1 4 1 11 0 9 0 4-2 2 0 8-3 8-1 6-3 2 0 4-5 0-7 2-2 2-5 2-4 5-3 5 0 4 1 4 0 5 0 3-3 3-3 10-3 4-2 3-1 5z",
  BS: "M467 229l2-1 3 1 0 1-5 1zM473 227l2 3-1 4-1-1 1-3-2-2zM468 238l2 0 0 5 0 3-2 0 0-3-1-2z",
  BT: "M1185 223l2 2 1 4-4 0-3-1-3 1-4-2-1-1 2-4 2-2 3 2 3 0z",
  BW: "M926 517l-6 4-4 4-2 4-1 2-3 1-1 2 0 2-3 1-4 0-1-2-2 0-2 1-2 3-2 2-2 2-3 1-1-2 1-4-2-5-2-1 1-17 5 0 1-21 3 0 7-2 1 3 3-3 1 0 3-1 1 0 1 5 1 1 1 3 5 7 1 0 0 3 1 3 4 1z",
  BY: "M898 80l4 1 0 1 2 0 4 1 1 2-1 1 3 3 2 1 0 1 2 0 1 2-1 1-3-1 0 1 1 1 1 3-3 1 0 1 0 2-2-1-3 1-1-1-1 0-2 0-3 0-4-2-4 0-2 0-2 1-2 1 0-2-2-3 2 0 0-2-1-2-1-2 4 0 3-2 1-2 2-1-1-2 2-1z",
  BZ: "M413 280l1-1 0 1 3-4 0 1 1 0 0 2-1 2 0 1-1 2 0 1-1 3-1 1-1 1-1 2-1 0 1-7z",
  CA: "M346 113l-4-5-1-2-5-2 1-4 3-3-2-2 2-3-1-4 2-2 4-2 2-3-3-2 2-5 1-3-2-2 0-2 1-2-5 2-6 2 0-3 0-1-2-2-4 0 27-21 18-12 4 1 3 1 3 1 4-2 5-1 4 1 6-2 6 0 1 1 3-1 3-1 1 0 2 3 6-2-2 2 4 0 3-1 3 0 3 1 6 1 3 1 3 0 3 1-7 2 5 1 9-1 3 0 1 2 6-2-2-1 3-2 4 0 3 0 1 1 2 2 3-1 4 2 6-1 4 0 2-2 3 0 4 1-3 3 4-3 3 0 4-3-1-2-3-1 4-3 6-2 3 0 2 1 1 4-5 1 6 1-3 3 6-2 2 2-3 2 1 2 5-2 5-3 3-3 4 0 4 0 3 2-1 1-4 2 1 2-2 1-8 3-5 0-2-1-3 2-5 3-2 2-6 2-5 0-4 2-2 2-4 1-7 3-7 4-3 3-4 5 4 0-1 4-1 3 6 0 5 1 2 2 1 2 4 1 2 2 6 0 4 1-3 3-2 5 0 5 3 4 4-1 4-5 2-7-1-2 7-2 5-3 4-3 1-3 0-4-2-3 7-4 1-3 3-6 2-1 5 1 4 0 3-1 2 1 3 3 0 1 6 0-3 4-1 5 2 0 2 3 6-3 5-4 4-2 0 4 2 5 1 5-2 3 3 2 2 2 5 2 2 1 0 4 2 0 1 2-1 5-4 2-3 1-7 2-6 4-6 1-8-1-5 0-4 0-4 3-6 2-8 7-6 4 3-1 9-6 9-4 6 0 2 2-4 3-1 5 0 4 4 2 6 0 6-6-1 4 2 1-6 4-9 3-5 2-5 3-3 0 1-4 8-5-6 1-4 0-2-3 3-6-1-2-3 1-1-1-4 4-3 3-2 3-2 0-1 1-1 1-7 0-6 0-2 1-6 3 0 1-2 2-4 0-4 0-2 1 0 1 0 1 0 1-6 2-5 1-5 3-1 0-1-1 0-1 2-2 3-3 2-3 1-4 1-5-2-2 0-1 0-1-1 0 0-1-1 0-1 0 1-1-1 0 0-1-2-2-2-2-3-1-2-2-4 1-2 0-4-1-3 1-3-2-3-1-2 0-1-1 1-2-2 0-1 2-7 0-13 0-12 0-12 0-11 0-11 0-11 0-3 0-11 0zM526 55l3-2 5 0-1 1-5 2-2 0zM566 21l-2-1 1-1 2 0 6 0 4 2-3 0-3 0-4 0zM537 56l2-1 1 0 0 1-2 2-2 0 0-1zM532 16l-3 1-4 0-3-1 3-1 5-1 2 1zM537 10l-1 0-5 0 0-1 5 0 2 1zM532 8l3 0-2 1-5 0-1 0-1-1 1-1 4 1zM546 17l-4 0-7-1 0-1 1-1-2-1-5-1-3 0 2-1 6 0 2 1 6 0 2 0-2 1 3 1 1 0 4 0 4 1 5-1 6 0 4 0 2 1 0 1-2 1-5 0-3 0-9 0zM490 9l4 0-2 1-6 0-3 0 3-1zM493 8l3 0-4 0-5 0 1 0 3 0zM598 102l-3 3-3 4 2-2 3 1-2 2 3 1 2-1 3 1-2 4 2-1 0 3 0 3-3 4-1 0-3-1 2-4-6 4-2 0 3-3-3-1-4 0-7 0 0-1 2-2-1-1 4-3 7-7 3-3 4-2 2 1zM534 45l2 2 3 1-1 1 2 0 2 1-4 1-4 0-1-2-4 2-7 2 1-2-5 0 5-2 2-3 4-3 2 0-1 2 2-1zM568 23l4-2 5 2 3 1 0 1 6 0 1 2 7 1 1 1 1 3-6 1 5 2 5 1 2 3 5 0-2 3-8 4-3-2-3-3-4 0-2 2 2 2 3 2 1 1 0 4-3 2-3-1-7-3 3 3 2 3 0 1-8-1-6-3-3-1 2-2-3-1-4-2 0 1-10 0-2-1 4-2 6 0 7-1 0-1 2-2 7-3 0-2-1-1-3-1-6-1 3-1-2-2-2 0-2-1-2 1-6 0-10-1-6 0-4-1-2-1 5-1-5 0 2-3 5-3 4-1 8 0-4 1 1 2 5-2 8-1 3 3-2 1zM527 18l6 0 5 1-7 2-4 0-5 2-4 0 1-2 2-1 2-1zM452 13l7-2 8-1 4 0 4 0-2 1-4 1-2 0-7 1-5 1zM330 90l4-1-6 5 0 4-2 0 0-2 1-2-1-2 1-2 2-1zM509 7l5 0 7 1 1 1-4 0-4-1-6 0 3 0-3-1zM342 115l-2 1-5-3 0-1-2-2 1-1-3-1 0-3 2-1 2 1 2 1 3 1 0 1 0 2 2 2zM450 17l3 1 8 0 1 0 2 2-4 0-10 2-6 2-2 1-10 2 0-2-4-1 3-1 4-2 5-2 0-2zM494 14l3-1 2 0 0 2-4 1-10 0-8 1-5 0 1-1 7-1-13 1-4-1 7-2 4-1 7 1 3 1 5 1-1-3 3 0 3 0 0 1zM489 21l2 1-1 2-2 2 4 2 4 1-2 2-5 0 0 1-2 1-5 0-4-1-4 0-7 1-8 1-6 0 0-2-3 0-3 0-1-3 2 0 6 0 4 0 4-1-5 0-6 0-5 0 0-1 9-2-5 1-4-1 5-2 3-1 10-2 3 0-3 2 7-1 3 1 5-1 1 1-1 2 3-1 2-2 3-1zM506 22l-2-2 5-1 3 0 6 0 0 1-5 1 4 1-4 2-6 2-2-1-1-1-5-2 1-1zM490 19l4 0 2 1-5 1-2-1zM522 12l1 1-1 1-3 2-5 0-3 0 2-2-5 0 2-1 3 0 5-1zM538 4l2 0 3 0-1 0 7-1 2 1 5 1 4 0 1 1 2 1-4 0-7 2-5 0-5-1-2 0 1-1 2 0-5 0-2-1-1-1zM552 3l5-1 3 0 5 0 5 0 3 0 3 0 2-1 4 0 5 0 8 0 2 0 8 0 5 0 6 0 7 0 6 0 4 1-7 1-7 0-3 0 6 0-7 1-5 0-5 2-6 0-2 0-9 1 4 0-3 0 2 1-3 1-5 0-2 1-5 1 5 0 0 1-9 1-7-1-9 1-4-1-5 0 1-1 6 0 0-2 2 0 6 1-2-1-4-1 3 0 5-1 1 0-3-1 0-1 7 0 2 0 5 0-6 0-9 0-5-1-1-1zM567 37l-3 1-3 1 0-2 3-2 3 0 2 1-1 1zM508 31l1 1-3 1-3-1-3 1-3-2 4-1 3-1 3 1 1 0zM563 108l2 0 4 1 3 2 0 1-2 0-4-1zM560 122l0 2 3 1 3 0-2 2-2 0-4-2 0-2z",
  CD: "M930 413l1 6-1 3 1 3 3 3 2 8-2-1-6 1-1 1-1 4 1 2-1 8-1 5 1 2 3 2 1-1 0 6-3 0-2-3-1-3-4-1 0-3-3 2-4-1-1-2-3-1-2 0 0-2-2 0-2 0-2 1-2 0-1 0 0-7-1-2-1-4 1-3-1-3 0-3-5 0 0-2-2 0 0 1-3 0-1 3-1 2-2-1-2 1-3 0-1-3-1-2-2-3-1-5-13 0-1 1-2 0-1 1-1-2 1-1 0-2 1-2 2-1 1 0 1-2 3 0 0 2 2 1 2-4 3-3 1-2 0-5 2-5 2-4 3-2 0-2 0-3 1-2 0-3 1-5 0-4 2-3 0-4 0-4 2-3 2-2 4 2 3 2 3 1 3 1 2-4 2 1 5-3 2 1 1 0 1-2 2 0 3 0 3 0 1 0 3 5 2 0 1-1 2 1 3-1 1 2 4 4 0 7 1 1-1 2-2 2-1 3-1 3 0 4-2 3 0 4-1 2 0 3-1 1 0 3 1 3z",
  CF: "M921 355l-1 0-3 0-3 0-2 0-1 2-1 0-2-1-5 3-2-1-2 4-3-1-3-1-3-2-4-2-2 2-2 3 0 4-3 0-3-1-3 3-2 6 0-2-1-3-2-2-1-3-1-2-2-3 1-2-1-2 0-5 1-1 3-6 3-1 1-1 1 0 1 1 5-2 2-2 3-2-1-3 1 0 5 0 4-2 3-7 2-2 3-1 0 2 3 4 0 2-1 3 1 2 1 1 4 3 2 2 0 2 3 3 2 3 1 4 4 2z",
  CG: "M882 365l0 4-2 3 0 4-1 5 0 3-1 2 0 3 0 2-3 2-2 4-2 5 0 5-1 2-3 3-2 4-2-1 0-2-3 0-1 2-1 0-2-2-1 1-2 2-4-6 4-3-2-4 1-2 3-1 1-2 2 3 4 0 2-3 0-4 0-5-2-3 1-7-1-1-3 0-1-3 0-2 6 0 3 1 4 2 0-3 2-6 3-3 3 1z",
  CH: "M836 120l0 2 1 1 2 0 0 2-2 0-2 0-1 2-2 0-1-1-2 2-1 0-2-1-2-2-1 1 0-3 2-2 0-1 2 0 1-1 3 0 1-1z",
  CI: "M765 325l1 1 4 0 1-2 2-1 0 3 1-1 2-1 2 2 1 1 2 2 1-2 3 0 3 2 1 8-2 5-1 7 2 5-1 2-2 0-3-1-3 0-5 1-3 2-4 2-1 0 0-5 1-1-1-2-1-3-2 0-1-2 1-2-1-3 1-2 1-2-1-2 1 0 1-1-1-5-1-2 1-2z",
  CL: "M554 676l5 10 4 0 2 0-1 2-2 2-2-1-2 0-3-1-4-1-6-2-5-3-7-5 3 1 7 3 5 2 1-2 0-3 2-2zM498 491l2 3 2 5 2 2 0 6 3 6 3 8 3-1 1 2-1 6-4 3 2 9 0 2 1 2-2 4-1 5-1 5 2 5-1 6 4 9 1 1 2 5-1 6 1 4-2 4 2 4 3 6-2 1 0 5 1 5 3 7-1 1 3 5 3 2-1 2 2 1 1 2-1 1 2 3 1 7 0 4 1 2 0 3-2 2 3 5 2 2 2 0 2 3 3 3 9 0 3 1-3 0-1 1-2 2 1 4-1 0-5-2-6-3-6-2-2-3 0-3-4-3-4-8-1-4 3-4-7-2 2-4-2-8 5 2-2-11-3-1 1 6-3-1-1-7-2-9 0-4-3-5-2-6 2 0 0-9 0-8-1-8-3-9 1-4-3-7 1-7-1-11-1-12-1-12-2-10-2-8 2-2z",
  CM: "M864 309l1 4 1 4 0 4 2 6-2-1-1 1-2-1-1 3 2 4 2 1 1 2 1 4 0 2-3 6-1 1 0 5 1 2-1 2 2 3 1 2 1 3 2 2 1 3 0 2 0 3-4-2-3-1-6 0 0-1-3 1-3-1-2 1-7-1 0-4-1-4-2-1-1-3-1-1 0-1 1-5 2-5 1 0 3-4 1 0 3 2 3-2 0-2 1-2 1-3 2-3 1-4 1-1 1-4 1-3 3-5 1-2 0-1-2-2 0-2z",
  CN: "M1275 278l-4-2-1-5 1-2 4-2 3 0 1 2-1 3 0 3zM1111 145l-1-3 2-1-7-9 6-2 2-1-2-8 9 1 1-2-3-5 3 0 1-3 1-1 3 4 5 2 6 2 5 4 1 5 3 3 5 0 5 1 6 3 3 1 4 4 4 3 4 0 9 1 4 0 5 0 7 3 5 0 2 2 3-3 6-1 5-1 4-1 1-3 2-2-2-1-2-2 0-4 2 1 5 1 2-3 4-2 1-3 2-1 5-1 3 1-1-2-5-3-5-2-1 2-4-1-2 1-2-2-1-5-1-4 6 2 3-3-2-2 0-5 0-1-2-3-3-1 1-2 4-1 5 0 6 1 5 2 6 5 3 2 4 2 5 5 7 2 8 3 5 4 5 0 2-2 5-1 1 4 0 2 3 5 1 5-5-1-2 2 4 4 4 6-2 0 2 3-5-3 0 3-4 2 2 3-3 0-3-2-1 4-2 2-1 4-5 1-2 3-3 1 1-2-2-2 1-4-4-3-2 2-3 4 0 3-4 0-1 3 4 3 4 1 2 3 4 1 2-4 5 2 2 1 2 2-4 2-1 3-2 2-1 4 6 3 4 5 5 5 5 5 1 4-2 1 3 3 3 2 1 4 1 5-2 0-1 6-1 8-2 7-4 5-4 5-5 0-2 3-2-2-2 3-5 3-4 1 0 6-2 0-2-4 0-2-6-2-2 1-5-2-2-2-1-3-4-1-2-3-3 3-4 1-4 0-2 1-2 1 3 7-3 0 0-2-1-2-3 2-2-1-4-3 0-4-3-1-2-6-4 1-1-6 2-5-1-5-1-4-3-2-2-3-2 1-5-1 1-3-4-3-2 2-4-1-3 3-3 5-3 0-2-1-3 0-3-2-2 2-2 4-1-4-2 1-5-1-5-1-5-3-3-1-2-2-3-1-5-4-4-1-1 1-7-4-5-3-3-6 3 0 0-3-3-2-1-5-6-6-8-2-2-4-4-3-1-1-2-3 0-2-3-2-1 1-3-5 1-1-1-1 3-3 2-1 5 1 0-3 5-1 0-2 5-3z",
  CO: "M503 379l-1 0-1-3-1-2-2 2-8 0 0 4 2 0 0 3-1-1-2 1 0 4 2 2 1 4-1 2-1 17-2-3-2 0 3-7-4-2-2 0-2-1-2 2-4-1-2-6-2-2-2-3-3-3-1 1-2-1-2-2-1 1-4-1-1-3-1 0-4-3-1-2 2 0 0-3 1-3 2 0 2-4 2-3-2-1 1-4-1-5 1-2 0-5-2-3 1-3 1 0 1-1 0-4 0-1 2 1 4-5 2 0 0-2 1-5 3-3 3 0 0-1 4 0 4-3 1-1 3-3 1 0 1 2-1 2-3 1-1 3-2 2-1 2-1 4-2 3 3 1 0 3 1 1 0 2-1 3 0 1 1 0 1 2 6 0 3 1 3 5 1-1 4 0 2 0 2 1-1 3-1 2-1 4 1 4 1 2 0 1-2 3 1 2 2 2z",
  CR: "M436 329l-2 1 0 2 1 1-1 1 0 1-1 1 0 1-2-1-1-2 1-1 0-1-2-1-1-2-2 0 0-2-1-1 0 2-1 1-1-2-1 0 0-1 0-2 1-2-2-1 2-1 0-1 3 2 1-1 1 1 1 1 1 0 2-1 0 3 2 2z",
  CS: "M871 127l3-1 2 0 3 2 0 2 3 1 0 2 3 2 1-2 1 1-1 1 1 1-1 1 1 2 2 2-2 1 0 2 0 1-2 0-1 1 0-1 0-1-1-1-1-1-1-1-1 0-1 1-1 1 1-1-2-1-1 0-1-1-1-1 1 0 0-2-2-2 1-2-2 0 2-2-2-2z",
  CU: "M449 249l3 1 4 0 3 2 1 2 5-1 1 2 3 3 2 3 1 0 3 1-1 1 3 1 3 2-1 1-3 1-2 0-3 0-7 1 4-4-2-1-2-1-2-1 0-4-2 1-4-2-1-1-6-1-1-1 2-2-4 0-4 3-2 0-1 2-2 0-1 0 2-2 1-2 3-1 2-2 3 0z",
  CY: "M933 183l0-1 3 0 4-2-3 2 1 1-1 0 0 1-1-1 0 1 0-1-1 0-1 0zM933 183l1 0 1 0 1 0 0 1 0-1 1 1 0-1 1 0 0 1-4 2-2-1-1-2z",
  CZ: "M855 103l1 1 3 1 0 1 2 1 1-1 2 0 1 2 2 0 2 2-1 0 0 1-1 0 0 1-1 1-1 1-2-1 0 2-2-1-2 0-3-2-1 1-2 2-3-2-2-2-2-1 0-2-1-1 2-1 2-1 2-1 1-1 1 0z",
  DD: "M850 91l1 2-1 1 2 2 1 2 0 2 2 3-2 0-1 0-1 1-2 1-2 1-2 1 1 1 0 2 2 1 2 2-1 2-1 1 1 3-1 1-1-1-2 0-2 1-4-1 0 2-2-2-1 1-4-2-1 1-3 0 0-3 2-3-5-1-2-2 0-2-1-1 0-3 0-5 2 0 1-1 0-4 0-2 0-1 3 0 1 1 2-2-1-2 0-2 3 0 2-1 0 2 4 1 0 2 3-1 2-1 4 1z",
  DJ: "M986 311l2 1 1-2 1 2 0 3-2 1 2 2-2 3-1-1-1 0-2 0 0-2-1-1 2-3z",
  DK: "M835 85l-2 1-3 0-2-3 0-4 1-1 0-2 3 0 2-1 2-1 0 2-1 1 1 1 2 1-1 2-1-1-2 3zM843 81l1 2-1 3-4-2-1-2z",
  DO: "M489 279l0-2-1-1 2-1 0-2 0-4 1-1 3 0 3 2 1 0 0 2 3 0-1 1 2 1 2 2-2 2-2-1-2 0-1 0-1 1-2 0 0-1-2 1-2 4-1-1z",
  DZ: "M763 225l1-1 0-7 7-4 4-1 3-1 2-3 5-2 0-4 2-1 2-2 6-1 0-2-1-1-1-6 0-3-2-3 4-3 4-1 3-2 4-2 7-1 6 0 2 0 4-2 4 0 2 2 3-1-1 3 1 5-1 4-2 3 0 5 4 3 0 1 2 2 2 10 2 5 0 3 0 4 0 3 0 3 0 3-2 3 3 4 0 2 2 4 2-2 3 3 2 4-14 11-12 11-7 3-4 0 0-4-2 0-3-2-1-3-15-12-14-13z",
  EC: "M465 387l1 5-2 3-4 7-6 2-2 5-1 4-2 3-2-3-2-1-2 1 0-3 1-1-1-2 3-5-1-3-2 3-3-2 1-2-1-6 2 0 1-4 1-4 0-2 3-2 3-2 4 3 1 0 1 3 4 1 1-1 2 2z",
  EE: "M894 67l1 0-2 3 2 4-1 1-3 0-3-2-2 0-3 1 0-3-1 1-3-2 0-2 4-1 4-1 4 1z",
  EG: "M958 256l-17 0-17 0-17 0-1-21-2-20-1-4 0-4 0-2 1-3 5 0 4 2 5 1 2 1 3-2 1-1 4-1 3 1 1 3 1-2 3 1 4 1 2-2 3 8 0 2 0 2-1 4-1 3-1 1-1-2-2-2-4-8-1 0 3 6 3 6 4 9 2 3 2 3 4 6-1 1 1 4 5 5z",
  EH: "M764 224l-1 1 0 9-14 0 0 14-4 1-1 3 0 8-16 0-1 2 0-3 10 0 0-2 2-3 2-8 6-6 2-7 1 0 2-5 4 0 1 0 2 0 1-1 3 0 0-3z",
  ER: "M959 300l0-2 1-9 0-4 2-1 3-1 2-4 3 7 1 5 3 3 6 6 3 3 2 4 2 2 2 1-1 2-2-1-2-2-2-3-2-2-1-2-4-2-3 0-1-2-2 2-3-3-1 5z",
  ES: "M770 172l0-1 1-2 1-2-1-1 1-4-2-3 2 0 0-3 1 0 0-4 2-2-1-2-2-1-1 1-2 0-1-2-2 0-1 2 0-4-1-2 5-4 5 1 5 0 4 1 3 0 7 0 1 2 7 2 2-1 4 2 5 0 0 3-4 3-5 1 0 2-3 3-1 4 1 3-2 2-1 4-3 1-3 4-5 0-4 0-2 2-2 2-2-1-1-2-1-3z",
  ET: "M1011 338l-12 18-5 0-4 5-3 0-1 2-3 0-2-2-4 2-1 3-3-1-1-1-1 1-2 0-5-5-4 0-1-2 0-4-3-1-2-6-2-2-1-2-2-3-3 0 1-4 3 0 0-2 0-5 1-6 2-2 0-2 2-5 3-3 1-6 0-5 6 2 1-5 3 3 2-2 1 2 3 0 4 2 1 2 2 2 2 3 2 2-1 3-2 3 1 1 0 2 2 0 1 0 1 1 0 2 1 3 2 3 2 2 15 7z",
  FI: "M887 32l0 2 6 3-2 2 4 4-1 3 4 3-1 2 5 2 0 2-3 3-6 5-5 0-6 1-5 1-3-2-3-1 0-4-2-4 1-2 2-2 7-4 2-1-1-1-5-2-1-1-1-5-6-2-4-2 1-1 4 2 4 0 4 0 2-1 1-2 4-1 5 1z",
  FJ: "M1574 490l1-1 1 2-2 3-3 1-2-1 1-3 2-2zM15 482l1-1 0 3 0 1zM1584 485l-3 1-4 1 1-2 2-1 2-1 3-1z",
  FK: "M579 673l3-3 4 1 1-2 4 3 0 1-5 1-2-1-2 2z",
  FR: "M571 361l-3 6-1 4-2 2-2 1-1-2-1 0-1 2-2-2 1-2 0-3 1-3-1-3-1-4 3-5 1 0 4 2 4 5zM823 110l2 2 5 1-2 3 0 3-1 1-2 0 0 1-2 2 0 3 1-1 2 2 0 1 1 2-1 2 1 4 2 0 0 2-4 3-7-1-6 2 0 3-5 0-4-2-2 1-7-2-1-2 2-3 0-10-3-5-3-3-6-1 0-4 5-1 6 1-1-5 3 2 9-4 1-3 3-1 1 1 1 0 2 2 3 2 2 0 3 2 1 1zM834 144l2-2 1 4-1 4-2-1-1-3z",
  GA: "M850 373l2-1 3 1 3-1 0 1 0 2 1 3 3 0 1 1-1 7 2 3 0 5 0 4-2 3-4 0-2-3-1 2-3 1-1 2 2 4-4 3-4-6-3-5-3-6 0-2 1-2 1-4 1-5 2 0 6 0z",
  GB: "M778 90l-3-1-2 0 1-2-1-2 3 0 4 2zM789 92l1-2-3-3-4-1-1-1 2-2-2-1-2 2 0-4-1-2 1-5 3-3 3 0 4 0-4 4 4 0 3 0-1 3-3 4 4 0 0 1 3 5 2 1 3 5 1 2 4 0 0 3-2 2 1 2-3 2-5 0-6 2-2-1-2 2-4-1-2 2-2-1 5-5 4-1-6 0-1-2 4-2-2-2 1-3z",
  GE: "M954 140l0-1 4 1 5 1 6 2 1 1 2-1 4 1 2 3 3 1-1 0 2 3 0 1-2-1-4-1 0 1-6 1-4-3-4 0 0-2-2-3-2-2-2-1z",
  GH: "M800 320l0 2 2 3 0 5 0 4 1 2-1 6 1 3 1 4 1 2-7 3-3 2-4 2-4-2 1-2-2-5 1-7 2-5-1-8-1-5 0-3 8-1 2 1 1-1z",
  GL: "M674 2l9-1 10 0 4-1 9 0 21 1 17 0-5 1-11 0-14 0 1 0 10 0 8 1 5-1 2 1-3 1 7-1 13 0 8 0 2 0-11 2-2 0-9 0 6 0-3 2-3 1 0 2 3 1-4 0-5 1 5 1 0 2-3 0 3 2-6 1 3 1-1 1-5 0-4 0 4 2-1 1-5-1-2 1 4 0 3 2 1 2-6 1-2-1-3-2 1 2-4 2 8 0 4 0-9 3-9 2-9 1-4 0-3 1-6 4-7 2-3 0-4 1-5 1-4 2-1 3-2 2-6 3 0 3-3 3-3 4-5 0-4-3-6 0-2-2-1-4-4-4 0-3 1-3-3-3 3-3-2-1 5-4 6-1 2-1 1-2-4 1-1 0-3 1-4-1 1-3 3-1 2 0 6 1-4-2-2-1-3 0-2-1 4-2-1-1-1-2-2-3-3-1 1 0-7-2-6 0-7 0-7 0-3 0-4-2 8 0 6-1-12 0-5-1 1-1 11-1 11 0 2-1-7-1 3 0 10-1 4-1-1 0 7-1 9 0 8 0 2 1 8-1 6 0 4 0 5 1-6-1z",
  GM: "M727 305l5 0 1-1 1-1 2 2 1 0 1-1 1 2-2 1-2 0-1-1-2 1-1 0-1 1-4 0z",
  GN: "M740 311l2 0 3 2 1-1 3 0 1 2 1-1 1 1 1 1 2 1 2-2 1-1 1 0 1 0 1 1 0 2 2 2-1 2 0 2 1-1 1 1-1 1 2 2-1 1-1 2 1 2 1 5-1 1-1 0 1 2-1 2-2 0-1 2-1 0-1-1 1-2-2-4-1 1-1 0-1 0 0-2-1-1 0-2-1-3-1-2-4 0-1 1-1 0-1 2 0 1-3 3-1-4-2-2-1-1-1-1-1-2 0-2-2-1 2-3 2 0 1-1 1 0 1 0-1-2 1-1z",
  GQ: "M843 372l7 1 0 7-6 0-2 0-1-1z",
  GR: "M906 182l0 2-6 0 0-1-5-1 1-2 2 2 3-1 3 1 0 1zM890 150l3 0 2-1 3 2 4-1 0-2 2 1-1 3-1 1-2 0-2-1-5 2 3 3-2 0-2 0-2-2-1 1 1 3 2 2-1 2 3 2 2 2 0 2-4-1 2 3-3 0 2 5-3 0-3-2-2-4-1-4-2-2-2-3 0-2 1-2 0-2 1-1 0-1 3-1 1-1 2 0 1 0z",
  GT: "M396 300l1-2 1-1-1-2 3-4 6 0 0-2-1-1 0-1-1-1-2-2 2 0 1-4 4 0 4 0-1 5-1 7 1 0 1 1 1-1 1 1-2 2-3 1 0 2 0 1-1 1-1 1-1 1-2 1 0 1-2-1-3 0-2-1z",
  GW: "M727 312l2-1 2 1 1-1 8 0 0 2-1 1 1 2-1 0-1 0-1 1-2 0-2 3-2-2-2-1-1-1 0-1-1-1z",
  GY: "M549 375l-1 0-3-1-1 2-2 1-2 0 0 2-2-1-3-3 0-2-1-3 0-5 2-3-1-2-2-1 1-3-1-1-2 0-3-5 1-1 0-3 3-1 1-1-1-2 0-2 4-4 3 2 2 4 0 3 2 0 2 3 2 2-1 6-3 1 0 2-1 3 2 4 2 0 0 4z",
  HN: "M437 297l-2 0-1 1-1 0-1 0-1 1-1 0-1-1-1 2-1-1 0 2-2 1 0 1-1 1-1-1-1 1-1 0-1 0 0 3-1 0-1 2-1 0-1-2-1-1 1-2-1-1-1 0-2 1 0-1-1-1-1-1-1-1 1-1 0-1 0-2 3-1 2-2 2-1 1 0 1 0 2 0 2 0 1 0 1-1 1 0 1 1 1 0 1-1 2 1 1 0 1 1 1 1 2 1z",
  HR: "M862 125l2 0 3 2 3 1 1-1 1 2 2 2-2 2-1-1-3 0-3-1-2 0-1 1-1-1-1 2 2 2 1 2 2 2 2 1 1 2 4 2-1 1-3-2-3-2-3-2-4-3 1-1-2-2 0-1-3-1-1 2-1-2 0-1 0-1 3 1 0-1 2 1 1 0 0-2 1 0 1-2z",
  HT: "M490 269l0 4 0 2-2 1 1 1 0 2-3-1-2 0-3 0-2 1-2-2 1-2 4 1 3 1 2-2-2-2 0-2-2-1 1-2 3 0z",
  HU: "M882 115l2 2 1 1-2 1-2 3-2 3-3 1-2 0-3 1-1 1-3-1-3-2-2 0 0-2-1 0 1-3-1-1 2 0 0-2 2 1 2 1 3-1 0-1 1 0 2-1 1 0 1 0 1-1 1-1 4 2z",
  ID: "M1426 402l-1 19-2 20-3-5-5-1-1 1-6 0 3-4 3-2-1-7-1-5-9-5-3 0-7-6-1 3-2 1-1-2 0-3-3-3 5-2 3 0 0-2-7 0-1-3-4-1-2-3 6-2 2-2 7 3 1 2 1 10 4 3 4-6 6-4 4 0 3 2 3 3zM1352 439l0 1 0 2-3 5-4 1-1-1 1-2 2-3zM1394 427l0-4 1-2 1-2 1 1 0 3zM1323 361l-2 6 3 5 0 3 5 6-6 0-1 5 0 5-4 4 0 6-3 9 0-2-5 3-2-4-3 0-2-2-5 2-2-3-3 0-4 0 0-8-2-2-2-5-1-5 1-6 2-4 1 4 3 4 3-2 3 1 2-3 2-1 5 2 3-1 2-9 2-2 1-7 5 0zM1375 403l4 2 2 4-4-2-4-1-2 1-3-1 1-3zM1363 409l-3-1-1-3 5 0 1 2zM1368 373l1 3 2 1 1 2 0 6-3-1 0 4 1 3-1 1-2-4-1-8 1-5zM1346 381l5 0 5-5 0 2-3 6-3 1-5-1-7 0-4 1-1 4 4 6 3-3 8-2 0 3-2-1-2 3-4 3 4 7-1 2 3 7 0 4-2 2-2-2 3-5-5 2-1-1 1-3-3-3 0-6-3 2 0 7 0 8-3 1-2-2 2-5 0-6-2 0-2-4 2-4 1-5 2-9 1-2 4-5 4 2zM1330 447l-5-4 4-1 2 2 2 2-1 1zM1336 437l3 0 5-2-2 3-6 2-6-1 0-2 4-2zM1323 436l3 0 0 2-5 1-3 1-2 0 2-3 2 0 1-2zM1281 425l0 2 8 0 2-2 8 3 1 4 6 1 6 3-6 2-4-2-4 0-5 0-4-1-5-3-3 0-2 1-8-3 0-2-4-1 3-6 5 1 4 2zM1264 393l0 4 2 3 3 1 2 3-1 8-1 9-5 0-3-5-6-5-2-3-3-5-2-5-3-8-4-5-1-5-2-5-4-4-3-5-3-3-5-7 0-3 2 1 7 1 5 6 3 4 3 2 4 7 5 0 3 4 3 5 3 3-1 4 2 2z",
  IE: "M778 90l0 4-2 4-7 2-5 0 3-5-1-5 5-3 2-2 1 2-1 2 2 0z",
  IL: "M947 196l-1 2-2-1 0 4 1 0-1 1 0 1 2 0 0 2-1 9 0-2-3-8 1-2-1 0 1-2 0-5 1-1 1 0 0-1 2 0 0 2-1 1z",
  IN: "M1208 221l1 2-2 1 2 3-4-1-4 4 1 3-1 5 1 3-1 5-4-2 2 6-1 2 1 3-2 1-4-9-1 0 0 3-3-2 0-4 2 0 1-5-3-1-4 0-4-1-1-3-2-1-4-2-1 4 4 3-2 2-1 2 3 1 1 4 2 4 2 5 0 2-3 0-5 1 1 4-2 4-5 4-4 7-3 3-3 4 0 3-2 1-4 2-2 1 0 4 2 8 0 5-1 5 1 10-2 1-2 4 2 2-4 2-1 4-2 2-5-6-2-8-3-6-1-3-3-6-2-7-1-4-5-8-4-11-2-8-1-7-2-5-6 3-3 0-7-7 2-2-1-3-6-5 2-3 9 0-2-5-3-3-1-4-3-3 3-6 5 1 3-6 1-6 3-5-1-4 2-4-4-2-2-4-3-5 1-2 7 1 4-1 3-4 6 6 1 5 3 2 0 3-3 0 3 6 5 3 7 4-2 2 0 6 4 2 5 2 6 4 6 0 3 3 4 1 5 1 4 0 0-2-2-4 0-2 2-1 1 4 1 1 4 2 3-1 3 1 4 0-1-4-2-2 3 0 3-5 3-3 4 1 2-2 4 3-1 3z",
  IQ: "M961 199l-2-7 8-5 0-7-1-4 2-1 2-3 1-1 5 1 2 1 1-1 4 6 3 2 1 3-2 2 0 4 4 5 5 3 3 4 0 4 2 0 0 3 3 3-3 0-2 0-3 5-7-1-14-11-7-3z",
  IR: "M1002 211l-3-3 0-3-2 0 0-4-3-4-5-3-4-5 0-4 2-2-1-3-3-2-4-6-3-4 1-2-3-6 3-1 1 2 2 2 3 1 2 0 3-4 2-1 1 2-1 3 4 2 3 4 4 1 3 3 6 1 6-2 0-1 3-1 2-3 3 0 2-1 2 1 6 2 3 1 6 4 3 1 1 4 0 7 0 4 2 1-1 3 2 4 1 3 4 1 1 4-3 5 3 3 2 3 5 3 1 5 2 0 1 3-6 3 0 7-8-2-5-1-5-1-3-7-2-1-3 1-4 3-6-2-5-5-4-1-4-5-4-8-2 1-3-2z",
  IS: "M755 41l-1 2 3 2-5 3-9 2-3 1-4 0-9-2 3-1-6-2 6-1 0-1-7 0 3-3 5 0 4 2 5-2 4 1 5-2z",
  IT: "M839 123l3 0 0-1 4 0 1 1 5 2 0 2 1 2-3-1-3 2 0 3 0 1 1 2 4 3 2 4 5 4 3 0 1 1-1 1 4 2 3 2 3 2 1 1-1 2-2-2-4-1-1 3 3 2 0 3-2 0-2 5-1 0-1-1 1-3 1-1-2-3-1-3-2-1-1-2-3-1-2-2-3 0-3-3-4-3-2-3-2-5-2 0-3-2-2 1-2 2-1 0 0-2-2 0-1-4 1-2-1-2 0-1 2 1 1 0 2-2 1 1 2 0 1-2 2 0 2 0zM859 167l3-1-1 5 0 1 0 3-4-2-2-1-5-2 0-3 5 0zM834 153l2-2 3 4-1 7-2-1-1 2-2-1 0-7-1-3z",
  JM: "M464 276l3 1 2 1 0 2-3 0-1 1-3-1-2-2 1-1 2-1z",
  JO: "M946 198l1-2 4 2 8-6 2 7 0 1-8 3 5 5-2 1 0 2-3 1-1 2-2 1-4-1-1 0 1-9 0-2 1-2z",
  JP: "M1362 161l-1 6 4 5 1 4 2 3 0 4-4 2-6 1-3 6-4-2-2-4-7 1-3 3-5 0 6 4 2 9-1 2-3-2-2-5-3-1-4-4 3-2 1-3 2-3 1-4 8-1 5 1-2-10 4 3 3-5 1-2-2-7-4-6-1-3 4-1 7 7zM1355 137l1-2 5 6-5 1 1 5-9-3 2 5-4 0-4-5-1-4 4 0-5-7-2-4 9 5 4 2zM1341 192l1-3 2 0 1-2 3 1 2 2-1 3-2-1-2 1 1 3-4-2z",
  KE: "M974 414l-6-6-1-3-16-13 0-7 1-2 2-4 2-4-2-7-1-3-2-4 3-4 2-4 3 1 0 4 1 2 4 0 5 5 2 0 1-1 1 1 3 1 1-3 4-2 2 2 3 0-4 6 0 22 3 5-3 3-2 2-1 1-1 4-1 2-1 4z",
  KG: "M1075 146l0-3 3 0 7 1-1-3 2-1 6 3 2-1 6 0 6 1 3 1 2 1 0 1-5 3 0 2-5 1 0 3-5-1-2 1-3 3 1 1-1 1-7 1-5-2-5 1 0-3 4 1 1-2 3 0 4-3-5-3-3 1-3-2 2-3z",
  KH: "M1251 313l-2-7 2-5 5-1 5 1 4 2 1-4 4 3 2 3 0 8-6 4 2 4-5 0-3 3-4-1-2-3z",
  KP: "M1307 145l1 1-2 0-1 1 0 2 3 4-1 1 0 1-1 1-2 1-1 1 1 3 2 1 4 2 0 2-2 0-2 0 0 3-2 0-3-1 0 1-1 0 0-1-2 0-1-1 0-2 0-1-1-1 0-3-1 0-3-1-2-1 1-4 2-2 1-4 3 2 3 0-2-3 4-2 0-3z",
  KR: "M1304 169l2 0 0-3 2 0 2 0 0-2 7 7 3 3 3 6 0 3-3 1-2 2-4 1-1-3-2-4-5-6 3 0z",
  KW: "M999 211l2 3 0 1 2 4-3 0-2-3-4 0 3-5z",
  KZ: "M1122 112l-1 3-3 0 3 5-1 2-9-1 2 8-2 1-6 2 7 9-2 1 1 3-2-1-3-1-6-1-6 0-2 1-6-3-2 1 1 3-7-1-3 0 0 3-1 1-4 3-1 4-1 0-2-3-5 0-2-4-2 0-2-5-6-4-6 1-4 0-5-4-4-2-7-4-1 0-9 3 6 18-2 1-4-4-3-2-4 1-2 2 0-1 0-2-1-2-5-2-3-4-2-2-1-1 4 0-1-3 3-1 4 1-1-5-2-3-3 0-4-1-4 2-3 1-2-1 0-2-4-3-2 0-4-4 1-3-2-1 2-5 4 2 0-3 5-5 6 0 9 3 5 2 3-2 6 0 6 2 0-1 5 0 0-2-7-3 3-2-1-2 3-1-4-3 1-1 12-2 1-1 8-2 3-1 6 1 4 4 3-1 5 2 1 2 4 0 6-4 0 1 6 3 14 12 1-3 6 3 5-1 2 1 4 2 3 1 2 2 5 0z",
  LA: "M1270 302l-4-3-1 4-4-2 1-2-1-5-5-6-1-5-4-5-4 0 0 2-3 0-1-1-4 3-1-5 0-6-3 0-1-4-3-2 1-2 3-4 0 2 3 0-3-7 2-1 4 5 3 5 6 0 2 5-2 2-1 2 6 3 5 7 4 5 4 5 2 4z",
  LB: "M947 193l-2 0 0 1-1 0 1-4 1-4 2 0 1 2-2 2z",
  LK: "M1162 341l0 6-2 2-4 1-2-4-2-9 2-10 3 4 2 4z",
  LR: "M763 340l-1 2 1 3-1 2 1 2 2 0 1 3 1 2-1 1 0 5-1 0-5-3-4-4-4-4-3-3 1-2 1-2 2-3 2-3 1 0 1-1 2 4-1 2 1 1 1 0 1-2z",
  LS: "M921 556l1 1-1 3-1 2-3 1 0 1-2 1-3-4 3-4 2-2 2-1z",
  LT: "M892 83l1 2-2 1-1 2-3 2-4 0-1-1-2-1 0-1 0-1-2-1-3 0-2-4 4-1 6 0 3-1 1 1 2 1z",
  LU: "M822 107l1 1 0 2-1 1-1-1 0-3z",
  LV: "M894 75l1 1 1 2 2 2-4 2-2 1-3-2-2-1-1-1-3 1-6 0-4 1 0-3 1-3 3-1 3 3 3 0 0-3 3-1 2 0 3 2z",
  LY: "M907 256l1 12-5 0 0 2-18-11-17-11-4 3-3 2-3-3-7-2-2-4-3-3-2 2-2-4 0-2-3-4 2-3 0-3 0-3 0-3 0-4 0-3-2-5 2-1 1-2-1-3 3-2 1-2 2-1 0-4 5 2 2-1 3 1 6 2 2 5 4 1 6 3 4 2 2-1 2-3-1-4 1-2 3-3 2-1 6 1 2 3 1 0 2 1 4 0 1 2-1 3 0 2 0 4 1 4 2 20z",
  MA: "M791 183l2 3 0 3 1 6 1 1 0 2-6 1-2 2-2 1 0 4-5 2-2 3-3 1-4 1-7 4 0 7-1 0 0 3-3 0-1 1-2 0-1 0-4 0-2 5-1 0-2 7-6 6-2 8-2 3 0 2-10 0 0-2 2-2 1-3 0-2 2-4 2-3 2-1 1-4 0-3 2-3 3-2 3-6 2-2 4-1 3-4 3-1 3-5-1-7 2-4 1-3 3-4 4-2 3-3 3-5 1-3 3 0 2 2 4-1 4 2z",
  MD: "M899 116l1 0 2-1 3 2 2 0 2 1 0 2 1 0 1 3 2 1-1 0 1 1-1 0-2 0-1 0 0 1-1 1 0 2-1 1-1-3 0-2 0-2-3-3-1-2-2-1z",
  ME: "M878 144l-1 0-1-1-1 3 0 2 0-1-2-1-2-1 1-1 0-3 1-1 1-1 1 1 1 1 1 0 2 1-1 1z",
  MG: "M1018 460l1 3 0 4 1 7 1 3-1 3-1 1-1-3-1 2 0 4 0 2-2 2 0 5-3 6-3 8-4 11-2 8-3 7-4 1-4 3-2-2-3-2-1-3 0-5-1-4 0-5 2-4 2-1 0-2 2-4 1-4-1-2 0-4 0-5 2-4 1-3 2-1 2-1 2-1 2 0 3-3 4-4 1-3 0-2 2 0 2-4 1-3 1-3z",
  MK: "M887 145l2 2 1 3-1 1-1 0-2 0-1 1-3 1-1-1-1-3 0-1 1 0 0-1 2-1 1 0 1-1z",
  ML: "M749 312l1-2-1-2-1-2-1-3 0-4 1-1 1-3 1-1 3 2 3-1 2 0 0-1 18 0 1-4-1-1-2-25-1-25 6 0 14 13 15 12 1 3 3 2 2 0 0 4 4 0 1 13-3 4 0 4-4 0-6 1-2 2-2 0-3 0-1-1-3 1-4 2-1 2-3 3-1 1-1 2-3-1-1 1 0 4-4 5 0 2-1 3 0 3-2 1-1 1 0-3-2 1-1 2-4 0-1-1-2-2 1-1-1-1-1 1 0-2 1-2-2-2 0-2-1-1-1 0-1 0-1 1-2 2-2-1-1-1-1-1-1 1z",
  MM: "M1231 265l-2 2-2 2-3 0 0 7-2 1 3 5 4 4 2 4-1 5-1 1 2 3 3 5 1 3 1 3 2 5-2 6-1 6-1-5 1-4-2-4-1-6-2-3-2-7-2-8-3-4-3 3-4 4-2-1-3-1 0-7-2-6-5-7 0-2-2 0-4-5-2-5 2 1-1-4 2-1-1-3 1-2-2-6 4 2 1-5-1-3 1-5-1-3 4-4 4 1-2-3 2-1-1-2 2-1 2 3 3 2 1 4 1 5-2 5 1 6 4-1 2 6 3 1 0 4 4 3 2 1 3-2 1 2-3 4z",
  MN: "M1123 111l4-1 5-4 4-2 4 2 4 0 3 2 4 0 6 1 2-3-3-3 0-5 6 2 3 1 5 1 3 4 7 1 3 0 4-1 4 1 5 2 4 2 3 0 5 1 3-1 4-1 3-3 3 0 3 2 4-1 1 4 1 5 2 2 2-1 4 1 1-2 5 2 5 3 1 2-3-1-5 1-2 1-1 3-4 2-2 3-5-1-2-1 0 4 2 2 2 1-2 2-1 3-4 1-5 1-6 1-3 3-2-2-5 0-7-3-5 0-4 0-9-1-4 0-4-3-4-4-3-1-6-3-5-1-5 0-3-3-1-5-5-4-6-2-5-2z",
  MR: "M727 262l1-2 16 0 0-8 1-3 4-1 0-14 14 0 0-9 16 14-6 0 1 25 2 25 1 1-1 4-18 0 0 1-2 0-3 1-3-2-1 1-1 3-1 1-3-4-3-4-2-2-2-1-3 0-2 1-2-1-2 2 0-3 1-3 1-5 0-6-1-3 1-3-1-3z",
  MW: "M945 441l4 1 1 2 1 3 1 8-1 4 1 8 1 0 2 2 1 4 0 8-2 1-2 4-2-4 0-4 1-3 0-2-2-1-1 0-3-3-2-1 2-6 1-2 0-5 1-4 1-2-1-5z",
  MX: "M319 197l5 0 5-1 0 1 5 3 7 4 9 0 3 0 1-3 7 0 1 2 1 2 2 2 0 3 0 3 2 2 2 2 5-5 3 0 2 2 1 4 0 3 2 4 0 4 0 2 3 2 2 1 2 0-3 5-2 4-2 8-1 3 0 3 1 3-1 4 2 4 1 4 1 2 4 2 1 2 5-1 3-1 3-1 3-1 4-2 1-4 2-4 1-2 3-2 5-1 3 0 3 0 1 1-1 3-3 3-1 4 0 1-1 2-2 5-1-2-1 0-3 4 0-1-1 1-4 0-4 0-1 4-2 0 2 2 1 1 0 1 1 1 0 2-6 0-3 4 1 2-1 1-1 2-3-7-2-2-4-1-2 0-4 2-2 1-3-2-3-1-4-2-3-1-4-3-4-3 0-1-3-1-4-1-1-3-4-3-1-4-1-3 2 0 0-2 1-2 1-2-1-2 0-2 0-3-3-6-3-4-1-4-3-2 0-2 2-3-2-1-1-3 0-4-2-1-2-3-1-2 1-2-1-4 0-4 1-3-2-2-1 1-2-2-2 2 0 3-1 4 0 2 2 4 0 1 1 1-1 2 1 0 0 3 1 2 0 2 1 3 0 5 1 2 0 3-1 3 2 0 1 3 1 2 0 1-3 2-1 0 0-3-1-3-3-3-1-2 1-4 0-3-1-1-2-3-1 1-1-2-2-1-1-3 0-1 2 1 2-3 1-2-1-4-2-2 0-3 0-4 0-4z",
  MY: "M1243 347l1-1 4 3 0 3 3-1 2-2 1 0 2 4 3 4 0 4 0 3 0 2 1 3 1 2 2 5 0 2-3 1-4-5-6-4 0-3-3-4-1-5-2-4 1-4zM1323 361l-4-1-5 0-1 7-2 2-2 9-3 1-5-2-2 1-2 3-3-1-3 2-3-4-1-4 3 2 4-1 1-5 1-1 6-1 3-5 2-4 2 3 1-2 2 0 0-4 0-2 3-5 2-4 2 0 2 3 1 2 3 2 3 2 0 2-3 0 1 3z",
  MZ: "M952 455l3-1 6 2 1-1 3 0 2-2 2 0 5-2 4-3 0 2 0 6 0 5 0 10 0 3-1 4-2 4-3 3-4 3-5 3-6 6-2 1-3 4-2 1 0 4 1 5 1 3 0 2 0 5-1 3 1 1-1 2-2 2-4 2-5 3-2 2 0 3 1 0-1 3-3 0 0-2 0-3-1-2 2-6-1-4-1-8 5-7 1-4 1-1 1-3-1-2 0-4 2-4 0-8-2-1-2-1-1-1-2-2-4 1 0-3 0-4 13-5 3 3 1 0 2 1 0 2-1 3 0 4 2 4 2-4 2-1 0-8-1-4-2-2-1 0-1-8z",
  NA: "M884 532l-1 21-4 3-2 0-2-1-2 0-1-3-1-1-3 2-3-4-1-4-1-5-1-4-1-9 1-7-1-3-1-3-3-4-2-7 0-4-4-6 0-4 2-1 3-1 3 0 2 3 1-1 17 0 3 3 11 1 8-3 3-1 3 0 2 1 0 1-3 1-1 0-3 3-1-3-7 2-3 0-1 21-5 0z",
  NC: "M1513 511l2 3 1 3-2 1-2-1-2-3-1-3-2-4 1-2 1 0 2 2 1 2z",
  NE: "M864 251l1 9 2 2 0 1 2 2-1 3-2 12 0 7-5 6-2 8 2 2 0 4 3 0 0 2-2 1 0 2-1 0-3-7-1 0-3 3-3-1-3-1-1 1-3 0-2 3-2 0-6-3-2 1-2 0-2-2-4-2-5 0-1 2-1 3-1 2 0 6-3-4-2 0-2 2 1-4-6-1 0-3-2-4-1-3 1-3 2 0 2-2 6-1 4 0 0-4 3-4-1-13 7-3 12-11 14-11 7 2 3 3z",
  NG: "M812 349l0-10 0-4 1-3 1-2 2-4 0-2 1-2-1-3 0-2 0-6 1-2 1-3 1-2 5 0 4 2 2 2 2 0 2-1 6 3 2 0 2-3 3 0 1-1 3 1 3 1 3-3 1 0 3 7 1 0 2 2 0 1-1 2-3 5-1 3-1 4-1 1-1 4-2 3-1 3-1 2 0 2-3 2-3-2-1 0-3 4-1 0-2 5-1 5-5 2-2-1-1 2-4 0-2-4-2-4-3-4-3 0z",
  NH: "M1529 481l2 3-2 1 0-3zM1528 479l0-1 1-5 2 2-1 5-1-1z",
  NI: "M432 321l-2 1-1 0-1-1-1-1-1 1-3-2 0 1-2-2-2-2 0-2-2-2-2-3 1-1 0 1 1 0 1 0 1-2 1 0 0-3 1 0 1 0 1-1 1 1 1-1 0-1 2-1 0-2 1 1 1-2 1 1 1 0 1-1 1 0 1 0 1-1 2 0-1 0 0 2 0 2-1 2-1 2-1 3 0 1 0 3 0 1-1 2 0 2-1 1 0 2z",
  NL: "M825 92l0 2 0 4-1 1-2 0 0 5-2-1-2-2-3 1-3 0 2-2 3-6 5-2z",
  NO: "M842 6l1-1 4 0 3 1 10 1-7 1-1 1-3 1-1 2-3 0-6-2 2 0-4-1-6-2-2-1 7-1 2 1zM894 31l-5 1-2 0 1-2-5-1-4 1-1 2-2 1-4 0-4 0-4-2-1 1-2 0 0 2-6 0 0 2-3 0-2 2-3 4-4 4 2 2-1 1-4 0-1 4 0 5 3 1-1 5-2 3-2 2-2-2-6 4-5 1-5-2-1-4-2-9 3-3 9-3 6-3 5-5 7-7 4-2 8-4 6-1 5 0 4-3 6 0 5 0 10 2-4 1zM875 5l-4 1-8 1-8-1-4 0-3-1 8-1 4 1 3-1 7 1zM869 9l-6 1-5 0 2-1-2 0 6-1 1 1z",
  NP: "M1170 223l0 2 2 4 0 2-4 0-5-1-4-1-3-3-6 0-6-4-5-2-4-2 0-6 2-2 1-1 4 1 5 4 3 1 2 2 3 1 5 3 5 1z",
  NZ: "M1496 615l-4 3-5 4-4 2 0-2-1 0 6-5 1-2-2-3 1-1 5-2 3-4 3-4 1-3 1-1 0-2 0-5 1-4 2 0 0 3 2 1-3 5-1 5 3-3 1 1-3 4 2 2 3 0 3-2 2 1-5 5-4 3-2 0-3 1-1 2zM1453 633l5-2 5-3 5-4 3-1 3-3 4-2-1 2 0 2 4-2-1 2-2 2-3 2-6 4-4 2-1 3-3 0-5 2-4 3-7 5-5 2-3 1-3 0-1-1-4-1 1-1 6-4 9-5 3-1z",
  OM: "M1036 252l0-2 1-3 0-2 1-1-1-1 0-4 2 0 3 4 3 2 3 1 2 1 3 3 1 2 2 1 0 1-1 4 0 1-2 2-1 4-2 0-1 1 0 3 1 4 0 1-2 0-3 2 0 3-1 1-2 0-2 1 0 3-2 1-2 0-3 2-2 0-2-4-4-10 12-5 2-12zM1038 235l-1-2 1-2 0 1 0 2z",
  PA: "M458 334l0 1 0 4-1 1-1 0-1 3-1-2-1-3 1-2-1 0 0-2-2-2-2 1-2 2-1 1-1 1-1 1 2 3-1 1-1 1-2 0-1-4 0 1-2 0 0-2-2-1-1 0-2 0 0 1-1-1 0-1 1-1 0-1 1-1-1-1 0-2 2-1 1 2 0 1 2 1 0-1 1 2 2-1 2-1 3-1 2-2 2 0 0 1 2 0 2 1 2 2z",
  PE: "M490 412l-4 0-1 0-3 2-5 4 0 2-1 3 0 3-2 1 0 3-1 1 2 5 2 4 0 3 3 0 2 3 4 0 3-3 0 9 2 1 3-2 4 10 0 2 0 4 0 5-1 3 1 2-1 2 3 5-2 7-1 2-2 2-5-3-1-3-9-6-9-6-3-4-3-5 1-1-5-8-5-11-5-12-2-2-2-5-4-4-3-2 1-3-2-6 1-4 3-3 1 2-1 1 0 3 2-1 2 1 2 3 2-3 1-4 2-5 6-2 4-7 2-3-1-5 1-1 3 3 2 3 2 2 2 6 4 1 2-2 2 1 2 0 4 2-3 7 2 0z",
  PG: "M1426 402l8 4 8 3 3 3 2 3 0 4 7 4 1 3-4 0 0 4 4 4 2 7 2-1 0 3 3 1-1 1 4 3-1 1-3 1-1-2-3 0-5-1-3-4-2-3-1-6-6-2-4 1-2 2 0 5-4 2-3-1-4 0 2-20zM1478 408l1 2 0 3-1 2-1-4-1-2-1-2-3-3-3-1 1-2 3 2 1 1 2 2zM1471 421l-3 2-2 1-3 0-3-2-3-1 1-2 4 1 2-1 1-3 1 0 0 3 3 0 1-2 3-2-1-4 3 0 1 1 0 3-2 4-3 0zM1486 418l1 1 2 4 2 2-1 2-1 1-2-3-1-4-1-4 1-1z",
  PH: "M1331 310l-3-4 3 0 2 2 0 5zM1341 327l1-2 0-4 2 0 0 4 2-6 1 6-2 2-1 3-1 2-3-4zM1359 336l1 4 0 3-1 6-2-6-2 3 2 4-1 3-6-4-1-4 1-3-3-3-1 3-2 0-3 3-1-2 1-5 3-2 2-2 2 3 3-2 0-2 3-1-1-4 4 3 1 3zM1323 330l-5 6 2-4 2-4 3-4 1-6 2 5-3 3zM1331 278l-1 2 3 5 0 4-2 2 0 5 2 5 2 0 2 0 6 3 0 3 2 2 0 2-4-3-2-3-1 3-3-4-4 1-2-1-1-3 1-1-1-2 0 2-3-3-1-3-2-5 3 2-2-9 0-6 3 0 3 2 1-1zM1337 318l-1-3 3 2 3 0 0 3-2 2-2 2-1-3zM1352 314l2 6-4-1 1 2 1 3-2 2 0-5-2 0-1-3 3 0-1-2-3-5 4 0z",
  PK: "M1115 181l-3 4-4 1-7-1-1 2 3 5 2 4 4 2-2 4 1 4-3 5-1 6-3 6-5-1-3 6 3 3 1 4 3 3 2 5-9 0-2 3-4-1-2-4-4-4-7 1-7 0-6 1 0-7 6-3-1-3-2 0-1-5-5-3-2-3-3-3 8 3 4-1 2 1 1-2 3 1 5-2-1-5 2-3 3 0 0-2 3-1 1 1 2-2-2-3 1-3 3-2-3-3 4 0 0-2 0-2 1-2-1-3-2-2 2-2 4-2 4 0 2-1 2-1 4 3 2 4z",
  PL: "M883 90l1 2 1 2 0 2-2 0 2 3 0 2 3 4-1 1-1 0-3 4 1 2-1 0-3-2-3 1-2 0-2 1-2-2-1 1-1-1-2-2-2 0-1-2-2 0-1 1-2-1 0-1-3-1-1-1-2-3 0-2-1-2-2-2 1-1-1-2 2-1 6-3 4-1 4 1 0 1 3 0 5 0 6 0 2 1z",
  PR: "M513 276l2 1 1 1-2 1-3 0-3 1 1-3 0-1z",
  PS: "M946 203l-2 0 0-1 1-1-1 0 0-4 2 1 1 3z",
  PT: "M765 148l1-2 2 0 1 2 2 0 1-1 2 1 1 2-2 2 0 4-1 0 0 3-2 0 2 3-1 4 1 1-1 2-1 2 0 1-2 2-2-1-2 1 1-4 0-4-2 0-1-2 1-4 1-1 1-3 1-3 0-2-1-2z",
  PY: "M549 506l2 3 1 8 4 1 2-1 3 1 1 2 1 5 1 2 2 1 1-1 2 1 0 3 0 3 0 3 0 5-3 5-3 1-5-1-5-2 3-8-1-3-5-2-6-4-3-1-10-9 1-7 0-3 1-6 7-1 4 0 5 3z",
  QA: "M1016 240l-1-4 1-3 1 0 1 1 1 4-1 3-1 1z",
  RH: "M934 518l-3-1-1 1-2-1-2 0-2-3-4-1-1-3 0-3-1 0-5-7-1-3-1-1-1-5 5 1 1 1 1 0 3-4 4-5 2 0 0-2 3-3 3-1 0 3 4-1 2 2 1 1 2 1 2 1 0 8-2 4 0 4 1 2-1 3-1 1-1 4z",
  RO: "M907 130l2 0 2 0 2 0 0 2-2 1-1-1 0 6-3 0-3-2-4 1-2 1-5 0-3-1-2 1-1-2-1-1 1-1-1-1-1 2-3-2 0-2-3-1 0-2-3-2 3-1 2-3 2-3 2-1 1-1 2 0 3 0 2 2 1-1 3-1 0-1 2 0 1 1 2 1 1 2 3 3 0 2 0 2z",
  RU: "M1055 4l6-1 6 1 8 2 1 1-5 1-9-1-5-1-4-1-4 0zM1084 7l8 1 0 1-15 0 2-2 2 0zM1193 13l8 0 12 1 1 2-11 0-3 1-9-2-1-1zM1223 15l8 1-1 0-5 0-7-1-1 0zM1207 20l1-1 4 0 5 1 2 0-5 0-6 0zM922 5l6-1 4 0 1 1 1-1 2 0 5 0-1 1-4 0-2 0-4 0-3 0 2 0zM880 88l-6 0-5 0 1-2 5-1 3 0 2 1 0 1zM955 19l6-2-2-1 6-2 8-1 9-1 4 0 6-1 2 1-1 1-9 1-8 1-7 2-3 3-3 2 2 3 7 2-1 0-10 0-2-1-6-1-1-2 3 0-1-2 4-2zM1308 91l5 4 4 5 6 4 12 9-7-2 3 7 8 5 3 3-5-3 0 4-4-4-3-5-5-5-2-3-6-7-6-4-6-6 1-2-3-2 1-1zM1308 146l-1-1-2-3 2 0-4-6-4-4 2-2 5 1-1-5-3-5 0-2-1-4-5 1-2 2-5 0-5-4-8-3-7-2-5-5-4-2-3-2-6-5-5-2-6-1-5 0-4 1-1 2 3 1 2 3 0 1 0 5 2 2-3 3-6-2-4 1-3-2-3 0-3 3-4 1-3 1-5-1-3 0-4-2-5-2-4-1-4 1-3 0-7-1-3-4-5-1-3-1-6-2 0 5 3 3-2 3-6-1-4 0-3-2-4 0-4-2-4 2-5 4-4 1-1 1-3-3-5 0-2-2-3-1-4-2-2-1-5 1-6-3-1 3-14-12-6-3 0-1-6 4-4 0-1-2-5-2-3 1-4-4-6-1-3 1-8 2-1 1-12 2-1 1 4 3-3 1 1 2-3 2 7 3 0 2-5 0 0 1-6-2-6 0-3 2-5-2-9-3-6 0-5 5 0 3-4-2-2 5 2 1-1 3 4 4 2 0 4 3 0 2 2 1-1 3-3 1-3 5 5 5 0 3 6 6-2 2 0 1-2 0-3-3-1 0-3-1-2-3-4-1-2 1-1-1-6-2-5-1-4-1 0 1-6-4-5-2-4-3 3-1 2-4-2-2 5-2 0-1-4 1 0-2 2-2 3 0 0-2-1-2 1-3-1-1-5-2-3 0-2-2-3 1-5-2 0-1-2-2-3 0 0-1 0-1-3-3-3 1-1-1-1 1-2 0-1-3-1-1 0-1 3 1 1-1-1-2-2 0 0-1-2-1-3-3 1-1-1-2-4-1-2 0 0-1-4-1-2-2-1-2-1-1 1-1-2-4 2-3-1 0 3-3-4-1 6-5 3-3 0-2-5-2 1-2-4-3 1-3-4-4 2-2-6-3 0-2 2 0 5-1 3-1 6 1 8 1 13 4 3 1 1 3-2 1-5 1-15-2-2 0 6 3 0 1 2 4 4 1 3 1 0-2-3-1 2-2 9 2 2 0-3-3 6-3 3 0 3 1 1-2-3-2 0-2-3-2 9 1 3 2-4 0 1 2 3 1 4-1 0-2 6-1 9-3 2 0-2 2 4 0 2-1 6 0 3-1 5 2 2-2-4-2 1-1 9 1 5 1 14 3 1-1-5-2 0-1-4 0 0-1-3-3-1-1 4-2 0-3 1 0 9 0 1 2-1 2 3 1 3 2 2 4 5 2 0 2-2 5 3 1 1-2 3 0-1-2 2-2-3-1-1-3-3 0-2-2 0-3-6-2 4-2-2-2 1 0 3 2 1 2 3 1-3-2 4-1 6 0 7 1-4-2-3-3 4 0 7 0 6-1-3-1 1-2 4 0 4-1 7 0 0-1 8 0 3 1 5-2 5 0-1-1 2 0 6-1 5 0-3 1 7 0 2 1 2 0 8 0 8 1 3 1 1 1-2 1-6 1-1 1 4 0 5 1 2-1 4 2 0-1 4 0 10 0 2 1 13 1-2-2 6 0 5 0 7 2 3 1 0 2 7 2 7 1-2-3 7 1 4-1 7 1 1 0 5 0-6-3 2-1 30 2 5 2 11 2 11-1 7 1 5 1 3 2 5 1 3-1 5 0 7 1 5 0 10 2 2-1-5-2-2-1 12 1 6 0 11 1 7 2 23 13-1 1-5 0 7 2 6 3 4 1 2 2 1 1-7-1-5 3-2 0-1 3-2 2 2 2-9-3-4 3-4-1-1 2-5-1 3 3 1 4 2 1 5 1 7 6-3 1 3 3 4 2-4 2 5 5-4 1 4 5-1 4-5-3-8-7-13-9-5-6-1-3-2-2 4-1 0-5 0-4 2-3-5-5-4 0 3 3-3 4-9-4-7 1 0 7 6 2-6 1-5 0-3-2-6-1-2 2-11-1-9 1-3 8-2 11 6 0 4 3 5 1 0-2 4 0 10 5 4 4 1 4 5 6 5 7 0 7 1 4 0 5-1 6-1 3-3 3-2 0-4-3-3 4zM251 33l3 2 3 3-4 2 0 1 4-2 7 0 1 3-5 2-6 0-6 4-2 0-3 0-1-1-2-1 2-2-2 0-5 0 1-1 2-1-5 1-1 1-4 2zM266 25l3 0 3 1-1 0-5 1-4 0zM1338 27l-3 0-2-1 1-1zM926 127l1-1 3 1 1 0 1 1 1 0 0 1 2 1 4 0-1 1-4 1-4 3-3-1 1-2-5-2 1-1 3-1z",
  RW: "M935 393l2 3 0 4-2 1-2-1-1 4-3-1 0-3 1-1 0-3 1-2 1 1z",
  SA: "M946 214l4 1 2-1 1-2 3-1 0-2 2-1-5-5 8-3 0-1 5 2 7 3 14 11 7 1 4 0 2 3 3 0 2 5 2 1 1 2 3 2 1 3 0 2 1 2 1 1 1 2 1 1 1 2 1-1 1 2 1 2 2 5 13 3 1-1 3 4-2 12-12 5-12 3-4 2-3 6-2 1-1-2-1 1-5-1-1 0-5 0-1 0-2-1 0 3 0 2-2 2 0-3-2-1 0-3-3-2-2-5-2-4-3-4-2-1-4-6-1-4 0-3-3-7-2-2-3-1-1-3 0-1-2-3-1-2-2-4-3-4-3-4-2 0 0-3 0-2z",
  SB: "M1515 449l0 2-3 0-1-4 3 1zM1514 443l-1 2-3-6 0-3 1 0 1 5zM1510 445l-2 0-3 0 0-1 0-3 3 1 1 2zM1506 434l1 2 0 1-3-2-2-3-2-2 1 0 2 1zM1496 428l1 2-1 0-1-1-2-2 0-1z",
  SD: "M909 337l-4-3-1-1-1-2 1-3 0-2-3-4 0-2 0-2-2-2 0-3-1-2-2 0 1-2 1-3-1-2 2-2-1-1 1-4 1-4 4 0-1-23 0-2 5 0-1-12 17 0 17 0 17 0 2 6-1 1 1 6 2 7 2 1 3 2-2 4-3 1-2 1 0 4-1 9 0 2 0 5-1 6-3 3-2 5 0 2-2 2-1 6 0 5 0-4-1-1 0-2 0-3-3-2 0-4 0-4-2-1 0 1-3 1 1 1 1 4-3 3-2 5-2 0-4-3-1 1-1 2-2 1 0 1-5 0 0-1-3 0-2 1-1-1-3-3 0-2-3 1-2 3-1 5-1 1-1 1z",
  SE: "M837 69l2-2 2-3 1-5-3-1 0-5 1-4 4 0 1-1-2-2 4-4 3-4 2-2 3 0 0-2 6 0 0-2 2 0 4 2 6 2 1 5 1 1-5 1-3 3 1 2-4 3-6 3-1 5 2 3 4 2-3 5-3 1 0 7-2 4-4-1-2 4-4 0-1-4-4-5z",
  SI: "M852 125l3 0 2-1 3 0 1-1 1 0 0 2-2 1-1 2-1 0 0 2-1 0-2-1 0 1-3-1 1 0-1-2z",
  SK: "M883 112l-1 1 0 2-1 1-4-2-1 1-1 1-1 0-1 0-2 1-1 0 0 1-3 1-2-1-2-1 0-2 0-2 2 1 1-1 1-1 0-1 1 0 0-1 1 0 1 1 1-1 2 2 2-1 2 0 3-1z",
  SL: "M741 333l3-3 0-1 1-2 1 0 1-1 4 0 1 2 1 3 0 2 1 1 0 2 1 0-2 3-2 3-1 2-1 2-1-1-3-2-2-3-1-3z",
  SN: "M727 305l-2-4-2-3 2-1 2-4 1-3 2-2 2 1 2-1 3 0 2 1 2 2 3 4 3 4 0 4 1 3 1 2 1 2-1 2-3 0-1 1-3-2-2 0-8 0-1 1-2-1-2 1-1-4 4 0 1-1 1 0 2-1 1 1 2 0 2-1-1-2-1 1-1 0-2-2-1 1-1 1z",
  SO: "M985 396l-3-5 0-22 4-6 1-2 3 0 4-5 5 0 12-18 3-5 2-3 0-3 0-6-1-3 2 0 2-1 2-1 2-2 2 0 0 2 0 4 0 3-1 2-1 6-2 7-2 7-4 9-3 7-5 8-5 5-6 6-4 4-5 8-1 3zM1015 318l1 3 0 6 0 3-2 3-3 5-3 0-15-7-2-2-2-3-1-3 0-2 2-3 1 1 1 2 2 3 3 0 4-2 4 0 4-2 2-1 2-1z",
  SR: "M558 372l-3-1-2 1-2-1 0 2 1 1-1 1-2 0-3-5 0-4-2 0-2-4 1-3 0-2 3-1 1-6 5 2 1-1 3-1 5 2-3 5 1 4 1 3-1 3 0 3z",
  SS: "M937 365l-4-4-1-2-3 1-2-1-1 1-2 0-3-5 0-2-4-2-1-4-2-3-3-3 0-2-2-2-3-2 1-1 1-1 1-5 2-3 3-1 0 2 3 3 1 1 2-1 3 0 0 1 5 0 0-1 2-1 1-2 1-1 4 3 2 0 2-5 3-3-1-4-1-1 3-1 0-1 2 1 0 4 0 4 3 2 0 3 0 2 1 1 0 4 0 2-3 0-1 4 3 0 2 3 1 2 2 2 2 6-2 4-3 4-3 2-3 0-3 2-3-1z",
  SV: "M409 300l1 1 1 1 1 1 0 1 2-1 1 0 1 1-1 2-1 2-2 0-2-1-1-1-3 0-1-2 0-1 2-1 1-1z",
  SY: "M947 196l-1 0 1-1 0-2 0-3 2-2-1-2-2 0-1-5 1-2 1-1 1-1-1-3 2 1 4-2 2 1 4 0 4-2 2 1 5-1-2 3-2 1 1 4 0 7-8 5-8 6z",
  SZ: "M935 543l-1 3-2 0-3-3 0-2 2-2 0-2 2 0 2 1 0 3z",
  TD: "M903 270l1 23-4 0-1 4-1 4 1 1-2 2 1 2-1 3-1 2 2 0 1 2 0 3 2 2 0 2-3 1-2 2-3 7-4 2-5 0-1 0 1 3-3 2-2 2-5 2-1-1-1 0-1 1-3 1 0-2-1-4-1-2-2-1-2-4 1-3 2 1 1-1 2 1-2-6 0-4-1-4-1-4 0-2-3 0 0-4-2-2 2-8 5-6 0-7 2-12 1-3-2-2 0-1-2-2-1-9 4-3 17 11z",
  TG: "M804 321l-1 3 2 1 1 2 0 3 1 2 0 13 1 4-3 2-1-2-1-4-1-3 1-6-1-2 0-4 0-5-2-3 0-2z",
  TH: "M1261 301l-5-1-5 1-2 5 2 7-4-2-4 0 0-5-4 0 1 7-2 8-1 6 1 4 3 0 2 6 2 5 2 3 3 1 3 3-2 2-3 1 0-3-4-3-1 1-2-2-1-3-2-3-3-3 0 4-1-4 0-3 1-6 1-6 2-6-2-5-1-3-1-3-3-5-2-3 1-1 1-5-2-4-4-4-3-5 2-1 0-7 3 0 2-2 2-2 3 2 1 4 3 0 0 6 1 5 4-3 1 1 3 0 0-2 4 0 4 5 1 5 5 6 1 5z",
  TJ: "M1072 172l0-5-2-4-3-1 0-3 4 1 1-3 0-4 5-1 0 3 1 1 1 0-1 2-4-1 0 3 5-1 5 2 7-1 3 5 1-1 3 2 0 2 2 3-4 0-3-1-2 3-1 0-2 1-2-1-1-5-1 0 0-2-3-1-1 2 1 2-1 1-2 0-1 2-1-1-3 2z",
  TL: "M1352 439l1-1 4-1 3-1 1 0 2 0-2 2-5 3-4 1 0-2z",
  TM: "M1004 148l2-2 4-1 3 2 4 4 2-1 4 0-1-2 2-2 3-3 6 3 1 4 2 1 4 0 2 1 4 5 5 4 3 2 5 3 6 2 1 3-1 0-2-2 0 2-4 1 1 5-2 1-3 1 0 2-3 1-5-2-1-4-3-1-6-4-3-1-6-2-2-1-2 1-3 0-2 3-3 1-2-4 0-5-4-2 0-4-3 0 0-4 4 1 3-2-3-3-2-3-3 2 0 3z",
  TN: "M839 209l-2-10-2-2 0-1-4-3 0-5 2-3 1-4-1-5 1-3 4-2 3 1 0 2 3-2 1 1-2 3 0 3 1 1 0 5-3 2 1 3 2 0 1 3 2 1 0 4-2 1-1 2-3 2 1 3-1 2z",
  TR: "M979 172l-1 1-2-1-5-1-1 1-5 1-2-1-4 2-4 0-2-1-4 2-2-1 1 3-1 1-1 1-2-2 1-2-2 0-4-1-2 3-6 1-4-3-4 0-1 2-2 0-5-2-4 0-3-6-3-2 1-4-3-3 4-5 6 0 1-4 8 1 4-4 4-1 7 0 7 3 6 2 5 0 3 0 4-3 4 0 4 3 2 1 0 3 3 1 2 2-3 1 3 6-1 2zM902 148l3-2 4 1 1 2 3 2 0 1-5 0-1 2-3 2-2-2 0-1 1-1 1-3z",
  TT: "M528 322l3-1 1 0-1 5-3 0-1 0 1-2z",
  TW: "M1318 242l0 10 0 4-4-5-2-4 1-5 2-5 2 2z",
  TZ: "M951 392l16 13 1 3 6 6-2 7 0 4 3 2 0 2-2 3 1 2-1 3 2 4 1 5 2 2-4 3-5 2-2 0-2 2-3 0-1 1-6-2-3 1-1-8-1-3-1-2-4-1-3-2-3-1-1-1-2-1-2-8-3-3-1-3 1-3-1-6 2 0 2-2 1-4 2-1 0-2-1-1-1-2 2-1 0-4-2-3 2-1 5 0z",
  UA: "M914 98l2 0 1-1 1 1 3-1 3 3 0 1 0 1 3 0 2 2 0 1 5 2 3-1 2 2 3 0 5 2 1 1-1 3 1 2 0 2-3 0-2 2 0 2-3 0-2 2-3 0-3 2 1 2-1 0-1-1-1 0-3-1-1 1-6-2-1-1-3 0-1 3-2 3-2 0-2 0-2 0 1-1 0-2 1-1 0-1 1 0 2 0 1 0-1-1 1 0-2-1-1-3-1 0 0-2-2-1-2 0-3-2-2 1-1 0-2 0 0 1-3 1-1 1-2-2-3 0-2 0-1 1-1-1-2-2 0-2 1-1 1 0-1-2 3-4 1 0 1-1-3-4 2-1 2-1 2 0 4 0 4 2 3 0 2 0 1 0 1 1 3-1 2 1 0-2 0-1z",
  UG: "M951 392l-9 0-5 0-2 1-3 2-1-1 0-4 2-3 0-4 1-3 1-3 2-2 1-2-1-1 0-7 2-1 3 1 3-2 3 0 3-2 2 4 1 3 2 7-2 4-2 4-1 2z",
  US: "M346 113l11 0 11 0 3 0 11 0 11 0 11 0 12 0 12 0 13 0 7 0 1-2 2 0-1 2 1 1 2 0 3 1 3 2 3-1 4 1 2 0 4-1 2 2 3 1 2 2 2 2 0 1 1 0-1 1 1 0 1 0 0 1 1 0 0 1 0 1 2 2-1 5-1 4-2 3-3 3-2 2 0 1 1 1 1 0 5-3 5-1 6-2 0-1 0-1 0-1 2-1 4 0 4 0 2-2 0-1 6-3 2-1 6 0 7 0 1-1 1-1 2 0 2-3 3-3 4-4 1 1 3-1 1 2-3 6 2 3 0 2-5 2-5 2-5 1-3 3-1 2-1 2 1 3 1 0 0-2 1 1-1 2-3 1-1 0-4 0-1 1-3 0-4 1 7-1 0 1-6 2-2 0 0-1-2 2 2 0-3 4-4 4 0-2-1 0 0-1-1 3 1 1 0 2-2 2-4 4 2-4-1-2 1-4-2 2 0 3-2-1 2 2-2 5 1 0 0 2-1 6-4 4-5 1-3 3-2 1-3 2-1 2-6 3-3 3-3 3-2 4 0 4 0 4 1 4-1 3 1 6-1 4-1 2-2 4-1 1-2-1 0-3-2-1-1-5 0-4-1-2 2-4 0-3-2-5-1-1-5 3-1 0-1-3-2-1-5 0-4 0-3 0-2 1 0 2-1 2 1 1-1 1-1-1-2 1-3 0-2-3-4 0-3-1-3 1-3 1-6 4-4 2-4 3-1 3-1 3-1 3 0 2-2 0-2-1-3-2 0-2 0-4-2-4 0-3-1-4-2-2-3 0-5 5-2-2-2-2 0-3 0-3-2-2-1-2-1-2-7 0-1 3-3 0-9 0-7-4-5-3 0-1-5 1-5 0 1-3-2-3-1-1 0-1-2 0-1-2-3 0-1-1 1-3-1-6 0-7 1-1-1-2 0-4 1-5 0-2 4-5 2-4 1-4 5-5 3-4 4-5 4-6 2-4 0-3 1 0 5 1-2 5 2-2 2-4zM130 267l0 1 1 1 0 2-2 1-2 1-1 1-1-1 1-1 0-3 1-1 1-1 0-1zM128 263l0 1-2 0 0-1 0-1 2 0zM126 261l0 1-3-1 1 0zM122 258l1 2-1 0-2 0 0-1zM117 255l0 1-1 1-1-1 0-1 1 0zM245 63l2 0-2 2-3 1-1-1 0-1zM277 73l2 0 0 1-6 2-5 2-1-1 2-2 5-2zM374 30l-18 12-27 21 4 0 2 2 0 1 0 3 6-2 5-2-1 2 0 2 2 2-1 3-2 5 3 2-2 3-4 2 0-1-2-2 3-4-1-3 2-4-3 0-5 0-3-1-2-5-3 0-4-2-5 1-4-2-2-2-5 1-3 3-2 0-5 1-4 1-5 1 2-2 7-4 5-2-7 2-5 2-9 3 0 2-7 3-6 2-5 1-3 2-8 2-3 2-6 2-2 0-5 1-5 1-5 2-8 1 1-1 6-2 5-1 7-3 4 0 4-2 8-2 2-1 4-2 5-3 5-2-6 1 0-1-4 2 1-2-3 1 1-2-5 2-2 0 3-3 2-1 0-1-5 0-1-2-1 0 3-3 0-1 5-3 5-2 4-2 4 0 1 1 5-2 2 0 4-1 2-1-1-1 5-2-2 1-5 0-2 1-1-1-6 1-3-1 1-2-1-2 7-1 10-2 2 0-3 2 7 0 1-2-2-2 0-1 0-2-3-1 5-1 5 0 7-2 3-1 6-2 3 0 8-1 2 0 8-2 3 1 0 1 2 0 5 0-1 1 4 0 3 0 5 1 5 0 2 0 5 0 3 1zM247 50l1 1 2-1 2 1 2 1-1 0-4 1-1-1-3 0 0-1z",
  UY: "M561 563l2-1 5 4 2 0 5 4 4 3 3 3-2 3 2 3-1 3-4 3-3-1-2 1-4-2-3 0-3-3-1-4 1-1-1-5 0-6z",
  UZ: "M1019 150l-6-18 9-3 1 0 7 4 4 2 5 4 4 0 6-1 6 4 2 5 2 0 2 4 5 0 2 3 1 0 1-4 4-3 1-1 2 0-2 3 3 2 3-1 5 3-4 3-3 0-1 0-1-1 0-3-5 1 0 4-1 3-4-1 0 3 3 1 2 4 0 5-4-1-2 0-1-3-6-2-5-3-3-2-5-4-4-5-2-1-4 0-2-1-1-4-6-3-3 3-2 2 1 2z",
  VD: "M1260 324l3-3 5 0-2-4 6-4 0-8-2-3 0-6-2-4-4-5-4-5-5-7-6-3 1-2 2-2-2-5-6 0-3-5-4-5 2-1 4 0 4-1 3-3 2 3 4 1 1 3 2 2 5 2-5 5-2 5 0 4 5 6 5 8 5 4 4 4 3 11 1 11-3 3-4 4-3 5-5 6-2-4 1-4z",
  VE: "M531 355l0 2-2 2-5 2-3 1-1 2-4-2-3-1-1 1 2 1 0 4 1 4 3 1 1 1-4 2 0 2-2 1-3 2-1 1-4 1-2-3-1-6-2-2-1-2 2-3 0-1-1-2-1-4 1-4 1-2 1-3-2-1-2 0-4 0-1 1-3-5-3-1-6 0-1-2-1 0 0-1 1-3 0-2-1-1 0-3-3-1 2-3 1-4 1-2 2-2 1-3 3-1 0 1-3 1 2 3-1 3-2 3 1 5 2 0 2-5-2-2 1-4 5-3 0-3 2-1 1 4 3 0 2 3 0 2 4 0 5 0 2 2 4 1 2-2 1-1 5-1 5 0-4 2 2 3 3 0 3 3 1 5 2 0 2 1-4 4 0 2 1 2-1 1-3 1 0 3-1 1z",
  XK: "M880 148l0-2-1-1-1-1 0-1 1-1 1-1 1 0 1 1 1 1 1 1 0 1 0 1-1 0-2 1 0 1z",
  YD: "M1025 273l4 10 2 4-3 2 0 2 0 2-4 3-7 3-4 4-2 0-1 0-2 2-3 1-4 1-1 0-1 2-1 0 0 1-3 0-1 1-3 0-1-4 0-3-1-2-1-4-2-2 1-1-1-2 1-1-1-3 2-2 0-2 0-3 2 1 1 0 5 0 1 0 5 1 1-1 1 2 2-1 3-6 4-2z",
  ZA: "M868 553l3-2 1 1 1 3 2 0 2 1 2 0 4-3 1-21 2 1 2 5-1 4 1 2 3-1 2-2 2-2 2-3 2-1 2 0 1 2 4 0 3-1 0-2 1-2 3-1 1-2 2-4 4-4 6-4 2 0 2 1 1-1 3 1 1 8 1 4-2 6 1 2-2-1-2 0 0 2-2 2 0 2 3 3 2 0 1-3 3 0-1 4-1 5-1 2-4 3 0 1-3 3-1 3-3 4-5 5-3 4-4 2-4 2-2 0-1 2-2-1-2 1-5-1-2 1-2 0-4 2-4 1-3 2-1 0-2-2-1 0-2-3 0 1-1-1 1-4-1-3 1-1 0-4-2-6-2-4zM921 556l-2-2-2 1-2 2-3 4 3 4 2-1 0-1 3-1 1-2 1-3z",
  ZM: "M936 436l2 1 1 1 3 1 3 2 2 3 1 5-1 2-1 4 0 5-1 2-2 6 2 1-13 5 0 4-3 1-3 3 0 2-2 0-4 5-3 4-1 0-1-1-5-1-1 0 0-1-2-1-3 0-3 1-3-3-3-5 1-19 9 0 0-2 1-2-1-3 1-3-1-2 2 0 0 2 2 0 3 1 1 2 4 1 3-2 0 3 4 1 1 3 2 3 3 0 0-6-1 1-3-2-1-2 1-5 1-8-1-2 1-4 1-1 6-1z",
};

/** Equal Earth projection, the same as the borders in world-data.js. */
function onWorld([lon, lat]) {
  const [a, b, c, d] = [1.340264, -0.081106, 0.000893, 0.003796];
  const t = Math.asin((Math.sqrt(3) / 2) * Math.sin((lat * Math.PI) / 180));
  const u = t * t;
  const x = (2 * Math.sqrt(3) * ((lon * Math.PI) / 180) * Math.cos(t)) / (3 * (a + 3 * b * u + u ** 3 * (7 * c + 9 * d * u)));
  return [800 + 295.5 * x, 377 - 295.5 * t * (a + b * u + u ** 3 * (c + d * u))];
}

const countryName = new Intl.DisplayNames("zh-Hant", { type: "region" });
/** "JP", "日本" → JP */
function countryOf(name) {
  const same = { 韓國: "KR", 臺灣: "TW", 台灣: "TW", 阿聯: "AE", 沙烏地: "SA" };
  const code = WORLD[name] ? name : (same[name] ?? Object.keys(WORLD).find((c) => countryName.of(c) === name));
  if (!code) throw new Error(`地圖上沒有「${name}」；寫兩碼代號（如 JP），新加坡這類小國用 pins 標點`);
  return code;
}

/**
 * 世界地圖。values:{"台灣":72,"JP":65}（中文國名或兩碼代號）上色，bins:[25,50] 分級；
 * highlight:["台灣","日本"] 只標出國家、不分級；
 * pins:[{name, at:[經度,緯度], beat, below}] 標城市；routes:[["台北","東京"]] 連線（名稱要和 pins 相同）。
 */
CHARTS.world = (o, { w, h }) => {
  const values = Object.fromEntries(Object.entries(o.values ?? {}).map(([name, v]) => [countryOf(name), v]));
  const marked = [].concat(o.highlight ?? []).map(countryOf);
  const scaled = o.values ? shades(o, Object.values(values)) : null;
  const pins = o.pins ?? [];
  if (!scaled && !marked.length && !pins.length) missing("values、highlight 或 pins");

  const press = beat(o.beat ?? 0, "fade");
  const land = Object.entries(WORLD).filter(([c]) => values[c] == null && !marked.includes(c)).map(([, d]) => d).join("");
  const colored = [...marked.map((c) => [c, color(o.color ?? "accent"), ""]), ...Object.entries(values).map(([c, v]) => [c, scaled.fill(v), ` ${formatter(o)(v)}`])];
  const countries = colored.map(([c, fill, value]) => tag("path", { d: WORLD[c], class: "county", style: `fill: ${fill}` }, tag("title", {}, countryName.of(c) + value)));
  const spot = (name) => (pins.find((p) => p.name === name) ?? missing(`pins 裡的 ${name}`)).at;
  const routes = (o.routes ?? []).map(([from, to, b]) => {
    const arc = ([x0, y0], [x1, y1]) => {
      const lift = Math.hypot(x1 - x0, y1 - y0) * 0.22;
      return line(`M${round(x0)} ${round(y0)} Q${round((x0 + x1) / 2)} ${round((y0 + y1) / 2 - lift)} ${round(x1)} ${round(y1)}`, "route", { pathLength: 1, ...beat(b ?? o.beat ?? 0, "draw") });
    };
    const [p, q] = [spot(from), spot(to)];
    // the short way over the Pacific leaves the map on one side and comes back on the other
    const around = Math.abs(p[0] - q[0]) > 180 && 360 * Math.sign(p[0] - q[0]);
    if (around) return [arc(onWorld(p), onWorld([q[0] + around, q[1]])), arc(onWorld([p[0] - around, p[1]]), onWorld(q))];
    return arc(onWorld(p), onWorld(q));
  });
  const dots = pins.map((p, i) => {
    const [x, y] = onWorld(p.at);
    return tag("g", beat(p.beat ?? beatFor(o, i, p.name), "fade", delayFor(o, i)),
      tag("circle", { cx: x, cy: y, r: 10, class: "pt", style: `fill: ${color(p.color ?? "accent")}` }), text(x, p.below ? y + 38 : y - 20, p.name, "note middle pin-name"));
  });
  return tag("div", { class: "map", style: `height: ${round(h - (scaled ? 60 : 0))}px` }, svg(1600, 700, tag("g", press, line(land, "land"), countries), tag("svg", { width: 1600, height: 700 }, routes), dots)) + (scaled?.key ?? "");
};

/* =====================================================================
   DIAGRAMS — 圖解：只寫節點和關係，位置與連線自動算
   節點寫字串，或 {text, sub, kicker, tone, beat}；tone：strong soft plain，或色名 accent-2 accent-3 accent-4 muted
   ===================================================================== */

const nodeOf = (n, tone = "plain") => ({ tone, ...(typeof n === "string" ? { text: n } : n) });

/** Size a node needs for its words when it may be at most `limit` wide. */
function nodeSize(n, limit = 420) {
  const widest = Math.max(textWidth(n.text, 34), textWidth(n.sub ?? "", 25), textWidth(n.kicker ?? "", 25));
  const w = Math.min(limit, widest + 64);
  const lines = (s, size) => (s ? Math.ceil(textWidth(s, size) / (w - 56)) : 0);
  return { w, h: 48 + lines(n.text, 34) * 48 + lines(n.sub, 25) * 40 + (n.kicker ? 36 : 0) };
}
/** All nodes of one diagram get the size of the largest: tidier than individual sizes. */
function sameSize(nodes, limit) {
  const sizes = nodes.map((n) => nodeSize(n, limit));
  return { w: Math.max(...sizes.map((s) => s.w)), h: Math.max(...sizes.map((s) => s.h)) };
}

/** A placed node: x, y is its centre. */
function nodeBox(n, press) {
  const solid = PALETTE.slice(1).includes(n.tone);
  const cls = ["node", { strong: "fill", soft: "soft" }[n.tone], solid && "solid", n.round && "circle"].filter(Boolean).join(" ");
  const paint = solid ? `; --c: ${color(n.tone)}; --on: ${onColor(color(n.tone))}` : "";
  const place = `left: ${round(n.x - n.w / 2)}px; top: ${round(n.y - n.h / 2)}px; width: ${round(n.w)}px; height: ${round(n.h)}px${paint}`;
  return tag("div", { class: cls, style: place, ...press }, n.kicker && tag("small", { class: "over" }, esc(n.kicker)), esc(n.text), n.sub && tag("small", {}, esc(n.sub)));
}

/** Point where the line from a node's centre towards (x, y) leaves the node, `gap` further out. */
function edgePoint(n, x, y, gap = 0) {
  const [dx, dy] = [x - n.x, y - n.y];
  const length = Math.hypot(dx, dy) || 1;
  const inside = n.round ? n.w / 2 / length : Math.min(n.w / 2 / Math.abs(dx || 1e-9), n.h / 2 / Math.abs(dy || 1e-9));
  const t = inside + gap / length;
  return [n.x + dx * t, n.y + dy * t];
}

/** Arrow head whose tip is at (x, y), pointing in the direction of (dx, dy). */
function arrowHead([x, y], dx, dy) {
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return line("M0 0 l-20 -10 v20 Z", "head", { transform: `translate(${round(x)} ${round(y)}) rotate(${round(angle)})` });
}

/**
 * A link between two placed nodes. bend (−1…1) curves it to one side; text sits on the middle.
 * hot = accent colour, dash = dashed, arrow = false for a plain line.
 */
function link(a, b, { bend = 0, text: label, hot, dash, arrow = true } = {}, press) {
  const [mx, my] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
  const [cx, cy] = [mx - (b.y - a.y) * bend, my + (b.x - a.x) * bend];
  const from = edgePoint(a, cx, cy, 6);
  const to = edgePoint(b, cx, cy, arrow ? 8 : 6);
  const back = Math.hypot(to[0] - cx, to[1] - cy) || 1;
  const stop = arrow ? [to[0] + ((cx - to[0]) / back) * 14, to[1] + ((cy - to[1]) / back) * 14] : to;
  const d = `M${from.map(round).join(" ")} Q${round(cx)} ${round(cy)} ${stop.map(round).join(" ")}`;
  const top = [0.25 * from[0] + 0.5 * cx + 0.25 * to[0], 0.25 * from[1] + 0.5 * cy + 0.25 * to[1]];
  const flat = Math.abs(b.y - a.y) < 40 || bend;
  return tag("g", { class: ["wire", hot && "hot", dash && "dashed"].filter(Boolean).join(" "), ...press },
    line(d), arrow && arrowHead(to, to[0] - cx, to[1] - cy), label && text(top[0], top[1] + (flat && !bend ? -18 : 9), label, "wire-label"));
}

const diagram = ({ w, h }, wires, nodes) =>
  tag("div", { class: "diagram", style: `width: ${round(w)}px; height: ${round(h)}px` }, svg(w, h, wires), nodes);

/**
 * 樹狀圖（決策樹、組織圖）。root:{text, sub, children:[{text, edge:"是", hot:true, children:[…]}]}。
 * step:true 一下一層。
 */
CHARTS.tree = (o, box) => {
  need(o, "root");
  const levels = [];
  let leaves = 0;
  const visit = (raw, depth, parent) => {
    const n = { ...nodeOf(raw, ["strong", "soft"][depth]), depth, parent };
    (levels[depth] ??= []).push(n);
    const children = (raw.children ?? []).map((c) => visit(c, depth + 1, n));
    n.column = children.length ? (children[0].column + children.at(-1).column) / 2 : leaves++;
    return n;
  };
  visit(o.root, 0, null);
  const all = levels.flat();
  const column = box.w / leaves;
  const sizes = levels.map((l, depth) => sameSize(l, Math.max(column, box.w / Math.max(l.length, 1) / (depth ? 1.15 : 1)) - 28));
  const gap = Math.min(130, (box.h - sum(sizes.map((s) => s.h))) / Math.max(1, levels.length - 1));
  let top = (box.h - sum(sizes.map((s) => s.h)) - gap * (levels.length - 1)) / 2;
  levels.forEach((l, depth) => {
    const { w, h } = sizes[depth];
    l.forEach((n) => Object.assign(n, { w, h, x: (n.column + 0.5) * column, y: top + h / 2 }));
    top += h + gap;
  });
  const press = (n) => n.beat ?? (o.beat ?? 0) + (o.step ? n.depth : 0);
  const wires = all.filter((n) => n.parent).map((n) => {
    const [x0, y0, x1, y1] = [n.parent.x, n.parent.y + n.parent.h / 2, n.x, n.y - n.h / 2];
    const bus = round(y0 + (y1 - y0) * 0.45);
    return tag("g", { class: n.hot ? "wire hot" : "wire", ...beat(press(n), "fade") },
      line(`M${round(x0)} ${round(y0)} V${bus} H${round(x1)} V${round(y1)}`), n.edge && text(x1, bus + 34, n.edge, "wire-label"));
  });
  // highlighted links go on top of the shared lines
  wires.sort((a, b) => a.includes("wire hot") - b.includes("wire hot"));
  return diagram(box, wires, all.map((n) => nodeBox(n, beat(press(n), "pop"))));
};

/** 心智圖。center，branches:[{text, children:["…"]}]；前一半放左邊、後一半放右邊。step:true 一下一支。 */
CHARTS.mind = (o, box) => {
  need(o, "center", "branches");
  const center = { ...nodeOf(o.center, "strong"), x: box.w / 2, y: box.h / 2 };
  Object.assign(center, nodeSize(center), { h: 130, w: nodeSize(center).w + 50, round: false });
  const branches = o.branches.map((b) => nodeOf(b, "soft"));
  const size = sameSize(branches, 360);
  const half = Math.ceil(branches.length / 2);
  const wires = [];
  const nodes = [];
  branches.forEach((b, i) => {
    const left = i < half;
    const [count, k] = left ? [half, i] : [branches.length - half, i - half];
    const dir = left ? -1 : 1;
    const press = b.beat ?? beatFor(o, i, b.text);
    const row = box.h / count;
    Object.assign(b, size, { x: center.x + dir * (center.w / 2 + 110 + size.w / 2), y: (k + 0.5) * row });
    const curve = (x0, y0, x1, y1) => line(`M${round(x0)} ${round(y0)} C${round((x0 + x1) / 2)} ${round(y0)} ${round((x0 + x1) / 2)} ${round(y1)} ${round(x1)} ${round(y1)}`);
    const [start, end] = [b.x - (dir * b.w) / 2, b.x + (dir * b.w) / 2];
    const leaves = b.children ?? [];
    const step = Math.min(62, row / Math.max(1, leaves.length));
    const twigs = leaves.map((leaf, j) => {
      const y = b.y + (j - (leaves.length - 1) / 2) * step;
      return [curve(end, b.y, end + dir * 70, y), text(end + dir * 84, y + 10, leaf, left ? "note end" : "note")];
    });
    wires.push(tag("g", { class: "wire", ...beat(press, "fade", o.step ? 0 : i * 0.1) }, curve(center.x + (dir * center.w) / 2 - dir * 10, center.y, start, b.y), twigs));
    nodes.push(nodeBox(b, beat(press, "pop", o.step ? 0 : i * 0.1)));
  });
  return diagram(box, wires, [...nodes, nodeBox(center, beat(0, "pop"))]);
};

/** Place nodes evenly on an ellipse, starting at 12 o'clock. */
function onEllipse(nodes, { w, h }) {
  const { w: nw, h: nh } = sameSize(nodes, Math.min(380, w * 0.3));
  const [rx, ry] = [Math.min((w - nw) / 2, (h - nh) * 0.95), (h - nh) / 2];
  nodes.forEach((n, i) => {
    const a = (i / nodes.length) * Math.PI * 2;
    Object.assign(n, { w: nw, h: nh, x: w / 2 + rx * Math.sin(a), y: h / 2 - ry * Math.cos(a) });
  });
  return { rx, ry };
}

/** 循環圖。items:[{text, sub, kicker}]，順時針；center 是中間的字；一下一步寫 step:true。 */
CHARTS.cycle = (o, box) => {
  need(o, "items");
  const nodes = o.items.map((n) => nodeOf(n));
  const { rx, ry } = onEllipse(nodes, box);
  const n = nodes.length;
  const inside = (p, b, gap) => Math.abs(p[0] - b.x) < b.w / 2 + gap && Math.abs(p[1] - b.y) < b.h / 2 + gap;
  const wires = nodes.map((a, i) => {
    const b = nodes[(i + 1) % n];
    // follow the ellipse and keep the part that is outside both nodes
    const arc = Array.from({ length: 61 }, (_, k) => ((i + k / 60) / n) * Math.PI * 2)
      .map((t) => [box.w / 2 + rx * Math.sin(t), box.h / 2 - ry * Math.cos(t)])
      .filter((p) => !inside(p, a, 10) && !inside(p, b, 14));
    if (arc.length < 4) return "";
    const tip = arc.at(-1);
    const before = arc.at(-3);
    return tag("g", { class: "wire", ...beat(beatFor(o, Math.min(i + 1, n - 1), a.text), "fade") }, line(pathOf(arc.slice(0, -2))), arrowHead(tip, tip[0] - before[0], tip[1] - before[1]));
  });
  const center = o.center && text(box.w / 2, box.h / 2 + 16, o.center, "note middle large em-fill");
  return diagram(box, [wires, center], nodes.map((x, i) => nodeBox(x, beat(x.beat ?? beatFor(o, i, x.text), "pop", delayFor(o, i)))));
};

/** 中心輻射圖。center，items:["…"]；arrows:false 不畫箭頭。 */
CHARTS.hub = (o, box) => {
  need(o, "center", "items");
  const nodes = o.items.map((n) => nodeOf(n));
  onEllipse(nodes, box);
  const center = { ...nodeOf(o.center, "strong"), x: box.w / 2, y: box.h / 2, w: 270, h: 270, round: true };
  const press = (n, i) => n.beat ?? beatFor(o, i, n.text);
  const wires = nodes.map((n, i) => link(center, n, { arrow: o.arrows !== false }, beat(press(n, i), "fade", delayFor(o, i, 0.08))));
  return diagram(box, wires, [nodeBox(center, beat(0, "zoom")), ...nodes.map((n, i) => nodeBox(n, beat(press(n, i), "pop", delayFor(o, i, 0.08))))]);
};

/**
 * 節點連線圖（研究架構、狀態圖、關係網絡）。nodes:{id:{text, at:[欄,列], …}}，欄列從 1 開始、可以寫 1.5；
 * links:[[from, to, {text, hot, dash, bend, beat, arrow}]]，to 也可以是座標 [欄,列]（指向一條線的中點）；round:true 用圓形節點；arrows:false 都不畫箭頭。
 */
CHARTS.graph = (o, box) => {
  need(o, "nodes", "links");
  const nodes = Object.fromEntries(Object.entries(o.nodes).map(([id, n]) => [id, { round: o.round, ...nodeOf(n) }]));
  const list = Object.values(nodes);
  const [cols, rows] = [0, 1].map((k) => Math.max(...list.map((n) => n.at[k])));
  const cell = { w: box.w / cols, h: box.h / rows };
  const size = sameSize(list.filter((n) => !n.size), cell.w * 0.78);
  const spot = ([col, row]) => ({ x: (col - 0.5) * cell.w, y: (row - 0.5) * cell.h });
  for (const n of list) {
    const side = n.size ?? Math.min(Math.max(size.w, size.h), 240);
    Object.assign(n, n.round ? { w: side, h: side } : size, spot(n.at));
  }
  const find = (id) => (Array.isArray(id) ? { ...spot(id), w: 0, h: 0 } : (nodes[id] ?? missing(`nodes: ${id}`)));
  const wires = o.links.map(([a, b, style = {}]) => {
    const [from, to] = [find(a), find(b)];
    const press = style.beat ?? Math.max(from.beat ?? 0, to.beat ?? 0);
    return link(from, to, { arrow: o.arrows !== false, ...style }, beat(press, "fade"));
  });
  return diagram(box, wires, list.map((n) => nodeBox(n, beat(n.beat ?? 0, "pop"))));
};

/** 分層架構。layers:[{name, nodes:["…"]}] 由上到下；links:[[上層節點, 下層節點]]。step:true 一下一層。 */
CHARTS.layers = (o, box) => {
  need(o, "layers");
  const gap = 46;
  const row = (box.h - gap * (o.layers.length - 1)) / o.layers.length;
  const left = Math.max(...o.layers.map((l) => textWidth(l.name, 32))) + 80;
  const byName = {};
  const bands = o.layers.map((layer, i) => {
    const y = i * (row + gap);
    const press = beatFor(o, i, layer.name);
    const step = (box.w - left - 20) / layer.nodes.length;
    const nodes = layer.nodes.map((raw, j) => {
      const n = nodeOf(raw);
      Object.assign(n, { w: Math.min(step - 30, 420), h: Math.min(row - 50, nodeSize(n, step - 30).h + 6), x: left + (j + 0.5) * step, y: y + row / 2, press });
      byName[n.text] = n;
      return nodeBox(n, beat(press, "pop", j * 0.08));
    });
    const paint = `--c: ${color(["accent-4", "accent", "accent-2", "accent-3"][i % 4])}; top: ${round(y)}px; height: ${round(row)}px`;
    return [tag("div", { class: "layer", style: paint, ...beat(press, "fade") }, esc(layer.name)), nodes];
  });
  const find = (name) => byName[name] ?? missing(`nodes: ${name}`);
  const wires = (o.links ?? []).map(([a, b]) => {
    const [from, to] = [find(a), find(b)];
    const [y0, y1] = [from.y + from.h / 2 + 4, to.y - to.h / 2 - 6].map(round);
    const mid = round((y0 + y1) / 2);
    const d = `M${round(from.x)} ${y0} C${round(from.x)} ${mid} ${round(to.x)} ${mid} ${round(to.x)} ${y1 - 14}`;
    return tag("g", { class: "wire", ...beat(Math.max(from.press, to.press), "fade", 0.3) }, line(d), arrowHead([to.x, y1], 0, 1));
  });
  return diagram(box, wires, bands);
};

/** 時序圖。actors:["…"]，messages:[[誰, 給誰, 內容, "reply"?]]，加 reply 是虛線回應。通常寫 beat:1, step:true。 */
CHARTS.sequence = (o, box) => {
  need(o, "actors", "messages");
  const step = box.w / o.actors.length;
  const X = (name) => (Math.max(o.actors.indexOf(name), 0) + 0.5) * step;
  const row = Math.min(96, (box.h - 150) / o.messages.length);
  const actors = o.actors.map((n, i) => nodeBox({ ...nodeOf(n, i ? "plain" : "strong"), x: X(n), y: 45, w: Math.min(step - 40, 320), h: 90 }, beat(0, "fade")));
  const lifelines = line(o.actors.map((n) => `M${round(X(n))} 100 V${round(box.h)}`).join(" "), "lifeline");
  const messages = o.messages.map(([a, b, words, reply], i) => {
    for (const n of [a, b]) if (!o.actors.includes(n)) throw new Error(`actors 裡沒有 "${n}"`);
    const [x0, x1, y] = [X(a), X(b), round(170 + i * row)];
    const dir = Math.sign(x1 - x0);
    return tag("g", { class: reply ? "wire reply" : "wire hot", ...beat(beatFor(o, i, null), "fade") }, line(`M${round(x0)} ${y} H${round(x1 - dir * 16)}`), arrowHead([x1, y], dir, 0), text((x0 + x1) / 2, y - 16, words, "wire-label"));
  });
  return diagram(box, [lifelines, messages], actors);
};

/** 資料庫關係圖。tables:{users:{at:[欄,列], fields:["🔑 id","name"]}}，links:[["courses.teacher_id","users.id"]] 接在欄位上。 */
CHARTS.tables = (o, box) => {
  need(o, "tables", "links");
  const [head, row] = [60, 54];
  const list = Object.entries(o.tables).map(([name, t]) => ({ name, ...t }));
  const cols = Math.max(...list.map((t) => t.at[0]));
  const w = Math.min(420, (box.w / cols) * 0.74);
  const step = (box.w - w) / Math.max(1, cols - 1);
  for (let c = 1; c <= cols; c++) {
    const column = list.filter((t) => t.at[0] === c).sort((a, b) => a.at[1] - b.at[1]);
    const heights = column.map((t) => head + t.fields.length * row);
    const gap = (box.h - sum(heights)) / (column.length + 1);
    let y = gap;
    column.forEach((t, i) => {
      Object.assign(t, { x: (c - 1) * step, y, h: heights[i] });
      y += heights[i] + gap;
    });
  }
  const port = (ref) => {
    const [name, field] = ref.split(".");
    const t = list.find((x) => x.name === name);
    const k = t?.fields.findIndex((f) => f.split(" ").at(-1) === field) ?? -1;
    if (k < 0) throw new Error(`tables 裡沒有 "${ref}"`);
    return { t, y: t.y + head + (k + 0.5) * row };
  };
  const wires = o.links.map(([a, b]) => {
    const [p, q] = [port(a), port(b)].sort((m, n) => m.t.x - n.t.x);
    // tables in the same column are joined on their right side
    const same = p.t.x === q.t.x;
    const [x0, x1] = [p.t.x + w, same ? q.t.x + w : q.t.x];
    const mid = same ? x0 + 80 : (x0 + x1) / 2;
    const d = `M${round(x0)} ${round(p.y)} C${round(mid)} ${round(p.y)} ${round(mid)} ${round(q.y)} ${round(x1)} ${round(q.y)}`;
    return tag("g", { class: "wire", ...beat(o.linkBeat ?? o.beat ?? 0, "fade") }, line(d), tag("circle", { cx: x0, cy: p.y, r: 7 }), tag("circle", { cx: x1, cy: q.y, r: 7 }));
  });
  const tables = list.map((t, i) => tag("div", { class: "db-table", style: `left: ${round(t.x)}px; top: ${round(t.y)}px; width: ${round(w)}px`, ...beat(o.beat ?? 0, "pop", i * 0.1) }, tag("b", {}, esc(t.name)), t.fields.map((f) => tag("span", {}, esc(f)))));
  return diagram(box, wires, tables);
};

/** 魚骨圖。problem，bones:[[類別,["原因",…]]]，單數在上、雙數在下。step:true 一下一組。 */
CHARTS.fishbone = (o, box) => {
  need(o, "problem", "bones");
  const problem = { ...nodeOf(o.problem, "strong"), w: 320, h: 200 };
  Object.assign(problem, { x: box.w - problem.w / 2, y: box.h / 2 });
  const pairs = Math.ceil(o.bones.length / 2);
  const end = box.w - problem.w - 10;
  const step = (end - 40) / pairs;
  const spine = tag("g", { class: "wire ink bold", ...beat(0, "fade") }, line(`M0 ${round(problem.y)} H${round(end - 16)}`), arrowHead([end, problem.y], 1, 0));
  const reach = box.h / 2 - 80;
  const bones = o.bones.map(([name, causes], i) => {
    const up = i % 2 ? 1 : -1;
    const foot = 20 + (Math.floor(i / 2) + 1) * step;
    const lean = step * 0.34;
    const at = (t) => [foot - lean * t, problem.y + up * reach * t];
    const press = beatFor(o, i, name);
    const twigs = causes.map((cause, j) => {
      const [x, y] = at((j + 0.8) / (causes.length + 0.4));
      const length = Math.min(textWidth(cause, 28) + 20, step * 0.62);
      return [line(`M${round(x)} ${round(y)} h${round(-length)}`, "twig"), text(x - length, y - 10, cause, "note")];
    });
    const n = { ...nodeOf(name), w: textWidth(name, 34) + 70, h: 74, x: at(1)[0], y: at(1)[1] + up * 36 };
    return [tag("g", { class: "wire", ...beat(press, "fade", delayFor(o, i)) }, line(pathOf([at(1), at(0)])), twigs), nodeBox(n, beat(press, "pop", delayFor(o, i)))];
  });
  return diagram(box, [spine, bones.map((b) => b[0])], [nodeBox(problem, beat(0, "pop")), bones.map((b) => b[1])]);
};

/** 金字塔（由上到下）。items:[[名稱, 說明]]；step:true 由下往上一下一層。 */
CHARTS.pyramid = (o, { w, h }) => {
  need(o, "items");
  const n = o.items.length;
  const [row, wide] = [h / n, w * 0.56];
  const rows = o.items.map(([name, words], i) => {
    const fill = tint("accent", 100 - (i * 60) / n);
    // the top level is cut flat so that its name fits
    const [top, bottom] = [i, i + 1].map((k) => 50 - (18 + (k / n) * 82) / 2);
    const cut = `clip-path: polygon(${round(top)}% 0, ${round(100 - top)}% 0, ${round(100 - bottom)}% 100%, ${round(bottom)}% 100%)`;
    const press = beat((o.beat ?? 0) + (o.step ? n - 1 - i : 0), "fade", o.step ? 0 : (n - 1 - i) * 0.1);
    return tag("div", { class: "pyramid-row", style: `height: ${round(row)}px; grid-template-columns: ${round(wide)}px 1fr`, ...press }, tag("b", { class: "on-fill", style: `${filled(fill)}; ${cut}` }, esc(name)), tag("div", {}, words && tag("span", { class: "sub" }, esc(words))));
  });
  return tag("div", { class: "pyramid" }, rows);
};

/** 連連看。left、right 是兩排的文字；pairs:[[左,右],…] 從 1 開始的編號；beat 第一條線第幾下（預設 1），step:true 一下連一條。 */
CHARTS.match = (o, box) => {
  need(o, "left", "right", "pairs");
  const column = (names, right) => {
    const row = box.h / names.length;
    const nodes = names.map((n) => nodeOf(n));
    const size = { w: box.w * 0.33, h: Math.min(130, row - 24) };
    return nodes.map((n, i) => ({ ...n, ...size, x: right ? box.w - size.w / 2 : size.w / 2, y: (i + 0.5) * row }));
  };
  const [left, right] = [column(o.left), column(o.right, true)];
  const wires = o.pairs.map(([a, b], i) => {
    const [from, to] = [left[a - 1], right[b - 1]];
    if (!from || !to) throw new Error(`pairs 的 [${a}, ${b}] 超出範圍`);
    const [x0, x1] = [from.x + from.w / 2, to.x - to.w / 2];
    const press = (o.beat ?? 1) + (o.step ? i : 0);
    return tag("g", { class: "wire hot bold", ...beat(press, "fade", 0) }, line(`M${round(x0)} ${round(from.y)} L${round(x1)} ${round(to.y)}`, "thread"), [[x0, from.y], [x1, to.y]].map(([cx, cy]) => tag("circle", { cx, cy, r: 13 })));
  });
  return diagram(box, wires, [...left, ...right].map((n) => nodeBox(n, beat(0, "fade"))));
};

/* =====================================================================
   CODE — 程式碼上色：<pre class="code" data-lang="python" data-mark="9:1 12-13:3">原始碼</pre>
   data-mark="列:第幾下"；data-diff 讓 + 和 - 開頭的列變綠和紅；class="plain" 不顯示列號
   ===================================================================== */
const WORDS = {
  python: "and as async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield",
  js: "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield interface type implements enum",
  json: "true false null",
  sql: "select from where and or not in as on join left right inner outer group order by limit insert into values update set delete create table primary key references null is desc asc distinct count sum avg max min having union",
  bash: "if then else fi for do done while case esac function export echo cd sudo",
};
const COMMENT = { python: "#.*", bash: "#.*", js: "//.*|/\\*[^]*?\\*/", sql: "--.*", json: "(?!)" };

/** Splits source into coloured spans. Good enough for slides; unknown languages stay plain. */
function colorize(source, lang) {
  if (!WORDS[lang]) return esc(source);
  const words = WORDS[lang].split(" ").join("|");
  const parts = [
    ["rem", COMMENT[lang]],
    ["str", "\"\"\"[^]*?\"\"\"|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`"],
    ["key", `\\b(?:${words})\\b`],
    ["lit", "\\b\\d[\\d_.]*\\b"],
    ["fn", "\\b\\w+(?=\\()"],
    ["type", "\\b[A-Z]\\w*[a-z]\\w*\\b"],
  ];
  const pattern = new RegExp(parts.map(([name, re]) => `(?<${name}>${re})`).join("|"), lang === "sql" ? "gi" : "g");
  let out = "";
  let end = 0;
  for (const m of source.matchAll(pattern)) {
    const [kind] = Object.entries(m.groups).find(([, v]) => v !== undefined);
    // a token over several lines is closed and opened again on each line
    out += esc(source.slice(end, m.index)) + m[0].split("\n").map((s) => tag("span", { class: kind }, esc(s))).join("\n");
    end = m.index + m[0].length;
  }
  return out + esc(source.slice(end));
}

/** "9:1 12-13:3" → Map(9 → 1, 12 → 3, 13 → 3) */
function marksOf(text = "") {
  const marks = new Map();
  for (const part of text.split(/[\s,]+/).filter(Boolean)) {
    const [range, press = "0"] = part.split(":");
    const [from, to = from] = range.split("-").map(Number);
    for (let n = from; n <= to; n++) marks.set(n, press);
  }
  return marks;
}

function drawCode(pre) {
  const { lang, mark, diff } = pre.dataset;
  const source = pre.textContent.replace(/^\n+|\s+$/g, "");
  const marks = marksOf(mark);
  pre.innerHTML = colorize(source, lang).split("\n").map((html, i) => {
    const sign = diff !== undefined && { "+": " add", "-": " del" }[html[0]];
    const band = marks.has(i + 1) ? tag("i", { class: "hl", ...beat(marks.get(i + 1), "fade") }) : "";
    return `<span class="l${sign || ""}">${band}${html || " "}</span>`;
  }).join("");
}

/* =====================================================================
   WIDGETS — 會動或可以點的零件；點它們不會換頁
   ===================================================================== */

/** Restart a CSS animation class. */
function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

// ---------- 數字跑動：data-count="1280" data-decimals data-prefix data-suffix data-sep ----------
const counting = new WeakMap(); // element → its latest run, so that an older one stops
function countUp(el, animate) {
  const { count, decimals = 0, prefix = "", suffix = "" } = el.dataset;
  const digits = { minimumFractionDigits: +decimals, maximumFractionDigits: +decimals, useGrouping: "sep" in el.dataset };
  const show = (v) => (el.textContent = prefix + v.toLocaleString("en-US", digits) + suffix);
  const run = {};
  counting.set(el, run);
  if (!animate) return show(+count);
  const [start, duration] = [performance.now(), 1200];
  const step = (now) => {
    if (counting.get(el) !== run) return;
    const p = Math.min(1, Math.max(0, now - start) / duration);
    show(count * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(step);
  };
  step(start);
}

// ---------- 打字效果：data-type="45"（每個字幾毫秒） ----------
const typing = new WeakMap();
function typeOut(el, animate) {
  const state = typing.get(el) ?? { full: el.textContent };
  typing.set(el, state);
  clearInterval(state.timer);
  el.classList.toggle("typing", animate);
  if (!animate) return void (el.textContent = state.full);
  let n = 0;
  el.textContent = "";
  state.timer = setInterval(() => {
    el.textContent = state.full.slice(0, ++n);
    if (n < state.full.length) return;
    clearInterval(state.timer);
    el.classList.remove("typing");
  }, parseFloat(el.dataset.type) || 45);
}

// ---------- 倒數計時：data-timer="300"，換到那一頁才開始 ----------
let timerId;
function startTimers(slide) {
  clearInterval(timerId);
  const timers = [...slide.querySelectorAll("[data-timer]")];
  if (!timers.length) return;
  const start = Date.now();
  const two = (n) => String(n).padStart(2, "0");
  const tick = () =>
    timers.forEach((el) => {
      const left = Math.max(0, el.dataset.timer - Math.floor((Date.now() - start) / 1000));
      el.textContent = `${two(Math.floor(left / 60))}:${two(left % 60)}`;
      el.classList.toggle("done", left === 0);
    });
  tick();
  timerId = setInterval(tick, 250);
}

/** <video data-autoplay> plays while its slide is on screen; every other video pauses. */
function playVideos(slide) {
  document.querySelectorAll("video").forEach((video) => {
    if (!slide.contains(video)) return video.pause();
    if (!("autoplay" in video.dataset)) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  });
}

// ---------- 抽籤轉盤：<div class="wheel" data-items="甲,乙,丙" data-out="結果元素的 id"></div> ----------
function buildWheel(wheel) {
  const items = (wheel.dataset.items ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const [c, r, step] = [310, 300, 360 / items.length];
  const slices = items.map((item, i) => {
    // the last slice must not have the colour of the first one next to it
    const k = i === items.length - 1 && items.length % PALETTE.length === 1 ? 1 : i % PALETTE.length;
    const paint = color(PALETTE[k]);
    const middle = (i + 0.5) * step;
    const [x, y] = polar(c, c, r * 0.62, middle).map(round);
    return [
      line(slice(c, c, r, i * step, (i + 1) * step), "slice", { style: `fill: ${paint}` }),
      tag("text", { x, y: y + 12, "text-anchor": "middle", transform: `rotate(${round(middle)} ${x} ${y})`, style: `fill: ${onColor(paint)}` }, esc(item)),
    ];
  });
  wheel.innerHTML = tag("svg", { class: "disc", viewBox: "0 0 620 620" }, slices) + '<i class="pointer"></i><b class="hub">轉</b>';
  Object.assign(wheel, { items, turned: 0 });
}
function spinWheel(wheel) {
  if (wheel.busy) return;
  const step = 360 / wheel.items.length;
  const pick = Math.floor(Math.random() * wheel.items.length);
  // six full turns, then stop with the middle of the picked slice under the pointer
  wheel.turned += 360 * 6 - (wheel.turned % 360) + 360 - (pick + 0.5) * step;
  wheel.busy = true;
  wheel.querySelector(".disc").style.transform = `rotate(${wheel.turned}deg)`;
  setTimeout(() => {
    wheel.busy = false;
    const out = document.getElementById(wheel.dataset.out);
    if (!out) return;
    out.textContent = wheel.items[pick];
    replay(out, "bump");
  }, 4200);
}

// ---------- 分頁標籤：.tabs > .tab-bar > button＋.tab-panel ----------
function switchTab(button) {
  const tabs = button.closest(".tabs");
  const index = [...tabs.querySelectorAll(".tab-bar button")].indexOf(button);
  for (const part of [".tab-bar button", ".tab-panel"]) {
    tabs.querySelectorAll(part).forEach((el, i) => el.classList.toggle("active", i === index));
  }
}

// ---------- 計分：<div class="score"><button data-d="-1">−</button><b>0</b><button data-d="1">+</button></div> ----------
function changeScore(button) {
  const number = button.parentElement.querySelector("b");
  number.textContent = Math.max(0, (parseInt(number.textContent, 10) || 0) + +button.dataset.d);
  replay(number, "bump");
}

// ---------- 搶答題板：<div class="board"><button data-q="題目">100</button></div>，分數 → 題目 → 已用過 → 分數 ----------
function openQuestion(button) {
  button.dataset.points ??= button.textContent;
  button.dataset.state = { open: "used", used: "" }[button.dataset.state] ?? "open";
  button.textContent = button.dataset.state === "open" ? button.dataset.q : button.dataset.points;
  button.blur(); // so that the space bar turns the page again
}

function setUpWidgets() {
  document.querySelectorAll("[data-icon]").forEach(drawIcon);
  document.querySelectorAll("[data-chart]").forEach(drawChart);
  document.querySelectorAll("pre.code").forEach(drawCode);
  document.querySelectorAll("table:has([data-bar])").forEach(drawTableBars);
  document.querySelectorAll(".wheel").forEach(buildWheel);

  const clicks = { ".tab-bar button": switchTab, ".score button": changeScore, ".wheel": spinWheel, ".board button": openQuestion };
  document.addEventListener("click", (e) => {
    for (const [selector, act] of Object.entries(clicks)) {
      const el = e.target.closest?.(selector);
      if (el) return act(el);
    }
  });
  // 前後對比滑桿：<div class="compare"><input type="range"></div>
  document.addEventListener("input", (e) => e.target.closest?.(".compare")?.style.setProperty("--pos", `${e.target.value}%`));
}

/* =====================================================================
   DECK — 換頁、出場順序、縮放、全螢幕、講稿
   操作：→ / 空白 / Enter / PageDown / 點畫面右側 / 左滑 = 下一步
         ← / Backspace / PageUp / 點畫面左側 1/3 / 右滑 = 上一步
         Home / End = 第一張 / 最後一張；F = 全螢幕；N = 講稿；#5 = 跳到第 5 張
   ===================================================================== */

applyUrlStyle();
loadFont();
setUpWidgets(); // charts first: their parts have a data-b too

/** Interface parts are created here, so deck files contain slides only. */
function ensure(id, name, html = "") {
  const el = document.getElementById(id) ?? Object.assign(document.createElement(name), { id, innerHTML: html });
  if (!el.isConnected) document.body.append(el);
  return el;
}
const FULLSCREEN_ICON =
  '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>';
const stage = document.getElementById("stage");
const notes = ensure("notes", "div");
const progress = ensure("progress", "div");
const fullscreenButton = ensure("fs-btn", "button", FULLSCREEN_ICON);
fullscreenButton.setAttribute("aria-label", "全螢幕");

// ---------- slides and their beats ----------
const beatOf = (el) => parseInt(el.closest("[data-b]")?.dataset.b, 10) || 0;

/** Each slide with the elements that have a beat, when they start, and the number of presses it takes. */
const slides = [...document.querySelectorAll(".slide")].map((el) => {
  const seen = {};
  const parts = [...el.querySelectorAll("[data-b]")].map((part) => {
    const b = beatOf(part);
    const order = (seen[b] = (seen[b] ?? -1) + 1);
    // elements on the same beat start one after another unless data-at says when
    return { el: part, b, delay: part.dataset.at ?? (order * (b === 0 ? 0.1 : 0.12)).toFixed(2) };
  });
  return { el, parts, last: Math.max(0, ...parts.map((p) => p.b)) };
});
// page numbers: the order in the deck; in the layout pages the name of the layout
slides.forEach(({ el }, i) => el.querySelectorAll(".pg").forEach((pg) => (pg.textContent = el.dataset.layout ?? i + 1)));

let current = -1;
let beatNow = 0;

/** Show slide i at beat b. animate only when stepping forward by one. */
function show(i, b, animate) {
  const changed = i !== current;
  const { el: slide, parts } = slides[i];
  [current, beatNow] = [i, b];
  slides.forEach((s, k) => s.el.classList.toggle("current", k === i));
  if (changed) {
    startTimers(slide);
    playVideos(slide);
  }
  slide.classList.toggle("instant", !animate);
  for (const part of parts) {
    part.el.style.transitionDelay = animate && part.b === b ? `${part.delay}s` : "0s";
    part.el.classList.toggle("on", part.b <= b);
  }
  for (const [selector, run] of [["[data-count]", countUp], ["[data-type]", typeOut]]) {
    slide.querySelectorAll(selector).forEach((el) => beatOf(el) <= b && run(el, animate && beatOf(el) === b));
  }
  if (!animate) {
    void slide.offsetWidth; // apply the state before transitions come back
    slide.classList.remove("instant");
  }
  notes.innerHTML = `<b>${i + 1} / ${slides.length}</b>　${slide.dataset.notes ?? ""}`;
  progress.style.width = `${((i + 1) / slides.length) * 100}%`;
  history.replaceState(null, "", `#${i + 1}`);
}
const goTo = (i) => show(Math.max(0, Math.min(slides.length - 1, i)), 0, true);
const goToEndOf = (i) => show(i, slides[i].last, false);
function next() {
  if (beatNow < slides[current].last) show(current, beatNow + 1, true);
  else if (current < slides.length - 1) show(current + 1, 0, true);
}
function previous() {
  if (beatNow > 0) show(current, beatNow - 1, false);
  else if (current > 0) goToEndOf(current - 1);
}

/** Open the slide in the address. ?show=all opens it with every step shown (previews, screenshots). */
function openFromAddress() {
  const i = Math.max(0, Math.min(slides.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  if (new URLSearchParams(location.search).get("show") === "all") goToEndOf(i);
  else goTo(i);
}

// ---------- fit 1920×1080 into the visible area ----------
function fit() {
  const { width, height } = window.visualViewport ?? { width: innerWidth, height: innerHeight };
  const k = Math.min(width / 1920, height / 1080);
  stage.style.transform = `translate(${(width - 1920 * k) / 2}px, ${(height - 1080 * k) / 2}px) scale(${k})`;
}
["resize", "orientationchange", "load", "pageshow"].forEach((e) => window.addEventListener(e, fit));
window.visualViewport?.addEventListener("resize", fit);

// ---------- fullscreen (Safari needs the webkit names) ----------
const root = document.documentElement;
const enterFullscreen = root.requestFullscreen ?? root.webkitRequestFullscreen;
const isFullscreen = () => Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
function toggleFullscreen() {
  const leave = document.exitFullscreen ?? document.webkitExitFullscreen;
  const result = isFullscreen() ? leave.call(document) : enterFullscreen?.call(root);
  result?.catch?.(() => {});
}
let hideTimer;
function showPointer() {
  const show = (on) => {
    const button = on && enterFullscreen && !isFullscreen();
    fullscreenButton.style.opacity = button ? "1" : "0";
    fullscreenButton.style.pointerEvents = button ? "auto" : "none";
    document.body.style.cursor = on ? "default" : "none";
  };
  show(true);
  clearTimeout(hideTimer);
  hideTimer = setTimeout(show, 2500, false);
}

// ---------- keyboard ----------
const toggleNotes = () => (notes.style.display = notes.style.display === "block" ? "none" : "block");
/** Layout pages only (<body data-theme-cycle>): T shows the next palette. */
function nextTheme() {
  if (!("themeCycle" in document.body.dataset)) return;
  const theme = THEMES[(THEMES.indexOf(document.body.dataset.theme) + 1) % THEMES.length];
  document.body.dataset.theme = theme;
  notes.style.display = "block";
  notes.innerHTML = `<b>theme</b>　${theme}`;
}
const KEYS = {
  ArrowRight: next, " ": next, Enter: next, PageDown: next,
  ArrowLeft: previous, Backspace: previous, PageUp: previous,
  Home: () => show(0, 0, false), End: () => goToEndOf(slides.length - 1),
  // by position on the keyboard, so they also work while a Chinese input method is on
  KeyF: toggleFullscreen, KeyN: toggleNotes, KeyT: nextTheme,
};
window.addEventListener("keydown", (e) => {
  if (e.target.closest?.("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const act = KEYS[e.key] ?? KEYS[e.code];
  if (!act) return;
  e.preventDefault();
  act();
});

// ---------- mouse and touch: right 2/3 = next, left 1/3 = back, or swipe ----------
const NOT_A_PAGE_TURN = "#fs-btn, #notes, a, button, input, video, [data-nonav], .tabs, .wheel, .score";
let pressed = null;
window.addEventListener("pointerdown", (e) => (pressed = e));
window.addEventListener("pointermove", (e) => e.pointerType === "mouse" && showPointer());
window.addEventListener("pointerup", (e) => {
  if (!pressed) return;
  const [dx, dy] = [e.clientX - pressed.clientX, e.clientY - pressed.clientY];
  pressed = null;
  if (e.target.closest(NOT_A_PAGE_TURN)) return;
  if (e.pointerType === "touch") showPointer();
  const swipe = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy);
  const back = swipe ? dx > 0 : e.clientX < innerWidth / 3;
  back ? previous() : next();
});
fullscreenButton.addEventListener("pointerup", toggleFullscreen);

// no zooming by double tap or pinch on tablets
let lastTouch = 0;
const block = (e) => e.preventDefault();
document.addEventListener("touchend", (e) => {
  if (e.timeStamp - lastTouch < 350) block(e);
  lastTouch = e.timeStamp;
}, { passive: false });
document.addEventListener("touchmove", (e) => e.touches.length > 1 && block(e), { passive: false });
["gesturestart", "dblclick"].forEach((name) => document.addEventListener(name, block, { passive: false }));

// ---------- printing: every slide after its last press, then back to where you were ----------
window.addEventListener("beforeprint", () => {
  stage.classList.add("instant");
  slides.forEach(({ parts }) => parts.forEach(({ el }) => el.classList.add("on")));
  stage.querySelectorAll("[data-count]").forEach((el) => countUp(el, false));
  stage.querySelectorAll("[data-type]").forEach((el) => typeOut(el, false));
});
window.addEventListener("afterprint", () => {
  slides.forEach(({ parts }) => parts.forEach(({ el }) => el.classList.remove("on")));
  show(current, beatNow, false);
  stage.classList.remove("instant");
});

window.addEventListener("hashchange", openFromAddress);
fit();
openFromAddress();
if (!new URLSearchParams(location.search).has("show")) showPointer(); // previews and screenshots show the slide only

})();
