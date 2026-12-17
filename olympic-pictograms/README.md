# 奥运运动图标档案

本文件夹用于 Module 05。先读取 catalog.json，或用 Excel 打开 catalog.csv。JSON 包含按年份排列的 editions 和逐图 assets。挂载时让图像相对路径以本文件夹为基准。

| 文件 | 用途 |
| --- | --- |
| images/summer/ 与 images/winter/ | 按年份和城市保存图档，并保留图集、历史插图和独立图标的来源差别 |
| catalog.json / catalog.csv | 每个图像的届次、赛季、原始标签、统一检索键、路径、像素尺寸、来源、页码、哈希与状态 |
| pictograms.json / editions.json | The Olympic Design 的分届索引与下载记录 |
| pictograms_osc.json / pictograms_osc.csv | 奥林匹克研究中心法文夏奥图标册中提取的图标与版面标签 |
| sources/ | 夏奥图标 PDF 原始参考文件 |
| extract_osc.py / build_catalog.py | 重提取图标及合并索引。PDF 提取依赖 PyMuPDF |
| collect.py | 从该次收集缓存重建档案图像索引，缓存是 Windows 临时目录内的原网页 |

- sport_key 由原始标签归一化生成，可以用于项目检索。相同项目可有多种版次和媒体。原始标签为空时不推测项目名，也不自动将分项合并到大项。
- 1912—1960 的图片标记为历史运动插图。后续来源中的图版、实物照片及独立图标按原档案保留。archive_gallery 和 unlabelled 图片不能直接当作一项运动一个图的素材。
- 网页来源请求原尺寸图像；PDF 图片按原嵌入像素保存为 PNG，不插值放大。原版尺寸差异较大，展示时以实际像素字段为准。
- PDF 标签根据原图下方文字的坐标提取。通过 source_page 可回查版面，图集和无法匹配的图保留空标签。
- 这是一份资料覆盖清单，历史上未设置、未设计、未收录与未下载的状态不能相互推断。rights_status 提示核对源站许可，来源记录本身不表示获得公开再发布许可。

来源：
- https://www.theolympicdesign.com/olympic-games/pictograms/
- https://cdos87.fr/wp-content/uploads/2024/04/les-pictogrammes-sportifs-des-jeux-olympiques-dete-de-tokyo-1964-a-tokyo-2020.pdf