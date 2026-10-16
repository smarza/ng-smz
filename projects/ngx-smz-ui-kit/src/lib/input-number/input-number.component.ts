/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable max-len -- classes Tailwind nos templates */
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

export interface SmzInputNumberInputEvent {
  originalEvent: Event;
  value: number | null;
  formattedValue: string;
}

/**
 * Campo numerico com formatacao por locale (decimal ou moeda). Substitui o `p-inputnumber` do PrimeNG.
 *
 * <ui-input-number [formControl]="preco" mode="currency" currency="BRL" locale="pt-BR" />
 *
 * O texto e reformatado ao sair do campo; enquanto digita, o valor numerico ja e propagado ao formulario.
 */
@Component({
  selector: 'ui-input-number',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzInputNumberComponent), multi: true }],
  host: { class: 'flex min-w-0' },
  template: `
    <div class="relative flex w-full items-stretch">
      <input
        #field
        type="text"
        inputmode="decimal"
        autocomplete="off"
        class="h-control w-full min-w-0 rounded-control border border-ui-line-strong bg-ui-surface-1 px-input-x font-ui text-ui-md text-ui-fg transition-colors duration-ui placeholder:text-ui-fg-subtle focus:outline-none focus:border-ui-focus focus:ring-1 focus:ring-ui-focus disabled:cursor-not-allowed disabled:opacity-50"
        [class.pr-14]="showButtons()"
        [attr.id]="inputId() || null"
        [attr.name]="name() || null"
        [attr.placeholder]="placeholder() || null"
        [attr.aria-valuemin]="min()"
        [attr.aria-valuemax]="max()"
        [attr.aria-valuenow]="current()"
        role="spinbutton"
        [disabled]="isDisabled()"
        [readOnly]="readonly()"
        [value]="text()"
        (focus)="onFocus()"
        (input)="onInput($event)"
        (blur)="onBlur($event)"
        (keydown)="onKeydown($event)"
      />
      @if (showClear() && current() !== null && !isDisabled()) {
        <button
          type="button"
          tabindex="-1"
          aria-label="Limpar"
          class="absolute top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-ui-fg-muted hover:bg-ui-surface-3"
          [class]="showButtons() ? 'right-9' : 'right-2'"
          (click)="clear()"
        >
          <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          </svg>
        </button>
      }
      @if (showButtons()) {
        <div class="absolute inset-y-px right-px flex w-8 flex-col overflow-hidden rounded-r-control border-l border-ui-line-strong">
          <button type="button" tabindex="-1" aria-label="Aumentar" class="flex flex-1 cursor-pointer items-center justify-center bg-ui-surface-1 text-ui-fg-muted hover:bg-ui-surface-3 disabled:cursor-not-allowed disabled:opacity-50" [disabled]="isDisabled()" (click)="spin(1)">
            <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 10l4-4 4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <button type="button" tabindex="-1" aria-label="Diminuir" class="flex flex-1 cursor-pointer items-center justify-center border-t border-ui-line-strong bg-ui-surface-1 text-ui-fg-muted hover:bg-ui-surface-3 disabled:cursor-not-allowed disabled:opacity-50" [disabled]="isDisabled()" (click)="spin(-1)">
            <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class SmzInputNumberComponent extends SmzValueAccessor<number> {
  public readonly mode = input<'decimal' | 'currency' | string>('decimal');
  public readonly locale = input<string | null | undefined>(undefined);
  public readonly localeMatcher = input<string | null | undefined>(undefined);
  public readonly currency = input<string | null | undefined>(undefined);
  public readonly currencyDisplay = input<string | null | undefined>(undefined);
  public readonly useGrouping = input(true, { transform: booleanAttribute });
  public readonly minFractionDigits = input<number | null | undefined>(undefined);
  public readonly maxFractionDigits = input<number | null | undefined>(undefined);
  public readonly min = input<number | null | undefined>(undefined);
  public readonly max = input<number | null | undefined>(undefined);
  public readonly step = input(1);
  public readonly prefix = input<string | null | undefined>('');
  public readonly suffix = input<string | null | undefined>('');
  public readonly showButtons = input(false, { transform: booleanAttribute });
  public readonly showClear = input(false, { transform: booleanAttribute });
  public readonly allowEmpty = input(true, { transform: booleanAttribute });
  public readonly placeholder = input<string | null | undefined>('');
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly inputId = input<string | null | undefined>('');
  public readonly name = input<string | null | undefined>('');

  public readonly inputed = output<SmzInputNumberInputEvent>();
  public readonly keyDown = output<KeyboardEvent>();
  public readonly blurred = output<Event>();
  public readonly focused = output<void>();

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly editing = signal(false);
  private readonly typed = signal('');

  private readonly formatter = computed(() => {
    const isCurrency = this.mode() === 'currency';
    const options: Intl.NumberFormatOptions = {
      style: isCurrency ? 'currency' : 'decimal',
      useGrouping: this.useGrouping(),
    };
    if (isCurrency) {
      options.currency = this.currency() || 'BRL';
      if (this.currencyDisplay()) options.currencyDisplay = this.currencyDisplay() as Intl.NumberFormatOptions['currencyDisplay'];
    }
    if (this.minFractionDigits() != null) options.minimumFractionDigits = this.minFractionDigits() as number;
    if (this.maxFractionDigits() != null) options.maximumFractionDigits = this.maxFractionDigits() as number;
    if (options.minimumFractionDigits != null && options.maximumFractionDigits != null && options.minimumFractionDigits > options.maximumFractionDigits) {
      options.maximumFractionDigits = options.minimumFractionDigits;
    }
    return new Intl.NumberFormat(this.locale() || undefined, options);
  });

  private readonly decimalSeparator = computed(() =>
    new Intl.NumberFormat(this.locale() || undefined).formatToParts(1.1).find((part) => part.type === 'decimal')?.value ?? '.',
  );

  protected readonly text = computed(() => (this.editing() ? this.typed() : this.format(this.current())));

  public override writeValue(value: number | null): void {
    super.writeValue(typeof value === 'number' && !Number.isNaN(value) ? value : null);
    if (!this.editing()) this.typed.set('');
  }

  protected onFocus(): void {
    this.editing.set(true);
    this.typed.set(this.rawText(this.current()));
    this.focused.emit();
    setTimeout(() => this.field().nativeElement.select(), 0);
  }

  protected onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    const sanitized = this.sanitize(element.value);
    if (sanitized !== element.value) element.value = sanitized;
    this.typed.set(sanitized);

    const value = this.parse(sanitized);
    this.commit(value);
    this.inputed.emit({ originalEvent: event, value, formattedValue: this.format(value) });
  }

  protected onBlur(event: Event): void {
    const parsed = this.parse(this.typed());
    this.editing.set(false);

    if (parsed === null) {
      if (!this.allowEmpty()) this.commit(this.clamp(0));
    }
    else {
      this.commit(this.clamp(this.round(parsed)));
    }

    this.typed.set('');
    this.field().nativeElement.value = this.format(this.current());
    this.touch();
    this.blurred.emit(event);
  }

  protected onKeydown(event: KeyboardEvent): void {
    this.keyDown.emit(event);
    if (event.defaultPrevented || this.readonly()) return;

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.spin(1);
    }
    else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.spin(-1);
    }
  }

  protected spin(direction: 1 | -1): void {
    if (this.isDisabled() || this.readonly()) return;
    const base = this.current() ?? 0;
    const next = this.clamp(this.round(base + direction * this.step()));
    this.commit(next);
    this.typed.set(this.rawText(next));
    if (!this.editing()) this.field().nativeElement.value = this.format(next);
    this.inputed.emit({ originalEvent: new Event('input'), value: next, formattedValue: this.format(next) });
  }

  protected clear(): void {
    this.commit(null);
    this.typed.set('');
    this.field().nativeElement.value = '';
  }

  private format(value: number | null): string {
    if (value === null || value === undefined || Number.isNaN(value)) return '';
    return `${this.prefix() ?? ''}${this.formatter().format(value)}${this.suffix() ?? ''}`;
  }

  /** Texto editavel: numero sem prefixo/sufixo/agrupamento, com o separador decimal do locale. */
  private rawText(value: number | null): string {
    if (value === null || value === undefined) return '';
    return String(value).replace('.', this.decimalSeparator());
  }

  private sanitize(text: string): string {
    const decimal = this.decimalSeparator();
    const allowed = new RegExp(`[^0-9\\-${decimal === '.' ? '\\.' : decimal}]`, 'g');
    let cleaned = text.replace(allowed, '');
    cleaned = cleaned.replace(/(?!^)-/g, '');
    const first = cleaned.indexOf(decimal);
    if (first >= 0) cleaned = cleaned.slice(0, first + 1) + cleaned.slice(first + 1).split(decimal).join('');
    return cleaned;
  }

  private parse(text: string): number | null {
    if (!text || text === '-' || text === this.decimalSeparator()) return null;
    const value = Number(text.replace(this.decimalSeparator(), '.'));
    return Number.isNaN(value) ? null : value;
  }

  private round(value: number): number {
    const digits = this.maxFractionDigits() ?? this.formatter().resolvedOptions().maximumFractionDigits ?? 3;
    const factor = Math.pow(10, digits);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  private clamp(value: number): number {
    const min = this.min();
    const max = this.max();
    if (min != null && value < min) return min;
    if (max != null && value > max) return max;
    return value;
  }
}
