import { Injectable } from '@angular/core';
import { Action, State, StateContext } from '@ngxs/store';

export interface DeclarativeDemoUiSpecStateModel {
  readonly lastRegistryDispatchScenario: string | null;
}

export class RegistryDispatchDemoAction {
  public static readonly type = '[UiSpecDemo] RegistryDispatch';

  constructor(public readonly payload: { readonly scenario: string }) {}
}

@State<DeclarativeDemoUiSpecStateModel>({
  name: 'declarativeDemoUiSpec',
  defaults: {
    lastRegistryDispatchScenario: null,
  },
})
@Injectable()
export class DeclarativeDemoUiSpecState {
  @Action(RegistryDispatchDemoAction)
  public registryDispatch(
    ctx: StateContext<DeclarativeDemoUiSpecStateModel>,
    action: RegistryDispatchDemoAction,
  ): void {
    ctx.patchState({ lastRegistryDispatchScenario: action.payload.scenario });
  }
}
