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
