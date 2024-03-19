import { HttpErrorResponse } from '@angular/common/http';
import { GlobalInjector } from '../common/global-injector';
import { CustomError } from './custom-error';

// Do not remove the @dynamic flag, it's not a comment, it an Angular flag!
// @dynamic
export class HttpErrorHandler {

    // TODO: Fazer throw error no login por exemplo e ver porque está entrando nos ifs do status
    public static async handle(httpResponse: any): Promise<CustomError> {

        const authConfig = GlobalInjector.config.authentication;
        const config = GlobalInjector.config.errors;

        if (httpResponse instanceof HttpErrorResponse) {

            let response = httpResponse;
            if (this.isBlobError(response)) {
                response = await this.parseBlob(response);
            }

            if (response.status === 400) {
                // Bad Request, ModelState, client
                return CustomError.fromApiResponse(response);
            }
            else if (response.status === 500) {
                // Internal Server Error, ModelState, server
                return CustomError.fromExceptionResponse(response, config.page.route);
            }
            else if (response.status === 401) {
                // Unauthorized, not authenticated
                if (typeof response.error === 'string' || response.error instanceof String) {
                    return CustomError.fromSingleError(response.error as string, authConfig.login.route);
                }
                else {
                    return CustomError.fromSingleError('Houve um problema na autenticação com o servidor.', authConfig.login.route);
                }
            }
            else if (response.status === 403) {
                // Forbidden, needs more privilegies
                return CustomError.fromSingleError('Nível de acesso insuficiente para o recurso solicitado.');
            }
            else if (response.status === 404) {
                // Not found
                return CustomError.fromSingleError('Não foi possível encontrar o recurso solicitado no servidor.');
            }
            else if (response.status === 0) {
                // Unknown error
                return CustomError.fromSingleError('Erro de comunicação com o servidor.', config.page.route);
            }
            else {
                // Error has a code, but it was not handled
                return CustomError.fromSingleError(`Código de erro não tratado: ${response.status}.`, config.page.route);
            }
        }
        else {
            console.error('response', httpResponse);
            return CustomError.fromSingleError('Erro desconhecido na conexão com o servidor.', config.page.route);
        }
    }

    private static isBlobError(err: any) {
      return err instanceof HttpErrorResponse && err.error instanceof Blob && err.error.type === 'application/json';
    }

    private static async parseBlob(err: HttpErrorResponse): Promise<HttpErrorResponse> {
      return new Promise<any>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e: Event) => {
            try {
                const errmsg = JSON.parse((e.target as any).result);
                resolve(new HttpErrorResponse({
                    error: errmsg,
                    headers: err.headers,
                    status: err.status,
                    statusText: err.statusText,
                    url: err.url!
                }));
            } catch (e) {
                reject(err);
            }
        };
        reader.onerror = (e) => {
            reject(err);
        };
        reader.readAsText(err.error);
    });
    }
}
