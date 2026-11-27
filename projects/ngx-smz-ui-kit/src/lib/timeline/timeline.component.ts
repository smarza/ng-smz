/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment */
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, contentChildren, input } from '@angular/core';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';

export type SmzTimelineAlign = 'left' | 'right' | 'alternate' | 'top' | 'bottom';

/**
 * Linha do tempo. Substitui o `p-timeline` do PrimeNG.
 * Templates (via `smzTemplate`): `marker`, `content` e `opposite`, todos com o evento como `$implicit`.
 *
 * <ui-timeline [value]="eventos" align="alternate">
 *   <ng-template smzTemplate="content" let-event>{{ event.titulo }}</ng-template>
 * </ui-timeline>
 */
@Component({
  selector: 'ui-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgTemplateOutlet],
  host: { class: 'block font-ui text-ui-timeline' },
  template: `
    @if (horizontal()) {
      <!-- Nao usar a classe grid do Tailwind: o CSS legado do core (.grid, PrimeFlex) a sobrescreve com display:flex !important.
           Grade de 3 linhas (conteudo de cima / marcadores / conteudo de baixo) com subgrade por item: todos os marcadores ficam na mesma linha. -->
      <div style="display: grid; grid-template-rows: auto auto auto" [style.grid-template-columns]="'repeat(' + (value() ?? []).length + ', minmax(0, 1fr))'" [ngClass]="styleClass()">
        @for (event of value() ?? []; track $index; let index = $index; let first = $first; let last = $last) {
          <div class="tl-item min-w-0" style="display: grid; grid-row: span 3; grid-template-rows: subgrid">
            <div class="flex min-w-0 flex-col justify-end px-ui-timeline-horizontal-content-x pb-ui-timeline-horizontal-content-y text-center" style="grid-row: 1">
              @if (contentOnTop(index)) {
                @if (contentTemplate(); as content) {
                  <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
                }
              } @else if (oppositeTemplate(); as opposite) {
                <ng-container [ngTemplateOutlet]="opposite" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
              }
            </div>
            <div class="flex items-center" style="grid-row: 2">
              <span data-smz-part="connector" class="h-0.5 flex-1" [class]="first ? 'bg-transparent' : 'bg-ui-timeline-connector'"></span>
              @if (markerTemplate(); as marker) {
                <ng-container [ngTemplateOutlet]="marker" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
              }
              @else {
                <span data-smz-part="marker" class="block h-4 w-4 shrink-0 rounded-ui-timeline-marker border-2 border-ui-timeline-marker bg-ui-timeline-marker"></span>
              }
              <span data-smz-part="connector" class="h-0.5 flex-1" [class]="last ? 'bg-transparent' : 'bg-ui-timeline-connector'"></span>
            </div>
            <div class="flex min-w-0 flex-col px-ui-timeline-horizontal-content-x pt-ui-timeline-horizontal-content-y text-center" style="grid-row: 3">
              @if (!contentOnTop(index)) {
                @if (contentTemplate(); as content) {
                  <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
                }
              } @else if (oppositeTemplate(); as opposite) {
                <ng-container [ngTemplateOutlet]="opposite" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
              }
            </div>
          </div>
        }
      </div>
    } @else {
    <div class="flex flex-col" [ngClass]="styleClass()">
      @for (event of value() ?? []; track $index; let index = $index; let last = $last) {
        <div class="flex min-w-0 flex-1" [class]="horizontal() ? 'flex-col' : (rowReverse(index) ? 'flex-row-reverse' : 'flex-row')">
          <div class="flex-1" [class]="oppositeClass(index)">
            @if (oppositeTemplate(); as opposite) {
              <ng-container [ngTemplateOutlet]="opposite" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
            }
          </div>
          <div class="flex items-center" [class]="horizontal() ? 'flex-row' : 'flex-col'">
            @if (markerTemplate(); as marker) {
              <ng-container [ngTemplateOutlet]="marker" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
            }
            @else {
              <span data-smz-part="marker" class="block h-4 w-4 shrink-0 rounded-ui-timeline-marker border-2 border-ui-timeline-marker bg-ui-timeline-marker"></span>
            }
            @if (!last) {
              <span data-smz-part="connector" class="bg-ui-timeline-connector" [class]="horizontal() ? 'h-0.5 w-full min-w-8 flex-1' : 'min-h-8 w-0.5 flex-1'"></span>
            }
          </div>
          <div data-smz-part="content" class="flex-1 pb-ui-timeline-content-y" [class]="contentClass(index)">
            @if (contentTemplate(); as content) {
              <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
            }
          </div>
        </div>
      }
    </div>
    }
  `,
})
export class SmzUiTimelineComponent {
  public readonly value = input<readonly any[] | null | undefined>([]);
  public readonly align = input<SmzTimelineAlign | string | null | undefined>('left');
  public readonly layout = input<'vertical' | 'horizontal'>('vertical');
  public readonly styleClass = input<string | null | undefined>('');

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly markerTemplate = computed(() => smzFindTemplate(this.templates(), 'marker'));
  protected readonly contentTemplate = computed(() => smzFindTemplate(this.templates(), 'content'));
  protected readonly oppositeTemplate = computed(() => smzFindTemplate(this.templates(), 'opposite'));
  protected readonly horizontal = computed(() => this.layout() === 'horizontal' || this.align() === 'top' || this.align() === 'bottom');

  /** No layout horizontal, o conteudo fica acima da linha em `top` e nos itens impares de `alternate`/`right`. */
  protected contentOnTop(index: number): boolean {
    const align = this.align();
    return align === 'top' || align === 'right' || (align === 'alternate' && index % 2 === 1);
  }

  protected rowReverse(index: number): boolean {
    const align = this.align();
    return align === 'right' || (align === 'alternate' && index % 2 === 1);
  }

  protected oppositeClass(index: number): string {
    // Em `left`/`right` o lado oposto fica sem largura, como no PrimeNG, a menos que haja template de oposto.
    // As três propriedades separadas vencem o `flex-1` da base (o Tailwind emite o atalho `flex` antes delas).
    const align = this.align();
    if ((align === 'left' || align === 'right') && !this.oppositeTemplate()) return 'shrink-0 grow-0 basis-0 p-0';
    return this.rowReverse(index) ? 'pl-ui-timeline-content-x text-left' : 'pr-ui-timeline-content-x text-right';
  }

  protected contentClass(index: number): string {
    return this.rowReverse(index) ? 'pr-ui-timeline-content-x text-right' : 'pl-ui-timeline-content-x';
  }
}
