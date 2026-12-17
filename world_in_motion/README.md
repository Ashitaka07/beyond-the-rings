# Module 01 · 世界在流动｜地理资料

打开 preview.html 可选择届次、城市或场馆，查看 OpenStreetMap 在线底图和原始出处。地理数据在 data/ 内。预览用于核对点位，完整时间轴和汇聚动画尚未接入主站。

| 文件 | 用途 |
| --- | --- |
| data/host_editions.csv | 实际举办届次与主办地、日期、OSM 城市点、场馆清单状态 |
| data/host_cities_osm.csv | 去重后的举办地，含 OSM 对象类型、ID、来源查询、坐标与粒度 |
| data/venues.csv | 去重场馆及 Olympedia ID、坐标、定位可信度、历史用途和来源 |
| data/edition_venues.csv | 届次与场馆的多对多关系，含归属出处 |
| data/map.geojson | 直接落图的点。使用 WGS 84，坐标顺序为经度、纬度 |
| data/openstreetmap.json | 瓦片地址、署名、使用策略 |
| data/quality.json | 覆盖统计、缺项与低可信度点数 |
| source-cache/ 与 reviewed-osm.json | 原始抓取记录、人工审核的 OSM 对象键 |

## 数据边界

- 届次来自项目已有的 ModernDive 奥运元数据，采用 1896—2022 年范围。1906 届及取消届次不进入。1956 年斯德哥尔摩马术独立列为举办条目，与墨尔本同年但使用不同的来源 ID。
- 城市点从 OSM Nominatim 获取并按名称、行政层级及国家核对。历史主办国名和地理查询的现代国家代码分字段保存。OSM 对城市、府或县给出的是代表点。城市点用于历史总览，不能作为场馆点或运动员出发点。
- 场馆名、归属和坐标来自 Olympedia。只把来源可信代码 1（Definitely here）的坐标放入正式 lat/lon 和 GeoJSON。其他来源值保留在 source_lat/source_lon 供核对，地图不落针。OSM 场馆链接用该来源坐标定位底图，不表示匹配到了独立的 OSM 场馆对象。另将雅典泛雅典娜体育场、慕尼黑奥林匹克体育场、北京国家体育场与 OSM 对象核对，表中另存 OSM 坐标与两来源点位距离。历史、临时、拆除或更名场馆可能只能在其原址落点。
- venue_list_status 为 collected 表示取得 Olympedia 对应届次的场馆列表。verified_selected_only 表示只取得逐条可复核的部分场馆。源页面同时列示表演、仪式、计划未举行场地和跨届记录，表中的 sports_listed_for_venue 和 source_events_count_all_listed_editions 遵循源页面的总体口径，不能当作该届逐项赛程。
- © OpenStreetMap contributors。底图在线读取，不预下载瓦片。数据来源与版权：https://www.openstreetmap.org/copyright

## 能否接入完整 Module 01？

| 功能 | 现况与补资料 |
| --- | --- |
| 时间轴、冬夏切换、举办地总览 | 届次 ID、季节、城市点已可接入。1956 马术可作为同届子入口。 |
| 汇聚线粗、悬停人数与性别比例 | her_arena/04_noc_edition.csv 现有 4,220 条届次—代表团记录，覆盖 230 个代码。可用于线条权重与悬停说明。 |
| 汇聚线起点与地理区域 | 还要整理带来源的 NOC—历史首都／代表点—区域对照。历史、联合、难民和中立代表团需要独立处理，没有适用点则不画。 |
| 汇聚线到具体场馆 | 总览可使用明确说明的代表场馆。若要求代表团按运动项目连至实际比赛场馆，还需逐届逐小项的结果—场馆映射。 |
| 举办时间、参赛规模、性别与年龄 | 届次表有开闭幕日期字段，缺日期保留空值。her_arena 与 the_human_body 各能为 53 个常规届次提供统计或年龄分布。1956 马术单列时不能直接使用合并后的常规届次统计。 |
| 奖牌榜、海报 | 可分别关联既有 medal_table_summary.csv 与 posters.json。联接键使用届次，夏冬奥保留各自入口。 |
| 奖牌设计与历史趣事 | 还需搜集奖牌实物档案、设计说明与可追溯史料。结果表中的奖牌颜色不能替代这些资料。 |

路线表达的是代表团与举办场馆之间的地理关联，不用于推断实际出发地点或旅行路线。
