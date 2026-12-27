"""71-Dimension Qianyu Crowd Portrait Parser & Transit-Driver Noise De-noiser.

Normalizes both:
1. Qianyu Open API JSON responses (`PROFILE_SQL_TASK` / `CROWD_PROFILE_TASK` -> `data.result`)
2. Qianyu Workbench exported Excel (`zhonghai_70dim_profile.xlsx`)

And computes:
- Commercial transit driver noise share (`生产运输职员-出租车司机` + `生产运输职员-货车司机`)
- Net Residential Buyer Portrait (re-normalizing occupational & purchasing-power indicators after
  stripping transient road-traffic commercial drivers when a circle crosses arterials)
- Purchasing Power Composite Index (0-100) from 5 orthogonal wealth signals:
  ① 居住房价 ≥6万/㎡ & ≥8万/㎡ 占比
  ② 高德资产等级 L1+L2 占比
  ③ 高德消费水平 L1+L2 占比
  ④ 6000元+ / 10000元+ 旗舰手机终端占比
  ⑤ 高端场所到访指纹（高端购物 + 高端酒店 + 高端体育）
"""
from __future__ import annotations

import re
from typing import Any


def _to_pct(val: Any) -> float:
    """Convert '0.1793' (ratio) or '16.72%' or 0.1793 into percentage 0..100."""
    if val is None:
        return 0.0
    if isinstance(val, (int, float)):
        f = float(val)
        return round(f * 100.0 if f <= 1.0001 else f, 2)
    s = str(val).strip()
    if not s:
        return 0.0
    if s.endswith("%"):
        try:
            return round(float(s[:-1]), 2)
        except ValueError:
            return 0.0
    try:
        f = float(s)
        return round(f * 100.0 if f <= 1.0001 else f, 2)
    except ValueError:
        return 0.0


def _parse_top_str(raw: str, limit: int = 15) -> list[dict[str, Any]]:
    """Parse Qianyu comma-separated TOP string like '凤阳(B0FFFDRVJB):9.4%,赤岗(B00141K0P2):7.98%'."""
    if not raw:
        return []
    out: list[dict[str, Any]] = []
    for item in raw.split(","):
        item = item.strip()
        if not item:
            continue
        if ":" in item:
            name_part, pct_part = item.rsplit(":", 1)
            pct = _to_pct(pct_part)
        else:
            name_part, pct = item, 0.0
        # Extract optional AMap POI/adcode ID in parentheses at end
        m = re.match(r"^(.+?)\(([A-Z0-9]{6,12})\)$", name_part.strip())
        if m:
            clean_name, code = m.group(1).strip(), m.group(2)
        else:
            clean_name, code = name_part.strip(), ""
        if clean_name in ("其他", "other", "未知"):
            continue
        out.append({"name": clean_name, "code": code, "pct": pct})
        if len(out) >= limit:
            break
    return out


def _clean_key_dict(d: dict[str, Any]) -> dict[str, float]:
    out: dict[str, float] = {}
    for k, v in (d or {}).items():
        ck = re.sub(r"占比$", "", str(k).strip())
        out[ck] = _to_pct(v)
    return out


def normalize_qianyu_profile(result: dict[str, Any]) -> dict[str, Any]:
    """Normalize raw Qianyu `data.result` (71 blocks) into structured real-estate research metrics."""
    if not result:
        return {}

    total_devices = int(float(result.get("总览", {}).get("总设备数", 0) or 0))
    gender = _clean_key_dict(result.get("性别", {}))
    age = _clean_key_dict(result.get("年龄", {}))
    edu = _clean_key_dict(result.get("学历", {}))
    asset = _clean_key_dict(result.get("资产等级", {}))
    consume = _clean_key_dict(result.get("消费水平", {}))
    occ = _clean_key_dict(result.get("职业", {}))
    ind = _clean_key_dict(result.get("行业", {}))
    house_price = _clean_key_dict(result.get("居住房价等级", {}))
    phone_price = _clean_key_dict(result.get("手机价位段", {}))
    commute = _clean_key_dict(result.get("职住距离", {}))
    car_pct = _to_pct(result.get("是否有车", {}).get("有车占比", result.get("是否有车", {}).get("有车", 0)))

    hi_hotel = _to_pct(
        result.get("是否到过高端酒店", {}).get("到过占比", result.get("是否到过高端酒店", {}).get("到过", 0))
    )
    hi_mall = _to_pct(
        result.get("是否到过高端购物场所", {}).get(
            "到过占比", result.get("是否到过高端购物场所", {}).get("到过", 0)
        )
    )
    hi_sport = _to_pct(
        result.get("是否到过高端体育场所", {}).get(
            "到过占比", result.get("是否到过高端体育场所", {}).get("到过", 0)
        )
    )

    # Low-confidence family structure (crucial for room-count & school demand!)
    low_conf = result.get("低置信度画像", {}) or {}
    married_pct = _to_pct((low_conf.get("婚否") or {}).get("已婚占比", 0))
    has_child_pct = _to_pct((low_conf.get("有孩") or {}).get("有孩占比", 0))
    child_age = _clean_key_dict(low_conf.get("孩子年龄") or {})

    # Origin business circles & districts
    biz_raw = next(iter((result.get("常驻商圈") or {}).values()), "")
    act_biz_raw = next(iter((result.get("活跃商圈") or {}).values()), "")
    dist_raw = next(iter((result.get("常驻区县") or {}).values()), "")
    city_raw = next(iter((result.get("常驻城市") or {}).values()), "")

    # Lifestyle & brand fingerprints
    app_raw = next(iter((result.get("App 具体偏好") or {}).values()), "")
    auto_brand_raw = next(iter((result.get("线下门店品牌偏好-汽车销售") or {}).values()), "")
    estate_brand_raw = next(iter((result.get("线下门店品牌偏好-商务住宅") or {}).values()), "")
    mall_poi_raw = next(iter((result.get("线下门店地点偏好-购物服务") or {}).values()), "")
    med_brand_raw = next(iter((result.get("线下门店品牌偏好-医疗保健服务") or {}).values()), "")
    phone_model_raw = next(iter((result.get("手机机型") or {}).values()), "")

    # Commercial transit driver noise (taxi + freight truck drivers)
    taxi_pct = occ.get("生产运输职员-出租车司机", 0.0)
    truck_pct = occ.get("生产运输职员-货车司机", 0.0)
    delivery_pct = occ.get("生产运输职员-快递员", 0.0)
    transit_noise_pct = round(taxi_pct + truck_pct, 2)

    # Derived wealth & demographic aggregates
    asset_top2 = round(asset.get("等级1", 0.0) + asset.get("等级2", 0.0), 2)
    consume_top2 = round(consume.get("等级1", 0.0) + consume.get("等级2", 0.0), 2)
    house_6w_plus = round(
        house_price.get("60000-79999元/㎡", 0.0)
        + house_price.get("80000-99999元/㎡", 0.0)
        + house_price.get("100000元/㎡以上", 0.0),
        2,
    )
    house_4w_plus = round(house_6w_plus + house_price.get("40000-59999元/㎡", 0.0), 2)
    phone_6k_plus = round(
        phone_price.get("6000-7999元", 0.0)
        + phone_price.get("8000-9999元", 0.0)
        + phone_price.get("10000元以上", 0.0),
        2,
    )
    master_phd_pct = round(edu.get("硕士", 0.0) + edu.get("博士", 0.0), 2)
    prime_buyer_age_pct = round(
        age.get("30-34岁", 0.0)
        + age.get("35-39岁", 0.0)
        + age.get("40-44岁", 0.0)
        + age.get("45-49岁", 0.0),
        2,
    )

    # De-noised Net Buyer Occupational Structure (strip excess commercial transit drivers > 2.5% baseline)
    keep_factor = max(0.35, (100.0 - max(0.0, transit_noise_pct - 2.5)) / 100.0)
    net_white_collar = round(
        (
            occ.get("公司职员-其他", 0.0)
            + occ.get("公司职员-员工", 0.0)
            + occ.get("公司职员-管理层", 0.0)
            + occ.get("专业技术职员-医疗人员", 0.0)
            + occ.get("专业技术职员-科研人员", 0.0)
            + occ.get("专业技术职员-教职工", 0.0)
        )
        / keep_factor,
        2,
    )

    # Composite Purchasing Power Index (0-100 calibrated across tier-1 residential plates)
    pp_index = round(
        min(
            98.0,
            max(
                25.0,
                18.0
                + min(26.0, house_6w_plus * 1.45 + house_4w_plus * 0.22)
                + min(22.0, asset_top2 * 1.15)
                + min(14.0, consume_top2 * 0.95)
                + min(12.0, phone_6k_plus * 0.42)
                + min(8.0, (hi_mall * 0.55 + hi_hotel * 0.85 + hi_sport * 0.35)),
            ),
        ),
        1,
    )

    if pp_index >= 76:
        tier_rec = "高端大平层 / 顶豪改善"
    elif pp_index >= 60:
        tier_rec = "主城品质改善（120–180㎡四房主力）"
    elif pp_index >= 46:
        tier_rec = "首改兼顾刚需（95–135㎡三至四房）"
    else:
        tier_rec = "刚需首置（75–105㎡紧凑三房）"

    return {
        "total_devices": total_devices,
        "dimension_count": len(result),
        "purchasing_power_index": pp_index,
        "recommended_product_tier": tier_rec,
        "noise_diagnostics": {
            "taxi_driver_pct": taxi_pct,
            "truck_driver_pct": truck_pct,
            "delivery_rider_pct": delivery_pct,
            "transit_driver_noise_pct": transit_noise_pct,
            "noise_level": (
                "重度干道污染" if transit_noise_pct >= 12.0 else ("中度路网混杂" if transit_noise_pct >= 6.0 else "纯净围栏样本")
            ),
        },
        "summary_kpis": {
            "asset_top2_pct": asset_top2,
            "consume_top2_pct": consume_top2,
            "house_4w_plus_pct": house_4w_plus,
            "house_6w_plus_pct": house_6w_plus,
            "house_10w_plus_pct": house_price.get("100000元/㎡以上", 0.0),
            "phone_6k_plus_pct": phone_6k_plus,
            "phone_10k_plus_pct": phone_price.get("10000元以上", 0.0),
            "master_phd_pct": master_phd_pct,
            "car_owner_pct": car_pct,
            "married_pct": married_pct,
            "has_child_pct": has_child_pct,
            "prime_buyer_age_30_49_pct": prime_buyer_age_pct,
            "net_white_collar_pct": min(92.0, net_white_collar),
            "high_end_mall_visit_pct": hi_mall,
            "high_end_hotel_visit_pct": hi_hotel,
            "high_end_sport_visit_pct": hi_sport,
            "commute_within_5km_pct": round(
                commute.get("3公里以内", 0.0) + commute.get("3-5公里", 0.0), 2
            ),
        },
        "distributions": {
            "gender": gender,
            "age": age,
            "education": edu,
            "asset_level": asset,
            "consume_level": consume,
            "house_price_tier": house_price,
            "phone_price_tier": phone_price,
            "commute_distance": commute,
            "child_age": child_age,
            "top_occupations": sorted(
                [{"name": k, "pct": v} for k, v in occ.items() if v > 0],
                key=lambda x: x["pct"],
                reverse=True,
            )[:10],
            "top_industries": sorted(
                [{"name": k, "pct": v} for k, v in ind.items() if v > 0],
                key=lambda x: x["pct"],
                reverse=True,
            )[:10],
        },
        "origins": {
            "resident_biz_circles": _parse_top_str(biz_raw, 15),
            "active_biz_circles": _parse_top_str(act_biz_raw, 12),
            "resident_districts": _parse_top_str(dist_raw, 12),
            "resident_cities": _parse_top_str(city_raw, 8),
        },
        "fingerprints": {
            "top_apps": _parse_top_str(app_raw, 16),
            "auto_sales_brands": _parse_top_str(auto_brand_raw, 10),
            "commercial_residential_brands": _parse_top_str(estate_brand_raw, 10),
            "visited_malls": _parse_top_str(mall_poi_raw, 12),
            "medical_brands": _parse_top_str(med_brand_raw, 8),
            "phone_models": _parse_top_str(phone_model_raw, 10),
        },
    }


def compute_overlap_metrics(n_a: int, n_b: int, n_merged: int) -> dict[str, Any]:
    """Compute inclusion-exclusion shared visitors and overlap ratio between two sales offices."""
    shared = max(0, int(n_a) + int(n_b) - int(n_merged))
    denom = max(1, min(int(n_a), int(n_b))) if (n_a > 0 and n_b > 0) else 1
    rate = round((shared / denom) * 100.0, 2) if (n_a > 0 and n_b > 0) else 0.0
    return {
        "shared_devices": shared,
        "overlap_rate_pct": min(100.0, rate),
    }


def derive_c2m_and_funnel(profile: dict[str, Any]) -> dict[str, Any]:
    """Derive 3x3 C2M unit-mix demand matrix & sell-old-buy-new funnel from verified 69-dim portrait."""
    if not profile:
        return {"funnel": [], "matrix": [], "unit_mix": []}
    kpis = profile.get("summary_kpis") or {}
    dist = profile.get("distributions") or {}
    hp = dist.get("house_price_tier") or {}
    ca = dist.get("child_age") or {}

    h4_6 = float(hp.get("40000-59999元/㎡", 0.0))
    h6_8 = float(hp.get("60000-79999元/㎡", 0.0))
    h8_10 = float(hp.get("80000-99999元/㎡", 0.0))
    h10p = float(hp.get("100000元/㎡以上", 0.0))
    h6p = round(h6_8 + h8_10 + h10p, 2)
    h4p = round(h4_6 + h6p, 2)
    h2_4 = float(hp.get("20000-39999元/㎡", 0.0))

    has_child = float(kpis.get("has_child_pct", 0.0))
    married = float(kpis.get("married_pct", 0.0))
    asset_top2 = float(kpis.get("asset_top2_pct", 0.0))
    pp = float(profile.get("purchasing_power_index", 65.0))

    # Family stage shares (normalized to 100% across 3 lifecycle cohorts)
    young_share = max(12.0, round(100.0 - has_child, 1)) if has_child > 0 else 28.0
    school_raw = float(ca.get("0-3岁", 0.0)) + float(ca.get("4-6岁", 0.0)) + float(ca.get("7-12岁", 0.0))
    teen_raw = float(ca.get("13-18岁", 0.0))
    if school_raw + teen_raw > 0:
        school_share = round(has_child * (school_raw / (school_raw + teen_raw)), 1)
        teen_share = round(max(8.0, has_child - school_share), 1)
    else:
        school_share = round(has_child * 0.62, 1) if has_child > 0 else 44.0
        teen_share = round(max(8.0, 100.0 - young_share - school_share), 1)

    # Budget tiers derived from resident house price + asset grade
    b_low = max(15.0, round(100.0 - h4p, 1))
    b_mid = max(18.0, round(h4_6, 1))
    b_high = max(8.0, round(h6p + asset_top2 * 0.5, 1))
    b_sum = b_low + b_mid + b_high
    w_low, w_mid, w_high = b_low / b_sum, b_mid / b_sum, b_high / b_sum

    # 3x3 cross-matrix (Family stage x Budget tier -> recommended unit share %)
    stages = [
        ("单身/二人世界", young_share),
        ("学龄三口之家", school_share),
        ("多代/高龄改善", teen_share),
    ]
    matrix = []
    for label, st_pct in stages:
        row = {
            "stage": label,
            "stage_pct": st_pct,
            "cells": [
                {"tier": "首改(105-125㎡)", "pct": round(st_pct * w_low, 1)},
                {"tier": "主力四房(135-165㎡)", "pct": round(st_pct * w_mid, 1)},
                {"tier": "大平层(185㎡+)", "pct": round(st_pct * w_high, 1)},
            ],
        }
        matrix.append(row)

    # Recommended product mix summary
    if pp >= 80:
        unit_mix = [
            {"label": "140–170㎡ 奢阔四房", "pct": 35, "color": "#3B82F6"},
            {"label": "185–230㎡ 环幕大平层", "pct": 45, "color": "#1D4ED8"},
            {"label": "260㎡+ 顶豪定制", "pct": 20, "color": "#0F172A"},
        ]
    elif pp >= 62:
        unit_mix = [
            {"label": "115–128㎡ 品质三房", "pct": 22, "color": "#60A5FA"},
            {"label": "140–168㎡ 主力四房", "pct": 53, "color": "#1D4ED8"},
            {"label": "185–210㎡ 高改大平层", "pct": 25, "color": "#0F172A"},
        ]
    else:
        unit_mix = [
            {"label": "95–112㎡ 实用三房", "pct": 45, "color": "#60A5FA"},
            {"label": "120–138㎡ 舒适四房", "pct": 40, "color": "#1D4ED8"},
            {"label": "145㎡+ 改善四房", "pct": 15, "color": "#0F172A"},
        ]

    funnel = [
        {"stage": "总净客群样本池", "pct": 100.0, "desc": f"{profile.get('total_devices', 0):,} 台去重设备"},
        {"stage": "已婚/家庭置业基盘", "pct": married or 72.0, "desc": f"有孩占比 {has_child:.1f}%" if has_child else "家庭改善主导"},
        {"stage": "常住 ≥4万/㎡ 置换池", "pct": h4p, "desc": f"2–4万基盘 {h2_4:.1f}% · 4–6万 {h4_6:.1f}%"},
        {"stage": "常住 ≥6万/㎡ 高改客", "pct": h6p, "desc": f"高资产 L1+L2 占 {asset_top2:.1f}%"},
    ]
    return {"funnel": funnel, "matrix": matrix, "unit_mix": unit_mix}

