"""Look things up: layouts, recipes, shapes, charts, styles. Used by deck.py."""
import json
import sys

import styles
from library import AXES, SHAPES, chart_docs, charts, item_range, layouts, recipes

STYLES = styles.describe()


def layout(name):
    if name not in layouts():
        sys.exit(f"no layout {name}; try: python3 tools/deck.py find")
    return layouts()[name]


def score(d, words):
    """How well a layout fits the search words; name and tags count more than the description."""
    shape_name, shape_use = next((name, use) for shape, name, use in SHAPES if shape == d["shape"])
    total = 0
    for word in words:
        total += 3 * (word in d["name"].lower() or word in d["id"])
        total += 3 * any(word in tag.lower() for tag in d["tags"])
        total += word in d["use"].lower()
        total += word in shape_name + shape_use or word == d["shape"]
    return total


def find(args):
    def fits(d):
        return (
            (not args.shape or d["shape"] in args.shape.split(","))
            and (not args.items or (d["items"] and d["items"][0] <= args.items <= d["items"][1]))
            and (not args.photo or d["photos"])
            and (not args.no_photo or not d["photos"])
            and (not args.no_beats or not d["beats"])
        )

    words = [w.lower() for w in args.words]
    found = [(score(d, words), d) for d in filter(fits, layouts().values())]
    if words:
        found = sorted((x for x in found if x[0]), key=lambda x: -x[0])
    if not found:
        sys.exit("nothing matches; drop a condition, or list shapes with: python3 tools/deck.py shapes")
    limit = len(found) if args.all else 15
    for _, d in found[:limit]:
        numbers = f"items {item_range(d, '-'):<5}photos {d['photos']:<3}beats {d['beats']:<2}"
        print(f"{d['id']:<21}{d['shape']:<12}{numbers} {d['name']}：{d['use']}")
    if len(found) > limit:
        print(f"... {len(found) - limit} more (add --all)")


def list_recipes(args):
    words = [w.lower() for w in args.words]
    found = [r for r in recipes().values() if not words or any(w in " ".join([r["id"], r["name"], *r["tags"]]).lower() for w in words)]
    if not found:
        sys.exit("no recipe for that; pick layouts by the shape of the content instead: python3 tools/deck.py shapes")
    for r in found:
        print(f"{r['id']:<16}{r['name']}（{'、'.join(r['tags'])}）  --style {r['style']}")
        if len(found) <= 5:
            print("".join(f"    {name:<21}{layouts()[name]['name']}\n" for name in r["pages"]), end="")


def list_shapes(_):
    for shape, name, use in SHAPES:
        count = sum(d["shape"] == shape for d in layouts().values())
        print(f"{shape:<12}{name}：{use}（{count}）")


def list_charts(args):
    docs = chart_docs()
    if not args.type:
        for kind, doc in docs.items():
            print(f"{kind:<12}{doc.split('。')[0]}")
        return
    if args.type not in docs:
        sys.exit(f"no chart type {args.type}; list them with: python3 tools/deck.py charts")
    print(docs[args.type])
    for d in layouts().values():
        for kind, options in charts(d["html"]):
            if kind == args.type:
                print(f"\nexample ({d['id']}):\n{json.dumps(options, ensure_ascii=False)}")
                return


def show(args):
    print("\n\n".join(layout(name)["html"] for name in args.layouts))


def list_styles(args):
    def fits(x):
        text = " ".join([x["id"], x["name"], *x.get("mood", []), x.get("use", "")])
        return not args.words or any(word in text for word in args.words)

    for c in filter(fits, STYLES["combos"]):
        parts = " ".join(f"{axis}={c[axis]}" for axis in AXES)
        print(f"{c['id']:<16}{c['name']}（{'、'.join(c['mood'])}）  {parts}")
    if not (args.parts or args.words):
        return
    for key in AXES.values():
        rows = list(filter(fits, STYLES[key]))
        if rows:
            print(f"\n[{key}]")
        for x in rows:
            kind = f" ({x['kind']})" if "kind" in x else ""
            note = f"。{x['note']}" if "note" in x else ""
            print(f"{x['id']:<12}{x['name']}{kind}：{'、'.join(x['mood']) if 'mood' in x else x['use']}{note}")
