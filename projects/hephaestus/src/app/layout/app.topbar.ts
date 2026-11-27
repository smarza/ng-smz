import { signal, WritableSignal } from '@angular/core';
import { Topbar } from '@ngx-smz/layout';

export const appTopbar: WritableSignal<Topbar> = signal<Topbar>({
  // No menu slim o alternador só aparece quando o menu vira gaveta (telas pequenas).
  showMenuToggle: true,
  // Antigo `enableNavigationBack` do `HephaestusLayout`.
  showBackButton: true,
  showProfileMenu: true,
  logoPath: {
    light: 'assets/images/logos/horizontal-light.svg',
    dark: 'assets/images/logos/horizontal-dark.svg'
  },
  appName: undefined,
  showConfigurator: false,
  showDarkModeToggle: false,
  // O perfil é preenchido na inicialização (`app.config.ts`), porque lê o estado de autenticação.
  features: [],
  menuItems: []
});