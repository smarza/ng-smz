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
});
