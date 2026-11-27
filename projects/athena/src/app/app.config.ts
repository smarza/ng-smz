import { ApplicationConfig, LOCALE_ID, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection, signal } from '@angular/core';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import ptBr from '@angular/common/locales/pt';
import moment from 'moment';
import { registerLocaleData } from '@angular/common';
import { NgxSmzUiModule, buildState, LayoutUiActions, provideSmzEnvironment, PrimeConfigService, AuthenticationActions, AuthenticationSelectors, AccessControlService, NgxSmzFaqsModule, MenuHelperService } from '@ngx-smz/core';
import { UiBuilder } from './global/smz-ui-config-builder';
import { NgxsModule, Store } from '@ngxs/store';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { environment } from '../environments/environment';
import { configureSmzUILayout, SMZ_UI_LAYOUT_CONFIG } from '@ngx-smz/layout';
import { appSidebar } from './layout/app.sidebar';
import { appFooter } from './layout/app.footer';
import { appTopbar } from './layout/app.topbar';
import { appLayoutState } from './layout/app.state';
import { appLayout } from './layout/app.layout';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { withFetch } from '@angular/common/http';
import { provideSmzCoreLogging } from '@ngx-smz/core';
import { provideSmzLayoutLogging } from '@ngx-smz/layout';
import { appLoggingCore, appLoggingLayout } from './layout/app.logging';
import { smzFaqsConfig } from './global/deprecated/smz-faqs-config';
import { athenaDevApiMockInterceptor } from './global/dev-api-mock.interceptor';

registerLocaleData(ptBr);
moment.locale('pt-br');

export const appConfig: ApplicationConfig = {
  providers: [
    provideSmzEnvironment({
      serverUrl: environment.serverUrl,
      authenticationApi: environment.authenticationApi,
      baseHref: environment.baseHref,
      production: environment.production
    }),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
    provideHttpClient(withFetch(), withInterceptors([athenaDevApiMockInterceptor])),
    importProvidersFrom(
      [
        // Não alterar a ordem desse grupo
        NgxSmzUiModule.forRoot(UiBuilder),

        NgxsModule.forRoot(buildState(), { developmentMode: !environment.production }),
        NgxsRouterPluginModule.forRoot(),

        NgxSmzFaqsModule.forRoot(smzFaqsConfig),
      ]
    ),
    { provide: LOCALE_ID, useFactory: (): string => 'pt-BR' },
    provideSmzCoreLogging(() => [{ logging: appLoggingCore }]),
    provideSmzLayoutLogging(() => [{ logging: appLoggingLayout }]),
    configureSmzUILayout()
      .withSidebar(appSidebar)
      .withFooter(appFooter)
      .withTopbar(appTopbar)
      .withLayout(appLayout)
      .withLayoutState(appLayoutState)
      // Antigo `MenuType.HORIZONTAL` do `NewAthenaLayout`, com as mesmas larguras de sidebar.
      .withMenu({ menuMode: 'horizontal', sidebarWidth: '16rem', sidebarSlimWidth: '6rem' })
      // Antigos `loader` e `toast` do `SmzLayoutsConfig`, agora montados pela casca.
      .withLoader({ type: 'square', title: 'Carregando...', message: 'Aguarde por favor' })
      .withToast({ position: 'bottom-right' })
      .withMenuAuthorization(() => {
        const accessControlService = inject(AccessControlService);

        return (claims: string[]): boolean => accessControlService.hasClaim(claims);
      })
      .build(),
    provideAppInitializer(async () => {
      const store = inject(Store);

      inject(MenuHelperService).bindNavigationMenuToSidebar(appSidebar);

      store.dispatch(new LayoutUiActions.Initialize());
      inject(PrimeConfigService).init();

      const profile = {
        icon: signal('fa-solid fa-user'),
        avatar: undefined,
        placeholder: 'avatar-placeholder.png',
        label: 'Perfil do Usuário',
        // Antigos `profileMessage` e `usernameProperty` do `SmzLayoutsConfig`.
        profileMessage: 'Olá, ',
        username: store.select(AuthenticationSelectors.username),
        menuItems: [
          {
            label: 'Deslogar',
            icon: 'fa-solid fa-right-from-bracket',
            command: (): void => {
              store.dispatch(new AuthenticationActions.Logout(null));
            }
          }
        ]
      };

      const config = inject(SMZ_UI_LAYOUT_CONFIG);

      // Atualização do perfil do usuário na barra de navegação
      config.topbar.update((state) => ({ ...state, features: [profile] }));
    })
  ],
};
