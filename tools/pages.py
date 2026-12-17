"""Fills src/pages/*.html: index.html, catalog.html (all layouts, with filters) and styles.html (style mixer)."""
import html
import json
import re
import textwrap

import styles
from library import AXES, SHAPES, item_range, layouts, read, recipes, slides

DECKS = ["final-report", "capstone", "research", "pitch", "book-club", "workshop"]  # their <title> and description are shown


def fill(page, **parts):
    """Replace every @@NAME@@ in src/pages/<page>; a name without a value is an error."""
    parts["BASE"] = textwrap.indent(read("src/pages/base.css").strip(), " " * 6)
    return re.sub(r"@@(\w+)@@", lambda m: str(parts[m.group(1)]), read(f"src/pages/{page}"))


def counts():
    made = styles.describe()
    return {
        "LAYOUT_COUNT": len(layouts()),
        "RECIPE_COUNT": len(recipes()),
        "DECK_COUNT": len(DECKS),
        "COMBO_COUNT": len(made["combos"]),
        **{f"{axis.upper()}_COUNT": len(made[key]) for axis, key in AXES.items()},
    }


def index_page():
    return fill("index.html", **counts())


# ---------------------------------------------------------------- catalog


def option(value, label):
    return f'<option value="{html.escape(value)}">{html.escape(label)}</option>'


def thumb(name):
    return f'<img src="assets/thumbs/{name}.webp" alt="" loading="lazy" width="480" height="270" />'


def layout_card(d):
    facts = [f"{item_range(d)} 項"] if d["items"] else []
    facts += [f"{d['photos']} 張圖"] if d["photos"] else []
    facts.append(f"按 {d['beats']} 下" if d["beats"] else "不用按")
    shape_name = next(name for shape, name, _ in SHAPES if shape == d["shape"])
    low, high = d["items"] or (0, 0)
    data = {
        "id": d["id"],
        "shape": d["shape"],
        "low": low,
        "high": high,
        "photos": d["photos"],
        "words": " ".join([d["id"], d["name"], d["use"], *d["tags"], shape_name]).lower(),
    }
    attributes = " ".join(f'data-{name}="{html.escape(str(value))}"' for name, value in data.items())
    return (
        f'<a class="item" {attributes} href="{d["file"]}#{d["n"]}">{thumb(d["id"])}'
        f'<div class="meta"><b>{html.escape(d["name"])}</b><span class="code">{d["id"]}</span></div>'
        f'<p>{html.escape(d["use"])}</p><div class="facts">{"・".join(facts)}</div></a>'
    )


def deck_card(name):
    page = read(f"decks/{name}.html")
    title, description = re.search(r'<title>(.*?)</title>\s*<meta name="description" content="([^"]*)"', page).groups()
    return (
        f'<a class="item" href="decks/{name}.html">{thumb(f"deck-{name}")}'
        f'<div class="meta"><b>{title}</b></div><p>{description}</p><div class="facts">{len(slides(page))} 頁</div></a>'
    )


def catalog_page():
    def chip(shape, name, use):
        count = sum(d["shape"] == shape for d in layouts().values())
        return f'<button data-shape="{shape}" title="{html.escape(use)}">{name} <small>{count}</small></button>'

    return fill(
        "catalog.html",
        **counts(),
        CHIPS="".join(chip(*shape) for shape in SHAPES),
        RECIPES=json.dumps({r["id"]: r["pages"] for r in recipes().values()}),
        RECIPE_OPTIONS="".join(option(r["id"], r["name"]) for r in recipes().values()),
        ITEM_OPTIONS="".join(option(str(i), f"{i} 項") for i in range(1, 10)),
        COMBO_OPTIONS="".join(option("&".join(f"{axis}={c[axis]}" for axis in AXES), c["name"]) for c in styles.describe()["combos"]),
        CARDS="\n".join(map(layout_card, layouts().values())),
        DECKS="\n".join(map(deck_card, DECKS)),
    )


# ---------------------------------------------------------------- styles


def styles_page():
    made = styles.describe()
    data = {**{axis: made[key] for axis, key in AXES.items()}, "combos": made["combos"]}
    previews = [f"{layouts()[name]['file']}#{layouts()[name]['n']}" for name in ("three-cards", "cover-split", "columns", "manifesto", "gantt")]
    return fill("styles.html", **counts(), DATA=json.dumps(data, ensure_ascii=False).replace("</", "<\\/"), PREVIEWS=json.dumps(previews))
