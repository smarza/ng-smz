import { signal, WritableSignal } from '@angular/core';
import { Topbar } from '@ngx-smz/layout';

export const appTopbar: WritableSignal<Topbar> = signal<Topbar>({
  // No menu horizontal o alternador só aparece quando o menu vira gaveta (telas pequenas).
  showMenuToggle: true,
  showBackButton: false,
  showProfileMenu: true,
  // Sino do core (`smz-ui-notifications`), configurado em `.notifications()` no builder do core.
  showNotifications: true,
  logoPath: {
    // Topbar vinho nos dois modos: sempre o logotipo para fundo escuro.
    light: 'assets/layout/app/horizontal-dark.svg',
    dark: 'assets/layout/app/horizontal-dark.svg'
  },
  appName: undefined,
  showConfigurator: false,
  // Editor de tema do core (só em build de desenvolvimento).
  showThemeEditor: true,
  showDarkModeToggle: false,
  // O perfil é preenchido na inicialização (`app.config.ts`), porque lê o estado de autenticação.
  features: [],
  menuItems: []
});
