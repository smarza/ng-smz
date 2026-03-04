/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Selector } from '@ngxs/store';
import { LayoutState } from '../../../core/models/layout';
import { MenuType } from '../../../core/models/menu-types';
import { SidebarState } from '../../../core/models/sidebar-states';
import { LayoutUiState, UiStateModel } from '../../../../../state/ui/layout/layout.state';
import { NewAthenaLayout } from '../layout.config';
import { UiAthenaState, UiAthenaStateModel } from './ui-layout.state';

export class UiAthenaSelectors {

    @Selector([UiAthenaState, LayoutUiState])
  public static state(state: UiAthenaStateModel, ui: UiStateModel): LayoutState {
    const layoutClass = `layout-${state.config.menu}`;
    const sidebarClass = `${layoutClass}-${state.config.sidebarState}`;
    const mobileSidebarClass = state.config.sidebarState === SidebarState.ACTIVE ? `layout-mobile-${state.config.sidebarState}` : '';
    const isOverlayVisible = state.config.menu === MenuType.OVERLAY && state.config.sidebarState === SidebarState.ACTIVE;
    const contentClass = '';

    const layout: LayoutState = {
      ...state.state,
      wrapperClass: `${layoutClass} ${sidebarClass} ${mobileSidebarClass}`,
      isOverlayVisible,
      contentClass
    };

    return layout;
  }

    @Selector([UiAthenaState])
    public static topbarTitle(state: UiAthenaStateModel): string {
      return state.state.topbarTitle;
    }

    @Selector([UiAthenaState])
    public static layout(state: UiAthenaStateModel): NewAthenaLayout {
      return state.config;
    }


}