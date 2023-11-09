import { Injector, ModuleWithProviders, NgModule, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalInjector } from '../common/global-injector';
import { PermissionsService } from '../auth/permissions.service';
import { runRoutesInitialization } from './routes-initialization';
import { LoggerService } from '../logger/logger.service';
import { LogLevel } from '../logger/log-level';

@NgModule({
  declarations: [],
  imports: [
  ],
  exports: [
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
