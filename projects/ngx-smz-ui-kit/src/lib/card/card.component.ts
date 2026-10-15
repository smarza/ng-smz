/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, contentChildren, input } from '@angular/core';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';

/**
 * Card. Substitui o `p-card` do PrimeNG.
 * O conteudo padrao vai no corpo; `header`, `title`, `subtitle` e `footer` podem ser strings ou templates.
 *
 * <ui-card header="Titulo" subheader="Sub">conteudo<ng-template smzTemplate="footer">...</ng-template></ui-card>
 */
@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { class: 'p-card flex flex-col overflow-hidden rounded-card border border-ui-line bg-ui-surface-1 font-ui text-ui-md text-ui-fg shadow-card' },
  template: `
    @if (headerTemplate(); as tpl) {
      <div class="p-card-header"><ng-container [ngTemplateOutlet]="tpl" /></div>
    }
    <div class="p-card-body flex flex-1 flex-col gap-2 p-5">
      @if (titleTemplate() || header()) {
        <div class="p-card-title text-ui-xl font-semibold">
          @if (titleTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ header() }} }
        </div>
      }
      @if (subtitleTemplate() || subheader()) {
        <div class="p-card-subtitle text-ui-fg-muted">
          @if (subtitleTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ subheader() }} }
        </div>
      }
      <div class="p-card-content flex-1"><ng-content /></div>
      @if (footerTemplate(); as tpl) {
        <div class="p-card-footer"><ng-container [ngTemplateOutlet]="tpl" /></div>
      }
    </div>
  `,
})
export class SmzCardComponent {
  /** Titulo em texto (equivale ao slot `title`). */
  public readonly header = input<string | null | undefined>('');
  /** Subtitulo em texto (equivale ao slot `subtitle`). */
  public readonly subheader = input<string | null | undefined>('');

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly titleTemplate = computed(() => smzFindTemplate(this.templates(), 'title'));
  protected readonly subtitleTemplate = computed(() => smzFindTemplate(this.templates(), 'subtitle'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));
}
