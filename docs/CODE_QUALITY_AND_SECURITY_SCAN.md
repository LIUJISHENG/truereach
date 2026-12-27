# 代码规范、静态安全扫描（SAST）与架构审计报告

> 对应《2026 高德空间智能开发者大赛（探图者计划）》评审维度：**技术实现与代码质量**——代码规范性、安全漏洞扫描、高德能力结合深度与模块架构可扩展性。

---

## 一、 静态代码规范、安全扫描与自动化测试结论（0 告警 · 0 漏洞）

扫描时间：`2026-12-26`  
覆盖范围：`backend/`、`mcp_server/`、`tests/` 全量 Python 服务端与协议层代码 + `frontend-app/`（React 19 + TypeScript + AntV L7 + ECharts）严格类型构建校验 + 入包源码敏感密钥防泄漏审计。

| 检查项 | 执行命令 | 实测输出 | 违规 / 漏洞数 |
| :--- | :--- | :--- | :--- |
| **Python 代码规范静态检查** | `python3 -m ruff check backend mcp_server tests` | `All checks passed!` | **0** |
| **Bandit SAST 静态安全扫描** | `python3 -m bandit -r backend mcp_server` | `No issues identified.`（`#nosec` 跳过行：**0**） | **High: 0 / Medium: 0 / Low: 0** |
| **前端 TypeScript 严格构建** | `cd frontend-app && npm run build` | `tsc -b && vite build` 零错误通过 | **0** |
| **核心引擎、导出与 MCP 单元测试** | `python3 -m unittest discover -s tests -v` | `Ran 11 tests -> OK`（覆盖 AOI 边界投影、`walk_type=30` 轮渡拦截、高绕行阻隔、天桥折减、69 维画像归一化、集合容斥重叠率、户型漏斗推导、Word 简报生成、MCP 5 工具注册校验） | **0 失败（11/11 通过）** |
| **源码包敏感密钥防泄漏扫描** | `python3 scripts/package_clean_zip.py` | 遍历全部 51 个入包文件执行正则与环境变量实值匹配 | **0 泄漏** |

### 复现命令

```bash
python3 -m ruff check backend mcp_server tests
python3 -m bandit -r backend mcp_server
python3 -m unittest discover -s tests -v
cd frontend-app && npm run build
```

---

## 二、 系统四层解耦架构与模块职责

系统按**「空间几何与路网语义层 → 千舆人群提纯与容斥层 → AI 研判与开放协议层 → AntV L7 WebGL 可视化工作台」**四层解耦设计，无外部重型 GIS 数据库依赖：

| 模块路径 | 核心职责 | 扩展性设计 |
| :--- | :--- | :--- |
| `backend/amap_barrier_engine.py` | **AOI 边界最近点几何投影 + 物理阻隔识别引擎**：计算候选 POI 在官方 `polygonPath` 上的最近出发点；联合解析高德 `steps[].walk_type`（`30` 轮渡剔除、`22/23` 桥隧越界剔除、`3/4` 地道天桥慢行折减）与双阈值绕行系数 PRD。 | 切换行业场景（住宅拿地、商业选址、适老康养、15 分钟生活圈）仅需传入不同权重向量，底层几何与路网语义逻辑完全通用。 |
| `backend/crowd_denoiser.py` | **千舆 69 维画像去噪、C2M 矩阵与容斥重叠计算引擎**：剥离干道过境营运司机干扰，合成 5 组正交购买力指数，推导 3×3 户型需求矩阵，并通过 `\|A∩B\| = N(A) + N(B) − N(A∪B)` 精确计算多售楼部共同到访重叠率。 | 同时兼容单围栏 `single_location_profile` 与多围栏分时段 `crowd_aggregate_profile` 返回结构。 |
| `backend/qianyu_client.py` | **高德千舆 Open API + Web 服务编排器**：内置 QPS 节流保护（`0.36s` 步进 + `10021` 指数退避重试）、550m 负向邻避扫描、异步任务轮询器与全链路 `traceId` / `taskId` 审计记录器。 | 每次外部调用自动记录可核验审计日志，前端「日志」抽屉与 MCP 工具实时可查。 |
| `backend/ai_analyst.py` & `brief_exporter.py` & `mobile_card.py` | **结构化 AI 诊断、投委会 Word 简报与移动端 H5 实勘桥接**：基于实测 JSON 流式生成「客研四问」；一键导出内嵌品牌标志的 `.docx` 立项简报；提供兼容微信扫码的 HTTP H5 实勘手卡以解决微信拦截 `amapuri://` 协议问题。 | 兼容标准 OpenAI 协议大模型接口，输出严格锚定实测数值。 |
| `mcp_server/amap_truereach_mcp.py` & `skills/amap-parcel-truth-audit/SKILL.md` | **标准 MCP Server（JSON-RPC `2024-11-05`）与 Agent Skill**：暴露 `truereach_audit_parcel`、`truereach_get_benchmark`、`truereach_rescore_weights`、`truereach_generate_personal_map`、`truereach_get_audit_logs` 共 5 项标准工具。 | 可直接挂载至 Claude Desktop、Cursor、Codex 等第三方 AI 环境复用。 |
| `frontend-app/src/` | **React 19 + AntV L7（`GaodeMap`）+ ECharts 空间工作台**：支持城市/区域/项目三级联动、地图内全国检索与点选审计、左右无级拖拽分栏及 WebGL 动态流光 OD 弧线渲染。 | 生产静态包预构建于 `frontend/`，支持单 Python 进程零外部服务独立托管。 |

---

## 三、 高德全栈能力调用参数对照表

| 高德能力体系 | 接口 / 组件 | 关键入参 | 业务作用 |
| :--- | :--- | :--- | :--- |
| **高德千舆 Open API** | `POST /rest/api/qianyu/lbs/regeocode` | `longitude`, `latitude`, `withAoi=true` | 提取宗地/小区官方 AOI 多边形顶点序列 `polygonPath` 与 `poiId` |
| **高德千舆 Open API** | `POST /rest/api/qianyu/task/submit/isochrone` | `transportModeCode=2/5/6`, `excludeWater=true` | 生成剔除江河湖海水面的 15m 步行、20m 驾车、30m 公交真实路网等时圈 |
| **高德千舆 Open API** | `POST /rest/api/qianyu/task/submit/traffic-profile` | `area.poiId`, `lowConf=true` | 提取精确社区围栏 69 维净客群画像（含婚育有孩与学龄结构） |
| **高德千舆 Open API** | `POST /rest/api/qianyu/task/submit/crowd-profile` | `locations[]`, `dailyStartHour`, `dailyEndHour` | 分离 `21–07h` 纯夜间住户、`10–17h` 产业区白领走廊，并跨点去重求解售楼部真实重合率 |
| **高德千舆 Open API** | `POST /rest/api/qianyu/lbs/personal-map` | `orgName`, `sceneType=2`, `lineList[].pointInfoList[].poiId` | 生成高德客户端专属实勘路线 Schema，配合 H5 双码桥接支撑移动端现场踏勘 |
| **高德 Web 服务 API** | `GET /v3/place/around` & `/v3/direction/*` | `types`, `keywords`, `steps[].walk_type` | 五维配套与 550m 邻避设施扫描、底层 `walk_type` 阻隔码解析、三大 CBD 通勤实测 |
| **高德 JS API 2.0 + AntV L7** | `GaodeMap` / `PolygonLayer` / `LineLayer` / `PointLayer` | WebGL 多图层叠加与动态 `arc` 动画 | 同屏交互展示 AOI 围栏、剔水等时圈、红色绕行伪近邻、紫色邻避源与通勤/竞品流光弧线 |
