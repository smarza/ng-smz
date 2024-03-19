import { Injectable, inject } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { throwError, Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { ApiAuthService } from './api-auth.service';
import { LoggerService } from '../logger/logger.service';
import { SmzRouteService } from '../routes/smz-route.service';
import { UserTokenService } from './user-token.service';
import { GlobalInjector } from '../common/global-injector';

@Injectable({ providedIn: 'root' })
export class AuthHandler {
    private readonly logger = inject(LoggerService);
    private readonly userTokenService = inject(UserTokenService);
    private readonly smzRouteService = inject(SmzRouteService);
    private readonly authService = inject(ApiAuthService);
    private readonly decoder: JwtHelperService = new JwtHelperService();

    public getToken(): Observable<string | null> {
        const accessToken = this.userTokenService.accessToken();

        const isTokenExpired = this.decoder.isTokenExpired(accessToken, 30);

        if (!isTokenExpired) {
            return of(accessToken);
        }

        return this.refreshToken();
    }

    public refreshToken(): Observable<string | null> {
        this.logger.info(`Trying to refresh access token`);

        const config = GlobalInjector.config.authentication;
        const refreshToken = this.userTokenService.refreshToken();

        if (refreshToken == null) {
            this.logger.info('[AuthHandler:refreshToken] Refresh token is null in the state');
            return of(null);
        }

        let extraProperties = config.refreshToken.extraProperties;

        const username = this.userTokenService.username();

        return this.authService.refreshToken(refreshToken, extraProperties)
            .pipe(
                map((response: any) => {

                    this.logger.info('[AuthHandler:refreshToken] Access token successfully refreshed ', response);

                    if (response.accessToken == null) {
                        throwError('Could not read refresh token response');
                    }

                    this.logger.info('[AuthHandler:refreshToken] Dispatching RemoteLoginSuccess to update the state and localStorage');

                    this.userTokenService.registerUser(response.accessToken, response.refreshToken);

                    return response.accessToken;
                }),
                catchError(error => {
                    this.logger.info('[AuthHandler:refreshToken] Could not refresh the access token due to API error', error);

                    this.smzRouteService.navigateToLogin();

                    return throwError('Não foi possível revalidar suas credenciais, redirecionando para a tela de login.');
                })
            );
    }
}

