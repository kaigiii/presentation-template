"""PDF and pictures of a deck, made by the Chrome (or Edge, Chromium) that is already installed, and its speaker notes. Used by deck.py."""
import html
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

from library import slides

PLACES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
]
NAMES = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"]


def browser():
    found = [os.environ.get("CHROME_PATH"), *PLACES, *map(shutil.which, NAMES)]
    for path in found:
        if path and pathlib.Path(path).exists():
            return path
    sys.exit("Chrome was not found. Set CHROME_PATH, or open the deck in any browser and choose Print → Save as PDF.")


def run(url, out, *options):
    """One page load without a window. The time budget lets web fonts arrive first."""
    out.parent.mkdir(parents=True, exist_ok=True)
    before = out.stat().st_mtime_ns if out.exists() else None
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        command = [browser(), "--headless", "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={profile}", "--virtual-time-budget=10000", *options, url]
        result = subprocess.run(command, capture_output=True, text=True, timeout=180)
    if not out.exists() or out.stat().st_mtime_ns == before:
        sys.exit(f"the browser did not write {out}:\n{result.stderr[-800:]}")


def pdf(args):
    deck = pathlib.Path(args.file).resolve()
    out = pathlib.Path(args.out or deck.with_suffix(".pdf")).resolve()
    run(deck.as_uri(), out, "--no-pdf-header-footer", f"--print-to-pdf={out}")
    print(f"wrote {out}: {len(slides(deck.read_text(encoding="utf-8")))} pages, {out.stat().st_size // 1024} KB")


def shots(args):
    """Every slide after its last press, as PNG files to look at."""
    deck = pathlib.Path(args.file).resolve()
    folder = pathlib.Path(args.out or deck.with_name(f"{deck.stem}-shots")).resolve()
    count = len(slides(deck.read_text(encoding="utf-8")))
    for n in args.pages or range(1, count + 1):
        if not 1 <= n <= count:
            sys.exit(f"there is no slide {n}; the deck has {count}")
        out = folder / f"{n:02d}.png"
        run(f"{deck.as_uri()}?show=all#{n}", out, "--window-size=1920,1080", "--force-device-scale-factor=0.5", f"--screenshot={out}")
        print(out)


def speaking_seconds(text):
    """About 220 Chinese characters or 130 English words a minute; (stage directions) are not spoken."""
    spoken = re.sub(r"（[^）]*）|\([^)]*\)", "", text)
    characters = len(re.findall(r"[\u3400-\u9fff]", spoken))
    words = len(re.findall(r"[A-Za-z0-9][\w.,%'-]*", spoken))
    return characters / 220 * 60 + words / 130 * 60


def clock(seconds):
    return f"{round(seconds) // 60}:{round(seconds) % 60:02d}"


def notes(args):
    """The speaker notes as a document to practise with, with an estimate of the time."""
    deck = pathlib.Path(args.file)
    parts, total = [], 0
    for n, slide in enumerate(slides(deck.read_text(encoding="utf-8")), 1):
        heading = re.search(r"<h[12]\b.*?</h[12]>", slide, re.S)
        title = html.unescape(re.sub(r"<[^>]+>", "", re.sub(r"<br\s*/?>", " ", heading.group(0)))) if heading else ""
        script = html.unescape(re.search(r'data-notes="([^"]*)"|$', slide).group(1) or "").strip()
        seconds = speaking_seconds(script)
        total += seconds
        parts.append(f"## {n}. {' '.join(title.split())}　{clock(seconds)}\n\n{script or '（沒有講稿）'}\n")
    out = pathlib.Path(args.out or deck.with_name(f"{deck.stem}-notes.md"))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f"# 講稿　約 {clock(total)}\n\n時間是照字數估的（每分鐘約 220 字），不含停頓、互動和影片。\n\n" + "\n".join(parts), encoding="utf-8")
    print(f"wrote {out}: {len(parts)} slides, about {clock(total)}")
