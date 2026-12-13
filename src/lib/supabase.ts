/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import { safeLocalStorage } from './storage';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.'
  );
}

// Note: If you don't have Supabase credentials yet, these will be undefined
// and most Supabase calls will fail. The app will show a setup message.
let supabaseClient: any = null;

const dummyClient = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    signInWithPassword: async () => ({ data: { user: null }, error: { message: 'Supabase not configured' } }),
    signUp: async () => ({ data: { user: null }, error: { message: 'Supabase not configured' } }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
  },
  from: () => ({
    select: () => ({ 
      eq: () => ({ single: async () => ({ data: null, error: 'Supabase not configured' }) }),
      maybeSingle: async () => ({ data: null, error: 'Supabase not configured' }),
    }),
    insert: () => ({ select: async () => ({ data: null, error: 'Supabase not configured' }) }),
    update: async () => ({ data: null, error: 'Supabase not configured' }),
    delete: async () => ({ data: null, error: 'Supabase not configured' }),
    eq: () => ({ eq: () => ({ delete: async () => ({ data: null, error: 'Supabase not configured' }) }) }),
  }),
  storage: {
    from: () => ({
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
  getChannels: () => [],
  removeChannel: () => {},
};

const STORAGE_KEY = 'fidetv-auth-token';
const inMemoryLocks = new Map<string, Promise<unknown>>();

const acquireInMemoryLock = async <R>(name: string, fn: () => Promise<R>): Promise<R> => {
  const prev = inMemoryLocks.get(name) ?? Promise.resolve();
  const next = prev.catch(() => undefined).then(() => fn());
  inMemoryLocks.set(name, next);
  try {
    return await next;
  } finally {
    if (inMemoryLocks.get(name) === next) {
      inMemoryLocks.delete(name);
    }
  }
};

const sanitizeStoredSession = () => {
  try {
    const raw = safeLocalStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.access_token !== 'string') {
      safeLocalStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    safeLocalStorage.removeItem(STORAGE_KEY);
  }
};

export const getSupabase = () => {
  if (!supabaseClient && supabaseUrl && supabaseAnonKey) {
    sanitizeStoredSession();

    const safeAuthFetch: typeof fetch = async (input, init) => {
      const response = await fetch(input, init);
      const urlStr = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
      if (
        !response.ok &&
        (response.status === 400 || response.status === 401 || response.status === 403) &&
        urlStr.includes('/auth/v1/token') &&
        urlStr.includes('grant_type=refresh_token')
      ) {
        // Clear stale/revoked refresh token immediately so subsequent auth calls don't loop on it
        safeLocalStorage.removeItem(STORAGE_KEY);
      }
      return response;
    };

    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        storageKey: STORAGE_KEY,
        storage: safeLocalStorage,
        lock: async (name, _acquireTimeout, fn) => {
          // Serialize auth operations in-memory without touching navigator.locks (blocked in nested iframes)
          return acquireInMemoryLock(name, fn);
        }
      },
      global: {
        fetch: safeAuthFetch,
      }
    });

    const origGetSession = client.auth.getSession.bind(client.auth);
    client.auth.getSession = async (...args: any[]) => {
      try {
        const res = await origGetSession(...args);
        if (res?.error && /refresh token|invalid grant|jwt/i.test(res.error.message || '')) {
          safeLocalStorage.removeItem(STORAGE_KEY);
          return { data: { session: null }, error: null } as any;
        }
        return res;
      } catch (err: any) {
        if (/refresh token|invalid grant|jwt/i.test(err?.message || '')) {
          safeLocalStorage.removeItem(STORAGE_KEY);
        }
        return { data: { session: null }, error: null } as any;
      }
    };

    const origGetUser = client.auth.getUser.bind(client.auth);
    client.auth.getUser = async (...args: any[]) => {
      try {
        const res = await origGetUser(...args);
        if (res?.error && /refresh token|invalid grant|session_not_found/i.test(res.error.message || '')) {
          safeLocalStorage.removeItem(STORAGE_KEY);
          return { data: { user: null }, error: null } as any;
        }
        return res;
      } catch {
        return { data: { user: null }, error: null } as any;
      }
    };

    supabaseClient = client;
  }
  return supabaseClient || dummyClient;
};

export const supabase = getSupabase();
