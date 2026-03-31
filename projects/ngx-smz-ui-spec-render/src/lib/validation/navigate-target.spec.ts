import { describe, expect, it } from 'vitest';

import { resolveNavigateDestinationFromParams, validateNavigateTarget } from './navigate-target';

describe('resolveNavigateDestinationFromParams', () => {
  it('prefers `to` over `url` when both are set', () => {
    expect(
      resolveNavigateDestinationFromParams({
        to: '/a',
        url: '/b',
      }),
    ).toBe('/a');
  });

  it('falls back to `url` when `to` is absent', () => {
    expect(resolveNavigateDestinationFromParams({ url: '/x' })).toBe('/x');
  });

  it('returns undefined when neither key is a non-empty string', () => {
    expect(resolveNavigateDestinationFromParams({})).toBeUndefined();
    expect(resolveNavigateDestinationFromParams({ to: '' })).toBeUndefined();
  });
});

describe('validateNavigateTarget', () => {
  it('accepts a simple app-relative path', () => {
    expect(validateNavigateTarget('/forgot-password')).toBeNull();
  });

  it('accepts a path with query and hash', () => {
    expect(validateNavigateTarget('/reset?token=1')).toBeNull();
    expect(validateNavigateTarget('/x#section')).toBeNull();
  });

  it('rejects an empty string', () => {
    const issue = validateNavigateTarget('');

    expect(issue).not.toBeNull();
    expect(issue?.code).toBe('INVALID_NAVIGATE_TARGET');
  });

  it('rejects paths that do not start with "/"', () => {
    expect(validateNavigateTarget('forgot-password')).not.toBeNull();
    expect(validateNavigateTarget('https://example.com')).not.toBeNull();
  });

  it('rejects protocol-relative URLs', () => {
    const issue = validateNavigateTarget('//evil.com/path');

    expect(issue?.code).toBe('INVALID_NAVIGATE_TARGET');
  });

  it('rejects URLs with a scheme', () => {
    expect(validateNavigateTarget('http://localhost/')).not.toBeNull();
    expect(validateNavigateTarget('https://evil.com/')).not.toBeNull();
  });

  it('rejects javascript: URLs', () => {
    expect(validateNavigateTarget('javascript:alert(1)')).not.toBeNull();
  });

  it('rejects backslashes', () => {
    const issue = validateNavigateTarget('/foo\\bar');

    expect(issue?.code).toBe('INVALID_NAVIGATE_TARGET');
  });

  it('rejects paths containing ://', () => {
    const issue = validateNavigateTarget('/x/http://evil');

    expect(issue?.code).toBe('INVALID_NAVIGATE_TARGET');
  });
});
