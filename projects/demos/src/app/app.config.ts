import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { NgxsModule } from '@ngxs/store';
import { NgxSmzFaqsModule, NgxSmzUiModule, buildState, provideSmzCoreLogging } from '@ngx-smz/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { HIGHLIGHT_OPTIONS } from 'ngx-highlightjs';

import { routes } from './app.routes';
import { UiBuilder } from './globals/smz-ui-config-builder';
import { provideSmzLayoutLogging } from '@ngx-smz/layout';
import { appLoggingCore, appLoggingLayout } from './layout/app.logging';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { smzFaqsDemoConfig } from './pages/demos/faqs/faqs-demo.config';
import { faqsDemoInterceptor } from './pages/demos/faqs/faqs-demo.interceptor';
import { commentsDemoInterceptor } from './pages/demos/comments/comments-demo.interceptor';
import { notificationsDemoInterceptor } from './pages/demos/notifications/notifications-demo.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(
      withInterceptors([
        faqsDemoInterceptor,
        commentsDemoInterceptor,
        notificationsDemoInterceptor,
      ]),
      withInterceptorsFromDi(),
    ),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.app-dark' }
      },
    }),
    provideSmzCoreLogging(() => [{ logging: appLoggingCore }]),
    provideSmzLayoutLogging(() => [{ logging: appLoggingLayout }]),
    importProvidersFrom(
      // Keep this group order: Ui → forRoot → router plugin → feature modules
      NgxSmzUiModule.forRoot(UiBuilder),
      NgxsModule.forRoot(buildState(), { developmentMode: true }),
      NgxsRouterPluginModule.forRoot(),
      NgxSmzFaqsModule.forRoot(smzFaqsDemoConfig),
    ),
    {
      provide: HIGHLIGHT_OPTIONS,
      useValue: {
        coreLibraryLoader: () => import('highlight.js/lib/core'),
        languages: {
          typescript: () => import('highlight.js/lib/languages/typescript'),
        },
      },
    },
  ],
};
