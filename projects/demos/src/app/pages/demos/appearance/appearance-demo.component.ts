import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzEndUserThemePanelComponent } from '@ngx-smz/core';
import { SmzButtonComponent, SmzInputTextDirective } from '@ngx-smz/ui-kit';

/**
 * End-user theme (`SmzUiBuilder.enableEndUserTheme()`): the appearance panel with the tokens and settings the demos
 * app releases, next to a few controls that show the result. Reached by URL only (`/appearance`); the e2e suite of
 * the theme editor uses it (`e2e/theme-editor/end-user-theme.spec.ts`).
 */
@Component({
  selector: 'app-appearance-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzEndUserThemePanelComponent, SmzInputTextDirective],
  template: `
    <div class="flex flex-col gap-6 p-6" data-testid="demo-appearance">
      <h1 class="m-0 text-ui-xl text-ui-fg">Aparência do usuário final</h1>
      <div class="flex flex-wrap items-start gap-8">
        <div class="w-96 max-w-full rounded-card border border-ui-line bg-ui-surface-1 p-4" data-testid="demo-appearance-panel">
          <smz-end-user-theme-panel />
        </div>
        <div class="flex flex-col items-start gap-3" data-testid="demo-appearance-sample">
          <button smzButton type="button" label="Botão primário" data-testid="demo-appearance-button"></button>
          <input smzInputText type="text" aria-label="Campo de exemplo" placeholder="Campo de exemplo" data-testid="demo-appearance-input" />
        </div>
      </div>
    </div>
  `,
})
export class AppearanceDemoComponent {}
