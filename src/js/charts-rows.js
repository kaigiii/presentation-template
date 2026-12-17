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
