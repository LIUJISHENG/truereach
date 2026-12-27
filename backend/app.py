"""FastAPI Web Application Server for TrueReach (真途客研).

Provides:
- Public map runtime config (`/api/config/public`) so judges open and run immediately with 0 setup
- 4 verified multi-city benchmark datasets (`/api/benchmarks`, `/api/benchmarks/{parcel_id}`)
- Dynamic weight rescoring (`/api/rescore`)
- Live spatial barrier & AOI audit for ANY address/coordinate in China (`/api/live-audit`)
- Streaming '客研四问' AI spatial analyst (`/api/ai-diagnose`)
- Live AMap Personal Map QR share generation (`/api/personal-map`)
- Full AMap + Qianyu protocol call trace logs (`/api/audit-logs`)
"""
from __future__ import annotations

import time
from collections import defaultdict
from typing import Any
from urllib.parse import quote

import httpx
from fastapi import APIRouter, FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import (
    FileResponse,
    HTMLResponse,
    RedirectResponse,
    Response,
    StreamingResponse,
)
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.ai_analyst import stream_parcel_diagnosis
from backend.amap_barrier_engine import compute_symbiosis_scores
from backend.brief_exporter import generate_investment_brief_docx
from backend.config import FRONTEND_DIR, get_settings
from backend.mobile_card import render_mobile_survey_html
from backend.qianyu_client import QianyuAmapOrchestrator

app = FastAPI(
    title="真途客研 TrueReach · 高德空间智能客研工作台",
    version="1.0.0",
    description="基于高德千舆 Open API 与路网阻隔识别的宅地去伪存真空间客研 Agent",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

orch = QianyuAmapOrchestrator()
_ip_hits: dict[str, list[float]] = defaultdict(list)
_live_parcel_store: dict[str, dict[str, Any]] = {}


def _client_ip(request: Request) -> str:
    xff = request.headers.get("x-forwarded-for", "").strip()
    if xff:
        return xff.split(",")[0].strip()
    xri = request.headers.get("x-real-ip", "").strip()
    if xri:
        return xri
    return request.client.host if request.client else "unknown"


def _check_rate_limit(request: Request) -> None:
    ip = _client_ip(request)
    now = time.time()
    limit = max(60, orch.settings.max_requests_per_ip_per_minute)
    recent = [t for t in _ip_hits[ip] if now - t < 60.0]
    if len(recent) >= limit:
        raise HTTPException(status_code=429, detail="请求较频繁，请稍候几秒再试。")
    recent.append(now)
    _ip_hits[ip] = recent


def _extract_user_keys(request: Request) -> tuple[str | None, str | None]:
    qk = request.headers.get("x-qianyu-key", "").strip() or None
    ak = request.headers.get("x-amap-server-key", "").strip() or None
    return qk, ak


class RescoreRequest(BaseModel):
    pois: list[dict[str, Any]]
    weights: dict[str, float]


class LiveAuditRequest(BaseModel):
    query: str = Field(default="", max_length=100)
    city: str = Field(default="广州", max_length=30)
    lng: float | None = None
    lat: float | None = None
    run_isochrone: bool = False
    run_profile: bool = False


class DiagnoseRequest(BaseModel):
    parcel_id: str = ""
    parcel_data: dict[str, Any] | None = None
    question: str = Field(default="", max_length=500)
    weights: dict[str, float] | None = None


class PersonalMapRequest(BaseModel):
    title: str = Field(..., max_length=80)
    points: list[dict[str, Any]]


class ExportBriefRequest(BaseModel):
    parcel_id: str = ""
    parcel_data: dict[str, Any] | None = None
    ai_markdown: str = Field(default="", max_length=12000)


class VerifyKeysRequest(BaseModel):
    qianyu_key: str = Field(default="", max_length=128)
    amap_server_key: str = Field(default="", max_length=128)


class LiveProfileRequest(BaseModel):
    parcel_id: str = Field(default="", max_length=80)
    poi_id: str = Field(default="", max_length=64)
    lng: float
    lat: float


router = APIRouter()


@router.get("/api/health")
async def health() -> dict[str, Any]:
    cfg = get_settings()
    return {
        "status": "ok",
        "service": "truereach-keyan",
        "capabilities": {
            "qianyu_open_api": bool(cfg.qianyu_api_key),
            "amap_web_api": bool(cfg.amap_server_key),
            "amap_js_api": bool(cfg.amap_js_key),
            "ai_analyst_llm": bool(cfg.llm_api_key),
            "mcp_server": True,
            "agent_skill": True,
        },
        "benchmark_count": len(orch.list_benchmarks_summary()),
    }


@router.get("/api/config/public")
async def public_config() -> dict[str, str]:
    """Return browser-side AMap JS API v2 loader credentials so judges need 0 configuration."""
    cfg = get_settings()
    return {
        "amap_js_key": cfg.amap_js_key,
        "amap_security_js_code": cfg.amap_security_js_code,
    }


@router.get("/api/benchmarks")
async def list_benchmarks() -> dict[str, Any]:
    return {"items": orch.list_benchmarks_summary()}


@router.get("/api/benchmarks/{parcel_id}")
async def get_benchmark(parcel_id: str) -> dict[str, Any]:
    if parcel_id in _live_parcel_store:
        return _live_parcel_store[parcel_id]
    try:
        return orch.get_benchmark(parcel_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc


@router.post("/api/rescore")
async def rescore(body: RescoreRequest) -> dict[str, Any]:
    return compute_symbiosis_scores(body.pois, body.weights)


@router.post("/api/live-audit")
async def live_audit(body: LiveAuditRequest, request: Request) -> dict[str, Any]:
    _check_rate_limit(request)
    if not body.query.strip() and (body.lng is None or body.lat is None):
        raise HTTPException(status_code=400, detail="请输入小区或地块名称，或在地图上点击选点。")
    qk, ak = _extract_user_keys(request)
    try:
        result = await orch.live_audit_parcel(
            query=body.query,
            city=body.city,
            lng=body.lng,
            lat=body.lat,
            run_isochrone=body.run_isochrone,
            run_profile=body.run_profile,
            qianyu_key_override=qk,
            amap_key_override=ak,
        )
        _live_parcel_store[result["id"]] = result
        if len(_live_parcel_store) > 60:
            oldest = next(iter(_live_parcel_store))
            _live_parcel_store.pop(oldest, None)
        return result
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"地块分析执行异常：{exc}") from exc


@router.post("/api/verify-keys")
async def verify_keys(body: VerifyKeysRequest, request: Request) -> dict[str, Any]:
    _check_rate_limit(request)
    if not body.qianyu_key.strip() and not body.amap_server_key.strip():
        raise HTTPException(status_code=400, detail="请至少填入一项需要验证的密钥。")
    return await orch.verify_api_keys(body.qianyu_key, body.amap_server_key)


@router.post("/api/live-profile")
async def live_profile(body: LiveProfileRequest, request: Request) -> dict[str, Any]:
    _check_rate_limit(request)
    qk, _ = _extract_user_keys(request)
    try:
        prof = await orch.fetch_live_crowd_profile(
            poi_id=body.poi_id,
            lng=body.lng,
            lat=body.lat,
            qianyu_key_override=qk,
        )
        if body.parcel_id and body.parcel_id in _live_parcel_store:
            _live_parcel_store[body.parcel_id]["clean_profile"] = prof
            _live_parcel_store[body.parcel_id]["profile_mode"] = "小区边界实时人群画像"
        return {"clean_profile": prof}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@router.post("/api/ai-diagnose")
async def ai_diagnose(body: DiagnoseRequest, request: Request) -> StreamingResponse:
    _check_rate_limit(request)
    parcel: dict[str, Any] | None = body.parcel_data
    if not parcel and body.parcel_id:
        parcel = _live_parcel_store.get(body.parcel_id)
        if not parcel:
            try:
                parcel = orch.get_benchmark(body.parcel_id)
            except KeyError:
                parcel = None
    if not parcel:
        raise HTTPException(status_code=404, detail="未找到目标地块研判数据。")

    if body.weights and parcel.get("pois"):
        parcel = dict(parcel)
        parcel["scores"] = compute_symbiosis_scores(parcel["pois"], body.weights)

    async def _gen():
        try:
            async for token in stream_parcel_diagnosis(parcel, body.question, body.weights):
                yield f"data: {token.replace(chr(10), '<NL>')}\n\n"
            yield "data: [DONE]\n\n"
        except (httpx.HTTPError, ValueError, RuntimeError) as err:
            yield f"data: [诊断流中断：{err}]\n\n"
            yield "data: [DONE]\n\n"

    return StreamingResponse(_gen(), media_type="text/event-stream")


@router.post("/api/personal-map")
async def personal_map(body: PersonalMapRequest, request: Request) -> dict[str, Any]:
    _check_rate_limit(request)
    qk, _ = _extract_user_keys(request)
    return await orch.create_personal_map(body.title, body.points, qianyu_key_override=qk)


@router.post("/api/export-brief-docx")
async def export_brief_docx(body: ExportBriefRequest, request: Request) -> Response:
    _check_rate_limit(request)
    parcel: dict[str, Any] | None = body.parcel_data
    if not parcel and body.parcel_id:
        parcel = _live_parcel_store.get(body.parcel_id)
        if not parcel:
            try:
                parcel = orch.get_benchmark(body.parcel_id)
            except KeyError:
                parcel = None
    if not parcel:
        raise HTTPException(status_code=404, detail="未找到目标地块研判数据。")
    docx_bytes = generate_investment_brief_docx(parcel, body.ai_markdown)
    safe_name = f"真途客研_{parcel.get('name', '地块')}_立项简报.docx"
    return Response(
        content=docx_bytes,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": f"attachment; filename*=UTF-8''{quote(safe_name)}"},
    )


@router.get("/api/audit-logs")
async def audit_logs() -> dict[str, Any]:
    logs = orch.get_audit_logs()
    return {"count": len(logs), "items": logs}


@router.get("/api/qr-svg")
async def qr_svg(text: str = Query(..., min_length=4, max_length=600)) -> Response:
    """Render an offline crisp SVG QR code for any universal mobile H5 URL or AMap schema."""
    import io

    import qrcode
    import qrcode.image.svg

    qr = qrcode.QRCode(box_size=8, border=2)
    qr.add_data(text)
    qr.make(fit=True)
    img = qr.make_image(image_factory=qrcode.image.svg.SvgPathImage)
    buf = io.BytesIO()
    img.save(buf)
    return Response(content=buf.getvalue(), media_type="image/svg+xml")


@router.get("/m/{parcel_id}", response_class=HTMLResponse)
async def mobile_survey_card(parcel_id: str) -> HTMLResponse:
    """WeChat-friendly mobile field-survey H5 card + one-tap AMap App deep-link bridge."""
    parcel = _live_parcel_store.get(parcel_id)
    if not parcel:
        try:
            parcel = orch.get_benchmark(parcel_id)
        except KeyError as exc:
            raise HTTPException(status_code=404, detail="未找到目标宗地实勘清单。") from exc
    return HTMLResponse(content=render_mobile_survey_html(parcel))


app.include_router(router, prefix="")
app.include_router(router, prefix="/truereach")

if (FRONTEND_DIR / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_DIR / "assets")), name="assets_root")
    app.mount("/truereach/assets", StaticFiles(directory=str(FRONTEND_DIR / "assets")), name="assets_sub")
elif FRONTEND_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_DIR)), name="assets_root")
    app.mount("/truereach/assets", StaticFiles(directory=str(FRONTEND_DIR)), name="assets_sub")


@app.get("/truereach")
async def index_sub_redirect() -> RedirectResponse:
    return RedirectResponse(url="/truereach/")


@app.get("/truereach/")
async def index_sub() -> FileResponse:
    return FileResponse(str(FRONTEND_DIR / "index.html"))


@app.get("/favicon.svg")
@app.get("/truereach/favicon.svg")
async def favicon_svg() -> FileResponse:
    return FileResponse(str(FRONTEND_DIR / "favicon.svg"), media_type="image/svg+xml")


@app.get("/favicon.ico")
@app.get("/truereach/favicon.ico")
async def favicon_ico() -> FileResponse:
    return FileResponse(str(FRONTEND_DIR / "favicon.ico"), media_type="image/x-icon")


@app.get("/apple-touch-icon.png")
@app.get("/truereach/apple-touch-icon.png")
async def apple_touch_icon() -> FileResponse:
    return FileResponse(str(FRONTEND_DIR / "apple-touch-icon.png"), media_type="image/png")


@app.get("/")
async def index() -> FileResponse:
    return FileResponse(str(FRONTEND_DIR / "index.html"))
