// Make the small pictures used by catalog.html: npm run thumbs [-- word]
// One per layout, named after it, and the first page of every deck.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DECKS, LAYOUTS, ROOT, launch, open, showAll, slideCount, wait } from "./browser.mjs";

const word = process.argv[2] ?? "";
const folder = path.join(ROOT, "assets/thumbs");
mkdirSync(folder, { recursive: true });
const browser = await launch(0.25);

async function shoot(page, i, name) {
  await showAll(page, i);
  await wait(250);
  await page.screenshot({ path: path.join(folder, `${name}.webp`), type: "webp", quality: 82 });
}

for (const file of [...LAYOUTS, ...DECKS].filter((f) => f.includes(word))) {
  const page = await open(browser, file);
  await page.addStyleTag({ content: "#fs-btn, #progress { display: none }" });
  if (DECKS.includes(file)) await shoot(page, 0, `deck-${path.basename(file, ".html")}`);
  else for (let i = 0; i < (await slideCount(page)); i++) await shoot(page, i, await page.$$eval(".slide", (s, k) => s[k].dataset.layout, i));
  await page.close();
  console.log(file);
}
await browser.close();
