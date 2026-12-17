/* =====================================================================
   DECK — 換頁、出場順序、縮放、全螢幕、講稿
   操作：→ / 空白 / Enter / PageDown / 點畫面右側 / 左滑 = 下一步
         ← / Backspace / PageUp / 點畫面左側 1/3 / 右滑 = 上一步
         Home / End = 第一張 / 最後一張；F = 全螢幕；N = 講稿；#5 = 跳到第 5 張
   ===================================================================== */

applyUrlStyle();
loadFont();
setUpWidgets(); // charts first: their parts have a data-b too

/** Interface parts are created here, so deck files contain slides only. */
function ensure(id, name, html = "") {
  const el = document.getElementById(id) ?? Object.assign(document.createElement(name), { id, innerHTML: html });
  if (!el.isConnected) document.body.append(el);
  return el;
}
const FULLSCREEN_ICON =
  '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>';
const stage = document.getElementById("stage");
const notes = ensure("notes", "div");
const progress = ensure("progress", "div");
const fullscreenButton = ensure("fs-btn", "button", FULLSCREEN_ICON);
fullscreenButton.setAttribute("aria-label", "全螢幕");

// ---------- slides and their beats ----------
const beatOf = (el) => parseInt(el.closest("[data-b]")?.dataset.b, 10) || 0;

/** Each slide with the elements that have a beat, when they start, and the number of presses it takes. */
const slides = [...document.querySelectorAll(".slide")].map((el) => {
  const seen = {};
  const parts = [...el.querySelectorAll("[data-b]")].map((part) => {
    const b = beatOf(part);
    const order = (seen[b] = (seen[b] ?? -1) + 1);
    // elements on the same beat start one after another unless data-at says when
    return { el: part, b, delay: part.dataset.at ?? (order * (b === 0 ? 0.1 : 0.12)).toFixed(2) };
  });
  return { el, parts, last: Math.max(0, ...parts.map((p) => p.b)) };
});
// page numbers: the order in the deck; in the layout pages the name of the layout
slides.forEach(({ el }, i) => el.querySelectorAll(".pg").forEach((pg) => (pg.textContent = el.dataset.layout ?? i + 1)));

let current = -1;
let beatNow = 0;

/** Show slide i at beat b. animate only when stepping forward by one. */
function show(i, b, animate) {
  const changed = i !== current;
  const { el: slide, parts } = slides[i];
  [current, beatNow] = [i, b];
  slides.forEach((s, k) => s.el.classList.toggle("current", k === i));
  if (changed) {
    startTimers(slide);
    playVideos(slide);
  }
  slide.classList.toggle("instant", !animate);
  for (const part of parts) {
    part.el.style.transitionDelay = animate && part.b === b ? `${part.delay}s` : "0s";
    part.el.classList.toggle("on", part.b <= b);
  }
  for (const [selector, run] of [["[data-count]", countUp], ["[data-type]", typeOut]]) {
    slide.querySelectorAll(selector).forEach((el) => beatOf(el) <= b && run(el, animate && beatOf(el) === b));
  }
  if (!animate) {
    void slide.offsetWidth; // apply the state before transitions come back
    slide.classList.remove("instant");
  }
  notes.innerHTML = `<b>${i + 1} / ${slides.length}</b>　${slide.dataset.notes ?? ""}`;
  progress.style.width = `${((i + 1) / slides.length) * 100}%`;
  history.replaceState(null, "", `#${i + 1}`);
}
const goTo = (i) => show(Math.max(0, Math.min(slides.length - 1, i)), 0, true);
const goToEndOf = (i) => show(i, slides[i].last, false);
function next() {
  if (beatNow < slides[current].last) show(current, beatNow + 1, true);
  else if (current < slides.length - 1) show(current + 1, 0, true);
}
function previous() {
  if (beatNow > 0) show(current, beatNow - 1, false);
  else if (current > 0) goToEndOf(current - 1);
}

/** Open the slide in the address. ?show=all opens it with every step shown (previews, screenshots). */
function openFromAddress() {
  const i = Math.max(0, Math.min(slides.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  if (new URLSearchParams(location.search).get("show") === "all") goToEndOf(i);
  else goTo(i);
}

// ---------- fit 1920×1080 into the visible area ----------
function fit() {
  const { width, height } = window.visualViewport ?? { width: innerWidth, height: innerHeight };
  const k = Math.min(width / 1920, height / 1080);
  stage.style.transform = `translate(${(width - 1920 * k) / 2}px, ${(height - 1080 * k) / 2}px) scale(${k})`;
}
["resize", "orientationchange", "load", "pageshow"].forEach((e) => window.addEventListener(e, fit));
window.visualViewport?.addEventListener("resize", fit);

// ---------- fullscreen (Safari needs the webkit names) ----------
const root = document.documentElement;
const enterFullscreen = root.requestFullscreen ?? root.webkitRequestFullscreen;
const isFullscreen = () => Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
function toggleFullscreen() {
  const leave = document.exitFullscreen ?? document.webkitExitFullscreen;
  const result = isFullscreen() ? leave.call(document) : enterFullscreen?.call(root);
  result?.catch?.(() => {});
}
let hideTimer;
function showPointer() {
  const show = (on) => {
    const button = on && enterFullscreen && !isFullscreen();
    fullscreenButton.style.opacity = button ? "1" : "0";
    fullscreenButton.style.pointerEvents = button ? "auto" : "none";
    document.body.style.cursor = on ? "default" : "none";
  };
  show(true);
  clearTimeout(hideTimer);
  hideTimer = setTimeout(show, 2500, false);
}

// ---------- keyboard ----------
const toggleNotes = () => (notes.style.display = notes.style.display === "block" ? "none" : "block");
/** Layout pages only (<body data-theme-cycle>): T shows the next palette. */
function nextTheme() {
  if (!("themeCycle" in document.body.dataset)) return;
  const theme = THEMES[(THEMES.indexOf(document.body.dataset.theme) + 1) % THEMES.length];
  document.body.dataset.theme = theme;
  notes.style.display = "block";
  notes.innerHTML = `<b>theme</b>　${theme}`;
}
const KEYS = {
  ArrowRight: next, " ": next, Enter: next, PageDown: next,
  ArrowLeft: previous, Backspace: previous, PageUp: previous,
  Home: () => show(0, 0, false), End: () => goToEndOf(slides.length - 1),
  // by position on the keyboard, so they also work while a Chinese input method is on
  KeyF: toggleFullscreen, KeyN: toggleNotes, KeyT: nextTheme,
};
window.addEventListener("keydown", (e) => {
  if (e.target.closest?.("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const act = KEYS[e.key] ?? KEYS[e.code];
  if (!act) return;
  e.preventDefault();
  act();
});

// ---------- mouse and touch: right 2/3 = next, left 1/3 = back, or swipe ----------
const NOT_A_PAGE_TURN = "#fs-btn, #notes, a, button, input, video, [data-nonav], .tabs, .wheel, .score";
let pressed = null;
window.addEventListener("pointerdown", (e) => (pressed = e));
window.addEventListener("pointermove", (e) => e.pointerType === "mouse" && showPointer());
window.addEventListener("pointerup", (e) => {
  if (!pressed) return;
  const [dx, dy] = [e.clientX - pressed.clientX, e.clientY - pressed.clientY];
  pressed = null;
  if (e.target.closest(NOT_A_PAGE_TURN)) return;
  if (e.pointerType === "touch") showPointer();
  const swipe = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy);
  const back = swipe ? dx > 0 : e.clientX < innerWidth / 3;
  back ? previous() : next();
});
fullscreenButton.addEventListener("pointerup", toggleFullscreen);

// no zooming by double tap or pinch on tablets
let lastTouch = 0;
const block = (e) => e.preventDefault();
document.addEventListener("touchend", (e) => {
  if (e.timeStamp - lastTouch < 350) block(e);
  lastTouch = e.timeStamp;
}, { passive: false });
document.addEventListener("touchmove", (e) => e.touches.length > 1 && block(e), { passive: false });
["gesturestart", "dblclick"].forEach((name) => document.addEventListener(name, block, { passive: false }));

// ---------- printing: every slide after its last press, then back to where you were ----------
window.addEventListener("beforeprint", () => {
  stage.classList.add("instant");
  slides.forEach(({ parts }) => parts.forEach(({ el }) => el.classList.add("on")));
  stage.querySelectorAll("[data-count]").forEach((el) => countUp(el, false));
  stage.querySelectorAll("[data-type]").forEach((el) => typeOut(el, false));
});
window.addEventListener("afterprint", () => {
  slides.forEach(({ parts }) => parts.forEach(({ el }) => el.classList.remove("on")));
  show(current, beatNow, false);
  stage.classList.remove("instant");
});

window.addEventListener("hashchange", openFromAddress);
fit();
openFromAddress();
if (!new URLSearchParams(location.search).has("show")) showPointer(); // previews and screenshots show the slide only
