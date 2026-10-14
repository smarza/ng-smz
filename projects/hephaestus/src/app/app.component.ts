import { Component, inject } from '@angular/core';
import {
  BoilerplateService,
  GlobalLoaderModule,
  RbkAccessControlModule,
  ThemeManagerService,
  NgxSmzDockModule,
  NgxSmzUiBlockModule,
  SmzExportDialogModule,
  HephaestusLayoutModule,
  MenuCreation,
  AuthenticationActions,
  MenuHelperService,
  SmzToastComponent
} from '@ngx-smz/core';

import { RouterOutlet } from '@angular/router';
import { SmzUILayout } from '@ngx-smz/layout';
import { Store } from '@ngxs/store';
import { CommonModule } from '@angular/common';
import { ProteusModule } from './ui/features/proteus/proteus.module';
import { SmzToastContainerComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HephaestusLayoutModule,
    GlobalLoaderModule,
    SmzToastContainerComponent,
    SmzToastComponent,
    NgxSmzDockModule,
    NgxSmzUiBlockModule,
    SmzExportDialogModule,
    ProteusModule,
    RbkAccessControlModule,
    CommonModule
  ],
  template: `
  <smz-ui-hephaestus-layout [menu]="smzUILayout.sidebar()" [profile]="menuService.profile"><router-outlet></router-outlet></smz-ui-hephaestus-layout>
  <smz-ui-toast></smz-ui-toast>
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
