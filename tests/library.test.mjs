// Charts draw without errors, the index tells the truth about every layout, and the command line tools work.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { ALL, LAYOUTS, ROOT, close, launch, open } from "./browser.mjs";

let browser;
before(async () => (browser = await launch(0.25)));
after(() => close(browser));

const run = (...args) => execFileSync("python3", args, { cwd: ROOT, encoding: "utf8" });
const folder = mkdtempSync(path.join(tmpdir(), "deck-"));

test("every chart draws", async () => {
  for (const file of ALL) {
    const page = await open(browser, file);
    const bad = await page.$$eval("[data-chart]", (figures) =>
      figures.filter((f) => f.querySelector(".chart-error") || f.children.length < 2).map((f) => `${f.dataset.chart}: ${f.textContent.slice(0, 80)}`),
    );
    assert.deepEqual(bad, [], file);
    await page.close();
  }
});

test("the index knows how many presses each layout takes, and the page shows its name", async () => {
  const listed = [...readFileSync(path.join(ROOT, "reference/layouts.md"), "utf8").matchAll(/^- `([\w-]+)` [^｜\n]+｜[^｜]+｜[^｜]+｜([^｜]+)｜/gm)].map(([, id, beats]) => `${id} ${beats}`);
  const real = [];
  for (const file of LAYOUTS) {
    const page = await open(browser, file);
    const found = await page.$$eval(".slide", (slides) =>
      slides.map((s) => ({
        id: s.dataset.layout,
        shown: s.querySelector(".pg")?.textContent ?? s.dataset.layout,
        beats: Math.max(0, ...[...s.querySelectorAll("[data-b]")].map((el) => Number(el.dataset.b))),
      })),
    );
    for (const { id, shown, beats } of found) {
      assert.equal(shown, id);
      real.push(`${id} ${beats || "-"}`);
    }
    await page.close();
  }
  assert.deepEqual(listed.sort(), real.sort());
});

test("a wrong chart says what is wrong instead of staying empty", async () => {
  const deck = path.join(folder, "broken.html");
  run("tools/deck.py", "new", deck, "waterfall", "--force");
  writeFileSync(deck, readFileSync(deck, "utf8").replace('"items"', '"item"'));
  const page = await open(browser, deck);
  assert.match(await page.$eval(".chart-error", (el) => el.textContent), /items/);
  await page.close();
});

test("deck.py: a new deck opens without problems, and check finds broken charts", async () => {
  const deck = path.join(folder, "new.html");
  run("tools/deck.py", "new", deck, "cover-center", "agenda", "dumbbell", "code-steps", "architecture", "code-steps", "closing", "--style", "oriental");
  const page = await open(browser, deck);
  assert.deepEqual(page.problems, []);
  assert.equal(await page.evaluate(() => document.body.dataset.theme), "vermilion");
  await page.close();

  writeFileSync(deck, readFileSync(deck, "utf8").replace('data-chart="dumbbell"', 'data-chart="dumbell"'));
  const { stdout, status } = spawnSync("python3", ["tools/deck.py", "check", deck], { cwd: ROOT, encoding: "utf8" });
  assert.equal(status, 1);
  assert.match(stdout, /data-chart="dumbell" does not exist/);
});

test("deck.py: every recipe becomes a deck without broken charts or missing files", async () => {
  const recipes = readFileSync(path.join(ROOT, "tools/recipes.tsv"), "utf8").split("\n").filter((line) => line && !line.startsWith("#"));
  for (const [id, , , , pages] of recipes.map((line) => line.split("\t"))) {
    const deck = path.join(folder, `${id}.html`);
    run("tools/deck.py", "new", deck, "--recipe", id);
    const page = await open(browser, deck);
    assert.deepEqual(page.problems, [], id);
    const numbers = await page.$$eval(".pg", (found) => found.map((pg) => Number(pg.textContent)));
    assert.ok(numbers.every((n) => n >= 1 && n <= pages.split(" ").length), id);
    assert.equal(await page.$$eval(".slide:not([data-layout])", (s) => s.length), pages.split(" ").length);
    assert.equal(await page.$(".chart-error"), null, id);
    await page.close();
  }
});

test("a deck made in another folder can be moved, and exports to PDF and pictures", async () => {
  run("tools/deck.py", "new", path.join(folder, "mine/talk.html"), "cover-photo", "world-map", "closing");
  renameSync(path.join(folder, "mine"), path.join(folder, "moved"));
  const deck = path.join(folder, "moved/talk.html");
  const page = await open(browser, deck);
  assert.deepEqual(page.problems, []);
  await page.close();

  run("tools/deck.py", "pdf", deck);
  const pdf = readFileSync(path.join(folder, "moved/talk.pdf"), "latin1");
  assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, 3);
  run("tools/deck.py", "shots", deck, "2");
  assert.equal(readFileSync(path.join(folder, "moved/talk-shots/02.png")).subarray(1, 4).toString(), "PNG");
});

test("deck.py notes: every slide with its script and the time it takes", () => {
  const out = path.join(folder, "notes.md");
  run("tools/deck.py", "notes", "decks/pitch.html", "-o", out);
  const text = readFileSync(out, "utf8");
  assert.equal(text.match(/^## \d+\. .*　\d+:\d\d$/gm).length, readFileSync(path.join(ROOT, "decks/pitch.html"), "utf8").match(/<section class="slide/g).length);
  assert.match(text, /^# 講稿　約 [1-9]:\d\d$/m);
});

test("deck.py bundle: the single file works from anywhere, without its folder", async () => {
  const out = path.join(folder, "one-file.html");
  run("tools/deck.py", "bundle", "decks/pitch.html", "-o", out);
  const page = await open(browser, out);
  assert.deepEqual(page.problems, []);
  assert.ok((await page.$$("[data-chart] svg")).length >= 4);
  await page.close();
});

test("generated files are up to date with their sources", () => {
  const files = ["engine/deck.css", "engine/deck.js", "reference/layouts.md", "reference/charts.md", "index.html", "catalog.html", "styles.html"];
  const read = () => files.map((f) => readFileSync(path.join(ROOT, f), "utf8"));
  const old = read();
  run("tools/build.py");
  read().forEach((content, i) => assert.ok(content === old[i], `${files[i]} was out of date; it has been rebuilt`));
});
