import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SMZ_LOGIN_PAGE, UserTokenService } from '@ng-smz/core';
import { Store } from '@ngxs/store';
import { Navigate } from '@ngxs/router-plugin';

export const HOME_PATH = 'home';

@Component({
  selector: 'material-demo-home-page',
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
