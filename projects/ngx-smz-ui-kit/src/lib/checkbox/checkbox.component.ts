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
  host: { class: 'inline-flex' },
  template: `
    <label
      class="inline-flex items-center gap-2 font-ui text-ui-md text-ui-fg"
      [class]="isDisabled() ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
    >
      <input
        type="checkbox"
        class="peer sr-only"
        [attr.id]="inputId() || null"
        [name]="name()"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="toggle()"
        (blur)="touch()"
      />
      <span
        class="inline-flex h-5 w-5 items-center justify-center rounded border transition-colors duration-ui peer-focus-visible:ring-2 peer-focus-visible:ring-ui-focus"
        [class]="boxClasses()"
      >
        @if (checked()) {
          <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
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
      ? 'border-ui-primary bg-ui-primary text-ui-on-primary'
      : 'border-ui-line-strong bg-ui-surface-1 text-transparent',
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
