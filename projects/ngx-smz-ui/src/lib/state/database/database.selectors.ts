import { createSelector } from '@ngxs/store';
import { DatabaseState } from './database.state';

interface DatabaseStateSlice {
  lastUpdated?: unknown;
}

export class DatabaseSelectors {
  public static areStatesInitialized(states: string[]): (state: Record<string, DatabaseStateSlice>) => boolean {
    const selector = createSelector([DatabaseState], (state: Record<string, DatabaseStateSlice>) => {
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