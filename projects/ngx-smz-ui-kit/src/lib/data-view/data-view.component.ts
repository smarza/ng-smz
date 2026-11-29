/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/explicit-module-boundary-types */
import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { SmzObjectUtils } from '../core/object-utils';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzPaginatorComponent } from '../paginator/paginator.component';

export type SmzDataViewLayout = 'list' | 'grid';

/**
 * Colecao de itens em lista ou grade, com filtro e paginacao. Substitui o `p-dataview` do PrimeNG.
 * Templates: `header`, `list`, `grid`, `empty` e `footer`, declarados por referencia (`<ng-template let-items #list>`)
 * ou por `smzTemplate`. Os de `list` e `grid` recebem a pagina atual como `$implicit`.
 */
@Component({
  selector: 'ui-data-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgTemplateOutlet, SmzPaginatorComponent],
  host: { class: 'block font-ui text-ui-data-view' },
  template: `
    <div data-smz-part="root" [ngClass]="styleClass()">
      @if (headerTemplate(); as headerTpl) {
        <div data-smz-part="header" class="mb-ui-data-view-header"><ng-container [ngTemplateOutlet]="headerTpl" /></div>
      }
      @if (pageItems().length > 0) {
        @if (layout() === 'grid' && gridTemplate()) {
          <ng-container [ngTemplateOutlet]="gridTemplate()!" [ngTemplateOutletContext]="{ $implicit: pageItems() }" />
        }
        @else if (listTemplate()) {
          <ng-container [ngTemplateOutlet]="listTemplate()!" [ngTemplateOutletContext]="{ $implicit: pageItems() }" />
        }
      }
      @else if (emptyTemplate(); as emptyTpl) {
        <ng-container [ngTemplateOutlet]="emptyTpl" />
      }
      @if (paginator()) {
        <ui-paginator [first]="first()" [rows]="rows()" [totalRecords]="filtered().length" [alwaysShow]="false" (pageChanged)="onPage($event.first)" />
      }
      @if (footerTemplate(); as footerTpl) {
        <div data-smz-part="footer" class="mt-ui-data-view-footer"><ng-container [ngTemplateOutlet]="footerTpl" /></div>
      }
    </div>
  `,
})
export class SmzDataViewComponent {
  public readonly value = input<readonly any[] | null | undefined>([]);
  public readonly layout = input<SmzDataViewLayout | string | null | undefined>('list');
  public readonly paginator = input(false, { transform: booleanAttribute });
  public readonly rows = input(10);
  public readonly first = model(0);
  public readonly filterBy = input<string | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceito por compatibilidade com o `p-dataview`; o container da grade e definido no template do consumidor. */
  public readonly gridStyleClass = input<string | null | undefined>('');

  /** Elemento hospedeiro (compatibilidade com `DataView.el` do PrimeNG). */
  public readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly query = signal('');
  private readonly templates = contentChildren(SmzTemplateDirective);
  private readonly refHeader = contentChild<TemplateRef<unknown>>('header');
  private readonly refList = contentChild<TemplateRef<unknown>>('list');
  private readonly refGrid = contentChild<TemplateRef<unknown>>('grid');
  private readonly refEmpty = contentChild<TemplateRef<unknown>>('empty');
  private readonly refFooter = contentChild<TemplateRef<unknown>>('footer');

  protected readonly headerTemplate = computed(() => this.refHeader() ?? smzFindTemplate(this.templates(), 'header'));
  protected readonly listTemplate = computed(() => this.refList() ?? smzFindTemplate(this.templates(), 'list'));
  protected readonly gridTemplate = computed(() => this.refGrid() ?? smzFindTemplate(this.templates(), 'grid'));
  protected readonly emptyTemplate = computed(() => this.refEmpty() ?? smzFindTemplate(this.templates(), 'empty'));
  protected readonly footerTemplate = computed(() => this.refFooter() ?? smzFindTemplate(this.templates(), 'footer'));

  protected readonly filtered = computed(() => {
    const items = this.value() ?? [];
    const query = this.query().trim().toLocaleLowerCase();
    const fields = (this.filterBy() ?? '').split(',').map((field) => field.trim()).filter(Boolean);
    if (!query || fields.length === 0) return items;
    return items.filter((item) => fields.some((field) => String(SmzObjectUtils.resolveFieldData(item, field) ?? '').toLocaleLowerCase().includes(query)));
  });

  protected readonly pageItems = computed(() => {
    const items = this.filtered();
    return this.paginator() ? items.slice(this.first(), this.first() + this.rows()) : items;
  });

  /** Filtra os itens por texto nos campos de `filterBy` e volta para a primeira pagina. */
  public filter(value: string): void {
    this.query.set(value ?? '');
    this.first.set(0);
  }

  protected onPage(first: number): void {
    this.first.set(first);
  }
}
