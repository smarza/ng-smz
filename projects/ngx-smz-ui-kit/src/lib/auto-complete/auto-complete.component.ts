/* eslint-disable @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/no-unsafe-return, max-len */
/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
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
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzAnchoredPanel } from '../core/anchored-panel';
import { optionLabel } from '../core/option-utils';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzValueAccessor } from '../core/value-accessor';

export interface SmzAutoCompleteCompleteEvent {
  originalEvent?: Event;
  query: string;
}

export interface SmzAutoCompleteSelectEvent {
  originalEvent?: Event;
  value: any;
}

/**
 * Campo de texto com sugestoes. Substitui o `p-autocomplete` do PrimeNG.
 * O componente nao busca: ao digitar emite `completeMethod` e o consumidor atualiza `suggestions`.
 *
 * <ui-auto-complete [(ngModel)]="texto" [suggestions]="sugestoes" (completeMethod)="buscar($event)" [dropdown]="true" />
 */
@Component({
  selector: 'ui-auto-complete',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgTemplateOutlet],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzAutoCompleteComponent), multi: true }],
  host: { class: 'group/smz-field block min-w-0' },
  template: `
    <div #anchor class="relative flex w-full items-stretch" [ngClass]="styleClass()">
      <input
        #field
        type="text"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        data-smz-part="field"
        class="h-ui-auto-complete-field w-full min-w-0 rounded-ui-auto-complete-field border border-ui-auto-complete-field bg-ui-auto-complete-field px-ui-auto-complete-field-x font-ui text-ui-auto-complete-field-size text-ui-auto-complete-field transition-colors duration-ui-auto-complete-field placeholder:text-ui-auto-complete-placeholder focus:outline-none focus:border-ui-auto-complete-field-focus focus:ring-1 focus:ring-ui-auto-complete-field-focus disabled:cursor-not-allowed disabled:opacity-ui-auto-complete-field-disabled disabled:border-ui-auto-complete-field-disabled disabled:bg-ui-auto-complete-field-disabled disabled:text-ui-auto-complete-field-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-auto-complete-field-invalid"
        [class]="dropdown() ? 'pr-10' : ''"
        [attr.id]="inputId() || null"
        [attr.placeholder]="placeholder() || null"
        [attr.aria-expanded]="open()"
        [disabled]="isDisabled()"
        [value]="text()"
        (input)="onInput($event)"
        (keydown)="onKeydown($event)"
        (focus)="focused.emit()"
        (blur)="onBlur($event)"
      />
      @if (showClear() && text() && !isDisabled()) {
        <button type="button" tabindex="-1" aria-label="Limpar" data-smz-part="clear" class="absolute top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-ui-auto-complete-clear text-ui-auto-complete-clear hover:bg-ui-auto-complete-clear-hover" [class]="dropdown() ? 'right-11' : 'right-2'" (click)="clear()">
          <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" /></svg>
        </button>
      }
      @if (dropdown()) {
        <button type="button" tabindex="-1" aria-label="Mostrar sugestoes" data-smz-part="dropdown" class="absolute inset-y-0 right-0 inline-flex w-10 cursor-pointer items-center justify-center rounded-r-ui-auto-complete-dropdown text-ui-auto-complete-dropdown hover:text-ui-auto-complete-dropdown-hover disabled:cursor-not-allowed disabled:opacity-ui-auto-complete-dropdown-disabled" [disabled]="isDisabled()" (mousedown)="$event.preventDefault()" (click)="toggleDropdown()">
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      }
    </div>

    <ng-template #panel>
      <div
        data-smz-part="panel"
        class="max-h-ui-auto-complete-panel-max min-w-full overflow-auto rounded-ui-auto-complete-panel border border-ui-auto-complete-panel bg-ui-auto-complete-panel font-ui text-ui-auto-complete-panel-size text-ui-auto-complete-panel shadow-ui-auto-complete-panel"
        (mousedown)="$event.preventDefault()"
      >
        @if (headerTemplate(); as headerTpl) {
          <ng-container [ngTemplateOutlet]="headerTpl" />
        }
        <ul role="listbox" data-smz-part="list" class="p-ui-auto-complete-list">
          @for (item of suggestions(); track $index; let index = $index) {
            <li
              role="option"
              data-smz-part="option"
              class="cursor-pointer rounded-ui-auto-complete-option px-ui-auto-complete-option-x py-ui-auto-complete-option-y"
              [class]="activeIndex() === index ? 'bg-ui-auto-complete-option-hover' : ''"
              [attr.aria-selected]="activeIndex() === index"
              (mouseenter)="activeIndex.set(index)"
              (click)="select(item, $event)"
            >
              @if (itemTemplate(); as itemTpl) {
                <ng-container [ngTemplateOutlet]="itemTpl" [ngTemplateOutletContext]="{ $implicit: item, index: index }" />
              }
              @else {
                {{ labelOf(item) }}
              }
            </li>
          }
          @empty {
            <li data-smz-part="empty" class="px-ui-auto-complete-option-x py-ui-auto-complete-option-y text-ui-auto-complete-empty">{{ emptyMessage() }}</li>
          }
        </ul>
      </div>
    </ng-template>
  `,
})
export class SmzAutoCompleteComponent extends SmzValueAccessor<any> implements OnDestroy {
  public readonly suggestions = input<readonly any[] | null | undefined>([]);
  public readonly field = input<string | null | undefined>(null);
  public readonly dropdown = input(false, { transform: booleanAttribute });
  public readonly emptyMessage = input<string | null | undefined>('');
  public readonly minLength = input(1);
  public readonly delay = input(300);
  public readonly forceSelection = input(false, { transform: booleanAttribute });
  public readonly showClear = input(false, { transform: booleanAttribute });
  public readonly placeholder = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceito por compatibilidade com o `p-autocomplete`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);

  public readonly completeMethod = output<SmzAutoCompleteCompleteEvent>();
  public readonly selectedItem = output<SmzAutoCompleteSelectEvent>();
  public readonly cleared = output<void>();
  public readonly blurred = output<Event>();
  public readonly focused = output<void>();

  protected readonly open = signal(false);
  protected readonly activeIndex = signal(-1);
  private readonly typed = signal<string | null>(null);
  private searching = false;
  private timer?: ReturnType<typeof setTimeout>;

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly text = computed(() => {
    const typed = this.typed();
    if (typed !== null) return typed;
    const value = this.current();
    return value === null || value === undefined ? '' : this.labelOf(value);
  });

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly anchorRef = viewChild.required<ElementRef<HTMLElement>>('anchor');
  private readonly fieldRef = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly anchored = new SmzAnchoredPanel(this.overlay, this.viewContainer);

  constructor() {
    super();
    // Quando o consumidor entrega novas sugestoes depois de uma busca, mostra o painel.
    effect(() => {
      const list = this.suggestions() ?? [];
      if (!this.searching) return;
      this.searching = false;
      this.activeIndex.set(list.length > 0 ? 0 : -1);
      if (list.length > 0 || this.emptyMessage()) this.openPanel();
      else this.closePanel();
    });
  }

  public override writeValue(value: any): void {
    super.writeValue(value);
    this.typed.set(null);
  }

  public ngOnDestroy(): void {
    clearTimeout(this.timer);
    this.anchored.close();
  }

  protected labelOf(item: any): string {
    return optionLabel(item, { optionLabel: this.field() });
  }

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.typed.set(value);
    this.commit(value === '' ? null : value);
    this.scheduleSearch(value, event);
  }

  protected onBlur(event: Event): void {
    if (this.forceSelection() && this.typed() !== null) {
      this.commit(null);
      this.typed.set(null);
    }
    this.closePanel();
    this.touch();
    this.blurred.emit(event);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const list = this.suggestions() ?? [];
    switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      if (!this.open()) this.triggerSearch(this.text(), event);
      else this.activeIndex.set(Math.min(list.length - 1, this.activeIndex() + 1));
      break;
    case 'ArrowUp':
      event.preventDefault();
      this.activeIndex.set(Math.max(0, this.activeIndex() - 1));
      break;
    case 'Enter':
      if (this.open() && list[this.activeIndex()] !== undefined) {
        event.preventDefault();
        this.select(list[this.activeIndex()], event);
      }
      break;
    case 'Escape':
    case 'Tab':
      this.closePanel();
      break;
    default:
      break;
    }
  }

  protected select(item: any, event: Event): void {
    this.commit(item);
    this.typed.set(null);
    this.closePanel();
    this.selectedItem.emit({ originalEvent: event, value: item });
    this.fieldRef().nativeElement.focus();
  }

  protected clear(): void {
    this.commit(null);
    this.typed.set('');
    this.closePanel();
    this.cleared.emit();
    this.fieldRef().nativeElement.focus();
  }

  protected toggleDropdown(): void {
    if (this.open()) {
      this.closePanel();
      return;
    }
    this.fieldRef().nativeElement.focus();
    this.triggerSearch('', new Event('click'));
  }

  private scheduleSearch(query: string, event: Event): void {
    clearTimeout(this.timer);
    if (query.length < this.minLength()) {
      this.closePanel();
      return;
    }
    this.timer = setTimeout(() => this.triggerSearch(query, event), this.delay());
  }

  private triggerSearch(query: string, event: Event): void {
    this.searching = true;
    this.completeMethod.emit({ originalEvent: event, query });
  }

  private openPanel(): void {
    if (!this.open()) {
      this.anchored.open(this.anchorRef().nativeElement, this.panel(), {
        matchWidth: true,
        offsetClass: 'my-ui-auto-complete-panel-offset',
        onDismiss: () => this.open.set(false),
      });
      this.open.set(true);
    }
    else {
      this.anchored.updatePosition();
    }
  }

  private closePanel(): void {
    if (!this.open()) return;
    this.anchored.close();
    this.open.set(false);
  }
}
