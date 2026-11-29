/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Store, } from '@ngxs/store';
import { LayoutUiActions } from '../../../../state/ui/layout/layout.actions';
import { LayoutUiSelectors } from '../../../../state/ui/layout/layout.selectors';
import { ThemeManagerService } from './theme-manager.service';
import { GlobalInjector } from '../../../../common/services/global-injector';

/** @deprecated Troca de tema por folha de estilo do PrimeNG, fora do contrato de tema do Design System (ADR 0001). Use o arquivo de tema (`defineSmzTheme`, `SmzThemeService`). Sai na 22.0. */
@Component({
  selector: 'smz-ui-theme-manager',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ThemeManagerComponent {
  public currentContentTheme: string;
  public contentLink: HTMLLinkElement;

  constructor(private store: Store, private themeManagerService: ThemeManagerService) {

    // TODO: Esse código deve ser removido após a implementação do tema do primeng
    // O prime na versão 19 modificou a forma de como os temas são aplicados

    //   this.contentLink = this.themeManagerService._document.createElement('link');
    //   this.contentLink.setAttribute('rel', 'stylesheet');
    //   this.contentLink.setAttribute('type', 'text/css');
    //   this.contentLink.setAttribute('href', '');

    //   this.store
    //     .select(LayoutUiSelectors.contentTheme)
    //     .subscribe((newTheme) =>
    //     {
    //       if (newTheme !== this.currentContentTheme)
    //       {
    //         console.log('newTheme', newTheme);
    //         this.contentLink.setAttribute('href', newTheme);
    //         this.currentContentTheme = newTheme;

    //         // Adicioar estilos de content da lib
    //         this.themeManagerService._document.head.appendChild(this.contentLink);

    //         // Adicionar estilos prioritários do projeto client
    //         this.themeManagerService.propagate();

    //         // console.log(this.themeManagerService._document.styleSheets);
    //       }
    //     });

    //   window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event =>
    //   {

    //     const systemColor = event.matches ? "dark" : "light";

    //     switch (systemColor)
    //     {
    //       case 'dark':
    //         this.store.dispatch(new LayoutUiActions.SetContentTheme(GlobalInjector.config.layouts.themes.system.dark));
    //         break;

    //       case 'light':
    //         this.store.dispatch(new LayoutUiActions.SetContentTheme(GlobalInjector.config.layouts.themes.system.light));
    //         break;
    //     }
    //   });
  }

}
