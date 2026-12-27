import { useMemo, useState } from 'react';
import { ArrowRight, KeyRound, Loader2, Sparkles, Users } from 'lucide-react';
import type { ParcelDetail, QianyuProfile } from '../../types';
import { cn, EChartBox, HelpTip } from '../ui';

export interface CrowdModuleProps {
  parcel: ParcelDetail;
  onSetOdArcs: (enabled: boolean) => void;
  onFetchLiveProfile: () => Promise<void>;
  loadingLiveProfile: boolean;
  liveProfileError: string | null;
  onOpenKeyModal: () => void;
}

function buildFamilyBudgetMatrix(prof: QianyuProfile) {
  const hp = prof.distributions?.house_price_tier || {};
  const ca = prof.distributions?.child_age || {};
  const kpis = prof.summary_kpis;

  const h4_6 = hp['40000-59999元/㎡'] ?? 0;
  const h6p = kpis.house_6w_plus_pct ?? 0;
  const h4p = kpis.house_4w_plus_pct ?? 0;
  const hasChild = kpis.has_child_pct || 0;

  const young = hasChild > 0 ? Math.max(12, Number((100 - hasChild).toFixed(1))) : 28;
  const schoolRaw = (ca['0-3岁'] ?? 0) + (ca['4-6岁'] ?? 0) + (ca['7-12岁'] ?? 0);
  const teenRaw = ca['13-18岁'] ?? 0;
  const school =
    schoolRaw + teenRaw > 0
      ? Number((hasChild * (schoolRaw / (schoolRaw + teenRaw))).toFixed(1))
      : Number((hasChild > 0 ? hasChild * 0.62 : 44).toFixed(1));
  const teen = Number(Math.max(8, 100 - young - school).toFixed(1));

  const bLow = Math.max(15, 100 - h4p);
  const bMid = Math.max(18, h4_6);
  const bHigh = Math.max(8, h6p + kpis.asset_top2_pct * 0.5);
  const bSum = bLow + bMid + bHigh;
  const w = [bLow / bSum, bMid / bSum, bHigh / bSum];

  return [
    { stage: '单身/二人', vals: w.map((x) => Number((young * x).toFixed(1))) },
    { stage: '学龄三口', vals: w.map((x) => Number((school * x).toFixed(1))) },
    { stage: '多代同堂', vals: w.map((x) => Number((teen * x).toFixed(1))) },
  ];
}

export function CrowdModule({
  parcel,
  onSetOdArcs,
  onFetchLiveProfile,
  loadingLiveProfile,
  liveProfileError,
  onOpenKeyModal,
}: CrowdModuleProps) {
  const [subTab, setSubTab] = useState<'owners' | 'corridor' | 'luxury'>('owners');
  const [ownerLens, setOwnerLens] = useState<'aoi' | 'night'>('aoi');

  const prof = parcel.clean_profile;
  const raw500 = parcel.raw_circle_500m_profile;
  const nightProf = parcel.night_residents_profile;
  const pazhou = parcel.pazhou_office_profile;

  const activeOwnerProf = ownerLens === 'night' && nightProf ? nightProf : prof;

  const originOption = useMemo(() => {
    const p = activeOwnerProf;
    if (!p) return null;
    const items = (p.origins?.resident_biz_circles || []).slice(0, 7);
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: any) => `${params[0]?.name}：<b>${params[0]?.value}%</b>`,
      },
      grid: { top: 8, left: 62, right: 38, bottom: 8 },
      xAxis: { type: 'value', show: false },
      yAxis: {
        type: 'category',
        inverse: true,
        data: items.map((x) => x.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { fontSize: 12, color: '#334155' },
      },
      series: [
        {
          type: 'bar',
          barWidth: 10,
          data: items.map((x, idx) => ({
            value: x.pct,
            itemStyle: { color: idx < 2 ? '#1D4ED8' : '#93C5FD', borderRadius: [0, 5, 5, 0] },
          })),
          label: { show: true, position: 'right', formatter: '{c}%', fontSize: 11, color: '#475569' },
        },
      ],
    };
  }, [activeOwnerProf]);

  const commuteOption = useMemo(() => {
    const dist = pazhou?.distributions?.commute_distance || prof?.distributions?.commute_distance || {};
    const order = ['3公里以内', '3-5公里', '5-10公里', '10-20公里', '20公里以上'];
    const labels = ['3公里内', '3–5公里', '5–10公里', '10–20公里', '20公里+'];
    const vals = order.map((k) => dist[k] ?? 0);
    return {
      tooltip: { trigger: 'axis', formatter: (p: any) => `${p[0]?.name}：<b>${p[0]?.value}%</b>` },
      grid: { top: 18, left: 32, right: 12, bottom: 24 },
      xAxis: {
        type: 'category',
        data: labels,
        axisLine: { lineStyle: { color: '#E2E8F0' } },
        axisTick: { show: false },
        axisLabel: { fontSize: 11, color: '#475569' },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#F1F5F9' } },
        axisLabel: { fontSize: 10, color: '#94A3B8', formatter: '{value}%' },
      },
      series: [
        {
          type: 'bar',
          barWidth: 22,
          data: vals.map((v, i) => ({
            value: v,
            itemStyle: { color: i <= 2 ? '#1D4ED8' : '#CBD5E1', borderRadius: [5, 5, 0, 0] },
          })),
          label: { show: true, position: 'top', formatter: '{c}%', fontSize: 10, color: '#334155' },
        },
      ],
    };
  }, [pazhou, prof]);

  const housePriceOption = useMemo(() => {
    if (!prof) return null;
    const hp = prof.distributions?.house_price_tier || {};
    const keys = [
      '100000元/㎡以上',
      '80000-99999元/㎡',
      '60000-79999元/㎡',
      '40000-59999元/㎡',
      '20000-39999元/㎡',
      '10000-19999元/㎡',
    ];
    const shortLabels = ['10万+', '8–10万', '6–8万', '4–6万', '2–4万', '1–2万'];
    const vals = keys.map((k) => hp[k] ?? 0);
    return {
      tooltip: { trigger: 'axis', formatter: (p: any) => `常住房价 ${p[0]?.name}：<b>${p[0]?.value}%</b>` },
      grid: { top: 8, left: 56, right: 42, bottom: 8 },
      xAxis: { type: 'value', show: false },
      yAxis: {
        type: 'category',
        inverse: true,
        data: shortLabels,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { fontSize: 11, color: '#334155' },
      },
      series: [
        {
          type: 'bar',
          barWidth: 10,
          data: vals.map((v, i) => ({
            value: v,
            itemStyle: { color: i < 3 ? '#1D4ED8' : i === 3 ? '#3B82F6' : '#CBD5E1', borderRadius: [0, 5, 5, 0] },
          })),
          label: { show: true, position: 'right', formatter: '{c}%', fontSize: 11, color: '#475569' },
        },
      ],
    };
  }, [prof]);

  // Live custom parcel: offer real one-click crowd portrait extraction!
  if (!prof) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
            <Users className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-slate-900">提取「{parcel.name}」周边真实客群画像</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              为保证查询速度，刚才的快速分析已完成周边真实步行配套、不利因素与通勤测算。点击下方按钮，可继续向高德申请提取本小区边界内的常住家庭结构、购买力评分、常住商圈与品牌偏好（约需 15–25 秒）。
            </p>

            {liveProfileError ? (
              <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {liveProfileError}
              </div>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={loadingLiveProfile}
                onClick={onFetchLiveProfile}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {loadingLiveProfile ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                {loadingLiveProfile ? '正在提取高德客群画像（约15–25秒）...' : '一键提取本小区客群画像'}
              </button>

              <button
                type="button"
                onClick={onOpenKeyModal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <KeyRound className="h-3.5 w-3.5 text-slate-500" />
                配置自有高德密钥
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const matrixRows = buildFamilyBudgetMatrix(prof);
  const k = activeOwnerProf!.summary_kpis;

  return (
    <div className="space-y-4">
      {/* Header + 3 Plain-Chinese Sub-tabs */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h2 className="text-sm font-semibold text-slate-900">周边客群画像与购买力</h2>
          <HelpTip title="客群数据是如何提纯的？" align="left">
            <p>
              <b>按小区边界剔除过路车流：</b>不用传统的 500 米画圆，而是严格按小区围墙边界统计人群，避免把大马路上等红灯的出租车、货车司机混进居民样本。
            </p>
            <p>
              <b>夜间常住视角：</b>单独提取晚上 9 点至次日早上 7 点在此过夜的人群，过滤白天访客，还原最纯粹的本地住户购买力。
            </p>
          </HelpTip>
        </div>

        <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
          {[
            { id: 'owners' as const, label: '周边常住' },
            { id: 'corridor' as const, label: '产业上班族' },
            { id: 'luxury' as const, label: '资产与偏好' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSubTab(t.id);
                onSetOdArcs(t.id === 'corridor');
              }}
              className={cn(
                'rounded-md px-2.5 py-1 transition',
                subTab === t.id ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: 周边常住 */}
      {subTab === 'owners' ? (
        <>
          {nightProf && nightProf.total_devices > 0 ? (
            <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-xs">
              <span className="font-medium text-slate-700">统计人群范围</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setOwnerLens('aoi')}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition',
                    ownerLens === 'aoi' ? 'bg-[#1D4ED8] text-white' : 'bg-white text-slate-600 hover:text-slate-900',
                  )}
                >
                  小区全天客群 ({prof.total_devices.toLocaleString()})
                </button>
                <button
                  type="button"
                  onClick={() => setOwnerLens('night')}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition',
                    ownerLens === 'night' ? 'bg-[#1D4ED8] text-white' : 'bg-white text-slate-600 hover:text-slate-900',
                  )}
                >
                  夜间常住居民 ({nightProf.total_devices.toLocaleString()})
                </button>
              </div>
            </div>
          ) : null}

          {/* Denoise Before/After Contrast Strip */}
          {raw500 && ownerLens === 'aoi' ? (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">小区精准边界 vs 传统 500 米画圆</span>
                <span className="tabular-nums rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                  剔除 {(((raw500.total_devices - prof.total_devices) / Math.max(1, raw500.total_devices)) * 100).toFixed(1)}% 过路杂流
                </span>
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <div className="rounded-lg bg-white p-2.5 text-xs">
                  <div className="text-[11px] text-slate-500">传统 500 米画圆</div>
                  <div className="tabular-nums mt-0.5 text-base font-bold text-slate-500 line-through decoration-rose-400">
                    {raw500.total_devices.toLocaleString()} 人
                  </div>
                  <div className="mt-1 text-[11px] text-rose-600">
                    混入司机 {raw500.noise_diagnostics.transit_driver_noise_pct}% · 误判番禺最多
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-blue-600" />
                <div className="rounded-lg border border-blue-200 bg-white p-2.5 text-xs">
                  <div className="text-[11px] font-medium text-blue-700">小区实际边界内</div>
                  <div className="tabular-nums mt-0.5 text-base font-bold text-[#1D4ED8]">
                    {prof.total_devices.toLocaleString()} 人
                  </div>
                  <div className="mt-1 text-[11px] text-emerald-700">
                    司机降至 {prof.noise_diagnostics.transit_driver_noise_pct}% · 天河客源居首
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* 3 Core Buyer KPIs */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="text-xs text-slate-500">购买力评分</div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#1D4ED8]">
                {activeOwnerProf!.purchasing_power_index}
              </div>
              <div className="mt-0.5 truncate text-[11px] text-slate-500">
                {activeOwnerProf!.recommended_product_tier.split('（')[0].replace(/^T\d\s*/, '')}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="text-xs text-slate-500">常住房价 ≥4万/㎡</div>
              <div className="tabular-nums mt-1 text-lg font-bold text-slate-900">
                {k.house_4w_plus_pct.toFixed(1)}%
              </div>
              <div className="tabular-nums mt-0.5 text-[11px] text-slate-500">
                其中 ≥6万/㎡ 占 {k.house_6w_plus_pct.toFixed(1)}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="text-xs text-slate-500">家庭与学历结构</div>
              <div className="tabular-nums mt-1 text-lg font-bold text-slate-900">
                {k.has_child_pct > 0 ? `${k.has_child_pct.toFixed(1)}%` : `${k.master_phd_pct.toFixed(1)}%`}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                {k.has_child_pct > 0 ? `有孩家庭 · 硕博 ${k.master_phd_pct}%` : `硕博占比 · 中高资产 ${k.asset_top2_pct}%`}
              </div>
            </div>
          </div>

          {/* 3x3 Family x Budget Matrix */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800">周边家庭结构 × 换房预算分布</span>
              <span className="text-[11px] text-slate-500">存量换房底盘占比</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
              <div />
              <div className="py-1 font-medium text-slate-600">首改 115㎡</div>
              <div className="py-1 font-medium text-[#1D4ED8]">四房 150㎡</div>
              <div className="py-1 font-medium text-slate-700">大户型 190㎡+</div>
              {matrixRows.map((row) => (
                <div key={row.stage} className="contents">
                  <div className="flex items-center justify-end pr-1.5 text-xs font-medium text-slate-600">
                    {row.stage}
                  </div>
                  {row.vals.map((val, ci) => {
                    const intensity = Math.min(1, val / 32);
                    const bg =
                      intensity > 0.65
                        ? 'bg-[#1D4ED8] text-white font-semibold'
                        : intensity > 0.35
                          ? 'bg-blue-100 text-blue-900 font-semibold'
                          : 'bg-slate-50 text-slate-700';
                    return (
                      <div key={ci} className={cn('tabular-nums rounded-lg py-2', bg)}>
                        {val}%
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* TOP Origin Business Circles ECharts */}
          {originOption ? (
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">客群日常居住商圈排行 TOP 7</span>
                <span className="text-[11px] text-slate-500">
                  首位行政区：{activeOwnerProf!.origins.resident_districts[0]?.name} ({activeOwnerProf!.origins.resident_districts[0]?.pct}%)
                </span>
              </div>
              <EChartBox option={originOption} height={175} />
            </div>
          ) : null}
        </>
      ) : null}

      {/* SUB-TAB 2: 产业园上班族 */}
      {subTab === 'corridor' ? (
        <>
          {pazhou && pazhou.total_devices > 0 ? (
            <>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3">
                  <div className="text-xs text-blue-700">5 座总部写字楼人数</div>
                  <div className="tabular-nums mt-1 text-xl font-bold text-[#1D4ED8]">
                    {pazhou.total_devices.toLocaleString()}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">工作日白天去重</div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="text-xs text-slate-500">上班族购买力</div>
                  <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">
                    {pazhou.purchasing_power_index}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    硕博占 {pazhou.summary_kpis.master_phd_pct}%
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="text-xs text-slate-500">现住房价 ≥4万/㎡</div>
                  <div className="tabular-nums mt-1 text-xl font-bold text-emerald-700">
                    {pazhou.summary_kpis.house_4w_plus_pct}%
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    中高资产 {pazhou.summary_kpis.asset_top2_pct}%
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">写字楼白领通勤距离分布</span>
                  <span className="text-[11px] text-blue-700">地图已显示 5 座总部客源连线</span>
                </div>
                <EChartBox option={commuteOption} height={170} />
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                <div className="mb-2 text-xs font-semibold text-slate-800">写字楼白领现居区域排行（企业拓客重点）</div>
                <div className="grid grid-cols-2 gap-2">
                  {(pazhou.origins?.resident_districts || []).slice(0, 6).map((d, idx) => (
                    <div
                      key={d.name}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs"
                    >
                      <span className="font-medium text-slate-700">
                        <span className="mr-1.5 text-slate-400">{idx + 1}</span>
                        {d.name}
                      </span>
                      <span className="tabular-nums font-semibold text-[#1D4ED8]">{d.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-3.5">
              <div className="text-xs font-semibold text-slate-800">本小区客群日常通勤距离分布</div>
              <EChartBox option={commuteOption} height={170} />
              <p className="text-xs text-slate-500">
                提示：切换到「广州 → 海珠区 → 中海大境」标杆案例，还可查看琶洲西区 5 座互联网总部写字楼（8.81 万名上班族）的跨板块导入分析。
              </p>
            </div>
          )}
        </>
      ) : null}

      {/* SUB-TAB 3: 资产与偏好 */}
      {subTab === 'luxury' ? (
        <>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: '中高资产占比', val: `${prof.summary_kpis.asset_top2_pct}%`, accent: true },
              { label: '6000元+手机', val: `${prof.summary_kpis.phone_6k_plus_pct}%` },
              { label: '有车家庭比例', val: `${prof.summary_kpis.car_owner_pct}%` },
              { label: '常逛高端商场', val: `${prof.summary_kpis.high_end_mall_visit_pct}%` },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 text-center">
                <div className={cn('tabular-nums text-base font-bold', item.accent ? 'text-[#1D4ED8]' : 'text-slate-900')}>
                  {item.val}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">{item.label}</div>
              </div>
            ))}
          </div>

          {housePriceOption ? (
            <div className="rounded-xl border border-slate-200/80 bg-white p-3">
              <div className="mb-1 text-xs font-semibold text-slate-800">客群现住小区房价分档（元/㎡）</div>
              <EChartBox option={housePriceOption} height={175} />
            </div>
          ) : null}

          <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-3">
            <div>
              <div className="mb-1.5 text-xs font-semibold text-slate-800">常去购物中心排行（适合设线下外展点）</div>
              <div className="flex flex-wrap gap-1.5">
                {(prof.fingerprints?.visited_malls || []).slice(0, 8).map((m) => (
                  <span
                    key={m.name}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                  >
                    {m.name}
                    <b className="tabular-nums text-[#1D4ED8]">{m.pct}%</b>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold text-slate-800">常看汽车品牌偏好（适合做车主圈层活动）</div>
              <div className="flex flex-wrap gap-1.5">
                {(prof.fingerprints?.auto_sales_brands || []).slice(0, 8).map((m) => (
                  <span
                    key={m.name}
                    className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50/50 px-2.5 py-1 text-xs text-slate-700"
                  >
                    {m.name}
                    <b className="tabular-nums text-blue-700">{m.pct}%</b>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
