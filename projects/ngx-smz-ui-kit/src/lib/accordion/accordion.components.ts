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
  host: { 'data-smz-part': 'root', class: 'block overflow-hidden rounded-ui-accordion border border-ui-accordion font-ui text-ui-accordion' },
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
  host: { 'data-smz-part': 'panel', class: 'block border-b border-ui-accordion-panel last:border-b-0' },
  template: '<ng-content />',
})
export class SmzAccordionPanelComponent {
  public readonly value = input.required<SmzAccordionValue>();
  /** Trava o painel: o cabeçalho ignora clique e teclado e sai da ordem de foco. O valor definido por código continua valendo. */
  public readonly disabled = input(false, { transform: booleanAttribute });

  private readonly accordion = inject(SmzAccordionComponent);
  public readonly open = computed(() => this.accordion.isOpen(this.value()));

  public toggle(event?: Event): void {
    event?.preventDefault();
    if (this.disabled()) return;
    this.accordion.toggle(this.value());
  }
}

@Component({
  selector: 'ui-accordion-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'button',
    // Desabilitado: sem tabindex, o cabeçalho não recebe foco nem pelo Tab nem pelo clique do mouse.
    '[attr.tabindex]': 'panel.disabled() ? null : 0',
    '[attr.aria-expanded]': 'panel.open()',
    '[attr.aria-disabled]': 'panel.disabled() || null',
    'data-smz-part': 'header',
    '[class]': 'classes()',
    '(click)': 'panel.toggle()',
    '(keydown.enter)': 'panel.toggle()',
    '(keydown.space)': 'panel.toggle($event)',
  },
  template: `
    <span class="min-w-0 flex-1"><ng-content /></span>
    <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ui-accordion-header-icon transition-transform duration-ui-accordion-header" [class.rotate-180]="panel.open()" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
})
export class SmzAccordionHeaderComponent {
  protected readonly panel = inject(SmzAccordionPanelComponent);
  protected readonly classes = computed(
    () =>
      'flex w-full items-center justify-between gap-ui-accordion-header bg-ui-accordion-header px-ui-accordion-header-x py-ui-accordion-header-y text-ui-accordion-header-size font-ui-accordion-header ' +
      'transition-colors duration-ui-accordion-header focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ui-accordion-header-focus ' +
      (this.panel.disabled() ? 'cursor-not-allowed opacity-ui-accordion-header-disabled' : 'cursor-pointer hover:bg-ui-accordion-header-hover'),
  );
}

@Component({
  selector: 'ui-accordion-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'region', 'data-smz-part': 'content', '[class.hidden]': '!panel.open()', class: 'block px-ui-accordion-content-x py-ui-accordion-content-y' },
  template: '<ng-content />',
})
export class SmzAccordionContentComponent {
  protected readonly panel = inject(SmzAccordionPanelComponent);
}
