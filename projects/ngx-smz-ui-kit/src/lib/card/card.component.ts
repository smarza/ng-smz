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
  host: { 'data-smz-part': 'root', class: 'p-card flex flex-col overflow-hidden rounded-ui-card bg-ui-card font-ui text-ui-card-size text-ui-card shadow-ui-card' },
  template: `
    @if (headerTemplate(); as tpl) {
      <div data-smz-part="header" class="p-card-header"><ng-container [ngTemplateOutlet]="tpl" /></div>
    }
    <div data-smz-part="body" class="p-card-body flex flex-1 flex-col gap-ui-card-body p-ui-card-body">
      @if (titleTemplate() || header()) {
        <div data-smz-part="title" class="p-card-title text-ui-card-title-size font-ui-card-title">
          @if (titleTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ header() }} }
        </div>
      }
      @if (subtitleTemplate() || subheader()) {
        <div data-smz-part="subtitle" class="p-card-subtitle text-ui-card-subtitle">
          @if (subtitleTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ subheader() }} }
        </div>
      }
      <div data-smz-part="content" class="p-card-content flex-1"><ng-content /></div>
      @if (footerTemplate(); as tpl) {
        <div data-smz-part="footer" class="p-card-footer"><ng-container [ngTemplateOutlet]="tpl" /></div>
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
