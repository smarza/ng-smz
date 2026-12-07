import { Directive, ElementRef, afterEveryRender, booleanAttribute, computed, inject, input } from '@angular/core';
import { smzMergeClasses, smzStaticHostClass } from '../core/merge';
import { smzVariants } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

export type SmzInputSize = 'sm' | 'md' | 'lg';

const base =
  'w-full border bg-ui-input font-ui text-ui-input placeholder:text-ui-input-placeholder transition-colors duration-ui-input ' +
  'focus:outline-none focus:border-ui-input-focus focus:ring-1 focus:ring-ui-input-focus disabled:cursor-not-allowed disabled:opacity-ui-input-disabled ' +
  'disabled:bg-ui-input-disabled disabled:text-ui-input-disabled ' +
  '[&.ng-invalid.ng-dirty]:border-ui-input-invalid';

// A borda de desabilitado só vale fora do `[invalid]`: um campo inválido e desabilitado mantém a borda de erro.
const invalidVariant = { true: 'border-ui-input-invalid', false: 'border-ui-input disabled:border-ui-input-disabled' };

const inputClasses = smzVariants({
  base: `${base} rounded-ui-input`,
  variants: {
    size: {
      sm: 'h-ui-input-sm px-ui-input-sm-x text-ui-input-sm-size',
      md: 'h-ui-input-md px-ui-input-md-x text-ui-input-md-size',
      lg: 'h-ui-input-lg px-ui-input-lg-x text-ui-input-lg-size',
    },
    invalid: invalidVariant,
  },
  defaults: { size: 'md', invalid: 'false' },
});

const textareaClasses = smzVariants({
  base: `${base} min-h-ui-input-textarea rounded-ui-input px-ui-input-md-x py-ui-input-textarea-y text-ui-input-md-size`,
  variants: { invalid: invalidVariant },
  defaults: { invalid: 'false' },
});

/** Campo de texto. Substitui o `pInputText` do PrimeNG. */
@Directive({
  selector: 'input[smzInputText]',
  host: { '[class]': 'classes()', '[attr.aria-invalid]': 'invalid() || null', 'data-smz-part': 'input' },
})
export class SmzInputTextDirective {
  public readonly size = input<SmzInputSize | null | undefined>(undefined);
  public readonly invalid = input(false, { transform: booleanAttribute });

  private readonly staticClass = smzStaticHostClass();
  private readonly defaults = smzComponentDefaults<{ size: SmzInputSize }>('input', { size: 'md' });

  protected readonly classes = computed(() =>
    smzMergeClasses(
      inputClasses({ size: this.size() ?? this.defaults.size, invalid: String(this.invalid()) as 'true' | 'false' }),
      this.staticClass,
    ),
  );
}

/** Area de texto. Substitui o `pTextarea` / `pInputTextarea` do PrimeNG. */
@Directive({
  selector: 'textarea[smzTextarea]',
  host: { '[class]': 'classes()', '[attr.aria-invalid]': 'invalid() || null', '(input)': 'resize()', 'data-smz-part': 'textarea' },
})
export class SmzTextareaDirective {
  public readonly invalid = input(false, { transform: booleanAttribute });
  /** Cresce com o conteudo (equivale ao `autoResize` do `pTextarea`). */
  public readonly autoResize = input(false, { transform: booleanAttribute });

  private readonly el = inject<ElementRef<HTMLTextAreaElement>>(ElementRef);

  constructor() {
    afterEveryRender(() => this.resize());
  }

  protected resize(): void {
    if (!this.autoResize()) return;
    const textarea = this.el.nativeElement;
    textarea.style.overflow = 'hidden';
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }

  private readonly staticClass = smzStaticHostClass();

  protected readonly classes = computed(() =>
    smzMergeClasses(textareaClasses({ invalid: String(this.invalid()) as 'true' | 'false' }), this.staticClass),
  );
}
