/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument */
import { Overlay } from '@angular/cdk/overlay';
import { NgClass, NgStyle, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzAnchoredPanel } from '../core/anchored-panel';
import { smzUniqueId } from '../core/object-utils';
import { filterOptions, optionDisabled, optionLabel, optionValue, sameValue, SmzFilterMode, SmzOptionConfig } from '../core/option-utils';
import { SmzValueAccessor } from '../core/value-accessor';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';
import { SmzInputTextDirective } from '../input/input.directives';

export interface SmzMultiSelectChangeEvent {
  originalEvent?: Event;
  value: any[];
  itemValue?: any;
}

/**
 * Lista suspensa de selecao multipla. Substitui o `p-multiselect` do PrimeNG.
 *
 * <ui-multi-select [options]="itens" optionLabel="name" dataKey="id" [formControl]="selecionados" />
 */
@Component({
  selector: 'ui-multi-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle, NgTemplateOutlet, SmzInputTextDirective],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzMultiSelectComponent), multi: true }],
  host: { class: 'group/smz-field block min-w-0' },
  template: `
    <button
      #trigger
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      data-smz-part="trigger"
      class="flex h-ui-multi-select-trigger w-full cursor-pointer items-center gap-ui-multi-select-trigger rounded-ui-multi-select-trigger border border-ui-multi-select-trigger bg-ui-multi-select-trigger px-ui-multi-select-trigger-x text-left font-ui text-ui-multi-select-trigger-size text-ui-multi-select-trigger transition-colors duration-ui-multi-select-trigger focus:outline-none focus:border-ui-multi-select-trigger-focus focus:ring-1 focus:ring-ui-multi-select-trigger-focus disabled:cursor-not-allowed disabled:opacity-ui-multi-select-trigger-disabled disabled:border-ui-multi-select-trigger-disabled disabled:bg-ui-multi-select-trigger-disabled disabled:text-ui-multi-select-trigger-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-multi-select-trigger-invalid"
      [ngClass]="styleClass()"
      [id]="inputId() || null"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? listId : null"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (keydown)="onKeydown($event)"
      (blur)="onBlur()"
    >
      <span class="min-w-0 flex-1 truncate" [class.text-ui-multi-select-placeholder]="selectedOptions().length === 0" [attr.data-placeholder]="selectedOptions().length === 0 ? '' : null">
        @if (selectedOptions().length > 0 && selectedItemsTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: selectedValues(), options: selectedOptions() }" />
        } @else {
          {{ displayLabel() }}
        }
      </span>
      @if (showClear() && selectedOptions().length > 0 && !isDisabled()) {
        <span
          role="button"
          tabindex="-1"
          aria-label="Limpar"
          data-smz-part="clear"
          class="inline-flex h-5 w-5 items-center justify-center rounded-ui-multi-select-clear text-ui-multi-select-clear hover:bg-ui-multi-select-clear-hover"
          (click)="clear($event)"
        >
          <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          </svg>
        </span>
      }
      <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ui-multi-select-chevron" fill="none" aria-hidden="true" data-smz-part="chevron">
        <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <ng-template #panel>
      <div
        data-smz-part="panel"
        class="flex max-h-ui-multi-select-panel-max min-w-full flex-col overflow-hidden rounded-ui-multi-select-panel border border-ui-multi-select-panel bg-ui-multi-select-panel font-ui text-ui-multi-select-panel-size text-ui-multi-select-panel shadow-ui-multi-select-panel"
        [ngStyle]="panelStyle()"
      >
        <div data-smz-part="header" class="flex items-center gap-ui-multi-select-header border-b border-ui-multi-select-header p-ui-multi-select-header">
          @if (showToggleAll()) {
            <button
              type="button"
              role="checkbox"
              data-smz-part="toggle-all"
              class="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-ui-multi-select-checkbox border"
              [class]="allSelected()
                ? 'border-ui-multi-select-checkbox-checked bg-ui-multi-select-checkbox-checked text-ui-multi-select-checkbox-checked'
                : 'border-ui-multi-select-checkbox bg-ui-multi-select-checkbox text-transparent'"
              [attr.aria-checked]="allSelected()"
              aria-label="Selecionar todos"
              (click)="toggleAll($event)"
            >
              <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          }
          @if (filter()) {
            <input
              #filterInput
              smzInputText
              size="sm"
              type="text"
              role="searchbox"
              autocomplete="off"
              [value]="filterText()"
              [attr.placeholder]="filterPlaceholder() || null"
              (input)="onFilter($event)"
              (keydown)="onKeydown($event)"
            />
          }
        </div>
        <ul role="listbox" aria-multiselectable="true" data-smz-part="list" class="min-h-0 flex-1 overflow-auto p-ui-multi-select-list" [id]="listId">
          @for (option of visibleOptions(); track $index; let index = $index) {
            <li
              role="option"
              data-smz-part="option"
              class="flex cursor-pointer items-center gap-ui-multi-select-option rounded-ui-multi-select-option px-ui-multi-select-option-x py-ui-multi-select-option-y"
              [attr.aria-selected]="isSelected(option)"
              [class]="optionRowClass(option, index)"
              (mouseenter)="activeIndex.set(index)"
              (click)="toggleOption(option, $event)"
            >
              <span
                data-smz-part="checkbox"
                class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-ui-multi-select-checkbox border"
                [class]="isSelected(option)
                  ? 'border-ui-multi-select-checkbox-checked bg-ui-multi-select-checkbox-checked text-ui-multi-select-checkbox-checked'
                  : 'border-ui-multi-select-checkbox bg-ui-multi-select-checkbox text-transparent'"
              >
                <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
                  <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span class="min-w-0 flex-1 truncate">
                @if (itemTemplate(); as tpl) {
                  <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: option, index: index }" />
                } @else {
                  {{ labelOf(option) }}
                }
              </span>
            </li>
          }
          @empty {
            <li data-smz-part="empty" class="px-ui-multi-select-option-x py-ui-multi-select-option-y text-ui-multi-select-empty">{{ filterText() ? emptyFilterMessage() : emptyMessage() }}</li>
          }
        </ul>
      </div>
    </ng-template>
  `,
})
export class SmzMultiSelectComponent extends SmzValueAccessor<any[]> implements OnDestroy {
  public readonly options = input<readonly any[] | null | undefined>([]);
  public readonly optionLabel = input<string | null | undefined>(null);
  public readonly optionValue = input<string | null | undefined>(null);
  public readonly optionDisabled = input<string | null | undefined>(null);
  public readonly dataKey = input<string | null | undefined>(null);
  public readonly placeholder = input<string | null | undefined>('');
  public readonly filter = input(false, { transform: booleanAttribute });
  public readonly filterBy = input<string | null | undefined>(null);
  public readonly filterMatchMode = input<SmzFilterMode>('contains');
  public readonly filterPlaceholder = input<string | null | undefined>('');
  public readonly showClear = input(false, { transform: booleanAttribute });
  public readonly showToggleAll = input(true, { transform: booleanAttribute });
  public readonly emptyMessage = input<string | null | undefined>('Nenhum resultado');
  public readonly emptyFilterMessage = input<string | null | undefined>('Nenhum resultado');
  public readonly maxSelectedLabels = input(3);
  /** Texto quando ha mais itens que `maxSelectedLabels`; `{0}` vira a quantidade. */
  public readonly selectedItemsLabel = input<string | null | undefined>('{0} itens selecionados');
  public readonly panelStyle = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');
  public readonly autofocusFilter = input(true, { transform: booleanAttribute });
  /** Aceitos por compatibilidade com o `p-multiselect`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);
  public readonly display = input<string | null | undefined>('comma');

  public readonly changed = output<SmzMultiSelectChangeEvent>();
  public readonly panelHide = output<void>();
  public readonly panelShow = output<void>();

  protected readonly listId = smzUniqueId('smz-multiselect-');
  protected readonly open = signal(false);
  protected readonly filterText = signal('');
  protected readonly activeIndex = signal(-1);

  protected readonly config = computed<SmzOptionConfig>(() => ({
    optionLabel: this.optionLabel(),
    optionValue: this.optionValue(),
    optionDisabled: this.optionDisabled(),
    dataKey: this.dataKey(),
  }));

  protected readonly visibleOptions = computed(() =>
    filterOptions(this.options() ?? [], this.filterText(), { ...this.config(), filterBy: this.filterBy(), mode: this.filterMatchMode() }),
  );

  /** Templates opcionais: `item` (linha da lista) e `selectedItems` (valor exibido no campo; `$implicit` = valores selecionados), como no `p-multiselect`. */
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly selectedItemsTemplate = computed(() => smzFindTemplate(this.templates(), 'selectedItems'));

  protected readonly selectedValues = computed<any[]>(() => (Array.isArray(this.current()) ? (this.current() as any[]) : []));
  protected readonly selectedOptions = computed(() =>
    (this.options() ?? []).filter((option) => this.selectedValues().some((value) => sameValue(optionValue(option, this.config()), value, this.dataKey()))),
  );
  protected readonly allSelected = computed(() => {
    const enabled = this.visibleOptions().filter((option) => !optionDisabled(option, this.config()));
    return enabled.length > 0 && enabled.every((option) => this.isSelected(option));
  });
  protected readonly displayLabel = computed(() => {
    const selected = this.selectedOptions();
    if (selected.length === 0) return this.placeholder() ?? '';
    if (selected.length > this.maxSelectedLabels()) {
      return (this.selectedItemsLabel() ?? '{0}').replace('{0}', String(selected.length));
    }
    return selected.map((option) => optionLabel(option, this.config())).join(', ');
  });

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly filterInput = viewChild<ElementRef<HTMLInputElement>>('filterInput');
  private readonly anchored = new SmzAnchoredPanel(this.overlay, this.viewContainer);

  public ngOnDestroy(): void {
    this.anchored.close();
  }

  protected labelOf(option: any): string {
    return optionLabel(option, this.config());
  }

  protected isSelected(option: any): boolean {
    const value = optionValue(option, this.config());
    return this.selectedValues().some((selected) => sameValue(value, selected, this.dataKey()));
  }

  protected optionRowClass(option: any, index: number): string {
    if (optionDisabled(option, this.config())) return 'opacity-ui-multi-select-option-disabled cursor-not-allowed';
    if (this.activeIndex() === index) return 'bg-ui-multi-select-option-hover';
    return this.selectedValues().length > 0 && this.isSelected(option) ? 'bg-ui-multi-select-option-selected' : '';
  }

  protected toggle(): void {
    if (this.open()) this.close();
    else this.openPanel();
  }

  protected onBlur(): void {
    if (!this.open()) this.touch();
  }

  protected toggleOption(option: any, event: Event): void {
    if (optionDisabled(option, this.config())) return;
    const value = optionValue(option, this.config());
    const next = this.isSelected(option)
      ? this.selectedValues().filter((selected) => !sameValue(value, selected, this.dataKey()))
      : [...this.selectedValues(), value];
    this.commit(next);
    this.changed.emit({ originalEvent: event, value: next, itemValue: value });
  }

  protected toggleAll(event: Event): void {
    const enabled = this.visibleOptions().filter((option) => !optionDisabled(option, this.config()));
    const enabledValues = enabled.map((option) => optionValue(option, this.config()));
    const keep = this.selectedValues().filter((selected) => !enabledValues.some((value) => sameValue(value, selected, this.dataKey())));
    const next = this.allSelected() ? keep : [...keep, ...enabledValues];
    this.commit(next);
    this.changed.emit({ originalEvent: event, value: next });
  }

  protected clear(event: Event): void {
    event.stopPropagation();
    this.commit([]);
    this.changed.emit({ originalEvent: event, value: [] });
  }

  protected onFilter(event: Event): void {
    this.filterText.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(this.visibleOptions().length > 0 ? 0 : -1);
    this.anchored.updatePosition();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const options = this.visibleOptions();
    switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      if (!this.open()) this.openPanel();
      else this.activeIndex.set(Math.min(options.length - 1, this.activeIndex() + 1));
      break;
    case 'ArrowUp':
      event.preventDefault();
      if (!this.open()) this.openPanel();
      else this.activeIndex.set(Math.max(0, this.activeIndex() - 1));
      break;
    case 'Enter':
    case ' ':
      if (event.key === ' ' && this.filter() && this.open()) break;
      event.preventDefault();
      if (!this.open()) this.openPanel();
      else if (options[this.activeIndex()] !== undefined) this.toggleOption(options[this.activeIndex()], event);
      break;
    case 'Escape':
      if (this.open()) { event.preventDefault(); this.close(); this.trigger().nativeElement.focus(); }
      break;
    case 'Tab':
      if (this.open()) this.close();
      break;
    default:
      break;
    }
  }

  private openPanel(): void {
    if (this.isDisabled() || this.open()) return;
    this.filterText.set('');
    this.activeIndex.set(this.visibleOptions().length > 0 ? 0 : -1);
    this.anchored.open(this.trigger().nativeElement, this.panel(), {
      matchWidth: true,
      offsetClass: 'my-ui-multi-select-panel-offset',
      onDismiss: () => this.afterClose(),
    });
    this.open.set(true);
    this.panelShow.emit();
    if (this.filter() && this.autofocusFilter()) setTimeout(() => this.filterInput()?.nativeElement.focus(), 0);
  }

  private close(): void {
    if (!this.open()) return;
    this.anchored.close();
    this.afterClose();
  }

  private afterClose(): void {
    this.open.set(false);
    this.filterText.set('');
    this.panelHide.emit();
    this.touch();
  }
}
