/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { MenuType } from '../../core/models/menu-types';
import { SidebarState } from '../../core/models/sidebar-states';

export class NewAthenaLayout {
  menu: NewAthenaMenuTypes;
  sidebarState: NewAthenaSidebarStates;
  mobileSidebarState: NewAthenaSidebarStates;
  sidebarWidth: string;
  sidebarSlimWidth: string;
  enlargeTopbarLogo?: boolean;
  hideResponsiveMenuButton?: boolean;

}

export type NewAthenaMenuTypes = MenuType.STATIC | MenuType.OVERLAY | MenuType.SLIM | MenuType.HORIZONTAL;

export type NewAthenaSidebarStates = SidebarState.ACTIVE | SidebarState.INACTIVE;
