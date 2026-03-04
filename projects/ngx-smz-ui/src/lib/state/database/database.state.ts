import { State, Action, StateContext } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { DatabaseActions } from './database.actions';
import { GlobalInjector } from '../../common/services/global-injector';

type NgxsStateClass = new (...args: unknown[]) => unknown;

export const DATABASE_STATES: NgxsStateClass[] = [];

export const DATABASE_REQUIRED_ACTIONS: unknown[] = [];

@State({
  name: 'database',
  defaults: {},
  children: DATABASE_STATES as never[]
})
@Injectable()
export class DatabaseState {

  @Action(DatabaseActions.Clear)
  public clear(ctx: StateContext<Record<string, unknown>>): void {
    const newState = {};

    const databaseConfig = GlobalInjector.config.rbkUtils.state.database as Record<string, { clearFunction?: () => unknown; clearAction?: unknown }>;
    for (const stateConfig of Object.keys(databaseConfig)) {
      const clearFn = databaseConfig[stateConfig].clearFunction;
      if (clearFn != null) {
        newState[stateConfig] = clearFn();
      }
      if (databaseConfig[stateConfig].clearAction != null) {
        ctx.dispatch(databaseConfig[stateConfig].clearAction);
      }
    }

    ctx.patchState(newState);
  }

  @Action(DatabaseActions.Restore)
  public restore(ctx: StateContext<Record<string, unknown>>): void {
    ctx.patchState({
      ...ctx.getState()
    });
  }
}