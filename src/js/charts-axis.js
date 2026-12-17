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
