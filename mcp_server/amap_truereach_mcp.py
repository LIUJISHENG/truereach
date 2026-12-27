"""Standard Model Context Protocol (MCP) Server for TrueReach (真途客研).

Exposes 5 spatial research tools over standard JSON-RPC 2.0 (stdio), allowing
Claude Desktop, Cursor, Codex, or any MCP-compatible AI Agent to run real-network
accessibility audits, dynamic weight rescoring, clean AOI 69-dim buyer profiling,
AMap Personal Map QR generation, and protocol trace inspection.

Usage:
  python3 -m mcp_server.amap_truereach_mcp
"""
from __future__ import annotations

import asyncio
import json
import sys
from pathlib import Path
from typing import Any

import httpx

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from backend.amap_barrier_engine import compute_symbiosis_scores
from backend.qianyu_client import QianyuAmapOrchestrator

MCP_TOOLS: list[dict[str, Any]] = [
    {
        "name": "truereach_audit_parcel",
        "description": (
            "对全国任意城市地块或小区执行真实路网空间审计：提取高德千舆官方 AOI 多边形边界、"
            "从红线最近投影点测算步行绕行系数 PRD 与 walk_type 阻隔码（30=轮渡、22/23=桥隧、3/4=地道天桥）、"
            "扫描红线外 550m 邻避设施，返回传统直线画圆分、除阻隔真实净分及伪近邻清单。"
        ),
        "inputSchema": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "地块/小区名称或地址，如 '广州海珠中海大境'"},
                "city": {"type": "string", "description": "城市名称，如 '广州'、'上海'、'深圳'"},
                "include_isochrone": {
                    "type": "boolean",
                    "description": "是否同步提交高德千舆 15 分钟剔水步行等时圈任务（250 积分）",
                    "default": False,
                },
            },
            "required": ["query", "city"],
        },
    },
    {
        "name": "truereach_get_benchmark",
        "description": "读取广沪深四宗实测标杆地块的完整空间审计、等时圈、千舆 69 维净客群画像与竞品售楼部容斥重叠数据包。",
        "inputSchema": {
            "type": "object",
            "properties": {
                "parcel_id": {
                    "type": "string",
                    "enum": ["gz-zhonghai", "gz-yuzhu", "sh-xuhui", "sz-houhai"],
                    "description": "标杆地块 ID",
                }
            },
            "required": ["parcel_id"],
        },
    },
    {
        "name": "truereach_rescore_weights",
        "description": "按自定义五维权重（transit/commerce/education/medical/park）动态重算地块直线画圆分与除阻隔真实净分。",
        "inputSchema": {
            "type": "object",
            "properties": {
                "parcel_id": {
                    "type": "string",
                    "enum": ["gz-zhonghai", "gz-yuzhu", "sh-xuhui", "sz-houhai"],
                    "description": "标杆地块 ID",
                },
                "weights": {
                    "type": "object",
                    "description": "五维权重，如 {transit:28, commerce:25, education:22, medical:15, park:10}",
                },
            },
            "required": ["parcel_id", "weights"],
        },
    },
    {
        "name": "truereach_generate_personal_map",
        "description": "调用高德千舆 personal_map 接口，将真实直达配套点位（需含 poiId）生成手机高德专属路线链接与离线矢量二维码。",
        "inputSchema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "专属实勘路线标题"},
                "points": {
                    "type": "array",
                    "description": "地点列表 [{name, lon, lat, poiId}]",
                    "items": {
                        "type": "object",
                        "properties": {
                            "name": {"type": "string"},
                            "lon": {"type": "number"},
                            "lat": {"type": "number"},
                            "poiId": {"type": "string"},
                        },
                        "required": ["name", "lon", "lat", "poiId"],
                    },
                },
            },
            "required": ["title", "points"],
        },
    },
    {
        "name": "truereach_get_audit_logs",
        "description": "读取高德千舆与高德 Web 服务 API 调用溯源日志（含真实 traceId、taskId、耗时与积分消耗）。",
        "inputSchema": {
            "type": "object",
            "properties": {
                "limit": {"type": "integer", "default": 20, "description": "返回条数上限"}
            },
        },
    },
]


async def handle_rpc(req: dict[str, Any], orch: QianyuAmapOrchestrator) -> dict[str, Any] | None:
    method = req.get("method", "")
    req_id = req.get("id")

    if method == "notifications/initialized":
        return None
    if method == "initialize":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "protocolVersion": "2024-11-05",
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "amap-truereach-keyan-mcp", "version": "2.0.0"},
            },
        }
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": MCP_TOOLS}}
    if method == "tools/call":
        params = req.get("params", {})
        tname = params.get("name")
        args = params.get("arguments", {})
        try:
            if tname == "truereach_audit_parcel":
                data: Any = await orch.live_audit_parcel(
                    query=args["query"],
                    city=args.get("city", ""),
                    run_isochrone=bool(args.get("include_isochrone", False)),
                    run_profile=False,
                )
            elif tname == "truereach_get_benchmark":
                data = orch.get_benchmark(args["parcel_id"])
            elif tname == "truereach_rescore_weights":
                parcel = orch.get_benchmark(args["parcel_id"])
                data = compute_symbiosis_scores(parcel.get("pois", []), args.get("weights") or {})
            elif tname == "truereach_generate_personal_map":
                data = await orch.create_personal_map(args["title"], args["points"])
            elif tname == "truereach_get_audit_logs":
                lim = max(1, min(100, int(args.get("limit", 20))))
                data = orch.get_audit_logs()[:lim]
            else:
                raise ValueError(f"Unknown MCP tool: {tname}")
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "content": [{"type": "text", "text": json.dumps(data, ensure_ascii=False, indent=2)}]
                },
            }
        except (httpx.HTTPError, KeyError, ValueError, RuntimeError) as exc:
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "isError": True,
                    "content": [{"type": "text", "text": f"Tool execution error: {exc}"}],
                },
            }

    return {
        "jsonrpc": "2.0",
        "id": req_id,
        "error": {"code": -32601, "message": f"Method not found: {method}"},
    }


async def main() -> None:
    orch = QianyuAmapOrchestrator()
    reader = asyncio.StreamReader()
    protocol = asyncio.StreamReaderProtocol(reader)
    await asyncio.get_running_loop().connect_read_pipe(lambda: protocol, sys.stdin)
    while True:
        line = await reader.readline()
        if not line:
            break
        raw = line.decode("utf-8").strip()
        if not raw:
            continue
        try:
            req = json.loads(raw)
            resp = await handle_rpc(req, orch)
            if resp is not None:
                sys.stdout.write(json.dumps(resp, ensure_ascii=False) + "\n")
                sys.stdout.flush()
        except (json.JSONDecodeError, KeyError, ValueError, RuntimeError) as err:
            sys.stderr.write(f"MCP error: {err}\n")


if __name__ == "__main__":
    asyncio.run(main())
