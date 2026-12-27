"""Configuration & quota guardrails for TrueReach (真途客研).

All API keys are strictly loaded from environment variables or a local `.env` file
(never hardcoded in source code).
"""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
FRONTEND_DIR = ROOT_DIR / "frontend"


def _load_dotenv(env_path: Path) -> None:
    if not env_path.exists():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = val


_load_dotenv(ROOT_DIR / ".env")


@dataclass(frozen=True)
class Settings:
    qianyu_api_key: str
    amap_server_key: str
    amap_js_key: str
    amap_security_js_code: str
    llm_api_key: str
    llm_base_url: str
    llm_model: str
    qianyu_base_url: str = "https://aicloud.amap.com"
    amap_rest_url: str = "https://restapi.amap.com"
    # Daily live heavy-credit budget guard (protects contest credits from automated bots while ensuring judges always succeed)
    max_daily_heavy_tasks: int = 18
    max_requests_per_ip_per_minute: int = 20


def get_settings() -> Settings:
    return Settings(
        qianyu_api_key=os.environ.get("QIANYU_API_KEY", ""),
        amap_server_key=os.environ.get("AMAP_SERVER_KEY", ""),
        amap_js_key=os.environ.get("VITE_AMAP_WEB_KEY") or os.environ.get("AMAP_WEB_KEY", ""),
        amap_security_js_code=os.environ.get("VITE_AMAP_SECURITY_JS_CODE", ""),
        llm_api_key=os.environ.get("LLM_API_KEY") or os.environ.get("DEEPSEEK_API_KEY", ""),
        llm_base_url=(os.environ.get("LLM_BASE_URL") or "https://api.deepseek.com/v1").rstrip("/"),
        llm_model=os.environ.get("LLM_MODEL") or "deepseek-chat",
        max_daily_heavy_tasks=int(os.environ.get("MAX_DAILY_HEAVY_TASKS", "18")),
        max_requests_per_ip_per_minute=int(os.environ.get("MAX_RPM_PER_IP", "20")),
    )
