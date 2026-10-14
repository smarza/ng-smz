import { signal, WritableSignal } from '@angular/core';
import { INITIAL_SIDEBAR } from './static-data';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const appSidebar: WritableSignal<SmzUiMenuItem[]> = signal<SmzUiMenuItem[]>(INITIAL_SIDEBAR);