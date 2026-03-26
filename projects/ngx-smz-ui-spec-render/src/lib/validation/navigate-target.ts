import type { SmzSpecificationValidationIssue } from '../types/json-render-events.types';

/**
 * Validates `navigate.to` per public API contract (app-relative path only).
 *
 * @returns `null` when valid, otherwise a single validation issue with code `INVALID_NAVIGATE_TARGET`.
 */
export function validateNavigateTarget(to: string): SmzSpecificationValidationIssue | null {
  if (to === '') {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must be a non-empty string.',
    };
  }

  if (!to.startsWith('/')) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must start with "/".',
    };
  }

  if (to.startsWith('//')) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must not start with "//".',
    };
  }

  if (to.includes('\\')) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must not contain backslashes.',
    };
  }

  if (to.includes('://')) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must not contain a URL scheme ("://").',
    };
  }

  const lowered = to.toLowerCase();

  if (lowered.includes('javascript:')) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must not contain "javascript:".',
    };
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(to)) {
    return {
      code: 'INVALID_NAVIGATE_TARGET',
      message: 'Navigate target must not use a URI scheme (e.g. "http:" or "https:").',
    };
  }

  return null;
}
