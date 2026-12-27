import { useEffect, useMemo, useRef, useState } from 'react';
import { LineLayer, Marker, PointLayer, PolygonLayer, Popup, Scene, type ILayer } from '@antv/l7';
import { GaodeMap } from '@antv/l7-maps';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Layers,
  Loader2,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { LayerFlags, ModuleKey, ParcelDetail, PoiItem } from '../types';
import { cn } from './ui';

declare global {
  interface Window {
    AMap?: any;
    _AMapSecurityConfig?: { securityJsCode: string };
  }
}

let amapLoaderPromise: Promise<any> | null = null;
function loadAmapSdk(key: string, securityJsCode: string): Promise<any> {
  if (window.AMap) return Promise.resolve(window.AMap);
  if (amapLoaderPromise) return amapLoaderPromise;
  amapLoaderPromise = new Promise((resolve, reject) => {
    if (securityJsCode) {
      window._AMapSecurityConfig = { securityJsCode };
    }
    const script = document.createElement('script');
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(key)}`;
    script.async = true;
    script.onload = () => {
      if (window.AMap) resolve(window.AMap);
      else reject(new Error('AMap SDK loaded without window.AMap'));
    };
    script.onerror = () => reject(new Error('高德地图加载失败，请检查网络连接'));
    document.head.appendChild(script);
  });
  return amapLoaderPromise;
}

function makeCirclePolygon(center: [number, number], radiusM: number, steps = 64): Array<[number, number]> {
  const [lng, lat] = center;
  const latRad = (lat * Math.PI) / 180;
  const dLat = radiusM / 111320;
  const dLng = radiusM / (111320 * Math.cos(latRad));
  const ring: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    ring.push([
      Number((lng + Math.cos(a) * dLng).toFixed(6)),
      Number((lat + Math.sin(a) * dLat).toFixed(6)),
    ]);
  }
  return ring;
}

function ensureClosedRing(ring: Array<[number, number]>): Array<[number, number]> {
  if (ring.length < 3) return ring;
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] === last[0] && first[1] === last[1]) return ring;
  return [...ring, first];
}

export interface MapFocusTarget {
  lng: number;
  lat: number;
  title: string;
  subtitle?: string;
  poi?: PoiItem | null;
  zoom?: number;
}

export interface OutreachPointItem {
  name: string;
  lng: number;
  lat: number;
  channel: string;
}

export interface L7ParcelMapProps {
  amapConfig: { amap_js_key: string; amap_security_js_code: string } | null;
  parcel: ParcelDetail | null;
  activeModule: ModuleKey;
  layers: LayerFlags;
  onToggleLayer: (k: keyof LayerFlags) => void;
  focusTarget: MapFocusTarget | null;
  onLiveSearch: (query: string, withIso: boolean) => Promise<void>;
  onMapPickAudit: (lng: number, lat: number, withIso: boolean) => Promise<void>;
  liveLoading: boolean;
}

const OUTREACH_POINTS_GZ: OutreachPointItem[] = [
  { name: '海珠万达广场（周末外展）', lng: 113.31495, lat: 23.08191, channel: '周末商圈外展' },
  { name: '白鹅潭万象城（周末外展）', lng: 113.23718, lat: 23.09982, channel: '周末商圈外展' },
  { name: '凤阳/赤岗成熟社区群（社区拓客）', lng: 113.3198, lat: 23.0928, channel: '周边社区投放' },
];

export function deriveOutreachMapPoints(parcel: ParcelDetail | null): OutreachPointItem[] {
  if (!parcel) return [];
  if (parcel.id === 'gz-zhonghai') return OUTREACH_POINTS_GZ;
  const reachable = (parcel.pois || []).filter((p) => p.audit?.status !== 'excluded_barrier');
  const malls = reachable.filter((p) => p.category === 'commerce');
  const transits = reachable.filter((p) => p.category === 'transit');
  const picked = [...malls, ...transits, ...reachable].slice(0, 3);
  return picked.map((p, idx) => ({
    name: p.name,
    lng: p.lng,
    lat: p.lat,
    channel: idx === 0 ? '核心商圈外展' : idx === 1 ? '人流枢纽拓客' : '周边生活圈触达',
  }));
}

export function L7ParcelMap({
  amapConfig,
  parcel,
  activeModule,
  layers,
  onToggleLayer,
  focusTarget,
  onLiveSearch,
  onMapPickAudit,
  liveLoading,
}: L7ParcelMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const amapRef = useRef<any>(null);
  const satLayersRef = useRef<any[]>([]);
  const l7LayersRef = useRef<ILayer[]>([]);
  const centerMarkerRef = useRef<any>(null);
  const popupRef = useRef<Popup | null>(null);

  const [sceneReady, setSceneReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [satellite, setSatellite] = useState(false);
  const [pickMode, setPickMode] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [withIso, setWithIso] = useState(false);
  const [legendCollapsed, setLegendCollapsed] = useState(false);

  // Clear stale custom search text whenever switching back to a preset benchmark parcel
  useEffect(() => {
    if (!parcel?.is_live) {
      setSearchText('');
    }
  }, [parcel?.id, parcel?.is_live]);

  const pickModeRef = useRef(pickMode);
  const withIsoRef = useRef(withIso);
  const onPickRef = useRef(onMapPickAudit);
  pickModeRef.current = pickMode;
  withIsoRef.current = withIso;
  onPickRef.current = onMapPickAudit;

  // 1. Initialize AMap 2.0 + AntV L7 Scene once
  useEffect(() => {
    if (!amapConfig?.amap_js_key || !containerRef.current) return;
    let cancelled = false;
    let ro: ResizeObserver | null = null;

    loadAmapSdk(amapConfig.amap_js_key, amapConfig.amap_security_js_code)
      .then((AMap) => {
        if (cancelled || !containerRef.current) return;
        const mapInstance = new AMap.Map(containerRef.current, {
          zoom: 14.2,
          center: [113.310267, 23.079976],
          viewMode: '2D',
          mapStyle: 'amap://styles/whitesmoke',
          resizeEnable: true,
        });
        amapRef.current = mapInstance;

        mapInstance.on('click', (e: any) => {
          if (!pickModeRef.current || !e?.lnglat) return;
          setPickMode(false);
          onPickRef.current(Number(e.lnglat.getLng()), Number(e.lnglat.getLat()), withIsoRef.current);
        });

        const scene = new Scene({
          id: containerRef.current,
          map: new GaodeMap({ mapInstance }),
          logoVisible: false,
          preserveDrawingBuffer: true,
        });
        sceneRef.current = scene;

        scene.on('loaded', () => {
          if (!cancelled) setSceneReady(true);
        });

        ro = new ResizeObserver(() => {
          try {
            mapInstance.resize();
            window.dispatchEvent(new Event('resize'));
          } catch {
            // ignore transient unmount resize
          }
        });
        ro.observe(containerRef.current);
      })
      .catch((err) => {
        if (!cancelled) setMapError(err instanceof Error ? err.message : '地图初始化失败');
      });

    return () => {
      cancelled = true;
      ro?.disconnect();
      if (popupRef.current) {
        try {
          popupRef.current.remove();
        } catch {
          // ignore
        }
        popupRef.current = null;
      }
      if (sceneRef.current) {
        try {
          sceneRef.current.destroy();
        } catch {
          // ignore
        }
        sceneRef.current = null;
      }
      amapRef.current = null;
      setSceneReady(false);
    };
  }, [amapConfig?.amap_js_key, amapConfig?.amap_security_js_code]);

  // 2. Toggle Satellite vs Clean Street Basemap
  useEffect(() => {
    const amap = amapRef.current;
    const AMap = window.AMap;
    if (!amap || !AMap) return;
    if (satellite) {
      if (satLayersRef.current.length === 0) {
        satLayersRef.current = [new AMap.TileLayer.Satellite(), new AMap.TileLayer.RoadNet()];
      }
      satLayersRef.current.forEach((l) => amap.add(l));
    } else {
      satLayersRef.current.forEach((l) => amap.remove(l));
    }
  }, [satellite]);

  // 3. Render AntV L7 WebGL Layers whenever parcel, layers, activeModule, or focusTarget changes
  useEffect(() => {
    const scene = sceneRef.current;
    const amap = amapRef.current;
    const AMap = window.AMap;
    if (!scene || !sceneReady || !parcel) return;

    l7LayersRef.current.forEach((layer) => {
      try {
        scene.removeLayer(layer);
      } catch {
        // ignore
      }
    });
    l7LayersRef.current = [];

    if (popupRef.current) {
      try {
        popupRef.current.remove();
      } catch {
        // ignore
      }
      popupRef.current = null;
    }

    const addL = (layer: ILayer) => {
      scene.addLayer(layer);
      l7LayersRef.current.push(layer);
    };

    const showHover = (lng: number, lat: number, html: string) => {
      if (popupRef.current) {
        try {
          popupRef.current.remove();
        } catch {
          // ignore
        }
      }
      const p = new Popup({ offsets: [0, 8], closeButton: false })
        .setLnglat([lng, lat])
        .setHTML(html);
      scene.addPopup(p);
      popupRef.current = p;
    };

    const hideHover = () => {
      if (popupRef.current) {
        try {
          popupRef.current.remove();
        } catch {
          // ignore
        }
        popupRef.current = null;
      }
    };

    const addPolygon = (
      ring: Array<[number, number]>,
      fillColor: string,
      fillOpacity: number,
      strokeColor: string,
      strokeWidth: number,
      dashed = false,
      zIndex = 1,
    ) => {
      if (!ring || ring.length < 3) return;
      const closed = ensureClosedRing(ring);
      const fc = {
        type: 'FeatureCollection',
        features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [closed] } }],
      };
      const fill = new PolygonLayer({ zIndex })
        .source(fc)
        .shape('fill')
        .color(fillColor)
        .style({ opacity: fillOpacity });
      addL(fill);

      const line = new LineLayer({ zIndex: zIndex + 0.1 })
        .source(fc)
        .shape('line')
        .color(strokeColor)
        .size(strokeWidth)
        .style({
          opacity: 0.9,
          lineType: dashed ? 'dash' : 'solid',
          dashArray: dashed ? [6, 5] : [0, 0],
        });
      addL(line);
    };

    // A. Reachable Zones & Boundaries
    if (layers.iso30 && parcel.isochrone_30m_transit?.length) {
      addPolygon(parcel.isochrone_30m_transit, '#6366F1', 0.08, '#6366F1', 1.4, true, 1);
    }
    if (layers.iso20 && parcel.isochrone_20m_drive?.length) {
      addPolygon(parcel.isochrone_20m_drive, '#0EA5E9', 0.08, '#0284C7', 1.6, true, 2);
    }
    if (layers.iso15 && parcel.isochrone_15m_walk?.length) {
      addPolygon(parcel.isochrone_15m_walk, '#2563EB', 0.14, '#1D4ED8', 2.0, false, 3);
    }
    const showPazhouArcs =
      activeModule === 'crowd' && layers.odArcs && (parcel.pazhou_towers?.length ?? 0) > 0;
    const showCompArcs =
      activeModule === 'compete' && layers.odArcs && (parcel.competitor_overlap?.sales_offices?.length ?? 0) > 1;
    const isCrossPlateView = showPazhouArcs || showCompArcs;

    if (!isCrossPlateView && layers.naiveCircle) {
      const circle = makeCirclePolygon(parcel.center, 1000);
      addPolygon(circle, '#94A3B8', 0.02, '#64748B', 1.5, true, 4);
    }
    if (layers.aoi && parcel.aoi?.polygon?.length >= 3) {
      addPolygon(parcel.aoi.polygon, '#1D4ED8', 0.28, '#1E3A8A', 2.8, false, 5);
    }

    // B. Excluded detour walking routes (Crimson dashed — hidden in macro cross-plate OD views to avoid clutter)
    const pois = parcel.pois || [];
    if (!isCrossPlateView && layers.barriers) {
      const routeFeatures = pois
        .filter((p) => p.audit?.status === 'excluded_barrier' && (p.route_polyline?.length ?? 0) >= 2)
        .map((p) => ({
          type: 'Feature',
          properties: {
            name: p.name,
            highlighted: focusTarget?.poi?.name === p.name ? 1 : 0,
          },
          geometry: { type: 'LineString', coordinates: p.route_polyline },
        }));

      if (routeFeatures.length > 0) {
        const routeLayer = new LineLayer({ zIndex: 7 })
          .source({ type: 'FeatureCollection', features: routeFeatures })
          .shape('line')
          .color('#DC2626')
          .size('highlighted', (h: number) => (h ? 4.2 : 2.2))
          .style({ opacity: 0.85, lineType: 'dash', dashArray: [5, 4] });
        addL(routeLayer);
      }
    }

    // Highlighted reachable POI route if user clicked one
    if (focusTarget?.poi && focusTarget.poi.audit?.status !== 'excluded_barrier' && (focusTarget.poi.route_polyline?.length ?? 0) >= 2) {
      const hiLine = new LineLayer({ zIndex: 8 })
        .source({
          type: 'FeatureCollection',
          features: [{
            type: 'Feature',
            properties: {},
            geometry: { type: 'LineString', coordinates: focusTarget.poi.route_polyline },
          }],
        })
        .shape('line')
        .color('#1D4ED8')
        .size(3.8)
        .style({ opacity: 0.92 });
      addL(hiLine);
    }

    // C. WebGL Animated Commute & Competitor Arcs (strictly scoped by active module so lines never tangle!)
    if (showPazhouArcs && parcel.pazhou_towers) {
      const arcData = parcel.pazhou_towers.map((t) => ({
        name: t.name,
        fromLng: t.lng,
        fromLat: t.lat,
        toLng: parcel.center[0],
        toLat: parcel.center[1],
      }));
      const baseOdLayer = new LineLayer({ zIndex: 8.8 })
        .source(arcData, {
          parser: { type: 'json', x: 'fromLng', y: 'fromLat', x1: 'toLng', y1: 'toLat' },
        })
        .shape('arc')
        .size(1.6)
        .color('#2563EB')
        .style({ opacity: 0.35, thetaOffset: 0.32 });
      addL(baseOdLayer);

      const odLayer = new LineLayer({ zIndex: 9 })
        .source(arcData, {
          parser: { type: 'json', x: 'fromLng', y: 'fromLat', x1: 'toLng', y1: 'toLat' },
        })
        .shape('arc')
        .size(2.6)
        .color('#1D4ED8')
        .style({ opacity: 0.9, thetaOffset: 0.32 })
        .animate({ enable: true, interval: 0.25, duration: 2.8, trailLength: 0.55 });
      addL(odLayer);

      const towerPts = new PointLayer({ zIndex: 11 })
        .source(parcel.pazhou_towers, { parser: { type: 'json', x: 'lng', y: 'lat' } })
        .shape('circle')
        .size(7)
        .color('#059669')
        .style({ stroke: '#FFFFFF', strokeWidth: 2, opacity: 0.95 });
      towerPts.on('mousemove', (ev: any) => {
        const d = ev.feature;
        showHover(d.lng, d.lat, `<div style="font-size:12px"><b style="color:#059669">${d.name}</b><div style="color:#64748B;margin-top:2px">核心产业办公客源地 · 驾车约 16 分钟可达</div></div>`);
      });
      towerPts.on('mouseout', hideHover);
      addL(towerPts);
    }

    if (showCompArcs && parcel.competitor_overlap) {
      const offices = parcel.competitor_overlap.sales_offices;
      const selfOffice = offices[0];
      const rivals = offices.slice(1);
      const compArcs = rivals.map((r, idx) => {
        const pair = parcel.competitor_overlap?.pairs?.[idx];
        return {
          name: r.name,
          overlap: pair?.overlap_rate_pct ?? 0,
          shared: pair?.shared_devices ?? 0,
          color: idx === 0 ? '#DC2626' : '#059669',
          fromLng: selfOffice.lng,
          fromLat: selfOffice.lat,
          toLng: r.lng,
          toLat: r.lat,
        };
      });
      const baseCompArc = new LineLayer({ zIndex: 9.8 })
        .source(compArcs, {
          parser: { type: 'json', x: 'fromLng', y: 'fromLat', x1: 'toLng', y1: 'toLat' },
        })
        .shape('arc')
        .size(2.0)
        .color('color')
        .style({ opacity: 0.4, thetaOffset: 0.28 });
      addL(baseCompArc);

      const compArcLayer = new LineLayer({ zIndex: 10 })
        .source(compArcs, {
          parser: { type: 'json', x: 'fromLng', y: 'fromLat', x1: 'toLng', y1: 'toLat' },
        })
        .shape('arc')
        .size(3.2)
        .color('color')
        .style({ opacity: 0.92, thetaOffset: 0.28 })
        .animate({ enable: true, interval: 0.3, duration: 3.0, trailLength: 0.55 });
      addL(compArcLayer);

      const officePts = new PointLayer({ zIndex: 12 })
        .source(offices, { parser: { type: 'json', x: 'lng', y: 'lat' } })
        .shape('circle')
        .size(9)
        .color('id', (id: string) => (id === 'so-zhonghai' ? '#1D4ED8' : id === 'so-tianyi' ? '#DC2626' : '#059669'))
        .style({ stroke: '#FFFFFF', strokeWidth: 2.5 });
      officePts.on('mousemove', (ev: any) => {
        const d = ev.feature;
        showHover(
          d.lng,
          d.lat,
          `<div style="font-size:12px"><b>${d.name}</b><div style="color:#64748B;margin-top:2px">${d.role} · 近30天到访 ${Number(d.devices || 0).toLocaleString()} 人</div></div>`,
        );
      });
      officePts.on('mouseout', hideHover);
      addL(officePts);
    }

    // Green Outreach Pins on Compete Module (for ALL parcels!)
    if (activeModule === 'compete') {
      const outPoints = deriveOutreachMapPoints(parcel);
      if (outPoints.length > 0) {
        const outPts = new PointLayer({ zIndex: 11.2 })
          .source(outPoints, { parser: { type: 'json', x: 'lng', y: 'lat' } })
          .shape('circle')
          .size(7.5)
          .color('#10B981')
          .style({ stroke: '#FFFFFF', strokeWidth: 2 });
        outPts.on('mousemove', (ev: any) => {
          const d = ev.feature;
          showHover(d.lng, d.lat, `<div style="font-size:12px"><b style="color:#059669">${d.name}</b><div style="color:#64748B;margin-top:2px">推荐线下拓客点 · ${d.channel}</div></div>`);
        });
        outPts.on('mouseout', hideHover);
        addL(outPts);
      }
    }

    // D. POI Points (Clean / Friction / Excluded — hidden in macro cross-plate OD views so parcel stays legible)
    const poiData = isCrossPlateView
      ? []
      : pois
          .filter((p) => layers.barriers || p.audit?.status !== 'excluded_barrier')
          .map((p) => {
        const isFerry = Boolean(
          p.audit?.barrier_type?.includes('轮渡') ||
          p.audit?.walk_types?.some((w) => w.code === '30'),
        );
        return {
          name: p.name,
          category: p.category,
          lng: p.lng,
          lat: p.lat,
          status: p.audit?.status || 'reachable_clean',
          straight_m: p.straight_m,
          walk_m: p.walk_m,
          walk_min: p.walk_min,
          prd: p.audit?.prd ?? 1,
          isFerry,
          barrier_type: p.audit?.barrier_type || '顺畅直达',
        };
      });

    if (poiData.length > 0) {
      const poiLayer = new PointLayer({ zIndex: 10 })
        .source(poiData, { parser: { type: 'json', x: 'lng', y: 'lat' } })
        .shape('circle')
        .size('status', (s: string) => (s === 'excluded_barrier' ? 7.5 : 6))
        .color('status', (s: string) =>
          s === 'excluded_barrier' ? '#DC2626' : s === 'reachable_friction' ? '#D97706' : '#1D4ED8',
        )
        .style({ stroke: '#FFFFFF', strokeWidth: 2, opacity: 0.95 });

      poiLayer.on('mousemove', (ev: any) => {
        const d = ev.feature;
        const badge =
          d.status === 'excluded_barrier'
            ? `<span style="color:#DC2626;font-weight:600">${d.isFerry ? '隔江需乘轮渡 · 已剔除' : `受阻剔除 · 绕行 ${Number(d.prd).toFixed(1)} 倍`}</span>`
            : d.status === 'reachable_friction'
              ? `<span style="color:#D97706;font-weight:600">需走过街天桥 / 地下通道</span>`
              : `<span style="color:#1D4ED8;font-weight:600">道路顺畅直达</span>`;
        showHover(
          d.lng,
          d.lat,
          `<div style="font-size:12px"><b>${d.name}</b><div style="margin-top:2px">${badge}</div><div style="color:#64748B;margin-top:2px">距小区边界 ${d.straight_m}米 → 实际步行 ${d.walk_m}米（约 ${d.walk_min} 分钟）</div></div>`,
        );
      });
      poiLayer.on('mouseout', hideHover);
      addL(poiLayer);
    }

    // E. Purple Unfavorable Facility (NIMBY) Points
    const nimbyItems = parcel.nimby_audit?.items || [];
    if (!isCrossPlateView && layers.nimby && nimbyItems.length > 0) {
      const nimbyLayer = new PointLayer({ zIndex: 11 })
        .source(nimbyItems, { parser: { type: 'json', x: 'lng', y: 'lat' } })
        .shape('triangle')
        .size(8)
        .color('#7C3AED')
        .style({ stroke: '#FFFFFF', strokeWidth: 1.8, opacity: 0.95 });
      nimbyLayer.on('mousemove', (ev: any) => {
        const d = ev.feature;
        showHover(
          d.lng,
          d.lat,
          `<div style="font-size:12px"><b style="color:#7C3AED">周边不利因素 · ${d.name}</b><div style="color:#64748B;margin-top:2px">${d.category} · 距小区边界 ${d.boundary_dist_m}米 · ${d.severity}影响（${d.deduct}分）</div></div>`,
        );
      });
      nimbyLayer.on('mouseout', hideHover);
      addL(nimbyLayer);
    }

    // F. Parcel Center Clean Short Pill Badge (rendered via L7 DOM Marker so it sits ABOVE WebGL POI dots)
    if (sceneRef.current) {
      if (centerMarkerRef.current) {
        try {
          centerMarkerRef.current.remove();
        } catch {
          // ignore
        }
        centerMarkerRef.current = null;
      }
      const shortName = parcel.name.split('（')[0].split('(')[0].trim();
      const el = document.createElement('div');
      el.textContent = shortName;
      Object.assign(el.style, {
        backgroundColor: '#0F172A',
        color: '#FFFFFF',
        border: '1.5px solid #FFFFFF',
        borderRadius: '7px',
        padding: '2px 8px',
        fontSize: '11px',
        fontWeight: '600',
        lineHeight: '16px',
        whiteSpace: 'nowrap',
        boxShadow: '0 4px 12px rgba(15,23,42,0.24)',
        pointerEvents: 'none',
      });
      const marker = new Marker({ element: el, offsets: [0, 8] }).setLnglat({
        lng: parcel.center[0],
        lat: parcel.center[1],
      });
      sceneRef.current.addMarker(marker);
      centerMarkerRef.current = marker;
    }
  }, [sceneReady, parcel, layers, activeModule, focusTarget]);

  // 4. Center map when parcel ID changes
  const parcelId = parcel?.id;
  useEffect(() => {
    const amap = amapRef.current;
    if (!amap || !parcel) return;
    const zoom = activeModule === 'compete' && parcel.competitor_overlap ? 12.8 : 14.1;
    amap.setZoomAndCenter(zoom, parcel.center, false, 350);
  }, [parcelId, parcel?.center?.[0], parcel?.center?.[1]]);

  useEffect(() => {
    const amap = amapRef.current;
    if (!amap || !parcel) return;
    if ((activeModule === 'compete' && layers.odArcs && parcel.competitor_overlap) || (activeModule === 'crowd' && layers.odArcs && parcel.pazhou_towers?.length)) {
      amap.setZoomAndCenter(12.85, [parcel.center[0] + 0.02, parcel.center[1] + 0.008], false, 350);
    } else {
      amap.setZoomAndCenter(14.1, parcel.center, false, 350);
    }
  }, [activeModule, layers.odArcs]);

  // 5. Fly to focused target when user clicks a sidebar item; clear popup when focusTarget becomes null
  useEffect(() => {
    const amap = amapRef.current;
    const scene = sceneRef.current;
    if (!amap || !scene) return;
    if (popupRef.current) {
      try {
        popupRef.current.remove();
      } catch {
        // ignore
      }
      popupRef.current = null;
    }
    if (!focusTarget) return;
    amap.setZoomAndCenter(focusTarget.zoom ?? 15.2, [focusTarget.lng, focusTarget.lat], false, 350);
    const p = new Popup({ offsets: [0, 10], closeButton: true })
      .setLnglat([focusTarget.lng, focusTarget.lat])
      .setHTML(
        `<div style="font-size:12px"><b>${focusTarget.title}</b>${
          focusTarget.subtitle ? `<div style="color:#64748B;margin-top:2px">${focusTarget.subtitle}</div>` : ''
        }</div>`,
      );
    scene.addPopup(p);
    popupRef.current = p;
  }, [focusTarget]);

  const handleZoomIn = () => {
    amapRef.current?.zoomIn?.();
  };

  const handleZoomOut = () => {
    amapRef.current?.zoomOut?.();
  };

  const handleResetView = () => {
    if (!amapRef.current || !parcel) return;
    amapRef.current.setZoomAndCenter(14.1, parcel.center, false, 350);
  };

  const handleSubmitSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    if (!q || liveLoading) return;
    await onLiveSearch(q, withIso);
  };

  const barrierCount = useMemo(
    () => (parcel?.pois || []).filter((p) => p.audit?.status === 'excluded_barrier').length,
    [parcel],
  );
  const nimbyCount = parcel?.nimby_audit?.items?.length ?? 0;

  const isMacroOdLegend =
    (activeModule === 'crowd' && layers.odArcs && Boolean(parcel?.pazhou_towers?.length)) ||
    (activeModule === 'compete' && layers.odArcs && Boolean(parcel?.competitor_overlap));

  const legendRows = useMemo(
    () => [
      {
        key: 'aoi' as const,
        label: '小区用地边界',
        swatchType: 'polygon' as const,
        color: '#1D4ED8',
      },
      {
        key: 'iso15' as const,
        label: '15分钟步行圈',
        swatchType: 'polygon' as const,
        color: '#3B82F6',
        show: !isMacroOdLegend && Boolean(parcel?.isochrone_15m_walk?.length),
      },
      {
        key: 'iso20' as const,
        label: '20分钟驾车圈',
        swatchType: 'polygon' as const,
        color: '#0284C7',
        show: !isMacroOdLegend && Boolean(parcel?.isochrone_20m_drive?.length),
      },
      {
        key: 'iso30' as const,
        label: '30分钟公交圈',
        swatchType: 'polygon' as const,
        color: '#6366F1',
        show: !isMacroOdLegend && Boolean(parcel?.isochrone_30m_transit?.length),
      },
      {
        key: 'naiveCircle' as const,
        label: '传统1公里画圆',
        swatchType: 'dashed' as const,
        color: '#64748B',
        show: !isMacroOdLegend,
      },
      {
        key: 'barriers' as const,
        label: '受阻绕行路线',
        swatchType: 'dashed' as const,
        color: '#DC2626',
        count: barrierCount > 0 ? barrierCount : undefined,
        show: !isMacroOdLegend,
      },
      {
        key: 'nimby' as const,
        label: '周边不利因素',
        swatchType: 'diamond' as const,
        color: '#7C3AED',
        count: nimbyCount > 0 ? nimbyCount : undefined,
        show: !isMacroOdLegend,
      },
      {
        key: 'odArcs' as const,
        label: activeModule === 'compete' ? '竞品与拓客连线' : '产业客源连线',
        swatchType: 'line' as const,
        color: activeModule === 'compete' ? '#059669' : '#2563EB',
        show:
          (activeModule === 'crowd' && Boolean(parcel?.pazhou_towers?.length)) ||
          (activeModule === 'compete' && Boolean(parcel?.competitor_overlap)),
      },
    ],
    [parcel, barrierCount, nimbyCount, activeModule, isMacroOdLegend],
  );

  return (
    <div className="relative h-full w-full select-none">
      <div
        ref={containerRef}
        className={cn('h-full w-full', pickMode && 'cursor-crosshair')}
      />

      {mapError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/95 p-6 text-center text-sm text-rose-600">
          {mapError}
        </div>
      ) : null}

      {/* Top-Left Unified MapToolbar (aligned with poly_vanguard_new MapToolbar) */}
      <div
        aria-label="地图检索与范围工具"
        className="absolute top-3.5 left-3.5 z-30 flex max-w-[calc(100%-4rem)] flex-wrap items-center gap-1 rounded-[10px] border border-black/10 bg-white/95 p-1.5 shadow-[0_4px_18px_rgba(34,39,60,0.12)] backdrop-blur"
      >
        <form onSubmit={handleSubmitSearch} className="flex items-center gap-1.5 pl-1">
          <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="输入全国任意小区、楼盘或地块..."
            className="w-48 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <label
            className="flex h-7 cursor-pointer items-center gap-1 rounded-md border border-slate-200 px-2 text-[11px] text-slate-600 transition-colors hover:bg-slate-50"
            title="勾选后同时绘制 15 分钟真实步行可达范围（预计增加 8–12 秒）"
          >
            <input
              type="checkbox"
              checked={withIso}
              onChange={(e) => setWithIso(e.target.checked)}
              className="h-3 w-3 accent-blue-700"
            />
            步行圈
          </label>
          <button
            type="submit"
            disabled={liveLoading || !searchText.trim()}
            className="inline-flex h-7 items-center gap-1 rounded-md bg-[#1D4ED8] px-2.5 text-xs font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {liveLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            {liveLoading ? '分析中' : '开始分析'}
          </button>
        </form>

        <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setPickMode((v) => !v)}
          className={cn(
            'inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium transition-colors',
            pickMode
              ? 'bg-blue-50 text-[#1D4ED8] shadow-[inset_0_0_0_1px_#93C5FD]'
              : 'text-[#4f5157] hover:bg-slate-100 hover:text-slate-900',
          )}
          title="在地图上直接点击任意位置分析周边真实配套"
        >
          <MapPin className="h-3.5 w-3.5" />
          {pickMode ? '点击地图选点' : '地图选点'}
        </button>

        <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setSatellite((v) => !v)}
          className={cn(
            'inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium transition-colors',
            satellite
              ? 'bg-slate-900 text-white'
              : 'text-[#4f5157] hover:bg-slate-100 hover:text-slate-900',
          )}
          title="切换街道底图与高清卫星影像"
        >
          <Layers className="h-3.5 w-3.5" />
          {satellite ? '街道图' : '卫星图'}
        </button>
      </div>

      {/* Top-Right Vertical MapViewControls (aligned with poly_vanguard_new MapViewControls) */}
      <div
        data-testid="map-view-controls"
        className="absolute top-3.5 right-3.5 z-30 flex flex-col gap-1"
      >
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="放大地图"
          title="放大地图"
          className="inline-flex size-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <Plus size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="缩小地图"
          title="缩小地图"
          className="inline-flex size-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <Minus size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleResetView}
          aria-label="回到当前地块中心视野"
          title="回到当前地块中心视野"
          className="inline-flex size-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <RotateCcw size={14} aria-hidden="true" />
        </button>
      </div>

      {pickMode ? (
        <div className="pointer-events-none absolute top-16 left-3.5 z-30 flex items-center gap-2 rounded-lg bg-slate-900/95 px-3 py-1.5 text-xs font-medium text-white shadow-[0_6px_18px_rgba(34,39,60,0.28)]">
          <Crosshair className="h-3.5 w-3.5 text-blue-400" />
          <span>请在地图上点击目标地块位置（再次点「点击地图选点」可取消）</span>
        </div>
      ) : null}

      {/* Bottom-Right Floating MapLegendCard (aligned with poly_vanguard_new MapLegendCard + MapLayerLegend) */}
      <div
        data-testid="map-legend"
        aria-label="图层与图例"
        className={cn(
          'absolute right-3.5 bottom-3.5 z-30 rounded-lg border border-black/10 bg-white/95 px-3 pt-2 pb-2.5 shadow-[0_4px_18px_rgba(34,39,60,0.12)] backdrop-blur',
          legendCollapsed ? 'w-auto min-w-36 pb-2' : 'w-52 max-w-[calc(100%-2rem)]',
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between gap-2',
            !legendCollapsed && 'border-b border-slate-200 pb-1.5',
          )}
        >
          <p className="text-xs leading-5 font-semibold text-[#35373c]">图层与图例</p>
          <button
            type="button"
            aria-label={legendCollapsed ? '展开图层与图例' : '收起图层与图例'}
            title={legendCollapsed ? '展开图层与图例' : '收起图层与图例'}
            aria-expanded={!legendCollapsed}
            onClick={() => setLegendCollapsed((v) => !v)}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50"
          >
            {legendCollapsed ? (
              <ChevronDown size={14} aria-hidden="true" />
            ) : (
              <ChevronUp size={14} aria-hidden="true" />
            )}
          </button>
        </div>

        {!legendCollapsed ? (
          <div className="space-y-1 pt-1.5">
            {legendRows
              .filter((r) => r.show !== false)
              .map((row) => {
                const active = layers[row.key];
                return (
                  <label
                    key={row.key}
                    className="flex cursor-pointer items-center justify-between gap-2 text-left"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => onToggleLayer(row.key)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex size-3.5 shrink-0 items-center justify-center rounded-[3.5px] border-[1.5px] transition-colors',
                          active
                            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                            : 'border-slate-300 bg-white text-transparent',
                        )}
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span className={cn('inline-flex w-3.5 shrink-0 items-center justify-center', !active && 'opacity-40')}>
                        {row.swatchType === 'polygon' ? (
                          <span
                            className="inline-block size-3 rounded-[3px] border-[1.5px]"
                            style={{
                              borderColor: row.color,
                              backgroundColor: `${row.color}26`,
                            }}
                          />
                        ) : row.swatchType === 'dashed' ? (
                          <span
                            className="inline-block h-0 w-3.5 border-t-2 border-dashed"
                            style={{ borderColor: row.color }}
                          />
                        ) : row.swatchType === 'line' ? (
                          <span
                            className="inline-block h-0 w-3.5 border-t-2"
                            style={{ borderColor: row.color }}
                          />
                        ) : (
                          <span
                            className="inline-block size-2.5 rotate-45 rounded-[2px] border border-black/10"
                            style={{ backgroundColor: row.color }}
                          />
                        )}
                      </span>
                      <span
                        className={cn(
                          'truncate text-xs leading-4',
                          active ? 'font-medium text-[#35373c]' : 'text-slate-400',
                        )}
                      >
                        {row.label}
                      </span>
                    </span>
                    {row.count !== undefined ? (
                      <span className="shrink-0 text-[11px] font-medium tabular-nums text-slate-500">
                        {row.count}
                      </span>
                    ) : null}
                  </label>
                );
              })}

            {/* Static Point Color Key */}
            <div className="mt-1.5 border-t border-slate-100 pt-1.5">
              {activeModule === 'compete' && layers.odArcs ? (
                <div className="flex items-center justify-between text-[11px] leading-4 text-[#55575d]">
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#1D4ED8]" />
                    本案售楼部
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#059669]" />
                    推荐拓客点
                  </span>
                </div>
              ) : activeModule === 'crowd' && layers.odArcs ? (
                <div className="flex items-center justify-between text-[11px] leading-4 text-[#55575d]">
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#059669]" />
                    总部写字楼
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#1D4ED8]" />
                    目标小区
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between text-[11px] leading-4 text-[#55575d]">
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#1D4ED8]" />
                    直达
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#D97706]" />
                    天桥/地道
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block size-2 rounded-full bg-[#DC2626]" />
                    受阻
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
