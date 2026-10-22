import { Component, computed, inject } from '@angular/core';
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '../service/layout.service';
import { SmzButtonComponent, SmzStyleClassDirective } from '@ngx-smz/ui-kit';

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
