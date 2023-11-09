import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { NgxsModule } from '@ngxs/store';
import { GlobalInjector, NgSmzUtilsModule, SMZ_LOGIN_PAGE, SmzLoginPageComponent, SmzRouteBuilder, buildState, smzAuthGuard } from '@ng-smz/utils';
import { environment } from '../environments/environment';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { HOME_PATH, HomePageComponent } from './home-page/home-page.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([]),
    importProvidersFrom(
      [
        NgSmzUtilsModule.forRoot(() => {

          new SmzRouteBuilder(HOME_PATH, HomePageComponent)
            .isRoot()
            .execute();

          new SmzRouteBuilder(SMZ_LOGIN_PAGE, SmzLoginPageComponent)
            .isLogin()
            .execute();

        }),

        NgxsModule.forRoot(buildState(), { developmentMode: !environment.production }),
        NgxsRouterPluginModule.forRoot(),
      ]
    )
  ]
};
