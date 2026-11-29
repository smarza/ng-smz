/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, contentChildren, input, model, output } from '@angular/core';
import { SmzTemplateDirective, smzFindTemplate } from '../core/template.directive';

/**
 * Painel com cabecalho, recolhimento opcional e rodape. Substitui o `p-panel` do PrimeNG.
 *
 * <ui-panel header="Filtros" [toggleable]="true" [(collapsed)]="fechado">conteudo</ui-panel>
 */
@Component({
  selector: 'ui-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { 'data-smz-part': 'root', class: 'p-panel block overflow-hidden rounded-ui-panel border border-ui-panel bg-ui-panel font-ui text-ui-panel-size text-ui-panel' },
  template: `
    @if (hasHeader()) {
      <div
        data-smz-part="header"
        class="p-panel-header flex items-center justify-between gap-ui-panel-header border-b border-ui-panel-header bg-ui-panel-header px-ui-panel-header-x py-ui-panel-header-y"
        [class]="headerToggles() ? 'cursor-pointer select-none hover:bg-ui-panel-header-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-panel-header-focus' : ''"
        [attr.role]="headerToggles() ? 'button' : null"
        [attr.tabindex]="headerToggles() ? 0 : null"
        [attr.aria-expanded]="headerToggles() ? !collapsed() : null"
        (click)="onHeaderClick($event)"
        (keydown.enter)="onHeaderKey($event)"
        (keydown.space)="onHeaderKey($event)"
      >
        <div data-smz-part="title" class="min-w-0 flex-1 font-ui-panel-title">
          @if (headerTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ header() }} }
        </div>
        <div data-smz-part="icons" class="flex items-center gap-ui-panel-icons">
          @if (iconsTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> }
          @if (toggleable()) {
            <button type="button" data-smz-part="toggler" class="inline-flex h-8 w-8 items-center justify-center rounded-ui-panel-toggler text-ui-panel-toggler transition-colors duration-ui-panel-toggler hover:bg-ui-panel-toggler-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-panel-toggler-focus" data-panel-toggle [attr.aria-expanded]="!collapsed()" [attr.aria-label]="collapsed() ? 'Expandir' : 'Recolher'" [attr.tabindex]="headerToggles() ? -1 : null" (click)="onIconClick($event)">
              <svg viewBox="0 0 16 16" class="h-4 w-4 transition-transform duration-ui-panel-toggler" [class.rotate-180]="!collapsed()" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          }
        </div>
      </div>
    }
    @if (!collapsed()) {
      <div data-smz-part="content" class="p-panel-content p-ui-panel-content"><ng-content /></div>
      @if (footerTemplate(); as tpl) {
        <div data-smz-part="footer" class="p-panel-footer border-t border-ui-panel-footer px-ui-panel-footer-x py-ui-panel-footer-y"><ng-container [ngTemplateOutlet]="tpl" /></div>
      }
    }
  `,
})
export class SmzPanelComponent {
  public readonly header = input<string | null | undefined>('');
  public readonly toggleable = input(false, { transform: booleanAttribute });
  public readonly collapsed = model(false);
  /**
   * O que alterna o painel: `icon` (padrao; so o botao) ou `header` (o cabecalho inteiro, exceto elementos
   * interativos dentro dele, como botoes do template `icons`). Equivale ao `toggler` do `p-panel`.
   */
  public readonly toggler = input<'icon' | 'header'>('icon');
  /** Antes de alternar (cancelavel nao: apenas notifica). */
  public readonly beforeToggle = output<{ originalEvent: Event; collapsed: boolean }>();
  public readonly afterToggle = output<{ originalEvent: Event; collapsed: boolean }>();

  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly iconsTemplate = computed(() => smzFindTemplate(this.templates(), 'icons'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));
  protected readonly hasHeader = computed(() => !!this.header() || !!this.headerTemplate() || this.toggleable());

  protected readonly headerToggles = computed(() => this.toggleable() && this.toggler() === 'header');

  protected onIconClick(event: Event): void {
    // No modo `header` o clique no botao sobe ate o cabecalho, que ja alterna.
    if (!this.headerToggles()) this.toggle(event);
  }

  protected onHeaderClick(event: Event): void {
    if (!this.headerToggles()) return;
    const target = event.target as HTMLElement;
    const interactive = target.closest('button, a, input, select, textarea, label, [role="button"], [role="menuitem"]');
    // Ignora controles do template `icons`; o botao-seta do proprio painel (e o cabecalho) alternam.
    if (interactive && !interactive.classList.contains('p-panel-header') && !interactive.hasAttribute('data-panel-toggle')) return;
    this.toggle(event);
  }

  protected onHeaderKey(event: Event): void {
    if (!this.headerToggles() || event.target !== event.currentTarget) return;
    event.preventDefault();
    this.toggle(event);
  }

  protected toggle(event: Event): void {
    const next = !this.collapsed();
    this.beforeToggle.emit({ originalEvent: event, collapsed: next });
    this.collapsed.set(next);
    this.afterToggle.emit({ originalEvent: event, collapsed: next });
  }
}
