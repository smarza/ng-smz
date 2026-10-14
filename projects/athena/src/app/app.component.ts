import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthenticationActions, BoilerplateService, NgxSmzFaqsModule, RbkAccessControlModule } from '@ngx-smz/core';
import { PrimeNG } from 'primeng/config';
import { MenuCreation, MenuHelperService, ThemeManagerService } from '@ngx-smz/core';
import { RouterOutlet } from '@angular/router';
import { ProteusModule } from './ui/features/proteus/proteus.module';
import { SmzUILayout } from '@ngx-smz/layout';
import { SmzFilterMatchMode, SmzToastContainerComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ProteusModule,
    SmzToastContainerComponent,
    RbkAccessControlModule,
    NgxSmzFaqsModule
  ],
  template: `
    <router-outlet></router-outlet>
    <smz-faqs></smz-faqs>
`
})
export class AppComponent {
  private readonly store = inject(Store);
  protected readonly menuService = inject(MenuHelperService);
  protected readonly smzUILayout = inject(SmzUILayout);
  private readonly themeManager = inject(ThemeManagerService);
  private readonly primeNg = inject(PrimeNG);
  private readonly boilerplateService = inject(BoilerplateService);

  constructor() {

    this.boilerplateService.init(() => {
      this.themeManager.createCss('assets/styles/custom-prime-menu.css');
      this.themeManager.createCss('assets/styles/custom-forms.css');
      this.themeManager.createCss('assets/styles/custom-layout.css');
      this.themeManager.createCss('assets/styles/custom-tables.css');
      this.themeManager.createCss('assets/styles/custom-dialogs.css');
      this.themeManager.createCss('assets/styles/custom-context-menu.css');

      this.menuService.setProfileBuild(() => this.setupProfileMenu());
      this.menuService.rebuild();
    });

    this.primeNg.filterMatchModeOptions = {
      text: [
        SmzFilterMatchMode.STARTS_WITH,
        SmzFilterMatchMode.CONTAINS,
        SmzFilterMatchMode.NOT_CONTAINS,
        SmzFilterMatchMode.ENDS_WITH,
        SmzFilterMatchMode.EQUALS,
        SmzFilterMatchMode.NOT_EQUALS
      ],
      numeric: [
        SmzFilterMatchMode.EQUALS,
        SmzFilterMatchMode.NOT_EQUALS,
        SmzFilterMatchMode.LESS_THAN,
        SmzFilterMatchMode.LESS_THAN_OR_EQUAL_TO,
        SmzFilterMatchMode.GREATER_THAN,
        SmzFilterMatchMode.GREATER_THAN_OR_EQUAL_TO
      ],
      date: [
        SmzFilterMatchMode.DATE_IS,
        SmzFilterMatchMode.DATE_IS_NOT,
        SmzFilterMatchMode.DATE_BEFORE,
        SmzFilterMatchMode.DATE_AFTER
      ]
    };
  }

  public setupProfileMenu(): MenuCreation[] {
    return [
      {
        label: 'Logout',
        icon: 'fa-solid fa-right-from-bracket',
        command: (): void => { this.store.dispatch(new AuthenticationActions.Logout(null)); },
      },
    ];
  }
}
