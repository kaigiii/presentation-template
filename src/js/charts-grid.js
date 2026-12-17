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
