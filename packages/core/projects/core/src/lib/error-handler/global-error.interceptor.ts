import { ErrorHandler, Injectable, inject } from '@angular/core';
import { Observable, Subject, Subscription, of, switchMap, throttleTime } from 'rxjs';
import { GlobalInjector } from '../common/global-injector';
import { LoggerService } from '../logger/logger.service';
import { UserTokenService } from '../auth/user-token.service';
import { SmzRouteService } from '../routes/smz-route.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly logger = inject(LoggerService);
  private readonly userTokenService = inject(UserTokenService);
  private readonly smzRouteService = inject(SmzRouteService);
  private logSubject = new Subject<any>();
  private logSubscription: Subscription;
  constructor() {
    const config = GlobalInjector.config.diagnostics;

    this.logSubscription = this.logSubject.pipe(
        throttleTime(config.throttleTime),
        switchMap(data => this.actualHandleError(data))
    ).subscribe();
  }

  public handleError(error: any): void {
    this.logSubject.next(error);
  }

  public actualHandleError(error: any): Observable<void> {

    const errorsConfig = GlobalInjector.config.errors;
    const config = GlobalInjector.config.diagnostics;

    const isDiagnosticsEnabled = false;

    if (error.status != null) {
      // Erro do HttpError

      if (isDiagnosticsEnabled && error.status != 400) {
        this.submitDiagnostic(error);
      }

    }
    else {
      // Erro de Javascript

        const javascriptErrorHandlingType = errorsConfig.javascriptErrors?.errorHandlingType;

        if (javascriptErrorHandlingType != null && javascriptErrorHandlingType != 'none') {
          this.handleJavascriptError(error);
        }
        else {
          if (isDiagnosticsEnabled) { {
            this.submitDiagnostic(error);
          }
        }

      }

    }

    console.error('Error caught by Global Error Interceptor: ', error);

    return of();
  }

  private handleJavascriptError(error: any): void {
    const errorsConfig = GlobalInjector.config.errors;
    const config = GlobalInjector.config.diagnostics;

    const isDiagnosticsEnabled = false;
    const javascriptErrorHandlingType = errorsConfig.javascriptErrors?.errorHandlingType;

    const messages: string[] = [];

    const message: string = error.message ? error.message : error.toString();

    if (message.includes(`'localStorage' property from 'Window'`)) {
      messages.push(...[
        'Certifique-se de que seu navegador está permitindo as atividades de cookies para este site.',
        '',
        'Acesse as configurações de <strong>Privacidade e Segurança</strong> > <strong>Cookies e outros dados do site</strong>, e habilite a permissão dos cookies.',
        ''
      ]);
    }

    const username = this.userTokenService.username();

    if (username == null) {
      messages.push(...['Seu usuário ainda não está logado.', '<br>']);

      this.smzRouteService.navigateToDiagnosticDataCollect(message, error.stack, messages);


      return;
    }

    if (isDiagnosticsEnabled) {
      this.submitDiagnostic(error);
    }

    switch (javascriptErrorHandlingType) {
      case 'redirect':

        if (username != null) {
          this.smzRouteService.navigateToErrors();
        }

        break;

      case 'toast':
          // Todo:
          this.logger.warn('Caso o erro persista, entre em contato com o administrador do sistema.');

        break;

      default:
        break;
    }
  }

  private submitDiagnostic(error: any): void {
    // const diagnosticsService = GlobalInjector.instance.get(DiagnosticsService);
    // const diagnosticData = diagnosticsService.generateDiagnosticsData();

    // const message: string = error.message ? error.message : error.toString();

    // diagnosticData.exceptionMessage = message;
    // diagnosticData.stackTrace = error.stack;

    // console.warn(diagnosticData);

    // diagnosticsService.log(diagnosticData);
  }
}