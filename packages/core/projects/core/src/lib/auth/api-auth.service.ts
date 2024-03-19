import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BaseApiService } from '../http/base-api.service';
import { LoginResponse } from './login-response';
import { GlobalInjector } from '../common/global-injector';

export interface LoginPayload { username: string, password: string | null, extraProperties: {[name: string]: string} };

@Injectable({ providedIn: 'root' })
export class ApiAuthService extends BaseApiService {
    constructor(private http: HttpClient) {
        super();
    }

    public login(username: string, password: string | null, extraProperties: { [name: string]: string } | null = null): Observable<LoginResponse> {
        const config = GlobalInjector.config.authentication;

        let data = { username, password };

        if (extraProperties != null) {
            data = { ...data, ...extraProperties };
        }

        return this.http.post<any>(config.login.url, data,
            this.generateDefaultHeaders({
                loadingBehavior: config.login.loadingBehavior,
                authentication: false,
                useWindowsAuthentication: config.useWindowsAuthentication,
                mockedUserId: username,
                errorHandlingType: config.login.errorHandlingType,
                localLoadingTag: config.login.loadingBehavior === 'local' ? 'login' : null
            })).pipe(
                map(x => ({
                    ...x,
                    accessToken: Reflect.get(x, config.login.responsePropertyName),
                    refreshToken: Reflect.get(x, config.refreshToken.responsePropertyName)
                })));
    }

    public refreshToken(refreshToken: string, extraProperties: { [name: string]: string } | null = null): Observable<LoginResponse> {
        const config = GlobalInjector.config.authentication;

        let data = { refreshToken };

        if (extraProperties != null) {
          data = { ...data, ...extraProperties };
        }

        return this.http.post<LoginResponse>(config.refreshToken.url, data,
            this.generateDefaultHeaders({
                loadingBehavior: config.refreshToken.loadingBehavior,
                authentication: false,
                useWindowsAuthentication: config.useWindowsAuthentication,
                errorHandlingType: config.refreshToken.errorHandlingType,
                localLoadingTag: config.refreshToken.loadingBehavior === 'local' ? 'refresh-token' : null
            })).pipe(
                map(x => ({
                    ...x,
                    accessToken: Reflect.get(x, config.login.responsePropertyName),
                    refreshToken: Reflect.get(x, config.refreshToken.responsePropertyName)
                })));
    }

}

