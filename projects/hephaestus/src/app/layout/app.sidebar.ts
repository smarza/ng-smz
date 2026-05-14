import { signal, WritableSignal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { USERS_PATH } from '../../routes';
import { AuthClaimDefinitions } from '@ngx-smz/core';

export const INITIAL_SIDEBAR: MenuItem[] = [
  {
    label: 'Usuários',
    icon: 'fa-solid fa-calendar-alt',
    items: [
      {
        label: 'Listagem de Usuários',
        icon: 'fa-solid fa-circle text-xs',
        routerLink: [USERS_PATH],
        claims: [AuthClaimDefinitions.MANAGE_USERS],
      },
    ],
  },
];

export const appSidebar: WritableSignal<MenuItem[]> = signal<MenuItem[]>(INITIAL_SIDEBAR);
