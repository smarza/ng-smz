/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Indicador de carregamento circular. Substitui o `p-progressspinner` do PrimeNG.
 * O tamanho vem das classes do host (ex.: `class="h-12 w-12"`); a cor, do token `progressSpinner.color` (herdavel).
 *
 * <ui-progress-spinner class="h-12 w-12" strokeWidth="4" />
 */
@Component({
  selector: 'ui-progress-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block h-10 w-10 text-ui-progress-spinner', role: 'progressbar', 'aria-busy': 'true' },
  template: `
    <svg viewBox="0 0 50 50" class="h-full w-full animate-spin" fill="none" aria-hidden="true">
      <circle cx="25" cy="25" r="20" stroke="currentColor" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-dasharray="90 150" />
    </svg>
  `,
})
export class SmzProgressSpinnerComponent {
  public readonly strokeWidth = input<string | number>(4);
}
