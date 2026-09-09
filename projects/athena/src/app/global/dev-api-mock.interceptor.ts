import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthClaimDefinitions } from '@ngx-smz/core';

function toBase64Url(value: string): string {
  return btoa(value)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function createMockAccessToken(username: string, tenant: string): string {
  const header = toBase64Url(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const payload = toBase64Url(
    JSON.stringify({
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name': username,
      rol: [
        AuthClaimDefinitions.MANAGE_USERS,
        AuthClaimDefinitions.MANAGE_CLAIMS,
        AuthClaimDefinitions.MANAGE_TENANTS,
        AuthClaimDefinitions.MANAGE_APPLICATION_WIDE_ROLES,
        AuthClaimDefinitions.MANAGE_TENANT_SPECIFIC_ROLES,
        AuthClaimDefinitions.MANAGE_USER_ROLES,
        AuthClaimDefinitions.OVERRIDE_USER_CLAIMS
      ],
      avatar: '',
      tenant,
      'display-name': 'Demo User',
      'has-tenant': 'true',
      'allowed-tenants': [tenant]
    })
  );

  return `${header}.${payload}.demo`;
}

const MOCK_TENANT = {
  alias: 'DEMO',
  name: 'Demo',
  metadata: {}
};

/**
 * Development-only interceptor that stubs Athena backend calls when
 * https://localhost:44301 is unavailable, so the layout demo can be used offline.
 */
export const athenaDevApiMockInterceptor: HttpInterceptorFn = (request, next) => {
  if (environment.production) {
    return next(request);
  }

  const url = request.url;

  const isLocalBackend =
    url.startsWith(environment.serverUrl) || url.startsWith(environment.authenticationApi);

  if (!isLocalBackend) {
    return next(request);
  }

  if (url.includes('/api/authorization/tenants') && request.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: [MOCK_TENANT] }));
  }

  if (url.includes('/api/ui-definitions') && request.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: {} }));
  }

  if (url.includes('/api/ca/login') && request.method === 'POST') {
    const body = request.body as { username?: string; tenant?: string } | null;
    const username = body?.username ?? 'demo';
    const tenant = body?.tenant ?? MOCK_TENANT.alias;

    return of(
      new HttpResponse({
        status: 200,
        body: {
          accessToken: createMockAccessToken(username, tenant),
          refreshToken: 'demo-refresh-token'
        }
      })
    );
  }

  if (url.includes('/notifications/') && request.method === 'POST') {
    return of(new HttpResponse({ status: 200, body: [] }));
  }

  if (url.includes('/api/authorization/') && request.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: [] }));
  }

  if (url.includes('/api/') && request.method === 'GET') {
    return of(new HttpResponse({ status: 200, body: [] }));
  }

  if (url.includes('/api/') && (request.method === 'POST' || request.method === 'PUT' || request.method === 'DELETE')) {
    return of(new HttpResponse({ status: 200, body: {} }));
  }

  return next(request);
};
