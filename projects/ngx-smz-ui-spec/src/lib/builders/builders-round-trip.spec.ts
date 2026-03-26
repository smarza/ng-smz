import { describe, expect, it } from 'vitest';

import { validateUiSpecification } from '../validation/validate-ui-specification';
import { createJsonRenderElement } from './json-render-element-builder';
import { createUiSpecificationDocumentBuilder } from './ui-specification-document-builder';

describe('builders round-trip (US2)', () => {
  it('matches equivalent JSON and Build() output for validation', () => {
    const fromJson: unknown = {
      version: '2.0.0',
      root: 'page',
      elements: {
        page: { type: 'Page', children: ['text'] },
        text: { type: 'Text', props: { body: 'Hello' } },
      },
    };

    const page = createJsonRenderElement('page', 'Page');
    const text = createJsonRenderElement('text', 'Text');

    text.setProps({ body: 'Hello' });
    page.appendChild(text);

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
