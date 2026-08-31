export function navigateToExternalSsoUrl(tenant: string): void {
  const successfulUrl = `${window.location.href}?tenant=${tenant}`;
  const mockUrl = `${window.origin}/assets/ssomock.html?successfulUrl=${encodeURIComponent(successfulUrl)}`;

  window.location.href = mockUrl;
}
