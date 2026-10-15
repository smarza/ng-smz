import { signal, WritableSignal } from '@angular/core';
import { SmzTenantSwitchComponent } from '@ngx-smz/core';
import { Topbar } from '@ngx-smz/layout';

export const appTopbar: WritableSignal<Topbar> = signal<Topbar>({
  showMenuToggle: false,
  showBackButton: true,
  logoPath: {
    light: 'horizontal-light.svg',
    dark: 'horizontal-dark.svg'
  },
  appName: 'Playground',
  showConfigurator: true,
  showDarkModeToggle: true,
  menuItems: [
    // {
    //   component: {
    //     component: SmzTenantSwitchComponent,
    //     inputs: [],
    //     outputs: []
    //   }
    // },
    {
        icon: 'fa-solid fa-calendar',
        label: 'Calendar',
        routerLink: '/calendar',
        callback: () => {
            console.log('Calendar');
        }
    },
    {
        icon: 'fa-solid fa-user',
        label: 'Profile',
        callback: () => {
            console.log('Profile');
        }
    },
    {
        icon: 'fa-solid fa-inbox',
        label: 'Messages',
        callback: () => {
            console.log('Messages');
        }
    }
  ]
})