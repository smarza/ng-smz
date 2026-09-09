import { GlobalInjector } from '../../../common/services/global-injector';
import {
  AttemptedRouteConfig,
  buildLoginPageUrlWithOrigin,
  captureAttemptedRoute as captureAttemptedRouteWithConfig,
  clearAttemptedRoute as clearAttemptedRouteWithConfig,
  consumeAttemptedRoute as consumeAttemptedRouteWithConfig,
  peekAttemptedRoute as peekAttemptedRouteWithConfig,
  resolvePostLoginUrl as resolvePostLoginUrlWithConfig,
} from './attempted-route.utils';

export {
  composeAttemptedRoute,
  isValidAttemptedRoute,
} from './attempted-route.utils';

export type { AttemptedRouteConfig };

function readAttemptedRouteConfig(): AttemptedRouteConfig {
  const authentication = GlobalInjector.config.rbkUtils.authentication;

  return {
    localStoragePrefix: authentication.localStoragePrefix,
    authenticatedRoot: authentication.authenticatedRoot,
    nonAuthenticatedRoot: authentication.nonAuthenticatedRoot,
    loginRoute: authentication.login.route,
  };
}

/**
 * Stores the route the auth guard intercepted so a later successful login can restore it.
 * Invalid or login-page URLs are ignored.
 */
export function captureAttemptedRoute(url: string): void {
  captureAttemptedRouteWithConfig(url, readAttemptedRouteConfig());
}

/**
 * Returns the stored attempted route without removing it.
 */
export function peekAttemptedRoute(): string | null {
  return peekAttemptedRouteWithConfig(readAttemptedRouteConfig());
}

/**
 * Returns and removes the stored attempted route, or `null` when none is valid.
 */
export function consumeAttemptedRoute(): string | null {
  return consumeAttemptedRouteWithConfig(readAttemptedRouteConfig());
}

/**
 * Removes any stored attempted route.
 */
export function clearAttemptedRoute(): void {
  clearAttemptedRouteWithConfig(readAttemptedRouteConfig());
}

/**
 * Returns the stored attempted route, or `authenticatedRoot` when none is valid.
 * Consumes the stored value.
 */
export function resolvePostLoginUrl(): string {
  return resolvePostLoginUrlWithConfig(readAttemptedRouteConfig());
}

/**
 * Builds an absolute URL pointing at the configured login page.
 * Use this as the SSO `successfulUrl` so the identity provider returns to the login page, not the deep link.
 */
export function buildLoginPageUrl(extraQuery?: Record<string, string>): string {
  return buildLoginPageUrlWithOrigin(
    window.location.origin,
    GlobalInjector.config.rbkUtils.authentication.nonAuthenticatedRoot,
    extraQuery,
  );
}
