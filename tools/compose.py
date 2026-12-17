"""Assemble a new deck, or give a deck another style. Used by deck.py."""
import html
import os
import pathlib
import re
import shutil
import sys

from browse import STYLES, layout
from library import AXES, DEFAULT_STYLE, ROOT, recipes

PAGE = """<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
    <title>{title}</title>
    <link rel="stylesheet" href="{root}engine/deck.css" />
  </head>
  {body}
    <div id="stage">
{slides}
    </div>
    <script src="{root}engine/deck.js"></script>
  </body>
</html>
"""


def pick_style(args, start):
    """The four axes: a starting point, then --style, then --theme --font --look --bg."""
    style = dict(start)
    if args.style:
        combo = next((c for c in STYLES["combos"] if c["id"] == args.style), None)
        if not combo:
            sys.exit(f"no style {args.style}; list them with: python3 tools/deck.py styles")
        style = {axis: combo[axis] for axis in AXES}
    for axis, key in AXES.items():
        wanted = getattr(args, axis)
        known = [x["id"] for x in STYLES[key]]
        if wanted and wanted not in known:
            sys.exit(f"no {axis} {wanted}; choose from: {' '.join(known)}")
        style[axis] = wanted or style[axis]
    return style


def body_tag(style):
    return "<body " + " ".join(f'data-{axis}="{style[axis]}"' for axis in AXES) + ">"


def prepare(name, number, root):
    """A layout made ready for a deck: without its catalog data, with ids of its own, and paths from the deck's folder."""
    d = layout(name)
    slide = re.sub(r'\s+data-(?:layout|name|fits|tags|use)="[^"]*"', "", d["html"], count=5 if d["items"] else 4)
    slide = re.sub(r'\s+(?=data-notes=)', " ", slide, count=1)
    for own in set(re.findall(r'\bid="([^"]+)"', slide)):  # the same layout may be used twice
        slide = re.sub(rf'(?<=["#(]){re.escape(own)}(?=["\s)])', f"{own}-{number}", slide)
    slide = slide.replace("../assets/", f"{root}assets/")
    return f"      <!-- {number}. {d['name']}（{name}） -->\n      {slide}"


def bring_files(page, folder):
    """A deck outside this template gets its own copy of the engine and of the pictures it uses, so its folder can be moved or sent."""
    wanted = ["engine/deck.css", "engine/deck.js", *re.findall(r'assets/[^"\')\s]+', page)]
    for name in dict.fromkeys(wanted):
        if (ROOT / name).exists() and not (folder / name).exists():
            (folder / name).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / name, folder / name)


def new(args):
    names, style = args.layouts, args.style
    if args.recipe:
        if args.recipe not in recipes():
            sys.exit(f"no recipe {args.recipe}; list them with: python3 tools/deck.py recipes")
        recipe = recipes()[args.recipe]
        names, args.style = names or recipe["pages"], style or recipe["style"]
    if not names:
        sys.exit("name the layouts (cover-center dumbbell closing) or a --recipe")
    out = pathlib.Path(args.file)
    if out.exists() and not args.force:
        sys.exit(f"{out} already exists (use --force to overwrite)")
    folder = out.resolve().parent
    inside = folder.is_relative_to(ROOT)
    root = os.path.relpath(ROOT, folder).replace(os.sep, "/") if inside else "."
    root = "" if root == "." else f"{root}/"
    body = body_tag(pick_style(args, DEFAULT_STYLE))
    made = [prepare(name, i, root) for i, name in enumerate(names, 1)]
    page = PAGE.format(title=html.escape(args.title), root=root, body=body, slides="\n\n".join(made))
    folder.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")
    if not inside:
        bring_files(page, folder)
    print(f"wrote {out}: {len(made)} slides. Replace the sample text, numbers and photos, then run: python3 tools/deck.py check {out}")


def restyle(args):
    path = pathlib.Path(args.file)
    page = path.read_text(encoding="utf-8")
    old = re.search(r"<body[^>]*>", page)
    current = dict(re.findall(r'data-(theme|font|look|bg)="([^"]+)"', old.group(0)))
    body = body_tag(pick_style(args, DEFAULT_STYLE | current))
    path.write_text(page.replace(old.group(0), body, 1), encoding="utf-8")
    print(path, body)
    if "<style>" in page[: old.start()]:
        print("note: this deck has its own <style> in <head>; its rules win over the new style where they overlap")
