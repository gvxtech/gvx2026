import { ROUTE_BY_ID, ROUTE_BY_PATH, ROUTE_CONFIGS, type PageId } from '../data/seoRoutes';

export type { PageId };

export const NAV_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'pricing', label: 'Pricing' },
];

const LEGACY_HASH_MAP: Record<string, PageId> = {
  home: 'home',
  about: 'about',
  services: 'services',
  solutions: 'industries',
  industries: 'industries',
  gallery: 'portfolio',
  portfolio: 'portfolio',
  pricing: 'pricing',
  contact: 'contact',
  'website-development': 'website-development',
  'web-app-development': 'web-app-development',
  'mobile-app-development': 'mobile-app-development',
  'digital-marketing': 'digital-marketing',
  'business-automation': 'business-automation',
  'custom-software': 'custom-software',
  'industries/healthcare': 'industries-healthcare',
  'industries/restaurants-bakeries': 'industries-restaurants-bakeries',
  'industries/travel-hospitality': 'industries-travel-hospitality',
  'industries/retail-ecommerce': 'industries-retail-ecommerce',
  'industries/small-business': 'industries-small-business',
  'industries/professional-services': 'industries-professional-services',
};

const KNOWN_ROUTE_SUFFIXES = ROUTE_CONFIGS.filter((r) => r.path !== '/')
  .map((r) => r.path)
  .sort((a, b) => b.length - a.length);

const SAFE_PATH_PATTERN = /^\/(?:[A-Za-z0-9._~-]+\/)*$/;

function sanitizeRelativeSegments(rawPath: string): string {
  const withoutQueryOrHash = rawPath.split(/[?#]/, 1)[0] ?? '';
  // Strip ASCII control characters and normalize backslashes to forward slashes
  const cleaned = withoutQueryOrHash.replace(/[\u0000-\u001F\u007F]/g, '').replace(/\\/g, '/');
  const rawSegments = cleaned.split('/');
  const resolved: string[] = [];

  for (const seg of rawSegments) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      resolved.pop();
      continue;
    }
    if (/^[A-Za-z0-9._~-]+$/.test(seg)) {
      resolved.push(seg);
    }
  }

  return resolved.length === 0 ? '/' : `/${resolved.join('/')}/`;
}

function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const normalized = sanitizeRelativeSegments(rawPath.replace(/\/index\.html$/i, '/'));
  return SAFE_PATH_PATTERN.test(normalized) ? normalized : '/';
}

/**
 * Computes the static mount prefix once even if the app is served on a GitHub Pages subpath
 * (e.g. `/my-repo/`) or currently viewing a nested clean route (`/my-repo/industries/healthcare/`).
 */
export function detectMountPrefix(pathname: string): string {
  const norm = normalizePathname(pathname);
  for (const suffix of KNOWN_ROUTE_SUFFIXES) {
    if (norm.endsWith(suffix)) {
      const prefix = norm.slice(0, norm.length - suffix.length + 1);
      if (prefix && prefix.startsWith('/') && !prefix.startsWith('//') && SAFE_PATH_PATTERN.test(prefix)) {
        return prefix;
      }
      return '/';
    }
  }
  return norm.startsWith('/') && !norm.startsWith('//') ? norm : '/';
}

const INITIAL_MOUNT_PREFIX =
  typeof window !== 'undefined' ? detectMountPrefix(window.location.pathname) : '/';

export function getMountPrefix(): string {
  return INITIAL_MOUNT_PREFIX;
}

export function getRouteHref(pageId: PageId): string {
  const routePath = ROUTE_BY_ID[pageId]?.path ?? '/';
  if (INITIAL_MOUNT_PREFIX === '/') {
    return routePath;
  }
  if (routePath === '/') {
    return INITIAL_MOUNT_PREFIX;
  }
  const joined = `${INITIAL_MOUNT_PREFIX.replace(/\/+$/, '')}${routePath}`;
  return joined.startsWith('//') ? routePath : joined;
}

export function resolvePublicAsset(relativePath: string): string {
  const stripped = relativePath
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\\/g, '/')
    .replace(/^(\.\/)+/, '')
    .replace(/^\/+/, '');
  const safeSegments = stripped
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..' && /^[A-Za-z0-9._~-]+$/.test(seg));
  const prefix = INITIAL_MOUNT_PREFIX.endsWith('/')
    ? INITIAL_MOUNT_PREFIX
    : `${INITIAL_MOUNT_PREFIX}/`;
  const result = `${prefix}${safeSegments.join('/')}`;
  return result.startsWith('//') ? `/${safeSegments.join('/')}` : result;
}

export function resolvePageFromHash(hash: string): PageId | null {
  const cleaned = hash
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '');
  if (!cleaned || cleaned.includes('..') || /^(?:javascript|data|vbscript):/i.test(cleaned)) {
    return null;
  }
  if (Object.hasOwn(LEGACY_HASH_MAP, cleaned)) {
    return LEGACY_HASH_MAP[cleaned];
  }
  const matched = Object.hasOwn(ROUTE_BY_PATH, `/${cleaned}/`) ? ROUTE_BY_PATH[`/${cleaned}/`] : undefined;
  return matched ? matched.id : null;
}

export function resolveRouteFromLocation(): PageId {
  if (typeof window === 'undefined') return 'home';

  const hashPage = resolvePageFromHash(window.location.hash);
  if (hashPage) return hashPage;

  const normPath = normalizePathname(window.location.pathname);
  for (const suffix of KNOWN_ROUTE_SUFFIXES) {
    if (normPath.endsWith(suffix)) {
      const matched = Object.hasOwn(ROUTE_BY_PATH, suffix) ? ROUTE_BY_PATH[suffix] : undefined;
      if (matched) return matched.id;
    }
  }

  return 'home';
}

export function isNavItemActive(activePage: PageId, navId: PageId): boolean {
  if (activePage === navId) return true;
  if (navId === 'services') {
    return (
      activePage === 'website-development' ||
      activePage === 'web-app-development' ||
      activePage === 'mobile-app-development' ||
      activePage === 'digital-marketing' ||
      activePage === 'business-automation' ||
      activePage === 'custom-software'
    );
  }
  if (navId === 'industries') {
    return activePage.startsWith('industries-');
  }
  return false;
}
