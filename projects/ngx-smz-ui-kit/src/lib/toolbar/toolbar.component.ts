import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Barra de ferramentas simples (conteudo projetado). Substitui o `p-toolbar` do PrimeNG. */
@Component({
  selector: 'ui-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'toolbar',
    'data-smz-part': 'root',
    class: 'flex flex-wrap items-center justify-between gap-ui-toolbar rounded-ui-toolbar border border-ui-toolbar bg-ui-toolbar p-ui-toolbar font-ui text-ui-toolbar',
  },
  template: '<ng-content />',
})
export class SmzToolbarComponent {
}
