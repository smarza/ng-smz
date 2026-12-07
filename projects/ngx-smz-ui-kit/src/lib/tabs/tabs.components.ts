/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, contentChildren, effect, inject, input, model, signal } from '@angular/core';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';

export type SmzTabValue = string | number;

/**
 * Abas. Substituem o `p-tabs` / `p-tablist` / `p-tab` / `p-tabpanels` / `p-tabpanel` do PrimeNG.
 *
 * <ui-tabs [(value)]="aba">
 *   <ui-tab-list><ui-tab [value]="0">Um</ui-tab><ui-tab [value]="1">Dois</ui-tab></ui-tab-list>
 *   <ui-tab-panels><ui-tab-panel [value]="0">...</ui-tab-panel><ui-tab-panel [value]="1">...</ui-tab-panel></ui-tab-panels>
 * </ui-tabs>
 *
 * Com `lazy`, o conteudo so e criado quando o painel e aberto pela primeira vez (use `<ng-template smzTemplate="content">`).
 */
@Component({
  selector: 'ui-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-smz-part': 'root', class: 'block font-ui text-ui-tabs' },
  template: '<ng-content />',
})
export class SmzTabsComponent {
  public readonly value = model<SmzTabValue | null>(0);
  public readonly lazy = input(false, { transform: booleanAttribute });
  /** Aceito por compatibilidade com o `p-tabs`; sem efeito. */
  public readonly scrollable = input(false, { transform: booleanAttribute });

  public select(value: SmzTabValue): void {
    if (this.value() !== value) this.value.set(value);
  }
}

@Component({
  selector: 'ui-tab-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'tablist', 'data-smz-part': 'list', class: 'flex flex-wrap border-b border-ui-tabs-list bg-ui-tabs-list' },
  template: '<ng-content />',
})
export class SmzTabListComponent {
}

@Component({
  selector: 'ui-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'tab',
    'data-smz-part': 'tab',
    '[attr.data-state]': 'active() ? "active" : "inactive"',
    '[attr.aria-selected]': 'active()',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[class]': 'classes()',
    '(click)': 'activate()',
    '(keydown.enter)': 'activate()',
    '(keydown.space)': 'activate($event)',
  },
  template: '<ng-content />',
})
export class SmzTabComponent {
  public readonly value = input.required<SmzTabValue>();
  public readonly disabled = input(false, { transform: booleanAttribute });

  private readonly tabs = inject(SmzTabsComponent);
  protected readonly active = computed(() => this.tabs.value() === this.value());
  protected readonly classes = computed(
    () =>
      'inline-flex -mb-px items-center gap-ui-tabs-tab border-b-ui-tabs-tab-width px-ui-tabs-tab-x py-ui-tabs-tab-y text-ui-tabs-tab-size font-ui-tabs-tab transition-colors duration-ui-tabs-tab ' +
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-tabs-tab-focus ' +
      (this.disabled() ? 'cursor-not-allowed opacity-ui-tabs-tab-disabled ' : 'cursor-pointer ') +
      (this.active() ? 'border-ui-tabs-tab-active bg-ui-tabs-tab-active text-ui-tabs-tab-active' : 'border-ui-tabs-tab bg-ui-tabs-tab text-ui-tabs-tab hover:bg-ui-tabs-tab-hover hover:text-ui-tabs-tab-hover'),
  );

  protected activate(event?: Event): void {
    event?.preventDefault();
    if (!this.disabled()) this.tabs.select(this.value());
  }
}

@Component({
  selector: 'ui-tab-panels',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-smz-part': 'panels', class: 'block pt-ui-tabs-panels' },
  template: '<ng-content />',
})
export class SmzTabPanelsComponent {
}

@Component({
  selector: 'ui-tab-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { role: 'tabpanel', '[class.hidden]': '!active()' },
  template: `
    @if (!tabs.lazy() || visited()) {
      @if (contentTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" />
      }
      @else {
        <ng-content />
      }
    }
  `,
})
export class SmzTabPanelComponent {
  public readonly value = input.required<SmzTabValue>();

  protected readonly tabs = inject(SmzTabsComponent);
  protected readonly active = computed(() => this.tabs.value() === this.value());
  protected readonly visited = signal(false);
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly contentTemplate = computed(() => smzFindTemplate(this.templates(), 'content'));

  constructor() {
    // Lazy: o painel passa a existir na primeira vez que fica ativo e permanece criado depois.
    effect(() => {
      if (this.active()) this.visited.set(true);
    });
  }
}
