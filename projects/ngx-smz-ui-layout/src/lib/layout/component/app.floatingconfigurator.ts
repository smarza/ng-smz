import { Component, computed, inject } from '@angular/core';
// eslint-disable-next-line import/no-deprecated -- uso interno do atalho depreciado, mantido até a remoção
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '../service/layout.service';
import { SmzButtonComponent, SmzStyleClassDirective } from '@ngx-smz/ui-kit';

/**
 * Botões flutuantes de modo escuro e do `<app-configurator>`.
 *
 * @deprecated Use o editor de tema do `@ngx-smz/core`: `SmzUiBuilder.enableThemeEditor()` (ou `provideSmzThemeEditor()`)
 * e a opção `showThemeEditor` da topbar. Para o usuário final, `SmzUiBuilder.enableEndUserTheme()` com
 * `<smz-end-user-theme-panel />`. O componente continua funcionando como antes até ser removido.
 */
@Component({
  selector: 'app-floating-configurator',
  imports: [SmzButtonComponent, SmzStyleClassDirective, AppConfigurator],
  template: `
        <div class="fixed flex gap-4 top-8 right-8">
            <button smzButton type="button" (click)="toggleDarkMode()" [rounded]="true" [icon]="isDarkTheme() ? 'fa-solid fa-moon' : 'fa-solid fa-sun'" severity="secondary"></button>
            <div class="relative">
                <button smzButton icon="fa-solid fa-palette" smzStyleClass="@next"
                  enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true" type="button" rounded></button>
                <app-configurator />
            </div>
        </div>
    `
})
export class AppFloatingConfigurator {
  public LayoutService = inject(LayoutService);

  public isDarkTheme = computed(() => this.LayoutService.layoutConfig().darkTheme);

  public toggleDarkMode(): void {
    this.LayoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }
}
