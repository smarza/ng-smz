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

interface MaskSlot {
  /** Posicao do caractere dentro do texto formatado. */
  position: number;
  test: RegExp;
}

interface ParsedMask {
  /** Caractere literal por posicao (`null` onde ha slot). */
  literals: Array<string | null>;
  slots: MaskSlot[];
  /** Quantidade de slots obrigatorios (os demais, depois de `?`, sao opcionais). */
  required: number;
}

/**
 * Campo com mascara de entrada. Substitui o `p-inputmask` do PrimeNG.
 * Na mascara: `9` = digito, `a` = letra (ou `characterPattern`), `*` = letra ou digito; demais caracteres sao literais.
 *
 * <ui-input-mask mask="(99) 99999-9999" [formControl]="telefone" [unmask]="true" />
 */
@Component({
  selector: 'ui-input-mask',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzInputMaskComponent), multi: true }],
  host: { class: 'group/smz-field flex min-w-0', 'data-smz-part': 'root' },
  template: `
    <input
      #field
      [attr.type]="type()"
      data-smz-part="input"
      class="h-ui-input-mask w-full min-w-0 rounded-ui-input-mask border border-ui-input-mask bg-ui-input-mask px-ui-input-mask-x font-ui text-ui-input-mask-size text-ui-input-mask transition-colors duration-ui-input-mask placeholder:text-ui-input-mask-placeholder focus:outline-none focus:border-ui-input-mask-focus focus:ring-1 focus:ring-ui-input-mask-focus disabled:cursor-not-allowed disabled:opacity-ui-input-mask-disabled disabled:border-ui-input-mask-disabled disabled:bg-ui-input-mask-disabled disabled:text-ui-input-mask-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-input-mask-invalid"
      [attr.id]="inputId() || null"
      [attr.name]="name() || null"
      [attr.placeholder]="placeholder() || null"
      [disabled]="isDisabled()"
      [readOnly]="readonly()"
      [value]="display()"
      (focus)="onFocus()"
      (input)="onInput($event)"
      (keydown)="onKeydown($event)"
      (blur)="onBlur($event)"
    />
  `,
})
export class SmzInputMaskComponent extends SmzValueAccessor<string> {
  public readonly mask = input<string | null | undefined>('');
  public readonly slotChar = input('_');
  public readonly characterPattern = input<string | null | undefined>('[A-Za-z]');
  public readonly unmask = input(false, { transform: booleanAttribute });
  public readonly autoClear = input(true, { transform: booleanAttribute });
  public readonly placeholder = input<string | null | undefined>('');
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly inputId = input<string | null | undefined>('');
  public readonly name = input<string | null | undefined>('');
  /** Tipo do `<input>` nativo (`text`, `tel`, `password`...). */
  public readonly type = input<string>('text');

  public readonly inputed = output<Event>();
  public readonly blurred = output<Event>();
  public readonly completed = output<void>();

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  /** Caracteres dos slots preenchidos, em ordem. */
  private readonly entered = signal<string[]>([]);
  private readonly focusedState = signal(false);

  protected readonly parsed = computed<ParsedMask>(() => {
    const literals: Array<string | null> = [];
    const slots: MaskSlot[] = [];
    let required = -1;
    const letters = new RegExp(`^${this.characterPattern() || '[A-Za-z]'}$`);

    for (const symbol of this.mask() ?? '') {
      if (symbol === '?') {
        required = slots.length;
        continue;
      }
      if (symbol === '9') slots.push({ position: literals.length, test: /^[0-9]$/ });
      else if (symbol === 'a') slots.push({ position: literals.length, test: letters });
      else if (symbol === '*') slots.push({ position: literals.length, test: /^[A-Za-z0-9]$/ });
      literals.push(symbol === '9' || symbol === 'a' || symbol === '*' ? null : symbol);
    }
    return { literals, slots, required: required < 0 ? slots.length : required };
  });

  protected readonly display = computed(() => {
    const { literals } = this.parsed();
    const entered = this.entered();
    if (entered.length === 0 && !this.focusedState()) return '';

    const required = this.parsed().required;
    let slotIndex = 0;
    let text = '';
    for (const literal of literals) {
      if (literal !== null) {
        text += literal;
        continue;
      }
      // Slots opcionais so aparecem depois de preenchidos.
      if (slotIndex >= required && slotIndex >= entered.length) break;
      text += entered[slotIndex++] ?? this.slotChar();
    }
    return text;
  });

  /**
   * Aceita `number` alem de `string` (ex.: `FormControl` com `5`): o valor e convertido para texto antes de distribuir
   * nos slots, senao `text.length` e `undefined` e o campo abre vazio.
   */
  public override writeValue(value: string | number | null): void {
    super.writeValue(value === null || value === undefined ? null : String(value));
    this.entered.set(this.fitToSlots(value === null || value === undefined ? '' : String(value)));
  }

  protected onFocus(): void {
    this.focusedState.set(true);
    // So reposiciona o cursor se o usuario nao selecionou texto (ex.: selecionar tudo para substituir).
    setTimeout(() => {
      const element = this.field().nativeElement;
      if (element.selectionStart === element.selectionEnd) this.moveCaret(this.entered().length);
    }, 0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.readonly()) return;

    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      const element = this.field().nativeElement;
      const selectionStart = element.selectionStart ?? 0;
      const selectionEnd = element.selectionEnd ?? selectionStart;
      const slots = this.parsed().slots;
      const next = [...this.entered()];

      let focusSlot: number;
      if (selectionEnd > selectionStart) {
        const first = slots.findIndex((slot) => slot.position >= selectionStart);
        const last = slots.reduce((found, slot, index) => (slot.position < selectionEnd ? index : found), -1);
        if (first >= 0 && last >= first) next.splice(first, last - first + 1);
        focusSlot = Math.max(first, 0);
      }
      else if (event.key === 'Backspace') {
        const slotIndex = slots.reduce((found, slot, index) => (slot.position < selectionStart ? index : found), -1);
        if (slotIndex >= 0 && slotIndex < next.length) next.splice(slotIndex, 1);
        focusSlot = Math.max(slotIndex, 0);
      }
      else {
        const slotIndex = slots.findIndex((slot) => slot.position >= selectionStart);
        if (slotIndex >= 0 && slotIndex < next.length) next.splice(slotIndex, 1);
        focusSlot = Math.max(slotIndex, 0);
      }

      this.apply(next);
      setTimeout(() => this.moveCaret(focusSlot));
    }
  }

  /**
   * Sem `maxlength` no `<input>`: numa mascara fixa o texto exibido ja tem o tamanho maximo (ex.: "5__.___.___-__"),
   * e o navegador bloquearia a insercao de qualquer caractere novo. `fitToSlots` descarta o que nao cabe.
   */
  protected onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    const entered = this.fitToSlots(element.value);
    this.apply(entered);
    const caretSlot = entered.length;
    element.value = this.display();
    this.moveCaret(caretSlot);
    this.inputed.emit(event);
  }

  protected onBlur(event: Event): void {
    this.focusedState.set(false);
    if (this.entered().length < this.parsed().required && this.autoClear()) {
      this.entered.set([]);
      this.commit(null);
    }
    this.field().nativeElement.value = this.display();
    this.touch();
    this.blurred.emit(event);
  }

  /** Redistribui os caracteres de `text` nos slots, descartando o que nao cabe ou nao combina. */
  private fitToSlots(text: string): string[] {
    const { literals, slots } = this.parsed();
    const result: string[] = [];
    // Texto ja formatado: pula os literais da mascara na mesma posicao.
    const looksFormatted = text.length === literals.length && literals.every((literal, index) => literal === null || text[index] === literal);

    for (let index = 0; index < text.length && result.length < slots.length; index++) {
      const char = text[index];
      if (looksFormatted && literals[index] !== null) continue;
      if (char === this.slotChar()) continue;
      const slot = slots[result.length];
      if (slot.test.test(char)) result.push(char);
    }
    return result;
  }

  private apply(entered: string[]): void {
    this.entered.set(entered);
    if (entered.length === 0) {
      this.commit(null);
      return;
    }

    const complete = entered.length >= this.parsed().required;
    this.commit(this.unmask() ? entered.join('') : this.display());
    if (complete) this.completed.emit();
  }

  private moveCaret(slotIndex: number): void {
    const { literals, slots } = this.parsed();
    const position = slotIndex >= slots.length ? literals.length : slots[slotIndex].position;
    this.field().nativeElement.setSelectionRange(position, position);
  }
}
