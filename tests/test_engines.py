"""Unit tests for TrueReach spatial barrier engine & Qianyu 71-dim crowd denoiser."""
from __future__ import annotations

import unittest

from backend.amap_barrier_engine import (
    classify_poi_barrier,
    closest_point_on_polygon,
    compute_symbiosis_scores,
    point_in_polygon,
)
from backend.brief_exporter import generate_investment_brief_docx
from backend.crowd_denoiser import (
    compute_overlap_metrics,
    derive_c2m_and_funnel,
    normalize_qianyu_profile,
)


class TestSpatialBarrierEngine(unittest.TestCase):
    def test_ferry_walk_type_30_always_intercepted_even_low_prd(self) -> None:
        """Regression test for Yuzhu -> Changzhou Island S10 ferry illusion (PRD=1.20x but walk_type=30)."""
        res = classify_poi_barrier(
            straight_m=1410,
            walk_m=1687,
            walk_duration_s=1350,
            in_isochrone_15m=False,
            walk_steps=[{"walk_type": "30", "instruction": "沿S10航线向东南步行786米直行"}],
        )
        self.assertEqual(res["status"], "excluded_barrier")
        self.assertEqual(res["barrier_type"], "跨江轮渡阻隔")
        self.assertTrue(any(w["code"] == "30" for w in res["walk_types"]))

    def test_high_prd_enclosed_depot_excluded(self) -> None:
        """Enclosed railway depot / river branch causing >2.05x detour on sub-1km straight POI."""
        res = classify_poi_barrier(
            straight_m=820,
            walk_m=2680,
            walk_duration_s=2100,
            in_isochrone_15m=False,
            walk_steps=[{"walk_type": "0", "instruction": "沿中山大道东向西步行"}],
        )
        self.assertEqual(res["status"], "excluded_barrier")
        self.assertGreater(res["prd"], 3.0)

    def test_overpass_walk_type_4_marked_as_friction_not_excluded(self) -> None:
        res = classify_poi_barrier(
            straight_m=420,
            walk_m=560,
            walk_duration_s=450,
            in_isochrone_15m=True,
            walk_steps=[{"walk_type": "4", "instruction": "走过街天桥过新滘西路"}],
        )
        self.assertEqual(res["status"], "reachable_friction")

    def test_no_walk_route_across_water_excluded(self) -> None:
        res = classify_poi_barrier(
            straight_m=590,
            walk_m=2065,
            walk_duration_s=1720,
            in_isochrone_15m=False,
            walk_steps=[],
            no_walk_route=True,
        )
        self.assertEqual(res["status"], "excluded_barrier")
        self.assertEqual(res["barrier_type"], "水域/封闭断头无步行通道")

    def test_aoi_boundary_projection_closer_than_centroid(self) -> None:
        square_aoi = [
            [113.3080, 23.0780],
            [113.3140, 23.0780],
            [113.3140, 23.0820],
            [113.3080, 23.0820],
            [113.3080, 23.0780],
        ]
        self.assertTrue(point_in_polygon(113.3110, 23.0800, square_aoi))
        px, _py, dist = closest_point_on_polygon(113.3150, 23.0800, square_aoi)
        self.assertAlmostEqual(px, 113.3140, places=3)
        self.assertLess(dist, 120.0)

    def test_symbiosis_rescoring_drops_when_pseudo_neighbors_excluded(self) -> None:
        pois = [
            {
                "name": "隔江伪名校",
                "category": "education",
                "centroid_straight_m": 680,
                "straight_m": 640,
                "walk_m": 2450,
                "tier_weight": 1.15,
                "audit": {"status": "excluded_barrier"},
            },
            {
                "name": "社区直达地铁站",
                "category": "transit",
                "centroid_straight_m": 350,
                "straight_m": 260,
                "walk_m": 330,
                "tier_weight": 1.15,
                "audit": {"status": "reachable_clean"},
            },
        ]
        scores = compute_symbiosis_scores(pois)
        self.assertGreater(scores["naive_circle_score"], scores["truereach_net_score"])
        self.assertEqual(scores["excluded_total"], 1)


class TestCrowdDenoiser(unittest.TestCase):
    def test_normalize_qianyu_71dim_profile(self) -> None:
        mock_raw = {
            "总览": {"总设备数": "90716"},
            "性别": {"男占比": "0.5543", "女占比": "0.4457"},
            "学历": {"硕士占比": "0.1848", "博士占比": "0.0163", "本科占比": "0.6196"},
            "资产等级": {"等级1占比": "0.0289", "等级2占比": "0.1632", "等级3占比": "0.4152"},
            "消费水平": {"等级1占比": "0.0223", "等级2占比": "0.1379"},
            "居住房价等级": {"60000-79999元/㎡占比": "0.085", "80000-99999元/㎡占比": "0.032"},
            "手机价位段": {"6000-7999元占比": "0.14", "10000元以上占比": "0.07"},
            "职业": {"生产运输职员-出租车司机占比": "0.021", "生产运输职员-货车司机占比": "0.011", "公司职员-其他占比": "0.38"},
            "低置信度画像": {"婚否": {"已婚占比": 0.76}, "有孩": {"有孩占比": 0.75}},
            "常驻商圈": {"TOP50(名称:占比)": "凤阳(B0FFFDRVJB):9.4%,赤岗(B00141K0P2):7.98%"},
        }
        norm = normalize_qianyu_profile(mock_raw)
        self.assertEqual(norm["total_devices"], 90716)
        self.assertEqual(norm["noise_diagnostics"]["noise_level"], "纯净围栏样本")
        self.assertEqual(norm["origins"]["resident_biz_circles"][0]["name"], "凤阳")
        self.assertGreater(norm["purchasing_power_index"], 55.0)

    def test_overlap_inclusion_exclusion_math(self) -> None:
        res = compute_overlap_metrics(n_a=6200, n_b=5400, n_merged=10280)
        self.assertEqual(res["shared_devices"], 1320)
        self.assertAlmostEqual(res["overlap_rate_pct"], 24.44, places=2)

    def test_c2m_and_funnel_derivation(self) -> None:
        mock_prof = {
            "total_devices": 90716,
            "purchasing_power_index": 71.1,
            "summary_kpis": {"has_child_pct": 76.49, "married_pct": 76.71, "asset_top2_pct": 10.52},
            "distributions": {
                "house_price_tier": {
                    "20000-39999元/㎡": 38.42,
                    "40000-59999元/㎡": 24.89,
                    "60000-79999元/㎡": 4.83,
                    "80000-99999元/㎡": 1.21,
                    "100000元/㎡以上": 0.61,
                },
                "child_age": {"0-3岁": 14.0, "4-6岁": 20.0, "7-12岁": 26.0, "13-18岁": 16.0},
            },
        }
        derived = derive_c2m_and_funnel(mock_prof)
        self.assertEqual(len(derived["funnel"]), 4)
        self.assertEqual(len(derived["matrix"]), 3)
        self.assertEqual(sum(u["pct"] for u in derived["unit_mix"]), 100)

    def test_docx_brief_exporter_returns_valid_zip_bytes(self) -> None:
        raw = generate_investment_brief_docx(
            {
                "name": "中海大境",
                "city": "广州市",
                "district": "海珠区",
                "plate": "海珠新中轴",
                "aoi": {"area_sqm": 125900},
                "scores": {"naive_circle_score": 73.7, "truereach_net_score": 70.2, "illusion_gap": -3.5, "excluded_total": 4},
                "pois": [],
            },
            "## 一问处境\n核心结论测试。",
        )
        self.assertTrue(raw.startswith(b"PK\x03\x04"))
        self.assertGreater(len(raw), 5000)

    def test_mcp_server_exposes_all_five_verified_tools(self) -> None:
        import asyncio

        from backend.qianyu_client import QianyuAmapOrchestrator
        from mcp_server.amap_truereach_mcp import handle_rpc

        orch = QianyuAmapOrchestrator()
        resp = asyncio.run(handle_rpc({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}, orch))
        assert resp is not None
        tools = resp["result"]["tools"]
        names = [t["name"] for t in tools]
        self.assertEqual(
            names,
            [
                "truereach_audit_parcel",
                "truereach_get_benchmark",
                "truereach_rescore_weights",
                "truereach_generate_personal_map",
                "truereach_get_audit_logs",
            ],
        )


if __name__ == "__main__":
    unittest.main()
