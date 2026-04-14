import { signal, WritableSignal } from '@angular/core';
import { MenuItem } from 'primeng/api';

export const INITIAL_SIDEBAR: MenuItem[] = [
];

export const appSidebar: WritableSignal<MenuItem[]> = signal<MenuItem[]>(INITIAL_SIDEBAR);
