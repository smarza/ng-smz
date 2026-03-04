import { createSelector } from '@ngxs/store';
import { UiState } from './ui.state';

interface UiStateSlice {
  lastUpdated?: unknown;
}

export class UiSelectors {
  public static areStatesInitialized(states: string[]): (state: Record<string, UiStateSlice>) => boolean {
    const selector = createSelector([UiState], (state: Record<string, UiStateSlice>) => {
      let allLoaded = true;

      for (const stateName of states) {
        const slice = state[stateName];
        allLoaded = allLoaded && slice != null && slice.lastUpdated != null;
      }
      return allLoaded;
    });

    return selector;
  }
}