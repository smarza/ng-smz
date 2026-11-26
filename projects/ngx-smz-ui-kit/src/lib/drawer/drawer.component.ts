/* eslint-disable max-len -- classes Tailwind nos templates */
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { NgStyle, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  computed,
  contentChildren,
  effect,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { filter } from 'rxjs';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzZIndex } from '../core/zindex';
import { smzInheritThemeScope } from '../theme/theme-scope';

export type SmzDrawerPosition = 'left' | 'right' | 'top' | 'bottom' | 'full';

const PANEL_BY_POSITION: Record<SmzDrawerPosition, string> = {
  left: 'h-screen w-80 max-w-full',
  right: 'h-screen w-80 max-w-full',
  top: 'h-80 max-h-full w-screen',
  bottom: 'h-80 max-h-full w-screen',
  full: 'h-screen w-screen',
};

/**
 * Painel lateral deslizante. Substitui o `p-drawer` do PrimeNG.
 *
 * <ui-drawer [(visible)]="aberto" position="right" header="Filtros">conteudo</ui-drawer>
 */
@Component({
  selector: 'ui-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgStyle, NgTemplateOutlet],
  template: `
    <ng-template #panel>
      <aside
        role="dialog"
        aria-modal="true"
        class="pointer-events-auto flex flex-col border-ui-line bg-ui-surface-2 font-ui text-ui-fg shadow-overlay"
        [class]="panelClasses()"
        [ngStyle]="style()"
      >
        @if (headerTemplate(); as headerTpl) {
          <div class="border-b border-ui-line px-4 py-3"><ng-container [ngTemplateOutlet]="headerTpl" /></div>
        }
        @else if (header() || showCloseIcon()) {
          <div class="flex items-center justify-between gap-4 border-b border-ui-line px-4 py-3">
            <span class="text-ui-lg font-medium">{{ header() }}</span>
            @if (showCloseIcon()) {
              <button
                type="button"
                class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ui-fg-muted transition-colors duration-ui hover:bg-ui-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus"
                aria-label="Fechar"
                (click)="close()"
              >
                <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
                </svg>
              </button>
            }
          </div>
        }
        <div class="min-h-0 flex-1 overflow-auto"><ng-content /></div>
        @if (footerTemplate(); as footerTpl) {
          <div class="border-t border-ui-line px-4 py-3"><ng-container [ngTemplateOutlet]="footerTpl" /></div>
        }
      </aside>
    </ng-template>
  `,
})
export class SmzDrawerComponent implements OnDestroy {
  public readonly visible = model(false);
  public readonly position = input<SmzDrawerPosition>('left');
  public readonly fullScreen = input(false, { transform: booleanAttribute });
  public readonly header = input<string | null | undefined>('');
  public readonly modal = input(true, { transform: booleanAttribute });
  public readonly dismissible = input(true, { transform: booleanAttribute });
  public readonly closeOnEscape = input(true, { transform: booleanAttribute });
  public readonly showCloseIcon = input(true, { transform: booleanAttribute });
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceitos por compatibilidade com o `p-drawer`; sem efeito neste componente. */
  public readonly blockScroll = input(true, { transform: booleanAttribute });
  public readonly ariaCloseLabel = input<string | null | undefined>('');
  public readonly appendTo = input<unknown>(undefined);

  public readonly shown = output<void>();
  public readonly hidden = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));

  protected readonly effectivePosition = computed<SmzDrawerPosition>(() => (this.fullScreen() ? 'full' : this.position() ?? 'left'));
  protected readonly panelClasses = computed(() => {
    const position = this.effectivePosition();
    const edge = position === 'left' ? 'border-r' : position === 'right' ? 'border-l' : position === 'top' ? 'border-b' : position === 'bottom' ? 'border-t' : '';
    return `${PANEL_BY_POSITION[position]} ${edge} ${this.styleClass() ?? ''}`.trim();
  });

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;

  constructor() {
    effect(() => {
      if (this.visible()) this.open();
      else this.dispose();
    });
  }

  public close(): void {
    this.visible.set(false);
  }

  public ngOnDestroy(): void {
    this.dispose();
  }

  private open(): void {
    if (this.overlayRef) return;

    const position = this.effectivePosition();
    const strategy = this.overlay.position().global();
    if (position === 'left' || position === 'full' || position === 'top') strategy.top('0').left('0');
    if (position === 'right') strategy.top('0').right('0');
    if (position === 'bottom') strategy.bottom('0').left('0');

    this.overlayRef = this.overlay.create({
      hasBackdrop: this.modal(),
      positionStrategy: strategy,
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });

    SmzZIndex.set('modal', this.overlayRef.hostElement, 1100);
    smzInheritThemeScope(this.overlayRef, this.host.nativeElement);
    if (this.overlayRef.backdropElement) {
      this.overlayRef.backdropElement.style.zIndex = String(SmzZIndex.get(this.overlayRef.hostElement) - 1);
    }

    if (this.closeOnEscape()) {
      this.overlayRef.keydownEvents().pipe(filter((event) => event.key === 'Escape')).subscribe(() => this.close());
    }
    if (this.modal() && this.dismissible()) {
      this.overlayRef.backdropClick().subscribe(() => this.close());
    }

    this.overlayRef.attach(new TemplatePortal(this.panel(), this.viewContainer));
    this.forwardTestId();
    this.shown.emit();
  }

  private dispose(): void {
    if (!this.overlayRef) return;
    SmzZIndex.clear(this.overlayRef.hostElement);
    this.overlayRef.dispose();
    this.overlayRef = undefined;
    this.hidden.emit();
  }

  /** O `data-testid` posto no hospedeiro vai para o painel renderizado no overlay (usado nos testes e2e). */
  private forwardTestId(): void {
    const testId = this.host.nativeElement.getAttribute('data-testid');
    if (testId) this.overlayRef?.overlayElement.querySelector('[role="dialog"]')?.setAttribute('data-testid', testId);
  }
}
