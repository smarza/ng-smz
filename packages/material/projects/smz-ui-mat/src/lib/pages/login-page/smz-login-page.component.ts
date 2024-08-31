import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthenticationService, LoginPayload, SmzRouteService, UserTokenService } from '@ng-smz/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

export const SMZ_LOGIN_PAGE = 'login';

@Component({
  selector: 'smz-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatCardModule, MatInputModule, MatFormFieldModule, FormsModule, ReactiveFormsModule],
  template: `
    <mat-card class="w-64 gap-3">
      <mat-card-header>
        <mat-card-title>Login</mat-card-title>
        <mat-card-subtitle>Entre com suas credenciais</mat-card-subtitle>
      </mat-card-header>

      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="login()" class="flex items-start justify-start flex-col">
          <mat-form-field>
              <mat-label>User</mat-label>
              <input matInput placeholder="Placeholder" formControlName="username">
          </mat-form-field>

          <mat-form-field>
              <mat-label>Password</mat-label>
              <input matInput placeholder="Placeholder" formControlName="password">
          </mat-form-field>

          <div class="button">
            <button type="submit" mat-button>Login</button>
          </div>

        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: ``,
  host: { class: "absolute inset-0 flex items-start justify-center" }
})
export class SmzLoginPageComponent {
  private readonly userTokenService = inject(UserTokenService);
  private readonly smzRouteService = inject(SmzRouteService);
  private readonly authenticationService = inject(AuthenticationService);
  public form: FormGroup = new FormGroup({
    username: new FormControl('n7qu'),
    password: new FormControl(null),
  });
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
      ...this.form.value,
      extraProperties: {}
    };

    this.authenticationService.remoteLogin(payload);
  }

}