import { createSelector, Selector } from '@ngxs/store';
import { PlantsState, PlantsStateModel } from './plants.state';
import { PlantDetails } from './plant-details';

export class PlantsSelectors {
  @Selector([PlantsState])
  public static all(state: PlantsStateModel): PlantDetails[] {
    return state.items;
  }

  public static single(id: string): (state: PlantsStateModel) => PlantDetails {
    return createSelector([PlantsState], (state: PlantsStateModel) => id == null ? null : state.items.find(x => x.id === id));
  }
}
