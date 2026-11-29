/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/explicit-module-boundary-types */
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { SmzFilterService } from '../core/filter.service';
import { SmzObjectUtils } from '../core/object-utils';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';
import { SmzPaginatorComponent } from '../paginator/paginator.component';
import { SmzUiTreeNode } from '../types/tree-node';

/** Linha achatada exposta aos templates (`let-rowNode`). */
export interface SmzTreeTableRowNode<T = any> {
  node: SmzUiTreeNode<T>;
  parent: SmzUiTreeNode<T> | null;
  level: number;
}

export interface SmzTreeTableNodeEvent {
  node: SmzUiTreeNode;
  originalEvent?: Event;
}

export type SmzTreeTableSelectionMode = 'single' | 'multiple' | 'checkbox';

const ROW_BASE = 'border-b border-ui-tree-table-cell transition-colors duration-ui-tree-table-row';

/**
 * Tabela em arvore. Substitui o `p-treeTable` do PrimeNG.
 * Os templates `colgroup`, `header`, `body`, `caption`, `footer`, `emptymessage` e `summary` usam `smzTemplate`;
 * o `body` recebe `let-rowNode let-rowData="rowData" let-columns="columns"`.
 *
 * <ui-tree-table [value]="nodes" [columns]="cols" selectionMode="checkbox" [(selection)]="sel">
 *   <ng-template smzTemplate="header" let-columns><tr><th *ngFor="let c of columns">{{ c.header }}</th></tr></ng-template>
 *   <ng-template smzTemplate="body" let-rowNode let-rowData="rowData" let-columns="columns">
 *     <tr [smzTtRow]="rowNode"><td><ui-tree-table-toggler [rowNode]="rowNode" />{{ rowData.name }}</td></tr>
 *   </ng-template>
 * </ui-tree-table>
 */
@Component({
  selector: 'ui-tree-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, SmzPaginatorComponent],
  host: { class: 'block overflow-hidden rounded-ui-tree-table border border-ui-tree-table bg-ui-tree-table font-ui text-ui-tree-table-size text-ui-tree-table' },
  template: `
    @if (captionTemplate(); as tpl) {
      <div data-smz-part="caption" class="border-b border-ui-tree-table-caption px-ui-tree-table-caption-x py-ui-tree-table-caption-y"><ng-container [ngTemplateOutlet]="tpl" /></div>
    }
    <div class="relative overflow-auto" [style.max-height]="scrollable() ? scrollHeight() : null">
      <table
        data-smz-part="table"
        class="w-full border-separate border-spacing-0 text-left [&_td]:border-b [&_td]:border-ui-tree-table-cell [&_td]:px-ui-tree-table-cell-x [&_td]:py-ui-tree-table-cell-y [&_th]:sticky [&_th]:top-0 [&_th]:border-b [&_th]:border-ui-tree-table-header [&_th]:bg-ui-tree-table-header [&_th]:px-ui-tree-table-header-x [&_th]:py-ui-tree-table-header-y [&_th]:font-ui-tree-table-header"
        [class]="(colgroupTemplate() ? 'table-fixed ' : '') + (tableStyleClass() ?? '')"
      >
        @if (colgroupTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: columns() }" />
        }
        <thead>
          @if (headerTemplate(); as tpl) {
            <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: columns() }" />
          }
        </thead>
        <tbody>
          @for (row of pageRows(); track row.node.key ?? row.node) {
            <ng-container [ngTemplateOutlet]="bodyTemplate() ?? null" [ngTemplateOutletContext]="{ $implicit: row, rowNode: row, node: row.node, rowData: row.node.data, columns: columns() }" />
          } @empty {
            @if (!loading()) {
              <tr>
                <td [attr.colspan]="columns().length || 1" data-smz-part="empty" class="px-4 py-6 text-center text-ui-tree-table-empty">
                  @if (emptyTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: columns() }" /> } @else { {{ emptyMessage() }} }
                </td>
              </tr>
            }
          }
        </tbody>
        @if (footerTemplate(); as tpl) {
          <tfoot><ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: columns() }" /></tfoot>
        }
      </table>
      @if (loading()) {
        <div data-smz-part="loading" class="absolute inset-0 flex items-center justify-center bg-ui-tree-table-loading text-ui-tree-table-loading" role="status">
          <svg viewBox="0 0 50 50" class="h-8 w-8 animate-spin" fill="none" aria-hidden="true"><circle cx="25" cy="25" r="20" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="90 150" /></svg>
        </div>
      }
    </div>
    @if (paginator()) {
      <ui-paginator data-smz-part="paginator" class="border-t border-ui-tree-table-paginator" [first]="first()" [rows]="rows()" [totalRecords]="rootCount()" [rowsPerPageOptions]="rowsPerPageOptions()" [showCurrentPageReport]="showCurrentPageReport()" [currentPageReportTemplate]="currentPageReportTemplate()" (firstChange)="first.set($event)" (rowsChange)="rows.set($event)" (pageChanged)="page.emit($event)" />
    }
    @if (summaryTemplate(); as tpl) {
      <div data-smz-part="summary" class="border-t border-ui-tree-table-summary px-ui-tree-table-summary-x py-ui-tree-table-summary-y"><ng-container [ngTemplateOutlet]="tpl" /></div>
    }
  `,
})
export class SmzTreeTableComponent {
  public readonly value = input<SmzUiTreeNode[] | null | undefined>([]);
  public readonly columns = input<any[]>([]);
  public readonly selectionMode = input<SmzTreeTableSelectionMode | string | null | undefined>(null);
  public readonly selection = model<any>(null);
  public readonly propagateSelectionUp = input(true, { transform: booleanAttribute });
  public readonly propagateSelectionDown = input(true, { transform: booleanAttribute });
  public readonly loading = input(false, { transform: booleanAttribute });
  public readonly scrollable = input(false, { transform: booleanAttribute });
  public readonly scrollHeight = input<string | null | undefined>(null);
  public readonly emptyMessage = input<string | null | undefined>('');
  public readonly tableStyleClass = input<string | null | undefined>('');
  public readonly paginator = input(false, { transform: booleanAttribute });
  public readonly rows = model(10);
  public readonly first = model(0);
  public readonly rowsPerPageOptions = input<number[] | null | undefined>(null);
  public readonly sortField = model<string | null>(null);
  public readonly sortOrder = model<1 | -1>(1);
  /**
   * Clicar na linha de um no com filhos expande/recolhe (e emite `nodeExpand`/`nodeCollapse`). Cliques em controles
   * interativos da linha (button, a, input, select, textarea, `[role=button]`, `[role=checkbox]`, `[data-no-row-toggle]`)
   * nao alternam. Enter/Espaco na linha focada tambem alternam.
   */
  public readonly expandOnRowClick = input(false, { transform: booleanAttribute });
  /** Destaca a linha sob o cursor (padrao: ligado). */
  public readonly rowHover = input(true, { transform: booleanAttribute });
  public readonly showCurrentPageReport = input(false, { transform: booleanAttribute });
  public readonly currentPageReportTemplate = input<string>('Mostrando {first} a {last} de {totalRecords}');
  /** Campos (de `node.data`) consultados pelo filtro global. */
  public readonly globalFilterFields = input<string[] | null | undefined>(null);
  /** `lenient`: um no que casa mantem toda a sua subarvore; `strict`: so os nos que casam (e seus ancestrais). */
  public readonly filterMode = input<'lenient' | 'strict'>('lenient');

  public readonly nodeSelect = output<SmzTreeTableNodeEvent>();
  public readonly nodeUnselect = output<SmzTreeTableNodeEvent>();
  public readonly nodeExpand = output<SmzTreeTableNodeEvent>();
  public readonly nodeCollapse = output<SmzTreeTableNodeEvent>();
  public readonly sorted = output<{ field: string; order: 1 | -1 }>();
  public readonly page = output<unknown>();

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  /** `<colgroup>` com as larguras das colunas (como no `p-treeTable`); quando existe, a tabela usa `table-layout: fixed`. */
  protected readonly colgroupTemplate = computed(() => smzFindTemplate(this.templates(), 'colgroup'));
  protected readonly bodyTemplate = computed(() => smzFindTemplate(this.templates(), 'body'));
  protected readonly captionTemplate = computed(() => smzFindTemplate(this.templates(), 'caption'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));
  protected readonly emptyTemplate = computed(() => smzFindTemplate(this.templates(), 'emptymessage'));
  protected readonly summaryTemplate = computed(() => smzFindTemplate(this.templates(), 'summary'));

  /** Os nos sao mutaveis (`expanded`, `partialSelected`); este contador forca o recalculo das linhas. */
  private readonly version = signal(0);
  private readonly filterService = inject(SmzFilterService);
  private readonly globalFilter = signal<{ value: string; matchMode: string } | null>(null);
  private readonly columnFilters = signal<Record<string, { value: any; matchMode: string }>>({});

  /** Nos raiz que passam nos filtros (global e por coluna), ou `null` quando nao ha filtro ativo. */
  public get filteredNodes(): SmzUiTreeNode[] | null {
    return this.visibility()?.roots ?? null;
  }

  /** Visibilidade calculada dos filtros: quais nos aparecem e quais ancestrais expandir. */
  private readonly visibility = computed<{ roots: SmzUiTreeNode[]; visible: Set<SmzUiTreeNode>; expand: Set<SmzUiTreeNode> } | null>(() => {
    this.version();
    const global = this.globalFilter();
    const columns = this.columnFilters();
    const active = Object.entries(columns).filter(([, filter]) => filter.value !== null && filter.value !== undefined && filter.value !== '');
    if (!global?.value && active.length === 0) return null;

    const matches = (node: SmzUiTreeNode): boolean => {
      for (const [field, filter] of active) {
        const test = this.filterService.filters[filter.matchMode] ?? this.filterService.filters['contains'];
        if (!test(SmzObjectUtils.resolveFieldData(node.data, field), filter.value)) return false;
      }
      if (global?.value) {
        const test = this.filterService.filters[global.matchMode] ?? this.filterService.filters['contains'];
        const fields = this.globalFilterFields() ?? Object.keys(node.data ?? {});
        if (!fields.some((field) => test(SmzObjectUtils.resolveFieldData(node.data, field), global.value))) return false;
      }
      return true;
    };

    const visible = new Set<SmzUiTreeNode>();
    const expand = new Set<SmzUiTreeNode>();
    const lenient = this.filterMode() === 'lenient';
    const mark = (node: SmzUiTreeNode, forced: boolean): boolean => {
      const self = matches(node);
      let anyChild = false;
      for (const child of node.children ?? []) {
        if (mark(child, forced || (lenient && self))) anyChild = true;
      }
      const show = self || anyChild || forced;
      if (show) visible.add(node);
      if (anyChild && !self) expand.add(node);
      return self || anyChild;
    };
    const roots = (this.value() ?? []).filter((node) => mark(node, false));
    return { roots, visible, expand };
  });

  protected readonly rootCount = computed(() => this.visibility()?.roots.length ?? (this.value() ?? []).length);

  protected readonly flatRows = computed<SmzTreeTableRowNode[]>(() => {
    this.version();
    const field = this.sortField();
    const order = this.sortOrder();
    const filter = this.visibility();
    const out: SmzTreeTableRowNode[] = [];
    const sort = (nodes: SmzUiTreeNode[]): SmzUiTreeNode[] =>
      field ? [...nodes].sort((a, b) => order * compareValues(SmzObjectUtils.resolveFieldData(a.data, field), SmzObjectUtils.resolveFieldData(b.data, field))) : nodes;
    const walk = (nodes: SmzUiTreeNode[], parent: SmzUiTreeNode | null, level: number): void => {
      for (const node of sort(nodes)) {
        if (filter && !filter.visible.has(node)) continue;
        out.push({ node, parent, level });
        if ((node.expanded || filter?.expand.has(node)) && node.children?.length) walk(node.children, node, level + 1);
      }
    };
    walk(this.value() ?? [], null, 0);
    return out;
  });

  /** Linhas visiveis; com paginador, a pagina atual e calculada sobre os nos raiz. */
  protected readonly pageRows = computed<SmzTreeTableRowNode[]>(() => {
    const all = this.flatRows();
    if (!this.paginator()) return all;
    const roots = all.filter((row) => row.level === 0);
    const pageRoots = new Set(roots.slice(this.first(), this.first() + this.rows()).map((row) => row.node));
    let include = false;
    return all.filter((row) => {
      if (row.level === 0) include = pageRoots.has(row.node);
      return include;
    });
  });

  /** Filtro global (equivale a `filterGlobal` do `p-treeTable`). */
  public filterGlobal(value: string | null, matchMode: string = 'contains'): void {
    this.globalFilter.set(value ? { value, matchMode } : null);
    this.first.set(0);
  }

  /** Filtro de uma coluna (campo de `node.data`). Valor vazio remove o filtro. */
  public filter(value: any, field: string, matchMode: string = 'contains'): void {
    this.columnFilters.update((current) => ({ ...current, [field]: { value, matchMode } }));
    this.first.set(0);
  }

  /** Limpa filtros, ordenacao e volta para a primeira pagina (equivale a `clear()` do `p-treeTable`). */
  public clear(): void {
    this.globalFilter.set(null);
    this.columnFilters.set({});
    this.sortField.set(null);
    this.sortOrder.set(1);
    this.first.set(0);
  }

  public refresh(): void {
    this.version.update((v) => v + 1);
  }

  public toggleNode(rowNode: SmzTreeTableRowNode, event?: Event): void {
    const node = rowNode.node;
    node.expanded = !node.expanded;
    (node.expanded ? this.nodeExpand : this.nodeCollapse).emit({ node, originalEvent: event });
    this.refresh();
  }

  public sortBy(field: string): void {
    const order: 1 | -1 = this.sortField() === field && this.sortOrder() === 1 ? -1 : 1;
    this.sortField.set(field);
    this.sortOrder.set(order);
    this.sorted.emit({ field, order });
  }

  public isSelected(node: SmzUiTreeNode): boolean {
    const selection = this.selection();
    return Array.isArray(selection) ? selection.includes(node) : selection === node;
  }

  public selectionState(node: SmzUiTreeNode): 'checked' | 'partial' | 'unchecked' {
    if (this.isSelected(node)) return 'checked';
    return node.partialSelected ? 'partial' : 'unchecked';
  }

  public onRowClick(rowNode: SmzTreeTableRowNode, event: Event): void {
    const mode = this.selectionMode();
    const node = rowNode.node;
    if (!mode || node.selectable === false) return;
    if (mode === 'checkbox') return; // selecao so pelo checkbox
    const selected = this.isSelected(node);
    if (mode === 'single') {
      this.selection.set(selected ? null : node);
    }
    else {
      const current = Array.isArray(this.selection()) ? (this.selection() as SmzUiTreeNode[]) : [];
      this.selection.set(selected ? current.filter((entry) => entry !== node) : [...current, node]);
    }
    (selected ? this.nodeUnselect : this.nodeSelect).emit({ node, originalEvent: event });
  }

  public toggleCheckbox(rowNode: SmzTreeTableRowNode, event?: Event): void {
    const node = rowNode.node;
    const selected = this.isSelected(node);
    const set = new Set<SmzUiTreeNode>(Array.isArray(this.selection()) ? (this.selection() as SmzUiTreeNode[]) : []);

    const apply = (target: SmzUiTreeNode, value: boolean): void => {
      if (value) set.add(target);
      else set.delete(target);
      target.partialSelected = false;
      if (this.propagateSelectionDown()) target.children?.forEach((child) => apply(child, value));
    };
    apply(node, !selected);

    if (this.propagateSelectionUp()) {
      for (let parent = rowNode.parent; parent; parent = this.findParent(parent)) {
        const children = parent.children ?? [];
        const all = children.every((child) => set.has(child));
        const some = children.some((child) => set.has(child) || child.partialSelected);
        if (all) set.add(parent);
        else set.delete(parent);
        parent.partialSelected = !all && some;
      }
    }

    this.selection.set([...set]);
    (selected ? this.nodeUnselect : this.nodeSelect).emit({ node, originalEvent: event });
    this.refresh();
  }

  /** Marca/desmarca todos os nos (checkbox do cabecalho). */
  public toggleAll(checked: boolean): void {
    const set = new Set<SmzUiTreeNode>();
    const walk = (nodes: SmzUiTreeNode[]): void => {
      for (const node of nodes) {
        node.partialSelected = false;
        if (checked && node.selectable !== false) set.add(node);
        walk(node.children ?? []);
      }
    };
    walk(this.value() ?? []);
    this.selection.set([...set]);
    this.refresh();
  }

  public allSelected(): boolean {
    const total = this.countNodes(this.value() ?? []);
    const selection = this.selection();
    return total > 0 && Array.isArray(selection) && selection.length >= total;
  }

  private countNodes(nodes: SmzUiTreeNode[]): number {
    return nodes.reduce((sum, node) => sum + 1 + this.countNodes(node.children ?? []), 0);
  }

  private findParent(node: SmzUiTreeNode): SmzUiTreeNode | null {
    const search = (nodes: SmzUiTreeNode[], parent: SmzUiTreeNode | null): SmzUiTreeNode | null | undefined => {
      for (const candidate of nodes) {
        if (candidate === node) return parent;
        const found = search(candidate.children ?? [], candidate);
        if (found !== undefined) return found;
      }
      return undefined;
    };
    return search(this.value() ?? [], null) ?? null;
  }
}

function compareValues(a: any, b: any): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b);
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Linha do corpo: `<tr [smzTtRow]="rowNode">`. Cuida de estilo, aria e selecao por clique. */
@Directive({
  selector: 'tr[smzTtRow]',
  host: {
    '[class]': 'classes()',
    '[attr.aria-level]': 'rowNode().level + 1',
    '[attr.aria-expanded]': 'rowNode().node.children?.length ? !!rowNode().node.expanded : null',
    '[attr.aria-selected]': 'table.selectionMode() ? table.isSelected(rowNode().node) : null',
    '[attr.tabindex]': 'togglesOnRow() ? 0 : null',
    '(click)': 'onClick($event)',
    '(keydown.enter)': 'onKey($event)',
    '(keydown.space)': 'onKey($event)',
  },
})
export class SmzTreeTableRowDirective {
  protected readonly table = inject(SmzTreeTableComponent);
  public readonly rowNode = input.required<SmzTreeTableRowNode>({ alias: 'smzTtRow' });

  /** A linha alterna o no (expandOnRowClick ligado e o no tem filhos). */
  protected readonly togglesOnRow = computed(() => {
    const node = this.rowNode().node;
    return this.table.expandOnRowClick() && !node.leaf && (node.children?.length ?? 0) > 0;
  });

  protected readonly classes = computed(() => {
    const mode = this.table.selectionMode();
    const selected = this.table.isSelected(this.rowNode().node);
    const hover = this.table.rowHover() ? 'hover:bg-ui-tree-table-row-hover' : '';
    const clickable = (mode && mode !== 'checkbox') || this.togglesOnRow();
    const interactive = clickable ? `cursor-pointer ${hover}` : this.table.expandOnRowClick() ? '' : hover;
    return `${ROW_BASE} ${interactive} ${selected && mode !== 'checkbox' ? 'bg-ui-tree-table-row-selected' : ''}`;
  });

  protected onClick(event: Event): void {
    this.table.onRowClick(this.rowNode(), event);
    if (!this.togglesOnRow()) return;
    const interactive = (event.target as HTMLElement).closest('button, a, input, select, textarea, label, [role="button"], [role="checkbox"], [role="menuitem"], [data-no-row-toggle]');
    if (interactive) return;
    this.table.toggleNode(this.rowNode(), event);
  }

  protected onKey(event: Event): void {
    if (!this.togglesOnRow() || event.target !== event.currentTarget) return;
    event.preventDefault();
    this.table.toggleNode(this.rowNode(), event);
  }
}

/** Seta de expandir/recolher com recuo por nivel: `<ui-tree-table-toggler [rowNode]="rowNode" />`. */
@Component({
  selector: 'ui-tree-table-toggler',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center align-middle', '[style.padding-left.rem]': 'rowNode().level * 1.5' },
  template: `
    <button type="button" data-smz-part="toggler" class="inline-flex shrink-0 items-center justify-center rounded-ui-tree-table-toggler text-ui-tree-table-toggler transition-colors duration-ui-tree-table-toggler hover:bg-ui-tree-table-toggler-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-tree-table-toggler-focus" [class]="sizeClass()" [class.invisible]="!hasChildren()" [attr.aria-label]="rowNode().node.expanded ? 'Recolher' : 'Expandir'" (click)="$event.stopPropagation(); table.toggleNode(rowNode(), $event)">
      <svg viewBox="0 0 16 16" class="h-4 w-4 transition-transform duration-ui-tree-table-toggler" [class.rotate-90]="rowNode().node.expanded" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
  `,
})
export class SmzTreeTableTogglerComponent {
  protected readonly table = inject(SmzTreeTableComponent);
  public readonly rowNode = input.required<SmzTreeTableRowNode>();
  /**
   * Tamanho do alvo clicavel: `sm` 24px (denso), `md` 32px (padrao, minimo recomendado) e `lg` 40px. A margem negativa mantem
   * o espaco ocupado na linha (24px): so a area de clique cresce, sem mudar a altura da linha nem o visual da seta.
   */
  public readonly size = input<'sm' | 'md' | 'lg'>('md');
  protected readonly sizeClass = computed(() => ({ sm: 'h-6 w-6', md: 'h-8 w-8 -m-1', lg: 'h-10 w-10 -m-2' })[this.size()]);
  protected hasChildren(): boolean {
    const node = this.rowNode().node;
    return !node.leaf && (node.children?.length ?? 0) > 0;
  }
}

/** Checkbox de selecao da linha (modo `checkbox`): `<ui-tree-table-checkbox [value]="rowNode" />`. */
@Component({
  selector: 'ui-tree-table-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex align-middle' },
  template: `
    <button type="button" role="checkbox" [attr.aria-checked]="state() === 'partial' ? 'mixed' : state() === 'checked'" data-smz-part="checkbox" class="inline-flex h-5 w-5 items-center justify-center rounded-ui-tree-table-checkbox border transition-colors duration-ui-tree-table-checkbox focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-tree-table-checkbox-focus" [class]="state() === 'unchecked' ? 'border-ui-tree-table-checkbox bg-ui-tree-table-checkbox' : 'border-ui-tree-table-checkbox-checked bg-ui-tree-table-checkbox-checked text-ui-tree-table-checkbox-checked'" (click)="$event.stopPropagation(); table.toggleCheckbox(value(), $event)">
      @if (state() === 'checked') { <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg> }
      @else if (state() === 'partial') { <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 8h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg> }
    </button>
  `,
})
export class SmzTreeTableCheckboxComponent {
  protected readonly table = inject(SmzTreeTableComponent);
  public readonly value = input.required<SmzTreeTableRowNode>();
  protected state(): 'checked' | 'partial' | 'unchecked' {
    return this.table.selectionState(this.value().node);
  }
}

/** Checkbox do cabecalho: seleciona/limpa todos os nos. */
@Component({
  selector: 'ui-tree-table-header-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex align-middle' },
  template: `
    <button type="button" role="checkbox" [attr.aria-checked]="table.allSelected()" data-smz-part="header-checkbox" class="inline-flex h-5 w-5 items-center justify-center rounded-ui-tree-table-checkbox border transition-colors duration-ui-tree-table-checkbox focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-tree-table-checkbox-focus" [class]="table.allSelected() ? 'border-ui-tree-table-checkbox-checked bg-ui-tree-table-checkbox-checked text-ui-tree-table-checkbox-checked' : 'border-ui-tree-table-checkbox bg-ui-tree-table-checkbox'" (click)="table.toggleAll(!table.allSelected())">
      @if (table.allSelected()) { <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg> }
    </button>
  `,
})
export class SmzTreeTableHeaderCheckboxComponent {
  protected readonly table = inject(SmzTreeTableComponent);
}

/** Cabecalho ordenavel: `<th [smzTtSortableColumn]="'nome'">Nome <ui-tree-table-sort-icon field="nome" /></th>`. */
@Directive({
  selector: 'th[smzTtSortableColumn]',
  host: {
    '[class]': 'classes()',
    '[class.p-highlight]': 'sorted()',
    '(click)': 'table.sortBy(field())',
    '[attr.aria-sort]': 'ariaSort()',
    '[attr.data-state]': 'sorted() ? \'sorted\' : null',
  },
})
export class SmzTreeTableSortableColumnDirective {
  protected readonly table = inject(SmzTreeTableComponent);
  public readonly field = input.required<string>({ alias: 'smzTtSortableColumn' });

  /** Coluna ordenada agora (inclui o `sortField`/`sortOrder` iniciais da tabela, sem precisar de clique). */
  protected readonly sorted = computed(() => this.table.sortField() === this.field());
  protected readonly classes = computed(() => 'cursor-pointer select-none ' + (this.sorted() ? 'bg-ui-primary/10 text-ui-tree-table-header-sorted' : ''));
  protected readonly ariaSort = computed(() => (this.sorted() ? (this.table.sortOrder() === 1 ? 'ascending' : 'descending') : 'none'));
}

@Component({
  selector: 'ui-tree-table-sort-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ml-1 inline-flex align-middle text-ui-tree-table-sort-icon', 'data-smz-part': 'sort-icon', '[attr.data-sort-dir]': 'dir()' },
  template: `
    <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path d="M5 6l3-3 3 3" stroke="currentColor" [class.stroke-ui-tree-table-sort-icon-active]="dir() === 1" [attr.stroke-width]="dir() === 1 ? 2.25 : 1.5" [attr.opacity]="dir() === -1 ? 0.3 : 1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M5 10l3 3 3-3" stroke="currentColor" [class.stroke-ui-tree-table-sort-icon-active]="dir() === -1" [attr.stroke-width]="dir() === -1 ? 2.25 : 1.5" [attr.opacity]="dir() === 1 ? 0.3 : 1" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
})
export class SmzTreeTableSortIconComponent {
  protected readonly table = inject(SmzTreeTableComponent);
  public readonly field = input.required<string>();
  protected dir(): 0 | 1 | -1 {
    return this.table.sortField() === this.field() ? this.table.sortOrder() : 0;
  }
}

export const SMZ_TREE_TABLE = [
  SmzTreeTableComponent,
  SmzTreeTableRowDirective,
  SmzTreeTableTogglerComponent,
  SmzTreeTableCheckboxComponent,
  SmzTreeTableHeaderCheckboxComponent,
  SmzTreeTableSortableColumnDirective,
  SmzTreeTableSortIconComponent,
  SmzTemplateDirective,
] as const;
