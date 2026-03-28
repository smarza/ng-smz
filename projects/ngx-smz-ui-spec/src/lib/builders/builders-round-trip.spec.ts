import { describe, expect, it } from 'vitest';

import type { JsonRenderSpecificationDocument } from '../types/json-render-document.types';
import { validateUiSpecification } from '../validation/validate-ui-specification';
import { createElement } from './json-render-element-builder';
import { createUiSpecificationDocumentBuilder } from './ui-specification-document-builder';

describe('builders round-trip (US2)', () => {
  it('matches equivalent JSON and Build() output for validation', () => {
    const fromJson = {
      version: '2.0.0',
      root: 'page',
      elements: {
        page: { type: 'Page', children: ['text'] },
        text: { type: 'Text', props: { body: 'Hello' } },
      },
    } satisfies JsonRenderSpecificationDocument;

    const page = createElement('page', 'Page');
    const text = createElement('text', 'Text');

    text.withProps({ body: 'Hello' });
    page.withChild(text);

    const documentBuilder = createUiSpecificationDocumentBuilder();

    documentBuilder.setVersion('2.0.0').setRoot(page);

    const fromBuild = documentBuilder.Build()();

    expect(fromBuild).not.toBeNull();

    if (fromBuild === null) {
      return;
    }

    expect(fromBuild).toEqual(fromJson);

    expect(validateUiSpecification(fromJson)).toEqual(validateUiSpecification(fromBuild));
  });

  it('retains legacy setRoot + Build() for regression coverage', () => {
    const page = createElement('legacy-page', 'Page');
    const text = createElement('legacy-text', 'Text');

    text.withProps({ body: 'legacy' });
    page.withChild(text);

    const documentBuilder = createUiSpecificationDocumentBuilder();

    documentBuilder.setVersion('1.0.0').setRoot(page);

    const fromDeprecatedBuild = documentBuilder.Build()();
    const fromBuildSignal = documentBuilder.buildSignal()();
    const fromBuild = documentBuilder.build();

    expect(fromDeprecatedBuild).toEqual(fromBuildSignal);
    expect(fromBuild).toEqual(fromBuildSignal);
    expect(fromBuild?.root).toBe('legacy-page');
  });

  it('deep-equals fluent root/child + build() vs legacy createElement + setRoot + build()', () => {
    const legacy = createUiSpecificationDocumentBuilder();

    const page = createElement('page', 'Page');
    const section = createElement('section', 'Stack');
    const childA = createElement('child-a', 'Text');
    const childB = createElement('child-b', 'Text');

    childA.withProps({ body: 'first' });
    childB.withProps({ body: 'second' });
    section.withProps({ gap: 'md' });
    section.withChild(childA);
    section.withChild(childB);
    page.withChild(section);

    legacy.setVersion('2.0.0').setState({ theme: 'dark' }).setRoot(page);

    const fluent = createUiSpecificationDocumentBuilder();

    fluent
      .setVersion('2.0.0')
      .setState({ theme: 'dark' })
      .root('page', 'Page', (root) => {
        root.child('section', 'Stack', (stack) => {
          stack.withProps({ gap: 'md' });
          stack.child('child-a', 'Text', (text) => {
            text.withProps({ body: 'first' });
          });
          stack.child('child-b', 'Text', (text) => {
            text.withProps({ body: 'second' });
          });
        });
      });

    expect(fluent.build()).toEqual(legacy.build());
  });

  it('deep-equals fluent path vs legacy when root is set after version/state', () => {
    const expected = {
      version: '0.0.1',
      root: 'page',
      state: { k: 1 },
      elements: {
        page: { type: 'Page', children: ['t'] },
        t: { type: 'Text', props: { body: 'x' } },
      },
    } satisfies JsonRenderSpecificationDocument;

    const legacy = createUiSpecificationDocumentBuilder();

    const page = createElement('page', 'Page');
    const text = createElement('t', 'Text');

    text.withProps({ body: 'x' });
    page.withChild(text);

    legacy.setVersion('0.0.1').setState({ k: 1 }).setRoot(page);

    const fluent = createUiSpecificationDocumentBuilder();

    fluent
      .setVersion('0.0.1')
      .setState({ k: 1 })
      .root('page', 'Page', (r) => {
        r.child('t', 'Text', (t) => {
          t.withProps({ body: 'x' });
        });
      });

    expect(fluent.build()).toEqual(expected);
    expect(legacy.build()).toEqual(expected);
  });
});
