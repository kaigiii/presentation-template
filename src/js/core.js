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
