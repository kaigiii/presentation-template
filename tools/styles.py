"""Turns tools/style_tables.py into CSS variables, and checks that every palette is readable."""
import colorsys
import json

from style_tables import BACKGROUNDS, COMBOS, FONTS, LOOKS, PALETTES

DARK, WHITE = "#14161c", "#ffffff"
FONTS_URL = "https://fonts.googleapis.com/css2?"


def rgb(color):
    return tuple(int(color[i : i + 2], 16) for i in (1, 3, 5))


def to_hex(values):
    return "#%02x%02x%02x" % tuple(round(v) for v in values)


def luminance(color):
    parts = [x / 255 for x in (rgb(color) if isinstance(color, str) else color)]
    red, green, blue = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in parts]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def contrast(a, b):
    dark, light = sorted((luminance(a), luminance(b)))
    return (light + 0.05) / (dark + 0.05)


def blend(front, back, alpha):
    return tuple(f * alpha + b * (1 - alpha) for f, b in zip(rgb(front), rgb(back)))


def text_on(color):
    """Text colour for a filled area: white when it is readable, otherwise near-black."""
    return WHITE if contrast(color, WHITE) >= 3.4 else DARK


def quiet_alpha(p):
    """How transparent the ink may be for secondary text that is still readable on the page and on cards."""
    for percent in range(66, 100, 2):
        if all(contrast(blend(p["ink"], p[back], percent / 100), p[back]) >= 4.6 for back in ("bg", "paper")):
            return percent / 100
    return 1


def lift(color, back, target=4.5):
    """Lighten a colour until it is readable on a dark background."""
    for percent in range(0, 101, 5):
        lighter = blend(WHITE, color, percent / 100)
        if contrast(lighter, back) >= target:
            return to_hex(lighter)
    return WHITE


def hue_gap(color, target):
    hue, _, saturation = colorsys.rgb_to_hls(*(x / 255 for x in rgb(color)))
    return 999 if saturation < 0.15 else abs((hue * 360 - target + 180) % 360 - 180)


def accents(p):
    return [p["accent"], p["accent-2"], p["accent-3"], p["accent-4"]]


def good_and_bad(p):
    """Colours for ticks, crosses, up, down: the greenest and reddest of the palette, else a standard green and red."""
    if all(hue_gap(c, 0) == 999 for c in accents(p)):
        return "#000000", "#808080"  # a palette without any hue stays without
    found = []
    for hue, standard in ((150, "#1f9d63"), (5, "#dc4434")):
        color = min(accents(p), key=lambda c: hue_gap(c, hue))
        if hue_gap(color, hue) > 62 or contrast(color, p["paper"]) < 2:
            color = standard if contrast(standard, p["paper"]) >= 2.4 else lift(standard, p["paper"], 2.6)
        found.append(color)
    return found


def variables(p):
    """Every CSS variable of one palette."""
    light = p["kind"] == "light"
    ink = ", ".join(map(str, rgb(p["ink"])))
    v = {k: p[k] for k in ("bg", "paper", "ink")}
    v["sub"] = f"rgba({ink}, {quiet_alpha(p)})"
    v["line"] = f"rgba({ink}, {0.12 if light else 0.18})"
    for name in ("accent", "accent-2", "accent-3", "accent-4", "muted"):
        v[name] = p[name]
        v[f"on-{name}"] = text_on(p[name])
    v["accent-l"] = f"color-mix(in srgb, {p['accent']} {14 if light else 20}%, {p['bg']})"
    # .slide.dark is the inverted page: dark text on light flips to the ink; light on dark takes a deeper shade of its background
    dark_text = luminance(p["ink"]) < luminance(p["bg"])
    v["deep"] = p["ink"] if dark_text else to_hex(x * 0.55 for x in rgb(p["bg"]))
    v["on-deep"] = p["bg"] if dark_text else p["ink"]
    v["accent-deep"] = lift(p["accent"], v["deep"])
    v["good"], v["bad"] = good_and_bad(p)
    v["on-good"], v["on-bad"] = text_on(v["good"]), text_on(v["bad"])
    return v | p.get("override", {})


def check():
    """Problems in the tables: colours that are hard to read, combinations that name an unknown part."""
    problems = []

    def need(what, a, b, least):
        if contrast(a, b) < least:
            problems.append(f"{what}: contrast {contrast(a, b):.1f} < {least}")

    for name, p in PALETTES.items():
        for back in ("bg", "paper"):
            need(f"{name}: ink on {back}", p["ink"], p[back], 5.5)
            need(f"{name}: accent on {back}", p["accent"], p[back], 3)
            for other in ("accent-2", "accent-3", "accent-4"):
                need(f"{name}: {other} on {back}", p[other], p[back], 2)
        for fill in (*accents(p), p["muted"]):
            need(f"{name}: text on {fill}", fill, text_on(fill), 3)
    for name, (_, _, *parts) in COMBOS.items():
        for part, table in zip(parts, (PALETTES, FONTS, LOOKS, BACKGROUNDS)):
            if part not in table:
                problems.append(f"combination {name}: unknown part {part}")
    return problems


def rule(selector, values, note=""):
    body = "".join(f"  --{name}: {value};\n" for name, value in values.items())
    return (f"/* {note} */\n" if note else "") + f"{selector} {{\n{body}}}"


def font_variables(font):
    return {"font": font["body"], "font-head": font["head"], "w-head": font["weight"]}


def css():
    out = []
    for name, p in PALETTES.items():
        root = ":root,\n" if name == "report" else ""
        out.append(rule(f'{root}[data-theme="{name}"]', variables(p), f"{p['name']}：{p['mood']}"))
    out.append(rule(":root", font_variables(FONTS["sans"]) | {"radius": "24px"}, "質感沒有另外指定時的圓角，以及預設字體"))
    out.append("/* 字體（data-font）：字型檔由 deck.js 依需要載入 */")
    out += [rule(f'body[data-font="{name}"]', font_variables(font), font["name"]) for name, font in FONTS.items()]
    return "\n".join(out)


def font_query(font):
    return "&".join(f"family={family}" for family in font["files"])


def js():
    """THEMES (ids) and FONTS (Google Fonts query of each font) for deck.js."""
    fonts = {name: font_query(font) for name, font in FONTS.items()}
    return f"const THEMES = {json.dumps(list(PALETTES))};\nconst FONTS = {json.dumps(fonts, indent=2)};"


def describe():
    """The four axes and the combinations, for deck.py and the web pages."""
    colors = ("bg", "paper", "ink", "accent", "accent-2", "accent-3", "accent-4", "muted")
    plain = lambda table: [{"id": k, "name": name, "use": use} for k, (name, use) in table.items()]
    return {
        "themes": [
            {"id": k, "name": p["name"], "kind": p["kind"], "mood": p["mood"].split(), "colors": [p[c] for c in colors]}
            for k, p in PALETTES.items()
        ],
        "fonts": [
            {"id": k, "name": f["name"], "mood": f["mood"].split(), "note": f["note"], "css": f"{FONTS_URL}{font_query(f)}&display=swap"}
            for k, f in FONTS.items()
        ],
        "looks": plain(LOOKS),
        "backgrounds": plain(BACKGROUNDS),
        "combos": [
            {"id": k, "name": name, "mood": mood.split(), "theme": theme, "font": font, "look": look, "bg": bg}
            for k, (name, mood, theme, font, look, bg) in COMBOS.items()
        ],
    }
