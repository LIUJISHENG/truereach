"""AMap Physical Barrier Detection & Parcel Symbiosis Scoring Engine.

Implements three spatial audit innovations tailored for real-estate & site-selection research:
1. AOI Electronic Fence Boundary Multi-Origin Projection (eliminates super-parcel centroid distortion).
2. Triple-Layer Physical Barrier Identification:
   - Qianyu water-excluded Isochrone polygon containment (`excludeWater=True`);
   - AMap Walking Route `steps[].walk_type` machine-readable barrier semantics
     (30=轮渡/水上航线, 22=桥梁, 23=隧道, 4=过街天桥, 3=地下通道);
   - Pedestrian Route Directness (PRD = d_walk / d_straight) + absolute extra detour threshold.
3. Interactive Symbiosis Support Scoring (`naive_circle_score` vs `truereach_net_score`).
"""
from __future__ import annotations

import math
from typing import Any

EARTH_R = 6371000.0

WALK_TYPE_LABELS: dict[str, str] = {
    "1": "人行横道",
    "3": "地下通道",
    "4": "过街天桥",
    "5": "地铁通道",
    "6": "公园内部通道",
    "20": "阶梯/台阶",
    "21": "斜坡",
    "22": "跨水/跨铁桥梁",
    "23": "隧道",
    "30": "水上轮渡航线",
}

DEFAULT_WEIGHTS: dict[str, float] = {
    "transit": 0.28,    # 轨道交通站点
    "commerce": 0.25,   # 大型商场/商业综合体
    "education": 0.22,  # 中小学教育配套
    "medical": 0.15,    # 三甲/综合医院
    "park": 0.10,       # 城市公园/生态绿地
}


def haversine_m(lng1: float, lat1: float, lng2: float, lat2: float) -> float:
    """Great-circle distance in meters between two GCJ-02 coordinates."""
    rlat1, rlat2 = math.radians(lat1), math.radians(lat2)
    dlat = math.radians(lat2 - lat1)
    dlng = math.radians(lng2 - lng1)
    a = math.sin(dlat / 2) ** 2 + math.cos(rlat1) * math.cos(rlat2) * math.sin(dlng / 2) ** 2
    return 2 * EARTH_R * math.asin(min(1.0, math.sqrt(a)))


def parse_polygon_str(poly_str: str) -> list[list[float]]:
    """Parse AMap/Qianyu semicolon-separated polygon string 'lng,lat;lng,lat'."""
    pts: list[list[float]] = []
    if not poly_str:
        return pts
    first_ring = poly_str.split("|")[0]
    for pair in first_ring.split(";"):
        pair = pair.strip()
        if "," not in pair:
            continue
        parts = pair.split(",")
        try:
            pts.append([round(float(parts[0]), 6), round(float(parts[1]), 6)])
        except ValueError:
            continue
    return pts


def point_in_polygon(lng: float, lat: float, polygon: list[list[float]]) -> bool:
    """Ray-casting point-in-polygon check."""
    n = len(polygon)
    if n < 3:
        return False
    inside = False
    j = n - 1
    for i in range(n):
        xi, yi = polygon[i][0], polygon[i][1]
        xj, yj = polygon[j][0], polygon[j][1]
        intersect = ((yi > lat) != (yj > lat)) and (
            lng < (xj - xi) * (lat - yi) / ((yj - yi) or 1e-12) + xi
        )
        if intersect:
            inside = not inside
        j = i
    return inside


def closest_point_on_polygon(
    target_lng: float, target_lat: float, polygon: list[list[float]]
) -> tuple[float, float, float]:
    """Find closest point on AOI polygon perimeter to a target POI.

    Returns (proj_lng, proj_lat, dist_m).
    """
    if not polygon:
        return target_lng, target_lat, 0.0
    if len(polygon) == 1:
        d = haversine_m(polygon[0][0], polygon[0][1], target_lng, target_lat)
        return polygon[0][0], polygon[0][1], d

    cos_lat = math.cos(math.radians(target_lat))
    best_lng, best_lat = polygon[0][0], polygon[0][1]
    best_dist = float("inf")

    n = len(polygon)
    for i in range(n):
        ax, ay = polygon[i][0], polygon[i][1]
        bx, by = polygon[(i + 1) % n][0], polygon[(i + 1) % n][1]
        dx = (bx - ax) * cos_lat
        dy = by - ay
        seg_len_sq = dx * dx + dy * dy
        if seg_len_sq < 1e-14:
            px, py = ax, ay
        else:
            tx = (target_lng - ax) * cos_lat
            ty = target_lat - ay
            t = max(0.0, min(1.0, (tx * dx + ty * dy) / seg_len_sq))
            px = ax + t * (bx - ax)
            py = ay + t * (by - ay)
        d = haversine_m(px, py, target_lng, target_lat)
        if d < best_dist:
            best_dist = d
            best_lng, best_lat = round(px, 6), round(py, 6)

    return best_lng, best_lat, best_dist


def cluster_boundary_origins(
    projections: list[tuple[float, float]], merge_radius_m: float = 180.0, max_clusters: int = 12
) -> tuple[list[tuple[float, float]], list[int]]:
    """Cluster boundary projection points within `merge_radius_m` to minimize API calls."""
    if not projections:
        return [], []

    radius = merge_radius_m
    for _ in range(4):
        clusters: list[tuple[float, float]] = []
        assigns: list[int] = []
        for lng, lat in projections:
            matched_idx = -1
            for idx, (clng, clat) in enumerate(clusters):
                if haversine_m(lng, lat, clng, clat) <= radius:
                    matched_idx = idx
                    break
            if matched_idx == -1:
                clusters.append((lng, lat))
                assigns.append(len(clusters) - 1)
            else:
                assigns.append(matched_idx)
        if len(clusters) <= max_clusters:
            return clusters, assigns
        radius *= 1.6

    return clusters[:max_clusters], [min(a, max_clusters - 1) for a in assigns]


def classify_poi_barrier(
    straight_m: float,
    walk_m: float,
    walk_duration_s: float,
    in_isochrone_15m: bool,
    walk_steps: list[dict[str, Any]],
    no_walk_route: bool = False,
) -> dict[str, Any]:
    """Classify a candidate POI into reachable, barrier-excluded ('伪近邻'), or friction-warned."""
    if no_walk_route and not in_isochrone_15m:
        return {
            "status": "excluded_barrier",
            "barrier_type": "水域/封闭断头无步行通道",
            "badge": "隔水/断头路 · 无法步行直达",
            "prd": 9.99,
            "extra_m": round(straight_m * 3.0, 0),
            "walk_types": [],
            "reason": (
                f"直线距离仅 {int(straight_m)} 米，但受江河水面或全封闭快速路阻隔，无直通人行通道，"
                f"且超出 15 分钟真实步行范围，判定为不可达假近邻。"
            ),
        }

    eff_straight = max(straight_m, 60.0)
    prd = round(walk_m / eff_straight, 2)
    extra_m = round(max(0.0, walk_m - straight_m), 0)

    detected_types: list[dict[str, str]] = []
    seen_codes: set[str] = set()
    has_ferry = False
    has_bridge_or_tunnel = False
    has_overpass_or_underpass = False

    for step in walk_steps:
        code = str(step.get("walk_type", "0"))
        instr = str(step.get("instruction", ""))
        road = str(step.get("road", ""))
        # Detect ferry even if road/instruction mentions 航线/轮渡
        if code == "30" or "航线" in instr or "轮渡" in instr:
            has_ferry = True
            code = "30"
        elif code in ("22", "23") or any(k in road for k in ("大桥", "跨江", "隧道")):
            has_bridge_or_tunnel = True
            if code not in ("22", "23"):
                code = "22"
        elif code in ("3", "4") or "天桥" in instr or "地下通道" in instr:
            has_overpass_or_underpass = True
            if code not in ("3", "4"):
                code = "4" if "天桥" in instr else "3"

        if code in WALK_TYPE_LABELS and code != "1" and code not in seen_codes:
            seen_codes.add(code)
            detected_types.append({
                "code": code,
                "label": WALK_TYPE_LABELS[code],
                "instruction": instr[:60],
            })

    # Rule 1: Ferry across river/harbor -> Hard physical barrier regardless of PRD!
    if has_ferry:
        return {
            "status": "excluded_barrier",
            "barrier_type": "跨江轮渡阻隔",
            "badge": "隔江需乘轮渡 · 非步行直达",
            "prd": prd,
            "extra_m": extra_m,
            "walk_types": detected_types,
            "reason": (
                f"直线仅 {int(straight_m)} 米，导航总长虽显示 {int(walk_m)} 米，"
                f"但中途包含水上轮渡航线，日常无法步行直达，予以剔除。"
            ),
        }

    # Rule 2: Cross-river/railway bridge or tunnel + outside 15-min walk circle or significant detour
    if has_bridge_or_tunnel and (not in_isochrone_15m or prd >= 1.55 or walk_m > 1350):
        return {
            "status": "excluded_barrier",
            "barrier_type": "跨水/跨铁桥隧绕行",
            "badge": f"桥隧隔断 · 实走 {int(walk_m)}米 (绕行{prd:.1f}倍)",
            "prd": prd,
            "extra_m": extra_m,
            "walk_types": detected_types,
            "reason": (
                f"直线 {int(straight_m)} 米，实际需绕行跨水或跨铁路桥隧达 {int(walk_m)} 米"
                f"（多走 {int(extra_m)} 米，绕行 {prd:.1f} 倍），超出 15 分钟步行生活圈。"
            ),
        }

    # Rule 3: Validated PRD & absolute detour barrier (Boeing 2018 & 12-09 parcel boundary rule)
    if (extra_m >= 1200 and prd >= 1.75) or (straight_m <= 1050 and prd >= 2.05 and extra_m >= 600):
        return {
            "status": "excluded_barrier",
            "barrier_type": "封闭园区/主干道护栏绕行",
            "badge": f"严重绕行 {prd:.1f}倍 (+{int(extra_m)}米)",
            "prd": prd,
            "extra_m": extra_m,
            "walk_types": detected_types,
            "reason": (
                f"距小区边界直线仅 {int(straight_m)} 米，但受封闭园区、快速路护栏或河涌隔断，"
                f"实际步行需绕行至 {int(walk_m)} 米（多走 {int(extra_m)} 米，绕行 {prd:.1f} 倍），予以剔除。"
            ),
        }

    # Rule 4: Straight <= 850m (advertised 10-min circle) yet outside 15-min isochrone & walk > 1350m
    if straight_m <= 850 and not in_isochrone_15m and walk_m >= 1350 and prd >= 1.65:
        return {
            "status": "excluded_barrier",
            "barrier_type": "路网断头/主干道绕行",
            "badge": f"超出15分钟步行圈 · 绕行{prd:.1f}倍",
            "prd": prd,
            "extra_m": extra_m,
            "walk_types": detected_types,
            "reason": (
                f"直线距离 {int(straight_m)} 米，实际步行达 {int(walk_m)} 米 "
                f"（约 {round(walk_duration_s / 60)} 分钟，绕行 {prd:.1f} 倍），超出 15 分钟步行范围。"
            ),
        }

    # Rule 5: Reachable, but passes pedestrian overpass / underpass (elderly & stroller friction)
    if has_overpass_or_underpass:
        return {
            "status": "reachable_friction",
            "barrier_type": "需走过街天桥/地下通道",
            "badge": "可达 · 需过天桥/地道",
            "prd": prd,
            "extra_m": extra_m,
            "walk_types": detected_types,
            "reason": (
                f"实际步行 {int(walk_m)} 米（约 {round(walk_duration_s / 60)} 分钟）可达，"
                f"但中途需上下立体过街天桥或地下通道，老人及推婴儿车通行不便。"
            ),
        }

    return {
        "status": "reachable_clean",
        "barrier_type": "路网顺畅直达",
        "badge": "顺畅直达",
        "prd": prd,
        "extra_m": extra_m,
        "walk_types": detected_types,
        "reason": (
            f"距小区边界直线 {int(straight_m)} 米，实际步行 {int(walk_m)} 米"
            f"（约 {max(1, round(walk_duration_s / 60))} 分钟），道路顺畅无隔断。"
        ),
    }


def compute_symbiosis_scores(
    audited_pois: list[dict[str, Any]], weights: dict[str, float] | None = None
) -> dict[str, Any]:
    """Compute Naive Straight-Line Circle Score vs TrueReach Net Symbiosis Score (0-100).

    Supports instant dynamic weight adjustment on the frontend & backend.
    """
    w = dict(DEFAULT_WEIGHTS)
    if weights:
        for k in w:
            if k in weights:
                w[k] = max(0.0, float(weights[k]))
    total_w = sum(w.values()) or 1.0
    norm_w = {k: v / total_w for k, v in w.items()}

    top_n_caps = {"transit": 3, "commerce": 4, "education": 4, "medical": 3, "park": 3}

    cat_breakdown: dict[str, dict[str, Any]] = {}
    naive_total = 0.0
    net_total = 0.0

    for cat, weight in norm_w.items():
        items = [p for p in audited_pois if p.get("category") == cat]
        cap = top_n_caps.get(cat, 3)

        # 1. Naive score: uses centroid straight-line distance only, ignores all barriers!
        naive_contribs: list[float] = []
        for p in items:
            d_cen = float(p.get("centroid_straight_m", p.get("straight_m", 1500)))
            if d_cen <= 1500:
                tier_mult = float(p.get("tier_weight", 1.0))
                decay = math.exp(-max(0.0, d_cen - 150.0) / 950.0)
                naive_contribs.append(min(100.0, 100.0 * decay * tier_mult))
        naive_contribs.sort(reverse=True)
        chosen_naive = naive_contribs[:cap]
        # Pad softly so having multiple facilities boosts density up to cap
        naive_cat_score = (
            (sum(chosen_naive) / cap) * 0.65 + (chosen_naive[0] * 0.35)
            if chosen_naive
            else 15.0
        )
        naive_cat_score = round(min(98.0, naive_cat_score), 1)

        # 2. TrueReach net score: excludes `excluded_barrier` pseudo-neighbors, uses actual walk distance
        net_contribs: list[float] = []
        excluded_count = 0
        for p in items:
            st = p.get("audit", {}).get("status", "reachable_clean")
            if st == "excluded_barrier":
                excluded_count += 1
                continue
            d_walk = float(p.get("walk_m", 2000))
            tier_mult = float(p.get("tier_weight", 1.0))
            friction = 0.91 if st == "reachable_friction" else 1.0
            decay = math.exp(-max(0.0, d_walk - 180.0) / 1050.0)
            net_contribs.append(min(100.0, 100.0 * decay * tier_mult * friction))
        net_contribs.sort(reverse=True)
        chosen_net = net_contribs[:cap]
        net_cat_score = (
            (sum(chosen_net) / cap) * 0.65 + (chosen_net[0] * 0.35)
            if chosen_net
            else 12.0
        )
        net_cat_score = round(min(98.0, net_cat_score), 1)

        cat_breakdown[cat] = {
            "weight": round(weight, 3),
            "naive_score": naive_cat_score,
            "net_score": net_cat_score,
            "delta": round(net_cat_score - naive_cat_score, 1),
            "total_candidates": len(items),
            "excluded_pseudo_count": excluded_count,
        }
        naive_total += naive_cat_score * weight
        net_total += net_cat_score * weight

    naive_final = round(naive_total, 1)
    net_final = round(net_total, 1)
    return {
        "naive_circle_score": naive_final,
        "truereach_net_score": net_final,
        "illusion_gap": round(naive_final - net_final, 1),
        "excluded_total": sum(
            1 for p in audited_pois if p.get("audit", {}).get("status") == "excluded_barrier"
        ),
        "friction_total": sum(
            1 for p in audited_pois if p.get("audit", {}).get("status") == "reachable_friction"
        ),
        "categories": cat_breakdown,
    }
