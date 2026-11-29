/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/explicit-module-boundary-types */
import { CdkDrag, CdkDropList, CdkDropListGroup, CdkDragDrop } from '@angular/cdk/drag-drop';
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, contentChildren, input, output, signal } from '@angular/core';
import { SmzObjectUtils } from '../core/object-utils';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';

export interface SmzPickListMoveEvent {
  items: any[];
}

type Side = 'source' | 'target';

/**
 * Duas listas de transferencia de itens. Substitui o `p-picklist` do PrimeNG.
 * `source` e `target` sao arrays do consumidor: o componente os altera in-place e emite o que foi movido.
 * Template `item` (via `smzTemplate`) recebe o item como `$implicit`.
 */
@Component({
  selector: 'ui-pick-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, NgTemplateOutlet],
  host: { class: 'block font-ui text-ui-pick-list-size text-ui-pick-list' },
  template: `
    <div data-smz-part="root" class="flex flex-wrap items-stretch gap-ui-pick-list" cdkDropListGroup [class]="responsive() ? 'flex-col md:flex-row' : 'flex-row'">
      <div data-smz-part="list" data-smz-side="source" class="flex min-w-0 flex-1 flex-col rounded-ui-pick-list-list border border-ui-pick-list-list bg-ui-pick-list-list">
        <div data-smz-part="header" class="border-b border-ui-pick-list-header bg-ui-pick-list-header px-ui-pick-list-header-x py-ui-pick-list-header-y font-ui-pick-list-header">{{ sourceHeader() }}</div>
        <div data-smz-part="filter" class="border-b border-ui-pick-list-filter p-ui-pick-list-filter">
          <input class="h-ui-pick-list-filter-field w-full rounded-ui-pick-list-filter-field border border-ui-pick-list-filter-field bg-ui-pick-list-filter-field px-ui-pick-list-filter-field-x text-ui-pick-list-filter-field-size focus:outline-none focus:ring-2 focus:ring-ui-pick-list-filter-field-focus" type="text" [placeholder]="sourceFilterPlaceholder() ?? ''" (input)="sourceQuery.set($any($event.target).value)" />
        </div>
        <ul data-smz-part="items" class="min-h-40 flex-1 overflow-auto p-ui-pick-list-items" cdkDropList [cdkDropListData]="sourceView()" [cdkDropListDisabled]="!dragdrop()" (cdkDropListDropped)="dropped($event, 'source')" [style]="listStyle()" role="listbox" aria-multiselectable="true">
          @for (item of sourceView(); track $index) {
            <li cdkDrag [cdkDragData]="item" role="option" data-smz-part="item" class="cursor-pointer rounded-ui-pick-list-item px-ui-pick-list-item-x py-ui-pick-list-item-y" [class]="rowClass('source', item)" [attr.aria-selected]="isSelected('source', item)" (click)="toggle('source', item)" (dblclick)="moveOne('source', item)">
              @if (itemTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: item }" /> } @else { {{ label(item) }} }
            </li>
          }
        </ul>
      </div>

      <div data-smz-part="controls" class="flex items-center justify-center gap-ui-pick-list-controls" [class]="responsive() ? 'flex-row md:flex-col' : 'flex-col'">
        <button type="button" class="h-8 w-10 cursor-pointer rounded-ui-pick-list-button border border-ui-pick-list-button text-ui-pick-list-button hover:bg-ui-pick-list-button-hover disabled:cursor-not-allowed disabled:opacity-ui-pick-list-button-disabled" aria-label="Mover selecionados para o destino" [disabled]="selectedSource().length === 0" (click)="moveSelected('source')">&rsaquo;</button>
        <button type="button" class="h-8 w-10 cursor-pointer rounded-ui-pick-list-button border border-ui-pick-list-button text-ui-pick-list-button hover:bg-ui-pick-list-button-hover disabled:cursor-not-allowed disabled:opacity-ui-pick-list-button-disabled" aria-label="Mover todos para o destino" [disabled]="source().length === 0" (click)="moveAll('source')">&raquo;</button>
        <button type="button" class="h-8 w-10 cursor-pointer rounded-ui-pick-list-button border border-ui-pick-list-button text-ui-pick-list-button hover:bg-ui-pick-list-button-hover disabled:cursor-not-allowed disabled:opacity-ui-pick-list-button-disabled" aria-label="Mover selecionados para a origem" [disabled]="selectedTarget().length === 0" (click)="moveSelected('target')">&lsaquo;</button>
        <button type="button" class="h-8 w-10 cursor-pointer rounded-ui-pick-list-button border border-ui-pick-list-button text-ui-pick-list-button hover:bg-ui-pick-list-button-hover disabled:cursor-not-allowed disabled:opacity-ui-pick-list-button-disabled" aria-label="Mover todos para a origem" [disabled]="target().length === 0" (click)="moveAll('target')">&laquo;</button>
      </div>

      <div data-smz-part="list" data-smz-side="target" class="flex min-w-0 flex-1 flex-col rounded-ui-pick-list-list border border-ui-pick-list-list bg-ui-pick-list-list">
        <div data-smz-part="header" class="border-b border-ui-pick-list-header bg-ui-pick-list-header px-ui-pick-list-header-x py-ui-pick-list-header-y font-ui-pick-list-header">{{ targetHeader() }}</div>
        <div data-smz-part="filter" class="border-b border-ui-pick-list-filter p-ui-pick-list-filter">
          <input class="h-ui-pick-list-filter-field w-full rounded-ui-pick-list-filter-field border border-ui-pick-list-filter-field bg-ui-pick-list-filter-field px-ui-pick-list-filter-field-x text-ui-pick-list-filter-field-size focus:outline-none focus:ring-2 focus:ring-ui-pick-list-filter-field-focus" type="text" [placeholder]="targetFilterPlaceholder() ?? ''" (input)="targetQuery.set($any($event.target).value)" />
        </div>
        <ul data-smz-part="items" class="min-h-40 flex-1 overflow-auto p-ui-pick-list-items" cdkDropList [cdkDropListData]="targetView()" [cdkDropListDisabled]="!dragdrop()" (cdkDropListDropped)="dropped($event, 'target')" [style]="listStyle()" role="listbox" aria-multiselectable="true">
          @for (item of targetView(); track $index) {
            <li cdkDrag [cdkDragData]="item" role="option" data-smz-part="item" class="cursor-pointer rounded-ui-pick-list-item px-ui-pick-list-item-x py-ui-pick-list-item-y" [class]="rowClass('target', item)" [attr.aria-selected]="isSelected('target', item)" (click)="toggle('target', item)" (dblclick)="moveOne('target', item)">
              @if (itemTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: item }" /> } @else { {{ label(item) }} }
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class SmzPickListComponent {
  public readonly source = input<any[]>([]);
  public readonly target = input<any[]>([]);
  public readonly sourceHeader = input<string | null | undefined>('');
  public readonly targetHeader = input<string | null | undefined>('');
  public readonly sourceFilterPlaceholder = input<string | null | undefined>('');
  public readonly targetFilterPlaceholder = input<string | null | undefined>('');
  public readonly filterBy = input<string | null | undefined>(null);
  public readonly dragdrop = input(false, { transform: booleanAttribute });
  public readonly responsive = input(false, { transform: booleanAttribute });
  public readonly listStyle = input<Record<string, string | number | null> | null | undefined>(null);
  /** Aceitos por compatibilidade com o `p-picklist`; sem efeito (nao ha botoes de reordenacao). */
  public readonly showSourceControls = input(true, { transform: booleanAttribute });
  public readonly showTargetControls = input(true, { transform: booleanAttribute });

  public readonly movedToTarget = output<SmzPickListMoveEvent>();
  public readonly movedToSource = output<SmzPickListMoveEvent>();
  public readonly movedAllToTarget = output<SmzPickListMoveEvent>();
  public readonly movedAllToSource = output<SmzPickListMoveEvent>();

  protected readonly sourceQuery = signal('');
  protected readonly targetQuery = signal('');
  /** Incrementado a cada alteracao in-place dos arrays do consumidor. */
  private readonly tick = signal(0);
  private readonly selection = signal<{ source: any[]; target: any[] }>({ source: [], target: [] });

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly itemTemplate = computed(() => smzFindTemplate(this.templates(), 'item'));
  protected readonly selectedSource = computed(() => this.selection().source);
  protected readonly selectedTarget = computed(() => this.selection().target);

  protected readonly sourceView = computed(() => (this.tick(), this.filtered(this.source(), this.sourceQuery())));
  protected readonly targetView = computed(() => (this.tick(), this.filtered(this.target(), this.targetQuery())));

  protected label(item: any): string {
    const field = this.filterBy();
    const value = field ? SmzObjectUtils.resolveFieldData(item, field) : item;
    return value === null || value === undefined ? '' : String(value);
  }

  protected isSelected(side: Side, item: any): boolean {
    return this.selection()[side].includes(item);
  }

  protected rowClass(side: Side, item: any): string {
    return this.isSelected(side, item) ? 'bg-ui-pick-list-item-selected text-ui-pick-list-item-selected' : 'hover:bg-ui-pick-list-item-hover';
  }

  protected toggle(side: Side, item: any): void {
    const current = this.selection()[side];
    const next = current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item];
    this.selection.update((state) => ({ ...state, [side]: next }));
  }

  protected moveOne(side: Side, item: any): void {
    this.transfer(side, [item], false);
  }

  protected moveSelected(side: Side): void {
    this.transfer(side, [...this.selection()[side]], false);
  }

  protected moveAll(side: Side): void {
    this.transfer(side, [...(side === 'source' ? this.source() : this.target())], true);
  }

  protected dropped(event: CdkDragDrop<any[]>, side: Side): void {
    const from: Side = event.previousContainer === event.container ? side : side === 'source' ? 'target' : 'source';
    if (event.previousContainer === event.container) return;
    this.transfer(from, [event.item.data], false);
  }

  private transfer(from: Side, items: any[], all: boolean): void {
    if (items.length === 0) return;
    const origin = from === 'source' ? this.source() : this.target();
    const destination = from === 'source' ? this.target() : this.source();

    for (const item of items) {
      const index = origin.indexOf(item);
      if (index >= 0) origin.splice(index, 1);
      destination.push(item);
    }

    this.selection.update((state) => ({ ...state, [from]: [] }));
    this.tick.update((value) => value + 1);

    const payload = { items };
    if (from === 'source') (all ? this.movedAllToTarget : this.movedToTarget).emit(payload);
    else (all ? this.movedAllToSource : this.movedToSource).emit(payload);
  }

  private filtered(items: any[], query: string): any[] {
    const text = query.trim().toLocaleLowerCase();
    if (!text) return [...items];
    return items.filter((item) => this.label(item).toLocaleLowerCase().includes(text));
  }
}
