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
