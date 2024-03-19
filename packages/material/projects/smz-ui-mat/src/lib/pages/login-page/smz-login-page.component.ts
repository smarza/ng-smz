import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthenticationService, LoginPayload, SmzRouteService, UserTokenService } from '@ng-smz/core';
import { MatButtonModule } from '@angular/material/button';

export const SMZ_LOGIN_PAGE = 'login';

@Component({
  selector: 'smz-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  template: `
    <p>
      smz-mat-login-page works!
    </p>
    <button mat-flat-button color="primary" (click)="fakeLogin()">Login com Token hardcoded</button>
    <button mat-flat-button color="primary" (click)="login()">Login pegando Token da Api</button>

    <div class="login-container">
    <form class="login-form" (submit)="login()">
      <input type="email" placeholder="Email" name="email" required>
      <input type="password" placeholder="Password" name="password" required>
      <button type="submit">Login</button>
    </form>
  </div>
  `,
  styles: ``
})
export class SmzLoginPageComponent {
  private readonly userTokenService = inject(UserTokenService);
  private readonly smzRouteService = inject(SmzRouteService);
  private readonly authenticationService = inject(AuthenticationService);
  constructor() {
    this.userTokenService.unRegisterUser();
  }
  public fakeLogin(): void {
    const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbWFuZGEuaWdyZWphIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvbmFtZSI6ImFtYW5kYS5pZ3JlamEiLCJyb2wiOiJDTElFTlQiLCJhdXRoLWdyb3VwIjoiY2xpZW50IiwiYXZhdGFyIjoiZGF0YTppbWFnZS9zdmcreG1sO2Jhc2U2NCxQSE4yWnlCM2FXUjBhRDBpTWpRaUlHaGxhV2RvZEQwaU1qUWlJSGh0Ykc1elBTSm9kSFJ3T2k4dmQzZDNMbmN6TG05eVp5OHlNREF3TDNOMlp5SWdabWxzYkMxeWRXeGxQU0psZG1WdWIyUmtJaUJqYkdsd0xYSjFiR1U5SW1WMlpXNXZaR1FpUGp4d1lYUm9JR1E5SWsweU5DQXlOR2d0TWpSMkxUSTBhREkwZGpJMGVtMHRNaTB5TW1ndE1qQjJNakJvTWpCMkxUSXdlbTB0TkM0eE1UZ2dNVFF1TURZMFl5MHlMakk1TXkwdU5USTVMVFF1TkRJM0xTNDVPVE10TXk0ek9UUXRNaTQ1TkRVZ015NHhORFl0TlM0NU5ESXVPRE0wTFRrdU1URTVMVEl1TkRnNExUa3VNVEU1TFRNdU16ZzRJREF0TlM0Mk5ETWdNeTR5T1RrdE1pNDBPRGdnT1M0eE1Ua2dNUzR3TmpRZ01TNDVOak10TVM0eE5TQXlMalF5TnkwekxqTTVOQ0F5TGprME5TMHlMakEwT0M0ME56TXRNaTR4TWpRZ01TNDBPUzB5TGpFeE9DQXpMakkyT1d3dU1EQTBMalkyTjJneE5TNDVPVE5zTGpBd015MHVOalEyWXk0d01EY3RNUzQzT1RJdExqQTJNaTB5TGpneE5TMHlMakV4T0MwekxqSTVlaUl2UGp3dmMzWm5QZz09IiwiZGlzcGxheS1uYW1lIjoiQW1hbmRhIiwibmJmIjoxNjk5NDUzNjMxLCJleHAiOjE2OTk0NTcyMzEsImlzcyI6InJlZWYta2VlcGVyLnRrIiwiYXVkIjoiUmVlZktlZXBlciJ9.jUQgtcAG08FxJ9SrXpBk56V7HhxEorgQtlIOUK2E_Ek';
    const refreshToken = '6ca43d2ac3234f1c9d927b61abfbeca4';

    this.userTokenService.registerUser(accessToken, refreshToken);
    this.smzRouteService.navigateToAuthenticatedRoot();
  }

  public login(): void {

    const payload: LoginPayload = {
      username: 'n7qu',
      password: null,
      extraProperties: {}
    };

    this.authenticationService.remoteLogin(payload);
  }

}