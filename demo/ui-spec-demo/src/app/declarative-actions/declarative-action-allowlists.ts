/**
 * Allowlists for reference handlers (**FR-006**): network targets and router paths the demo will execute.
 */

/**
 * App-relative paths the demo Router handler may navigate to.
 * `forgot-password` is intentionally omitted: the login playground has no matching route, so allowing navigation would tear down the declarative demo before E2E can read the action log; use an isolated router demo for real navigation.
 */
export const DECLARATIVE_DEMO_NAVIGATE_PATH_PREFIX_ALLOWLIST: readonly string[] = [
  '/',
  '/ui-spec-ui-render',
  '/editor',
  '/docs',
  '/demos/registry-http',
  '/demos/registry-router',
  '/demos/registry-dispatch',
];

/** HTTP methods allowed for `apiCall` in the demo. */
export const DECLARATIVE_DEMO_API_CALL_METHOD_ALLOWLIST = new Set<string>(['GET', 'POST']);

/**
 * Origin prefixes allowed for `apiCall` (same-origin and local demo API).
 * Production apps should tighten to explicit host lists.
 */
export function getDeclarativeDemoApiCallOriginPrefixAllowlist(): readonly string[] {
  const origin = typeof globalThis.location !== 'undefined' ? globalThis.location.origin : '';

  return origin === '' ? ['http://localhost:5097'] : [origin, 'http://localhost:5097'];
}
