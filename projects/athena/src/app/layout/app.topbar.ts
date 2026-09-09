import { signal, WritableSignal } from '@angular/core';
import { Topbar } from '@ngx-smz/layout';

export const appTopbar: WritableSignal<Topbar> = signal<Topbar>({
  showMenuToggle: false,
  showBackButton: false,
  showProfileMenu: true,
  logoPath: {
    light: 'assets/layout/app/horizontal-light.svg',
    dark: 'assets/layout/app/horizontal-dark.svg'
  },
  appName: undefined,
  showConfigurator: false,
  showDarkModeToggle: false,
  features: [],
  menuItems: []
})