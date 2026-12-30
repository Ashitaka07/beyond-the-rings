from pathlib import Path

root = Path(__file__).resolve().parent.parent
source = (root / "poster-timeline.js").read_text(encoding="utf-8")
data = source[source.index("  const { records }"):source.index("  const number =")]
helpers = source[source.index("  function node("):source.index("  function ink(")]
back = source[source.index("    const candidates ="):source.index("    flip.append(front, back);")]
css = (root / "poster-timeline.css").read_text(encoding="utf-8")
styles = css[css.index(".poster-back{"):css.index(".poster-years{")]
styles = "\n".join(line for line in styles.splitlines() if not line.startswith(".poster-years"))
out = """// Extracted from the original poster timeline. Regenerate with build-poster-back.py.
window.makeTimelineBack = function(item) {
  const poster = item.official_poster;
  const name = item.year + ' 年' + (item.cityZh || item.city) + (item.season === 'Winter' ? '冬奥会' : '夏奥会');
  const back = document.createElement('span');
  back.className = 'poster-face poster-back';
  const facts = document.createElement('span');
  facts.className = 'poster-facts';
  const { records } = EDITION_ARCHIVE;
  const { editions } = OLYMPIC_MAP;
"""
# The original timeline supplies the newer edition records and entity dictionary.
out += data[data.index("  const newerEditions"): ]
out += """
  const formatCount = value => value == null ? '—' : new Intl.NumberFormat('zh-CN').format(value);
"""
out += helpers
out += back
out += "  return back;\n};\n"
(root / "olympic-world-map/poster-back.js").write_text(out, encoding="utf-8")
(root / "olympic-world-map/poster-back.css").write_text(styles, encoding="utf-8")
