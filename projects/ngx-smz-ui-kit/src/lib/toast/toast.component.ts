import { NgClass, NgStyle } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { SmzSeverity } from '../core/severity';
import { SMZ_TOAST_DEFAULTS, SmzMessageService, SmzToastMessage, smzResolveToastDefaults } from './message.service';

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

/** De onde o toast entra: do lado da tela em que o container esta. */
const ENTER_OFFSET: Record<SmzToastPosition, { x: number; y: number }> = {
  'top-left': { x: -28, y: 0 },
  'top-center': { x: 0, y: -18 },
  'top-right': { x: 28, y: 0 },
  'bottom-left': { x: -28, y: 0 },
  'bottom-center': { x: 0, y: 18 },
  'bottom-right': { x: 28, y: 0 },
  center: { x: 0, y: 0 },
};

const SEVERITY_TONE: Record<string, SmzSeverity> = {
  success: 'success',
  info: 'primary',
  warn: 'warning',
  error: 'danger',
  secondary: 'secondary',
  contrast: 'secondary',
};

interface ToastTone {
  /** Card: fundo opaco (surface-2) com tinta leve da severidade por cima (gradiente de uma cor so) e borda na cor. */
  card: string;
  /** Circulo do icone e contador: cor cheia da severidade. */
  solid: string;
  track: string;
  fill: string;
  action: string;
}

/**
 * O texto usa `text-ui-fg` / `text-ui-fg-muted` sobre fundo opaco (contraste AA em qualquer tema); a severidade fica
 * no icone, na barra e na tinta. Strings literais para o Tailwind encontrar no scan.
 */
const TOAST_TONE: Record<SmzSeverity, ToastTone> = {
  primary: {
    card: 'border-ui-toast-primary bg-[linear-gradient(rgb(var(--smz-color-primary)/0.07),rgb(var(--smz-color-primary)/0.07))]',
    solid: 'bg-ui-toast-primary-solid text-ui-toast-primary-solid',
    track: 'bg-ui-primary/20',
    fill: 'bg-ui-toast-primary-solid',
    action: 'border-ui-toast-primary-action hover:bg-ui-toast-primary-action-hover',
  },
  secondary: {
    card: 'border-ui-toast-secondary bg-[linear-gradient(rgb(var(--smz-color-fg-muted)/0.07),rgb(var(--smz-color-fg-muted)/0.07))]',
    solid: 'bg-ui-toast-secondary-solid text-ui-toast-secondary-solid',
    track: 'bg-ui-fg-muted/20',
    fill: 'bg-ui-toast-secondary-solid',
    action: 'border-ui-toast-secondary-action hover:bg-ui-toast-secondary-action-hover',
  },
  success: {
    card: 'border-ui-toast-success bg-[linear-gradient(rgb(var(--smz-color-success)/0.07),rgb(var(--smz-color-success)/0.07))]',
    solid: 'bg-ui-toast-success-solid text-ui-toast-success-solid',
    track: 'bg-ui-success/20',
    fill: 'bg-ui-toast-success-solid',
    action: 'border-ui-toast-success-action hover:bg-ui-toast-success-action-hover',
  },
  warning: {
    card: 'border-ui-toast-warning bg-[linear-gradient(rgb(var(--smz-color-warning)/0.09),rgb(var(--smz-color-warning)/0.09))]',
    solid: 'bg-ui-toast-warning-solid text-ui-toast-warning-solid',
    track: 'bg-ui-warning/25',
    fill: 'bg-ui-toast-warning-solid',
    action: 'border-ui-toast-warning-action hover:bg-ui-toast-warning-action-hover',
  },
  danger: {
    card: 'border-ui-toast-danger bg-[linear-gradient(rgb(var(--smz-color-danger)/0.07),rgb(var(--smz-color-danger)/0.07))]',
    solid: 'bg-ui-toast-danger-solid text-ui-toast-danger-solid',
    track: 'bg-ui-danger/20',
    fill: 'bg-ui-toast-danger-solid',
    action: 'border-ui-toast-danger-action hover:bg-ui-toast-danger-action-hover',
  },
};

const SWIPE_DISMISS = 80;

/** Inputs opcionais: ausente (`undefined`) significa "usa o padrao global". */
const optionalNumber = (value: unknown): number | undefined => (value === undefined || value === null || value === '' ? undefined : numberAttribute(value));
const optionalBoolean = (value: unknown): boolean | undefined => (value === undefined || value === null ? undefined : booleanAttribute(value));

function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Relogio do toast: a barra que encolhe E o fechamento sao a mesma animacao (Web Animations API), entao nunca
 * dessincronizam. Pausar e pausar a animacao; `expired` dispara quando ela termina.
 * Nao usa animacao CSS de proposito: resets globais de `prefers-reduced-motion` (`animation-duration: 0.01ms !important`)
 * fechariam o toast na hora. Sem `Element.animate` (SSR, testes) cai para `setTimeout`.
 */
@Directive({ selector: '[smzToastLife]' })
export class SmzToastLifeDirective {
  /** Tempo de vida em ms. */
  public readonly duration = input.required<number>({ alias: 'smzToastLife' });
  public readonly paused = input(false);
  /** Mudou: reinicia do zero (mensagem atualizada ou repetida). */
  public readonly revision = input<unknown>(0);
  public readonly expired = output<void>();

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private animation?: Animation;
  private timer?: ReturnType<typeof setTimeout>;
  private remaining = 0;
  private startedAt = 0;

  constructor() {
    effect(() => {
      this.revision();
      const duration = this.duration();
      untracked(() => this.start(duration));
    });
    effect(() => {
      const paused = this.paused();
      untracked(() => (paused ? this.pause() : this.resume()));
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private start(duration: number): void {
    this.stop();
    const life = Math.max(0, duration);
    if (typeof this.element.animate === 'function') {
      this.animation = this.element.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: life, easing: 'linear', fill: 'forwards' });
      this.animation.onfinish = (): void => this.expired.emit();
      if (this.paused()) this.animation.pause();
      return;
    }
    this.remaining = life;
    if (!this.paused()) this.arm();
  }

  private pause(): void {
    if (this.animation) {
      if (this.animation.playState === 'running') this.animation.pause();
      return;
    }
    if (this.timer === undefined) return;
    clearTimeout(this.timer);
    this.timer = undefined;
    this.remaining = Math.max(0, this.remaining - (Date.now() - this.startedAt));
  }

  private resume(): void {
    if (this.animation) {
      if (this.animation.playState === 'paused') this.animation.play();
      return;
    }
    if (this.timer === undefined && this.remaining > 0) this.arm();
  }

  private arm(): void {
    this.startedAt = Date.now();
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.remaining = 0;
      this.expired.emit();
    }, this.remaining);
  }

  private stop(): void {
    if (this.animation) {
      this.animation.onfinish = null;
      this.animation.cancel();
      this.animation = undefined;
    }
    clearTimeout(this.timer);
    this.timer = undefined;
  }
}

/** Animacao de entrada do toast (uma vez, quando o elemento nasce): desliza do lado do container com fade. */
@Directive({ selector: '[smzToastEnter]' })
export class SmzToastEnterDirective {
  public readonly offset = input<{ x: number; y: number }>({ x: 0, y: 0 }, { alias: 'smzToastEnter' });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let played = false;
    effect(() => {
      const { x, y } = this.offset();
      if (played || typeof element.animate !== 'function') return;
      played = true;
      if (prefersReducedMotion()) {
        element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
        return;
      }
      element.animate(
        [{ opacity: 0, transform: `translate(${x}px, ${y}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      );
    });
  }
}

/**
 * Container de toasts: exibe as mensagens do `SmzMessageService`. Substitui o `p-toast` do PrimeNG.
 *
 * <ui-toast position="bottom-right" />
 *
 * Cada toast tem icone da severidade, barra de progresso do tempo de vida (pausa com mouse/foco sobre a pilha e com a
 * aba em segundo plano), animacao de entrada/saida e, opcionalmente, um botao de acao.
 */
@Component({
  selector: 'ui-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle, SmzToastLifeDirective, SmzToastEnterDirective],
  template: `
    <!-- Camada na top layer (Popover API): overlays do CDK (drawer/dialog) ficam la e z-index nao os supera. -->
    <div #layer popover="manual" class="pointer-events-none fixed inset-0 m-0 h-full w-full overflow-visible border-0 bg-transparent p-0">
    <div
      #stack
      data-smz-part="stack"
      class="pointer-events-none fixed z-ui-toast flex w-ui-toast max-w-ui-toast-max flex-col"
      [class]="positionClasses()"
      [ngClass]="styleClass()"
      [ngStyle]="style()"
      [attr.data-paused]="hovered() || focused() || hidden()"
      (mouseenter)="hovered.set(true)"
      (mouseleave)="hovered.set(false)"
      (focusin)="focused.set(true)"
      (focusout)="onFocusOut($event)"
    >
      @for (message of shownMessages(); track message.id) {
        <!-- O espaco entre toasts e padding do slot (nao gap): o mouse atravessa a pilha sem "sair" dela. -->
        <div class="pointer-events-auto w-full pb-ui-toast-slot" data-part="slot" [attr.data-toast-id]="message.id">
          <div
            data-smz-part="card"
            class="relative flex touch-pan-y items-start gap-ui-toast-card overflow-hidden rounded-ui-toast-card border bg-ui-toast-card
              py-ui-toast-card-y pl-ui-toast-card-start-x pr-ui-toast-card-x font-ui text-ui-toast-card shadow-ui-toast-card"
            [class]="tone(message).card"
            [ngClass]="message.styleClass"
            [style.padding-bottom.px]="hasLife(message) ? 15 : null"
            [attr.role]="isAssertive(message) ? 'alert' : 'status'"
            [attr.aria-live]="isAssertive(message) ? 'assertive' : 'polite'"
            aria-atomic="true"
            [attr.data-severity]="message.severity ?? 'info'"
            [attr.data-loading]="message.loading ? 'true' : null"
            [smzToastEnter]="enterOffset()"
            (keydown.escape)="close(message)"
            (pointerdown)="onPointerDown($event, message)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="onPointerUp($event, message)"
            (pointercancel)="onPointerUp($event, message)"
          >
            @if (message.loading) {
              <span class="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center text-ui-toast-spinner" data-part="icon">
                <svg viewBox="0 0 24 24" class="h-[22px] w-[22px] animate-spin" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="3" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                </svg>
              </span>
            }
            @else {
              <span class="inline-flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-ui-toast-icon" data-part="icon" [class]="tone(message).solid">
                @if (message.icon) {
                  <i class="text-ui-toast-icon-size leading-none" [class]="message.icon" aria-hidden="true"></i>
                }
                @else {
                  <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                    @switch (iconOf(message)) {
                      @case ('success') {
                        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                      }
                      @case ('warning') {
                        <path d="M8 3.8v5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                        <circle cx="8" cy="11.8" r="1.15" fill="currentColor" />
                      }
                      @case ('danger') {
                        <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                      }
                      @default {
                        <path d="M8 7.2v4.3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                        <circle cx="8" cy="4.3" r="1.15" fill="currentColor" />
                      }
                    }
                  </svg>
                }
              </span>
            }

            <div data-smz-part="content" class="flex min-w-0 flex-1 flex-col gap-px self-center" [ngClass]="message.contentStyleClass">
              @if (message.summary) {
                <div class="flex items-center gap-ui-toast-summary text-ui-toast-summary-size font-ui-toast-summary" data-part="summary">
                  <span class="min-w-0 [overflow-wrap:anywhere]">{{ message.summary }}</span>
                  @if ((message.count ?? 1) > 1) {
                    <span data-part="count" [class]="countClasses(message)" [attr.aria-label]="message.count + ' vezes'">×{{ message.count }}</span>
                  }
                </div>
              }
              @if (message.detail) {
                <div class="text-ui-toast-detail-size [overflow-wrap:anywhere]" data-part="detail" [class]="message.summary ? 'text-ui-toast-detail' : 'text-ui-toast-card'">
                  {{ message.detail }}
                  @if (!message.summary && (message.count ?? 1) > 1) {
                    <span data-part="count" [class]="'ml-1 ' + countClasses(message)" [attr.aria-label]="message.count + ' vezes'">×{{ message.count }}</span>
                  }
                </div>
              }
              @if (message.action; as action) {
                <button
                  type="button"
                  class="mt-2 cursor-pointer self-start rounded-ui-toast-action border bg-transparent px-ui-toast-action-x py-ui-toast-action-y
                    text-ui-toast-action-size font-ui-toast-action text-ui-toast-action transition-colors duration-ui-toast-action
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-toast-focus"
                  data-part="action"
                  [class]="tone(message).action"
                  (click)="runAction(message)"
                >{{ action.label }}</button>
              }
            </div>

            @if (message.closable !== false) {
              <button
                type="button"
                data-smz-part="close"
                class="inline-flex h-[26px] w-[26px] shrink-0 cursor-pointer items-center justify-center rounded-ui-toast-close text-ui-toast-close transition-colors duration-ui-toast-close
                  hover:bg-ui-toast-close-hover hover:text-ui-toast-close-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-toast-focus"
                aria-label="Fechar"
                (click)="close(message)"
              >
                @if (message.closeIcon) {
                  <i [class]="message.closeIcon" aria-hidden="true"></i>
                }
                @else {
                  <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
                  </svg>
                }
              </button>
            }

            @if (hasLife(message)) {
              <!-- Sempre presente quando ha tempo de vida: com showProgress=false fica invisivel, mas continua sendo o relogio. -->
              <div
                class="absolute inset-x-0 bottom-0 transition-[height] duration-ui"
                aria-hidden="true"
                data-part="progress"
                [class]="tone(message).track"
                [class.opacity-0]="!showsProgress(message)"
                [style.height.px]="isPaused(message) ? 5 : 3"
              >
                <div
                  class="h-full origin-left"
                  data-part="progress-bar"
                  [class]="tone(message).fill"
                  [smzToastLife]="lifeOf(message)"
                  [paused]="isPaused(message)"
                  [revision]="message.revision ?? 0"
                  (expired)="close(message)"
                ></div>
              </div>
            }
          </div>
        </div>
      }
    </div>
    </div>
  `,
})
export class SmzToastContainerComponent {
  public readonly position = input<SmzToastPosition>('top-right');
  public readonly key = input<string | null | undefined>(undefined);
  /** Tempo de vida (ms) das mensagens sem `life`. Sem o input valem os padroes globais (3s; aviso e erro 6s). */
  public readonly life = input<number | undefined, unknown>(undefined, { transform: optionalNumber });
  /** Tempo de vida (ms) por severidade; tem precedencia sobre `life`. */
  public readonly lifeBySeverity = input<Partial<Record<string, number>> | null | undefined>(undefined);
  public readonly showProgress = input<boolean | undefined, unknown>(undefined, { transform: optionalBoolean });
  public readonly pauseOnHover = input<boolean | undefined, unknown>(undefined, { transform: optionalBoolean });
  /** Maximo de toasts visiveis; os excedentes entram quando abrir espaco (padrao 5). */
  public readonly maxVisible = input<number | undefined, unknown>(undefined, { transform: optionalNumber });
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');

  private readonly service = inject(SmzMessageService);
  private readonly providedDefaults = inject(SMZ_TOAST_DEFAULTS, { optional: true });
  private readonly leaving = new Set<unknown>();
  private drag?: { id: unknown; pointerId: number; startX: number; dx: number; element: HTMLElement };

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly hidden = signal(typeof document !== 'undefined' && document.visibilityState === 'hidden');

  protected readonly positionClasses = computed(() => POSITION_CLASSES[this.position()] ?? POSITION_CLASSES['top-right']);
  protected readonly enterOffset = computed(() => ENTER_OFFSET[this.position()] ?? ENTER_OFFSET['top-right']);
  protected readonly visibleMessages = computed(() => {
    const key = this.key();
    return this.service.messages().filter((message) => (key ? message.key === key : !message.key));
  });
  /** As primeiras `maxVisible`; o relogio das demais so comeca quando elas entram na tela. */
  protected readonly shownMessages = computed(() => {
    const max = this.maxVisible() ?? this.defaults.maxVisible;
    const messages = this.visibleMessages();
    return max > 0 ? messages.slice(0, max) : messages;
  });

  private readonly layer = viewChild<ElementRef<HTMLElement & { showPopover?: () => void; hidePopover?: () => void }>>('layer');
  private readonly stack = viewChild<ElementRef<HTMLElement>>('stack');

  private get defaults(): ReturnType<typeof smzResolveToastDefaults> {
    return smzResolveToastDefaults(this.providedDefaults);
  }

  constructor() {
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

    if (typeof document !== 'undefined') {
      // Aba em segundo plano: o tempo nao corre, para o usuario nao perder mensagens que venceriam sem ele ver.
      const onVisibility = (): void => this.hidden.set(document.visibilityState === 'hidden');
      document.addEventListener('visibilitychange', onVisibility);
      inject(DestroyRef).onDestroy(() => document.removeEventListener('visibilitychange', onVisibility));
    }
  }

  protected tone(message: SmzToastMessage): ToastTone {
    return TOAST_TONE[this.severityOf(message)] ?? TOAST_TONE.primary;
  }

  protected countClasses(message: SmzToastMessage): string {
    return `inline-block shrink-0 rounded-ui-toast-count px-ui-toast-count-x font-ui-mono text-ui-toast-count-size font-ui-toast-count leading-ui-toast-count ${this.tone(message).solid}`;
  }

  protected iconOf(message: SmzToastMessage): SmzSeverity {
    return this.severityOf(message);
  }

  /** Aviso e erro interrompem o leitor de tela (`alert`); o resto e anunciado quando ele estiver livre (`status`). */
  protected isAssertive(message: SmzToastMessage): boolean {
    return !message.loading && (message.severity === 'warn' || message.severity === 'error');
  }

  protected hasLife(message: SmzToastMessage): boolean {
    return !message.sticky && !message.loading;
  }

  protected showsProgress(message: SmzToastMessage): boolean {
    return message.showProgress ?? this.showProgress() ?? this.defaults.showProgress;
  }

  protected lifeOf(message: SmzToastMessage): number {
    if (typeof message.life === 'number') return message.life;
    const severity = message.severity ?? 'info';
    const fromInput = this.lifeBySeverity()?.[severity] ?? this.life();
    if (typeof fromInput === 'number') return fromInput;
    return this.defaults.lifeBySeverity[severity] ?? this.defaults.life;
  }

  /** Mouse ou foco em qualquer toast seguram a pilha inteira: os de baixo nao somem nem pulam embaixo do cursor. */
  protected isPaused(message: SmzToastMessage): boolean {
    if (this.hidden()) return true;
    const pausable = message.pauseOnHover ?? this.pauseOnHover() ?? this.defaults.pauseOnHover;
    return pausable && (this.hovered() || this.focused());
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    this.focused.set(!!next && !!this.stack()?.nativeElement.contains(next));
  }

  protected runAction(message: SmzToastMessage): void {
    const action = message.action;
    if (!action) return;
    action.callback();
    if (action.closeOnClick !== false) this.close(message);
  }

  /** Fecha com animacao de saida (fade + leve escala, depois a altura colapsa) e so entao remove a mensagem. */
  protected close(message: SmzToastMessage): void {
    if (this.leaving.has(message.id)) return;
    const slot = this.slotOf(message);
    const card = slot?.firstElementChild as HTMLElement | null;
    if (!slot || !card || typeof card.animate !== 'function') {
      this.remove(message);
      return;
    }

    this.leaving.add(message.id);
    card.style.pointerEvents = 'none';
    const reduced = prefersReducedMotion();
    const fade = card.animate(
      reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.96)' }],
      { duration: 160, easing: 'ease-in', fill: 'forwards' },
    );
    fade.onfinish = (): void => {
      if (reduced) {
        this.remove(message);
        return;
      }
      const height = slot.getBoundingClientRect().height;
      slot.style.overflow = 'hidden';
      const collapse = slot.animate(
        [{ height: `${height}px`, paddingBottom: getComputedStyle(slot).paddingBottom }, { height: '0px', paddingBottom: '0px' }],
        { duration: 160, easing: 'ease-out', fill: 'forwards' },
      );
      collapse.onfinish = (): void => this.remove(message);
      collapse.oncancel = (): void => this.remove(message);
    };
    fade.oncancel = (): void => this.remove(message);
  }

  protected onPointerDown(event: PointerEvent, message: SmzToastMessage): void {
    // Arrastar para dispensar so em toque/caneta; com mouse existe o botao de fechar.
    if (event.pointerType === 'mouse' || (event.target as Element | null)?.closest('button, a')) return;
    this.drag = { id: message.id, pointerId: event.pointerId, startX: event.clientX, dx: 0, element: event.currentTarget as HTMLElement };
  }

  protected onPointerMove(event: PointerEvent): void {
    const drag = this.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.dx = event.clientX - drag.startX;
    drag.element.style.transform = `translateX(${drag.dx}px)`;
    drag.element.style.opacity = String(Math.max(0.3, 1 - Math.abs(drag.dx) / 240));
  }

  protected onPointerUp(event: PointerEvent, message: SmzToastMessage): void {
    const drag = this.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    this.drag = undefined;
    if (event.type === 'pointerup' && Math.abs(drag.dx) >= SWIPE_DISMISS) {
      this.remove(message);
      return;
    }
    drag.element.style.transform = '';
    drag.element.style.opacity = '';
  }

  private remove(message: SmzToastMessage): void {
    this.leaving.delete(message.id);
    this.service.remove(message);
    // O elemento sob o mouse/foco sumiu sem `mouseleave`/`focusout`: confere o estado real para a pilha nao ficar presa em pausa.
    setTimeout(() => {
      const stack = this.stack()?.nativeElement;
      if (!stack) return;
      if (this.focused() && !stack.contains(document.activeElement)) this.focused.set(false);
      if (this.hovered() && !stack.matches(':hover')) this.hovered.set(false);
    }, 50);
  }

  private slotOf(message: SmzToastMessage): HTMLElement | null {
    const slots = this.stack()?.nativeElement.querySelectorAll<HTMLElement>('[data-part="slot"]');
    return Array.from(slots ?? []).find((slot) => slot.getAttribute('data-toast-id') === String(message.id)) ?? null;
  }

  private severityOf(message: SmzToastMessage): SmzSeverity {
    return SEVERITY_TONE[message.severity ?? 'info'] ?? 'primary';
  }
}
