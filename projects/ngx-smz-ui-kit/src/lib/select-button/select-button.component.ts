/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, booleanAttribute, computed, contentChild, contentChildren, forwardRef, input, output } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { optionDisabled, optionLabel, optionValue, sameValue, SmzOptionConfig } from '../core/option-utils';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';
import { SmzValueAccessor } from '../core/value-accessor';
import { smzVariants } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

/** `small` e `large` são o vocabulário antigo (PrimeNG) de `sm` e `lg`. */
export type SmzSelectButtonSize = 'sm' | 'md' | 'lg' | 'small' | 'large';

export function smzNormalizeSelectButtonSize(size: SmzSelectButtonSize | null | undefined): 'sm' | 'md' | 'lg' {
  if (size === 'sm' || size === 'small') return 'sm';
  if (size === 'lg' || size === 'large') return 'lg';

  return 'md';
}

/** Classes da opção. Altura, padding horizontal e tamanho de fonte vêm de uma classe só por tamanho (`selectButton.sm|md|lg.*`). */
const optionClasses = smzVariants({
  base:
    'inline-flex cursor-pointer items-center justify-center gap-ui-select-button-option whitespace-nowrap rounded-ui-select-button-option ' +
    'font-ui font-ui-select-button-option transition-colors duration-ui-select-button-option ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-select-button-option-focus ' +
    'disabled:cursor-not-allowed disabled:opacity-ui-select-button-option-disabled',
  variants: {
    size: {
      sm: 'h-ui-select-button-sm px-ui-select-button-sm-x text-ui-select-button-sm-size',
      md: 'h-ui-select-button-md px-ui-select-button-md-x text-ui-select-button-md-size',
      lg: 'h-ui-select-button-lg px-ui-select-button-lg-x text-ui-select-button-lg-size',
    },
    selected: {
      true: 'bg-ui-select-button-option-selected text-ui-select-button-option-selected shadow-ui-select-button-option-selected',
      false: 'text-ui-select-button-option hover:text-ui-select-button-option-hover',
    },
  },
  defaults: { size: 'md', selected: 'false' },
});

export interface SmzSelectButtonChangeEvent {
  originalEvent?: Event;
  value: any;
}

/**
 * Grupo de botoes de selecao unica ou multipla. Substitui o `p-selectbutton` do PrimeNG.
 *
 * <ui-select-button [options]="tipos" optionLabel="label" optionValue="value" [(ngModel)]="tipo" />
 *
 * Template de item opcional (`smzTemplate="item"` ou `#item`, `let-option`): substitui o ícone e o rótulo da opção.
 * Com template, o rótulo de `optionLabel` (ou o campo `label` da opção) vira o nome acessível do botão (`aria-label`).
 * Sem nenhum dos dois, o nome vem do conteúdo do template (por exemplo um texto `sr-only`).
 */
@Component({
  selector: 'ui-select-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgTemplateOutlet],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzSelectButtonComponent), multi: true }],
  host: { class: 'inline-flex', 'data-smz-part': 'root' },
  template: `
    <div role="group" data-smz-part="group" class="inline-flex gap-ui-select-button rounded-ui-select-button bg-ui-select-button p-ui-select-button" [ngClass]="styleClass()">
      @for (option of options(); track $index) {
        <button
          type="button"
          data-smz-part="option"
          [class]="buttonClasses(option)"
          [attr.data-state]="isSelected(option) ? 'selected' : 'unselected'"
          [attr.aria-pressed]="isSelected(option)"
          [disabled]="isDisabled() || isOptionDisabled(option)"
          (click)="toggle(option, $event)"
          (blur)="touch()"
          [attr.aria-label]="itemTemplate() && config().optionLabel ? labelOf(option) || null : null"
        >
          @if (itemTemplate(); as tpl) {
            <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: option, index: $index, selected: isSelected(option) }" />
          } @else {
            @if (iconOf(option); as icon) {
              <i [class]="icon" aria-hidden="true"></i>
            }
            {{ labelOf(option) }}
          }
        </button>
      }
    </div>
  `,
})
export class SmzSelectButtonComponent extends SmzValueAccessor<any> {
  public readonly options = input<readonly any[] | null | undefined>([]);
  public readonly optionLabel = input<string | null | undefined>(null);
  public readonly optionValue = input<string | null | undefined>(null);
  public readonly optionDisabled = input<string | null | undefined>(null);
  public readonly dataKey = input<string | null | undefined>(null);
  public readonly multiple = input(false, { transform: booleanAttribute });
  public readonly allowEmpty = input(true, { transform: booleanAttribute });
  public readonly size = input<SmzSelectButtonSize | null | undefined>(undefined);
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceito por compatibilidade com o `p-selectbutton`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);

  public readonly changed = output<SmzSelectButtonChangeEvent>();

  /** Template de item, como no `p-selectbutton`: `smzTemplate="item"` ou a referência `#item`. Contexto: `$implicit` = opção, `index`, `selected`. */
  private readonly templates = contentChildren(SmzTemplateDirective);
  private readonly itemRef = contentChild('item', { read: TemplateRef });
  protected readonly itemTemplate = computed<TemplateRef<unknown> | null>(() => smzFindTemplate(this.templates(), 'item') ?? this.itemRef() ?? null);

  private readonly defaults = smzComponentDefaults<{ size: SmzSelectButtonSize }>('selectButton', { size: 'md' });
  /** Tamanho aplicado: o input, senão o padrão do tema. */
  protected readonly resolvedSize = computed(() => smzNormalizeSelectButtonSize(this.size() ?? this.defaults.size));

  /** Sem `optionLabel`/`optionValue`, opcoes-objeto com `label`/`value` sao lidas automaticamente (como no PrimeNG). */
  private readonly sample = computed<any>(() => (this.options() ?? [])[0]);
  protected readonly config = computed<SmzOptionConfig>(() => ({
    optionLabel: this.optionLabel() ?? (typeof this.sample() === 'object' && this.sample() !== null && 'label' in this.sample() ? 'label' : null),
    optionValue: this.optionValue() ?? (typeof this.sample() === 'object' && this.sample() !== null && 'value' in this.sample() ? 'value' : null),
    optionDisabled: this.optionDisabled(),
    dataKey: this.dataKey(),
  }));

  protected labelOf(option: any): string {
    return optionLabel(option, this.config());
  }

  protected iconOf(option: any): string | null {
    return option && typeof option === 'object' && typeof option.icon === 'string' ? option.icon : null;
  }

  protected isOptionDisabled(option: any): boolean {
    return optionDisabled(option, this.config());
  }

  protected isSelected(option: any): boolean {
    const value = optionValue(option, this.config());
    const current = this.current();
    return this.multiple()
      ? Array.isArray(current) && current.some((selected) => sameValue(value, selected, this.dataKey()))
      : sameValue(value, current, this.dataKey());
  }

  protected buttonClasses(option: any): string {
    return optionClasses({ size: this.resolvedSize(), selected: String(this.isSelected(option)) as 'true' | 'false' });
  }

  protected toggle(option: any, event: Event): void {
    const value = optionValue(option, this.config());
    const selected = this.isSelected(option);

    if (this.multiple()) {
      const current = Array.isArray(this.current()) ? (this.current() as any[]) : [];
      const nextList = selected ? current.filter((entry) => !sameValue(value, entry, this.dataKey())) : [...current, value];
      if (nextList.length === 0 && !this.allowEmpty()) return;
      this.commit(nextList);
      this.changed.emit({ originalEvent: event, value: nextList });
      return;
    }

    if (selected && !this.allowEmpty()) return;
    const next = selected ? null : value;
    this.commit(next);
    this.changed.emit({ originalEvent: event, value: next });
  }
}
