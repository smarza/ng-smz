import { signal, WritableSignal } from '@angular/core';
import { USERS_PATH } from '../../routes';
import { AuthClaimDefinitions } from '@ngx-smz/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const INITIAL_SIDEBAR: SmzUiMenuItem[] = [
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
  // Esse item serve para testar o acesso a um item que não existe
  // Nesse caso, o item "Sem Acesso" não deve aparecer na sidebar
  // e o Menu "Não pode aparecer	 deve ser removido da sidebar" uma vez que não tem acesso a nenhum item
  {
    label: 'Não pode aparecer',
    icon: 'fa-solid fa-calendar-alt',
    items: [
      {
        label: 'Sem Acesso',
        icon: 'fa-solid fa-circle text-xs',
        routerLink: [USERS_PATH],
        claims: ['NON_EXISTING_CLAIM'],
      },
    ],
  },
];

export const appSidebar: WritableSignal<SmzUiMenuItem[]> = signal<SmzUiMenuItem[]>(INITIAL_SIDEBAR);
