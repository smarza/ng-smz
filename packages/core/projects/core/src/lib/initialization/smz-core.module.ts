import { ErrorHandler, Injector, ModuleWithProviders, NgModule, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalInjector } from '../common/global-injector';
import { PermissionsService } from '../auth/permissions.service';
import { runRoutesInitialization } from './routes-initialization';
import { LoggerService } from '../logger/logger.service';
import { LogLevel } from '../logger/log-level';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from '../auth/auth.interceptor';
import { HttpErrorInterceptor } from '../error-handler/error.interceptor';
import { GlobalErrorHandler } from '../error-handler/global-error.interceptor';

@NgModule({
  declarations: [],
  imports: [
    HttpClientModule
  ],
  exports: [
  ],
  providers: [
    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptor,
      multi: true
    },
  ]
})
export class NgSmzUtilsModule {
  permissionsService = inject(PermissionsService);
  logger = inject(LoggerService);
  constructor(injector: Injector, router: Router) {
    GlobalInjector.instance = injector;

    this.logger.setLogLevel(LogLevel.Error);

    runRoutesInitialization(router);
  }

  public static forRoot(config: () => void): ModuleWithProviders<NgSmzUtilsModule> {
    // GlobalInjector.config = builder.build();

    config();

    // runRbkInitialization();

    return {
      ngModule: NgSmzUtilsModule,
      providers: [
      ]
    };
  }
}
