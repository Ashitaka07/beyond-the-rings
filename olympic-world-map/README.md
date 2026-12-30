# 奥运世界地图

直接打开本目录的 `index.html`。页面独立运行，未加入原网站导航。

世界视角展示海报预览。相邻国家自动聚合，点击聚合标记可放大或选择国家。右侧欧洲放大窗支持选择国家并浏览海报。夏冬奥会与年份筛选会同步更新地图、放大窗和国家索引。点击海报可打开详情并展开单届档案。

## 数据来源

- 国家边界与标注位置来自 [Natural Earth 1:110m Admin 0 Countries](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/)，版本 5.1.1。原始压缩包来自 [Natural Earth 官方下载服务器](https://naturalearth.s3.amazonaws.com/110m_cultural/ne_110m_admin_0_countries.zip)，已保存在本目录。Natural Earth 数据为公共领域。
- 海报与届次说明取自项目已有的 `olympic-posters/olympic-posters/posters-data.js`。该档案保存了国际奥委会海报资料及其他图像的来源链接。点击海报可查看对应来源。
- `build.py` 将档案中的每条举办地记录归入现今所在地国家。历史政区与现今政区可能不同。1956 年斯德哥尔摩马术比赛与墨尔本夏奥会分别保留。国家标记采用底图的标签位置，仅用于选择国家。
- 地图沿用 Natural Earth 的边界表达，不用于确定政治或法律边界。

## 更新底图

在项目根目录运行 `python olympic-world-map/build.py` 可重新生成 `map-data.js`。脚本会校验每条海报档案都有对应国家。
