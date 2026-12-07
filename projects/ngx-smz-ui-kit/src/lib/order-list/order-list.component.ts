/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { SmzObjectUtils } from '../core/object-utils';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzOrderListMoveAction, smzOrderListKeyCommand, smzOrderListMoveIndex, smzOrderListMoveSelected, smzOrderListRemap, smzOrderListSelectedIndexes } from './order-list.utils';

export * from './order-list.utils';

/** Payload de `(reorder)`: a lista na ordem nova e os itens que mudaram de posição por ação do usuário. */
export interface SmzOrderListReorderEvent<T = any> {
  value: T[];
  items: T[];
}

export type SmzOrderListSelectionMode = 'single' | 'multiple';

/**
 * Lista reordenável por botões, teclado e (opcional) arrastar e soltar. Substitui o `p-orderList` do PrimeNG.
 *
 * Como o `p-orderList`, reordena o array recebido em `value` no lugar; também emite uma cópia na ordem nova em
 * `(valueChange)` (para `[(value)]`) e em `(reorder)`.
 *
 * Templates (via `smzTemplate`): `item` (`let-item`, `let-index="index"`) e `header`.
 * Teclado: setas, Home e End movem o foco; Espaço/Enter seleciona; Alt+setas move a seleção um passo e
 * Alt+Home/End leva ao topo ou ao fim.
 */
@Component({
  selector: 'ui-order-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDropList, CdkDrag, NgTemplateOutlet],
  host: {
    class: 'block font-ui text-ui-order-list-size text-ui-order-list',
    '[class.opacity-ui-order-list-disabled]': 'disabled()',
    '[attr.data-state]': 'disabled() ? \'disabled\' : null',
  },
  template: `
    <div data-smz-part="root" class="flex flex-row items-stretch gap-ui-order-list">
      @if (showControls()) {
        <div data-smz-part="controls" class="flex flex-col items-center justify-center gap-ui-order-list-controls">
          @for (control of controls; track control.action) {
            <button
              type="button"
              data-smz-part="button"
              [attr.data-smz-action]="control.action"
              class="inline-flex h-ui-order-list-button w-ui-order-list-button cursor-pointer items-center justify-center rounded-ui-order-list-button border border-ui-order-list-button text-ui-order-list-button hover:bg-ui-order-list-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-order-list-button-focus disabled:cursor-not-allowed disabled:opacity-ui-order-list-button-disabled"
              [attr.aria-label]="control.label"
              [disabled]="disabled() || selectionCount() === 0"
              (click)="move(control.action)"
            >
              <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                <path [attr.d]="control.path" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          }
        </div>
      }

      <div data-smz-part="list" class="flex min-w-0 flex-1 flex-col rounded-ui-order-list-list border border-ui-order-list-list bg-ui-order-list-list">
        @if (headerTemplate() || header()) {
          <div data-smz-part="header" class="border-b border-ui-order-list-header bg-ui-order-list-header px-ui-order-list-header-x py-ui-order-list-header-y font-ui-order-list-header">
            @if (headerTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ header() }} }
          </div>
        }
        <ul
          data-smz-part="items"
          class="min-h-40 flex-1 overflow-auto p-ui-order-list-items"
          role="listbox"
          cdkDropList
          cdkDropListLockAxis="y"
          [cdkDropListData]="view()"
          [cdkDropListDisabled]="!dragdrop() || disabled()"
          (cdkDropListDropped)="dropped($event)"
          [style]="listStyle()"
          [attr.aria-multiselectable]="selectionMode() === 'multiple'"
          [attr.aria-label]="header() || null"
          [attr.aria-disabled]="disabled() || null"
          (keydown)="onKeydown($event)"
        >
          @for (item of view(); track trackKey(item, $index); let index = $index) {
            <li
              cdkDrag
              cdkDragPreviewContainer="parent"
              [cdkDragData]="item"
              role="option"
              data-smz-part="item"
              class="cursor-pointer rounded-ui-order-list-item px-ui-order-list-item-x py-ui-order-list-item-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-order-list-item-focus"
              [class]="isSelectedAt(index) ? 'bg-ui-order-list-item-selected text-ui-order-list-item-selected' : disabled() ? '' : 'hover:bg-ui-order-list-item-hover'"
              [attr.data-index]="index"
              [attr.aria-selected]="isSelectedAt(index)"
              [attr.tabindex]="!disabled() && index === focusableIndex() ? 0 : -1"
              (click)="onItemClick(index)"
            >
              @if (itemTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: item, index: index }" /> } @else { {{ label(item) }} }
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class SmzOrderListComponent<T = any> {
  /** Itens. O array é reordenado no lugar; use `[(value)]` para receber uma cópia a cada mudança. */
  public readonly value = input<T[] | null | undefined>([]);
  /** Cópia da lista na ordem nova (par de `[(value)]`). */
  public readonly valueChange = output<T[]>();
  /** Itens selecionados. */
  public readonly selection = model<T[]>([]);
  public readonly selectionMode = input<SmzOrderListSelectionMode>('multiple');
  public readonly header = input<string | null | undefined>('');
  public readonly dragdrop = input(false, { transform: booleanAttribute });
  public readonly showControls = input(true, { transform: booleanAttribute });
  public readonly disabled = input(false, { transform: booleanAttribute });
  public readonly listStyle = input<Record<string, string | number | null> | null | undefined>(null);
  /** Campo que identifica o item (seleção e `track`). Sem ele, vale a identidade do item. */
  public readonly dataKey = input<string | null | undefined>(null);
  /** Campo exibido quando não há template `item`. Sem ele, o item é exibido como texto. */
  public readonly optionLabel = input<string | null | undefined>(null);

  /** A lista na ordem nova, depois de cada movimento por botão, teclado ou arrastar. */
  public readonly reorder = output<SmzOrderListReorderEvent<T>>();

  protected readonly controls: readonly { action: SmzOrderListMoveAction; label: string; path: string }[] = [
    { action: 'top', label: 'Mover para o topo', path: 'M4 3.5h8M4 10l4-4 4 4' },
    { action: 'up', label: 'Mover para cima', path: 'M4 10l4-4 4 4' },
    { action: 'down', label: 'Mover para baixo', path: 'M4 6l4 4 4-4' },
    { action: 'bottom', label: 'Mover para o fim', path: 'M4 12.5h8M4 6l4 4 4-4' },
  ];

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly templates = contentChildren(SmzTemplateDirective);
  /** Incrementado a cada reordenação no lugar do array do consumidor. */
  private readonly tick = signal(0);

  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly view = computed(() => (this.tick(), [...(this.value() ?? [])]));
  protected readonly selectionCount = computed(() => this.selectedIndexes().length);
  protected readonly activeIndex = signal(0);
  /** Item que entra na ordem do Tab: o ativo, limitado ao tamanho da lista (que pode encolher por fora). */
  protected readonly focusableIndex = computed(() => Math.max(0, Math.min(this.activeIndex(), this.view().length - 1)));

  /** Posições selecionadas, na ordem de `selection`. Sem `dataKey`, guardadas aqui para itens iguais (`['a', 'a']`) não se confundirem. */
  private readonly storedIndexes = signal<number[] | null>(null);
  private readonly selectedIndexes = computed(() => smzOrderListSelectedIndexes(this.view(), this.selection() ?? [], this.equals(), this.storedIndexes()));
  private readonly selectedSet = computed(() => new Set(this.selectedIndexes()));

  /** Move os itens selecionados. Sem efeito com a lista desabilitada ou sem seleção. */
  public move(action: SmzOrderListMoveAction): void {
    this.moveWithOrder(action);
  }

  protected trackKey(item: T, index: number): unknown {
    const key = this.dataKey();

    return key ? SmzObjectUtils.resolveFieldData(item, key) : index;
  }

  protected label(item: T): string {
    const field = this.optionLabel();
    const value: unknown = field ? SmzObjectUtils.resolveFieldData(item, field) : item;

    return value === null || value === undefined ? '' : String(value);
  }

  protected isSelectedAt(index: number): boolean {
    return this.selectedSet().has(index);
  }

  protected onItemClick(index: number): void {
    if (this.disabled()) return;
    this.activeIndex.set(index);
    this.toggle(index);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    // Só as teclas do próprio item: um campo ou botão dentro do template `item` fica com as suas.
    const target = event.target as HTMLElement | null;
    if (!target?.matches?.('li[data-index]')) return;
    const command = smzOrderListKeyCommand(event);
    const items = this.view();
    if (!command || items.length === 0) return;
    event.preventDefault();

    const current = this.indexOf(target) ?? this.focusableIndex();
    if (command.kind === 'toggle') {
      this.toggle(current);
      return;
    }

    if (command.kind === 'focus') {
      const last = items.length - 1;
      const next = { previous: current - 1, next: current + 1, first: 0, last }[command.target];
      this.focusIndex(Math.max(0, Math.min(next, last)));
      return;
    }

    if (this.selectionCount() === 0 && current < items.length) this.select([current]);
    const order = this.moveWithOrder(command.action);
    this.focusIndex(order ? order.indexOf(current) : current);
  }

  protected dropped(event: CdkDragDrop<T[]>): void {
    const items = this.value();
    if (this.disabled() || !items) return;
    const order = items.map((_, index) => index);
    if (!smzOrderListMoveIndex(order, event.previousIndex, event.currentIndex)) return;
    smzOrderListMoveIndex(items, event.previousIndex, event.currentIndex);
    this.storedIndexes.set(smzOrderListRemap(order, this.selectedIndexes()));
    this.activeIndex.set(event.currentIndex);
    this.changed(items, [event.item.data as T]);
  }

  /** Clique ou Espaço: no modo `multiple` alterna o item na seleção; no `single` seleciona só ele (ou limpa). */
  private toggle(index: number): void {
    const selected = this.selectedIndexes();
    const wasSelected = this.selectedSet().has(index);
    if (this.selectionMode() === 'single') this.select(wasSelected ? [] : [index]);
    else this.select(wasSelected ? selected.filter((entry) => entry !== index) : [...selected, index]);
  }

  /** Seleciona por posição e publica os itens em `selection`, na mesma ordem. */
  private select(indexes: number[]): void {
    const items = this.view();
    this.storedIndexes.set(indexes);
    this.selection.set(indexes.map((index) => items[index]));
  }

  /** `move` que devolve a permutação aplicada, para o teclado seguir o item com foco. */
  private moveWithOrder(action: SmzOrderListMoveAction): number[] | null {
    const items = this.value();
    const selected = this.selectedIndexes();
    if (this.disabled() || !items || selected.length === 0) return null;
    const applied = smzOrderListMoveSelected(items, selected, action);
    if (!applied) return null;
    const positions = smzOrderListRemap(applied, selected);
    this.storedIndexes.set(positions);
    this.changed(items, [...positions].sort((a, b) => a - b).map((index) => items[index]));

    return applied;
  }

  private changed(items: T[], moved: T[]): void {
    this.tick.update((value) => value + 1);
    const copy = [...items];
    this.valueChange.emit(copy);
    this.reorder.emit({ value: copy, items: moved });
  }

  private focusIndex(index: number): void {
    this.activeIndex.set(index);
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(`li[data-index="${index}"]`)?.focus(), { injector: this.injector });
  }

  private indexOf(target: EventTarget | null): number | null {
    const element = (target as HTMLElement | null)?.closest?.('li[data-index]');
    const index = element ? Number(element.getAttribute('data-index')) : NaN;

    return Number.isNaN(index) ? null : index;
  }

  /** Comparação pelo `dataKey`; sem ele, `null` (a seleção vale por posição). */
  private readonly equals = computed<((a: T, b: T) => boolean) | null>(() => {
    const key = this.dataKey();

    return key ? (a: T, b: T): boolean => SmzObjectUtils.resolveFieldData(a, key) === SmzObjectUtils.resolveFieldData(b, key) : null;
  });
}
