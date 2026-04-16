import os

src = os.path.join(os.path.dirname(__file__), "source.html")
dst = os.path.join(os.path.dirname(__file__), "index.html")

with open(src, "r", encoding="utf-8") as f:
    html = f.read()

base_tag = '<base href="https://gangatattoolosangeles.com/">'
html = html.replace("<head>", "<head>" + base_tag, 1)

with open(dst, "w", encoding="utf-8") as f:
    f.write(html)

print(f"Done – wrote {len(html):,} chars to index.html")
