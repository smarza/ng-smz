/**
 * SC-003 — primary negative-case matrix for **catalog + protocol** validation (`validateUiSpecification`).
 *
 * **Problem classes** (minimum one injected Vitest case each below; this file is the auditable population for the ≥95% bar):
 * | Class | Cases in this file |
 * |-------|-------------------:|
 * | UNKNOWN_ACTION | 1 |
 * | ACTION_PARAMS | 4 |
 * | INVALID_ACTION_WIRE_SHAPE | 2 |
 * | UNKNOWN_CATALOG_KIND | 1 |
 * | FORM_NOT_FOUND | 1 |
 * | UNSUPPORTED_ACTION_ON_ELEMENT | 1 |
 * | Multi-action screen (independent actions) | 1 |
 * | UNSUPPORTED_ELEMENT_KIND (protocol) | 1 |
 *
 * **Total primary matrix rows:** 11 (each row maps to one `it(...)` block).
 */

import { describe, expect, it } from 'vitest';

import type { ActionCatalogDefinition } from '../catalog/action-catalog.types';

import { validateUiSpecification } from './validate-ui-specification';

const sampleCatalog: ActionCatalogDefinition = {
  catalogId: 'smz-json-render',
  catalogVersion: '1.0.0',
  actions: {
    navigate: {
      requiredParams: ['to'],
    },
    submit_form: {
      requiredParams: ['formId'],
    },
    dispatch: {},
  },
  allowedElementKinds: ['Page', 'Form', 'Button', 'Link', 'Input', 'Text', 'Card'],
};

describe('validateUiSpecification — catalog & protocol matrix (US1, SC-003)', () => {
  it('UNKNOWN_ACTION: catalog rejects action name not in snapshot', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'x',
              action: { name: 'not_registered', params: {} },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'UNKNOWN_ACTION')).toBe(true);
  });

  it('ACTION_PARAMS: action.params must be a plain object when present', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'x',
              action: { name: 'dispatch', params: 'not-an-object' },
            },
          },
        },
      } as unknown as Parameters<typeof validateUiSpecification>[0],
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'ACTION_PARAMS')).toBe(true);
  });

  it('ACTION_PARAMS: submit_form requires params.formId', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'x',
              action: { name: 'submit_form', params: {} },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'ACTION_PARAMS')).toBe(true);
  });

  it('ACTION_PARAMS: catalog requiredParams enforced (navigate needs `to`)', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'Go',
              action: { name: 'navigate', params: {} },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'ACTION_PARAMS')).toBe(true);
  });

  it('navigate satisfies catalog requiredParams.to when params.url is set (alias)', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'Go',
              action: { name: 'navigate', params: { url: '/allowed' } },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'ACTION_PARAMS')).toBe(false);
  });

  it('INVALID_ACTION_WIRE_SHAPE: legacy `type` field is rejected', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'x',
              action: { type: 'submit', formId: 'f1' },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'INVALID_ACTION_WIRE_SHAPE')).toBe(true);
  });

  it('INVALID_ACTION_WIRE_SHAPE: unexpected keys on action object', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'x',
              action: { name: 'dispatch', params: {}, extraKey: true },
            },
          },
        },
      } as unknown as Parameters<typeof validateUiSpecification>[0],
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'INVALID_ACTION_WIRE_SHAPE')).toBe(true);
  });

  it('UNKNOWN_CATALOG_KIND: element type not in catalog allowedElementKinds', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 't1',
        elements: {
          t1: {
            type: 'Tag',
            props: { label: 'x' },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'UNKNOWN_CATALOG_KIND')).toBe(true);
  });

  it('FORM_NOT_FOUND: submit_form references missing formId', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'b1',
        elements: {
          b1: {
            type: 'Button',
            props: {
              label: 'Send',
              action: {
                name: 'submit_form',
                params: { formId: 'missing-form' },
              },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'FORM_NOT_FOUND')).toBe(true);
  });

  it('UNSUPPORTED_ACTION_ON_ELEMENT: props.action on non-interactive protocol kind', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'c1',
        elements: {
          c1: {
            type: 'Card',
            props: {
              title: 'x',
              action: { name: 'dispatch', params: {} },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'UNSUPPORTED_ACTION_ON_ELEMENT')).toBe(true);
  });

  it('Multi-action screen: two Buttons — second action fails catalog independently', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'page',
        elements: {
          page: {
            type: 'Page',
            children: ['b1', 'b2'],
          },
          b1: {
            type: 'Button',
            props: {
              label: 'OK',
              action: { name: 'dispatch', params: {} },
            },
          },
          b2: {
            type: 'Button',
            props: {
              label: 'Bad',
              action: { name: 'missing_action', params: {} },
            },
          },
        },
      },
      { catalog: sampleCatalog },
    );

    const unknown = issues.filter((i) => i.code === 'UNKNOWN_ACTION');

    expect(unknown.length).toBeGreaterThanOrEqual(1);
    expect(unknown.some((i) => i.nodeId === 'b2')).toBe(true);
  });

  it('UNSUPPORTED_ELEMENT_KIND: protocol enum rejects unknown type string', () => {
    const issues = validateUiSpecification(
      {
        version: '1.0.0',
        root: 'x1',
        elements: {
          x1: {
            type: 'NotInProtocol',
            props: {},
          },
        },
      },
      { catalog: sampleCatalog },
    );

    expect(issues.some((i) => i.code === 'UNSUPPORTED_ELEMENT_KIND')).toBe(true);
  });
});
