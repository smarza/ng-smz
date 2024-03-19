import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { UserTokenService } from '@ng-smz/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
  Demo With Material
  <div>isAuthenticated: {{ userTokenService.isAuthenticated() }}</div>

  @if(userTokenService.isAuthenticated()) {
    <div>Usuário: {{ userTokenService.userdata().username }}</div>
  }

  <router-outlet></router-outlet>
  `
})
export class AppComponent {
  public readonly userTokenService = inject(UserTokenService);

  constructor() {
  }
}
