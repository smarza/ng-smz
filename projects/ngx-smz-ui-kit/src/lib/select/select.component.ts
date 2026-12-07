/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument */
import { Overlay } from '@angular/cdk/overlay';
import { NgClass, NgTemplateOutlet } from '@angular/common';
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
import { filterOptions, optionDisabled, optionLabel, optionValue, sameValue, SmzFilterMode, SmzOptionConfig } from '../core/option-utils';
import { SmzValueAccessor } from '../core/value-accessor';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';
import { smzUniqueId } from '../core/object-utils';
import { SmzInputTextDirective } from '../input/input.directives';

export interface SmzSelectChangeEvent {
  originalEvent?: Event;
  value: any;
}

/**
 * Lista suspensa de selecao unica. Substitui o `p-select` do PrimeNG.
 *
 * <ui-select [options]="paises" optionLabel="name" dataKey="id" [formControl]="pais" [filter]="true" />
 *
 * Sem `optionValue` o valor do controle e o proprio objeto da opcao.
 */
@Component({
  selector: 'ui-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgTemplateOutlet, SmzInputTextDirective],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzSelectComponent), multi: true }],
  host: { class: 'group/smz-field block min-w-0' },
  template: `
    <button
      #trigger
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      data-smz-part="trigger"
      class="flex h-ui-select-trigger w-full cursor-pointer items-center gap-ui-select-trigger rounded-ui-select-trigger border border-ui-select-trigger bg-ui-select-trigger px-ui-select-trigger-x text-left font-ui text-ui-select-trigger-size text-ui-select-trigger transition-colors duration-ui-select-trigger focus:outline-none focus:border-ui-select-trigger-focus focus:ring-1 focus:ring-ui-select-trigger-focus disabled:cursor-not-allowed disabled:opacity-ui-select-trigger-disabled disabled:border-ui-select-trigger-disabled disabled:bg-ui-select-trigger-disabled disabled:text-ui-select-trigger-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-select-trigger-invalid"
      [ngClass]="styleClass()"
      [id]="inputId() || null"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? listId : null"
      [attr.aria-activedescendant]="open() && activeIndex() >= 0 ? listId + '-' + activeIndex() : null"
      [attr.aria-label]="ariaLabel() || null"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (keydown)="onKeydown($event)"
      (blur)="onBlur()"
    >
      <span class="min-w-0 flex-1 truncate" [class.text-ui-select-placeholder]="!hasValue()" [attr.data-placeholder]="hasValue() ? null : ''">
        @if (hasValue() && selectedItemTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: selectedOption() }" />
        } @else {
          {{ displayLabel() }}
        }
      </span>
      @if (showClear() && hasValue() && !isDisabled()) {
        <span
          role="button"
          tabindex="-1"
          aria-label="Limpar"
          data-smz-part="clear"
          class="inline-flex h-5 w-5 items-center justify-center rounded-ui-select-clear text-ui-select-clear hover:bg-ui-select-clear-hover"
          (click)="clear($event)"
        >
          <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          </svg>
        </span>
      }
      <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ui-select-chevron" fill="none" aria-hidden="true" data-smz-part="chevron">
        <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <ng-template #panel>
      <div
        data-smz-part="panel"
        class="flex max-h-ui-select-panel-max min-w-full flex-col overflow-hidden rounded-ui-select-panel border border-ui-select-panel bg-ui-select-panel font-ui text-ui-select-panel-size text-ui-select-panel shadow-ui-select-panel"
      >
        @if (filter()) {
          <div data-smz-part="filter" class="border-b border-ui-select-filter p-ui-select-filter">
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
          </div>
        }
        <ul role="listbox" data-smz-part="list" class="min-h-0 flex-1 overflow-auto p-ui-select-list" [id]="listId">
          @for (option of visibleOptions(); track $index; let index = $index) {
            <li
              role="option"
              data-smz-part="option"
              class="cursor-pointer rounded-ui-select-option px-ui-select-option-x py-ui-select-option-y"
              [id]="listId + '-' + index"
              [attr.aria-selected]="isSelected(option)"
              [attr.aria-disabled]="isOptionDisabled(option) || null"
              [class]="optionClasses(option, index)"
              (mouseenter)="activeIndex.set(index)"
              (click)="select(option, $event)"
            >
              @if (itemTemplate(); as tpl) {
                <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: option, index: index }" />
              } @else {
                {{ labelOf(option) }}
              }
            </li>
          }
          @empty {
            <li data-smz-part="empty" class="px-ui-select-option-x py-ui-select-option-y text-ui-select-empty">{{ filterText() ? emptyFilterMessage() : emptyMessage() }}</li>
          }
        </ul>
      </div>
    </ng-template>
  `,
})
export class SmzSelectComponent extends SmzValueAccessor<any> implements OnDestroy {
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
  public readonly emptyMessage = input<string | null | undefined>('Nenhum resultado');
  public readonly emptyFilterMessage = input<string | null | undefined>('Nenhum resultado');
  public readonly styleClass = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');
  public readonly ariaLabel = input<string | null | undefined>('');
  /** Aceito por compatibilidade com o `p-select`; o painel sempre e anexado ao body pelo CDK. */
  public readonly appendTo = input<unknown>(undefined);

  public readonly changed = output<SmzSelectChangeEvent>();
  public readonly showed = output<void>();
  public readonly hidden = output<void>();

  protected readonly listId = smzUniqueId('smz-select-');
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

  /** Templates opcionais: `item` (linha da lista) e `selectedItem` (valor exibido no campo), como no `p-select`. */
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly selectedItemTemplate = computed(() => smzFindTemplate(this.templates(), 'selectedItem'));

  protected readonly hasValue = computed(() => this.selectedOption() !== undefined);
  protected readonly selectedOption = computed(() => {
    const current = this.current();
    if (current === null || current === undefined) return undefined;
    return (this.options() ?? []).find((option) => sameValue(optionValue(option, this.config()), current, this.dataKey()));
  });
  protected readonly displayLabel = computed(() => {
    const selected = this.selectedOption();
    return selected === undefined ? (this.placeholder() ?? '') : optionLabel(selected, this.config());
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

  protected isOptionDisabled(option: any): boolean {
    return optionDisabled(option, this.config());
  }

  protected isSelected(option: any): boolean {
    return sameValue(optionValue(option, this.config()), this.current(), this.dataKey());
  }

  protected optionClasses(option: any, index: number): string {
    if (this.isOptionDisabled(option)) return 'opacity-ui-select-option-disabled cursor-not-allowed';
    if (this.isSelected(option)) return 'bg-ui-select-option-selected text-ui-select-option-selected';
    return this.activeIndex() === index ? 'bg-ui-select-option-hover' : '';
  }

  protected toggle(): void {
    if (this.open()) this.close();
    else this.openPanel();
  }

  protected onBlur(): void {
    if (!this.open()) this.touch();
  }

  protected select(option: any, event?: Event): void {
    if (this.isOptionDisabled(option)) return;
    const value = optionValue(option, this.config());
    this.commit(value);
    this.changed.emit({ originalEvent: event, value });
    this.close();
    this.trigger().nativeElement.focus();
  }

  protected clear(event: Event): void {
    event.stopPropagation();
    this.commit(null);
    this.changed.emit({ originalEvent: event, value: null });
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
      else this.activeIndex.set(this.nextEnabled(this.activeIndex(), 1));
      break;
    case 'ArrowUp':
      event.preventDefault();
      if (!this.open()) this.openPanel();
      else this.activeIndex.set(this.nextEnabled(this.activeIndex(), -1));
      break;
    case 'Home':
      if (this.open() && !this.filter()) { event.preventDefault(); this.activeIndex.set(this.nextEnabled(-1, 1)); }
      break;
    case 'End':
      if (this.open() && !this.filter()) { event.preventDefault(); this.activeIndex.set(this.nextEnabled(options.length, -1)); }
      break;
    case 'Enter':
    case ' ':
      if (event.key === ' ' && this.filter() && this.open()) break;
      event.preventDefault();
      if (!this.open()) this.openPanel();
      else if (this.activeIndex() >= 0 && options[this.activeIndex()] !== undefined) this.select(options[this.activeIndex()], event);
      break;
    case 'Escape':
      if (this.open()) { event.preventDefault(); this.close(); this.trigger().nativeElement.focus(); }
      break;
    case 'Tab':
      if (this.open()) this.close();
      break;
    default:
      if (!this.filter() && event.key.length === 1 && !event.ctrlKey && !event.metaKey) this.jumpToLetter(event.key);
    }
  }

  private openPanel(): void {
    if (this.isDisabled() || this.open()) return;

    this.filterText.set('');
    const selectedIndex = this.visibleOptions().findIndex((option) => this.isSelected(option));
    this.activeIndex.set(selectedIndex >= 0 ? selectedIndex : this.nextEnabled(-1, 1));

    this.anchored.open(this.trigger().nativeElement, this.panel(), {
      matchWidth: true,
      offsetClass: 'my-ui-select-panel-offset',
      onDismiss: () => this.afterClose(),
    });
    this.open.set(true);
    this.showed.emit();
    if (this.filter()) setTimeout(() => this.filterInput()?.nativeElement.focus(), 0);
  }

  private close(): void {
    if (!this.open()) return;
    this.anchored.close();
    this.afterClose();
  }

  private afterClose(): void {
    this.open.set(false);
    this.filterText.set('');
    this.hidden.emit();
    this.touch();
  }

  private nextEnabled(from: number, step: 1 | -1): number {
    const options = this.visibleOptions();
    for (let index = from + step; index >= 0 && index < options.length; index += step) {
      if (!this.isOptionDisabled(options[index])) return index;
    }
    return from >= 0 && from < options.length ? from : -1;
  }

  private jumpToLetter(letter: string): void {
    const options = this.visibleOptions();
    const start = this.activeIndex() + 1;
    const lower = letter.toLocaleLowerCase();
    for (let offset = 0; offset < options.length; offset++) {
      const index = (start + offset) % options.length;
      if (this.labelOf(options[index]).toLocaleLowerCase().startsWith(lower) && !this.isOptionDisabled(options[index])) {
        this.activeIndex.set(index);
        if (!this.open()) this.select(options[index]);
        return;
      }
    }
  }
}
