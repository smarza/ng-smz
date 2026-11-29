import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

export interface SmzMenuItem extends SmzUiMenuItem {
  hasClaimAccess?: string;
  conditional?: SmzConditional<'visible' | 'disabled'>;
  transforms?: Array<(item: any) => Partial<SmzUiMenuItem>>;
  dataMap?: (item: any) => any;
  items?: SmzMenuItem[];
  confirmable?: {
    message: string;
    title: string;
    isCritical?: boolean;
  }
  // Hephaestus layout only
  hideSeparator?: boolean;
  showAsCaption?: boolean;
  command?(event: any): void;
}

export interface SmzConditional<T> {
  condition: (item: any) => boolean;
  property: T;
}