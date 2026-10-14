import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Campo com icone sobreposto ao input. Substitui o `p-iconfield` do PrimeNG. */
@Component({
  selector: 'ui-icon-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block [&>input]:w-full [&>input]:pl-9' },
  template: '<ng-content />',
})
export class SmzIconFieldComponent {
}

/** Icone dentro de um `ui-icon-field`. Substitui o `p-inputicon` do PrimeNG. */
@Component({
  selector: 'ui-input-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'pointer-events-none absolute left-3 top-1/2 inline-flex -translate-y-1/2 items-center text-ui-fg-muted' },
  template: '<i [class]="styleClass()" aria-hidden="true"></i><ng-content />',
})
export class SmzInputIconComponent {
  public readonly styleClass = input<string | null | undefined>('');
}

/** Agrupa input e complementos lado a lado. Substitui o `p-inputgroup` do PrimeNG. */
@Component({
  selector: 'ui-input-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex items-stretch [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px' },
  template: '<ng-content />',
})
export class SmzInputGroupComponent {
}

/** Complemento de um `ui-input-group`. Substitui o `p-inputgroupaddon` do PrimeNG. */
@Component({
  selector: 'ui-input-group-addon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center rounded-control border border-ui-line-strong bg-ui-surface-3 px-control-x-sm font-ui text-ui-md text-ui-fg-muted' },
  template: '<ng-content />',
})
export class SmzInputGroupAddonComponent {
}
