import { Injectable, inject } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ERROR_HANDLING_TYPE_HEADER, RESTORE_STATE_ON_ERROR_HEADER, IGNORE_ERROR_HANDLING } from '../http/base-api.service';
import { tap } from 'rxjs/operators';
import { LoggerService } from '../logger/logger.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
    private readonly logger = inject(LoggerService);
    private readonly router = inject(Router);

    public intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const restoreStateOnError = request.headers.get(RESTORE_STATE_ON_ERROR_HEADER);

        if (restoreStateOnError === 'true') {
            // TODO:
        }

        const errorHandlingType = request.headers.get(ERROR_HANDLING_TYPE_HEADER);
        if (errorHandlingType === 'none') {
            return next.handle(request);
        }
        else {
            return next.handle(request).pipe(
                tap({
                    error: (err: any) => {
                        if (request.headers.get(IGNORE_ERROR_HANDLING) === 'true'){
                            return;
                        }

                        let handled = false;

                        if (err instanceof HttpErrorResponse) {
                            // Se a API retornar 302 tem que ter a url relativa no campo error, para usar diretamente no router.
                            // Nesse caso não deve ser tratado como erro normal, por isso o handled para pular o tratamento de
                            // erros em diálogo ou toast
                            if (err.status === 302) {
                                handled = true;
                                this.router.navigate([err.error]);
                            }

                            if (err.status === 400 || err.status === 500) {
                                // Maybe log something here?
                            }
                        }
                        if (!handled) {
                            if (errorHandlingType === 'dialog') {
                                this.logger.info('Handling Error with Dialog');
                                this.logger.warn('HandleHttpErrorWithDialog Not Implemented');
                            }

                            if (errorHandlingType === 'toast') {
                                this.logger.info('Handling Error with Toast');
                                this.logger.warn('HandleHttpErrorWithToast Not Implemented');
                            }
                        }

                    }
                })
            );
        }
    }
}
