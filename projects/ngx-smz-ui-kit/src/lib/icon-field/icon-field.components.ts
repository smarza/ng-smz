import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Campo com icone sobreposto ao input. Substitui o `p-iconfield` do PrimeNG. */
@Component({
  selector: 'ui-icon-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block [&>input]:w-full [&>input]:pl-ui-icon-field-input', 'data-smz-part': 'root' },
  template: '<ng-content />',
})
export class SmzIconFieldComponent {
}

/** Icone dentro de um `ui-icon-field`. Substitui o `p-inputicon` do PrimeNG. */
@Component({
  selector: 'ui-input-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'pointer-events-none absolute left-ui-icon-field-icon-offset top-1/2 inline-flex -translate-y-1/2 items-center text-ui-icon-field-icon',
    'data-smz-part': 'icon',
  },
  template: '<i [class]="styleClass()" aria-hidden="true"></i><ng-content />',
})
export class SmzInputIconComponent {
  public readonly styleClass = input<string | null | undefined>('');
}

/** Agrupa input e complementos lado a lado. Substitui o `p-inputgroup` do PrimeNG. */
@Component({
  selector: 'ui-input-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex items-stretch [&>*:not(:first-child)]:rounded-l-ui-icon-field-group-joined [&>*:not(:last-child)]:rounded-r-ui-icon-field-group-joined [&>*:not(:first-child)]:-ml-px',
    'data-smz-part': 'group',
  },
  template: '<ng-content />',
})
export class SmzInputGroupComponent {
}

/** Complemento de um `ui-input-group`. Substitui o `p-inputgroupaddon` do PrimeNG. */
@Component({
  selector: 'ui-input-group-addon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex items-center rounded-ui-icon-field-addon border border-ui-icon-field-addon bg-ui-icon-field-addon px-ui-icon-field-addon-x ' +
      'font-ui text-ui-icon-field-addon-size text-ui-icon-field-addon',
    'data-smz-part': 'addon',
  },
  template: '<ng-content />',
})
export class SmzInputGroupAddonComponent {
}
