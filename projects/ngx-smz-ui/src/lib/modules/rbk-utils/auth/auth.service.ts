/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseApiService } from '../http/base-api.service';
import { Observable } from 'rxjs';
import { LoginResponse } from './models';
import { map } from 'rxjs/operators';
import { GlobalInjector } from '../../../common/services/global-injector';
import { buildAuthenticationUrl } from './authentication-endpoints.routes';
import { SmzEnvironment } from '../../../config/config';

export interface LoginPayload { username: string, password: string, extraProperties: {[name: string]: string} }

@Injectable({ providedIn: 'root' })
export class AuthService extends BaseApiService {
  private readonly environment = inject(SmzEnvironment);
  constructor(private http: HttpClient) {
    super();
  }

  public login(username: string, password: string, extraProperties: {[name: string]: string} = null): Observable<LoginResponse> {
    let data = { username, password };

    if (extraProperties != null) {
      data = { ...data, ...extraProperties };
    }

    const url = buildAuthenticationUrl(
      this.environment.serverUrl,
      GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.login,
    );

    return this.http.post<any>(url, data,
      this.generateDefaultHeaders({
        loadingBehavior: GlobalInjector.config.rbkUtils.authentication.login.loadingBehavior,
        authentication: false,
        useWindowsAuthentication: GlobalInjector.config.rbkUtils.authentication.useWindowsAuthentication,
        mockedUserId: username,
        errorHandlingType: GlobalInjector.config.rbkUtils.authentication.login.errorHandlingType,
        localLoadingTag: GlobalInjector.config.rbkUtils.authentication.login.loadingBehavior === 'local' ? 'login' : null
      })).pipe(
      map(x => ({
        ...x,
        accessToken: x[GlobalInjector.config.rbkUtils.authentication.login.responsePropertyName],
        refreshToken: x[GlobalInjector.config.rbkUtils.authentication.refreshToken.responsePropertyName]
      })));
  }

  public refreshToken(refreshToken: string, extraProperties: {[name: string]: string} = null): Observable<LoginResponse> {
    let data = { refreshToken };
    if (extraProperties != null) {
      data = { ...data, ...extraProperties };
    }

    const url = buildAuthenticationUrl(
      this.environment.serverUrl,
      GlobalInjector.config.rbkUtils.authentication.endpointsRoutes.refreshToken,
    );

    return this.http.post<LoginResponse>(url, data,
      this.generateDefaultHeaders({
        loadingBehavior: GlobalInjector.config.rbkUtils.authentication.refreshToken.loadingBehavior,
        authentication: false,
        useWindowsAuthentication: GlobalInjector.config.rbkUtils.authentication.useWindowsAuthentication,
        errorHandlingType: GlobalInjector.config.rbkUtils.authentication.refreshToken.errorHandlingType,
        localLoadingTag: GlobalInjector.config.rbkUtils.authentication.refreshToken.loadingBehavior === 'local' ? 'refresh-token' : null
      })).pipe(
      map(x => ({
        ...x,
        accessToken: x[GlobalInjector.config.rbkUtils.authentication.login.responsePropertyName],
        refreshToken: x[GlobalInjector.config.rbkUtils.authentication.refreshToken.responsePropertyName]
      })));
  }

}

