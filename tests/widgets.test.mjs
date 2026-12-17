// The parts people click or touch, printing, and the two browsing pages.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { close, launch, open, slideCount, wait } from "./browser.mjs";

let browser;
before(async () => (browser = await launch()));
after(() => close(browser));

const text = (page, selector) => page.$eval(`.slide.current ${selector}`, (el) => el.textContent);

/** Open a file at its first slide that contains the selector. */
async function openAt(file, selector) {
  const page = await open(browser, file);
  const n = await page.evaluate(
    (s) => [...document.querySelectorAll(".slide")].findIndex((x) => x.querySelector(s)) + 1,
    selector,
  );
  await page.close();
  return open(browser, file, { query: `#${n}` });
}

test("tabs switch the panel and stay on the slide", async () => {
  const page = await openAt("layouts/interactive.html", ".tab-bar");
  const hash = await page.evaluate(() => location.hash);
  await (await page.$$(".slide.current .tab-bar button"))[1].click();
  const active = await page.$$eval(".slide.current .tab-panel", (x) => x.findIndex((p) => p.classList.contains("active")));
  assert.equal(active, 1);
  assert.equal(await page.evaluate(() => location.hash), hash);
  await page.close();
});

test("score buttons change the score", async () => {
  const page = await openAt("layouts/interactive.html", ".score");
  const scores = () => page.$$eval(".slide.current .score b", (x) => x.map((b) => +b.textContent));
  const start = await scores();
  await page.click(".slide.current .score button:last-of-type");
  assert.notDeepEqual(await scores(), start);
  await page.close();
});

test("the wheel names the item under its pointer", async () => {
  const page = await openAt("decks/workshop.html", ".wheel");
  await page.click(".slide.current .wheel");
  await wait(4800);
  const [shown, under] = await page.evaluate(() => {
    const wheel = document.querySelector(".slide.current .wheel");
    const step = 360 / wheel.items.length;
    const index = Math.floor(((360 - (wheel.turned % 360)) % 360) / step);
    return [document.getElementById("ws-draw").textContent, wheel.items[index]];
  });
  assert.ok(shown.includes(under), `${shown} / ${under}`);
  await page.close();
});

test("the timer counts down", async () => {
  const page = await openAt("decks/workshop.html", "[data-timer]");
  const start = await text(page, "[data-timer]");
  await wait(2200);
  assert.notEqual(await text(page, "[data-timer]"), start);
  await page.close();
});

const DEVICES = { phone: [390, 844], "phone on its side": [844, 390], tablet: [1024, 768] };
for (const [name, [width, height]] of Object.entries(DEVICES)) {
  test(`${name}: a tap moves on and the page does not scroll`, async () => {
    const viewport = { width, height, isMobile: true, hasTouch: true };
    const page = await open(browser, "decks/capstone.html", { query: "#4", viewport });
    await page.touchscreen.tap(width * 0.8, height / 2);
    await wait(300);
    assert.ok(await page.$('.slide.current [data-b="1"].on'));
    const scrolls = await page.evaluate(() => {
      const root = document.documentElement;
      return root.scrollWidth > innerWidth || root.scrollHeight > innerHeight;
    });
    assert.equal(scrolls, false);
    await page.close();
  });
}

for (const file of ["layouts/trend.html", "decks/pitch.html"]) {
  test(`printing ${file} gives one page per slide`, async () => {
    const page = await open(browser, file);
    const pdf = Buffer.from(await page.pdf({ printBackground: true, preferCSSPageSize: true })).toString("latin1");
    assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, await slideCount(page));
    await page.close();
  });
}

test("quiz board: points, then the question, then used", async () => {
  const page = await openAt("layouts/interactive.html", ".board");
  await wait(900);
  const button = await page.$(".slide.current .board button");
  const read = () => button.evaluate((el) => `${el.textContent}|${el.dataset.state ?? ""}|${el.classList.contains("on")}`);
  const seen = [await read()];
  for (let i = 0; i < 2; i++) {
    await button.click();
    seen.push(await read());
  }
  assert.deepEqual(seen, ["100||true", "台灣最高的山？|open|true", "100|used|true"]);
  await page.close();
});

test("printing shows every step, then returns to the step you were on", async () => {
  const page = await open(browser, "layouts/trend.html");
  const shown = () => page.evaluate(() => [document.querySelectorAll("[data-b].on").length, document.querySelectorAll("[data-b]").length]);
  const [before, all] = await shown();
  await page.evaluate(() => dispatchEvent(new Event("beforeprint")));
  assert.deepEqual(await shown(), [all, all]);
  await page.evaluate(() => dispatchEvent(new Event("afterprint")));
  assert.deepEqual(await shown(), [before, all]);
  await page.close();
});

test("catalog: choosing an occasion lists its pages in the order of the talk", async () => {
  const page = await open(browser, "catalog.html");
  const shown = await page.evaluate(() => {
    const select = document.getElementById("recipe");
    select.value = "interview";
    select.dispatchEvent(new Event("input"));
    const items = [...document.querySelectorAll("#pool .item:not(.hide)")];
    return items.sort((a, b) => a.style.order - b.style.order).map((el) => el.dataset.id).join(" ");
  });
  assert.equal(shown, "self-intro resume portfolio-item customer-story before-after first-90-days contact");
  await page.close();
});

test("catalog: searching narrows the list", async () => {
  const page = await open(browser, "catalog.html");
  const shown = () => page.$eval("#n", (el) => parseInt(el.textContent, 10));
  assert.ok((await shown()) >= 184);
  await page.type("#q", "預算");
  const found = await shown();
  assert.ok(found > 0 && found < 40);
  assert.deepEqual(page.problems, []);
  await page.close();
});

test("style mixer: a combination plus one changed part gives the right <body>", async () => {
  const page = await open(browser, "styles.html");
  await page.click('#combos [data-id="oriental"]');
  await page.click('#theme [data-id="forest"]');
  const out = await page.$eval("#out", (el) => el.textContent);
  assert.match(out, /data-theme="forest"/);
  assert.match(out, /data-font="/);
  await page.close();
});
