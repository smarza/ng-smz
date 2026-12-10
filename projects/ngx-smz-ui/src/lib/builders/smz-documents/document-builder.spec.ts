import '@angular/compiler';
import { beforeAll, describe, expect, it } from 'vitest';

import { GlobalInjector } from '../../common/services/global-injector';
import { NgxSmzUiConfig } from '../../ngx-smz-ui.config';
import { SmzDocumentState } from '../../modules/smz-documents/models/smz-document';
import { SmzDocumentBuilder } from './document-builder';

beforeAll(() => {
  GlobalInjector.config = {
    rbkUtils: {
      documents: {
        defaultStyles: {
          globals: { font: { family: 'Roboto', scale: '10px' } },
          viewer: { container: '', paper: '' },
          contents: { container: '' },
          subTitles: { container: '', text: '' },
        },
      },
    },
  } as unknown as NgxSmzUiConfig;
});

function buildWithItems(items: string[], condition: boolean): SmzDocumentState {
  return new SmzDocumentBuilder()
    .content()
      .row()
        .subTitle('Fixo').row
        .subTitle('Fixo 2').row
        .content
      .if(condition)
        .row()
          .for(items, (row, item) => row.subTitle(item).row)
          .content
      .endIf
      .document
    .build();
}

describe('SmzDocumentBuilder: linha sem células (smarza/ng-smz#167)', () => {
  it('não lança quando a linha vazia é criada dentro de um .if(false) e descarta a linha no .endIf', () => {
    const state = buildWithItems([], false);

    expect(state.contents).toHaveLength(1);
    expect(state.contents[0].rows).toHaveLength(1);
    expect(state.contents[0].colsCount).toBe(2);
  });

  it('não lança no build quando a linha vazia permanece no documento', () => {
    const state = buildWithItems([], true);

    expect(state.contents[0].rows).toHaveLength(2);
    expect(state.contents[0].rows[1].cells).toEqual([]);
    expect(state.contents[0].colsCount).toBe(2);
  });

  it('continua esticando a última célula das linhas com menos colunas', () => {
    const state = buildWithItems(['Único'], true);

    expect(state.contents[0].rows[1].cells).toHaveLength(1);
    expect(state.contents[0].rows[1].cells[0].colspan).toBe(2);
  });
});
