import { useMemo } from 'react';
import { MapPin, QrCode, Radio } from 'lucide-react';
import type { ParcelDetail } from '../../types';
import { deriveOutreachMapPoints, type MapFocusTarget } from '../L7ParcelMap';
import { EChartBox, HelpTip } from '../ui';

export interface CompeteModuleProps {
  parcel: ParcelDetail;
  onFocusMap: (target: MapFocusTarget) => void;
  onOpenQr: () => void;
}

const OUTREACH_CHANNELS_GZ = [
  {
    channel: '工作日企业拓客',
    badgeBg: 'bg-blue-50 text-[#1D4ED8]',
    target: '琶洲西区总部群 · 腾讯 / 阿里 / 复星',
    note: '8.8 万高购买力上班族（85.6 分），驾车 16 分钟直达',
    budget: '45%',
    lng: 113.346589,
    lat: 23.104645,
  },
  {
    channel: '周末商圈外展',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    target: '海珠万达广场 / 白鹅潭万象城',
    note: '主动避开需绕行 2.5 倍的隔路合生广场，聚焦顺畅可达商圈',
    budget: '35%',
    lng: 113.31495,
    lat: 23.08191,
  },
  {
    channel: '周边社区投放',
    badgeBg: 'bg-violet-50 text-violet-700',
    target: '凤阳 / 赤岗 / 五山 成熟改善小区出入口',
    note: '常住客源排名前三的本地换房家庭集中区',
    budget: '20%',
    lng: 113.3198,
    lat: 23.0928,
  },
];

export function CompeteModule({ parcel, onFocusMap, onOpenQr }: CompeteModuleProps) {
  const comp = parcel.competitor_overlap;

  const compChartOption = useMemo(() => {
    if (!comp?.sales_offices?.length) return null;
    const names = comp.sales_offices.map((s) => s.name.replace(/营销中心|售楼部/g, ''));
    const ppVals = comp.sales_offices.map((s) => s.profile?.purchasing_power_index ?? 0);
    const h6Vals = comp.sales_offices.map((s) => s.profile?.summary_kpis?.house_6w_plus_pct ?? 0);

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        textStyle: { color: '#0F172A', fontSize: 12 },
      },
      legend: {
        top: 0,
        right: 4,
        itemWidth: 10,
        itemHeight: 8,
        textStyle: { fontSize: 11, color: '#64748B' },
        data: ['购买力评分', '现住房价≥6万/㎡(%)'],
      },
      grid: { top: 28, left: 32, right: 14, bottom: 24 },
      xAxis: {
        type: 'category',
        data: names,
        axisLine: { lineStyle: { color: '#E2E8F0' } },
        axisTick: { show: false },
        axisLabel: { fontSize: 11, color: '#334155', fontWeight: 500 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#F1F5F9' } },
        axisLabel: { fontSize: 10, color: '#94A3B8' },
      },
      series: [
        {
          name: '购买力评分',
          type: 'bar',
          barWidth: 18,
          barGap: '55%',
          itemStyle: { color: '#1D4ED8', borderRadius: [5, 5, 0, 0] },
          label: { show: true, position: 'top', fontSize: 10, color: '#1D4ED8', distance: 4 },
          data: ppVals,
        },
        {
          name: '现住房价≥6万/㎡(%)',
          type: 'bar',
          barWidth: 18,
          itemStyle: { color: '#10B981', borderRadius: [5, 5, 0, 0] },
          label: { show: true, position: 'top', formatter: '{c}%', fontSize: 10, color: '#059669', distance: 4 },
          data: h6Vals,
        },
      ],
    };
  }, [comp]);

  const outreachRows = useMemo(() => {
    if (parcel.id === 'gz-zhonghai') return OUTREACH_CHANNELS_GZ;
    const pts = deriveOutreachMapPoints(parcel);
    const topBiz = parcel.clean_profile?.origins?.resident_biz_circles || [];
    const budgets = ['45%', '35%', '20%'];
    const badges = [
      'bg-blue-50 text-[#1D4ED8]',
      'bg-emerald-50 text-emerald-700',
      'bg-violet-50 text-violet-700',
    ];
    return pts.map((pt, i) => ({
      channel: pt.channel,
      badgeBg: badges[i] || badges[0],
      target: pt.name,
      note: topBiz[i]
        ? `顺畅直达节点 · 辐射 ${topBiz[i].name} 商圈（客源占比 ${topBiz[i].pct}%）`
        : '道路顺畅直达的高人流生活与通勤节点',
      budget: budgets[i] || '20%',
      lng: pt.lng,
      lat: pt.lat,
    }));
  }, [parcel]);

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h2 className="text-sm font-semibold text-slate-900">竞品共同看房与线下拓客</h2>
          <HelpTip title="共同看房客户比例是怎么算的？" align="left">
            <p>
              <b>只框独立售楼部：</b>精确框选各楼盘独立营销中心范围（避开施工工地人员干扰），统计近 30 天白天 10:00–19:00 的真实看房人群。
            </p>
            <p>
              <b>去重算共同客户：</b>用两个售楼部各自到访人数相加，再减去合并去重后的总人数，算出两边都去过的真实共同看房客户。
            </p>
          </HelpTip>
        </div>

        <button
          type="button"
          onClick={onOpenQr}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8]"
        >
          <QrCode className="h-3.5 w-3.5" />
          手机实勘码
        </button>
      </div>

      {/* 3-Sales-Office Duel Cards */}
      {comp && comp.pairs?.length > 0 ? (
        <>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800">独立售楼部共同看房客户对比</span>
              <span className="text-[11px] text-slate-500">近 30 天营业时段</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {comp.pairs.map((pair, idx) => {
                const isDirect = idx === 0;
                const barW = Math.min(100, Math.max(8, pair.overlap_rate_pct * 4));
                return (
                  <div
                    key={pair.pair_id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-slate-800">
                        本案 ↔ {pair.target_name.replace(/营销中心|售楼部/g, '')}
                      </span>
                      <span
                        className={
                          isDirect
                            ? 'shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700'
                            : 'shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700'
                        }
                      >
                        {pair.relation}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between">
                      <span
                        className={
                          isDirect
                            ? 'tabular-nums text-2xl font-bold text-rose-600'
                            : 'tabular-nums text-2xl font-bold text-emerald-700'
                        }
                      >
                        {pair.overlap_rate_pct}%
                      </span>
                      <span className="tabular-nums text-xs font-medium text-slate-600">
                        共同看房 <b className="text-slate-900">{pair.shared_devices.toLocaleString()}</b> 人
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={isDirect ? 'h-full rounded-full bg-rose-500' : 'h-full rounded-full bg-emerald-500'}
                        style={{ width: `${barW}%` }}
                      />
                    </div>

                    <div className="tabular-nums mt-2 flex items-center justify-between text-[11px] text-slate-500">
                      <span>竞品到访 {pair.comp_devices.toLocaleString()}</span>
                      <span>两盘去重 {pair.merged_dedup_devices.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {compChartOption ? (
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="mb-1 text-xs font-semibold text-slate-800">三个售楼部看房客群购买力对比</div>
              <EChartBox option={compChartOption} height={170} />
            </div>
          ) : null}

          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-[11px] text-slate-500">
                <tr>
                  <th className="px-3 py-2 font-medium">独立售楼部（点击定位）</th>
                  <th className="px-2 py-2 text-right font-medium">30天看房量</th>
                  <th className="px-2 py-2 text-right font-medium">购买力</th>
                  <th className="px-2 py-2 text-right font-medium">≥6万房价客</th>
                  <th className="px-3 py-2 text-right font-medium">跨区首源</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comp.sales_offices.map((so) => {
                  const topOut =
                    (so.profile?.origins?.resident_districts || []).find((d) => !d.name.includes('海珠')) ||
                    so.profile?.origins?.resident_districts?.[0];
                  return (
                    <tr
                      key={so.id}
                      onClick={() =>
                        onFocusMap({
                          lng: so.lng,
                          lat: so.lat,
                          title: so.name,
                          subtitle: `${so.role} · 近30天到访 ${so.devices.toLocaleString()} 人 · 购买力评分 ${so.profile?.purchasing_power_index}`,
                          zoom: 14.2,
                        })
                      }
                      className="cursor-pointer transition hover:bg-blue-50/40"
                    >
                      <td className="px-3 py-2 font-medium text-slate-800">
                        {so.name.replace(/营销中心|售楼部/g, '')}
                      </td>
                      <td className="tabular-nums px-2 py-2 text-right text-slate-600">
                        {so.devices.toLocaleString()}
                      </td>
                      <td className="tabular-nums px-2 py-2 text-right font-semibold text-[#1D4ED8]">
                        {so.profile?.purchasing_power_index ?? '—'}
                      </td>
                      <td className="tabular-nums px-2 py-2 text-right text-slate-600">
                        {so.profile?.summary_kpis?.house_6w_plus_pct ?? 0}%
                      </td>
                      <td className="tabular-nums px-3 py-2 text-right text-slate-600">
                        {topOut ? `${topOut.name.replace('区', '')} ${topOut.pct}%` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-semibold text-slate-800">
            <Radio className="h-4 w-4 text-blue-600" />
            已为您筛选本宗地周边真实顺畅可达的线下拓客点位
          </div>
          <p className="mt-1 leading-relaxed text-slate-500">
            下方点位已自动排除隔河、隔快速路护栏的假近邻商场；如需体验「多楼盘独立售楼部共同看房重叠率」完整对决，可切换顶部至「广州 → 海珠区 → 中海大境」。
          </p>
        </div>
      )}

      {/* 3-Channel Outreach Action Table */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800">推荐线下拓客点位与预算分配（点击在地图查看）</span>
          <span className="text-[11px] text-emerald-700">绿色圆点已标在地图上</span>
        </div>
        {outreachRows.length > 0 ? (
          <div className="space-y-2">
            {outreachRows.map((row) => (
              <button
                key={`${row.channel}-${row.target}`}
                type="button"
                onClick={() =>
                  onFocusMap({
                    lng: row.lng,
                    lat: row.lat,
                    title: `${row.channel} · ${row.target}`,
                    subtitle: `${row.note}（建议拓客预算占比 ${row.budget}）`,
                    zoom: 14.6,
                  })
                }
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/50 px-3 py-2.5 text-left transition hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${row.badgeBg}`}>
                      {row.channel}
                    </span>
                    <span className="truncate text-xs font-semibold text-slate-800">{row.target}</span>
                  </div>
                  <div className="mt-1 truncate text-xs text-slate-500">{row.note}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                  <span className="tabular-nums">{row.budget}</span>
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-4 text-center text-xs text-slate-500">当前位置周边暂无大型商场或地铁枢纽</div>
        )}
      </div>
    </div>
  );
}
