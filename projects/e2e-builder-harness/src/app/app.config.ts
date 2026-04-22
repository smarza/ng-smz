import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { NgxsModule } from '@ngxs/store';
import { NgxSmzUiModule, buildState, provideSmzCoreLogging } from '@ngx-smz/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';

import { routes } from './app.routes';
import { HarnessUiBuilder } from './globals/smz-ui-config-builder';
import { provideSmzLayoutLogging } from '@ngx-smz/layout';
import { appLoggingCore, appLoggingLayout } from './app.logging';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.app-dark' },
      },
    }),
    provideSmzCoreLogging(() => [{ logging: appLoggingCore }]),
    provideSmzLayoutLogging(() => [{ logging: appLoggingLayout }]),
    importProvidersFrom(
      NgxSmzUiModule.forRoot(HarnessUiBuilder),
      NgxsModule.forRoot(buildState(), { developmentMode: true }),
      NgxsRouterPluginModule.forRoot(),
    ),
  ],
};
