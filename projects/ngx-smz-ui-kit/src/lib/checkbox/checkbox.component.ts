import { ChangeDetectionStrategy, Component, booleanAttribute, computed, forwardRef, input, output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

/**
 * Checkbox do ui-kit. Substitui o `p-checkbox` do PrimeNG.
 *
 * - Booleano: `<ui-checkbox formControlName="ativo" label="Ativo" />`
 * - Grupo (modelo e um array): `<ui-checkbox formControlName="itens" value="a" label="A" />`
 */
@Component({
  selector: 'ui-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzCheckboxComponent), multi: true }],
  host: { class: 'group/smz-field inline-flex','data-smz-part': 'root' },
  template: `
    <label
      data-smz-part="label"
      class="inline-flex items-center gap-ui-checkbox font-ui text-ui-checkbox-size text-ui-checkbox"
      [class]="isDisabled() ? 'cursor-not-allowed opacity-ui-checkbox-disabled' : 'cursor-pointer'"
    >
      <input
        type="checkbox"
        class="peer sr-only"
        data-smz-part="input"
        [attr.id]="inputId() || null"
        [name]="name()"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="toggle()"
        (blur)="touch()"
      />
      <span
        data-smz-part="box"
        class="inline-flex h-ui-checkbox-box-size w-ui-checkbox-box-size items-center justify-center rounded-ui-checkbox-box border-ui-checkbox-box-width transition-colors
          duration-ui-checkbox-box peer-focus-visible:ring-2 peer-focus-visible:ring-ui-checkbox-focus
          group-[.ng-invalid.ng-dirty]/smz-field:border-ui-checkbox-box-invalid"
        [class]="boxClasses()"
        [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      >
        @if (checked()) {
          <svg viewBox="0 0 16 16" class="h-ui-checkbox-icon-size w-ui-checkbox-icon-size" fill="none" aria-hidden="true" data-smz-part="icon">
            <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        }
      </span>
      @if (label()) {
        <span>{{ label() }}</span>
      }
      <ng-content />
    </label>
  `,
})
export class SmzCheckboxComponent extends SmzValueAccessor<unknown> {
  public readonly label = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');
  /** Valor deste item quando o modelo e um array (modo grupo). */
  public readonly value = input<unknown>(undefined);
  /** Forca o modo booleano mesmo com `value` informado. Mantido por compatibilidade com o Prime. */
  public readonly binary = input(false, { transform: booleanAttribute });
  public readonly name = input<string>('');
  public readonly changed = output<{ checked: boolean; value: unknown }>();

  private readonly groupMode = computed(() => this.value() !== undefined && !this.binary());

  protected readonly checked = computed(() => {
    const model = this.current();
    return this.groupMode() ? Array.isArray(model) && model.includes(this.value()) : !!model;
  });

  protected readonly boxClasses = computed(() =>
    this.checked()
      ? 'border-ui-checkbox-box-checked bg-ui-checkbox-box-checked text-ui-checkbox-box-checked'
      : 'border-ui-checkbox-box bg-ui-checkbox-box text-transparent',
  );

  protected toggle(): void {
    if (!this.groupMode()) {
      this.commit(!this.checked());
      this.changed.emit({ checked: !!this.current(), value: this.current() });
      return;
    }

    const model = Array.isArray(this.current()) ? (this.current() as unknown[]) : [];
    const item = this.value();
    this.commit(model.includes(item) ? model.filter((entry) => entry !== item) : [...model, item]);
    this.changed.emit({ checked: this.checked(), value: this.current() });
  }
}
