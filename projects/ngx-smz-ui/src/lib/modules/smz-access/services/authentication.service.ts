import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { BaseApiService } from '../../rbk-utils/http/base-api.service';
import { buildServerApiUrl } from '../../rbk-utils/http/build-server-api-url';
import { RedefinePassword } from '../models/redefine-password';
import { RequestPasswordReset } from '../models/request-password-reset';
import { ResendEmailConfirmation } from '../models/resend-email-confirmation';
import { SwitchTenant } from '../models/switch-tenant';
import { CreateUser } from '../models/create-user';
import { UserDetails } from '../models/user-details';
import { ChangePassword } from '../models/change-password';
import { Register } from '../models/register';
import { DeleteUser } from '../models/delete-user';
import { DeativateUser } from '../models/deativate-user';
import { ActivateUser } from '../models/activate-user';
import { JwtResponse } from '../models/jwt-response';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzEnvironment } from '../../../config/config';

@Injectable({ providedIn: 'root' })
export class AuthenticationService extends BaseApiService {
  private readonly environment = inject(SmzEnvironment);

  constructor(private http: HttpClient) {
    super();
  }

  private buildUrl(route: string): string {
    return buildServerApiUrl(this.environment.serverUrl, route);
  }

  public sendResetPasswordEmail(data: RequestPasswordReset): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.resetPassword;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public redefinePassword(data: RedefinePassword): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.redefinePassword;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public resendEmailConfirmation(data: ResendEmailConfirmation): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.resendConfirmation;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public confirmEmail(): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.confirmEmail;

    return this.http.get<void>(this.buildUrl(route), this.generateDefaultHeaders({}));
  }

  public switchTenant(data: SwitchTenant): Observable<JwtResponse> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.switchTenant;

    return this.http.post<JwtResponse>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  // Todo
  public changePassword(data: ChangePassword): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.changePassword;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  // Todo
  public registerAnonymously(data: Register): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.register;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public createUser<TMetadata extends { [key: string]: string; }>(data: CreateUser<TMetadata>): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.createUser;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public deleteUser(data: DeleteUser): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.deleteUser;

    return this.http.post<void>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public deactivateUser(data: DeativateUser): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.deactivateUser;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public activateUser(data: ActivateUser): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.activateUser;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

}
