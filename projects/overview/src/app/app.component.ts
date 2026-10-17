
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { MenuHelperService, ThemeManagerService, BoilerplateService, CLAIMS_PAGE_ROUTE, ROLES_PAGE_ROUTE, NewAthenaLayoutModule, RbkAccessControlModule, USERS_PAGE_ROUTE } from '@ngx-smz/core';
import { ProteusModule } from './ui/proteus/proteus.module';
import { SmzButtonComponent, SmzThemeService } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NewAthenaLayoutModule,
    RbkAccessControlModule,
    ProteusModule,
    SmzButtonComponent
],
  template: `
<smz-ui-new-athena-layout [profile]="menuService.profile">
  <router-outlet></router-outlet>
  <ng-template smzTemplate="headerExtras">
    <div class="flex-1 basis-0 flex flex-wrap items-center justify-start flex-nowrap gap-4 p-2">
      <div class="flex-1">mega</div>
      <div>search</div>
      <div>uns</div>
      <button smzButton type="button" label="Change Primary Color" (click)="changePrimaryColor()"></button>
    </div>
  </ng-template>
</smz-ui-new-athena-layout>
  `,
})
export class AppComponent {
  constructor(private store: Store, private boilerplateService: BoilerplateService, public menuService: MenuHelperService, private themeManager: ThemeManagerService, private theme: SmzThemeService) {

    this.boilerplateService.init(() => {
      this.themeManager.createCss('assets/priority-styles.css');

      this.menuService.setProfile([
        { label: 'Logout', icon: 'fa-solid fa-power-off', routerLink: ['/login'] },
        { label: 'Permissões de Acesso', icon: 'fa-solid fa-circle', routerLink: CLAIMS_PAGE_ROUTE },
        { label: 'Regras de Acesso', icon: 'fa-solid fa-circle', routerLink: ROLES_PAGE_ROUTE },
        { label: 'Usuários', icon: 'fa-solid fa-users', routerLink: USERS_PAGE_ROUTE },
      ]);
    });
  }

  changePrimaryColor() {
    this.theme.setPrimaryPalette({ 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca' });
  }
}
