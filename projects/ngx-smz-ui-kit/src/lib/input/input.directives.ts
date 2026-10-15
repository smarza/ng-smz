import { Directive, ElementRef, afterEveryRender, booleanAttribute, computed, inject, input } from '@angular/core';
import { smzMergeClasses, smzStaticHostClass } from '../core/merge';
import { smzVariants } from '../core/variants';

export type SmzInputSize = 'sm' | 'md' | 'lg';

const base =
  'w-full border bg-ui-surface-1 font-ui text-ui-fg placeholder:text-ui-fg-subtle transition-colors duration-ui ' +
  'focus:outline-none focus:border-ui-focus focus:ring-1 focus:ring-ui-focus disabled:cursor-not-allowed disabled:opacity-50 [&.ng-invalid.ng-dirty]:border-ui-danger';

const invalidVariant = { true: 'border-ui-danger', false: 'border-ui-line-strong' };

const inputClasses = smzVariants({
  base: `${base} rounded-control`,
  variants: {
    size: {
      sm: 'h-control-sm px-input-x-sm text-ui-sm',
      md: 'h-control px-input-x text-ui-md',
      lg: 'h-control-lg px-input-x-lg text-ui-lg',
    },
    invalid: invalidVariant,
  },
  defaults: { size: 'md', invalid: 'false' },
});

const textareaClasses = smzVariants({
  base: `${base} min-h-control rounded-control px-input-x py-2 text-ui-md`,
  variants: { invalid: invalidVariant },
  defaults: { invalid: 'false' },
});

/** Campo de texto. Substitui o `pInputText` do PrimeNG. */
@Directive({
  selector: 'input[smzInputText]',
  host: { '[class]': 'classes()', '[attr.aria-invalid]': 'invalid() || null' },
})
export class SmzInputTextDirective {
  public readonly size = input<SmzInputSize>('md');
  public readonly invalid = input(false, { transform: booleanAttribute });

  private readonly staticClass = smzStaticHostClass();

  protected readonly classes = computed(() =>
    smzMergeClasses(
      inputClasses({ size: this.size(), invalid: String(this.invalid()) as 'true' | 'false' }),
      this.staticClass,
    ),
  );
}

/** Area de texto. Substitui o `pTextarea` / `pInputTextarea` do PrimeNG. */
@Directive({
  selector: 'textarea[smzTextarea]',
  host: { '[class]': 'classes()', '[attr.aria-invalid]': 'invalid() || null', '(input)': 'resize()' },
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
