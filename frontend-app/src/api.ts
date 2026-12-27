import type {
  AuditLogItem,
  ParcelDetail,
  ParcelSummary,
  PersonalMapInfo,
  PoiItem,
  QianyuProfile,
  SymbiosisScores,
} from './types';

export const LS_QIANYU_KEY = 'truereach_qianyu_key';
export const LS_AMAP_SERVER_KEY = 'truereach_amap_server_key';

export function getSavedUserKeys(): { qianyuKey: string; amapServerKey: string } {
  try {
    return {
      qianyuKey: (localStorage.getItem(LS_QIANYU_KEY) || '').trim(),
      amapServerKey: (localStorage.getItem(LS_AMAP_SERVER_KEY) || '').trim(),
    };
  } catch {
    return { qianyuKey: '', amapServerKey: '' };
  }
}

export function saveUserKeys(qianyuKey: string, amapServerKey: string): void {
  try {
    if (qianyuKey.trim()) localStorage.setItem(LS_QIANYU_KEY, qianyuKey.trim());
    else localStorage.removeItem(LS_QIANYU_KEY);
    if (amapServerKey.trim()) localStorage.setItem(LS_AMAP_SERVER_KEY, amapServerKey.trim());
    else localStorage.removeItem(LS_AMAP_SERVER_KEY);
  } catch {
    // ignore private-mode storage restrictions
  }
}

function buildHeaders(json = true): Record<string, string> {
  const h: Record<string, string> = {};
  if (json) h['Content-Type'] = 'application/json';
  const { qianyuKey, amapServerKey } = getSavedUserKeys();
  if (qianyuKey) h['X-Qianyu-Key'] = qianyuKey;
  if (amapServerKey) h['X-Amap-Server-Key'] = amapServerKey;
  return h;
}

function apiUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `./${clean}`;
}

export async function fetchPublicConfig(): Promise<{
  amap_js_key: string;
  amap_security_js_code: string;
}> {
  const r = await fetch(apiUrl('api/config/public'));
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function fetchBenchmarks(): Promise<ParcelSummary[]> {
  const r = await fetch(apiUrl('api/benchmarks'));
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const data = await r.json();
  return data.items ?? [];
}

export async function fetchParcel(parcelId: string): Promise<ParcelDetail> {
  const r = await fetch(apiUrl(`api/benchmarks/${encodeURIComponent(parcelId)}`));
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function postRescore(
  pois: PoiItem[],
  weights: Record<string, number>,
): Promise<SymbiosisScores> {
  const r = await fetch(apiUrl('api/rescore'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify({ pois, weights }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function postLiveAudit(payload: {
  query?: string;
  city?: string;
  lng?: number;
  lat?: number;
  run_isochrone?: boolean;
  run_profile?: boolean;
}): Promise<ParcelDetail> {
  const r = await fetch(apiUrl('api/live-audit'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({ detail: `HTTP ${r.status}` }));
    throw new Error(err.detail || `HTTP ${r.status}`);
  }
  return r.json();
}

export async function postLiveProfile(payload: {
  parcel_id: string;
  poi_id: string;
  lng: number;
  lat: number;
}): Promise<QianyuProfile> {
  const r = await fetch(apiUrl('api/live-profile'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({ detail: `HTTP ${r.status}` }));
    throw new Error(err.detail || `HTTP ${r.status}`);
  }
  const data = await r.json();
  return data.clean_profile;
}

export async function verifyApiKeys(payload: {
  qianyu_key: string;
  amap_server_key: string;
}): Promise<{
  qianyu: { ok: boolean; message: string } | null;
  amap: { ok: boolean; message: string } | null;
}> {
  const r = await fetch(apiUrl('api/verify-keys'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({ detail: `HTTP ${r.status}` }));
    throw new Error(err.detail || `HTTP ${r.status}`);
  }
  return r.json();
}

export async function streamAiDiagnose(
  payload: {
    parcel_id?: string;
    parcel_data?: ParcelDetail;
    question?: string;
    weights?: Record<string, number>;
  },
  onChunk: (token: string) => void,
  signal?: AbortSignal,
): Promise<void> {
  const r = await fetch(apiUrl('api/ai-diagnose'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify(payload),
    signal,
  });
  if (!r.ok || !r.body) throw new Error(`HTTP ${r.status}`);
  const reader = r.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split('\n\n');
    buffer = parts.pop() ?? '';
    for (const part of parts) {
      const line = part.trim();
      if (!line.startsWith('data:')) continue;
      const content = line.slice(5).trim();
      if (content === '[DONE]') return;
      onChunk(content.replace(/<NL>/g, '\n'));
    }
  }
}

export async function postPersonalMap(
  title: string,
  points: Array<{ name: string; lon: number; lat: number; poiId: string }>,
): Promise<PersonalMapInfo> {
  const r = await fetch(apiUrl('api/personal-map'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify({ title, points }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function downloadBriefDocx(
  parcel: ParcelDetail,
  aiMarkdown: string,
): Promise<void> {
  const r = await fetch(apiUrl('api/export-brief-docx'), {
    method: 'POST',
    headers: buildHeaders(true),
    body: JSON.stringify({
      parcel_id: parcel.id,
      parcel_data: parcel,
      ai_markdown: aiMarkdown,
    }),
  });
  if (!r.ok) throw new Error(`导出失败 (HTTP ${r.status})`);
  const blob = await r.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `真途客研_${parcel.name}_分析简报.docx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function fetchAuditLogs(): Promise<AuditLogItem[]> {
  const r = await fetch(apiUrl('api/audit-logs'));
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const data = await r.json();
  return data.items ?? [];
}
