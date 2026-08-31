export function toBase64Url(value: string): string {
  return btoa(value)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

export function createDemoAccessToken(): string {
  const header = toBase64Url(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const payload = toBase64Url(JSON.stringify({ sub: 'demo-user', username: 'demo' }));

  return `${header}.${payload}.demo`;
}

export const DEMO_REFRESH_TOKEN = 'demo-refresh-token';
