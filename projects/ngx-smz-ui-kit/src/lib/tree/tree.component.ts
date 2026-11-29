/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/typedef, no-underscore-dangle */
import { NgClass, NgStyle, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { ElementRef } from '@angular/core';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzMenuListComponent } from '../menu/menu.component';
import { SmzUiTreeNode } from '../types/tree-node';

export type SmzTreeSelectionMode = 'single' | 'multiple' | 'checkbox' | null;

export interface SmzTreeNodeEvent {
  originalEvent: Event;
  node: SmzUiTreeNode;
}

export interface SmzTreeDropEvent {
  originalEvent: Event;
  dragNode: SmzUiTreeNode;
  dropNode: SmzUiTreeNode | null;
  /** Posicao (base 0) de `dropNode` na sua lista; `undefined` ao soltar fora de qualquer no. */
  index?: number;
  /** Com `validateDrop`, o consumidor chama `accept()` para efetivar a movimentacao. */
  accept?: () => void;
}

interface TreeRow {
  node: SmzUiTreeNode;
  level: number;
  siblings: SmzUiTreeNode[];
  index: number;
  parent: SmzUiTreeNode | null;
}

type DropPosition = -1 | 0 | 1;

/**
 * Arvore de nos com selecao, expansao, filtro e arrastar e soltar. Substitui o `p-tree` do PrimeNG.
 * Templates por tipo de no: `<ng-template smzTemplate="tipo" let-node>` (o tipo e `node.type`; `default` vale para os demais).
 * Tambem aceita `header`, `footer` e `empty`.
 *
 * <ui-tree [value]="nos" selectionMode="single" [(selection)]="selecionado" />
 */
@Component({
  selector: 'ui-tree',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle, NgTemplateOutlet],
  // Com `scrollHeight="flex"`, o host ocupa a altura do contêiner e a lista rola por dentro (o antigo `scrollHeight="flex"` do PrimeNG).
  host: {
    class: 'relative block font-ui text-ui-tree-size text-ui-tree',
    '[class.h-full]': 'isFlex()',
    '[class.min-h-0]': 'isFlex()',
  },
  template: `
    <div data-smz-part="root" class="relative rounded-ui-tree border border-ui-tree bg-ui-tree p-ui-tree" [class]="scrollHeight() === 'flex' ? 'flex h-full flex-col' : ''" [ngClass]="styleClass()" [ngStyle]="style()">
      @if (loading()) {
        <div data-smz-part="loading" class="absolute inset-0 z-10 flex items-center justify-center rounded-ui-tree bg-ui-tree-loading" aria-hidden="true">
          <i [class]="loadingIcon() + ' animate-spin text-ui-tree-loading-icon-size'"></i>
        </div>
      }
      @if (headerTemplate(); as headerTpl) {
        <div data-smz-part="header" class="mb-ui-tree-header"><ng-container [ngTemplateOutlet]="headerTpl" /></div>
      }
      @if (filter()) {
        <div data-smz-part="filter" class="mb-ui-tree-filter">
          <input type="text" class="h-ui-tree-filter-field w-full rounded-ui-tree-filter-field border border-ui-tree-filter-field bg-ui-tree-filter-field px-ui-tree-filter-field-x text-ui-tree-filter-field-size focus:outline-none focus:ring-2 focus:ring-ui-tree-filter-field-focus" [placeholder]="filterPlaceholder() ?? ''" (input)="_filter($any($event.target).value)" />
        </div>
      }
      <ul role="tree" data-smz-part="list" class="min-h-0 flex-1 overflow-auto" [style.max-height]="scrollHeight() && scrollHeight() !== 'flex' ? scrollHeight() : null" (dragover)="onRootDragOver($event)" (drop)="onRootDrop($event)">
        @for (row of rows(); track row.node) {
          <li
            role="treeitem"
            class="list-none"
            [attr.aria-level]="row.level + 1"
            [attr.aria-expanded]="isLeaf(row.node) ? null : !!row.node.expanded"
            [attr.aria-selected]="selectionMode() ? isSelected(row.node) : null"
          >
            <div
              data-smz-part="node"
              class="group relative flex items-center gap-ui-tree-node rounded-ui-tree-node py-ui-tree-node-y pr-ui-tree-node-x outline-none transition-colors duration-ui-tree-node focus-visible:ring-2 focus-visible:ring-ui-tree-node-focus"
              [class]="rowClasses(row)"
              [style.padding-left.rem]="0.25 + row.level * 1.25"
              tabindex="0"
              [attr.draggable]="isDraggable(row.node) ? 'true' : null"
              (click)="onNodeClick($event, row.node)"
              (dblclick)="nodeDblClick.emit({ originalEvent: $event, node: row.node })"
              (contextmenu)="onContextMenu($event, row.node)"
              (keydown)="onKeydown($event, row)"
              (dragstart)="onDragStart($event, row)"
              (dragend)="onDragEnd()"
              (dragover)="onDragOver($event, row)"
              (dragleave)="onDragLeave()"
              (drop)="onDrop($event, row)"
            >
              @if (dropHover()?.key === row.node && dropHover()?.position === -1) {
                <span data-smz-part="drop-indicator" class="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-ui-tree-drop-indicator"></span>
              }
              @if (dropHover()?.key === row.node && dropHover()?.position === 1) {
                <span data-smz-part="drop-indicator" class="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-ui-tree-drop-indicator"></span>
              }
              <button
                type="button"
                tabindex="-1"
                data-smz-part="toggler"
                class="inline-flex h-ui-tree-toggler-size w-ui-tree-toggler-size shrink-0 items-center justify-center rounded-ui-tree-toggler text-ui-tree-toggler hover:bg-ui-tree-toggler-hover"
                [class.invisible]="isLeaf(row.node)"
                [attr.aria-label]="row.node.expanded ? 'Recolher' : 'Expandir'"
                (click)="toggle($event, row.node)"
              >
                <svg viewBox="0 0 16 16" class="h-3.5 w-3.5 transition-transform duration-ui-tree-toggler" [class.rotate-90]="row.node.expanded" fill="none" aria-hidden="true">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              @if (selectionMode() === 'checkbox') {
                <span
                  data-smz-part="checkbox"
                  class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-ui-tree-checkbox border"
                  [class]="isSelected(row.node)
                    ? 'border-ui-tree-checkbox-checked bg-ui-tree-checkbox-checked text-ui-tree-checkbox-checked'
                    : row.node.partialSelected
                      ? 'border-ui-tree-checkbox-partial bg-ui-tree-checkbox-partial text-ui-tree-checkbox-partial'
                      : 'border-ui-tree-checkbox bg-ui-tree-checkbox text-transparent'"
                >
                  <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true">
                    @if (row.node.partialSelected && !isSelected(row.node)) {
                      <path d="M4 8h8" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" />
                    }
                    @else {
                      <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
                    }
                  </svg>
                </span>
              }
              @if (iconOf(row.node); as icon) {
                <i [class]="icon" aria-hidden="true"></i>
              }
              <div class="min-w-0 flex-1" [ngClass]="row.node.styleClass">
                @if (templateFor(row.node); as tpl) {
                  <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: row.node }" />
                }
                @else {
                  <span class="truncate">{{ row.node.label }}</span>
                }
              </div>
            </div>
          </li>
        }
        @empty {
          @if (emptyTemplate(); as emptyTpl) {
            <li class="list-none"><ng-container [ngTemplateOutlet]="emptyTpl" /></li>
          }
          @else if (emptyMessage()) {
            <li data-smz-part="empty" class="list-none px-ui-tree-node-x py-ui-tree-node-y text-ui-tree-empty">{{ emptyMessage() }}</li>
          }
        }
      </ul>
      @if (footerTemplate(); as footerTpl) {
        <div data-smz-part="footer" class="mt-ui-tree-footer"><ng-container [ngTemplateOutlet]="footerTpl" /></div>
      }
    </div>
  `,
})
export class SmzUiTreeComponent {
  public readonly value = input<SmzUiTreeNode[] | null | undefined>([]);
  public readonly selectionMode = input<SmzTreeSelectionMode | string | null | undefined>(null);
  public readonly selection = model<any>(null);
  public readonly metaKeySelection = input(false, { transform: booleanAttribute });
  public readonly propagateSelectionUp = input(true, { transform: booleanAttribute });
  public readonly propagateSelectionDown = input(true, { transform: booleanAttribute });
  public readonly loading = input(false, { transform: booleanAttribute });
  public readonly loadingIcon = input<string>('fa-solid fa-spinner');
  public readonly filter = input(false, { transform: booleanAttribute });
  public readonly filterMode = input<'lenient' | 'strict' | string>('lenient');
  public readonly filterPlaceholder = input<string | null | undefined>('');
  public readonly filterBy = input<string>('label');
  public readonly emptyMessage = input<string | null | undefined>('');
  public readonly draggableNodes = input(false, { transform: booleanAttribute });
  public readonly droppableNodes = input(false, { transform: booleanAttribute });
  public readonly validateDrop = input(false, { transform: booleanAttribute });
  public readonly scrollHeight = input<string | null | undefined>(null);
  /** `scrollHeight="flex"`: a árvore ocupa a altura do contêiner e a lista rola por dentro. */
  protected readonly isFlex = computed(() => this.scrollHeight() === 'flex');
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  /** Menu de contexto exibido no clique direito de um no (o consumidor atualiza o modelo em `nodeContextMenuSelect`). */
  public readonly contextMenu = input<SmzMenuListComponent | null | undefined>(null);
  /** Templates fornecidos por outro componente (ex.: `ui-tree-select`), usados no lugar dos filhos de conteudo. */
  public readonly templateOverride = input<readonly SmzTemplateDirective[] | null | undefined>(null);
  /** Aceitos por compatibilidade com o `p-tree`; sem efeito. */
  public readonly layout = input<string | null | undefined>('vertical');
  public readonly virtualScroll = input(false, { transform: booleanAttribute });

  public readonly nodeSelect = output<SmzTreeNodeEvent>();
  public readonly nodeUnselect = output<SmzTreeNodeEvent>();
  public readonly nodeExpand = output<SmzTreeNodeEvent>();
  public readonly nodeCollapse = output<SmzTreeNodeEvent>();
  public readonly nodeContextMenuSelect = output<SmzTreeNodeEvent>();
  public readonly nodeDblClick = output<SmzTreeNodeEvent>();
  public readonly nodeDrop = output<SmzTreeDropEvent>();
  public readonly filtered = output<{ filter: string; filteredValue: SmzUiTreeNode[] }>();

  /** Elemento hospedeiro (compatibilidade com `Tree.el` do PrimeNG). */
  public readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Incrementado a cada mutacao in-place (expansao, selecao propagada, drop) para recalcular as linhas. */
  private readonly tick = signal(0);
  private readonly query = signal('');
  protected readonly dropHover = signal<{ key: SmzUiTreeNode; position: DropPosition } | null>(null);
  private dragged: TreeRow | null = null;

  private readonly templates = contentChildren(SmzTemplateDirective);
  private readonly allTemplates = computed(() => this.templateOverride() ?? this.templates());
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.allTemplates(), 'header'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.allTemplates(), 'footer'));
  protected readonly emptyTemplate = computed(() => smzFindTemplate(this.allTemplates(), 'empty'));

  protected readonly rows = computed<TreeRow[]>(() => {
    this.tick();
    const text = this.query().trim().toLocaleLowerCase();
    const matches = text ? this.matchingNodes(this.value() ?? [], text) : null;
    const rows: TreeRow[] = [];

    const lenient = this.filterMode() !== 'strict';
    const walk = (nodes: SmzUiTreeNode[], level: number, parent: SmzUiTreeNode | null, forceShow: boolean): void => {
      nodes.forEach((node, index) => {
        node.parent = parent ?? undefined;
        const kind = matches?.get(node);
        if (matches && !forceShow && !kind) return;

        rows.push({ node, level, siblings: nodes, index, parent });
        if (!node.children?.length) return;

        // Com filtro, abre os nos que levam as combinacoes; sem filtro, respeita `expanded`.
        const open = matches ? true : node.expanded;
        if (open) walk(node.children, level + 1, node, forceShow || (lenient && kind === 'self'));
      });
    };
    walk(this.value() ?? [], 0, null, false);
    return rows;
  });

  /** Filtra os nos por texto no campo `filterBy` (modo `lenient` mantem os filhos de um no que combina). */
  public _filter(value: string): void {
    this.query.set(value ?? '');
    const filteredValue = (this.rows() ?? []).map((row) => row.node);
    this.filtered.emit({ filter: value, filteredValue });
  }

  protected isLeaf(node: SmzUiTreeNode): boolean {
    return node.leaf === false ? false : !(node.children && node.children.length > 0);
  }

  protected iconOf(node: SmzUiTreeNode): string | null {
    if (node.expanded && node.children?.length && node.expandedIcon) return node.expandedIcon;
    if (!node.expanded && node.children?.length && node.collapsedIcon) return node.collapsedIcon;
    return node.icon ?? null;
  }

  protected templateFor(node: SmzUiTreeNode): TemplateRef<unknown> | undefined {
    const templates = this.allTemplates();
    return smzFindTemplate(templates, node.type ?? 'default') ?? smzFindTemplate(templates, 'default');
  }

  protected isSelected(node: SmzUiTreeNode): boolean {
    this.tick();
    return this.indexInSelection(node) >= 0;
  }

  protected isDraggable(node: SmzUiTreeNode): boolean {
    return this.draggableNodes() && node.draggable !== false;
  }

  protected rowClasses(row: TreeRow): string {
    const selected = this.isSelected(row.node) && this.selectionMode() !== 'checkbox';
    const hover = this.dropHover();
    const dropTarget = hover?.key === row.node && hover.position === 0;
    return [
      this.selectionMode() ? 'cursor-pointer' : '',
      selected ? 'bg-ui-tree-node-selected text-ui-tree-node-selected' : 'hover:bg-ui-tree-node-hover',
      dropTarget ? 'ring-2 ring-ui-tree-node-drop' : '',
    ].join(' ');
  }

  protected toggle(event: Event, node: SmzUiTreeNode): void {
    event.stopPropagation();
    if (node.expanded) this.collapse(event, node);
    else this.expand(event, node);
  }

  private expand(event: Event, node: SmzUiTreeNode): void {
    node.expanded = true;
    this.tick.update((value) => value + 1);
    this.nodeExpand.emit({ originalEvent: event, node });
  }

  private collapse(event: Event, node: SmzUiTreeNode): void {
    node.expanded = false;
    this.tick.update((value) => value + 1);
    this.nodeCollapse.emit({ originalEvent: event, node });
  }

  protected onNodeClick(event: Event, node: SmzUiTreeNode): void {
    const mode = this.selectionMode();
    if (!mode || node.selectable === false) return;

    const index = this.indexInSelection(node);
    const selected = index >= 0;

    if (mode === 'checkbox') {
      if (selected) {
        if (this.propagateSelectionDown()) this.propagateDown(node, false);
        else this.setSelection(this.listSelection().filter((_, i) => i !== index));
        if (this.propagateSelectionUp() && node.parent) this.propagateUp(node.parent, false);
        this.nodeUnselect.emit({ originalEvent: event, node });
      }
      else {
        if (this.propagateSelectionDown()) this.propagateDown(node, true);
        else this.setSelection([...this.listSelection(), node]);
        if (this.propagateSelectionUp() && node.parent) this.propagateUp(node.parent, true);
        this.nodeSelect.emit({ originalEvent: event, node });
      }
    }
    else if (mode === 'single') {
      this.selection.set(selected ? null : node);
      if (selected) this.nodeUnselect.emit({ originalEvent: event, node });
      else this.nodeSelect.emit({ originalEvent: event, node });
    }
    else {
      this.setSelection(selected ? this.listSelection().filter((_, i) => i !== index) : [...this.listSelection(), node]);
      if (selected) this.nodeUnselect.emit({ originalEvent: event, node });
      else this.nodeSelect.emit({ originalEvent: event, node });
    }
    this.tick.update((value) => value + 1);
  }

  protected onContextMenu(event: MouseEvent, node: SmzUiTreeNode): void {
    const menu = this.contextMenu();
    if (!menu) return;
    event.preventDefault();
    this.nodeContextMenuSelect.emit({ originalEvent: event, node });
    setTimeout(() => menu.showAt(event.clientX, event.clientY), 0);
  }

  protected onKeydown(event: KeyboardEvent, row: TreeRow): void {
    const node = row.node;
    switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault();
      this.onNodeClick(event, node);
      break;
    case 'ArrowRight':
      event.preventDefault();
      if (!this.isLeaf(node) && !node.expanded) this.expand(event, node);
      break;
    case 'ArrowLeft':
      event.preventDefault();
      if (!this.isLeaf(node) && node.expanded) this.collapse(event, node);
      break;
    case 'ArrowDown':
    case 'ArrowUp': {
      event.preventDefault();
      const rows = Array.from(this.el.nativeElement.querySelectorAll<HTMLElement>('[role="treeitem"] > div'));
      const current = rows.indexOf(event.currentTarget as HTMLElement);
      rows[current + (event.key === 'ArrowDown' ? 1 : -1)]?.focus();
      break;
    }
    default:
      break;
    }
  }

  // ----- selecao -----

  private listSelection(): any[] {
    const current = this.selection();
    return Array.isArray(current) ? current : current ? [current] : [];
  }

  private setSelection(list: any[]): void {
    this.selection.set(list);
  }

  private indexInSelection(node: SmzUiTreeNode): number {
    const current = this.selection();
    if (current === null || current === undefined) return -1;
    if (Array.isArray(current)) return current.findIndex((entry) => this.sameNode(entry, node));
    return this.sameNode(current, node) ? 0 : -1;
  }

  private sameNode(first: any, second: any): boolean {
    if (first === second) return true;
    return !!first && !!second && first.key !== undefined && first.key !== null && first.key === second.key;
  }

  private propagateDown(node: SmzUiTreeNode, select: boolean): void {
    const index = this.indexInSelection(node);
    if (select && index === -1) this.setSelection([...this.listSelection(), node]);
    else if (!select && index > -1) this.setSelection(this.listSelection().filter((_, i) => i !== index));
    node.partialSelected = false;
    for (const child of node.children ?? []) this.propagateDown(child, select);
  }

  private propagateUp(node: SmzUiTreeNode, select: boolean): void {
    if (node.children?.length) {
      let selectedCount = 0;
      let childPartial = false;
      for (const child of node.children) {
        if (this.indexInSelection(child) >= 0) selectedCount++;
        else if (child.partialSelected) childPartial = true;
      }

      if (select && selectedCount === node.children.length) {
        if (this.indexInSelection(node) === -1) this.setSelection([...this.listSelection(), node]);
        node.partialSelected = false;
      }
      else {
        if (!select) {
          const index = this.indexInSelection(node);
          if (index >= 0) this.setSelection(this.listSelection().filter((_, i) => i !== index));
        }
        node.partialSelected = childPartial || (selectedCount > 0 && selectedCount !== node.children.length);
      }
    }
    if (node.parent) this.propagateUp(node.parent, select);
  }

  // ----- filtro -----

  /** Mapa no -> motivo (`self` combina; `child` tem descendente que combina). */
  private matchingNodes(nodes: SmzUiTreeNode[], text: string): Map<SmzUiTreeNode, 'self' | 'child'> {
    const result = new Map<SmzUiTreeNode, 'self' | 'child'>();
    const visit = (node: SmzUiTreeNode): boolean => {
      const own = String(node[this.filterBy()] ?? '').toLocaleLowerCase().includes(text);
      let childMatch = false;
      for (const child of node.children ?? []) childMatch = visit(child) || childMatch;
      if (own) result.set(node, 'self');
      else if (childMatch) result.set(node, 'child');
      return own || childMatch;
    };
    nodes.forEach(visit);
    return result;
  }

  // ----- arrastar e soltar -----

  protected onDragStart(event: DragEvent, row: TreeRow): void {
    if (!this.isDraggable(row.node)) {
      event.preventDefault();
      return;
    }
    event.dataTransfer?.setData('text', 'data');
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'all';
    this.dragged = row;
  }

  protected onDragEnd(): void {
    this.dragged = null;
    this.dropHover.set(null);
  }

  private allowDrop(target: SmzUiTreeNode | null): boolean {
    const drag = this.dragged?.node;
    if (!drag) return false;
    if (!target) return true;
    if (drag === target) return false;
    let parent = target.parent;
    while (parent) {
      if (parent === drag) return false;
      parent = parent.parent;
    }
    return true;
  }

  private positionOf(event: DragEvent, element: HTMLElement): DropPosition {
    const rect = element.getBoundingClientRect();
    const y = event.clientY - rect.top;
    if (y < rect.height * 0.25) return -1;
    if (y > rect.height * 0.75) return 1;
    return 0;
  }

  protected onDragOver(event: DragEvent, row: TreeRow): void {
    if (!this.droppableNodes()) return;
    event.preventDefault();
    event.stopPropagation();

    if (!this.allowDrop(row.node)) {
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
      this.dropHover.set(null);
      return;
    }
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    let position = this.positionOf(event, event.currentTarget as HTMLElement);
    if (position === 0 && row.node.droppable === false) position = 1;
    this.dropHover.set({ key: row.node, position });
  }

  protected onDragLeave(): void {
    this.dropHover.set(null);
  }

  protected onDrop(event: DragEvent, row: TreeRow): void {
    if (!this.droppableNodes() || !this.dragged) return;
    event.preventDefault();
    event.stopPropagation();

    const hover = this.dropHover();
    const position = hover?.key === row.node ? hover.position : this.positionOf(event, event.currentTarget as HTMLElement);
    this.dropHover.set(null);
    if (!this.allowDrop(row.node) || (position === 0 && row.node.droppable === false)) return;

    const drag = this.dragged;
    const apply = (): void => {
      const dragIndex = drag.siblings.indexOf(drag.node);
      const subNodes = row.parent ? (row.parent.children ??= []) : (this.value() ?? []);
      const target = row.siblings === subNodes ? row.index : subNodes.indexOf(row.node);
      const dropIndex = drag.siblings === subNodes ? (dragIndex > target ? target : target - 1) : target;
      drag.siblings.splice(dragIndex, 1);

      if (position < 0) {
        subNodes.splice(dropIndex, 0, drag.node);
        drag.node.parent = row.parent ?? undefined;
      }
      else if (position > 0) {
        subNodes.splice(dropIndex + 1, 0, drag.node);
        drag.node.parent = row.parent ?? undefined;
      }
      else {
        row.node.children = row.node.children ?? [];
        row.node.children.push(drag.node);
        drag.node.parent = row.node;
      }
      this.dragged = null;
      this.tick.update((value) => value + 1);
    };

    if (this.validateDrop()) {
      this.nodeDrop.emit({ originalEvent: event, dragNode: drag.node, dropNode: row.node, index: row.index, accept: apply });
    }
    else {
      apply();
      this.nodeDrop.emit({ originalEvent: event, dragNode: drag.node, dropNode: row.node, index: row.index });
    }
  }

  protected onRootDragOver(event: DragEvent): void {
    if (this.droppableNodes() && this.dragged && (event.target as HTMLElement).tagName === 'UL') event.preventDefault();
  }

  protected onRootDrop(event: DragEvent): void {
    if (!this.droppableNodes() || !this.dragged || (event.target as HTMLElement).tagName !== 'UL') return;
    event.preventDefault();
    const drag = this.dragged;
    const roots = this.value() ?? [];
    const apply = (): void => {
      drag.siblings.splice(drag.siblings.indexOf(drag.node), 1);
      roots.push(drag.node);
      drag.node.parent = undefined;
      this.dragged = null;
      this.tick.update((value) => value + 1);
    };
    if (this.validateDrop()) this.nodeDrop.emit({ originalEvent: event, dragNode: drag.node, dropNode: null, index: drag.index, accept: apply });
    else {
      apply();
      this.nodeDrop.emit({ originalEvent: event, dragNode: drag.node, dropNode: null, index: drag.index });
    }
  }
}
