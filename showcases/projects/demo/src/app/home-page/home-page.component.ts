import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserTokenService } from '@ng-smz/utils';

export const HOME_PATH = 'home';

@Component({
  selector: 'demo-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <p>
      home-page works!
    </p>
    <button type="button" (click)="logout()">Logout</button>
    <button type="button" routerLink="/login">Ir para Login</button>
  `,
  styles: ``
})
export class HomePageComponent {
  private userTokenService = inject(UserTokenService);

  public logout(): void {
    this.userTokenService.unRegisterUser();
  }

}
