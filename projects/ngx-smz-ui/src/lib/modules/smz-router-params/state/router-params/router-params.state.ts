/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { State, Action, StateContext, Store } from '@ngxs/store';
import { RouterParamsActions } from './router-params.actions';
import { cloneDeep } from 'lodash-es';
import { ActivatedRoute } from '@angular/router';

export interface RouterParamsStateModel
{
    params: { [key: string]: any };
    queryParams: any
}

export const getInitialState = (): RouterParamsStateModel => ({
  params: {},
  queryParams: {}
});

// @dynamic
@State<RouterParamsStateModel>({
  name: 'routerParams',
  defaults: getInitialState()
})

@Injectable()
export class RouterParamsState {
  constructor(private route: ActivatedRoute, private store: Store) {
    this.route.queryParams.subscribe(
      params => {
        store.dispatch(new RouterParamsActions.UpdateQueryParams(params));
      }
    );
  }

    @Action(RouterParamsActions.Update)
  public onUpdate(ctx: StateContext<RouterParamsStateModel>, action: RouterParamsActions.Update): void {
    const params = cloneDeep(ctx.getState().params);
    params[action.key] = cloneDeep(action.data);
    ctx.patchState({ params });
  }

    @Action(RouterParamsActions.UpdateQueryParams)
    public onUpdateQueryParams(ctx: StateContext<RouterParamsStateModel>, action: RouterParamsActions.UpdateQueryParams): void {
      ctx.patchState({ queryParams: action.data });
    }
}