/* =====================================================================
   CODE — 程式碼上色：<pre class="code" data-lang="python" data-mark="9:1 12-13:3">原始碼</pre>
   data-mark="列:第幾下"；data-diff 讓 + 和 - 開頭的列變綠和紅；class="plain" 不顯示列號
   ===================================================================== */
const WORDS = {
  python: "and as async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield",
  js: "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield interface type implements enum",
  json: "true false null",
  sql: "select from where and or not in as on join left right inner outer group order by limit insert into values update set delete create table primary key references null is desc asc distinct count sum avg max min having union",
  bash: "if then else fi for do done while case esac function export echo cd sudo",
};
const COMMENT = { python: "#.*", bash: "#.*", js: "//.*|/\\*[^]*?\\*/", sql: "--.*", json: "(?!)" };

/** Splits source into coloured spans. Good enough for slides; unknown languages stay plain. */
function colorize(source, lang) {
  if (!WORDS[lang]) return esc(source);
  const words = WORDS[lang].split(" ").join("|");
  const parts = [
    ["rem", COMMENT[lang]],
    ["str", "\"\"\"[^]*?\"\"\"|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`"],
    ["key", `\\b(?:${words})\\b`],
    ["lit", "\\b\\d[\\d_.]*\\b"],
    ["fn", "\\b\\w+(?=\\()"],
    ["type", "\\b[A-Z]\\w*[a-z]\\w*\\b"],
  ];
  const pattern = new RegExp(parts.map(([name, re]) => `(?<${name}>${re})`).join("|"), lang === "sql" ? "gi" : "g");
  let out = "";
  let end = 0;
  for (const m of source.matchAll(pattern)) {
    const [kind] = Object.entries(m.groups).find(([, v]) => v !== undefined);
    // a token over several lines is closed and opened again on each line
    out += esc(source.slice(end, m.index)) + m[0].split("\n").map((s) => tag("span", { class: kind }, esc(s))).join("\n");
    end = m.index + m[0].length;
  }
  return out + esc(source.slice(end));
}

/** "9:1 12-13:3" → Map(9 → 1, 12 → 3, 13 → 3) */
function marksOf(text = "") {
  const marks = new Map();
  for (const part of text.split(/[\s,]+/).filter(Boolean)) {
    const [range, press = "0"] = part.split(":");
    const [from, to = from] = range.split("-").map(Number);
    for (let n = from; n <= to; n++) marks.set(n, press);
  }
  return marks;
}

function drawCode(pre) {
  const { lang, mark, diff } = pre.dataset;
  const source = pre.textContent.replace(/^\n+|\s+$/g, "");
  const marks = marksOf(mark);
  pre.innerHTML = colorize(source, lang).split("\n").map((html, i) => {
    const sign = diff !== undefined && { "+": " add", "-": " del" }[html[0]];
    const band = marks.has(i + 1) ? tag("i", { class: "hl", ...beat(marks.get(i + 1), "fade") }) : "";
    return `<span class="l${sign || ""}">${band}${html || " "}</span>`;
  }).join("");
}
