/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { createSelector, Selector } from '@ngxs/store';
import { RouterParamsState, RouterParamsStateModel } from './router-params.state';

// @dynamic
export class RouterParamsSelectors {
  public static params(key: string): any {
    return createSelector([RouterParamsState], (state: RouterParamsStateModel) => state.params[key] ?? {});
  }

    @Selector([RouterParamsState])
  public static queryParams(state: RouterParamsStateModel): any {
    return state.queryParams;
  }

    public static singleQueryParam(key: string): any {
      return createSelector([RouterParamsState], (state: RouterParamsStateModel) => state.queryParams[key]);
    }

}
