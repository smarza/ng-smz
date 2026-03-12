import { State, Action, StateContext } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { UiActions } from './ui.actions';
import { NotificationsUiState } from './notifications/notifications.state';
import { LayoutUiState } from './layout/layout.state';
import { RouterParamsState } from '../../modules/smz-router-params/state/router-params/router-params.state';
import { CommentsUiState } from './comments/comments.state';
import { ExcelsUiState } from './excels/excels.state';
import { DialogsState } from '../../modules/smz-dialogs/state/dialogs/dialogs.state';

type NgxsStateClass = new (...args: unknown[]) => unknown;

export const UI_STATES: NgxsStateClass[] = [LayoutUiState, NotificationsUiState, RouterParamsState, CommentsUiState, ExcelsUiState, DialogsState];

export const UI_REQUIRED_ACTIONS: unknown[] = [];

@State({
  name: 'ui',
  defaults: {},
  children: UI_STATES as never[]
})
@Injectable()
export class UiState {

  @Action(UiActions.Clear)
  public clear(ctx: StateContext<unknown>): void {
    void ctx;
  }

  @Action(UiActions.Restore)
  public restore(ctx: StateContext<unknown>): void {
    const state = ctx.getState();
    ctx.patchState({
      ...(typeof state === 'object' && state !== null ? state as Record<string, unknown> : {})
    });
  }
}