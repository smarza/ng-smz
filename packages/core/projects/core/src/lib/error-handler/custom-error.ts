import { HttpErrorResponse } from '@angular/common/http';
import { Injector, inject } from '@angular/core';
import { LoggerService } from '../logger/logger.service';
import { UserTokenService } from '../auth/user-token.service';
import { SmzRouteService } from '../routes/smz-route.service';
import { GlobalInjector } from '../common/global-injector';
import { RbkApiErrorMessage, RbkApiErrorMessageTypes } from './rbk-api-error-messages';
import { nameof } from '../common/nameof';

export class CustomError {
    public messages: string[] = [];
    public redirectTo: string | null = null;

    public static getErrorMessages(error: RbkApiErrorMessageTypes): string[] {

        const isDebugMode = GlobalInjector.config.debugMode;
        const results: string[] = [];

        if(isDebugMode) {
            console.log(`>> getErrorMessages(state)`);
            console.log(`>> original error`, error);
        }

        if (error && typeof error === 'object' && nameof<RbkApiErrorMessage>('errors') in error) {
            // Checando se erro é do type RbkApiErrorMessage
            results.push(...(error as RbkApiErrorMessage).errors);

            if(isDebugMode) {
                console.log(`>>Erro é do type RbkApiErrorMessage`);
            }
        }
        else if (typeof error === 'string') {
            // Se error for string, retorna como um array de um elemento
            results.push(error);

            if(isDebugMode) {
                console.log(`>>Erro é do type string`);
            }
        }
        else if (Array.isArray(error) && error.every((item: any) => typeof item === 'string')) {
            // Se error for um array de string, retorna como um array de um elemento
            results.push(...error);

            if(isDebugMode) {
                console.log(`>>Erro é do type string[]`);
            }
        }

        if(isDebugMode) {
            console.log(`>> results: string[]`, results);
        }

        return results;
    }

    public static fromApiResponse(state: HttpErrorResponse): CustomError {
        const error: CustomError = { messages: this.getErrorMessages(state.error), redirectTo: null };
        return error;
    }

    public static fromExceptionResponse(state: HttpErrorResponse, redirectTo: string): CustomError {
        const error: CustomError = { messages: [], redirectTo };

        if (typeof state.error === 'string' || state.error instanceof String) {
            error.messages.push(`${state.error}`);
        }
        else {
            error.messages = this.getErrorMessages(state.error);
        }

        return error;
    }

    public static fromSingleError(message: string, redirectTo: string | null = null): CustomError {
        return { messages: [message], redirectTo };
    }

    public static empty(): CustomError {
        return { messages: [], redirectTo: null };
    }
}