import fs from 'fs/promises';
import path from 'path';

export const FREE_EGRESS_LIMIT_BYTES = 5 * 1024 * 1024 * 1024; // 5.00 GB free quota
export const WARNING_THRESHOLD_BYTES = Math.round(3.5 * 1024 * 1024 * 1024); // 3.50 GB (70% alert)

interface MonthlyEgressState {
  month: string; // YYYY-MM
  trackedBytes: number;
  queryCounts: Record<string, number>;
  cacheHits: Record<string, number>;
  isRestricted: boolean;
  lastRestrictedAt?: string | null;
  lastUpdatedAt: string;
}

export interface EgressSummary {
  month: string;
  trackedBytes: number;
  trackedMB: number;
  trackedGB: number;
  freeLimitGB: number;
  warningThresholdGB: number;
  percentOfLimit: number;
  isWarning: boolean;
  isRestricted: boolean;
  lastRestrictedAt?: string | null;
  totalQueries: number;
  totalCacheHits: number;
  cacheHitRatePercent: number;
  queryCounts: Record<string, number>;
  cacheHits: Record<string, number>;
  alertMessage: string | null;
  lastUpdatedAt: string;
}

function getCurrentMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

let state: MonthlyEgressState = {
  month: getCurrentMonth(),
  trackedBytes: 0,
  queryCounts: {},
  cacheHits: {},
  isRestricted: false,
  lastRestrictedAt: null,
  lastUpdatedAt: new Date().toISOString(),
};

let initialized = false;
let lastPersistAt = 0;
let lastAlertLoggedAt = 0;

function getUsageFilePath(): string {
  if (process.env.VERCEL) {
    return path.join('/tmp', 'fidetv_egress_usage.json');
  }
  return path.resolve(process.cwd(), 'data', 'egress_usage.json');
}

function rollMonthIfNeeded() {
  const currentMonth = getCurrentMonth();
  if (state.month !== currentMonth) {
    state = {
      month: currentMonth,
      trackedBytes: 0,
      queryCounts: {},
      cacheHits: {},
      isRestricted: false,
      lastRestrictedAt: null,
      lastUpdatedAt: new Date().toISOString(),
    };
  }
}

async function ensureLoaded() {
  if (initialized) return;
  initialized = true;
  try {
    const raw = await fs.readFile(getUsageFilePath(), 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.month === getCurrentMonth()) {
      state = {
        month: parsed.month,
        trackedBytes: Number(parsed.trackedBytes) || 0,
        queryCounts: parsed.queryCounts || {},
        cacheHits: parsed.cacheHits || {},
        isRestricted: Boolean(parsed.isRestricted),
        lastRestrictedAt: parsed.lastRestrictedAt || null,
        lastUpdatedAt: parsed.lastUpdatedAt || new Date().toISOString(),
      };
    }
  } catch {
    // No persisted usage file yet
  }
}

function schedulePersist() {
  const now = Date.now();
  if (now - lastPersistAt < 10_000) return;
  lastPersistAt = now;
  const target = getUsageFilePath();
  fs.mkdir(path.dirname(target), { recursive: true })
    .then(() => fs.writeFile(target, JSON.stringify(state, null, 2), 'utf8'))
    .catch(() => {});
}

export function recordSupabaseEgress(source: string, payload: unknown): void {
  void ensureLoaded();
  rollMonthIfNeeded();

  let bytes = 0;
  try {
    bytes = payload ? Buffer.byteLength(JSON.stringify(payload), 'utf8') : 0;
  } catch {
    bytes = 0;
  }

  state.trackedBytes += bytes;
  state.queryCounts[source] = (state.queryCounts[source] || 0) + 1;
  state.lastUpdatedAt = new Date().toISOString();

  if (state.trackedBytes >= WARNING_THRESHOLD_BYTES) {
    const now = Date.now();
    if (now - lastAlertLoggedAt > 15 * 60 * 1000) {
      lastAlertLoggedAt = now;
      const gb = (state.trackedBytes / (1024 * 1024 * 1024)).toFixed(2);
      const pct = ((state.trackedBytes / FREE_EGRESS_LIMIT_BYTES) * 100).toFixed(1);
      console.warn(
        `[EGRESS ALERT] Monthly Supabase egress tracked at ${gb} GB (${pct}% of 5.00 GB free quota — exceeded 3.50 GB / 70% threshold).`
      );
    }
  }

  schedulePersist();
}

export function recordCacheHit(source: string): void {
  void ensureLoaded();
  rollMonthIfNeeded();
  state.cacheHits[source] = (state.cacheHits[source] || 0) + 1;
  state.lastUpdatedAt = new Date().toISOString();
  schedulePersist();
}

export function isQuotaRestricted(): boolean {
  rollMonthIfNeeded();
  return state.isRestricted;
}

export function markQuotaRestricted(): void {
  void ensureLoaded();
  rollMonthIfNeeded();
  state.isRestricted = true;
  state.lastRestrictedAt = new Date().toISOString();
  state.lastUpdatedAt = new Date().toISOString();
  schedulePersist();
}

export async function getEgressSummary(): Promise<EgressSummary> {
  await ensureLoaded();
  rollMonthIfNeeded();

  const totalQueries = Object.values(state.queryCounts).reduce((a, b) => a + b, 0);
  const totalCacheHits = Object.values(state.cacheHits).reduce((a, b) => a + b, 0);
  const totalRequests = totalQueries + totalCacheHits;
  const cacheHitRatePercent =
    totalRequests > 0 ? Number(((totalCacheHits / totalRequests) * 100).toFixed(1)) : 100;

  const trackedMB = Number((state.trackedBytes / (1024 * 1024)).toFixed(2));
  const trackedGB = Number((state.trackedBytes / (1024 * 1024 * 1024)).toFixed(4));
  const percentOfLimit = Number(((state.trackedBytes / FREE_EGRESS_LIMIT_BYTES) * 100).toFixed(2));
  const isWarning = state.trackedBytes >= WARNING_THRESHOLD_BYTES || state.isRestricted;

  let alertMessage: string | null = null;
  if (state.isRestricted) {
    alertMessage =
      'Supabase quota restriction (exceed_egress_quota) was encountered. Serving from server/CDN cache until monthly reset or upgrade.';
  } else if (state.trackedBytes >= WARNING_THRESHOLD_BYTES) {
    alertMessage = `Warning: Monthly tracked egress reached ${trackedGB.toFixed(2)} GB (${percentOfLimit}% of 5 GB free quota — past the 3.5 GB / 70% threshold).`;
  }

  return {
    month: state.month,
    trackedBytes: state.trackedBytes,
    trackedMB,
    trackedGB,
    freeLimitGB: 5,
    warningThresholdGB: 3.5,
    percentOfLimit,
    isWarning,
    isRestricted: state.isRestricted,
    lastRestrictedAt: state.lastRestrictedAt,
    totalQueries,
    totalCacheHits,
    cacheHitRatePercent,
    queryCounts: { ...state.queryCounts },
    cacheHits: { ...state.cacheHits },
    alertMessage,
    lastUpdatedAt: state.lastUpdatedAt,
  };
}
