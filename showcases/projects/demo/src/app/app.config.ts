import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { NgxsModule } from '@ngxs/store';
import { GlobalInjector, NgSmzUtilsConfig, NgSmzUtilsModule, SMZ_LOGIN_PAGE, SmzLoginPageComponent, SmzRouteBuilder } from '@ng-smz/utils';
import { environment } from '../environments/environment';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { HOME_PATH, HomePageComponent } from './home-page/home-page.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([]),
    provideAnimationsAsync(),
    importProvidersFrom(
      [
        NgSmzUtilsModule.forRoot(() => {

          GlobalInjector.config = new NgSmzUtilsConfig(environment);

          new SmzRouteBuilder(HOME_PATH, HomePageComponent)
            .isRoot()
            .execute();

          new SmzRouteBuilder(SMZ_LOGIN_PAGE, SmzLoginPageComponent)
            .isLogin()
            .execute();

        }),

        NgxsModule.forRoot([], { developmentMode: !environment.production }),
        NgxsRouterPluginModule.forRoot(),
      ]
    )
  ]
};
