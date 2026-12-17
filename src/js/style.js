/* ---------- 外觀：網址參數與字體載入 ---------- */

const AXES = ["theme", "font", "look", "bg"];

/** ?theme= &font= &look= &bg= previews a deck in another style without editing it. */
function applyUrlStyle() {
  const query = new URLSearchParams(location.search);
  for (const axis of AXES) if (query.has(axis)) document.body.setAttribute(`data-${axis}`, query.get(axis));
}

/** Load the web font files of the chosen font only. A bundled deck already carries them. */
function loadFont() {
  const families = FONTS[document.body.dataset.font ?? "sans"];
  if (!families || document.getElementById("deck-fonts")) return;
  const sheet = Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: `https://fonts.googleapis.com/css2?${families}&display=swap`,
  });
  document.head.append(sheet);
}
