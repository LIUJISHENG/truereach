# 真途客研 TrueReach —— 基于高德千舆与真实路网语义的房地产拿地与客研空间工作台

> **2026 高德空间智能开发者大赛（探图者计划）· V2 形式 B 参赛作品**  
> **在线演示环境**：`http://150.158.84.16:7891/truereach/`  
> **手机踏勘手卡**：`http://150.158.84.16:7891/truereach/m/gz-zhonghai`

![真途客研 TrueReach 空间分析工作台](./docs/cover.jpg)

## 一、 解决的核心业务问题

在房地产投资拿地研判与项目客群定位中，传统「单点 + 固定半径画圆」的空间分析方法长期存在两项系统性失真：

1. **「伪配套」直线可达失真**：
   - 传统工具以地块几何中心画 800m–1,000m 正圆统计配套，既忽略了 10 万㎡+ 大宗地块的**边界偏移**，更把**隔江河、隔铁路车辆段、隔城市快速路封闭护栏**的学校、商业与地铁误算为近邻。
   - 即便改看常规绕行比（步行距离 ÷ 直线距离 PRD），在江岸渡口处仍会被**水上轮渡航线**击穿：实测广州黄埔「鱼珠湾临江宅地」至对岸长洲岛「黄埔军校纪念中学」，AOI 边界直线 1,440m、步行导航仅 1,866m（PRD 仅 1.30×），系统通过解析高德底层 `steps[].walk_type == "30"` 精准识别出其中 786m 为 S10 水上轮渡航线。
2. **「伪客群」跨干道车流污染失真**：
   - 传统工具习惯以项目为中心画 500m 正圆提取人群画像，一旦跨越城市主干道即混入大量过境车辆。实测广州海珠「中海大境」同一时间窗（`20261217–20261223`）控制变量对比：500m 正圆命中 274,903 台设备，混入 **18.66% 出租车与货车司机**，将第一跨区客源误判为番禺（10.95%）；切换高德千舆 `regeocode(withAoi=true)` 提取的官方小区多边形围栏（`poiId=B0KGBAZQA5`，12.59 万㎡）后，剔除 **67.0% 外部跨干道杂流**至 90,716 台净样本，营运司机占比骤降至 **6.11%**，8 款网约/货运司机端 App 全数退榜，**天河区（13.44%）反超番禺（11.03%）跃居跨区第一客源**。

---

## 二、 高德开放能力全栈集成清单

| 能力层级 | 调用能力 / 模块 | 接口路径 / 协议组件 | 核心职责 |
| :--- | :--- | :--- | :--- |
| **高德千舆 Open API** | `regeocode` (`withAoi=true`) | `POST /rest/api/qianyu/lbs/regeocode` | 实时提取目标宗地/社区的官方 AOI 多边形电子围栏，消除质心测距偏差与干道过境污染 |
| **高德千舆 Open API** | `isochrone` (`excludeWater=true`) | `POST /rest/api/qianyu/task/submit/isochrone` | 生成 15 分钟步行、20 分钟驾车与 30 分钟公交剔水等时圈，自动剥离珠江、黄浦江等不可达水域 |
| **高德千舆 Open API** | `single_location_profile` | `POST /rest/api/qianyu/task/submit/traffic-profile` | 基于官方 `poiId` 精确围栏提取 69 维净置业客群画像（含 `lowConf` 婚育/学龄结构、常住房价分档、资产等级与常驻商圈） |
| **高德千舆 Open API** | `crowd_aggregate_profile` | `POST /rest/api/qianyu/task/submit/crowd-profile` | 支持 `21:00–07:00` 纯夜间住户聚合、工作日 `10:00–17:00` 琶洲 5 座总部写字楼白领走廊聚合，以及多售楼部合并去重容斥重叠率测算 |
| **高德千舆 Open API** | `personal_map` | `POST /rest/api/qianyu/lbs/personal-map` | 生成高德专属实勘路线 Schema，结合服务端双码桥接兼容微信扫一扫（移动端 H5 实勘手卡）与高德 App 原生导入 |
| **高德千舆 Open API** | `text_search` / `geo` / `task/*` | `/rest/api/qianyu/lbs/*` & `/task/*` | 全国任意城市地块检索、坐标解析与异步任务轮询 |
| **高德 Web 服务 API** | 步行阻隔语义与通勤测算 | `GET /v3/direction/walking` / `driving` / `transit` | 解析 `steps[].walk_type`（`30` 轮渡、`22/23` 桥隧、`3/4` 地道天桥）并实测城市核心 CBD 门到门通勤耗时 |
| **高德 Web 服务 API** | 五维配套与 550m 邻避扫描 | `GET /v3/place/around` | 检索轨交、商业、教育、医院、公园五类设施，并自动扫描红线外 550m 内加油站、变电站、垃圾转运站与高架风险源 |
| **高德 JS API 2.0 + AntV L7** | WebGL 空间分析工作台 | `@antv/l7` + `GaodeMap` + `ECharts` | 同屏渲染 AOI 围栏、多模式等时圈、红色绕行伪近邻、紫色邻避源及动态流光 OD 弧线；支持地图与分析栏无级拖拽分栏 |
| **标准 MCP Server** | JSON-RPC 2.0 (stdio) 服务 | `mcp_server/amap_truereach_mcp.py` | 暴露 5 个标准化空间审计工具，支持一键接入 Claude Desktop、Cursor、Codex 等 AI Agent 宿主 |
| **Agent Skill** | 空间客研审计技能规范 | `skills/amap-parcel-truth-audit/SKILL.md` | 固化五步空间去伪存真标准作业流程（SOP） |

---

## 三、 本地安装、质量扫描与运行说明

在线环境已预置免费演示额度，浏览器打开 `http://150.158.84.16:7891/truereach/` 即可直接交互体验；网页右上角**「密钥申请与配置」**同时提供高德千舆与高德开放平台官方 Key 申请直达入口、连通性在线验证（密钥仅存浏览器本地，支持解锁任意新搜小区的实时客群画像提取）及外部 AI 助手一键复制配置。如需在本地独立部署运行：

### 1. 环境准备

系统要求 Python `3.10+`（前端源码位于 `frontend-app/`，生产静态产物已预构建至 `frontend/`，无需本地安装 Node.js 即可直接启动完整服务；如需二次编译前端，在 `frontend-app/` 执行 `npm install && npm run build`）。

```bash
pip install -r requirements.txt
cp .env.example .env
# 在 .env 中填入 QIANYU_API_KEY、AMAP_SERVER_KEY、VITE_AMAP_WEB_KEY 及可选 LLM_API_KEY
```

### 2. 代码规范、SAST 安全扫描与单元测试

完整扫描与架构报告详见 [`docs/CODE_QUALITY_AND_SECURITY_SCAN.md`](./docs/CODE_QUALITY_AND_SECURITY_SCAN.md)。

```bash
python3 -m ruff check backend mcp_server tests
python3 -m bandit -r backend mcp_server
python3 -m unittest discover -s tests -v
```

### 3. 启动 Web 服务

```bash
uvicorn backend.app:app --host 0.0.0.0 --port 8090
```

启动后访问 `http://127.0.0.1:8090` 即可使用。

### 4. 作为标准 MCP Server 挂载至 AI Agent

```json
{
  "mcpServers": {
    "amap-truereach-keyan": {
      "command": "python3",
      "args": ["/absolute/path/to/truereach-keyan/mcp_server/amap_truereach_mcp.py"]
    }
  }
}
```
