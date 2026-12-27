import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  KeyRound,
  Loader2,
  QrCode,
  RotateCcw,
  ScrollText,
  Target,
  Users,
} from 'lucide-react';
import {
  downloadBriefDocx,
  fetchAuditLogs,
  fetchBenchmarks,
  fetchParcel,
  fetchPublicConfig,
  getSavedUserKeys,
  postLiveAudit,
  postLiveProfile,
  postPersonalMap,
  postRescore,
  saveUserKeys,
  streamAiDiagnose,
  verifyApiKeys,
} from './api';
import { L7ParcelMap, type MapFocusTarget } from './components/L7ParcelMap';
import { SplitMapWorkspace } from './components/SplitMapWorkspace';
import { CompeteModule } from './components/modules/CompeteModule';
import { CrowdModule } from './components/modules/CrowdModule';
import { ReportModule } from './components/modules/ReportModule';
import { SpatialModule } from './components/modules/SpatialModule';
import { cn, ModalDialog } from './components/ui';
import trueReachInlineLogo from './assets/TrueReach-inline.svg';
import type {
  AuditLogItem,
  LayerFlags,
  ModuleKey,
  ParcelDetail,
  ParcelSummary,
  PersonalMapInfo,
  SymbiosisScores,
} from './types';

const FRIENDLY_LOG_LABELS: Record<string, string> = {
  regeocode: '提取小区实际用地边界',
  text_search: '检索全国小区与地块位置',
  geo: '地址坐标定位解析',
  isochrone: '生成 15 分钟真实步行范围',
  isochrone_15m_walk: '生成 15 分钟真实步行范围',
  isochrone_20m_drive: '生成 20 分钟驾车可达范围',
  isochrone_30m_transit: '生成 30 分钟公共交通范围',
  single_location_profile: '提取小区边界内常住客群画像',
  crowd_night_residents: '提取夜间常住居民画像（21:00–07:00）',
  crowd_pazhou_whitecollar: '提取产业园 5 座总部写字楼上班族画像',
  personal_map: '生成手机高德现场踏勘导航路线',
  get_task_result: '读取异步空间计算结果',
  direction_walking_walk_type: '测算真实步行绕行路线与过街方式',
  driving_cbd: '测算核心商圈驾车通勤耗时',
  transit_cbd: '测算核心商圈地铁公交通勤耗时',
};

function formatLogPurpose(tool?: string): string {
  if (!tool) return '空间与路网实时测算';
  if (FRIENDLY_LOG_LABELS[tool]) return FRIENDLY_LOG_LABELS[tool];
  if (tool.startsWith('crowd_sales:')) return '测算独立售楼部看房客群与重叠人数';
  if (tool.startsWith('place_around:')) return '扫描周边五类生活配套设施';
  if (tool.startsWith('nimby_scan:')) return '排查周边 550 米不利因素设施';
  return tool;
}

const DEFAULT_WEIGHTS: Record<string, number> = {
  transit: 28,
  commerce: 25,
  education: 22,
  medical: 15,
  park: 10,
};

const DEFAULT_LAYERS: LayerFlags = {
  aoi: true,
  iso15: true,
  iso20: false,
  iso30: false,
  naiveCircle: true,
  barriers: true,
  nimby: true,
  odArcs: false,
};

export function App() {
  const [amapConfig, setAmapConfig] = useState<{
    amap_js_key: string;
    amap_security_js_code: string;
  } | null>(null);
  const [benchmarks, setBenchmarks] = useState<ParcelSummary[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [selectedParcelId, setSelectedParcelId] = useState<string>('');

  const [parcel, setParcel] = useState<ParcelDetail | null>(null);
  const [scores, setScores] = useState<SymbiosisScores | null>(null);
  const [weights, setWeights] = useState<Record<string, number>>(DEFAULT_WEIGHTS);
  const [activeModule, setActiveModule] = useState<ModuleKey>('spatial');
  const [layers, setLayers] = useState<LayerFlags>(DEFAULT_LAYERS);
  const [focusTarget, setFocusTarget] = useState<MapFocusTarget | null>(null);

  const [loadingParcel, setLoadingParcel] = useState(true);
  const [liveLoading, setLiveLoading] = useState(false);
  const [loadingLiveProfile, setLoadingLiveProfile] = useState(false);
  const [liveProfileError, setLiveProfileError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // AI Diagnosis state
  const [aiText, setAiText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const aiAbortRef = useRef<AbortController | null>(null);

  // Export & Modals
  const [downloadingDocx, setDownloadingDocx] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrMode, setQrMode] = useState<'universal' | 'amap'>('universal');
  const [qrInfo, setQrInfo] = useState<PersonalMapInfo | null>(null);
  const [qrLoading, setQrLoading] = useState(false);
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [logFilter, setLogFilter] = useState<'qianyu' | 'all'>('qianyu');

  // Unified Key Application / Configuration & AI Assistant Integration Modal
  const [keyModalOpen, setKeyModalOpen] = useState(false);
  const [keyTab, setKeyTab] = useState<'keys' | 'assistant'>('keys');
  const initialKeys = useMemo(() => getSavedUserKeys(), []);
  const [qianyuKeyInput, setQianyuKeyInput] = useState(initialKeys.qianyuKey);
  const [amapKeyInput, setAmapKeyInput] = useState(initialKeys.amapServerKey);
  const [hasCustomKeys, setHasCustomKeys] = useState(
    Boolean(initialKeys.qianyuKey || initialKeys.amapServerKey),
  );
  const [verifyingKeys, setVerifyingKeys] = useState(false);
  const [keyVerifyMsg, setKeyVerifyMsg] = useState<{
    ok: boolean;
    lines: string[];
  } | null>(null);
  const [showMcpCode, setShowMcpCode] = useState(false);
  const [copiedMcp, setCopiedMcp] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3600);
  }, []);

  const cities = useMemo(
    () => Array.from(new Set(benchmarks.map((b) => b.city))),
    [benchmarks],
  );
  const districts = useMemo(
    () =>
      Array.from(
        new Set(benchmarks.filter((b) => b.city === selectedCity).map((b) => b.district)),
      ),
    [benchmarks, selectedCity],
  );
  const projectsInDistrict = useMemo(
    () =>
      benchmarks.filter(
        (b) => b.city === selectedCity && b.district === selectedDistrict,
      ),
    [benchmarks, selectedCity, selectedDistrict],
  );

  const loadParcelById = useCallback(
    async (pid: string) => {
      setLoadingParcel(true);
      try {
        const data = await fetchParcel(pid);
        setParcel(data);
        setScores(data.scores);
        setWeights(DEFAULT_WEIGHTS);
        setFocusTarget(null);
        setAiText('');
        setLiveProfileError(null);
        setSelectedCity(data.city);
        setSelectedDistrict(data.district);
        setSelectedParcelId(data.id);
      } catch (err) {
        showToast(err instanceof Error ? err.message : '加载案例数据失败');
      } finally {
        setLoadingParcel(false);
      }
    },
    [showToast],
  );

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchPublicConfig(), fetchBenchmarks()])
      .then(([cfg, list]) => {
        if (cancelled) return;
        setAmapConfig(cfg);
        setBenchmarks(list);
        const first = list.find((x) => x.id === 'gz-zhonghai') ?? list[0];
        if (first) {
          loadParcelById(first.id);
        }
      })
      .catch((err) => {
        if (!cancelled) showToast(`初始化失败：${err instanceof Error ? err.message : err}`);
      });
    return () => {
      cancelled = true;
    };
  }, [loadParcelById, showToast]);

  const handleCityChange = (nextCity: string) => {
    setSelectedCity(nextCity);
    const firstInCity = benchmarks.find((b) => b.city === nextCity);
    if (firstInCity) {
      setSelectedDistrict(firstInCity.district);
      setSelectedParcelId(firstInCity.id);
      loadParcelById(firstInCity.id);
    }
  };

  const handleDistrictChange = (nextDistrict: string) => {
    setSelectedDistrict(nextDistrict);
    const firstInDist = benchmarks.find(
      (b) => b.city === selectedCity && b.district === nextDistrict,
    );
    if (firstInDist) {
      setSelectedParcelId(firstInDist.id);
      loadParcelById(firstInDist.id);
    }
  };

  const handleProjectChange = (nextId: string) => {
    setSelectedParcelId(nextId);
    loadParcelById(nextId);
  };

  const handleChangeWeights = useCallback(
    async (nextW: Record<string, number>) => {
      setWeights(nextW);
      if (!parcel?.pois) return;
      try {
        const updated = await postRescore(parcel.pois, nextW);
        setScores(updated);
      } catch {
        // ignore transient rescore error
      }
    },
    [parcel],
  );

  const handleLiveSearch = useCallback(
    async (query: string, withIso: boolean) => {
      setLiveLoading(true);
      setLiveProfileError(null);
      try {
        const result = await postLiveAudit({
          query,
          city: selectedCity.replace(/市$/, ''),
          run_isochrone: withIso,
          run_profile: false,
        });
        setParcel(result);
        setScores(result.scores);
        setWeights(DEFAULT_WEIGHTS);
        setFocusTarget(null);
        setAiText('');
        setActiveModule('spatial');
        showToast(`分析完成：${result.name}（识别出 ${result.scores.excluded_total} 处假近邻配套）`);
      } catch (err) {
        showToast(err instanceof Error ? err.message : '地块分析失败');
      } finally {
        setLiveLoading(false);
      }
    },
    [selectedCity, showToast],
  );

  const handleMapPickAudit = useCallback(
    async (lng: number, lat: number, withIso: boolean) => {
      setLiveLoading(true);
      setLiveProfileError(null);
      try {
        const result = await postLiveAudit({
          lng,
          lat,
          city: selectedCity.replace(/市$/, ''),
          run_isochrone: withIso,
          run_profile: false,
        });
        setParcel(result);
        setScores(result.scores);
        setWeights(DEFAULT_WEIGHTS);
        setFocusTarget(null);
        setAiText('');
        setActiveModule('spatial');
        showToast(`选点分析完成：${result.name}`);
      } catch (err) {
        showToast(err instanceof Error ? err.message : '地图选点分析失败');
      } finally {
        setLiveLoading(false);
      }
    },
    [selectedCity, showToast],
  );

  // On-demand crowd portrait extraction for live-searched parcels
  const handleFetchLiveProfile = useCallback(async () => {
    if (!parcel) return;
    setLoadingLiveProfile(true);
    setLiveProfileError(null);
    try {
      const prof = await postLiveProfile({
        parcel_id: parcel.id,
        poi_id: parcel.aoi?.id || '',
        lng: parcel.center[0],
        lat: parcel.center[1],
      });
      setParcel((prev) => (prev ? { ...prev, clean_profile: prof } : prev));
      showToast(`已成功提取「${parcel.name}」周边真实客群画像`);
    } catch (err) {
      setLiveProfileError(err instanceof Error ? err.message : '客群画像提取失败');
    } finally {
      setLoadingLiveProfile(false);
    }
  }, [parcel, showToast]);

  const handleSwitchModule = (mod: ModuleKey) => {
    setActiveModule(mod);
    setFocusTarget(null);
    setLayers((prev) => ({ ...prev, odArcs: mod === 'compete' }));
    const scrollEl = document.querySelector('.tr-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;
  };

  const handleRunAi = useCallback(
    async (question = '') => {
      if (!parcel) return;
      aiAbortRef.current?.abort();
      const ctrl = new AbortController();
      aiAbortRef.current = ctrl;
      setAiLoading(true);
      setAiText('');
      try {
        await streamAiDiagnose(
          {
            parcel_id: parcel.id,
            parcel_data: parcel.is_live ? parcel : undefined,
            question,
            weights,
          },
          (tok) => setAiText((prev) => prev + tok),
          ctrl.signal,
        );
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') {
          setAiText((prev) => prev || `AI 解读服务暂不可用：${(err as Error)?.message}`);
        }
      } finally {
        setAiLoading(false);
      }
    },
    [parcel, weights],
  );

  const handleDownloadDocx = useCallback(async () => {
    if (!parcel) return;
    setDownloadingDocx(true);
    try {
      await downloadBriefDocx(parcel, aiText);
      showToast('Word 分析报告 (.docx) 已下载');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Word 导出失败');
    } finally {
      setDownloadingDocx(false);
    }
  }, [parcel, aiText, showToast]);

  const handleOpenQr = useCallback(async () => {
    if (!parcel) return;
    setQrMode('universal');
    setQrModalOpen(true);
    if (parcel.personal_map?.qrcode_data_uri || parcel.personal_map?.schema_url) {
      setQrInfo(parcel.personal_map);
      return;
    }
    setQrLoading(true);
    try {
      const pts = (parcel.pois || [])
        .filter((p) => p.audit?.status !== 'excluded_barrier' && p.id)
        .slice(0, 10)
        .map((p) => ({
          name: `✓${p.name}(${p.walk_min}分)`,
          lon: p.lng,
          lat: p.lat,
          poiId: p.id!,
        }));
      const res = await postPersonalMap(`真途客研·${parcel.name}`, pts);
      setQrInfo(res);
    } catch (err) {
      showToast(err instanceof Error ? err.message : '踏勘路线生成失败');
    } finally {
      setQrLoading(false);
    }
  }, [parcel, showToast]);

  const handleOpenLogs = useCallback(async () => {
    setLogsModalOpen(true);
    try {
      const items = await fetchAuditLogs();
      setLogs(items);
    } catch {
      // ignore
    }
  }, []);

  const handleVerifyAndSaveKeys = async () => {
    const qk = qianyuKeyInput.trim();
    const ak = amapKeyInput.trim();
    if (!qk && !ak) {
      saveUserKeys('', '');
      setHasCustomKeys(false);
      setKeyVerifyMsg({ ok: true, lines: ['已清空自有密钥，恢复使用系统默认演示额度。'] });
      return;
    }
    setVerifyingKeys(true);
    setKeyVerifyMsg(null);
    try {
      const res = await verifyApiKeys({ qianyu_key: qk, amap_server_key: ak });
      const lines: string[] = [];
      let allOk = true;
      if (res.qianyu) {
        lines.push(res.qianyu.message);
        if (!res.qianyu.ok) allOk = false;
      }
      if (res.amap) {
        lines.push(res.amap.message);
        if (!res.amap.ok) allOk = false;
      }
      if (allOk) {
        saveUserKeys(qk, ak);
        setHasCustomKeys(true);
        showToast('您的高德密钥已验证通过并在本机生效');
      }
      setKeyVerifyMsg({ ok: allOk, lines });
    } catch (err) {
      setKeyVerifyMsg({
        ok: false,
        lines: [err instanceof Error ? err.message : '密钥验证请求失败'],
      });
    } finally {
      setVerifyingKeys(false);
    }
  };

  const handleResetDefaultKeys = () => {
    setQianyuKeyInput('');
    setAmapKeyInput('');
    saveUserKeys('', '');
    setHasCustomKeys(false);
    setKeyVerifyMsg({ ok: true, lines: ['已恢复使用系统内置演示额度。'] });
    showToast('已切换回系统默认演示额度');
  };

  const mcpJsonSnippet = useMemo(() => {
    const qVal = qianyuKeyInput.trim() || '填入您的高德千舆密钥';
    const aVal = amapKeyInput.trim() || '填入您的高德Web服务密钥';
    return JSON.stringify(
      {
        mcpServers: {
          'truereach-amap': {
            command: 'python3',
            args: ['mcp_server/amap_truereach_mcp.py'],
            env: {
              QIANYU_API_KEY: qVal,
              AMAP_SERVER_KEY: aVal,
            },
          },
        },
      },
      null,
      2,
    );
  }, [qianyuKeyInput, amapKeyInput]);

  const handleCopyMcp = async () => {
    try {
      await navigator.clipboard.writeText(mcpJsonSnippet);
      setCopiedMcp(true);
      setTimeout(() => setCopiedMcp(false), 2200);
    } catch {
      showToast('复制失败，请手动选中复制');
    }
  };

  const navItems: Array<{ key: ModuleKey; label: string; icon: typeof Compass }> = [
    { key: 'spatial', label: '配套体检', icon: Compass },
    { key: 'crowd', label: '客群画像', icon: Users },
    { key: 'compete', label: '竞品拓客', icon: Target },
    { key: 'report', label: '分析报告', icon: FileText },
  ];

  const areaWan = parcel?.aoi?.area_sqm ? (parcel.aoi.area_sqm / 10000).toFixed(2) : null;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F6F7F9]">
      {/* Slim Topbar (52px) */}
      <header className="no-print flex h-13 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex shrink-0 items-center">
            <img
              src={trueReachInlineLogo}
              alt="真途客研 TrueReach"
              className="h-7 w-auto select-none"
            />
          </div>

          <div className="h-5 w-px bg-slate-200" />

          {/* Cascading Selectors OR Clear Custom Parcel State */}
          {parcel?.is_live ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                当前查询：{parcel.name}（{parcel.city}）
              </span>
              <button
                type="button"
                onClick={() => loadParcelById(selectedParcelId || 'gz-zhonghai')}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
                返回标杆案例
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1 text-xs text-slate-500">
                <span className="hidden sm:inline">城市</span>
                <select
                  aria-label="选择城市"
                  value={selectedCity}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 text-xs font-medium text-slate-800 transition hover:border-slate-300 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-1 text-xs text-slate-500">
                <span className="hidden sm:inline">区域</span>
                <select
                  aria-label="选择区域"
                  value={selectedDistrict}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 text-xs font-medium text-slate-800 transition hover:border-slate-300 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                >
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-1 text-xs text-slate-500">
                <span className="hidden sm:inline">标杆案例</span>
                <select
                  aria-label="选择标杆项目"
                  value={selectedParcelId}
                  onChange={(e) => handleProjectChange(e.target.value)}
                  className="h-8 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 text-xs font-semibold text-slate-900 transition hover:border-slate-300 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                >
                  {projectsInDistrict.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name.split('（')[0]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>

        {/* Right Topbar Utilities: Key Application/Setup + Mobile Survey QR */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setKeyTab('keys');
              setKeyModalOpen(true);
            }}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition',
              hasCustomKeys
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8]',
            )}
          >
            <KeyRound className="h-3.5 w-3.5" />
            {hasCustomKeys ? '自有密钥已生效' : '密钥申请与配置'}
          </button>

          <button
            type="button"
            onClick={handleOpenQr}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8]"
          >
            <QrCode className="h-3.5 w-3.5" />
            手机实勘码
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Navigation Rail */}
        <aside className="no-print flex w-[68px] shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-white py-3">
          <nav className="flex w-full flex-col items-center gap-1.5 px-1.5" aria-label="功能模块导航">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeModule === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSwitchModule(item.key)}
                  className={cn(
                    'flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[11px] font-medium transition',
                    active
                      ? 'bg-blue-50 text-[#1D4ED8] font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  )}
                >
                  <Icon className={cn('h-4 w-4', active ? 'text-[#1D4ED8]' : 'text-slate-400')} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom quiet drawers */}
          <div className="flex w-full flex-col items-center gap-1.5 border-t border-slate-100 px-1.5 pt-2.5">
            <button
              type="button"
              onClick={handleOpenLogs}
              className="flex w-full flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
              title="查看高德数据真实调用记录"
            >
              <ScrollText className="h-4 w-4" />
              <span>调用记录</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setKeyTab('assistant');
                setKeyModalOpen(true);
              }}
              className="flex w-full flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
              title="申请高德密钥或接入外部 AI 助手"
            >
              <KeyRound className="h-4 w-4" />
              <span>AI 接入</span>
            </button>
          </div>
        </aside>

        {/* Center Map + Draggable Divider + Right Analysis Panel */}
        <SplitMapWorkspace
          defaultRatio={55}
          minRatio={38}
          maxRatio={68}
          map={
            <L7ParcelMap
              amapConfig={amapConfig}
              parcel={parcel}
              activeModule={activeModule}
              layers={layers}
              onToggleLayer={(k) => setLayers((prev) => ({ ...prev, [k]: !prev[k] }))}
              focusTarget={focusTarget}
              onLiveSearch={handleLiveSearch}
              onMapPickAudit={handleMapPickAudit}
              liveLoading={liveLoading}
            />
          }
          analysis={
            loadingParcel || !parcel || !scores ? (
              <div className="flex h-full items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin text-[#1D4ED8]" />
                正在加载地块空间与客群数据...
              </div>
            ) : (
              <>
                {/* Parcel Identity Strip */}
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h1 className="truncate text-base font-bold text-slate-900">
                        {parcel.name}
                      </h1>
                      {areaWan ? (
                        <span className="tabular-nums shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                          用地约 {areaWan} 万㎡
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-slate-500">
                      {parcel.city} · {parcel.district} · {parcel.plate}
                    </div>
                  </div>
                </div>

                {/* Active Module Body */}
                <div className="tr-scroll flex-1 overflow-y-auto px-4 py-4">
                  {activeModule === 'spatial' ? (
                    <SpatialModule
                      parcel={parcel}
                      scores={scores}
                      weights={weights}
                      onChangeWeights={handleChangeWeights}
                      onFocusMap={setFocusTarget}
                    />
                  ) : null}

                  {activeModule === 'crowd' ? (
                    <CrowdModule
                      parcel={parcel}
                      onSetOdArcs={(enabled) => setLayers((prev) => ({ ...prev, odArcs: enabled }))}
                      onFetchLiveProfile={handleFetchLiveProfile}
                      loadingLiveProfile={loadingLiveProfile}
                      liveProfileError={liveProfileError}
                      onOpenKeyModal={() => {
                        setKeyTab('keys');
                        setKeyModalOpen(true);
                      }}
                    />
                  ) : null}

                  {activeModule === 'compete' ? (
                    <CompeteModule
                      parcel={parcel}
                      onFocusMap={setFocusTarget}
                      onOpenQr={handleOpenQr}
                    />
                  ) : null}

                  {activeModule === 'report' ? (
                    <ReportModule
                      parcel={parcel}
                      scores={scores}
                      aiText={aiText}
                      aiLoading={aiLoading}
                      onRunAi={handleRunAi}
                      onDownloadDocx={handleDownloadDocx}
                      downloadingDocx={downloadingDocx}
                    />
                  ) : null}
                </div>
              </>
            )
          }
        />
      </div>

      {/* Toast Notification */}
      {toast ? (
        <div className="no-print fixed right-5 bottom-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          {toast}
        </div>
      ) : null}

      {/* Mobile Field-Survey Dual QR Modal */}
      <ModalDialog
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        title="手机扫码 · 带走现场踏勘与导航清单"
        subtitle="支持微信扫码直接打开手机版核查手卡，或用高德地图 App 扫一扫导入踏勘路线"
        maxWidth="max-w-md"
      >
        <div className="mb-4 flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setQrMode('universal')}
            className={cn(
              'flex-1 rounded-md py-1.5 transition',
              qrMode === 'universal' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            微信 / 手机相机扫码（推荐）
          </button>
          <button
            type="button"
            onClick={() => setQrMode('amap')}
            className={cn(
              'flex-1 rounded-md py-1.5 transition',
              qrMode === 'amap' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            高德地图 App 直扫
          </button>
        </div>

        {qrMode === 'universal' && parcel ? (
          (() => {
            const base = window.location.pathname.endsWith('/')
              ? window.location.pathname
              : `${window.location.pathname}/`;
            const mobileUrl = `${window.location.origin}${base}m/${encodeURIComponent(parcel.id)}`;
            const qrSrc = `./api/qr-svg?text=${encodeURIComponent(mobileUrl)}`;
            return (
              <div className="flex flex-col items-center text-center">
                <img
                  src={qrSrc}
                  alt="微信与手机通用踏勘手卡二维码"
                  className="h-52 w-52 rounded-xl border border-slate-200 bg-white p-2"
                />
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  打开 <b>微信扫一扫</b> 或手机相机扫码，即可在手机上查看本宗地需现场核实的受阻配套、不利因素清单，并点击单点直接拉起高德导航
                </p>
                <a
                  href={mobileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] hover:bg-blue-100"
                >
                  在电脑浏览器预览手机版手卡
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            );
          })()
        ) : qrLoading ? (
          <div className="flex items-center justify-center py-10 text-xs text-slate-500">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#1D4ED8]" />
            正在生成高德专属踏勘路线...
          </div>
        ) : qrInfo?.qrcode_data_uri ? (
          <div className="flex flex-col items-center text-center">
            <img
              src={qrInfo.qrcode_data_uri}
              alt="高德地图专属踏勘路线二维码"
              className="h-52 w-52 rounded-xl border border-slate-200 bg-white p-2"
            />
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              请打开 <b>高德地图 App → 首页右上角「扫一扫」</b> 扫描上方二维码，直接将全部实达配套点位导入高德地图（若用微信扫码请切回左侧通用码）
            </p>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-500">当前地块暂无可导入的高德路线码，请使用左侧通用码</div>
        )}
      </ModalDialog>

      {/* Unified Key Application / BYOK Setup & AI Assistant Modal */}
      <ModalDialog
        open={keyModalOpen}
        onClose={() => setKeyModalOpen(false)}
        title="高德官方密钥申请与外部 AI 助手接入"
        subtitle="系统已内置免费演示额度开箱即用；您也可申请并绑定自己的高德密钥解锁高频查询，或接入外部 AI 助手"
        maxWidth="max-w-xl"
      >
        <div className="mb-4 flex rounded-lg bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setKeyTab('keys')}
            className={cn(
              'flex-1 rounded-md py-1.5 transition',
              keyTab === 'keys' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            1. 申请与配置高德密钥
          </button>
          <button
            type="button"
            onClick={() => setKeyTab('assistant')}
            className={cn(
              'flex-1 rounded-md py-1.5 transition',
              keyTab === 'assistant' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            2. 接入外部 AI 助手
          </button>
        </div>

        {keyTab === 'keys' ? (
          <div className="space-y-4 text-xs">
            {/* Current Status Banner */}
            <div
              className={cn(
                'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5',
                hasCustomKeys
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-800'
                  : 'border-blue-200 bg-blue-50/60 text-blue-900',
              )}
            >
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {hasCustomKeys
                    ? '当前已启用您配置的高德密钥（仅保存在您的当前浏览器本地，不上传他人共享）'
                    : '当前正在使用系统内置演示额度，无需填写任何密钥即可直接体验全部功能'}
                </span>
              </div>
            </div>

            {/* Key 1: Qianyu */}
            <div className="space-y-2 rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900">① 高德千舆空间智能密钥（可选）</div>
                  <div className="mt-0.5 text-slate-500">用于提取小区实际边界、15 分钟步行圈与周边人群画像</div>
                </div>
                <a
                  href="https://lbsai.amap.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-medium text-[#1D4ED8] hover:bg-blue-100"
                >
                  前往高德千舆免费申请
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <input
                type="password"
                value={qianyuKeyInput}
                onChange={(e) => setQianyuKeyInput(e.target.value)}
                placeholder="登录后在千舆平台右上角个人菜单「API Key 管理」复制粘贴至此..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Key 2: AMap Web Service */}
            <div className="space-y-2 rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900">② 高德开放平台 Web 服务密钥（可选）</div>
                  <div className="mt-0.5 text-slate-500">用于测算真实步行路线、周边配套、不利因素与通勤时间</div>
                </div>
                <a
                  href="https://console.amap.com/dev/key/app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                >
                  前往高德开放平台创建
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <input
                type="password"
                value={amapKeyInput}
                onChange={(e) => setAmapKeyInput(e.target.value)}
                placeholder="在高德控制台「我的应用 → 添加 Key」，服务平台选「Web服务」后粘贴至此..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            {keyVerifyMsg ? (
              <div
                className={cn(
                  'rounded-xl border px-3.5 py-2.5 leading-relaxed',
                  keyVerifyMsg.ok
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-rose-200 bg-rose-50 text-rose-700',
                )}
              >
                {keyVerifyMsg.lines.map((ln) => (
                  <div key={ln}>• {ln}</div>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleResetDefaultKeys}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                恢复系统默认演示额度
              </button>

              <button
                type="button"
                disabled={verifyingKeys}
                onClick={handleVerifyAndSaveKeys}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 font-medium text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {verifyingKeys ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                {verifyingKeys ? '正在验证连通性...' : '验证并保存密钥'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5 text-xs leading-relaxed text-slate-600">
            <p>
              除了在网页工作台直接操作外，您也可以把真途客研连接进 <b>Claude、Cursor、Codex</b> 等支持插件的 AI 助手——之后只需用日常对话提问，AI 就能自动调用本系统的 5 项客研分析能力：
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5">
              <div>• <b className="text-slate-900">查任意小区真实配套：</b>输入全国地址，自动剔除隔河、隔高架护栏的假近邻并排查周边不利因素</div>
              <div>• <b className="text-slate-900">读广沪深标杆案例库：</b>一键调取四宗实测标杆项目的配套、客群与竞品对比数据</div>
              <div>• <b className="text-slate-900">按不同业态切换评分：</b>在住宅拿地、商业选址、适老康养、15 分钟生活圈之间重新算分</div>
              <div>• <b className="text-slate-900">生成手机现场踏勘单：</b>生成手机扫码即可导航的现场核查路线</div>
              <div>• <b className="text-slate-900">核查高德接口调用记录：</b>随时调阅每项指标对应的高德真实调用凭证</div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowMcpCode((v) => !v)}
                className="font-medium text-[#1D4ED8] hover:underline"
              >
                {showMcpCode ? '收起开发者接入配置代码 ▲' : '展开开发者接入配置代码（已自动关联您填写的密钥）▼'}
              </button>

              <button
                type="button"
                onClick={handleCopyMcp}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
              >
                {copiedMcp ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedMcp ? '已复制配置' : '一键复制配置'}
              </button>
            </div>

            {showMcpCode ? (
              <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-[11px] text-slate-100">
                {mcpJsonSnippet}
              </pre>
            ) : null}
          </div>
        )}
      </ModalDialog>

      {/* Plain-Language Data Provenance Logs Modal */}
      <ModalDialog
        open={logsModalOpen}
        onClose={() => setLogsModalOpen(false)}
        title="高德地图与空间智能数据真实调用记录"
        subtitle="页面展示的每一项距离、步行圈与客群指标均来自高德官方服务实时测算，支持逐笔核验"
        maxWidth="max-w-3xl"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setLogFilter('qianyu')}
              className={cn(
                'rounded-md px-3 py-1 transition',
                logFilter === 'qianyu' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
              )}
            >
              空间智能核心凭证
            </button>
            <button
              type="button"
              onClick={() => setLogFilter('all')}
              className={cn(
                'rounded-md px-3 py-1 transition',
                logFilter === 'all' ? 'bg-white text-[#1D4ED8] shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900',
              )}
            >
              全部调用明细（含路网测算）
            </button>
          </div>
          <span className="text-xs text-slate-500">共记录 {logs.length} 笔调用</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500">
              <tr>
                <th className="px-2.5 py-2">调用时间</th>
                <th className="px-2.5 py-2">业务用途与数据来源</th>
                <th className="px-2.5 py-2">官方调用凭证号</th>
                <th className="px-2.5 py-2 text-right">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs
                .filter((l) =>
                  logFilter === 'all'
                    ? true
                    : (l.trace_id && l.trace_id.length > 8) || Boolean(l.task_id),
                )
                .slice(0, 60)
                .map((l, idx) => (
                  <tr key={`${l.trace_id || 'log'}-${idx}`} className="hover:bg-slate-50/70">
                    <td className="tabular-nums whitespace-nowrap px-2.5 py-2 text-xs text-slate-500">
                      {typeof l.timestamp === 'string' && l.timestamp.length >= 6
                        ? l.timestamp.slice(5)
                        : '基准实测'}
                    </td>
                    <td className="px-2.5 py-2">
                      <div className="font-medium text-slate-800">{formatLogPurpose(l.mcp_tool)}</div>
                      <div className="text-[11px] text-slate-500">{l.provider || '高德开放服务'}</div>
                    </td>
                    <td className="max-w-[260px] px-2.5 py-2 font-mono text-[11px] break-all text-slate-500">
                      {l.trace_id === '10000' ? '状态码 10000（正常返回）' : l.trace_id || '—'}
                      {l.task_id ? <div className="text-blue-600">任务号: {l.task_id}</div> : null}
                    </td>
                    <td className="px-2.5 py-2 text-right">
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                          l.status === 'OK' || l.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700',
                        )}
                      >
                        {l.status === 'OK' || l.status === 'COMPLETED' ? '成功' : l.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </ModalDialog>
    </div>
  );
}

export default App;
