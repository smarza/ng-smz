import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Injectable, Injector, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap, share } from 'rxjs/operators';
import { AuthHandler } from './auth.handler';
import { AUTHORIZATION_HEADER, REFRESH_TOKEN_BEHAVIOR_HEADER, WINDOWS_AUTHENTICATION_HEADER } from '../http/base-api.service';
import { GlobalInjector } from '../common/global-injector';
import { LoggerService } from '../logger/logger.service';
import { isEmpty } from '../common/utils';
import { UserTokenService } from './user-token.service';
import { SmzRouteService } from '../routes/smz-route.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    private readonly logger = inject(LoggerService);
    private readonly userTokenService = inject(UserTokenService);
    private readonly smzRouteService = inject(SmzRouteService);
    private readonly injector = inject(Injector);

    private inflightAuthRequest!: Observable<string | null> | null;

    public intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        const config = GlobalInjector.config.authentication;

        this.logger.info(`[AuthInterceptor: ${req.url}] Intercepting request for `, req);

        if (req.headers.get(WINDOWS_AUTHENTICATION_HEADER) != null) {
            req = req.clone({ withCredentials: true });
        }

        if (req.headers.get(AUTHORIZATION_HEADER) == null || req.headers.get(REFRESH_TOKEN_BEHAVIOR_HEADER) == null) {
            this.logger.info(`[AuthInterceptor: ${req.url}] This request does not need refresh token`);
            return next.handle(req);
        }

        const authService = this.injector.get(AuthHandler);

        if (!this.inflightAuthRequest) {
            this.logger.info(`[AuthInterceptor: ${req.url}] inflight request does not exit, creating one`);
            this.inflightAuthRequest = authService.getToken().pipe(
                share()
            );
        }

        return this.inflightAuthRequest.pipe(
            switchMap((newToken: string | null) => {
                // unset request inflight
                this.inflightAuthRequest = null;
                let authReq = req;
                if (!isEmpty(newToken as string)) {
                  // use the newly returned token
                  authReq = req.clone({
                      headers: req.headers.set(AUTHORIZATION_HEADER, `Bearer ${newToken}`)
                  });
                }
                return next.handle(authReq);
            }),
            catchError((error: HttpErrorResponse) => {
                // checks if a url is to an admin api or not
                if (error.status === 401) {
                    // check if the response is from the token refresh end point
                    const isFromRefreshTokenEndpoint = error.url === config.refreshToken.url;
                    if (isFromRefreshTokenEndpoint) {
                        console.error('Problem while trying to automatically refresh the token, redirecting to login');

                        this.inflightAuthRequest = null;

                        this.userTokenService.unRegisterUser();
                        this.smzRouteService.navigateToLogin();

                        return throwError(error);
                    }

                    if (!this.inflightAuthRequest) {
                        this.inflightAuthRequest = authService.refreshToken().pipe(
                            share()
                        );

                        if (!this.inflightAuthRequest) {
                            console.warn('Unknown error while trying to refresh then token, redirecting to login');

                            this.userTokenService.unRegisterUser();
                            this.smzRouteService.navigateToLogin();

                            return throwError(error);
                        }
                    }

                    return this.inflightAuthRequest.pipe(
                        switchMap((newToken: string | null) => {
                            this.inflightAuthRequest = null;

                            let authReqRepeat = req;

                            if (!isEmpty(newToken as string)) {
                              // use the newly returned token
                              authReqRepeat = req.clone({
                                headers: req.headers.set(AUTHORIZATION_HEADER, `Bearer ${newToken}`)
                              });
                            }

                            return next.handle(authReqRepeat);
                        })
                    );
                }
                else {
                    this.inflightAuthRequest = null;
                    throw (error);
                }
            })
        );
    }
}
