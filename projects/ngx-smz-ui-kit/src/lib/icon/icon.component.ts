import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Icone baseado em classes de fonte de icones (ex.: "fa-solid fa-check", "fa-solid fa-check").
 * A origem dos glifos e do app; o componente so padroniza a marcacao.
 */
@Component({
  selector: 'ui-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center justify-center' },
  template: '<i [class]="name()" aria-hidden="true"></i>',
})
export class SmzIconComponent {
  public readonly name = input.required<string>();
}
