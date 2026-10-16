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
  host: { class: 'p-panel block overflow-hidden rounded-card border border-ui-line bg-ui-surface-1 font-ui text-ui-md text-ui-fg' },
  template: `
    @if (hasHeader()) {
      <div
        class="p-panel-header flex items-center justify-between gap-2 border-b border-ui-line bg-ui-surface-1 px-4 py-3"
        [class]="headerToggles() ? 'cursor-pointer select-none hover:bg-ui-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-focus' : ''"
        [attr.role]="headerToggles() ? 'button' : null"
        [attr.tabindex]="headerToggles() ? 0 : null"
        [attr.aria-expanded]="headerToggles() ? !collapsed() : null"
        (click)="onHeaderClick($event)"
        (keydown.enter)="onHeaderKey($event)"
        (keydown.space)="onHeaderKey($event)"
      >
        <div class="min-w-0 flex-1 font-semibold">
          @if (headerTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> } @else { {{ header() }} }
        </div>
        <div class="flex items-center gap-1">
          @if (iconsTemplate(); as tpl) { <ng-container [ngTemplateOutlet]="tpl" /> }
          @if (toggleable()) {
            <button type="button" class="inline-flex h-8 w-8 items-center justify-center rounded-full text-ui-fg-muted transition-colors duration-ui hover:bg-ui-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus" data-panel-toggle [attr.aria-expanded]="!collapsed()" [attr.aria-label]="collapsed() ? 'Expandir' : 'Recolher'" [attr.tabindex]="headerToggles() ? -1 : null" (click)="onIconClick($event)">
              <svg viewBox="0 0 16 16" class="h-4 w-4 transition-transform duration-ui" [class.rotate-180]="!collapsed()" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          }
        </div>
      </div>
    }
    @if (!collapsed()) {
      <div class="p-panel-content p-4"><ng-content /></div>
      @if (footerTemplate(); as tpl) {
        <div class="p-panel-footer border-t border-ui-line px-4 py-3"><ng-container [ngTemplateOutlet]="tpl" /></div>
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
