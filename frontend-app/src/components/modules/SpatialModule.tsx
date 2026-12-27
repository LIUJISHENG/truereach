import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Building2, CheckCircle2, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import type { ParcelDetail, SymbiosisScores } from '../../types';
import type { MapFocusTarget } from '../L7ParcelMap';
import { cn, EChartBox, HelpTip } from '../ui';

const CAT_LABELS: Record<string, string> = {
  transit: '地铁公交',
  commerce: '商场购物',
  education: '中小学校',
  medical: '综合医院',
  park: '公园绿地',
};

const SCENARIO_PRESETS: Array<{ id: string; label: string; weights: Record<string, number> }> = [
  { id: 'residential', label: '住宅拿地', weights: { transit: 28, commerce: 25, education: 22, medical: 15, park: 10 } },
  { id: 'commercial', label: '商业选址', weights: { transit: 35, commerce: 35, education: 5, medical: 10, park: 15 } },
  { id: 'senior', label: '适老康养', weights: { transit: 15, commerce: 15, education: 5, medical: 40, park: 25 } },
  { id: 'life15', label: '15分钟生活圈', weights: { transit: 20, commerce: 20, education: 20, medical: 20, park: 20 } },
];

export interface SpatialModuleProps {
  parcel: ParcelDetail;
  scores: SymbiosisScores;
  weights: Record<string, number>;
  onChangeWeights: (next: Record<string, number>) => void;
  onFocusMap: (target: MapFocusTarget) => void;
}

export function SpatialModule({
  parcel,
  scores,
  weights,
  onChangeWeights,
  onFocusMap,
}: SpatialModuleProps) {
  const [weightOpen, setWeightOpen] = useState(false);
  const [activePreset, setActivePreset] = useState('residential');
  const [listTab, setListTab] = useState<'all' | 'excluded' | 'nimby' | 'clean'>('all');
  const weightPopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!weightOpen) return;
    const onDown = (e: MouseEvent) => {
      if (weightPopRef.current && !weightPopRef.current.contains(e.target as Node)) setWeightOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [weightOpen]);

  const nimby = parcel.nimby_audit;
  const cbds = parcel.cbd_commutes ?? [];
  const grid = parcel.grid_100m_vitality;

  const barOption = useMemo(() => {
    const keys = ['transit', 'commerce', 'education', 'medical', 'park'];
    const labels = keys.map((k) => CAT_LABELS[k]);
    const cats = scores.categories ?? {};
    const naiveData = keys.map((k) => Number((cats[k]?.naive_score ?? 0).toFixed(1)));
    const netData = keys.map((k) => Number((cats[k]?.net_score ?? 0).toFixed(1)));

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
        data: ['传统直线画圆', '真实步行可达'],
      },
      grid: { top: 26, left: 66, right: 34, bottom: 16 },
      xAxis: {
        type: 'value',
        max: 100,
        splitLine: { lineStyle: { color: '#F1F5F9' } },
        axisLabel: { fontSize: 10, color: '#94A3B8' },
      },
      yAxis: {
        type: 'category',
        data: labels,
        inverse: true,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { fontSize: 12, color: '#334155', fontWeight: 500 },
      },
      series: [
        {
          name: '传统直线画圆',
          type: 'bar',
          barGap: '24%',
          barWidth: 7,
          itemStyle: { color: '#CBD5E1', borderRadius: [0, 4, 4, 0] },
          data: naiveData,
        },
        {
          name: '真实步行可达',
          type: 'bar',
          barWidth: 7,
          itemStyle: { color: '#1D4ED8', borderRadius: [0, 4, 4, 0] },
          label: { show: true, position: 'right', fontSize: 11, color: '#1D4ED8', distance: 4 },
          data: netData,
        },
      ],
    };
  }, [scores]);

  const excludedPois = useMemo(
    () => (parcel.pois || []).filter((p) => p.audit?.status === 'excluded_barrier'),
    [parcel.pois],
  );
  const cleanPois = useMemo(
    () => (parcel.pois || []).filter((p) => p.audit?.status !== 'excluded_barrier'),
    [parcel.pois],
  );
  const displayedPois = listTab === 'excluded' ? excludedPois : listTab === 'clean' ? cleanPois : parcel.pois || [];

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h2 className="text-sm font-semibold text-slate-900">周边配套与通勤体检</h2>
          <HelpTip title="真实可达评分怎么算？" align="left">
            <p>
              <b>按小区边界测距：</b>从小区实际围墙最近出口出发，避免大盘中心点带来的数百米偏差。
            </p>
            <p>
              <b>自动剔除假近邻：</b>逐一规划真实步行路线——凡是隔江需坐轮渡、被快速路护栏或封闭大院隔断导致绕路超 2 倍以上的设施，自动从评分中剔除。
            </p>
            <p>
              <b>不利因素扫描：</b>自动排查小区边界外 550 米内的加油站、变电站、垃圾站与高架桥噪音。
            </p>
          </HelpTip>
        </div>

        {/* Weight Popover Trigger */}
        <div ref={weightPopRef} className="relative">
          <button
            type="button"
            onClick={() => setWeightOpen((v) => !v)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition',
              weightOpen
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
            )}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            评分权重
          </button>

          {weightOpen ? (
            <div className="absolute top-9 right-0 z-40 w-72 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900">切换评估视角与配套权重</span>
                <button
                  type="button"
                  onClick={() => setWeightOpen(false)}
                  className="rounded p-0.5 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mb-3 grid grid-cols-2 gap-1.5">
                {SCENARIO_PRESETS.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => {
                      setActivePreset(pr.id);
                      onChangeWeights(pr.weights);
                    }}
                    className={cn(
                      'rounded-lg border px-2 py-1.5 text-xs font-medium transition',
                      activePreset === pr.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50',
                    )}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
              <div className="space-y-2.5">
                {Object.keys(CAT_LABELS).map((k) => (
                  <div key={k} className="flex items-center gap-2 text-xs">
                    <span className="w-16 shrink-0 text-slate-600">{CAT_LABELS[k]}</span>
                    <input
                      type="range"
                      min={0}
                      max={50}
                      value={weights[k] ?? 20}
                      onChange={(e) => {
                        setActivePreset('custom');
                        onChangeWeights({ ...weights, [k]: Number(e.target.value) });
                      }}
                      className="h-1.5 flex-1 accent-[#1D4ED8]"
                    />
                    <span className="tabular-nums w-8 text-right font-medium text-slate-800">
                      {weights[k] ?? 0}%
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setActivePreset('residential');
                  onChangeWeights(SCENARIO_PRESETS[0].weights);
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" />
                恢复住宅默认权重
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* 3 Core KPI Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
          <div className="text-xs font-medium text-slate-500">真实可达评分</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="tabular-nums text-2xl font-bold text-[#1D4ED8]">
              {scores.truereach_net_score.toFixed(1)}
            </span>
            <span className="tabular-nums text-xs font-semibold text-rose-600">
              {(scores.truereach_net_score - scores.naive_circle_score).toFixed(1)}
            </span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500">
            传统画圆 {scores.naive_circle_score.toFixed(1)} 分
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
          <div className="text-xs font-medium text-slate-500">剔除假近邻配套</div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="tabular-nums text-2xl font-bold text-rose-600">
              {scores.excluded_total}
            </span>
            <span className="text-xs text-slate-500">处</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500">
            需过天桥/地道 {scores.friction_total} 处
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
          <div className="text-xs font-medium text-slate-500">周边不利因素</div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="tabular-nums text-2xl font-bold text-violet-700">
              {nimby ? nimby.total_deduct.toFixed(1) : '0.0'}
            </span>
            <span className="text-xs text-slate-500">分</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500">
            550米内检出 {nimby?.count ?? 0} 处
          </div>
        </div>
      </div>

      {/* 5-Dim Dual Horizontal Bar Chart */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-3">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800">五类生活配套评分对比</span>
          <span className="text-[11px] text-slate-500">满分 100 分</span>
        </div>
        <EChartBox option={barOption} height={175} />
      </div>

      {/* Door-to-Door Commute Compact Table */}
      {cbds.length > 0 ? (
        <div className="rounded-xl border border-slate-200/80 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800">核心商圈与办公区通勤时间</span>
            <span className="text-[11px] text-slate-500">点击在地图查看位置</span>
          </div>
          <div className="divide-y divide-slate-100">
            {cbds.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  onFocusMap({
                    lng: c.lng,
                    lat: c.lat,
                    title: c.name,
                    subtitle: `驾车约 ${c.drive_min} 分钟（${c.drive_km}公里）· 地铁公交约 ${c.transit_min} 分钟`,
                    zoom: 13.8,
                  })
                }
                className="flex w-full items-center justify-between py-1.5 text-left text-xs transition hover:bg-slate-50"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <Building2 className="h-3.5 w-3.5 text-blue-600" />
                  {c.name}
                </span>
                <span className="tabular-nums flex items-center gap-3 text-slate-600">
                  <span>驾车 <b className="text-slate-900">{c.drive_min}分</b></span>
                  <span className="text-slate-300">|</span>
                  <span>公交 <b className="text-[#1D4ED8]">{c.transit_min}分</b></span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Neighborhood Day/Night Vitality Strip */}
      {grid ? (
        <div className="rounded-xl border border-slate-200/80 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold text-slate-800">片区昼夜人气与职住平衡</span>
              <HelpTip title="如何判断片区是不是“睡城”？">
                <p>统计周边 {grid.grid_count} 个百米街区网格的昼夜人群活跃度。</p>
                <p>居住人气与办公人气接近 1:1，且周末与工作日客流比接近 1.0 倍，说明白天办公、晚上居住都有充足人气，不是白天唱空城的远郊睡城。</p>
              </HelpTip>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              {grid.verdict}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="rounded-lg bg-slate-50 py-1.5">
              <div className="tabular-nums text-sm font-bold text-slate-900">{grid.grid_count}</div>
              <div className="text-[11px] text-slate-500">监测街区格</div>
            </div>
            <div className="rounded-lg bg-slate-50 py-1.5">
              <div className="tabular-nums text-sm font-bold text-[#1D4ED8]">{grid.resident_ratio_pct}%</div>
              <div className="text-[11px] text-slate-500">居住人气</div>
            </div>
            <div className="rounded-lg bg-slate-50 py-1.5">
              <div className="tabular-nums text-sm font-bold text-slate-900">{grid.work_ratio_pct}%</div>
              <div className="text-[11px] text-slate-500">办公人气</div>
            </div>
            <div className="rounded-lg bg-slate-50 py-1.5">
              <div className="tabular-nums text-sm font-bold text-emerald-700">{grid.weekend_vs_weekday_ratio}×</div>
              <div className="text-[11px] text-slate-500">周末/工作日</div>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>工作日高峰 <b className="text-slate-700">{grid.weekday_peak}</b></span>
            <span>周末高峰 <b className="text-slate-700">{grid.weekend_peak}</b></span>
          </div>
        </div>
      ) : null}

      {/* POI & NIMBY Plain-Language Audit List */}
      <div className="rounded-xl border border-slate-200/80 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: 'all' as const, label: `全部 (${parcel.pois?.length ?? 0})` },
              { id: 'excluded' as const, label: `受阻剔除 (${excludedPois.length})` },
              { id: 'nimby' as const, label: `不利因素 (${nimby?.count ?? 0})` },
              { id: 'clean' as const, label: `顺畅直达 (${cleanPois.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setListTab(t.id)}
                className={cn(
                  'rounded-md px-2 py-1 text-xs font-medium transition',
                  listTab === t.id
                    ? 'bg-blue-50 text-[#1D4ED8]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {listTab === 'nimby' ? (
            nimby && nimby.items.length > 0 ? (
              nimby.items.map((item) => (
                <button
                  key={`${item.name}-${item.boundary_dist_m}`}
                  type="button"
                  onClick={() =>
                    onFocusMap({
                      lng: item.lng,
                      lat: item.lat,
                      title: `周边不利因素 · ${item.name}`,
                      subtitle: `${item.category} · 距小区边界 ${item.boundary_dist_m}米 · ${item.severity}影响（${item.deduct}分）`,
                      zoom: 16.0,
                    })
                  }
                  className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs transition hover:bg-violet-50/40"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-violet-600" />
                    <span className="truncate font-medium text-slate-800">{item.name}</span>
                    <span className="shrink-0 rounded bg-violet-50 px-1.5 py-0.5 text-[11px] text-violet-700">
                      {item.category}
                    </span>
                  </div>
                  <div className="tabular-nums flex shrink-0 items-center gap-2 text-xs">
                    <span className="text-slate-500">距边界 {item.boundary_dist_m}米</span>
                    <span className="font-semibold text-violet-700">{item.deduct}分</span>
                  </div>
                </button>
              ))
            ) : (
              <div className="py-5 text-center text-xs text-slate-500">小区边界 550 米内未检出加油站、变电站或垃圾站等不利因素</div>
            )
          ) : (
            displayedPois.map((p) => {
              const isEx = p.audit?.status === 'excluded_barrier';
              const isFr = p.audit?.status === 'reachable_friction';
              const isFerry = Boolean(
                p.audit?.barrier_type?.includes('轮渡') ||
                p.audit?.walk_types?.some((w) => w.code === '30'),
              );
              return (
                <button
                  key={`${p.name}-${p.lng}`}
                  type="button"
                  onClick={() =>
                    onFocusMap({
                      lng: p.lng,
                      lat: p.lat,
                      title: p.name,
                      subtitle: `${p.audit?.barrier_type || '顺畅直达'} · 直线 ${p.straight_m}米 → 实际步行 ${p.walk_m}米（约 ${p.walk_min} 分钟）`,
                      poi: p,
                      zoom: 15.5,
                    })
                  }
                  className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    {isEx ? (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-rose-600" />
                    ) : isFr ? (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                    )}
                    <span className="truncate font-medium text-slate-800" title={p.name}>
                      {p.name}
                    </span>
                    {isEx ? (
                      <span className="shrink-0 rounded bg-rose-50 px-1.5 py-0.5 text-[11px] font-medium text-rose-700">
                        {isFerry ? '隔江需乘轮渡' : `绕行 ${Number(p.audit.prd).toFixed(1)}倍`}
                      </span>
                    ) : isFr ? (
                      <span className="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-700">
                        需过天桥/地道
                      </span>
                    ) : null}
                  </div>
                  <div className="tabular-nums flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                    <span>直线{p.straight_m}m</span>
                    <span className="text-slate-300">→</span>
                    <span className={cn('font-semibold', isEx ? 'text-rose-600' : 'text-slate-800')}>
                      步行{p.walk_m}m
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
