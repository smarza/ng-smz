import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

/**
 * Seletor de cor (amostra com o seletor nativo do navegador). Substitui o `p-colorpicker` do PrimeNG.
 * O valor e a cor em hexadecimal **sem** o `#` (mesmo formato do PrimeNG), por exemplo `ff0000`.
 *
 * <ui-color-picker [formControl]="cor" />
 */
@Component({
  selector: 'ui-color-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzColorPickerComponent), multi: true }],
  host: { class: 'inline-flex', 'data-smz-part': 'root' },
  template: `
    <input
      type="color"
      data-smz-part="input"
      class="h-ui-color-picker w-ui-color-picker cursor-pointer rounded-ui-color-picker border border-ui-color-picker bg-ui-color-picker p-ui-color-picker
        focus:outline-none focus:ring-2 focus:ring-ui-color-picker-focus disabled:cursor-not-allowed disabled:opacity-ui-color-picker-disabled"
      [attr.id]="inputId() || null"
      [disabled]="isDisabled()"
      [value]="hex()"
      (input)="onInput($event)"
      (blur)="touch()"
    />
  `,
})
export class SmzColorPickerComponent extends SmzValueAccessor<string> {
  public readonly inputId = input<string | null | undefined>('');
  /** Aceito por compatibilidade com o `p-colorpicker`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);
  /** Emitido quando o usuario escolhe uma cor (equivale ao `onChange` do `p-colorpicker`). */
  public readonly changed = output<{ originalEvent: Event; value: string }>();

  protected readonly hex = computed(() => {
    const raw = (this.current() ?? '').replace('#', '');
    return /^[0-9a-fA-F]{6}$/.test(raw) ? `#${raw.toLowerCase()}` : '#000000';
  });

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value.replace('#', '');
    this.commit(value);
    this.changed.emit({ originalEvent: event, value });
  }
}
