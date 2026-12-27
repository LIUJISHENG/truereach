---
name: amap-parcel-truth-audit
description: 基于高德千舆空间智能开放平台（AOI 围栏逆地理、剔水多模式等时圈、单点与多围栏分时段 69 维人群画像、个人专属地图）与高德 Web 服务（步行路径 walk_type 轮渡桥隧语义、550m 邻避扫描）的房地产拿地研判与客群定位空间审计技能。用于评估地块真实步行可达配套、剥离主干道过境车流干扰及测算多盘到访重叠率。
---

# 高德空间客研“去伪存真”审计技能（TrueReach Skill）

## 核心空间失真修正规则

1. **配套真实可达性修正（替代中心点直线画圆）**：
   - 10 万㎡+ 社区或宗地禁止直接以几何中心点测距，须先调用高德千舆 `regeocode(withAoi=true)` 提取官方 AOI 多边形边界，取红线最近投影点作为出发点；
   - 联合千舆 `isochrone(excludeWater=true)` 剔水等时圈、步行绕行系数（PRD）与高德 `/v3/direction/walking` 返回的 `steps[].walk_type`（`30=水上轮渡` 无条件剔除、`22/23=跨江桥隧`、`3/4=地道天桥` 慢行折减），自动拦截隔江、隔铁路或封闭护栏阻断的伪近邻配套，并同步扫描红线外 550m 邻避设施。
2. **客群画像时空提纯与竞品容斥测算（替代 500m 跨干道画圆）**：
   - 紧邻城市主干道的宗地禁止使用 500m 正圆提取画像（实测易混入 15%–20% 过境营运司机）；
   - 须通过千舆 `single_location_profile(area={poiId}, lowConf=true)` 提取精确社区围栏净客群与家庭育儿结构，或通过 `crowd_aggregate_profile` 按 `dailyStartHour/EndHour` 切分夜间常住人群（`21–07h`）、周边产业区白领（工作日 `10–17h`），并基于单盘与并集去重设备数求解 `|A∩B| = N(A) + N(B) − N(A∪B)` 跨盘到访重叠率。

## 标准五步执行流程

1. **精准落位与官方 AOI 围栏提取**：调用千舆 `text_search` / `geo` 解析 GCJ-02 坐标，再调用 `regeocode(withAoi=true)` 获取 `polygonPath` 与 `poiId`。
2. **多模式剔水等时圈生成**：调用千舆 `isochrone`（步行 15 分钟 / 驾车 20 分钟 / 公交 30 分钟，`excludeWater=true`）。
3. **五维配套阻隔审计与 550m 邻避扫描**：从 AOI 边界最近点测算五类配套的步行绕行比与 `walk_type` 阻隔码，同时扫描 550m 邻避源，输出传统直线分与除阻隔净分。
4. **69 维客群时空提纯与竞品重叠测算**：调用 `single_location_profile` 与 `crowd_aggregate_profile` 获取净客群购买力、家庭学龄结构、产业通勤走廊及竞品售楼部重合率。
5. **双码移动端实勘手卡与立项简报交付**：调用 `personal_map` 生成高德专属路线并通过 HTTP H5 桥接兼容微信扫码实勘，输出结构化「客研四问」与 `.docx` 投委会立项简报。
