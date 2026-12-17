"""Find layouts and styles, assemble a deck, check it, and export it.

  python3 tools/deck.py recipes [words]                  kinds of presentations, with their pages in order
  python3 tools/deck.py shapes                           the shapes content can have
  python3 tools/deck.py find [words] [--shape S] [--items N] [--photo | --no-photo] [--no-beats] [--all]
  python3 tools/deck.py show dumbbell kanban             the HTML of layouts
  python3 tools/deck.py charts [type]                    chart and diagram types, or one type with a complete example
  python3 tools/deck.py styles [words] [--parts]         tested style combinations (--parts: every palette, font, look, background)

  python3 tools/deck.py new my-deck.html --recipe sales --title "..."
  python3 tools/deck.py new my-deck.html cover-center dumbbell closing --style keynote-dark
  python3 tools/deck.py restyle my-deck.html --style magazine      parts of a style: --theme --font --look --bg

  python3 tools/deck.py check my-deck.html               leftovers and mistakes
  python3 tools/deck.py shots my-deck.html [3 5]         pictures of all slides, or some, to look at (needs Chrome)
  python3 tools/deck.py pdf my-deck.html [-o out.pdf]    one page per slide, everything shown (needs Chrome)
  python3 tools/deck.py notes my-deck.html [-o out.md]   the speaker notes, with an estimate of the time
  python3 tools/deck.py bundle my-deck.html [-o out.html] [--fonts]
                                                         one HTML file with everything inside; --fonts also embeds the web
                                                         fonts (Google receives the list of characters the deck uses)
"""
import argparse

import browse
import bundle
import check
import compose
import export
from library import AXES


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)

    def command(name, run, *arguments):
        p = commands.add_parser(name)
        p.set_defaults(run=run)
        for argument in arguments:
            p.add_argument(*argument.split("/"))
        return p

    p = command("find", browse.find)
    p.add_argument("words", nargs="*")
    p.add_argument("--shape")
    p.add_argument("--items", type=int)
    for flag in ("--photo", "--no-photo", "--no-beats", "--all"):
        p.add_argument(flag, action="store_true")
    command("recipes", browse.list_recipes).add_argument("words", nargs="*")
    command("shapes", browse.list_shapes)
    command("charts", browse.list_charts).add_argument("type", nargs="?")
    command("show", browse.show).add_argument("layouts", nargs="+")
    p = command("styles", browse.list_styles)
    p.add_argument("words", nargs="*")
    p.add_argument("--parts", action="store_true")

    style = ["--style", *(f"--{axis}" for axis in AXES)]
    p = command("new", compose.new, "file", *style, "--recipe")
    p.add_argument("layouts", nargs="*")
    p.add_argument("--title", default="我的簡報")
    p.add_argument("--force", action="store_true", help="overwrite")
    command("restyle", compose.restyle, "file", *style)

    command("check", check.check, "file")
    command("shots", export.shots, "file", "-o/--out").add_argument("pages", nargs="*", type=int)
    command("pdf", export.pdf, "file", "-o/--out")
    command("notes", export.notes, "file", "-o/--out")
    command("bundle", bundle.bundle, "file", "-o/--out").add_argument("--fonts", action="store_true")

    args = parser.parse_args()
    args.run(args)


if __name__ == "__main__":
    main()
