import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserTokenService } from '@ng-smz/core';
import { Store } from '@ngxs/store';
import { Navigate } from '@ngxs/router-plugin';

// UI
import { SMZ_LOGIN_PAGE } from '@ng-smz/ui-primeng';

export const HOME_PATH = 'home';

@Component({
  selector: 'primeng-demo-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <p>
      home-page works!
    </p>
    <button type="button" (click)="logout()">Logout</button>
  `,
  styles: ``
})
export class HomePageComponent {
  private userTokenService = inject(UserTokenService);
  private store = inject(Store);

  public logout(): void {
    this.userTokenService.unRegisterUser();
    this.store.dispatch(new Navigate([SMZ_LOGIN_PAGE]));
  }

}
