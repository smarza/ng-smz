/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { MenuType } from '../../core/models/menu-types';
import { SidebarState } from '../../core/models/sidebar-states';

export class HephaestusLayout {
  menu: HephaestusMenuTypes;
  sidebarState: HephaestusSidebarStates;
  mobileSidebarState: HephaestusSidebarStates;
  sidebarWidth: string;
  sidebarSlimWidth: string;
  topbarMenuIcon?: {
        toClose: string,
        toOpen: string
    };
  enableNavigationBack?: boolean;
  hideSidebarAfterNavigationEnd?: boolean;

}

export type HephaestusMenuTypes = MenuType.STATIC | MenuType.OVERLAY | MenuType.SLIM;

export type HephaestusSidebarStates = SidebarState.ACTIVE | SidebarState.INACTIVE;

