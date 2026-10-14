import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Barra de ferramentas simples (conteudo projetado). Substitui o `p-toolbar` do PrimeNG. */
@Component({
  selector: 'ui-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'toolbar',
    class: 'flex flex-wrap items-center justify-between gap-2 rounded-control border border-ui-line bg-ui-surface-1 p-3 font-ui text-ui-fg',
  },
  template: '<ng-content />',
})
export class SmzToolbarComponent {
}
