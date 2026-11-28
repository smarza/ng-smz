/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
import { NgClass, NgStyle, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { filterOptions, optionDisabled, optionLabel, optionValue, sameValue, SmzFilterMode, SmzOptionConfig } from '../core/option-utils';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzValueAccessor } from '../core/value-accessor';
import { SmzInputTextDirective } from '../input/input.directives';

export interface SmzListboxClickEvent {
  originalEvent: Event;
  option: any;
  value: any;
}

export interface SmzListboxChangeEvent {
  originalEvent?: Event;
  value: any;
}

/**
 * Lista de selecao (unica ou multipla) sempre visivel. Substitui o `p-listbox` do PrimeNG.
 * Aceita os templates `header`, `item`, `footer` e `empty` via `smzTemplate`.
 *
 * <ui-listbox [options]="itens" optionLabel="name" dataKey="id" [(ngModel)]="selecionado">
 *   <ng-template smzTemplate="item" let-item>{{ item.name }}</ng-template>
 * </ui-listbox>
 */
@Component({
  selector: 'ui-listbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle, NgTemplateOutlet, SmzInputTextDirective],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzListboxComponent), multi: true }],
  host: { class: 'block min-w-0' },
  template: `
    <div
      data-smz-part="root"
      class="flex flex-col overflow-hidden rounded-ui-listbox border border-ui-listbox bg-ui-listbox font-ui text-ui-listbox-size text-ui-listbox"
      [ngClass]="styleClass()"
      [ngStyle]="style()"
    >
      @if (headerTemplate(); as headerTpl) {
        <div data-smz-part="header" class="border-b border-ui-listbox-header p-ui-listbox-header"><ng-container [ngTemplateOutlet]="headerTpl" /></div>
      }
      @if (filter()) {
        <div data-smz-part="filter" class="border-b border-ui-listbox-filter p-ui-listbox-filter">
          <input smzInputText size="sm" type="text" role="searchbox" autocomplete="off" [value]="filterText()" (input)="onFilter($event)" />
        </div>
      }
      <ul role="listbox" data-smz-part="list" class="min-h-0 flex-auto overflow-auto p-ui-listbox-list" [attr.aria-multiselectable]="multiple()" [ngStyle]="listStyle()">
        @for (option of visibleOptions(); track $index; let index = $index) {
          <li
            role="option"
            data-smz-part="option"
            class="flex cursor-pointer items-center gap-ui-listbox-option rounded-ui-listbox-option px-ui-listbox-option-x py-ui-listbox-option-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-listbox-option-focus"
            [attr.aria-selected]="isSelected(option)"
            [attr.tabindex]="index === 0 ? 0 : -1"
            [class]="rowClass(option)"
            (click)="onItemClick(option, $event)"
            (keydown.enter)="onItemEnter(option, $event)"
            (keydown.arrowdown)="focusSibling($event, 1)"
            (keydown.arrowup)="focusSibling($event, -1)"
          >
            @if (checkbox()) {
              <span
                data-smz-part="checkbox"
                class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-ui-listbox-checkbox border"
                [class]="isSelected(option)
                  ? 'border-ui-listbox-checkbox-checked bg-ui-listbox-checkbox-checked text-ui-listbox-checkbox-checked'
                  : 'border-ui-listbox-checkbox bg-ui-listbox-checkbox text-transparent'"
              >
                <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
                  <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            }
            @if (itemTemplate(); as itemTpl) {
              <ng-container [ngTemplateOutlet]="itemTpl" [ngTemplateOutletContext]="{ $implicit: option, index: index }" />
            }
            @else {
              <span class="min-w-0 flex-1 truncate">{{ labelOf(option) }}</span>
            }
          </li>
        }
        @empty {
          @if (emptyTemplate(); as emptyTpl) {
            <li><ng-container [ngTemplateOutlet]="emptyTpl" /></li>
          }
          @else {
            <li data-smz-part="empty" class="px-ui-listbox-option-x py-ui-listbox-option-y text-ui-listbox-empty">{{ filterText() ? emptyFilterMessage() : emptyMessage() }}</li>
          }
        }
      </ul>
      @if (footerTemplate(); as footerTpl) {
        <div data-smz-part="footer" class="border-t border-ui-listbox-footer p-ui-listbox-footer"><ng-container [ngTemplateOutlet]="footerTpl" /></div>
      }
    </div>
  `,
})
export class SmzListboxComponent extends SmzValueAccessor<any> {
  public readonly options = input<readonly any[] | null | undefined>([]);
  public readonly optionLabel = input<string | null | undefined>(null);
  public readonly optionValue = input<string | null | undefined>(null);
  public readonly optionDisabled = input<string | null | undefined>(null);
  public readonly dataKey = input<string | null | undefined>(null);
  public readonly multiple = input(false, { transform: booleanAttribute });
  public readonly checkbox = input(false, { transform: booleanAttribute });
  public readonly filter = input(false, { transform: booleanAttribute });
  public readonly filterBy = input<string | null | undefined>(null);
  public readonly filterMatchMode = input<SmzFilterMode>('contains');
  /** Aceito por compatibilidade com o `p-listbox`; selecao multipla sempre alterna por clique. */
  public readonly metaKeySelection = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly emptyMessage = input<string | null | undefined>('Nenhum resultado');
  public readonly emptyFilterMessage = input<string | null | undefined>('Nenhum resultado');
  /** Estilo da lista (`{ height: '200px' }`, `{ 'max-height': '6rem' }`). A altura vale: a lista parte do próprio tamanho (`flex-auto`). */
  public readonly listStyle = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');

  public readonly changed = output<SmzListboxChangeEvent>();
  public readonly clicked = output<SmzListboxClickEvent>();

  /** Elemento hospedeiro (compatibilidade com `Listbox.el` do PrimeNG). */
  public readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly filterText = signal('');
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));
  protected readonly emptyTemplate = computed(() => smzFindTemplate(this.templates(), 'empty'));

  protected readonly config = computed<SmzOptionConfig>(() => ({
    optionLabel: this.optionLabel(),
    optionValue: this.optionValue(),
    optionDisabled: this.optionDisabled(),
    dataKey: this.dataKey(),
  }));
  protected readonly visibleOptions = computed(() =>
    filterOptions(this.options() ?? [], this.filterText(), { ...this.config(), filterBy: this.filterBy(), mode: this.filterMatchMode() }),
  );

  protected labelOf(option: any): string {
    return optionLabel(option, this.config());
  }

  protected isSelected(option: any): boolean {
    const value = optionValue(option, this.config());
    const current = this.current();
    return this.multiple()
      ? Array.isArray(current) && current.some((selected) => sameValue(value, selected, this.dataKey()))
      : sameValue(value, current, this.dataKey());
  }

  protected rowClass(option: any): string {
    if (this.isDisabled() || optionDisabled(option, this.config())) return 'opacity-ui-listbox-option-disabled cursor-not-allowed';
    return this.isSelected(option) && !this.checkbox() ? 'bg-ui-listbox-option-selected text-ui-listbox-option-selected' : 'hover:bg-ui-listbox-option-hover';
  }

  protected onFilter(event: Event): void {
    this.filterText.set((event.target as HTMLInputElement).value);
  }

  protected onItemClick(option: any, event: Event): void {
    if (this.isDisabled() || this.readonly() || optionDisabled(option, this.config())) return;

    const value = optionValue(option, this.config());
    const selected = this.isSelected(option);
    let next: any;

    if (this.multiple()) {
      const current = Array.isArray(this.current()) ? (this.current() as any[]) : [];
      next = selected ? current.filter((entry) => !sameValue(value, entry, this.dataKey())) : [...current, value];
    }
    else {
      next = selected ? null : value;
    }

    this.commit(next);
    this.changed.emit({ originalEvent: event, value: next });
    this.clicked.emit({ originalEvent: event, option, value });
    this.touch();
  }

  protected onItemEnter(option: any, event: Event): void {
    // Teclas vindas de conteudo projetado no item (inputs, botoes) pertencem a esse conteudo.
    if (event.target !== event.currentTarget) return;
    this.onItemClick(option, event);
  }

  protected focusSibling(event: Event, step: 1 | -1): void {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    const row = event.currentTarget as HTMLElement;
    const sibling = (step === 1 ? row.nextElementSibling : row.previousElementSibling) as HTMLElement | null;
    sibling?.focus();
  }
}
