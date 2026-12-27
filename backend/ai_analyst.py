"""Streaming Spatial Research AI Analyst ('客研四问' Framework).

Synthesizes grounded AMap + Qianyu spatial audit evidence into executive land-acquisition
and customer-positioning verdicts without hallucinating unmeasured numbers.
"""
from __future__ import annotations

import json
from collections.abc import AsyncGenerator
from typing import Any

import httpx

from backend.config import Settings, get_settings

SYSTEM_PROMPT = """你是「真途客研（TrueReach）」的首席房地产拿地与客群定位顾问。你依托高德真实步行路网、周边不利因素扫描与客群大数据，为投资拿地、户型定位与线下拓客提供**严禁编造数字、通俗易懂、结论明确**的研判意见。

【重要表达规范——面向一线业务与投委会，严禁技术黑话】：
- 严禁出现任何代码、接口名、参数名或生僻缩写（如 `AOI`、`PRD`、`walk_type`、`lowConf`、`L1+L2`、`C2M`、`等时圈` 等一律禁用！）。
- 请全部转化为大白话业务表达：用「小区实际边界内」代替 AOI，用「实际步行绕行 X 倍」代替 PRD，用「需乘水上轮渡过江」代替 walk_type=30，用「中高资产家庭」代替 L1+L2，用「15 分钟真实步行范围」代替等时圈。
- 必须严格引用传入数据包中的真实数字（米数、分钟数、倍数、百分比、人数），严禁编造任何未测算的数值。

请按【核心客研四问】结构输出分析：
1. **一、客群底色与真实购买力**：说明小区实际边界内的客群样本量、购买力综合评分、常住房价分档（4–6万/6万+占比）、中高资产比例、已婚有孩家庭结构；若有传统 500 米画圆对比，用通俗语言点明剔除了多少主干道过路出租/货车司机干扰、还原了什么真实家庭特征。
2. **二、客户从哪来（地缘与产业外溢）**：结合常住商圈、常住区县排行及周边核心办公区上班族数据，指出本地置换主客源与跨区导入方向。
3. **三、配套排雷与不利因素**：对比「传统直线画圆评分」与「真实步行可达评分」，逐一点名那些看着近但被江河、快速路护栏、封闭园区隔断（甚至需乘轮渡）的“假近邻配套”，提示对外宣传禁区、过街天桥不便点及 550 米内加油站/高架等不利因素退距建议。
4. **四、拿地定调、主力户型与拓客建议**：给出明确产品档位、建议主力户型面积段配比、线下拓客优先点位，并附一句客观数据边界说明（现状道路不含未建成远期规划；人群规模代表潜在客源基数而非最终成交转化率）。"""


def build_parcel_context_digest(parcel: dict[str, Any], custom_weights: dict[str, float] | None = None) -> str:
    scores = parcel.get("scores", {})
    pois = parcel.get("pois", [])
    excluded = [p for p in pois if p.get("audit", {}).get("status") == "excluded_barrier"]
    frictions = [p for p in pois if p.get("audit", {}).get("status") == "reachable_friction"]
    reachables = [p for p in pois if p.get("audit", {}).get("status") == "reachable_clean"][:8]

    prof = parcel.get("clean_profile") or {}
    raw_prof = parcel.get("raw_circle_500m_profile") or {}

    digest = {
        "地块名称": parcel.get("name"),
        "城市板块": f"{parcel.get('city')} · {parcel.get('district')} · {parcel.get('plate')}",
        "AOI围栏信息": {
            "名称": (parcel.get("aoi") or {}).get("name"),
            "面积㎡": (parcel.get("aoi") or {}).get("area_sqm"),
            "围栏来源": (parcel.get("aoi") or {}).get("source"),
        },
        "配套共生评分对比": {
            "传统直线画圆宣传分": scores.get("naive_circle_score"),
            "真途除阻隔共生净分": scores.get("truereach_net_score"),
            "空间泡沫虚高分": scores.get("illusion_gap"),
            "剔除伪近邻数量": scores.get("excluded_total"),
            "立体过街摩擦数量": scores.get("friction_total"),
            "当前权重": custom_weights or "默认五维权重",
        },
        "被剔除的伪近邻明细": [
            {
                "名称": p["name"],
                "类别": p["category"],
                "边界直线m": p["straight_m"],
                "实际步行m": p["walk_m"],
                "绕行系数PRD": p["audit"]["prd"],
                "阻隔类型": p["audit"]["barrier_type"],
                "高德证据": p["audit"]["reason"],
            }
            for p in excluded
        ],
        "过街摩擦预警配套": [
            {"名称": p["name"], "步行m": p["walk_m"], "说明": p["audit"]["reason"]} for p in frictions
        ],
        "核心真实直达配套TOP": [
            {"名称": p["name"], "类别": p["category"], "步行m": p["walk_m"], "分钟": p["walk_min"]}
            for p in reachables
        ],
        "千舆69维净客群画像": (
            {
                "画像模式": parcel.get("profile_mode"),
                "去重设备样本数": prof.get("total_devices"),
                "购买力综合指数": prof.get("purchasing_power_index"),
                "模型推荐档次": prof.get("recommended_product_tier"),
                "营运司机噪音占比%": (prof.get("noise_diagnostics") or {}).get("transit_driver_noise_pct"),
                "关键指标%": prof.get("summary_kpis"),
                "常驻客源商圈TOP10": (prof.get("origins") or {}).get("resident_biz_circles", [])[:10],
                "常驻客源区县TOP6": (prof.get("origins") or {}).get("resident_districts", [])[:6],
                "高频出入商务住宅TOP6": (prof.get("fingerprints") or {}).get(
                    "commercial_residential_brands", []
                )[:6],
                "到访商场TOP6": (prof.get("fingerprints") or {}).get("visited_malls", [])[:6],
            }
            if prof
            else "当前为3秒路网快审模式，尚未拉取千舆69维画像"
        ),
    }
    if raw_prof:
        digest["500米传统画圆污染基线对比"] = {
            "原始500m圆设备数": raw_prof.get("total_devices"),
            "原始500m圆出租+货车司机噪音%": (raw_prof.get("noise_diagnostics") or {}).get(
                "transit_driver_noise_pct"
            ),
            "原始500m圆常驻区县TOP5": (raw_prof.get("origins") or {}).get("resident_districts", [])[:5],
            "原始500m圆常驻商圈TOP5": (raw_prof.get("origins") or {}).get("resident_biz_circles", [])[:5],
            "原始500m圆关键指标%": raw_prof.get("summary_kpis"),
        }
    if parcel.get("nimby_audit"):
        digest["负向邻避550m扫描"] = parcel["nimby_audit"]
    if parcel.get("cbd_commutes"):
        digest["城市核心CBD通勤耗时"] = parcel["cbd_commutes"]
    if parcel.get("pazhou_office_profile"):
        pz = parcel["pazhou_office_profile"]
        digest["琶洲西区总部白领通勤走廊"] = {
            "工作日白天样本数": pz.get("total_devices"),
            "购买力指数": pz.get("purchasing_power_index"),
            "关键指标%": pz.get("summary_kpis"),
            "常驻区县TOP5": (pz.get("origins") or {}).get("resident_districts", [])[:5],
        }
    if parcel.get("competitor_overlap"):
        co = parcel["competitor_overlap"]
        digest["独立售楼部真实重叠率"] = {
            "统计窗口": co.get("window"),
            "竞品重叠明细": co.get("pairs", []),
        }
    return json.dumps(digest, ensure_ascii=False, indent=2)


async def stream_parcel_diagnosis(
    parcel: dict[str, Any],
    user_question: str = "",
    custom_weights: dict[str, float] | None = None,
    settings: Settings | None = None,
) -> AsyncGenerator[str, None]:
    cfg = settings or get_settings()
    digest = build_parcel_context_digest(parcel, custom_weights)
    prompt = (
        f"以下是当前地块的【高德千舆+高德路网阻隔审计实测数据包】：\n```json\n{digest}\n```\n\n"
        + (
            f"用户追问：{user_question}\n请结合上述实测证据直接回答，若数据未覆盖须诚实说明边界。"
            if user_question.strip()
            else "请按【情景驱动·客研四问】输出一份结构清晰、可直接用于投委会立项讨论的空间客研诊断意见（600–900字）。"
        )
    )

    if not cfg.llm_api_key:
        yield "未检测到 LLM_API_KEY 配置，请检查服务端环境变量。"
        return

    payload = {
        "model": cfg.llm_model,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.3,
        "max_tokens": 1400,
        "stream": True,
    }

    async with (
        httpx.AsyncClient(timeout=60.0) as client,
        client.stream(
            "POST",
            f"{cfg.llm_base_url}/chat/completions",
            json=payload,
            headers={
                "Authorization": f"Bearer {cfg.llm_api_key}",
                "Content-Type": "application/json",
            },
        ) as resp,
    ):
        resp.raise_for_status()
        async for line in resp.aiter_lines():
            if not line or not line.startswith("data:"):
                continue
            data_str = line[5:].strip()
            if data_str == "[DONE]":
                break
            try:
                chunk = json.loads(data_str)
                delta = ((chunk.get("choices") or [{}])[0].get("delta") or {}).get("content", "")
                if delta:
                    yield delta
            except json.JSONDecodeError:
                continue
