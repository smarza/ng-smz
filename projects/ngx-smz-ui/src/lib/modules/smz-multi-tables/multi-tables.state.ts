/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzTableState } from '../smz-tables/models/table-state';
import { Observable } from 'rxjs';

export interface SmzMultiTablesState {
  isDebug: boolean;
  styleClass: string;
  tabs: SmzMultiTablesTab[];
}

export interface SmzMultiTablesTab {
  _id: string;
  _originalId: string;
  _isDuplicated: boolean;
  allowDuplication: boolean;
  styleClass: string;
  // TODO: PrimeNg v19 changed the way to handle the selected tab
  // The selected tab is now handled by a signal
  selected: boolean;
  // TODO: Closeable tab is not supported in PrimeNG v19
  closable: boolean;
  header: {
    styleClass: string;
    label: {
      name: string;
      styleClass: string;
    }
    icon: {
      isVisible: boolean;
      name: string;
      styleClass: string;
    }
  }
  table: {
    state: SmzTableState;
    items$: Observable<any[]>
  };
}