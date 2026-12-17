"""One self-contained HTML file of a deck, for email, USB or offline use. Used by deck.py."""
import base64
import html
import mimetypes
import pathlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

from library import DEFAULT_STYLE
from styles import FONTS, FONTS_URL

BROWSER = {"User-Agent": "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36"}  # gets woff2 files
ENGINE_TEXT = "0123456789.,:%+−-–/✓✕△▲▼→←≥<⟷轉少多差人"  # drawn by the scripts and style sheet
CHUNK = 120  # characters per request


def is_local(path):
    return not re.match(r"https?:|data:|//|#", path)


def data_uri(content, mime):
    return f"data:{mime};base64,{base64.b64encode(content).decode()}"


def inline_code(page, folder):
    """Put the local style sheets and scripts into the page."""

    def inline(tag):
        def replace(match):
            path = match.group(1)
            if not is_local(path):
                return match.group(0)
            code = (folder / path).read_text(encoding="utf-8")
            if tag == "script":  # these would end the script early, or start a comment
                code = code.replace("</script", r"<\/script").replace("<!--", r"<\!--")
            return f"<{tag}>\n{code}\n</{tag}>"

        return replace

    page = re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>', inline("style"), page)
    return re.sub(r'<script src="([^"]+)"></script>', inline("script"), page)


def inline_images(page, folder):
    """Images in src="…" and in background-image: url(…)."""

    def embed(path):
        mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
        return data_uri((folder / path).read_bytes(), mime)

    def replace(match):
        before, path, after = match.groups()
        return f"{before}{embed(path)}{after}" if is_local(path) else match.group(0)

    kinds = r"\.(?:jpe?g|png|gif|webp|svg)"
    page = re.sub(rf'(src=")([^"]+{kinds})(")', replace, page)
    return re.sub(rf"(url\([\"']?)([^\"')]+{kinds})([\"']?\))", replace, page)


def characters(page):
    """Every character that can appear on a slide. Speaker notes do not need a web font."""
    stage = page[page.index("<body") :]
    chart_data = "".join(re.findall(r'<script type="application/json">(.*?)</script>', stage, re.S))
    attributes = "".join(re.findall(r'data-(?:items|suffix|prefix)="([^"]*)"', stage))
    markup = re.sub(r"<(script|style)\b.*?</\1>", "", stage, flags=re.S)
    text = html.unescape(re.sub(r"<[^>]+>", "", markup) + attributes) + chart_data + ENGINE_TEXT
    latin = map(chr, range(33, 127))
    return sorted(c for c in {*text, *latin} if c.isprintable() and c != " ")


def download(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=BROWSER), timeout=30).read()


def font_sheet(family, part):
    """@font-face rules with the font files inside, for one family and up to CHUNK characters."""
    query = f"{FONTS_URL}{family}&display=swap&text={urllib.parse.quote(''.join(part), safe='')}"
    try:
        sheet = download(query).decode()
        for url in set(re.findall(r"url\((https://[^)]+)\)", sheet)):
            sheet = sheet.replace(url, data_uri(download(url), "font/woff2"))
    except urllib.error.HTTPError as error:
        if error.code == 400:
            return ""  # none of these characters exist in this font
        raise
    used = ", ".join(f"U+{ord(c):X}" for c in part)
    return sheet.replace("}", f"  unicode-range: {used};\n}}")


def inline_fonts(page):
    """The font files themselves, only the characters this deck uses. Google Fonts makes the subset, so it receives the list of characters."""
    chosen = re.search(r'<body[^>]*data-font="([\w-]+)"', page)
    families = [f"family={name}" for name in FONTS[chosen.group(1) if chosen else DEFAULT_STYLE["font"]]["files"]]
    needed = characters(page)
    parts = [needed[i : i + CHUNK] for i in range(0, len(needed), CHUNK)]
    try:
        sheets = [font_sheet(family, part) for family in families for part in parts]
    except OSError as error:
        sys.exit(f"could not download fonts: {error}")
    return page.replace("</head>", f'<style id="deck-fonts">\n{"".join(sheets)}\n</style>\n</head>', 1)


def bundle(args):
    deck = pathlib.Path(args.file)
    folder = deck.resolve().parent
    page = inline_code(inline_images(deck.read_text(encoding="utf-8"), folder), folder)
    if args.fonts:
        page = inline_fonts(page)
    out = pathlib.Path(args.out or pathlib.Path("dist") / deck.name)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")
    print(f"wrote {out} ({out.stat().st_size // 1024} KB)")
