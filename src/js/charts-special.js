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
