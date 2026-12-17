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
