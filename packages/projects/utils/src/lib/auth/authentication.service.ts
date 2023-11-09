import { Injectable, inject } from '@angular/core';
import { UserTokenService } from './user-token.service';
import { SmzRouteService } from '../routes/smz-route.service';
import { LoggerService } from '../logger/logger.service';
import { ApiAuthService, LoginPayload } from './api-auth.service';
import { take } from 'rxjs';
import { LoginResponse } from './login-response';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private readonly smzRouteService = inject(SmzRouteService);
  private readonly userTokenService = inject(UserTokenService);
  private readonly apiAuthService = inject(ApiAuthService);
  private readonly logger = inject(LoggerService);

  public remoteLogin(payload: LoginPayload): void {
    this.apiAuthService.login(payload.username, payload.password, payload.extraProperties)
      .pipe(take(1))
      .subscribe((response: LoginResponse) => {
        this.userTokenService.registerUser(response.accessToken, response.refreshToken);
        this.smzRouteService.navigateToAuthenticatedRoot();
      });
  }

}
