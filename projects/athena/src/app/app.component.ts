import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthenticationActions, BoilerplateService, NewAthenaLayoutModule, NgxSmzFaqsModule, RbkAccessControlModule } from '@ngx-smz/core';
import { FilterMatchMode } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
import { MenuCreation, MenuHelperService, ThemeManagerService } from '@ngx-smz/core';
import { RouterOutlet } from '@angular/router';
import { ProteusModule } from './ui/features/proteus/proteus.module';
import { ToastModule } from 'primeng/toast';
import { SmzUILayout } from '@ngx-smz/layout';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NewAthenaLayoutModule,
    ProteusModule,
    ToastModule,
    // FontAwesomeModule,
    RbkAccessControlModule,
    NgxSmzFaqsModule
  ],
  template: `
    <smz-ui-new-athena-layout [menu]="smzUILayout.sidebar()" [profile]="menuService.profile">
      <router-outlet></router-outlet>
      <ng-template pTemplate="headerExtras"></ng-template>
      <smz-faqs></smz-faqs>
    </smz-ui-new-athena-layout>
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
        FilterMatchMode.STARTS_WITH,
        FilterMatchMode.CONTAINS,
        FilterMatchMode.NOT_CONTAINS,
        FilterMatchMode.ENDS_WITH,
        FilterMatchMode.EQUALS,
        FilterMatchMode.NOT_EQUALS
      ],
      numeric: [
        FilterMatchMode.EQUALS,
        FilterMatchMode.NOT_EQUALS,
        FilterMatchMode.LESS_THAN,
        FilterMatchMode.LESS_THAN_OR_EQUAL_TO,
        FilterMatchMode.GREATER_THAN,
        FilterMatchMode.GREATER_THAN_OR_EQUAL_TO
      ],
      date: [
        FilterMatchMode.DATE_IS,
        FilterMatchMode.DATE_IS_NOT,
        FilterMatchMode.DATE_BEFORE,
        FilterMatchMode.DATE_AFTER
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