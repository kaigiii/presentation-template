"""Look for leftovers and mistakes in a deck before presenting. Used by deck.py."""
import pathlib
import re
import sys

from browse import STYLES
from library import AXES, beats, chart_docs, charts, slides

SAMPLE_TEXT = ["範例數據", "請替換", "請換成", "王小明", "陳小華", "林大同", "example.com", "簡報主標題", "課程名稱", "資料來源：機構名稱"]



def check_body(page):
    body = re.search(r"<body[^>]*>", page)
    for axis, value in re.findall(r'data-(theme|font|look|bg)="([^"]*)"', body.group(0) if body else ""):
        if value not in [x["id"] for x in STYLES[AXES[axis]]]:
            yield f'body: data-{axis}="{value}" does not exist'


def check_charts(slide, known):
    try:
        found = charts(slide)
    except ValueError as error:
        yield f"the chart data is not valid JSON: {error}"
        return
    if len(found) != slide.count("data-chart="):
        yield 'a data-chart has no <script type="application/json"> with its data'
    for kind, _ in found:
        if kind not in known:
            yield f'data-chart="{kind}" does not exist; choose from: {" ".join(sorted(known))}'


def check_slide(slide, folder):
    notes = re.search(r'data-notes="([^"]*)"', slide)
    if not notes or not notes.group(1).strip():
        yield "no speaker notes"
    if "data-layout=" in slide:
        yield "still has the catalog data of the layout (data-layout, data-tags ...); deck.py new removes it"
    for source in re.findall(r'(?:src|poster|href)="([^"#]+)"', slide):
        if not re.match(r"https?:|data:|mailto:|//", source) and not (folder / source.split("?")[0]).exists():
            yield f"missing file {source}"
    for tag in re.findall(r"<[^>]*\sdata-b=[^>]*>", slide):
        if re.search(r'style="[^"]*(?<![-\w])(opacity|transform|clip-path):', tag):
            yield "an element with data-b has inline opacity, transform or clip-path, which breaks its entrance; use --o, rotate or translate"
            break
    visible = re.sub(r'data-notes="[^"]*"', "", slide)
    left = [text for text in SAMPLE_TEXT if text in visible]
    if left:
        yield "sample content left: " + "、".join(left)


def check_beats(slide):
    try:
        used = beats(slide)
    except ValueError:
        return  # already reported by check_charts
    empty = [n for n in range(1, max(used, default=0)) if n not in used]
    if empty:
        yield f"press {empty} shows nothing (data-b skips a number)"


def check(args):
    path = pathlib.Path(args.file)
    page = path.read_text(encoding="utf-8")
    known = chart_docs()
    problems = list(check_body(page))
    for i, slide in enumerate(slides(page), 1):
        found = [*check_slide(slide, path.resolve().parent), *check_charts(slide, known), *check_beats(slide)]
        problems += [f"slide {i}: {problem}" for problem in found]
    print("\n".join(problems) or "no problems found")
    print("This only reads the file. Still open it and press through once, forwards and backwards.")
    sys.exit(bool(problems))
