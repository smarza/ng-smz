import { beforeEach, describe, expect, it } from 'vitest';

import {
  AttemptedRouteConfig,
  buildLoginPageUrlWithOrigin,
  captureAttemptedRoute,
  clearAttemptedRoute,
  composeAttemptedRoute,
  consumeAttemptedRoute,
  isRelativeInternalPath,
  isValidAttemptedRoute,
  peekAttemptedRoute,
  resolvePostLoginUrl,
} from './attempted-route.utils';

const defaultConfig: AttemptedRouteConfig = {
  localStoragePrefix: 'test-app',
  authenticatedRoot: '/home',
  nonAuthenticatedRoot: '/login',
  loginRoute: 'login',
};

describe('attempted-route.utils', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  describe('isRelativeInternalPath', () => {
    it('accepts application-relative paths with query and fragment', () => {
      expect(isRelativeInternalPath('/reports/42?tab=details&id=42')).toBe(true);
      expect(isRelativeInternalPath('/reports/42#section')).toBe(true);
    });

    it('rejects absolute, protocol-relative, and empty values', () => {
      expect(isRelativeInternalPath('')).toBe(false);
      expect(isRelativeInternalPath('reports/42')).toBe(false);
      expect(isRelativeInternalPath('https://evil.example/phish')).toBe(false);
      expect(isRelativeInternalPath('//evil.example/phish')).toBe(false);
      expect(isRelativeInternalPath('/\\evil.example')).toBe(false);
    });
  });

  describe('isValidAttemptedRoute', () => {
    it('rejects the login and non-authenticated roots', () => {
      expect(isValidAttemptedRoute('/login', defaultConfig)).toBe(false);
      expect(isValidAttemptedRoute('/login?tenant=acme', defaultConfig)).toBe(false);
      expect(isValidAttemptedRoute('login', defaultConfig)).toBe(false);
    });

    it('accepts an authenticated deep link', () => {
      expect(isValidAttemptedRoute('/login-return/target?tab=details&id=42', defaultConfig)).toBe(true);
    });
  });

  describe('composeAttemptedRoute', () => {
    it('appends a fragment when the router url does not already include one', () => {
      expect(composeAttemptedRoute('/reports/42?tab=x', 'section')).toBe('/reports/42?tab=x#section');
    });

    it('keeps the router url when the fragment is empty', () => {
      expect(composeAttemptedRoute('/reports/42?tab=x', null)).toBe('/reports/42?tab=x');
    });
  });

  describe('session storage', () => {
    it('captures, peeks, and consumes a valid route', () => {
      const attemptedRoute = '/reports/42?tab=details&id=42';

      captureAttemptedRoute(attemptedRoute, defaultConfig);

      expect(peekAttemptedRoute(defaultConfig)).toBe(attemptedRoute);
      expect(consumeAttemptedRoute(defaultConfig)).toBe(attemptedRoute);
      expect(peekAttemptedRoute(defaultConfig)).toBeNull();
    });

    it('does not capture the login page', () => {
      captureAttemptedRoute('/login', defaultConfig);

      expect(peekAttemptedRoute(defaultConfig)).toBeNull();
    });

    it('resolvePostLoginUrl returns the attempted route then falls back to authenticatedRoot', () => {
      captureAttemptedRoute('/reports/42?tab=details', defaultConfig);

      expect(resolvePostLoginUrl(defaultConfig)).toBe('/reports/42?tab=details');
      expect(resolvePostLoginUrl(defaultConfig)).toBe('/home');
    });

    it('clearAttemptedRoute removes a stored value', () => {
      captureAttemptedRoute('/reports/42', defaultConfig);
      clearAttemptedRoute(defaultConfig);

      expect(peekAttemptedRoute(defaultConfig)).toBeNull();
    });
  });

  describe('buildLoginPageUrlWithOrigin', () => {
    it('builds an absolute login URL with extra query parameters', () => {
      const loginPageUrl = buildLoginPageUrlWithOrigin(
        'http://localhost:4105',
        '/login-return/login',
        { tenant: 'acme' },
      );

      expect(loginPageUrl).toBe('http://localhost:4105/login-return/login?tenant=acme');
    });
  });
});
