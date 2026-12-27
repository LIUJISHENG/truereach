export type ModuleKey = 'spatial' | 'crowd' | 'compete' | 'report';

export interface ParcelSummary {
  id: string;
  city: string;
  district: string;
  plate: string;
  name: string;
  subtitle: string;
  center: [number, number];
  scores: SymbiosisScores;
  purchasing_power_index?: number | null;
  recommended_tier?: string | null;
  has_500m_noise_comparison?: boolean;
  has_full10_enrichment?: boolean;
  nimby_count?: number;
  nimby_deduct?: number;
}

export interface CategoryScore {
  naive_score: number;
  net_score: number;
  delta: number;
  weight: number;
  total_candidates?: number;
  excluded_pseudo_count?: number;
}

export interface SymbiosisScores {
  naive_circle_score: number;
  truereach_net_score: number;
  illusion_gap: number;
  excluded_total: number;
  friction_total: number;
  reachable_total?: number;
  categories?: Record<string, CategoryScore>;
}

export interface PoiAudit {
  status: 'excluded_barrier' | 'reachable_friction' | 'reachable_clean';
  prd: number;
  barrier_type: string;
  reason: string;
  walk_types?: Array<{ code: string; label: string }>;
}

export interface PoiItem {
  id?: string;
  name: string;
  category: string;
  lng: number;
  lat: number;
  address?: string;
  tier_weight?: number;
  centroid_straight_m?: number;
  boundary_origin?: [number, number];
  straight_m: number;
  walk_m: number;
  walk_min: number;
  in_isochrone_15m?: boolean;
  route_polyline?: Array<[number, number]>;
  audit: PoiAudit;
}

export interface NimbyItem {
  name: string;
  category: string;
  lng: number;
  lat: number;
  boundary_dist_m: number;
  severity: '强' | '中' | '弱';
  deduct: number;
  address?: string;
}

export interface NimbyAudit {
  total_deduct: number;
  count: number;
  items: NimbyItem[];
}

export interface CbdCommute {
  name: string;
  lng: number;
  lat: number;
  drive_min: number;
  drive_km: number;
  transit_min: number;
}

export interface Grid100mVitality {
  grid_count: number;
  resident_ratio_pct: number;
  work_ratio_pct: number;
  weekend_vs_weekday_ratio: number;
  verdict: string;
  weekday_peak: string;
  weekend_peak: string;
  daytime_share_weekday_pct: number;
  daytime_share_weekend_pct: number;
  source?: string;
}

export interface RankItem {
  name: string;
  code?: string;
  pct: number;
}

export interface QianyuProfile {
  total_devices: number;
  dimension_count: number;
  purchasing_power_index: number;
  recommended_product_tier: string;
  noise_diagnostics: {
    taxi_driver_pct: number;
    truck_driver_pct: number;
    delivery_rider_pct: number;
    transit_driver_noise_pct: number;
    noise_level: string;
  };
  summary_kpis: {
    asset_top2_pct: number;
    consume_top2_pct: number;
    house_4w_plus_pct: number;
    house_6w_plus_pct: number;
    house_10w_plus_pct: number;
    phone_6k_plus_pct: number;
    phone_10k_plus_pct: number;
    master_phd_pct: number;
    car_owner_pct: number;
    married_pct: number;
    has_child_pct: number;
    prime_buyer_age_30_49_pct: number;
    net_white_collar_pct: number;
    high_end_mall_visit_pct: number;
    high_end_hotel_visit_pct: number;
    high_end_sport_visit_pct: number;
    commute_within_5km_pct: number;
  };
  distributions: {
    gender: Record<string, number>;
    age: Record<string, number>;
    education: Record<string, number>;
    asset_level: Record<string, number>;
    consume_level: Record<string, number>;
    house_price_tier: Record<string, number>;
    phone_price_tier: Record<string, number>;
    commute_distance: Record<string, number>;
    child_age: Record<string, number>;
    top_occupations: RankItem[];
    top_industries: RankItem[];
  };
  origins: {
    resident_biz_circles: RankItem[];
    active_biz_circles: RankItem[];
    resident_districts: RankItem[];
    resident_cities: RankItem[];
  };
  fingerprints: {
    top_apps: RankItem[];
    auto_sales_brands: RankItem[];
    commercial_residential_brands: RankItem[];
    visited_malls: RankItem[];
    medical_brands: RankItem[];
    phone_models: RankItem[];
  };
}

export interface SalesOfficeItem {
  id: string;
  name: string;
  role: string;
  poi_id: string;
  lng: number;
  lat: number;
  devices: number;
  profile: QianyuProfile;
}

export interface OverlapPair {
  pair_id: string;
  target_name: string;
  relation: string;
  self_devices: number;
  comp_devices: number;
  merged_dedup_devices: number;
  shared_devices: number;
  overlap_rate_pct: number;
}

export interface CompetitorOverlap {
  window: string;
  sales_offices: SalesOfficeItem[];
  pairs: OverlapPair[];
}

export interface PersonalMapInfo {
  schema_url: string;
  qrcode_url: string;
  qrcode_data_uri?: string;
  trace_id?: string;
}

export interface ParcelDetail {
  id: string;
  is_live?: boolean;
  city: string;
  district: string;
  plate: string;
  name: string;
  subtitle: string;
  center: [number, number];
  formatted_address?: string;
  aoi: {
    id?: string;
    name: string;
    area_sqm: number;
    polygon: Array<[number, number]>;
    source: string;
  };
  isochrone_15m_walk?: Array<[number, number]>;
  isochrone_20m_drive?: Array<[number, number]>;
  isochrone_30m_transit?: Array<[number, number]>;
  scores: SymbiosisScores;
  pois: PoiItem[];
  nimby_audit?: NimbyAudit;
  cbd_commutes?: CbdCommute[];
  grid_100m_vitality?: Grid100mVitality;
  clean_profile?: QianyuProfile | null;
  profile_mode?: string;
  raw_circle_500m_profile?: QianyuProfile | null;
  night_residents_profile?: QianyuProfile | null;
  pazhou_office_profile?: QianyuProfile | null;
  pazhou_towers?: Array<{ name: string; lng: number; lat: number }>;
  competitor_overlap?: CompetitorOverlap | null;
  personal_map?: PersonalMapInfo;
}

export interface AuditLogItem {
  timestamp?: string;
  provider?: string;
  mcp_tool?: string;
  endpoint?: string;
  trace_id?: string;
  task_id?: string;
  latency_ms?: number;
  credits?: number;
  params_summary?: string;
  status?: string;
}

export interface LayerFlags {
  aoi: boolean;
  iso15: boolean;
  iso20: boolean;
  iso30: boolean;
  naiveCircle: boolean;
  barriers: boolean;
  nimby: boolean;
  odArcs: boolean;
}
