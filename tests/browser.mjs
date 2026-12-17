// Shared helpers: find Chrome, open a deck, show a slide with every beat on.
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagesIn = (folder) => readdirSync(path.join(ROOT, folder)).filter((f) => f.endsWith(".html")).map((f) => `${folder}/${f}`);
export const LAYOUTS = pagesIn("layouts");
export const DECKS = pagesIn("decks");
export const ALL = [...LAYOUTS, ...DECKS];

const CHROME = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((p) => p && existsSync(p));

export const wait = (ms) => new Promise((done) => setTimeout(done, ms));

export async function launch(scale = 1) {
  if (!CHROME) throw new Error("Chrome not found; set CHROME_PATH");
  return puppeteer.launch({
    executablePath: CHROME,
    args: ["--allow-file-access-from-files"],
    defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: scale },
  });
}

/** puppeteer sometimes keeps waiting for a Chrome that is already gone, so do not wait forever. */
export const close = (browser) => Promise.race([browser.close(), wait(5000)]);

const fontsReady = (page) => Promise.race([page.evaluate(() => document.fonts.ready.then(() => 0)), wait(15000)]);

/** Open a file of the repo (or of another copy of it). page.problems collects script errors and missing files. */
export async function open(browser, file, { query = "", root = ROOT, viewport } = {}) {
  const page = await browser.newPage();
  if (viewport) await page.setViewport(viewport);
  page.problems = [];
  page.on("pageerror", (e) => page.problems.push(e.message));
  page.on("requestfailed", (r) => {
    // the video layout points at a placeholder file on purpose
    if (!r.url().endsWith("/sample.mp4")) page.problems.push(`failed to load ${r.url()}`);
  });
  await page.goto(pathToFileURL(path.resolve(root, file)).href + query, { waitUntil: "load" });
  await fontsReady(page);
  return page;
}

export const slideCount = (page) => page.evaluate(() => document.querySelectorAll(".slide").length);

/** Open slide i after its last press, the way ?show=all does. */
export async function showAll(page, i) {
  await page.evaluate((number) => {
    const query = new URLSearchParams(location.search);
    query.set("show", "all");
    history.replaceState(null, "", `?${query}#${number}`);
    dispatchEvent(new Event("hashchange"));
    const stage = document.getElementById("stage");
    stage.style.transform = "none";
    stage.classList.add("instant");
  }, i + 1);
  await fontsReady(page);
}
