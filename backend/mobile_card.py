"""Mobile Field-Survey H5 Bridge Page for TrueReach (真途客研).

Solves WeChat's block on custom `amapuri://` deep links:
- Scanning the universal QR with WeChat opens a clean mobile field-survey card
  showing scores, pseudo-neighbor warnings, NIMBY alerts, reachable POIs (with
  WeChat-compatible `https://uri.amap.com/marker` links), and one-tap AMap App
  deep-link launch (`amapuri://workInAmap/createWithToken?...`).
"""
from __future__ import annotations

import html
from typing import Any
from urllib.parse import quote


def _esc(val: Any) -> str:
    return html.escape(str(val or ""), quote=True)


def render_mobile_survey_html(parcel: dict[str, Any]) -> str:
    name = _esc(parcel.get("name", "目标宗地"))
    short_name = _esc(str(parcel.get("name", "目标宗地")).split("（")[0])
    loc = _esc(f"{parcel.get('city', '')} · {parcel.get('district', '')} · {parcel.get('plate', '')}")
    scores = parcel.get("scores") or {}
    net = scores.get("truereach_net_score", "—")
    naive = scores.get("naive_circle_score", "—")
    try:
        delta_s = f"{float(net) - float(naive):.1f}"
    except (TypeError, ValueError):
        delta_s = "—"
    excluded_cnt = scores.get("excluded_total", 0)
    nimby = parcel.get("nimby_audit") or {}
    pm = parcel.get("personal_map") or {}
    schema_url = str(pm.get("schema_url") or "")

    pois = parcel.get("pois") or []
    excluded = [p for p in pois if (p.get("audit") or {}).get("status") == "excluded_barrier"]
    reachable = [p for p in pois if (p.get("audit") or {}).get("status") != "excluded_barrier"]

    center = parcel.get("center") or [113.310267, 23.079976]
    center_nav = f"https://uri.amap.com/marker?position={center[0]},{center[1]}&name={quote(short_name)}&callnative=1"

    excluded_rows = "".join(
        f"""<div class="row row-warn">
          <div class="row-main">
            <div class="row-title">{_esc(p.get('name'))}</div>
            <div class="row-sub">直线 {p.get('straight_m', 0)}米 → 实际步行 {p.get('walk_m', 0)}米 · {_esc((p.get('audit') or {}).get('barrier_type', '受阻绕行'))}（{(p.get('audit') or {}).get('prd', '')}倍）</div>
          </div>
          <span class="tag tag-red">受阻剔除</span>
        </div>"""
        for p in excluded[:6]
    ) or '<div class="empty">当前宗地 15 分钟步行范围内未检出受阻假近邻配套</div>'

    reachable_rows = "".join(
        f"""<a class="row row-link" href="https://uri.amap.com/marker?position={p.get('lng')},{p.get('lat')}&name={quote(str(p.get('name', '')))}&callnative=1">
          <div class="row-main">
            <div class="row-title">{_esc(p.get('name'))}</div>
            <div class="row-sub">实测步行 {p.get('walk_m', 0)}m · 约 {p.get('walk_min', 0)} 分钟</div>
          </div>
          <span class="tag tag-blue">导航 ›</span>
        </a>"""
        for p in reachable[:10]
    ) or '<div class="empty">暂无直达配套明细</div>'

    nimby_rows = "".join(
        f"""<div class="row">
          <div class="row-main">
            <div class="row-title">{_esc(x.get('name'))}</div>
            <div class="row-sub">{_esc(x.get('category'))} · 距红线 {x.get('boundary_dist_m')}m · {_esc(x.get('severity'))}影响</div>
          </div>
          <span class="tag tag-purple">{x.get('deduct')}</span>
        </div>"""
        for x in (nimby.get("items") or [])[:4]
    )

    schema_js = schema_url.replace("\\", "\\\\").replace("'", "\\'")

    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>真途客研 · {short_name} 现场实勘清单</title>
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif;
    background: #F6F7F9;
    color: #0F172A;
    padding: 14px 14px 36px;
    line-height: 1.5;
  }}
  .wrap {{ max-width: 520px; margin: 0 auto; }}
  .wx-tip {{
    display: none;
    background: #EFF6FF;
    border: 1px solid #BFDBFE;
    color: #1E3A8A;
    border-radius: 12px;
    padding: 10px 12px;
    font-size: 12px;
    margin-bottom: 12px;
  }}
  .header {{
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 16px;
    padding: 16px;
    margin-bottom: 12px;
  }}
  .brand {{
    font-size: 11px;
    font-weight: 700;
    color: #1D4ED8;
    letter-spacing: 0.4px;
    margin-bottom: 6px;
  }}
  h1 {{ font-size: 18px; font-weight: 800; color: #0F172A; }}
  .loc {{ font-size: 12px; color: #64748B; margin-top: 2px; }}
  .kpis {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 14px;
  }}
  .kpi {{
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    padding: 10px 8px;
    text-align: center;
  }}
  .kpi-v {{ font-size: 18px; font-weight: 800; font-variant-numeric: tabular-nums; }}
  .kpi-l {{ font-size: 11px; color: #64748B; margin-top: 2px; }}
  .blue {{ color: #1D4ED8; }}
  .red {{ color: #DC2626; }}
  .purple {{ color: #7C3AED; }}
  .actions {{
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 14px;
  }}
  .btn {{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 11px 14px;
    border-radius: 11px;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
  }}
  .btn-primary {{ background: #1D4ED8; color: #FFFFFF; }}
  .btn-secondary {{ background: #FFFFFF; color: #1D4ED8; border-color: #BFDBFE; }}
  .btn-ghost {{ background: #F8FAFC; color: #475569; border-color: #E2E8F0; font-size: 12px; }}
  .card {{
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 14px;
    margin-bottom: 12px;
    overflow: hidden;
  }}
  .card-hd {{
    padding: 11px 14px;
    border-bottom: 1px solid #F1F5F9;
    font-size: 13px;
    font-weight: 700;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }}
  .card-hd span {{ font-size: 11px; font-weight: 500; color: #64748B; }}
  .row {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    border-bottom: 1px solid #F1F5F9;
    text-decoration: none;
    color: inherit;
  }}
  .row:last-child {{ border-bottom: none; }}
  .row-link:active {{ background: #EFF6FF; }}
  .row-main {{ min-width: 0; }}
  .row-title {{ font-size: 13px; font-weight: 600; color: #0F172A; }}
  .row-sub {{ font-size: 11px; color: #64748B; margin-top: 2px; }}
  .tag {{
    flex-shrink: 0;
    padding: 3px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
  }}
  .tag-red {{ background: #FEF2F2; color: #DC2626; }}
  .tag-blue {{ background: #EFF6FF; color: #1D4ED8; }}
  .tag-purple {{ background: #F5F3FF; color: #7C3AED; }}
  .empty {{ padding: 14px; font-size: 12px; color: #94A3B8; text-align: center; }}
  .foot {{
    text-align: center;
    font-size: 11px;
    color: #94A3B8;
    margin-top: 14px;
    word-break: break-all;
  }}
</style>
</head>
<body>
<div class="wrap">
  <div id="wxTip" class="wx-tip">
    <b>微信内提示：</b>微信浏览器默认限制直接唤起外部高德 App 专属路线。你可以直接点击下方任意配套进行<b>高德网页导航</b>，或点右上角 <b>「···」→ 在默认浏览器打开</b> 一键导入高德专属地图。
  </div>

  <div class="header">
    <div class="brand">真途客研 TrueReach · 移动端实勘手卡</div>
    <h1>{name}</h1>
    <div class="loc">{loc}</div>

    <div class="kpis">
      <div class="kpi">
        <div class="kpi-v blue">{net}</div>
        <div class="kpi-l">真实可达分 ({delta_s})</div>
      </div>
      <div class="kpi">
        <div class="kpi-v red">{excluded_cnt} 处</div>
        <div class="kpi-l">剔除假近邻</div>
      </div>
      <div class="kpi">
        <div class="kpi-v purple">{nimby.get('total_deduct', 0)}</div>
        <div class="kpi-l">周边不利因素</div>
      </div>
    </div>

    <div class="actions">
      <a class="btn btn-primary" href="{center_nav}">在高德地图查看本宗地位置并导航</a>
      {'<button type="button" class="btn btn-secondary" onclick="openAmapApp()">一键打开高德 App 导入踏勘路线</button>' if schema_url else ''}
      {'<button type="button" class="btn btn-ghost" id="copyBtn" onclick="copySchema()">复制高德专属踏勘路线链接</button>' if schema_url else ''}
    </div>
  </div>

  <div class="card">
    <div class="card-hd">现场重点核查：受阻假近邻配套 <span>勿按直线距离宣传</span></div>
    {excluded_rows}
  </div>

  {f'<div class="card"><div class="card-hd">周边 550 米不利因素提醒 <span>现场核查噪音与界面</span></div>{nimby_rows}</div>' if nimby_rows else ''}

  <div class="card">
    <div class="card-hd">顺畅直达配套清单 <span>点击即可发起高德导航</span></div>
    {reachable_rows}
  </div>

  <div class="foot">
    数据来源：高德空间智能平台与真实步行路网实测
  </div>
</div>

<script>
  var isWechat = /MicroMessenger/i.test(navigator.userAgent || '');
  if (isWechat) {{
    document.getElementById('wxTip').style.display = 'block';
  }}
  var schemaUrl = '{schema_js}';
  function openAmapApp() {{
    if (!schemaUrl) return;
    if (isWechat) {{
      alert('微信内禁止直接唤起外部 App。请点右上角「···」选择「在默认浏览器中打开」，再点此按钮即可一键导入高德地图！');
      return;
    }}
    window.location.href = schemaUrl;
  }}
  function copySchema() {{
    if (!schemaUrl) return;
    if (navigator.clipboard) {{
      navigator.clipboard.writeText(schemaUrl).then(function() {{
        document.getElementById('copyBtn').innerText = '已复制高德专属路线链接 ✓';
      }});
    }}
  }}
</script>
</body>
</html>
"""
