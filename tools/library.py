"""Reads the library: layouts/*.html, tools/recipes.tsv and the chart descriptions. Used by the other tools."""
import functools
import html
import json
import pathlib
import re

from style_tables import COMBOS

ROOT = pathlib.Path(__file__).resolve().parent.parent
AXES = {"theme": "themes", "font": "fonts", "look": "looks", "bg": "backgrounds"}  # data-… on <body> → key in styles.describe()
DEFAULT_STYLE = {"theme": "report", "font": "sans", "look": "soft", "bg": "none"}

# what the content looks like: (id, name, use); the layouts are in layouts/<id>.html
SHAPES = [
    ("cover", "封面", "題目、講者"),
    ("agenda", "大綱", "等一下要講哪幾段"),
    ("section", "章節頁", "換段落"),
    ("statement", "一句話", "只有一個主張或問句"),
    ("points", "並列要點", "幾個沒有先後的重點"),
    ("text", "一段文字", "定義、段落、原文"),
    ("formula", "公式算式", "公式、推導、把帳算給人看"),
    ("quote", "引言證言", "別人說的話、引用研究"),
    ("number", "一個數字", "一兩個數字就講完"),
    ("numbers", "多個數字", "三個以上、彼此獨立的數字"),
    ("category", "比大小", "各類別的數值、排名"),
    ("trend", "隨時間變化", "數字怎麼變、增減了什麼"),
    ("part", "占比組成", "整體由什麼組成"),
    ("spread", "分布", "集中在哪、差異多大"),
    ("relation", "變數關係", "兩三個變數、流向、交集、定位"),
    ("map", "地圖", "各縣市數值"),
    ("table", "表格", "多個項目 × 多個欄位"),
    ("versus", "兩方對照", "A 和 B、前和後、問題和解法"),
    ("steps", "有順序的步驟", "流程、循環、因果"),
    ("schedule", "時間安排", "里程碑、議程、甘特"),
    ("hierarchy", "階層結構", "上下層、分支、架構"),
    ("network", "節點連線", "誰連到誰、誰呼叫誰"),
    ("frame", "分格框架", "SWOT、四象限、九宮格、看板"),
    ("photo", "照片", "照片是主角"),
    ("device", "畫面展示", "截圖、手機、網站、影片"),
    ("people", "人或單位", "團隊、講者、合作夥伴"),
    ("code", "程式碼", "程式、指令、API"),
    ("interactive", "現場互動", "投票、測驗、計時、抽籤"),
    ("qa", "問答", "預備問題、FAQ"),
    ("refs", "參考資料", "來源列表"),
    ("closing", "結尾", "謝謝、聯絡、行動呼籲"),
]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def slides(markup):
    """The HTML of every slide in a page, in order."""
    markup = re.sub(r"<!--.*?-->", "", markup, flags=re.S)
    return re.findall(r'<section class="slide\b.*?</section>', markup, re.S)


def beats(slide):
    """Every press number used in a slide, in its markup and in its charts."""
    found = {int(n) for n in re.findall(r'data-(?:b|bar-beat)="(\d+)"', slide)}
    for _, options in charts(slide):
        found |= chart_beats(options)
    marks = re.search(r'data-mark="([^"]*)"', slide)
    if marks:
        found |= {int(part.split(":")[1]) for part in marks.group(1).split()}
    return found


def charts(slide):
    """(type, options) of every chart and diagram. Raises ValueError when the JSON is broken."""
    found = re.findall(r'data-chart="([^"]*)"[^>]*>\s*<script type="application/json">(.*?)</script>', slide, re.S)
    return [(kind, json.loads(source)) for kind, source in found]


def chart_beats(options):
    """Press numbers named in chart options. With step: true one press shows one item."""
    found = set()
    for key, value in options.items():
        if key.lower().endswith("beat"):
            found.add(value)
        elif key == "beats":
            found |= set(value.values() if isinstance(value, dict) else value)
        for part in value if isinstance(value, list) else [value]:
            for inner in part if isinstance(part, list) else [part]:
                if isinstance(inner, dict):
                    found |= chart_beats(inner)
    start = 1 if "pairs" in options else 0  # matching lines wait for the first press
    if start and "beat" not in options:
        found.add(start)
    if options.get("step"):
        lists = [options[k] for k in ("items", "labels", "branches", "layers", "messages", "bones", "sets", "rows", "pairs", "events", "groups") if k in options]
        count = len(lists[0]) + ("sets" in options and "center" in options) if lists else 0
        first = options.get("beat", start)
        found |= set(range(first, first + count))
    return found


def chart_docs():
    """Every data-chart type with its description, from the comment above the function that draws it."""
    docs = {}
    for script in ("charts-axis", "charts-part", "charts-rows", "charts-grid", "taiwan", "world", "charts-special", "diagrams"):
        for comment, name in re.findall(r"/\*\*((?:(?!\*/).)*)\*/\nCHARTS\.(\w+) =", read(f"src/js/{script}.js"), re.S):
            docs[name] = " ".join(line.strip(" *") for line in comment.strip().splitlines())
    return docs


def describe(slide, shape, number):
    """Everything the catalog and deck.py need to know about one layout: its data-… attributes, and what can be counted."""
    given = {key: html.unescape(value) for key, value in re.findall(r'data-(layout|name|fits|tags|use)="([^"]*)"', slide[: slide.index(">\n")])}
    missing = {"layout", "name", "tags", "use"} - given.keys()
    if missing:
        raise SystemExit(f"layouts/{shape}.html, slide {number}: no data-{' data-'.join(sorted(missing))}")
    limits = [int(n) for n in given["fits"].split("-")] if "fits" in given else None
    return {
        "id": given["layout"],
        "name": given["name"],
        "use": given["use"],
        "tags": given["tags"].split(),
        "shape": shape,
        "items": limits and [limits[0], limits[-1]],
        "photos": slide.count("<img") - slide.count("qr-sample"),
        "beats": max(beats(slide), default=0),
        "file": f"layouts/{shape}.html",
        "n": number,
        "html": slide,
    }


@functools.cache
def layouts():
    """Every layout by id, in the order of SHAPES."""
    found = [describe(slide, shape, i) for shape, *_ in SHAPES for i, slide in enumerate(slides(read(f"layouts/{shape}.html")), 1)]
    by_id = {d["id"]: d for d in found}
    if len(by_id) < len(found):
        raise SystemExit("two layouts have the same data-layout")
    return by_id


@functools.cache
def recipes():
    """tools/recipes.tsv: the pages for a kind of presentation, in order. Unknown layouts or styles are an error."""
    found = {}
    for line in read("tools/recipes.tsv").splitlines():
        if not line or line.startswith("# "):
            continue
        name, title, words, style, pages = line.split("\t")
        wrong = [x for x in pages.split() if x not in layouts()] + ([] if style in COMBOS else [style])
        if wrong:
            raise SystemExit(f"recipes.tsv, {name}: unknown {' '.join(wrong)}")
        found[name] = {"id": name, "name": title, "tags": words.split(), "style": style, "pages": pages.split()}
    return found


def item_range(layout, dash="–"):
    """[3, 5] → "3–5", [4, 4] → "4", None → "-"."""
    if not layout["items"]:
        return "-"
    low, high = layout["items"]
    return str(low) if low == high else f"{low}{dash}{high}"
