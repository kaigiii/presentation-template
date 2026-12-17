// Compare two folders made by shots.mjs and write shots/diff.html, most changed slides first.
//   npm run diff -- before after [word]
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT, launch } from "./browser.mjs";

const [a, b, word = ""] = process.argv.slice(2);
if (!b) throw new Error("usage: npm run diff -- <before> <after> [word]");
const dir = path.join(ROOT, "tests/shots");
const browser = await launch();
const page = await browser.newPage();
const uri = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");

/** Mean difference per pixel, 0–100, measured on a small copy so that a shift of one pixel counts little. */
const distance = (x, y) =>
  page.evaluate(async (...sources) => {
    const [p, q] = await Promise.all(
      sources.map(async (src) => {
        const img = Object.assign(new Image(), { src });
        await img.decode();
        const canvas = Object.assign(document.createElement("canvas"), { width: 480, height: 270 });
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 480, 270);
        return ctx.getImageData(0, 0, 480, 270).data;
      }),
    );
    return p.reduce((sum, v, i) => sum + Math.abs(v - q[i]), 0) / p.length / 2.55;
  }, uri(x), uri(y));

const rows = [];
for (const deck of readdirSync(path.join(dir, b)).filter((d) => d.includes(word))) {
  for (const f of readdirSync(path.join(dir, b, deck))) {
    const [x, y] = [a, b].map((v) => path.join(v, deck, f));
    if (existsSync(path.join(dir, x))) rows.push({ name: `${deck} ${f.slice(0, 2)}`, x, y, d: await distance(path.join(dir, x), path.join(dir, y)) });
  }
}
await browser.close();
rows.sort((p, q) => q.d - p.d);
writeFileSync(
  path.join(dir, "diff.html"),
  `<!doctype html><meta charset="utf-8"><style>body{font:16px system-ui;background:#888}img{width:49%}</style>` +
    rows.map((r) => `<p>${r.name}: ${r.d.toFixed(2)}<br><img src="${r.x}"> <img src="${r.y}"></p>`).join("\n"),
);
console.log(`${rows.length} slides, ${rows.filter((r) => r.d > 0.3).length} changed by more than 0.3`);
rows.filter((r) => r.d > 0.3).slice(0, 60).forEach((r) => console.log(`  ${r.d.toFixed(2)}  ${r.name}`));
