// Press through every deck forwards and backwards: each press must show something, and going back must retrace the steps.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { ALL, close, launch, open, slideCount } from "./browser.mjs";

let browser;
before(async () => (browser = await launch(0.25)));
after(() => close(browser));

const state = (page) =>
  page.evaluate(() => {
    const slide = document.querySelector(".slide.current");
    return `${[...document.querySelectorAll(".slide")].indexOf(slide) + 1}:${slide.querySelectorAll("[data-b].on").length}`;
  });

for (const file of ALL) {
  test(file, async () => {
    const page = await open(browser, file);
    const count = await slideCount(page);
    const seen = [await state(page)];
    for (;;) {
      await page.keyboard.press("ArrowRight");
      const now = await state(page);
      if (now === seen.at(-1)) {
        assert.equal(parseInt(now, 10), count, `a press on slide ${now} shows nothing`);
        break;
      }
      seen.push(now);
    }
    const back = [seen.at(-1)];
    while (back.length < seen.length) {
      await page.keyboard.press("ArrowLeft");
      back.push(await state(page));
    }
    assert.deepEqual(back.reverse(), seen);
    assert.deepEqual(page.problems, []);
    await page.close();
  });
}
