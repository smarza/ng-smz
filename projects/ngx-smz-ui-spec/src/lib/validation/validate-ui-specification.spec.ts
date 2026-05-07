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

  it('rejects nested root object (canonical protocol requires string root)', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: {
        id: 'a',
        type: 'Page',
        children: [],
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_SPEC_SHAPE')).toBe(true);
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

  it('rejects element type that is not a json-render protocol kind', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'a',
      elements: {
        a: {
          type: 'NotAProtocolKind',
        },
      },
    });

    expect(issues.some((i) => i.code === 'UNSUPPORTED_ELEMENT_KIND')).toBe(true);
  });

  it('rejects legacy smz.* wire types as element type', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'a',
      elements: {
        a: {
          type: 'smz.page',
        },
      },
    });

    expect(issues.some((i) => i.code === 'UNSUPPORTED_ELEMENT_KIND')).toBe(true);
  });

  it('rejects legacy props.action wire with `type` (named action wire only)', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'b',
      elements: {
        b: {
          type: 'Button',
          props: {
            label: 'Go',
            action: {
              type: 'submit',
              formId: 'f1',
            },
          },
        },
      },
    });

    expect(issues.some((i) => i.code === 'INVALID_ACTION_WIRE_SHAPE')).toBe(true);
  });

  it('reports UNKNOWN_ACTION when a versioned catalog is supplied and the name is missing', () => {
    const spec: unknown = {
      version: '1.0.0',
      root: 'b',
      elements: {
        b: {
          type: 'Button',
          props: {
            label: 'Go',
            action: {
              name: 'not_in_catalog',
              params: {},
            },
          },
        },
      },
    };

    const issues = validateUiSpecification(spec, {
      catalog: {
        catalogId: 'test',
        catalogVersion: '1',
        actions: {
          navigate: {},
        },
      },
    });

    expect(issues.some((i) => i.code === 'UNKNOWN_ACTION')).toBe(true);
  });

  it('rejects Form.props.groupLayoutBreakpoint when it is not a valid SMZ layout breakpoint', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'p',
      elements: {
        p: { type: 'Page', children: ['f'] },
        f: {
          type: 'Form',
          props: {
            formId: 'f1',
            groupLayoutBreakpoint: 'INVALID',
            groupLayoutCol: 'col-12',
          },
        },
      },
    });

    expect(issues.some((i) => i.message.includes('groupLayoutBreakpoint'))).toBe(true);
  });

  it('accepts Form props for SmzFormGroup (heading, layout, key)', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'p',
      elements: {
        p: { type: 'Page', children: ['f'] },
        f: {
          type: 'Form',
          props: {
            formId: 'f1',
            groupHeading: 'Section',
            groupKey: 'main',
            groupLayoutBreakpoint: 'MEDIUM',
            groupLayoutCol: 'col-6',
            groupShowHeading: true,
            groupStyleClass: 'g-style',
            groupInputStyleClass: 'in-style',
            groupHidden: false,
          },
        },
      },
    });

    expect(issues).toEqual([]);
  });

  it('rejects field props when isDisabled is not a boolean', () => {
    const issues = validateUiSpecification({
      version: '1.0.0',
      root: 'p',
      elements: {
        p: { type: 'Page', children: ['i'] },
        i: {
          type: 'Input',
          props: { name: 'a', label: 'A', isDisabled: 'yes' },
        },
      },
    });

    expect(issues.some((i) => i.message.includes('isDisabled'))).toBe(true);
  });
});
