/* =====================================================================
   presentation-template v1 — navigation engine. Shared by every deck; do not edit per deck.
   操作：→ / 空白 / Enter / PageDown / 點畫面右側 / 左滑 = 下一步
         ← / Backspace / PageUp / 點畫面左側 1/3 / 右滑 = 上一步
         Home / End = 第一張 / 最後一張；F = 全螢幕；N = 講稿；#5 = 跳到第 5 張
   ===================================================================== */
(function () {
  // UI elements are created here so deck files contain slides only
  function ensure(id, tag, html, attrs) {
    var el = document.getElementById(id);
    if (el) return el;
    el = document.createElement(tag);
    el.id = id;
    if (html) el.innerHTML = html;
    for (var k in attrs || {}) el.setAttribute(k, attrs[k]);
    document.body.appendChild(el);
    return el;
  }
  ensure("fs-btn", "button", '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>', { "aria-label": "全螢幕" });
  ensure("notes", "div");
  ensure("progress", "div");
  var stage = document.getElementById("stage");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var notes = document.getElementById("notes");
  var progress = document.getElementById("progress");
  var fsBtn = document.getElementById("fs-btn");
  var cur = 0, beat = 0;

  // per slide: max beat, and stagger delays for elements sharing a beat
  var meta = slides.map(function (s) {
    var els = Array.prototype.slice.call(s.querySelectorAll("[data-b]"));
    var max = 0, seen = {};
    els.forEach(function (el) {
      var k = parseInt(el.getAttribute("data-b"), 10) || 0;
      if (k > max) max = k;
      var i = seen[k] = (seen[k] || 0) + 1;
      var at = el.getAttribute("data-at");
      el.dataset.delay = at !== null ? at : ((i - 1) * (k === 0 ? 0.1 : 0.12)).toFixed(2);
    });
    return { els: els, max: max };
  });

  function countUp(el, animate) {
    var to = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var pre = el.getAttribute("data-prefix") || "", suf = el.getAttribute("data-suffix") || "";
    var fmt = function (v) { return pre + v.toFixed(dec) + suf; };
    if (!animate) { el.textContent = fmt(to); return; }
    var t0 = performance.now(), dur = 1200;
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  // show slide i at beat b. animate=true only when stepping forward one beat.
  function render(i, b, animate) {
    var s = slides[i], m = meta[i];
    slides.forEach(function (x, k) { x.classList.toggle("current", k === i); });
    s.classList.toggle("instant", !animate);
    m.els.forEach(function (el) {
      var k = parseInt(el.getAttribute("data-b"), 10) || 0;
      var show = k <= b, fresh = animate && k === b;
      el.style.transitionDelay = fresh ? el.dataset.delay + "s" : "0s";
      el.classList.toggle("on", show);
    });
    // number count-ups inside elements that just appeared
    s.querySelectorAll("[data-count]").forEach(function (el) {
      var host = el.closest("[data-b]");
      var k = host ? parseInt(host.getAttribute("data-b"), 10) || 0 : 0;
      if (k <= b) countUp(el, animate && k === b);
    });
    if (!animate) { void s.offsetWidth; s.classList.remove("instant"); }
    notes.innerHTML = "<b>" + (i + 1) + " / " + slides.length + "</b>　" + (s.getAttribute("data-notes") || "");
    progress.style.width = ((i + 1) / slides.length) * 100 + "%";
    history.replaceState(null, "", "#" + (i + 1));
  }
  function go(i, b, animate) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    beat = Math.max(0, Math.min(meta[cur].max, b));
    render(cur, beat, animate);
  }
  function next() {
    if (beat < meta[cur].max) go(cur, beat + 1, true);
    else if (cur < slides.length - 1) go(cur + 1, 0, true);
  }
  function prev() {
    if (beat > 0) go(cur, beat - 1, false);
    else if (cur > 0) go(cur - 1, meta[cur - 1].max, false);
  }

  // fit 1920×1080 into the visible area (tablet-safe: uses visualViewport)
  function fit() {
    var vv = window.visualViewport;
    var W = (vv && vv.width) || window.innerWidth, H = (vv && vv.height) || window.innerHeight;
    var k = Math.min(W / 1920, H / 1080);
    stage.style.transform = "translate(" + (W - 1920 * k) / 2 + "px," + (H - 1080 * k) / 2 + "px) scale(" + k + ")";
  }
  ["resize", "orientationchange", "load", "pageshow"].forEach(function (e) { window.addEventListener(e, fit); });
  if (window.visualViewport) window.visualViewport.addEventListener("resize", fit);
  if (document.fonts) document.fonts.ready.then(fit);
  fit();

  // fullscreen (Chinese IME safe via e.code; Safari via webkit prefix)
  var de = document.documentElement;
  var fsEl = function () { return document.fullscreenElement || document.webkitFullscreenElement; };
  var canFs = !!(de.requestFullscreen || de.webkitRequestFullscreen);
  function toggleFs() {
    try {
      if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else if (de.requestFullscreen) de.requestFullscreen().catch(function () {});
      else de.webkitRequestFullscreen();
    } catch (e) {}
  }
  var hideT;
  function showUi() {
    if (!canFs) return;
    fsBtn.style.opacity = fsEl() ? "0" : "1";
    fsBtn.style.pointerEvents = fsEl() ? "none" : "auto";
    document.body.style.cursor = "default";
    clearTimeout(hideT);
    hideT = setTimeout(function () { fsBtn.style.opacity = "0"; fsBtn.style.pointerEvents = "none"; document.body.style.cursor = "none"; }, 2500);
  }
  fsBtn.addEventListener("pointerup", function (e) { e.stopPropagation(); toggleFs(); });
  window.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") showUi(); });

  window.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowRight" || k === " " || k === "Enter" || k === "PageDown") next();
    else if (k === "ArrowLeft" || k === "Backspace" || k === "PageUp") prev();
    else if (k === "Home") go(0, 0, false);
    else if (k === "End") go(slides.length - 1, meta[slides.length - 1].max, false);
    else if (e.code === "KeyF") toggleFs();
    else if (e.code === "KeyN") notes.style.display = notes.style.display === "block" ? "none" : "block";
    else return;
    e.preventDefault();
  });

  // click / tap: right 2/3 = next, left 1/3 = back; horizontal swipe
  var dx0 = null, dy0 = null;
  window.addEventListener("pointerdown", function (e) { dx0 = e.clientX; dy0 = e.clientY; });
  window.addEventListener("pointerup", function (e) {
    if (dx0 === null) return;
    var dx = e.clientX - dx0, dy = e.clientY - dy0; dx0 = null;
    if (e.target.closest("#fs-btn, #notes, a, button")) return;
    if (e.pointerType === "touch") showUi();
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
    else if (e.clientX < window.innerWidth / 3) prev();
    else next();
  });
  // block double-tap / pinch zoom on tablets
  var lastTouch = 0;
  document.addEventListener("touchend", function (e) { if (e.timeStamp - lastTouch < 350) e.preventDefault(); lastTouch = e.timeStamp; }, { passive: false });
  document.addEventListener("touchmove", function (e) { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  ["gesturestart", "dblclick"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });

  // print: show everything
  window.addEventListener("beforeprint", function () { slides.forEach(function (s, i) { s.querySelectorAll("[data-count]").forEach(function (el) { countUp(el, false); }); }); });

  function fromHash() {
    var n = parseInt((location.hash || "#1").slice(1), 10) || 1;
    if (n - 1 !== cur || !slides[cur].classList.contains("current")) go(n - 1, 0, true);
  }
  window.addEventListener("hashchange", fromHash);
  cur = -1;
  fromHash();
  showUi();
})();
