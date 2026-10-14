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
  host: { class: 'inline-flex' },
  template: `
    <button
      type="button"
      role="switch"
      [attr.name]="name() || null"
      class="relative inline-flex h-6 w-11 items-center rounded-full border border-transparent transition-colors duration-ui
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus disabled:cursor-not-allowed disabled:opacity-50"
      [class]="current() ? 'bg-ui-primary' : 'bg-ui-line-strong'"
      [attr.aria-checked]="!!current()"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (blur)="touch()"
    >
      <span
        class="inline-block h-5 w-5 rounded-full bg-ui-surface-1 shadow-card transition-transform duration-ui"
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
