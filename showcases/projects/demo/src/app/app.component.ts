import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { UserTokenService } from '@ng-smz/utils';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
  <div>isAuthenticated: {{ userTokenService.isAuthenticated() }}</div>
  <router-outlet></router-outlet>
  `
})
export class AppComponent {
  public userTokenService = inject(UserTokenService);

  constructor() {
  }
}
