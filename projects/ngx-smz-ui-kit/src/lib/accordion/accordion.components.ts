/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, inject, input, model, output } from '@angular/core';

export type SmzAccordionValue = string | number;

/**
 * Acordeao. Substitui o `p-accordion` / `p-accordion-panel` / `p-accordion-header` / `p-accordion-content` do PrimeNG.
 *
 * <ui-accordion [multiple]="true">
 *   <ui-accordion-panel [value]="1"><ui-accordion-header>Titulo</ui-accordion-header><ui-accordion-content>...</ui-accordion-content></ui-accordion-panel>
 * </ui-accordion>
 */
@Component({
  selector: 'ui-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block overflow-hidden rounded-control border border-ui-line font-ui text-ui-fg' },
  template: '<ng-content />',
})
export class SmzAccordionComponent {
  public readonly value = model<SmzAccordionValue | SmzAccordionValue[] | null>(null);
  public readonly multiple = input(false, { transform: booleanAttribute });
  /** Um painel foi aberto (equivale ao `onOpen` do `p-accordion`). */
  public readonly opened = output<{ value: SmzAccordionValue }>();
  /** Um painel foi fechado (equivale ao `onClose`). */
  public readonly closed = output<{ value: SmzAccordionValue }>();
  /** Aceito por compatibilidade com o `p-accordion`; sem efeito. */
  public readonly transitionOptions = input<string | null | undefined>(null);

  public isOpen(value: SmzAccordionValue): boolean {
    const current = this.value();
    return Array.isArray(current) ? current.includes(value) : current === value;
  }

  public toggle(value: SmzAccordionValue): void {
    const open = this.isOpen(value);
    (open ? this.closed : this.opened).emit({ value });
    if (this.multiple()) {
      const current = Array.isArray(this.value()) ? (this.value() as SmzAccordionValue[]) : this.value() === null ? [] : [this.value() as SmzAccordionValue];
      this.value.set(open ? current.filter((entry) => entry !== value) : [...current, value]);
    }
    else {
      this.value.set(open ? null : value);
    }
  }
}

@Component({
  selector: 'ui-accordion-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block border-b border-ui-line last:border-b-0' },
  template: '<ng-content />',
})
export class SmzAccordionPanelComponent {
  public readonly value = input.required<SmzAccordionValue>();

  private readonly accordion = inject(SmzAccordionComponent);
  public readonly open = computed(() => this.accordion.isOpen(this.value()));

  public toggle(): void {
    this.accordion.toggle(this.value());
  }
}

@Component({
  selector: 'ui-accordion-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'button',
    tabindex: '0',
    '[attr.aria-expanded]': 'panel.open()',
    class: 'flex w-full cursor-pointer items-center justify-between gap-2 bg-ui-surface-1 px-4 py-3 text-ui-md font-medium transition-colors duration-ui hover:bg-ui-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-focus',
    '(click)': 'panel.toggle()',
    '(keydown.enter)': 'panel.toggle()',
    '(keydown.space)': 'panel.toggle(); $event.preventDefault()',
  },
  template: `
    <span class="min-w-0 flex-1"><ng-content /></span>
    <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ui-fg-muted transition-transform duration-ui" [class.rotate-180]="panel.open()" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
})
export class SmzAccordionHeaderComponent {
  protected readonly panel = inject(SmzAccordionPanelComponent);
}

@Component({
  selector: 'ui-accordion-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'region', '[class.hidden]': '!panel.open()', class: 'block px-4 py-3' },
  template: '<ng-content />',
})
export class SmzAccordionContentComponent {
  protected readonly panel = inject(SmzAccordionPanelComponent);
}
