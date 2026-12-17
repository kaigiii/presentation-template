// Every slide, with all beats shown: nothing leaves the 1920×1080 canvas, no text is cut off, nothing fails to load.
// STYLE="font=mono&look=glass" npm test -- layout.test.mjs   checks another style.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { ALL, close, launch, open, showAll, slideCount } from "./browser.mjs";

const query = process.env.STYLE ? `?${process.env.STYLE}` : "";
let browser;
before(async () => (browser = await launch(0.5)));
after(() => close(browser));

/** Runs in the page. */
function findOverflow() {
  const slide = document.querySelector(".slide.current");
  const name = (el) => `${el.tagName.toLowerCase()}.${el.getAttribute("class") ?? ""} “${el.textContent.trim().slice(0, 20)}”`;
  const found = [];
  for (const el of slide.querySelectorAll("*")) {
    if (el.closest("[data-bleed], .photo, .compare, .shade, defs, svg svg")) continue;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (r.right > 1922 || r.bottom > 1082 || r.left < -2 || r.top < -2) {
      found.push(`outside the canvas: ${name(el)} ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`);
    }
    const cut = el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3;
    if (cut && !el.closest("svg") && el.textContent.trim() && getComputedStyle(el).overflow !== "visible") {
      found.push(`cut off: ${name(el)}`);
    }
  }
  // content that is taller than its place covers whatever comes below it
  for (const place of slide.querySelectorAll(":scope > .fill, :scope > .page")) {
    const end = place.getBoundingClientRect().bottom;
    for (const el of place.querySelectorAll("*:not(svg *)")) {
      if (el.textContent.trim() && getComputedStyle(el).position !== "absolute" && el.getBoundingClientRect().bottom > end + 4) found.push(`spills out of its place: ${name(el)}`);
    }
  }
  return found.slice(0, 5);
}

for (const file of ALL) {
  test(file, async () => {
    const page = await open(browser, file, { query });
    const found = [];
    for (let i = 0; i < (await slideCount(page)); i++) {
      await showAll(page, i);
      found.push(...(await page.evaluate(findOverflow)).map((x) => `slide ${i + 1}: ${x}`));
    }
    assert.deepEqual([...page.problems, ...found], []);
    await page.close();
  });
}
