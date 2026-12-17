"""Rebuild everything that is generated: engine/, reference/layouts.md, reference/charts.md, index.html, catalog.html, styles.html.

usage: python3 tools/build.py

Sources you edit:
  layouts/*.html            the layouts, one file per shape of content
  src/css, src/js           the engine
  src/pages                 templates of the pages and of reference/charts.md
  tools/style_tables.py     palettes, fonts, looks, backgrounds, combinations
  tools/recipes.tsv         which layouts make up a kind of presentation
"""
import styles
from library import ROOT, SHAPES, chart_docs, charts, item_range, layouts, read, recipes
from pages import catalog_page, index_page, styles_page

# order matters: later files may override or use earlier ones
CSS = """looks backgrounds stage beats components layout tables text formulas charts diagrams frames schedule media interactive code ui print""".split()
JS = """style icons core charts-axis charts-part charts-rows charts-grid charts-special taiwan-data taiwan world-data world diagrams code widgets deck""".split()
NOTE = "/* 由 src/ 產生（python3 tools/build.py），不要直接改這個檔案 */"


def engine_css():
    return "\n\n".join([NOTE, styles.css(), *(read(f"src/css/{name}.css").strip() for name in CSS)]) + "\n"


def engine_js():
    parts = [read(f"src/js/{name}.js").strip() for name in JS]
    return "\n\n".join([NOTE, "(() => {", '"use strict";', styles.js(), *parts, "})();"]) + "\n"


def layouts_md():
    lines = [
        "# 場合配方與版型索引（自動產生，不要手動改）",
        "",
        "## 場合配方：常見簡報的建議頁序",
        "",
        "`python3 tools/deck.py new 檔名 --recipe id` 直接組好。頁數和順序都可以改。",
        "",
        *(f"- `{r['id']}` {r['name']}（{'、'.join(r['tags'])}）：{' '.join(r['pages'])}" for r in recipes().values()),
        "",
        "# 版型",
        "",
        "依「內容長什麼樣子」分類，HTML 在 `layouts/<分類>.html`。格式：`名字` 說明｜項目數｜需要的照片數｜按幾下講完｜什麼時候用。`-` 表示沒有。",
        "",
    ]
    for shape, name, use in SHAPES:
        lines += [f"## {name}（{shape}）：{use}", ""]
        found = [d for d in layouts().values() if d["shape"] == shape]
        lines += [f"- `{d['id']}` {d['name']}｜{item_range(d)}｜{d['photos'] or '-'}｜{d['beats'] or '-'}｜{d['use']}" for d in found]
        lines.append("")
    return "\n".join(lines)


def charts_md():
    examples = {}
    for d in layouts().values():
        for kind, _ in charts(d["html"]):
            examples.setdefault(kind, {})[f"`{d['id']}`"] = True
    lines = [read("src/pages/charts.md").strip(), ""]
    for kind, doc in chart_docs().items():
        lines += [f"### `{kind}`", "", doc, *(["", f"範例：{'、'.join(examples[kind])}"] if kind in examples else []), ""]
    return "\n".join(lines)


def main():
    problems = styles.check()
    if problems:
        raise SystemExit("tools/style_tables.py:\n" + "\n".join(problems))
    made = {
        "engine/deck.css": engine_css(),
        "engine/deck.js": engine_js(),
        "reference/layouts.md": layouts_md(),
        "reference/charts.md": charts_md(),
        "index.html": index_page(),
        "catalog.html": catalog_page(),
        "styles.html": styles_page(),
    }
    for name, content in made.items():
        path = ROOT / name
        path.parent.mkdir(exist_ok=True)
        path.write_text(content, encoding="utf-8")
    print(f"{len(layouts())} layouts, {len(recipes())} recipes, {len(chart_docs())} chart types; wrote {' '.join(made)}")


if __name__ == "__main__":
    main()
