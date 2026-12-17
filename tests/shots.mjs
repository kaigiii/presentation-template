// Save a picture of every slide, to compare before and after a change.
//   npm run shots -- before              all files into shots/before
//   npm run shots -- after layouts/part  only files whose name contains the word
//   STYLE="look=glass&theme=noir" npm run shots -- glass      in another style
//   DECK_ROOT=/path/to/another/copy npm run shots -- old      from another copy of the repo
import { mkdirSync } from "node:fs";
import path from "node:path";
import { ALL, ROOT, launch, open, showAll, slideCount, wait } from "./browser.mjs";

const [name, word = ""] = process.argv.slice(2);
if (!name) throw new Error("usage: npm run shots -- <folder> [word]");
const root = process.env.DECK_ROOT ?? ROOT;
const query = process.env.STYLE ? `?${process.env.STYLE}` : "";
const todo = ALL.filter((f) => f.includes(word));
const browser = await launch(0.5);

async function shoot(file) {
  const dir = path.join(ROOT, "tests/shots", name, path.basename(file, ".html"));
  mkdirSync(dir, { recursive: true });
  const page = await open(browser, file, { root, query });
  const count = await slideCount(page);
  for (let i = 0; i < count; i++) {
    await showAll(page, i);
    await wait(250);
    await page.screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, "0")}.png`) });
  }
  await page.close();
  console.log(`${file}: ${count} slides`);
}

for (const file of todo) await shoot(file);
await browser.close();
