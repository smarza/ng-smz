import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthenticationActions, BoilerplateService, NgxSmzFaqsModule, RbkAccessControlModule, SmzTenantSwitchComponent } from '@ngx-smz/core';
import { MenuCreation, MenuHelperService, ThemeManagerService } from '@ngx-smz/core';
import { ProteusModule } from './ui/features/proteus/proteus.module';
import { AppLayout, SmzUILayout } from '@ngx-smz/layout';
import { SmzFilterMatchMode, SmzLocaleService, SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [
    AppLayout,
    SmzTemplateDirective,
    SmzTenantSwitchComponent,
    ProteusModule,
    RbkAccessControlModule,
    NgxSmzFaqsModule
  ],
  template: `
    <!--
      Casca do @ngx-smz/layout em volta de todas as rotas (ela tem o próprio router-outlet). Login e páginas de erro
      usam data.layout.mode 'none'. Loader e toast são montados pela casca (app.config.ts).
    -->
    <app-layout>
      <!-- Troca de tenant na topbar, como no layout antigo. -->
      <ng-template smzTemplate="headerExtras">
        <smz-tenant-switch></smz-tenant-switch>
      </ng-template>
    </app-layout>
    <smz-faqs></smz-faqs>
`
})
export class AppComponent {
  private readonly store = inject(Store);
  protected readonly menuService = inject(MenuHelperService);
  protected readonly smzUILayout = inject(SmzUILayout);
  private readonly themeManager = inject(ThemeManagerService);
  private readonly locale = inject(SmzLocaleService);
  private readonly boilerplateService = inject(BoilerplateService);

  constructor() {

    this.boilerplateService.init(() => {
      this.themeManager.createCss('assets/styles/custom-forms.css');
      this.themeManager.createCss('assets/styles/custom-layout.css');
      this.themeManager.createCss('assets/styles/custom-tables.css');
      this.themeManager.createCss('assets/styles/custom-dialogs.css');
      this.themeManager.createCss('assets/styles/custom-context-menu.css');

      this.menuService.setProfileBuild(() => this.setupProfileMenu());
      this.menuService.rebuild();
    });

    this.locale.filterMatchModeOptions = {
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
