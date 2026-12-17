/* =====================================================================
   WIDGETS — 會動或可以點的零件；點它們不會換頁
   ===================================================================== */

/** Restart a CSS animation class. */
function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

// ---------- 數字跑動：data-count="1280" data-decimals data-prefix data-suffix data-sep ----------
const counting = new WeakMap(); // element → its latest run, so that an older one stops
function countUp(el, animate) {
  const { count, decimals = 0, prefix = "", suffix = "" } = el.dataset;
  const digits = { minimumFractionDigits: +decimals, maximumFractionDigits: +decimals, useGrouping: "sep" in el.dataset };
  const show = (v) => (el.textContent = prefix + v.toLocaleString("en-US", digits) + suffix);
  const run = {};
  counting.set(el, run);
  if (!animate) return show(+count);
  const [start, duration] = [performance.now(), 1200];
  const step = (now) => {
    if (counting.get(el) !== run) return;
    const p = Math.min(1, Math.max(0, now - start) / duration);
    show(count * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(step);
  };
  step(start);
}

// ---------- 打字效果：data-type="45"（每個字幾毫秒） ----------
const typing = new WeakMap();
function typeOut(el, animate) {
  const state = typing.get(el) ?? { full: el.textContent };
  typing.set(el, state);
  clearInterval(state.timer);
  el.classList.toggle("typing", animate);
  if (!animate) return void (el.textContent = state.full);
  let n = 0;
  el.textContent = "";
  state.timer = setInterval(() => {
    el.textContent = state.full.slice(0, ++n);
    if (n < state.full.length) return;
    clearInterval(state.timer);
    el.classList.remove("typing");
  }, parseFloat(el.dataset.type) || 45);
}

// ---------- 倒數計時：data-timer="300"，換到那一頁才開始 ----------
let timerId;
function startTimers(slide) {
  clearInterval(timerId);
  const timers = [...slide.querySelectorAll("[data-timer]")];
  if (!timers.length) return;
  const start = Date.now();
  const two = (n) => String(n).padStart(2, "0");
  const tick = () =>
    timers.forEach((el) => {
      const left = Math.max(0, el.dataset.timer - Math.floor((Date.now() - start) / 1000));
      el.textContent = `${two(Math.floor(left / 60))}:${two(left % 60)}`;
      el.classList.toggle("done", left === 0);
    });
  tick();
  timerId = setInterval(tick, 250);
}

/** <video data-autoplay> plays while its slide is on screen; every other video pauses. */
function playVideos(slide) {
  document.querySelectorAll("video").forEach((video) => {
    if (!slide.contains(video)) return video.pause();
    if (!("autoplay" in video.dataset)) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  });
}

// ---------- 抽籤轉盤：<div class="wheel" data-items="甲,乙,丙" data-out="結果元素的 id"></div> ----------
function buildWheel(wheel) {
  const items = (wheel.dataset.items ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const [c, r, step] = [310, 300, 360 / items.length];
  const slices = items.map((item, i) => {
    // the last slice must not have the colour of the first one next to it
    const k = i === items.length - 1 && items.length % PALETTE.length === 1 ? 1 : i % PALETTE.length;
    const paint = color(PALETTE[k]);
    const middle = (i + 0.5) * step;
    const [x, y] = polar(c, c, r * 0.62, middle).map(round);
    return [
      line(slice(c, c, r, i * step, (i + 1) * step), "slice", { style: `fill: ${paint}` }),
      tag("text", { x, y: y + 12, "text-anchor": "middle", transform: `rotate(${round(middle)} ${x} ${y})`, style: `fill: ${onColor(paint)}` }, esc(item)),
    ];
  });
  wheel.innerHTML = tag("svg", { class: "disc", viewBox: "0 0 620 620" }, slices) + '<i class="pointer"></i><b class="hub">轉</b>';
  Object.assign(wheel, { items, turned: 0 });
}
function spinWheel(wheel) {
  if (wheel.busy) return;
  const step = 360 / wheel.items.length;
  const pick = Math.floor(Math.random() * wheel.items.length);
  // six full turns, then stop with the middle of the picked slice under the pointer
  wheel.turned += 360 * 6 - (wheel.turned % 360) + 360 - (pick + 0.5) * step;
  wheel.busy = true;
  wheel.querySelector(".disc").style.transform = `rotate(${wheel.turned}deg)`;
  setTimeout(() => {
    wheel.busy = false;
    const out = document.getElementById(wheel.dataset.out);
    if (!out) return;
    out.textContent = wheel.items[pick];
    replay(out, "bump");
  }, 4200);
}

// ---------- 分頁標籤：.tabs > .tab-bar > button＋.tab-panel ----------
function switchTab(button) {
  const tabs = button.closest(".tabs");
  const index = [...tabs.querySelectorAll(".tab-bar button")].indexOf(button);
  for (const part of [".tab-bar button", ".tab-panel"]) {
    tabs.querySelectorAll(part).forEach((el, i) => el.classList.toggle("active", i === index));
  }
}

// ---------- 計分：<div class="score"><button data-d="-1">−</button><b>0</b><button data-d="1">+</button></div> ----------
function changeScore(button) {
  const number = button.parentElement.querySelector("b");
  number.textContent = Math.max(0, (parseInt(number.textContent, 10) || 0) + +button.dataset.d);
  replay(number, "bump");
}

// ---------- 搶答題板：<div class="board"><button data-q="題目">100</button></div>，分數 → 題目 → 已用過 → 分數 ----------
function openQuestion(button) {
  button.dataset.points ??= button.textContent;
  button.dataset.state = { open: "used", used: "" }[button.dataset.state] ?? "open";
  button.textContent = button.dataset.state === "open" ? button.dataset.q : button.dataset.points;
  button.blur(); // so that the space bar turns the page again
}

function setUpWidgets() {
  document.querySelectorAll("[data-icon]").forEach(drawIcon);
  document.querySelectorAll("[data-chart]").forEach(drawChart);
  document.querySelectorAll("pre.code").forEach(drawCode);
  document.querySelectorAll("table:has([data-bar])").forEach(drawTableBars);
  document.querySelectorAll(".wheel").forEach(buildWheel);

  const clicks = { ".tab-bar button": switchTab, ".score button": changeScore, ".wheel": spinWheel, ".board button": openQuestion };
  document.addEventListener("click", (e) => {
    for (const [selector, act] of Object.entries(clicks)) {
      const el = e.target.closest?.(selector);
      if (el) return act(el);
    }
  });
  // 前後對比滑桿：<div class="compare"><input type="range"></div>
  document.addEventListener("input", (e) => e.target.closest?.(".compare")?.style.setProperty("--pos", `${e.target.value}%`));
}
