import { Injector, ModuleWithProviders, NgModule, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { GlobalInjector } from './global-injector';
import { smzAuthGuard } from '../auth/guards/smz-auth.guard';
import { SmzRouteBuilder } from '../routes/smz-routes';
import { PermissionsService } from '../auth/services/permissions/permissions.service';
import { SMZ_LOGIN_PAGE, SmzLoginPageComponent } from '../login-page/smz-login-page.component';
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
