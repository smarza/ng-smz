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
  host: { class: 'block font-ui text-ui-fg' },
  template: `
    @if (horizontal()) {
      <!-- Nao usar a classe grid do Tailwind: o CSS legado do core (.grid, PrimeFlex) a sobrescreve com display:flex !important.
           Grade de 3 linhas (conteudo de cima / marcadores / conteudo de baixo) com subgrade por item: todos os marcadores ficam na mesma linha. -->
      <div style="display: grid; grid-template-rows: auto auto auto" [style.grid-template-columns]="'repeat(' + (value() ?? []).length + ', minmax(0, 1fr))'" [ngClass]="styleClass()">
        @for (event of value() ?? []; track $index; let index = $index; let first = $first; let last = $last) {
          <div class="tl-item min-w-0" style="display: grid; grid-row: span 3; grid-template-rows: subgrid">
            <div class="flex min-w-0 flex-col justify-end px-2 pb-2 text-center" style="grid-row: 1">
              @if (contentOnTop(index)) {
                @if (contentTemplate(); as content) {
                  <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
                }
              } @else if (oppositeTemplate(); as opposite) {
                <ng-container [ngTemplateOutlet]="opposite" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
              }
            </div>
            <div class="flex items-center" style="grid-row: 2">
              <span class="h-0.5 flex-1" [class]="first ? 'bg-transparent' : 'bg-ui-line'"></span>
              @if (markerTemplate(); as marker) {
                <ng-container [ngTemplateOutlet]="marker" [ngTemplateOutletContext]="{ $implicit: event, index: index }" />
              }
              @else {
                <span class="block h-4 w-4 shrink-0 rounded-full border-2 border-ui-primary bg-ui-surface-1"></span>
              }
              <span class="h-0.5 flex-1" [class]="last ? 'bg-transparent' : 'bg-ui-line'"></span>
            </div>
            <div class="flex min-w-0 flex-col px-2 pt-2 text-center" style="grid-row: 3">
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
              <span class="block h-4 w-4 shrink-0 rounded-full border-2 border-ui-primary bg-ui-surface-1"></span>
            }
            @if (!last) {
              <span class="bg-ui-line" [class]="horizontal() ? 'h-0.5 w-full min-w-8 flex-1' : 'min-h-8 w-0.5 flex-1'"></span>
            }
          </div>
          <div class="flex-1 pb-4" [class]="contentClass(index)">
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
    const align = this.align();
    if ((align === 'left' || align === 'right') && !this.oppositeTemplate()) return 'flex-[0_0_0px] p-0';
    return this.rowReverse(index) ? 'pl-4 text-left' : 'pr-4 text-right';
  }

  protected contentClass(index: number): string {
    return this.rowReverse(index) ? 'pr-4 text-right' : 'pl-4';
  }
}
