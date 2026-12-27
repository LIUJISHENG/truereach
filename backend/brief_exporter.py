"""Consulting-grade Word (.docx) Executive Investment Brief Generator for TrueReach 2.0.

Triggered from Module 4 (`立项报告 -> 下载 Word (.docx)`), producing a clean, boardroom-ready
document with zero raw markdown tokens, structured tables, and full AMap/Qianyu empirical evidence.
"""
from __future__ import annotations

import io
import re
import time
from pathlib import Path
from typing import Any

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Cm, Pt, RGBColor

from backend.crowd_denoiser import derive_c2m_and_funnel

NAVY = RGBColor(15, 23, 42)
COBALT = RGBColor(29, 78, 216)
MUTED = RGBColor(100, 116, 139)
DANGER = RGBColor(220, 38, 38)


def _set_cell_bg(cell: Any, hex_color: str) -> None:
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def _set_cell_margins(cell: Any, top: int = 80, bottom: int = 80, left: int = 120, right: int = 120) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tc_mar.append(node)
    tc_pr.append(tc_mar)


def _style_run(run: Any, size: float = 10.0, bold: bool = False, color: RGBColor = NAVY) -> None:
    run.font.name = "PingFang SC"
    run.font.size = Pt(size)
    run.bold = bold
    run.font.color.rgb = color
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:eastAsia"), "PingFang SC")


def _add_section_heading(doc: Document, num: str, title: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    r1 = p.add_run(f"{num}  ")
    _style_run(r1, size=13, bold=True, color=COBALT)
    r2 = p.add_run(title)
    _style_run(r2, size=13, bold=True, color=NAVY)


def _add_styled_table(
    doc: Document,
    headers: list[str],
    rows: list[list[str]],
    col_widths_cm: list[float] | None = None,
) -> None:
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    # Clean horizontal borders only
    tbl_pr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
        '<w:bottom w:val="single" w:sz="8" w:space="0" w:color="1D4ED8"/>'
        '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>'
        '<w:left w:val="none"/><w:right w:val="none"/><w:insideV w:val="none"/>'
        "</w:tblBorders>"
    )
    tbl_pr.append(borders)

    for idx, h in enumerate(headers):
        cell = table.rows[0].cells[idx]
        if col_widths_cm:
            cell.width = Cm(col_widths_cm[idx])
        _set_cell_bg(cell, "EFF6FF")
        _set_cell_margins(cell, 90, 90, 110, 110)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        _style_run(r, size=9.5, bold=True, color=COBALT)

    for r_idx, row_vals in enumerate(rows):
        row = table.rows[r_idx + 1]
        bg = "F8FAFC" if r_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate(row_vals):
            cell = row.cells[c_idx]
            if col_widths_cm:
                cell.width = Cm(col_widths_cm[c_idx])
            _set_cell_bg(cell, bg)
            _set_cell_margins(cell, 75, 75, 110, 110)
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(str(val))
            _style_run(r, size=9.0, bold=(c_idx == 0), color=NAVY)


def _strip_md(text: str) -> str:
    s = re.sub(r"[`*_#>]", "", text)
    return s.strip()


def generate_investment_brief_docx(parcel: dict[str, Any], ai_markdown: str = "") -> bytes:
    """Build a crisp, boardroom-ready Word (.docx) investment committee brief."""
    doc = Document()
    for sec in doc.sections:
        sec.top_margin = Cm(2.0)
        sec.bottom_margin = Cm(2.0)
        sec.left_margin = Cm(2.0)
        sec.right_margin = Cm(2.0)

    scores = parcel.get("scores") or {}
    prof = parcel.get("clean_profile") or {}
    kpis = prof.get("summary_kpis") or {}
    nimby = parcel.get("nimby_audit") or {}
    cbds = parcel.get("cbd_commutes") or []
    comp = parcel.get("competitor_overlap") or {}
    pazhou = parcel.get("pazhou_office_profile") or {}
    derived = derive_c2m_and_funnel(prof)

    # Header Banner with official TrueReach inline logo
    logo_path = Path(__file__).resolve().parent / "assets" / "TrueReach-inline.png"
    if logo_path.exists():
        p_logo = doc.add_paragraph()
        p_logo.paragraph_format.space_after = Pt(4)
        p_logo.add_run().add_picture(str(logo_path), height=Cm(0.75))

    p_kicker = doc.add_paragraph()
    p_kicker.paragraph_format.space_after = Pt(2)
    rk = p_kicker.add_run("投委会空间客研立项简报 · 高德千舆与路网阻隔实测")
    _style_run(rk, size=9.5, bold=True, color=COBALT)

    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_after = Pt(4)
    rt = p_title.add_run(f"{parcel.get('name', '目标宗地')} 空间体检与客群定位内参")
    _style_run(rt, size=18, bold=True, color=NAVY)

    p_meta = doc.add_paragraph()
    p_meta.paragraph_format.space_after = Pt(12)
    area_w = round(float((parcel.get("aoi") or {}).get("area_sqm", 0) or 0) / 10000.0, 2)
    rm = p_meta.add_run(
        f"位置：{parcel.get('city', '')} · {parcel.get('district', '')} · {parcel.get('plate', '')}  |  "
        f"小区用地面积：{area_w} 万㎡  |  生成时间：{time.strftime('%Y-%m-%d %H:%M')}"
    )
    _style_run(rm, size=9.0, color=MUTED)

    # Executive Summary Strip Table
    pp_val = prof.get("purchasing_power_index", "—")
    tier_rec = prof.get("recommended_product_tier", "待提取客群画像")
    _add_styled_table(
        doc,
        ["传统直线画圆分", "真实步行可达分", "虚高水分差值", "周边不利因素", "客群购买力评分"],
        [[
            f"{scores.get('naive_circle_score', '—')}",
            f"{scores.get('truereach_net_score', '—')}",
            f"{scores.get('illusion_gap', '—')}（剔除 {scores.get('excluded_total', 0)} 处）",
            f"{nimby.get('total_deduct', 0)}（{nimby.get('count', 0)} 处）",
            f"{pp_val} · {tier_rec[:10]}",
        ]],
        [3.1, 3.1, 3.6, 3.2, 4.0],
    )

    # Section 1: Spatial Barrier & NIMBY Audit
    _add_section_heading(doc, "01", "周边配套与通勤体检：剔除假近邻、不利因素与核心区通勤")
    pois = parcel.get("pois") or []
    excluded = [p for p in pois if (p.get("audit") or {}).get("status") == "excluded_barrier"]
    if excluded:
        _add_styled_table(
            doc,
            ["受阻剔除配套名称", "类别", "直线距离", "实际步行", "受阻原因与绕行倍数"],
            [
                [
                    p["name"],
                    p["category"],
                    f"{p['straight_m']} 米",
                    f"{p['walk_m']} 米 ({p['walk_min']}分)",
                    f"绕行 {p['audit']['prd']} 倍 · {p['audit']['barrier_type']}",
                ]
                for p in excluded
            ],
            [4.5, 1.8, 2.0, 2.6, 6.1],
        )
    else:
        p = doc.add_paragraph()
        _style_run(p.add_run("当前宗地 15 分钟步行圈未检出跨江/严重绕行伪近邻配套。"), size=9.5, color=MUTED)

    if nimby.get("items"):
        p_sub = doc.add_paragraph()
        p_sub.paragraph_format.space_before = Pt(8)
        p_sub.paragraph_format.space_after = Pt(4)
        _style_run(p_sub.add_run("红线 550m 负向邻避设施扫描明细："), size=10, bold=True, color=NAVY)
        _add_styled_table(
            doc,
            ["邻避源名称", "设施类型", "距红线距离", "影响等级", "建议扣分"],
            [
                [x["name"], x["category"], f"{x['boundary_dist_m']} m", x["severity"], f"{x['deduct']}"]
                for x in nimby["items"]
            ],
            [5.8, 3.4, 2.6, 2.4, 2.8],
        )

    if cbds:
        p_sub2 = doc.add_paragraph()
        p_sub2.paragraph_format.space_before = Pt(8)
        p_sub2.paragraph_format.space_after = Pt(4)
        _style_run(p_sub2.add_run("城市三大核心就业 CBD 门到门通勤实测："), size=10, bold=True, color=NAVY)
        _add_styled_table(
            doc,
            ["目标就业 CBD", "高德驾车距离", "驾车耗时", "公共交通门到门耗时"],
            [[c["name"], f"{c['drive_km']} km", f"{c['drive_min']} 分钟", f"{c['transit_min']} 分钟"] for c in cbds],
            [5.8, 3.6, 3.6, 4.0],
        )

    # Section 2: Net Portrait & Replacement Funnel
    _add_section_heading(doc, "02", "周边常住客群画像、过路车流剔除与主力户型建议")
    if prof:
        raw_p = parcel.get("raw_circle_500m_profile")
        if raw_p:
            p_dn = doc.add_paragraph()
            p_dn.paragraph_format.space_after = Pt(6)
            raw_dev = raw_p.get("total_devices", 0)
            clean_dev = prof.get("total_devices", 0)
            raw_noise = (raw_p.get("noise_diagnostics") or {}).get("transit_driver_noise_pct", 0)
            clean_noise = (prof.get("noise_diagnostics") or {}).get("transit_driver_noise_pct", 0)
            _style_run(
                p_dn.add_run(
                    f"【精准边界提纯实证】传统 500 米画圆统计到 {raw_dev:,} 人，混入 {raw_noise}% 的主干道过路出租车与货车司机；"
                    f"改按小区实际边界统计后提纯至 {clean_dev:,} 名真实相关人群（司机占比降至 {clean_noise}%），"
                    f"常住房价 ≥4万/㎡ 占 {kpis.get('house_4w_plus_pct', 0)}%，≥6万/㎡ 占 {kpis.get('house_6w_plus_pct', 0)}%，"
                    f"已婚 {kpis.get('married_pct', 0)}%、有孩家庭 {kpis.get('has_child_pct', 0)}%。"
                ),
                size=9.5,
                color=NAVY,
            )

        _add_styled_table(
            doc,
            ["转化漏斗层级", "占比", "千舆实测依据"],
            [[f["stage"], f"{f['pct']}%", f["desc"]] for f in derived["funnel"]],
            [5.0, 2.5, 9.5],
        )

        if pazhou and pazhou.get("total_devices"):
            pk = pazhou.get("summary_kpis") or {}
            p_pz = doc.add_paragraph()
            p_pz.paragraph_format.space_before = Pt(8)
            _style_run(
                p_pz.add_run(
                    f"【琶洲西区总部白领通勤走廊实测】工作日 10:00–17:00 聚合腾讯/阿里/环球梦/复星/粤传媒 5 栋总部写字楼，"
                    f"共识别 {pazhou['total_devices']:,} 名去重白领设备，购买力指数 {pazhou.get('purchasing_power_index')}，"
                    f"常住 ≥4万/㎡ 占 {pk.get('house_4w_plus_pct', 0)}%，硕博占比 {pk.get('master_phd_pct', 0)}%。"
                ),
                size=9.5,
                color=NAVY,
            )

    # Section 3: Competitor Overlap & Outreach
    if comp and comp.get("pairs"):
        _add_section_heading(doc, "03", "竞品独立售楼部真实重叠率与外拓截流策略")
        _add_styled_table(
            doc,
            ["独立售楼部对标", "关系定位", "30天来访样本", "合并去重", "共同看房重叠人数", "重合率"],
            [
                [
                    pair["target_name"],
                    pair["relation"],
                    f"{pair['comp_devices']:,}",
                    f"{pair['merged_dedup_devices']:,}",
                    f"{pair['shared_devices']:,}",
                    f"{pair['overlap_rate_pct']}%",
                ]
                for pair in comp["pairs"]
            ],
            [4.4, 2.6, 2.5, 2.5, 2.8, 2.2],
        )

    # Section 4: AI Verdict & Recommended Product Mix
    _add_section_heading(doc, "04", "主力户型建议与 AI 投委会客研四问内参")
    if derived["unit_mix"]:
        mix_str = "  |  ".join(f"{u['label']}：{u['pct']}%" for u in derived["unit_mix"])
        p_mix = doc.add_paragraph()
        p_mix.paragraph_format.space_after = Pt(6)
        _style_run(p_mix.add_run(f"建议主力户型配比：{mix_str}"), size=10, bold=True, color=COBALT)

    if ai_markdown.strip():
        for raw_line in ai_markdown.splitlines():
            clean = _strip_md(raw_line)
            if not clean:
                continue
            p = doc.add_paragraph()
            p.paragraph_format.space_after = Pt(4)
            is_h = raw_line.lstrip().startswith("#") or clean.startswith(("一问", "二问", "三问", "四问", "1.", "2.", "3.", "4."))
            _style_run(p.add_run(clean), size=10.0 if is_h else 9.5, bold=is_h, color=COBALT if is_h else NAVY)
    else:
        p = doc.add_paragraph()
        _style_run(
            p.add_run("提示：可在工作台「4 立项报告」页点击『生成 AI 客研四问诊断』后再导出，将自动附带流式研判全文。"),
            size=9.5,
            color=MUTED,
        )

    # Footer disclosure
    p_foot = doc.add_paragraph()
    p_foot.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_foot.paragraph_format.space_before = Pt(14)
    _style_run(
        p_foot.add_run(
            "数据边界与合规声明：本报告全部路网距离、walk_type 阻隔、AOI 电子围栏、等时圈及 69 维画像均实时来自高德开放平台与高德千舆空间智能开放平台，"
            "不含任何第三方黑盒数据或未公开规划兑现假设。LBS 客群反映空间常驻与到访基数，最终去化需结合总价门槛与推盘节奏复核。"
        ),
        size=8.0,
        color=MUTED,
    )

    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()
