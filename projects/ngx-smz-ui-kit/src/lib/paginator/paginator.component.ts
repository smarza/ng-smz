/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input, model, output } from '@angular/core';
import { SmzSelectComponent } from '../select/select.component';

export interface SmzPageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}


/**
 * Paginador. Substitui o `p-paginator` do PrimeNG.
 * O template do relatorio aceita `{currentPage}`, `{totalPages}`, `{rows}`, `{first}`, `{last}` e `{totalRecords}`.
 *
 * <ui-paginator [first]="primeiro" [rows]="10" [totalRecords]="120" (pageChanged)="mudou($event)" />
 */
@Component({
  selector: 'ui-paginator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, FormsModule, SmzSelectComponent],
  host: { class: 'block' },
  template: `
    @if (visible()) {
      <nav data-smz-part="root" class="smz-paginator flex flex-wrap items-center justify-center gap-ui-paginator py-ui-paginator-y font-ui text-ui-paginator-size text-ui-paginator" aria-label="Paginacao" [ngClass]="styleClass()">
        @if (showCurrentPageReport()) {
          <span data-smz-part="report" class="mr-2 text-ui-paginator-report">{{ report() }}</span>
        }
        <button type="button" data-smz-part="button" class="inline-flex h-ui-paginator-button min-w-control-lg cursor-pointer items-center justify-center rounded-ui-paginator-button px-ui-paginator-button-x font-ui text-ui-paginator-button-size text-ui-paginator-button transition-colors duration-ui-paginator-button hover:bg-ui-paginator-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-paginator-button-focus disabled:cursor-not-allowed disabled:opacity-ui-paginator-button-disabled disabled:hover:bg-transparent" aria-label="Primeira pagina" [disabled]="isFirst()" (click)="goTo(0)">
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M8 4L4 8l4 4M12 4L8 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        <button type="button" data-smz-part="button" class="inline-flex h-ui-paginator-button min-w-control-lg cursor-pointer items-center justify-center rounded-ui-paginator-button px-ui-paginator-button-x font-ui text-ui-paginator-button-size text-ui-paginator-button transition-colors duration-ui-paginator-button hover:bg-ui-paginator-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-paginator-button-focus disabled:cursor-not-allowed disabled:opacity-ui-paginator-button-disabled disabled:hover:bg-transparent" aria-label="Pagina anterior" [disabled]="isFirst()" (click)="goTo(page() - 1)">
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M10 4L6 8l4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        @if (showPageLinks() && totalRecords() > 0) {
          @for (link of links(); track link) {
            <button
              type="button"
              data-smz-part="button" class="inline-flex h-ui-paginator-button min-w-control-lg cursor-pointer items-center justify-center rounded-ui-paginator-button px-ui-paginator-button-x font-ui text-ui-paginator-button-size text-ui-paginator-button transition-colors duration-ui-paginator-button hover:bg-ui-paginator-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-paginator-button-focus disabled:cursor-not-allowed disabled:opacity-ui-paginator-button-disabled disabled:hover:bg-transparent"
              [class]="link === page() + 1 ? 'smz-paginator-page-selected bg-ui-paginator-page-current font-ui-paginator-page-current text-ui-paginator-page-current' : ''"
              [attr.aria-current]="link === page() + 1 ? 'page' : null"
              (click)="goTo(link - 1)"
            >
              {{ link }}
            </button>
          }
        }
        <button type="button" data-smz-part="button" class="inline-flex h-ui-paginator-button min-w-control-lg cursor-pointer items-center justify-center rounded-ui-paginator-button px-ui-paginator-button-x font-ui text-ui-paginator-button-size text-ui-paginator-button transition-colors duration-ui-paginator-button hover:bg-ui-paginator-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-paginator-button-focus disabled:cursor-not-allowed disabled:opacity-ui-paginator-button-disabled disabled:hover:bg-transparent" aria-label="Proxima pagina" [disabled]="isLast()" (click)="goTo(page() + 1)">
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        <button type="button" data-smz-part="button" class="inline-flex h-ui-paginator-button min-w-control-lg cursor-pointer items-center justify-center rounded-ui-paginator-button px-ui-paginator-button-x font-ui text-ui-paginator-button-size text-ui-paginator-button transition-colors duration-ui-paginator-button hover:bg-ui-paginator-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-paginator-button-focus disabled:cursor-not-allowed disabled:opacity-ui-paginator-button-disabled disabled:hover:bg-transparent" aria-label="Ultima pagina" [disabled]="isLast()" (click)="goTo(pageCount() - 1)">
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M4 4l4 4-4 4M8 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        @if (rowsPerPageOptions() && rowsPerPageOptions()!.length > 0) {
          <ui-select class="smz-paginator-rpp ml-2 w-24" [options]="rowsPerPageOptions()" [ngModel]="rows()" (changed)="changeRows($event.value)" />
        }
      </nav>
    }
  `,
})
export class SmzPaginatorComponent {
  public readonly first = model(0);
  public readonly rows = model(10);
  public readonly totalRecords = input(0);
  public readonly pageLinkSize = input(5);
  public readonly rowsPerPageOptions = input<number[] | null | undefined>(null);
  public readonly showCurrentPageReport = input(false, { transform: booleanAttribute });
  public readonly currentPageReportTemplate = input<string | null | undefined>('{currentPage} / {totalPages}');
  public readonly alwaysShow = input(true, { transform: booleanAttribute });
  public readonly showPageLinks = input(true, { transform: booleanAttribute });
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceitos por compatibilidade com o `p-paginator`; sem efeito. */
  public readonly dropdownAppendTo = input<unknown>(undefined);
  public readonly showFirstLastIcon = input(true, { transform: booleanAttribute });

  public readonly pageChanged = output<SmzPageEvent>();

  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.totalRecords() / Math.max(1, this.rows()))));
  protected readonly page = computed(() => Math.floor(this.first() / Math.max(1, this.rows())));
  protected readonly isFirst = computed(() => this.page() === 0);
  protected readonly isLast = computed(() => this.page() >= this.pageCount() - 1);
  protected readonly visible = computed(() => this.alwaysShow() || this.pageCount() > 1);

  protected readonly links = computed(() => {
    if (this.totalRecords() <= 0) return [];
    const size = Math.min(this.pageLinkSize(), this.pageCount());
    const start = Math.max(0, Math.min(this.page() - Math.floor(size / 2), this.pageCount() - size));
    return Array.from({ length: size }, (_, index) => start + index + 1);
  });

  protected readonly report = computed(() => {
    const total = this.totalRecords();
    const first = total === 0 ? 0 : this.first() + 1;
    const last = Math.min(this.first() + this.rows(), total);
    return (this.currentPageReportTemplate() ?? '')
      .replace('{currentPage}', String(this.page() + 1))
      .replace('{totalPages}', String(this.pageCount()))
      .replace('{rows}', String(this.rows()))
      .replace('{first}', String(first))
      .replace('{last}', String(last))
      .replace('{totalRecords}', String(total));
  });

  /** Vai para a pagina (base 0) e emite `pageChanged`. */
  public goTo(page: number): void {
    const target = Math.max(0, Math.min(page, this.pageCount() - 1));
    if (target === this.page()) return;
    this.first.set(target * this.rows());
    this.pageChanged.emit({ first: this.first(), rows: this.rows(), page: target, pageCount: this.pageCount() });
  }

  protected changeRows(rows: number): void {
    if (!rows || rows === this.rows()) return;
    this.rows.set(rows);
    this.first.set(0);
    this.pageChanged.emit({ first: 0, rows, page: 0, pageCount: this.pageCount() });
  }
}
