"""Add a consistent homepage link to each standalone page."""
from pathlib import Path
import os
import re

root = Path(__file__).resolve().parent
for file in root.rglob("*.html"):
    if file == root / "index.html" or any(p.startswith(".") or p == "node_modules" for p in file.relative_to(root).parts):
        continue
    text = file.read_text(encoding="utf-8")
    if 'class="site-home-return"' in text:
        continue
    home = os.path.relpath(root / "index.html", file.parent).replace("\\", "/")
    css = os.path.relpath(root / "site-home-return.css", file.parent).replace("\\", "/")
    text = re.sub(r"(?i)</head>", f'<link rel="stylesheet" href="{css}"></head>', text, count=1)
    text, count = re.subn(r"(?i)(<body\b[^>]*>)", rf'\1<nav class="site-home-return" aria-label="首页导航"><a href="{home}#home" target="_top">← 返回首页</a></nav>', text, count=1)
    if count:
        file.write_text(text, encoding="utf-8")
        print(file.relative_to(root))
