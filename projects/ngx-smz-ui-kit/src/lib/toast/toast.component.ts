import { NgClass, NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, computed, effect, inject, input, viewChild } from '@angular/core';
import { SmzSeverity } from '../core/severity';
import { SmzMessageService, SmzToastMessage } from './message.service';

export type SmzToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'center';

const POSITION_CLASSES: Record<SmzToastPosition, string> = {
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
  center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center',
};

const SEVERITY_TONE: Record<string, SmzSeverity> = {
  success: 'success',
  info: 'primary',
  warn: 'warning',
  error: 'danger',
  secondary: 'secondary',
  contrast: 'secondary',
};

/**
 * Fundo opaco (surface-2) com tinta da severidade por cima (gradiente de uma cor so) e faixa lateral na cor da severidade.
 * O texto e o icone usam `text-ui-fg` (contraste AA em qualquer tema); a severidade fica na tinta, na borda e na faixa.
 * Strings literais para o Tailwind encontrar no scan.
 */
const TOAST_TONE: Record<SmzSeverity, string> = {
  primary: 'border-ui-primary/50 border-l-ui-primary bg-[linear-gradient(rgb(var(--smz-color-primary)/0.12),rgb(var(--smz-color-primary)/0.12))]',
  secondary: 'border-ui-line-strong border-l-ui-fg-muted bg-[linear-gradient(rgb(var(--smz-color-fg-muted)/0.1),rgb(var(--smz-color-fg-muted)/0.1))]',
  success: 'border-ui-success/50 border-l-ui-success bg-[linear-gradient(rgb(var(--smz-color-success)/0.12),rgb(var(--smz-color-success)/0.12))]',
  warning: 'border-ui-warning/60 border-l-ui-warning bg-[linear-gradient(rgb(var(--smz-color-warning)/0.14),rgb(var(--smz-color-warning)/0.14))]',
  danger: 'border-ui-danger/50 border-l-ui-danger bg-[linear-gradient(rgb(var(--smz-color-danger)/0.12),rgb(var(--smz-color-danger)/0.12))]',
};

const DEFAULT_LIFE = 3000;

/**
 * Container de toasts: exibe as mensagens do `SmzMessageService`. Substitui o `p-toast` do PrimeNG.
 *
 * <ui-toast position="bottom-right" />
 */
@Component({
  selector: 'ui-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle],
  template: `
    <!-- Camada na top layer (Popover API): overlays do CDK (drawer/dialog) ficam la e z-index nao os supera. -->
    <div #layer popover="manual" class="pointer-events-none fixed inset-0 m-0 h-full w-full overflow-visible border-0 bg-transparent p-0">
    <div
      class="pointer-events-none fixed z-[2000] flex w-80 max-w-[95vw] flex-col gap-2"
      [class]="positionClasses()"
      [ngClass]="styleClass()"
      [ngStyle]="style()"
    >
      @for (message of visibleMessages(); track message.id) {
        <div
          role="alert"
          aria-live="assertive"
          class="pointer-events-auto flex items-start gap-3 rounded-overlay border border-l-4 bg-ui-surface-2 px-4 py-3 font-ui text-ui-fg shadow-overlay"
          [class]="toneClasses(message)"
          [ngClass]="message.styleClass"
          (mouseenter)="pause(message)"
          (mouseleave)="resume(message)"
        >
          @if (message.icon) {
            <i [class]="message.icon" aria-hidden="true"></i>
          }
          <div class="min-w-0 flex-1" [ngClass]="message.contentStyleClass">
            @if (message.summary) {
              <div class="text-ui-md font-medium">{{ message.summary }}</div>
            }
            @if (message.detail) {
              <div class="text-ui-sm">{{ message.detail }}</div>
            }
          </div>
          @if (message.closable !== false) {
            <button
              type="button"
              class="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-ui-fg-muted transition-colors duration-ui
                hover:bg-ui-fg/10 hover:text-ui-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus"
              aria-label="Fechar"
              (click)="close(message)"
            >
              <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
              </svg>
            </button>
          }
        </div>
      }
    </div>
    </div>
  `,
})
export class SmzToastContainerComponent {
  public readonly position = input<SmzToastPosition>('top-right');
  public readonly key = input<string | null | undefined>(undefined);
  public readonly life = input(DEFAULT_LIFE);
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');

  private readonly service = inject(SmzMessageService);
  private readonly timers = new Map<unknown, { handle: ReturnType<typeof setTimeout>; start: number; remaining: number }>();

  protected readonly positionClasses = computed(() => POSITION_CLASSES[this.position()] ?? POSITION_CLASSES['top-right']);
  protected readonly visibleMessages = computed(() => {
    const key = this.key();
    return this.service.messages().filter((message) => (key ? message.key === key : !message.key));
  });

  private readonly layer = viewChild<ElementRef<HTMLElement & { showPopover?: () => void; hidePopover?: () => void }>>('layer');

  constructor() {
    effect(() => {
      for (const message of this.visibleMessages()) this.schedule(message);
    });
    // Abre a camada quando ha mensagens (reabrindo a cada mudanca para ficar acima de overlays abertos depois) e fecha quando nao ha.
    effect(() => {
      const count = this.visibleMessages().length;
      const element = this.layer()?.nativeElement;
      if (!element || typeof element.showPopover !== 'function') return;
      try {
        if (element.matches(':popover-open')) element.hidePopover?.();
        if (count > 0) element.showPopover();
      }
      catch {
        /* sem suporte: segue com z-index */
      }
    });

    inject(DestroyRef).onDestroy(() => this.timers.forEach((timer) => clearTimeout(timer.handle)));
  }

  protected toneClasses(message: SmzToastMessage): string {
    const tone = SEVERITY_TONE[message.severity ?? 'info'] ?? 'primary';
    return TOAST_TONE[tone] ?? TOAST_TONE.primary;
  }

  protected close(message: SmzToastMessage): void {
    this.clearTimer(message);
    this.service.remove(message);
  }

  protected pause(message: SmzToastMessage): void {
    const timer = this.timers.get(message.id);
    if (!timer) return;
    clearTimeout(timer.handle);
    timer.remaining -= Date.now() - timer.start;
  }

  protected resume(message: SmzToastMessage): void {
    const timer = this.timers.get(message.id);
    if (!timer || message.sticky) return;
    this.arm(message, Math.max(timer.remaining, 500));
  }

  private schedule(message: SmzToastMessage): void {
    if (message.sticky || this.timers.has(message.id)) return;
    this.arm(message, message.life ?? this.life());
  }

  private arm(message: SmzToastMessage, duration: number): void {
    const handle = setTimeout(() => this.close(message), duration);
    this.timers.set(message.id, { handle, start: Date.now(), remaining: duration });
  }

  private clearTimer(message: SmzToastMessage): void {
    const timer = this.timers.get(message.id);
    if (timer) clearTimeout(timer.handle);
    this.timers.delete(message.id);
  }
}
