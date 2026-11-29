import { Component, inject } from '@angular/core';
import {
  BoilerplateService,
  RbkAccessControlModule,
  ThemeManagerService,
  NgxSmzDockModule,
  NgxSmzUiBlockModule,
  SmzExportDialogModule,
  MenuCreation,
  AuthenticationActions,
  MenuHelperService,
  SmzTenantSwitchComponent
} from '@ngx-smz/core';

import { AppLayout, SmzUILayout } from '@ngx-smz/layout';
import { Store } from '@ngxs/store';
import { CommonModule } from '@angular/common';
import { ProteusModule } from './ui/features/proteus/proteus.module';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [
    AppLayout,
    SmzTemplateDirective,
    SmzTenantSwitchComponent,
    NgxSmzDockModule,
    NgxSmzUiBlockModule,
    SmzExportDialogModule,
    ProteusModule,
    RbkAccessControlModule,
    CommonModule
  ],
  template: `
  <!--
    Casca do @ngx-smz/layout em volta de todas as rotas (ela tem o próprio router-outlet), no lugar do antigo
    smz-ui-hephaestus-layout. Login e páginas de erro usam data.layout.mode 'none'. Menu, perfil, loader e toast
    vêm da configuração (app.config.ts), não de inputs.
  -->
  <app-layout>
    <!-- Troca de tenant na topbar, como no layout antigo. -->
    <ng-template smzTemplate="headerExtras">
      <smz-tenant-switch></smz-tenant-switch>
    </ng-template>
  </app-layout>
  `,
})
export class AppComponent {

  public readonly store = inject(Store);
  public readonly smzUILayout = inject(SmzUILayout);
  public readonly menuService = inject(MenuHelperService);

  constructor(private boilerplateService: BoilerplateService, private themeManager: ThemeManagerService) {
    this.boilerplateService.init(() => {
      this.themeManager.createCss('assets/styles/custom-forms.css');

      this.themeManager.createCss('assets/styles/custom-layout.css');
      this.themeManager.createCss('assets/styles/custom-tables.css');
      this.themeManager.createCss('assets/styles/custom-dialogs.css');
      this.themeManager.createCss('assets/styles/custom-context-menu.css');

      this.menuService.setProfileBuild(() => this.setupProfileMenu());
      this.menuService.rebuild();
    });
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
