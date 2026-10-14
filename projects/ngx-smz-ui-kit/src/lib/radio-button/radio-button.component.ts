import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

/**
 * Radio do ui-kit. Substitui o `p-radiobutton` do PrimeNG.
 * Cada radio do grupo usa o mesmo controle de formulario e o mesmo `name`.
 *
 * <ui-radio-button formControlName="tipo" name="tipo" value="a" label="A" />
 */
@Component({
  selector: 'ui-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzRadioButtonComponent), multi: true }],
  host: { class: 'inline-flex' },
  template: `
    <label
      class="inline-flex items-center gap-2 font-ui text-ui-md text-ui-fg"
      [class]="isDisabled() ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
    >
      <input
        type="radio"
        class="peer sr-only"
        [name]="name()"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="select()"
        (blur)="touch()"
      />
      <span
        class="inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-ui peer-focus-visible:ring-2 peer-focus-visible:ring-ui-focus"
        [class]="checked() ? 'border-ui-primary' : 'border-ui-line-strong bg-ui-surface-1'"
      >
        @if (checked()) {
          <span class="h-2.5 w-2.5 rounded-full bg-ui-primary"></span>
        }
      </span>
      @if (label()) {
        <span>{{ label() }}</span>
      }
      <ng-content />
    </label>
  `,
})
export class SmzRadioButtonComponent extends SmzValueAccessor<unknown> {
  public readonly value = input<unknown>(undefined);
  public readonly name = input<string>('');
  public readonly label = input<string | null | undefined>('');
  public readonly clicked = output<{ value: unknown }>();

  protected readonly checked = computed(() => this.current() === this.value());

  protected select(): void {
    this.commit(this.value());
    this.clicked.emit({ value: this.value() });
  }
}
