import { State, Action, StateContext } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { FeaturesActions } from './features.actions';
import { GlobalInjector } from '../../common/services/global-injector';

type NgxsStateClass = new (...args: unknown[]) => unknown;

export const FEATURE_STATES: NgxsStateClass[] = [];

@State({
  name: 'features',
  defaults: {},
  children: FEATURE_STATES as never[]
})
@Injectable()
export class FeaturesState {
  @Action(FeaturesActions.Clear)
  public clear(ctx: StateContext<Record<string, unknown>>): void {
    const newState = {};

    for (const stateConfig of Object.keys(GlobalInjector.config.rbkUtils.state.feature)) {
      if (GlobalInjector.config.rbkUtils.state.feature[stateConfig].clearFunction != null) {
        newState[stateConfig] = GlobalInjector.config.rbkUtils.state.feature[stateConfig].clearFunction();
      }
      if (GlobalInjector.config.rbkUtils.state.feature[stateConfig].clearAction != null) {
        ctx.dispatch(GlobalInjector.config.rbkUtils.state.feature[stateConfig].clearAction);
      }
    }

    ctx.patchState(newState);
  }

  @Action(FeaturesActions.Restore)
  public restore(ctx: StateContext<Record<string, unknown>>): void {
    ctx.patchState({
      ...ctx.getState()
    });
  }
}