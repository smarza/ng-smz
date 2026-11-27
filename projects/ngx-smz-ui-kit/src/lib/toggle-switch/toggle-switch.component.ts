import { ChangeDetectionStrategy, Component, forwardRef, input, output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

/**
 * Interruptor. Substitui o `p-toggleswitch` do PrimeNG.
 *
 * <ui-toggle-switch formControlName="ativo" />
 */
@Component({
  selector: 'ui-toggle-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzToggleSwitchComponent), multi: true }],
  host: { class: 'group/smz-field inline-flex','data-smz-part': 'root' },
  template: `
    <button
      type="button"
      role="switch"
      [attr.name]="name() || null"
      data-smz-part="track"
      class="relative inline-flex h-ui-toggle-switch w-ui-toggle-switch items-center rounded-ui-toggle-switch border border-ui-toggle-switch transition-colors duration-ui-toggle-switch
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-toggle-switch-focus disabled:cursor-not-allowed disabled:opacity-ui-toggle-switch-disabled
        group-[.ng-invalid.ng-dirty]/smz-field:border-ui-toggle-switch-invalid"
      [class]="current() ? 'bg-ui-toggle-switch-checked' : 'bg-ui-toggle-switch'"
      [attr.data-state]="current() ? 'checked' : 'unchecked'"
      [attr.aria-checked]="!!current()"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (blur)="touch()"
    >
      <span
        data-smz-part="thumb"
        class="inline-block h-ui-toggle-switch-thumb-size w-ui-toggle-switch-thumb-size rounded-ui-toggle-switch-thumb bg-ui-toggle-switch-thumb shadow-ui-toggle-switch-thumb
          transition-transform duration-ui-toggle-switch"
        [class]="current() ? 'translate-x-5' : 'translate-x-0.5'"
      ></span>
    </button>
  `,
})
export class SmzToggleSwitchComponent extends SmzValueAccessor<boolean> {
  public readonly name = input<string>('');
  public readonly changed = output<{ checked: boolean }>();

  protected toggle(): void {
    this.commit(!this.current());
    this.changed.emit({ checked: !!this.current() });
  }
}
