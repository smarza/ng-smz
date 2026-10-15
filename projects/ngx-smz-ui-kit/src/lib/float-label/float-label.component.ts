/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, ElementRef, afterEveryRender, computed, inject, input, signal } from '@angular/core';

export type SmzFloatLabelVariant = 'over' | 'in' | 'on';

const BASE = 'relative block [&_label]:pointer-events-none [&_label]:absolute [&_label]:left-3 [&_label]:z-10 [&_label]:text-ui-fg-subtle [&_label]:transition-all [&_label]:duration-ui';
const RESTING = '[&_label]:top-1/2 [&_label]:-translate-y-1/2 [&_label]:text-ui-md';
const FLOATED: Record<SmzFloatLabelVariant, string> = {
  over: '[&_label]:-top-5 [&_label]:left-0 [&_label]:translate-y-0 [&_label]:text-ui-xs [&_label]:text-ui-fg-muted',
  on: '[&_label]:top-0 [&_label]:left-2 [&_label]:-translate-y-1/2 [&_label]:bg-ui-surface-1 [&_label]:px-1 [&_label]:text-ui-xs [&_label]:text-ui-fg-muted',
  in: '[&_label]:top-1.5 [&_label]:translate-y-0 [&_label]:text-ui-xs [&_label]:text-ui-fg-muted',
};
const IN_PADDING = '[&_input]:pt-4 [&_textarea]:pt-5 [&_[role=combobox]]:pt-4';

/**
 * Rotulo flutuante. Substitui o `p-floatlabel` do PrimeNG.
 * O `<label>` projetado flutua quando o controle recebe foco ou tem valor
 * (detectado em `input`/`textarea` e em selects do kit; use `[filled]` para forcar).
 *
 * <ui-float-label variant="on"><input smzInputText id="n" /><label for="n">Nome</label></ui-float-label>
 */
@Component({
  selector: 'ui-float-label',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false); check()',
    '(input)': 'check()',
    '(change)': 'check()',
  },
  template: '<ng-content />',
})
export class SmzFloatLabelComponent {
  public readonly variant = input<SmzFloatLabelVariant>('over');
  /** Forca o estado "preenchido" quando a deteccao automatica nao se aplica. */
  public readonly filled = input<boolean | null>(null);

  protected readonly focused = signal(false);
  private readonly detected = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly floated = computed(() => this.focused() || (this.filled() ?? this.detected()));
  protected readonly classes = computed(() => {
    const variant = this.variant();
    return [BASE, this.floated() ? FLOATED[variant] : RESTING, variant === 'in' ? IN_PADDING : ''].join(' ');
  });

  constructor() {
    afterEveryRender(() => this.check());
  }

  protected check(): void {
    {
      const root = this.host.nativeElement;
      const field = root.querySelector<HTMLInputElement | HTMLTextAreaElement>('input:not([type=checkbox]):not([type=radio]), textarea');
      const combo = root.querySelector('[role=combobox]');
      let filled = false;
      if (field && field.value !== '') filled = true;
      else if (combo && !field) filled = !combo.querySelector('.text-ui-fg-subtle') && (combo.textContent ?? '').trim() !== '';
      if (filled !== this.detected()) this.detected.set(filled);
    }
  }
}
