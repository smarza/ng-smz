import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { of } from 'rxjs';

import { hasCardsGlobalFilterPaths, SmzCardsState } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzCardsBuilder } from './state-builder';

interface ScenarioCard {
  name: string;
  strategy: string;
  notes: string;
}

function buildFlipCards(configure?: (builder: SmzCardsBuilder<ScenarioCard>) => SmzCardsBuilder<ScenarioCard>): SmzCardsState<ScenarioCard> {
  const builder = new SmzCardsBuilder<ScenarioCard>()
    .setSource(of([{ name: 'Cenário Setores', strategy: 'Meta de Irevest', notes: 'Cálculo Concluído' }]))
    .template()
      .flipCard()
        .front()
          .html('')
          .front
        .back()
          .html('')
          .back
        .template
      .cards;

  return (configure ? configure(builder) : builder).build();
}

describe('SmzCardsBuilder global search', () => {
  it('uses flip card properties as the global search paths', () => {
    const state = buildFlipCards(builder => builder.setGlobalFilterProperties('name', 'strategy', 'name', '  ', ''));

    expect(state.view.filterBy).toBe('name,strategy');
    expect(state.view.showGlobalFilter).toBe(true);
    expect(state.template.globalFilterProperties).toEqual(['name', 'strategy']);
  });

  it('hides only the search field and keeps the configured paths', () => {
    const state = buildFlipCards(builder => builder
      .setGlobalFilterProperties('name', 'strategy')
      .hideGlobalFilter());

    expect(state.view.showGlobalFilter).toBe(false);
    expect(state.view.filterBy).toBe('name,strategy');
    expect(state.view.showHeader).toBe(true);
    expect(state.view.paginator).toBe(true);
  });

  it('keeps paths marked on individual text blocks', () => {
    const state = new SmzCardsBuilder<ScenarioCard>()
      .setSource(of([]))
      .setGlobalFilterProperties('name')
      .template()
        .infoA()
          .title('notes')
            .enableGlobalFilter()
            .template
          .template
        .cards
      .build();

    expect(state.view.filterBy).toBe('name,notes');
    expect(state.view.showGlobalFilter).toBe(true);
  });

  it('leaves the list unfiltered when no search paths are configured', () => {
    const state = buildFlipCards();

    expect(state.view.filterBy).toBe('');
    expect(state.view.showGlobalFilter).toBe(true);
    expect(hasCardsGlobalFilterPaths(state.view.filterBy)).toBe(false);
    expect(hasCardsGlobalFilterPaths('name')).toBe(true);
  });
});
