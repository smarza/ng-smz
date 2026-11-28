/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-expressions */
import { Injector, ModuleWithProviders, NgModule } from '@angular/core';
import { Store } from '@ngxs/store';
import { GlobalInjector } from './common/services/global-injector';
import { runAccessRoutesInitialization, runRbkInitialization } from './modules/rbk-utils/ngx-rbk-utils-initialization';
import { NgxRbkUtilsModule } from './modules/rbk-utils/ngx-rbk-utils.module';
import { NgxSmzUiComponent } from './ngx-smz-ui.component';
import { SmzUiBuilder } from './builders/smz-ui/ui-builder';
import { Router } from '@angular/router';
import { NgxSmzDialogsModule } from './modules/smz-dialogs/smz-dialogs.module';
import { NgxSmzLayoutsModule } from './modules/smz-layouts/ngx-smz-layouts.module';
import { SmzDialogBuilder, SmzDialogsService } from '../public-api';
import { provideSmzTheme } from '@ngx-smz/ui-kit';
import { provideSmzThemeEditorStartup } from './modules/smz-theme-editor/theme-editor.providers';
import { provideSmzEndUserThemeStartup } from './modules/smz-theme-editor/end-user/end-user-theme.providers';
import { provideSmzLocaleStartup } from './common/services/prime-config.providers';

@NgModule({
  declarations: [NgxSmzUiComponent],
  imports: [
    NgxSmzDialogsModule.forRoot(),
    NgxRbkUtilsModule.forRoot(),
    NgxSmzLayoutsModule.forRoot(),
  ],
  exports: [
    NgxSmzUiComponent,
  ]
})
export class NgxSmzUiModule {
  constructor(injector: Injector, router: Router) {

    GlobalInjector.instance = injector;
    GlobalInjector.store = injector.get(Store);

    runAccessRoutesInitialization(router);

    try {
      localStorage.length;
    }
    catch (error) {

      if (GlobalInjector.config.rbkUtils.diagnostics?.url == null) {

        const dialogs = GlobalInjector.instance.get(SmzDialogsService);

        dialogs.open(new SmzDialogBuilder()
          .setTitle('Aviso importante')
          .message([
            'Certifique-se de que seu navegador está permitindo as atividades de cookies para este site.',
            '',
            'Acesse as configurações de <strong>Privacidade e Segurança</strong> > <strong>Cookies e outros dados do site</strong>, e habilite a permissão dos cookies.'
          ])
          .buttons()
            .cancel().hide().buttons
            .confirm().hide().buttons
            .close().hide().buttons
            .dialog
          .build());
      }

    }

  }

  public static forRoot(builder: SmzUiBuilder): ModuleWithProviders<NgxSmzUiModule> {
    GlobalInjector.config = builder.build();

    runRbkInitialization();

    return {
      ngModule: NgxSmzUiModule,
      // O tema do app (builder.setTheme) é aplicado na inicialização; sem tema, vale o preset padrão do kit.
      providers: [
        // Textos do kit em pt-BR (tradução do builder) e filtros do core, sem depender de um layout que chame `PrimeConfigService.init()`.
        provideSmzLocaleStartup(),
        ...(GlobalInjector.config.theme != null ? [provideSmzTheme(GlobalInjector.config.theme)] : []),
        // Theme editor (builder.enableThemeEditor): creates the launcher at startup so a stored draft is applied.
        ...(GlobalInjector.config.themeEditor?.enabled ? [provideSmzThemeEditorStartup()] : []),
        // End-user theme (builder.enableEndUserTheme): applies the stored preferences of the user at startup.
        ...(GlobalInjector.config.endUserTheme?.enabled ? [provideSmzEndUserThemeStartup()] : []),
      ]
    };
  }
}
