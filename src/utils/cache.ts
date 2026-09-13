/**
 * Cache and storage clearing utility for Zevora / Gemora storefront.
 * Clears browser caches, Service Workers, and web storage when visiting
 * designated sites or environments upon landing on the home page.
 */

export const CACHE_CLEAR_TARGET_SITES: string[] = [
  'zevoracustom.lk',
  'www.zevoracustom.lk',
  'gemoraapparel.lk',
  'www.gemoraapparel.lk',
  'gemorafe-727633019198.us-central1.run.app',
  'localhost',
  '127.0.0.1'
];

export interface ClearCacheOptions {
  /**
   * Specific domain(s) or hostname(s) to match.
   * Accepts an array of domains or '*' to match any host.
   * Defaults to `CACHE_CLEAR_TARGET_SITES`.
   */
  targetSites?: string[] | '*';

  /**
   * Clear the CacheStorage API (`window.caches`).
   * Default: true.
   */
  clearCacheStorage?: boolean;

  /**
   * Unregister any registered Service Workers (`navigator.serviceWorker`).
   * Default: true.
   */
  unregisterServiceWorkers?: boolean;

  /**
   * Clear `localStorage`.
   * Default: true.
   */
  clearLocalStorage?: boolean;

  /**
   * Clear `sessionStorage` (except internal execution flags).
   * Default: true.
   */
  clearSessionStorage?: boolean;

  /**
   * When true, only clears cache once per session to avoid repeated clearing
   * during in-app navigation or re-renders.
   * Default: true.
   */
  oncePerSession?: boolean;

  /**
   * Optional callback invoked once clearing has completed.
   */
  onComplete?: () => void;
}

const SESSION_CLEARED_FLAG = '__site_cache_cleared_session';

/**
 * Checks if current browser hostname matches any of the configured target sites,
 * or if a URL search parameter (`?clearcache=1` or `?clear-cache=true`) is present.
 */
export function isTargetSite(targetSites: string[] | '*' = CACHE_CLEAR_TARGET_SITES): boolean {
  if (typeof window === 'undefined') return false;

  // Check manual URL override first
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has('clearcache') || params.has('clear-cache') || params.has('clearCache')) {
      return true;
    }
  } catch {
    // Ignore URL parsing errors
  }

  if (targetSites === '*' || (Array.isArray(targetSites) && targetSites.includes('*'))) {
    return true;
  }

  const hostname = window.location.hostname.toLowerCase();
  return targetSites.some((site) => {
    const clean = site
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .split('/')[0]
      .trim();
    return hostname === clean || hostname.endsWith(`.${clean}`);
  });
}

/**
 * Clears site cache and storage if the current environment matches the target site criteria.
 * Resolves to `true` if cache was cleared, or `false` if skipped.
 */
export async function clearSiteCache(options: ClearCacheOptions = {}): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const {
    targetSites = CACHE_CLEAR_TARGET_SITES,
    clearCacheStorage = true,
    unregisterServiceWorkers = true,
    clearLocalStorage = true,
    clearSessionStorage = true,
    oncePerSession = true,
    onComplete
  } = options;

  if (!isTargetSite(targetSites)) {
    return false;
  }

  if (oncePerSession) {
    try {
      if (sessionStorage.getItem(SESSION_CLEARED_FLAG) === 'true') {
        return false;
      }
    } catch {
      // Storage might be unavailable in restricted / private modes
    }
  }

  const tasks: Promise<unknown>[] = [];

  // 1. Clear CacheStorage (PWA / HTTP Cache API / Service Worker caches)
  if (clearCacheStorage && 'caches' in window) {
    tasks.push(
      window.caches
        .keys()
        .then((names) => Promise.all(names.map((name) => window.caches.delete(name))))
        .catch((err) => console.warn('[Cache] Could not clear CacheStorage:', err))
    );
  }

  // 2. Unregister Service Workers
  if (unregisterServiceWorkers && 'serviceWorker' in navigator) {
    tasks.push(
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
        .catch((err) => console.warn('[Cache] Could not unregister Service Workers:', err))
    );
  }

  // 3. Clear LocalStorage
  if (clearLocalStorage) {
    try {
      window.localStorage.clear();
    } catch (err) {
      console.warn('[Cache] Could not clear localStorage:', err);
    }
  }

  // 4. Clear SessionStorage (preserving the session flag)
  if (clearSessionStorage) {
    try {
      window.sessionStorage.clear();
    } catch (err) {
      console.warn('[Cache] Could not clear sessionStorage:', err);
    }
  }

  // Set the session flag so we don't repeat this on subsequent in-app navigations
  if (oncePerSession) {
    try {
      window.sessionStorage.setItem(SESSION_CLEARED_FLAG, 'true');
    } catch {
      // Ignore storage write failure
    }
  }

  try {
    await Promise.all(tasks);
    if (import.meta.env?.DEV) {
      console.info(`[Cache] Cleared site cache for host: ${window.location.hostname}`);
    }
    onComplete?.();
    return true;
  } catch (err) {
    console.error('[Cache] Error during cache clearance:', err);
    return false;
  }
}
