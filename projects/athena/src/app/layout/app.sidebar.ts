import { signal, WritableSignal } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const INITIAL_SIDEBAR: SmzUiMenuItem[] = [
];

export const appSidebar: WritableSignal<SmzUiMenuItem[]> = signal<SmzUiMenuItem[]>(INITIAL_SIDEBAR);