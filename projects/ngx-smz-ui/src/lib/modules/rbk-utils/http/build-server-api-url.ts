export function buildServerApiUrl(serverUrl: string, route: string): string {
  const base = serverUrl.replace(/\/+$/, '');
  const path = route.replace(/^\/+/, '');

  return `${base}/${path}`;
}
