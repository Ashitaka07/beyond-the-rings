from pathlib import Path
import os
import re

root = Path(__file__).resolve().parent
for file in root.rglob("*.html"):
    if any(part.startswith(".") or part == "node_modules" for part in file.relative_to(root).parts):
        continue
    text = file.read_text(encoding="utf-8")
    text = re.sub(r'<script\s+src="[^"]*local-links\.js"></script>', '', text, flags=re.I)
    # Leave JavaScript and its data intact.
    parts = re.split(r'(?is)(<script\b[^>]*>.*?</script>)', text)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(
            r'(?is)<a\b[^>]*\bhref=["\'](?:https?:)?//[^"\']*["\'][^>]*>(.*?)</a>',
            lambda m: "" if "查看史料" in m[1] else "<span>" + m[1] + "</span>",
            parts[i])
    text = "".join(parts)
    relative = os.path.relpath(root / "site-local-links.js", file.parent).replace("\\", "/")
    if "site-local-links.js" not in text:
        text = re.sub(r'(?i)</head>', f'<script src="{relative}"></script></head>', text, count=1)
    file.write_text(text, encoding="utf-8")
