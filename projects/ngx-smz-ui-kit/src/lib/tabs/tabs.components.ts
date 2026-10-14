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
  host: { class: 'block font-ui text-ui-fg' },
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
  host: { role: 'tablist', class: 'flex flex-wrap border-b border-ui-line' },
  template: '<ng-content />',
})
export class SmzTabListComponent {
}

@Component({
  selector: 'ui-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'tab',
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
      'inline-flex -mb-px items-center gap-2 border-b-2 px-4 py-3 text-ui-md font-medium transition-colors duration-ui focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-focus ' +
      (this.disabled() ? 'cursor-not-allowed opacity-50 ' : 'cursor-pointer ') +
      (this.active() ? 'border-ui-primary text-ui-primary' : 'border-transparent text-ui-fg-muted hover:text-ui-fg'),
  );

  protected activate(event?: Event): void {
    event?.preventDefault();
    if (!this.disabled()) this.tabs.select(this.value());
  }
}

@Component({
  selector: 'ui-tab-panels',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block pt-4' },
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
