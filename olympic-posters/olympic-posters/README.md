# 历届夏季奥运海报 · 1896–2016

## 文件结构

- `posters.json` 是网站数据入口。`editions` 按 PDF 目录排序，每条记录包含 `id`、`year`、`city`、`source_pages`、主图、补充海报、补充海报文字及参考来源。
- `image/` 保存 PDF 各条目中展示的全部 151 张图片。图片按「年份-城市」命名，补充图片另带 PDF 页码与页内序号。文件沿用原始嵌入图片，无缩放或再压缩。
- `pdf-pages.json` 保留 70 页提取文本与文本块坐标，包括目录、导言、参考文献、图片署名与使用条款。图片和文本的坐标单位为 PDF 点，以页面左上角为原点。

## 网站接入

把整个文件夹放到网站的静态资源目录，经 HTTP 加载 `posters.json`。图片路径以该 JSON 所在目录为基准。按年份筛选时请保留同年份的所有条目，使用 `id` 作唯一键。1956 年在 PDF 中分为 Melbourne 和 Stockholm 两条，后者对应马术项目。

`official_poster` 沿用 PDF 的栏目名。早期几届的主图有些是后来沿用的报告封面、节目单封面或单项比赛海报，具体见 `creation_context`。主图字段为 `null` 表示 PDF 没有单列该信息；原文明确写明 Unknown 时保留该词。正文保持英文，结构化字段合并了 PDF 换行。补充图的说明保留在 `additional_poster_text`，通过同页的图像与文本坐标核对具体位置。

## 来源

The Olympic Studies Centre, *Olympic Summer Games Posters from Athens 1896 to Rio 2016*, 22.05.2017。条目海报图像 © IOC。封面和图片署名及使用条款见 PDF 第 70 页（也收入 `pdf-pages.json`）。如要对外发布网站，请先核对该页对再分发的规定。

## 海报补档至 2026

posters.json 已将原 PDF 条目和补档合并，新增 season 字段。image 文件夹中以 -archive 命名的 27 张图片来自 The Olympic Design 的分届海报图集，覆盖 1924—2026 冬奥以及 2020、2024 夏奥。
posters_supplement.json 和 posters_supplement.csv 保存逐图来源、原始标签、尺寸、SHA-256、下载状态。补档没有原 PDF 页码或可核实文字的字段留空。米兰科尔蒂纳 2026 年图为 Olimpia Zagnoli 的官方标志性奥运海报，发布资料另附在该条目的 sources。
来源：https://www.theolympicdesign.com/collection/olympic-posters/