export interface AttemptedRouteConfig {
  localStoragePrefix: string;
  authenticatedRoot: string;
  nonAuthenticatedRoot: string;
  loginRoute: string;
}

const ATTEMPTED_ROUTE_STORAGE_SUFFIX = '_attempted_route';

export function getAttemptedRouteStorageKey(localStoragePrefix: string): string {
  return `${localStoragePrefix}${ATTEMPTED_ROUTE_STORAGE_SUFFIX}`;
}

export function normalizePathname(path: string): string {
  if (path == null || path.trim() === '') {
    return '/';
  }

  const withoutHash = path.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0].trim();
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;

  if (withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')) {
    return withLeadingSlash.slice(0, -1);
  }

  return withLeadingSlash;
}

export function pathnamesAreEqual(left: string, right: string): boolean {
  return normalizePathname(left) === normalizePathname(right);
}

export function isRelativeInternalPath(url: string): boolean {
  if (url == null) {
    return false;
  }

  const trimmedUrl = url.trim();

  if (trimmedUrl === '') {
    return false;
  }

  if (!trimmedUrl.startsWith('/')) {
    return false;
  }

  if (trimmedUrl.startsWith('//')) {
    return false;
  }

  if (trimmedUrl.includes('\\')) {
    return false;
  }

  const pathname = normalizePathname(trimmedUrl);

  if (pathname.includes(':')) {
    return false;
  }

  return true;
}

export function isLoginOrNonAuthenticatedPath(url: string, config: AttemptedRouteConfig): boolean {
  const pathname = normalizePathname(url);

  const matchesNonAuthenticatedRoot = pathnamesAreEqual(pathname, config.nonAuthenticatedRoot);
  const matchesLoginRoute = pathnamesAreEqual(pathname, config.loginRoute);

  return matchesNonAuthenticatedRoot || matchesLoginRoute;
}

/**
 * Returns true when `url` is a same-app relative path and is not the login page.
 */
export function isValidAttemptedRoute(url: string, config: AttemptedRouteConfig): boolean {
  if (!isRelativeInternalPath(url)) {
    return false;
  }

  if (isLoginOrNonAuthenticatedPath(url, config)) {
    return false;
  }

  return true;
}

/**
 * Joins the router state URL with a fragment when the URL does not already include one.
 */
export function composeAttemptedRoute(routerStateUrl: string, fragment: string | null): string {
  if (fragment == null || fragment === '') {
    return routerStateUrl;
  }

  if (routerStateUrl.includes('#')) {
    return routerStateUrl;
  }

  return `${routerStateUrl}#${fragment}`;
}

export function captureAttemptedRoute(url: string, config: AttemptedRouteConfig): void {
  if (!isValidAttemptedRoute(url, config)) {
    return;
  }

  sessionStorage.setItem(getAttemptedRouteStorageKey(config.localStoragePrefix), url);
}

export function peekAttemptedRoute(config: AttemptedRouteConfig): string | null {
  const storedUrl = sessionStorage.getItem(getAttemptedRouteStorageKey(config.localStoragePrefix));

  if (storedUrl == null || !isValidAttemptedRoute(storedUrl, config)) {
    return null;
  }

  return storedUrl;
}

export function consumeAttemptedRoute(config: AttemptedRouteConfig): string | null {
  const storageKey = getAttemptedRouteStorageKey(config.localStoragePrefix);
  const storedUrl = sessionStorage.getItem(storageKey);

  sessionStorage.removeItem(storageKey);

  if (storedUrl == null || !isValidAttemptedRoute(storedUrl, config)) {
    return null;
  }

  return storedUrl;
}

export function clearAttemptedRoute(config: AttemptedRouteConfig): void {
  sessionStorage.removeItem(getAttemptedRouteStorageKey(config.localStoragePrefix));
}

export function resolvePostLoginUrl(config: AttemptedRouteConfig): string {
  const attemptedRoute = consumeAttemptedRoute(config);

  if (attemptedRoute != null) {
    return attemptedRoute;
  }

  return config.authenticatedRoot;
}

export function buildLoginPageUrlWithOrigin(
  origin: string,
  nonAuthenticatedRoot: string,
  extraQuery?: Record<string, string>,
): string {
  const pathname = normalizePathname(nonAuthenticatedRoot);
  const loginUrl = new URL(pathname, origin);

  if (extraQuery != null) {
    for (const [name, value] of Object.entries(extraQuery)) {
      if (value == null || value === '') {
        continue;
      }

      loginUrl.searchParams.set(name, value);
    }
  }

  return loginUrl.toString();
}
