import { describe, expect, it } from 'vitest';

import { validateUiSpecification } from './validate-ui-specification';

describe('validateUiSpecification', () => {
  it('rejects non-object input', () => {
    const issues = validateUiSpecification(null);

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
  });

  it('requires version and root', () => {
    const issues = validateUiSpecification({});

    expect(issues.map((i) => i.code)).toEqual(
      expect.arrayContaining(['MISSING_VERSION', 'MISSING_ROOT']),
    );
  });

  it('accepts minimal nested specification', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: {
        id: 'a',
        type: 'Page',
        children: [],
      },
    });

    expect(issues).toEqual([]);
  });

  it('accepts minimal flat specification per json-render docs', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'card-1',
      elements: {
        'card-1': {
          type: 'Card',
          props: { title: 'Welcome' },
          children: ['text-1'],
        },
        'text-1': {
          type: 'Text',
          props: { content: 'Hi' },
          children: [],
        },
      },
    });

    expect(issues).toEqual([]);
  });

  it('reports duplicate nested node ids', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: {
        id: 'dup',
        type: 'Page',
        children: [
          {
            id: 'dup',
            type: 'Text',
          },
        ],
      },
    });

    expect(issues.some((i) => i.code === 'DUPLICATE_NODE_ID')).toBe(true);
  });

  it('reports missing flat child reference', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'card-1',
      elements: {
        'card-1': {
          type: 'Card',
          children: ['missing'],
        },
      },
    });

    expect(issues.some((i) => i.message.includes('unknown child id'))).toBe(true);
  });
});
