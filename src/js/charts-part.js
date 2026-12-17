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
