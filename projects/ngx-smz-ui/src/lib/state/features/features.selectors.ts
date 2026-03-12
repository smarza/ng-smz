import { createSelector } from '@ngxs/store';
import { FeaturesState } from './features.state';

interface FeatureStateSlice {
  lastUpdated?: unknown;
}

export class FeaturesSelectors {
  public static areStatesInitialized(states: string[]): (state: Record<string, FeatureStateSlice>) => boolean {
    return createSelector([FeaturesState], (state: Record<string, FeatureStateSlice>): boolean => {
      let allLoaded = true;

      for (const stateName of states) {
        const slice = state[stateName];
        allLoaded = allLoaded && slice?.lastUpdated != null;
      }
      return allLoaded;
    }) as (state: Record<string, FeatureStateSlice>) => boolean;
  }
}