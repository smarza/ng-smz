import { State, Action, StateContext } from '@ngxs/store';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { PlantsActions } from './plants.actions';
import { PlantsService } from './plants.service';
import { PlantDetails } from './plant-details';


export const PLANTS_STATE_NAME = 'plants';

export interface PlantsStateModel {
  items: PlantDetails[];
  lastUpdated?: Date;
}

export const getInitialPlantsState = (): PlantsStateModel => ({
  items: [],
  lastUpdated: null
});

@State<PlantsStateModel>({
  name: PLANTS_STATE_NAME,
  defaults: getInitialPlantsState()
})

@Injectable()
export class PlantsState {
  constructor(private readonly apiService: PlantsService) { }


  @Action(PlantsActions.LoadAll)
  public loadAll$(ctx: StateContext<PlantsStateModel>): Observable<PlantDetails[]> {
    return this.apiService.all().pipe(
      tap((result: PlantDetails[]) => {
        ctx.patchState({
          lastUpdated: new Date(),
          items: result,
        });
      })
    );
  }

  @Action(PlantsActions.Clear)
  public clear(ctx: StateContext<PlantsStateModel>): void {
    ctx.patchState({
      items: [],
      lastUpdated: null
    });
  }
}
