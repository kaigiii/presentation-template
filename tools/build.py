"""Bundle a deck into ONE self-contained HTML file (for email / USB / offline use).

usage:
  python3 tools/build.py my-deck.html                 -> dist/my-deck.html  (CSS + JS inlined)
  python3 tools/build.py my-deck.html --images        -> also embeds local images as base64
  python3 tools/build.py my-deck.html -o out.html
"""
import base64, mimetypes, os, re, sys

args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
src = args[0]
embed = "--images" in args
out = args[args.index("-o") + 1] if "-o" in args else os.path.join("dist", os.path.basename(src))
base = os.path.dirname(os.path.abspath(src))
html = open(src, encoding="utf-8").read()


def local(path):
    return not re.match(r"^(https?:|data:|//)", path)


def read(path):
    return open(os.path.join(base, path), encoding="utf-8").read()


html = re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',
              lambda m: f"<style>\n{read(m.group(1))}\n</style>" if local(m.group(1)) else m.group(0), html)
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: f"<script>\n{read(m.group(1))}\n</script>" if local(m.group(1)) else m.group(0), html)
if embed:
    def data_uri(m):
        p = m.group(1)
        if not local(p):
            return m.group(0)
        mime = mimetypes.guess_type(p)[0] or "application/octet-stream"
        b64 = base64.b64encode(open(os.path.join(base, p), "rb").read()).decode()
        return f'src="data:{mime};base64,{b64}"'
    html = re.sub(r'src="([^"]+\.(?:jpe?g|png|gif|webp|svg))"', data_uri, html)

os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, "w", encoding="utf-8").write(html)
print(f"wrote {out} ({os.path.getsize(out) // 1024} KB)")
