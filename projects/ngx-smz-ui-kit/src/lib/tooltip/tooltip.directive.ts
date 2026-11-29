import { ConnectedPosition, ConnectionPositionPair, FlexibleConnectedPositionStrategy, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  Directive,
  ElementRef,
  EnvironmentProviders,
  InjectionToken,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  computed,
  inject,
  input,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';
import { smzInheritThemeScope } from '../theme/theme-scope';

export type SmzTooltipPosition = 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
export type SmzTooltipEvent = 'hover' | 'focus' | 'both';
export type SmzTooltipVariant = 'dark' | 'light';
export type SmzTooltipSide = 'top' | 'bottom' | 'left' | 'right';
export type SmzTooltipContent = string | TemplateRef<unknown> | null | undefined;

export interface SmzTooltipOptions {
  tooltipPosition?: SmzTooltipPosition;
  showDelay?: number;
  hideDelay?: number;
  tooltipEvent?: SmzTooltipEvent;
  escape?: boolean;
  tooltipStyleClass?: string;
  tooltipZIndex?: string | number;
  tooltipDisabled?: boolean;
  /** Linha em destaque acima do texto. */
  tooltipTitle?: string;
  /** Atalho de teclado exibido como chips, ex.: `Ctrl+S`. */
  tooltipShortcut?: string;
  tooltipVariant?: SmzTooltipVariant;
  tooltipSeverity?: SmzSeverity | SmzLegacySeverity | null;
  tooltipArrow?: boolean;
  /** Mostra apenas quando o conteudo do host esta cortado (`text-overflow: ellipsis`, `line-clamp`). */
  tooltipOnOverflow?: boolean;
}

/** Padroes globais do tooltip (ver `provideSmzTooltipDefaults`). */
export interface SmzTooltipDefaults {
  variant: SmzTooltipVariant;
  arrow: boolean;
  /** Espera (ms) antes de abrir por hover. Foco de teclado e toque longo abrem sem espera. */
  showDelay: number;
  hideDelay: number;
  /** Depois que um tooltip fecha, os proximos abrem na hora durante essa janela (ms). `0` desliga o aquecimento. */
  warmupWindow: number;
  tooltipEvent: SmzTooltipEvent;
  position: SmzTooltipPosition;
}

export const SMZ_TOOLTIP_DEFAULT_OPTIONS: SmzTooltipDefaults = {
  variant: 'dark',
  arrow: true,
  showDelay: 300,
  hideDelay: 0,
  warmupWindow: 500,
  tooltipEvent: 'both',
  position: 'top',
};

export const SMZ_TOOLTIP_DEFAULTS = new InjectionToken<Partial<SmzTooltipDefaults>>('SMZ_TOOLTIP_DEFAULTS');

/**
 * Padroes globais do `smzTooltip` (variante, seta, atrasos, janela de aquecimento).
 *
 * providers: [provideSmzTooltipDefaults({ variant: 'light', showDelay: 200 })]
 */
export function provideSmzTooltipDefaults(defaults: Partial<SmzTooltipDefaults>): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: SMZ_TOOLTIP_DEFAULTS, useValue: defaults }]);
}

const globalDefaults: Partial<SmzTooltipDefaults> = {};

/**
 * Padroes globais definidos fora da injecao de dependencias (usado pelo `SmzUiBuilder` do @ngx-smz/core).
 * O token `SMZ_TOOLTIP_DEFAULTS`, quando provido, tem precedencia.
 */
export function smzSetTooltipDefaults(defaults: Partial<SmzTooltipDefaults> | null | undefined): void {
  Object.assign(globalDefaults, defaults ?? {});
}

/** Distancia entre o host e a caixa do tooltip, com e sem seta. */
const GAP_WITH_ARROW = 8;
const GAP_PLAIN = 6;
/** Distancia minima da seta ate o canto da caixa. */
const ARROW_INSET = 12;
const LONG_PRESS = 450;
/** Depois de um toque o navegador emite `mouseenter` sintetico; ignorado durante essa janela. */
const TOUCH_MOUSE_GUARD = 800;

const pair = (originX: ConnectedPosition['originX'], originY: ConnectedPosition['originY'], overlayX: ConnectedPosition['overlayX'], overlayY: ConnectedPosition['overlayY']): ConnectedPosition =>
  ({ originX, originY, overlayX, overlayY });

const TOP = pair('center', 'top', 'center', 'bottom');
const BOTTOM = pair('center', 'bottom', 'center', 'top');
const LEFT = pair('start', 'center', 'end', 'center');
const RIGHT = pair('end', 'center', 'start', 'center');
const TOP_START = pair('start', 'top', 'start', 'bottom');
const TOP_END = pair('end', 'top', 'end', 'bottom');
const BOTTOM_START = pair('start', 'bottom', 'start', 'top');
const BOTTOM_END = pair('end', 'bottom', 'end', 'top');

/** Posicao pedida primeiro, depois o lado oposto e as alternativas mais proximas. */
const POSITIONS: Record<SmzTooltipPosition, ConnectedPosition[]> = {
  top: [TOP, BOTTOM, TOP_START, TOP_END],
  bottom: [BOTTOM, TOP, BOTTOM_START, BOTTOM_END],
  left: [LEFT, RIGHT, TOP, BOTTOM],
  right: [RIGHT, LEFT, TOP, BOTTOM],
  'top-start': [TOP_START, BOTTOM_START, TOP_END, BOTTOM_END],
  'top-end': [TOP_END, BOTTOM_END, TOP_START, BOTTOM_START],
  'bottom-start': [BOTTOM_START, TOP_START, BOTTOM_END, TOP_END],
  'bottom-end': [BOTTOM_END, TOP_END, BOTTOM_START, TOP_START],
};

function sideOf(position: ConnectionPositionPair): SmzTooltipSide {
  if (position.originY === 'top' && position.overlayY === 'bottom') return 'top';
  if (position.originY === 'bottom' && position.overlayY === 'top') return 'bottom';
  return position.overlayX === 'end' ? 'left' : 'right';
}

/** Cores por variante/severidade. Strings literais para o Tailwind encontrar no scan. */
const VARIANT_TONE: Record<SmzTooltipVariant, string> = {
  dark: 'border-ui-tooltip-dark bg-ui-tooltip-dark text-ui-tooltip-dark',
  light: 'border-ui-tooltip-light bg-ui-tooltip-light text-ui-tooltip-light',
};
const VARIANT_MUTED: Record<SmzTooltipVariant, string> = {
  dark: 'text-ui-tooltip-dark-description',
  light: 'text-ui-tooltip-light-description',
};
const VARIANT_KEY: Record<SmzTooltipVariant, string> = {
  dark: 'bg-ui-tooltip-dark-key',
  light: 'bg-ui-tooltip-light-key',
};
/** `success` usa o tom `-hover` (mais escuro) no padrao do token: branco sobre o tom base fica abaixo de 4.5:1. */
const SEVERITY_TONE: Record<SmzSeverity, string> = {
  primary: 'border-ui-tooltip-primary bg-ui-tooltip-primary text-ui-tooltip-primary',
  secondary: 'border-ui-tooltip-secondary bg-ui-tooltip-secondary text-ui-tooltip-secondary',
  success: 'border-ui-tooltip-success bg-ui-tooltip-success text-ui-tooltip-success',
  warning: 'border-ui-tooltip-warning bg-ui-tooltip-warning text-ui-tooltip-warning',
  danger: 'border-ui-tooltip-danger bg-ui-tooltip-danger text-ui-tooltip-danger',
};

/** Lado do host: a area transparente que liga o host ao tooltip, para o mouse atravessar sem fechar. */
const BRIDGE_PROPERTY: Record<SmzTooltipSide, string> = {
  top: 'padding-bottom',
  bottom: 'padding-top',
  left: 'padding-right',
  right: 'padding-left',
};

let nextId = 0;

@Component({
  selector: 'ui-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { class: 'block', '[style]': 'bridgeStyle()' },
  styles: `
    .smz-tooltip { position: relative; }
    .smz-tooltip[data-state='pending'] { opacity: 0; }
    .smz-tooltip[data-state='open'] { animation: smz-tooltip-in 120ms ease-out; }
    .smz-tooltip[data-side='top'] { --smz-tooltip-y: 4px; }
    .smz-tooltip[data-side='bottom'] { --smz-tooltip-y: -4px; }
    .smz-tooltip[data-side='left'] { --smz-tooltip-x: 4px; }
    .smz-tooltip[data-side='right'] { --smz-tooltip-x: -4px; }
    .smz-tooltip[data-instant='true'] { animation: none; }

    .smz-tooltip-arrow {
      position: absolute;
      width: 10px;
      height: 10px;
      background: inherit;
      border: 1px solid transparent;
      transform: rotate(45deg);
    }
    .smz-tooltip[data-side='top'] > .smz-tooltip-arrow {
      bottom: -6px;
      left: calc(var(--smz-tooltip-arrow, 50%) - 5px);
      border-right-color: inherit;
      border-bottom-color: inherit;
    }
    .smz-tooltip[data-side='bottom'] > .smz-tooltip-arrow {
      top: -6px;
      left: calc(var(--smz-tooltip-arrow, 50%) - 5px);
      border-left-color: inherit;
      border-top-color: inherit;
    }
    .smz-tooltip[data-side='left'] > .smz-tooltip-arrow {
      right: -6px;
      top: calc(var(--smz-tooltip-arrow, 50%) - 5px);
      border-right-color: inherit;
      border-top-color: inherit;
    }
    .smz-tooltip[data-side='right'] > .smz-tooltip-arrow {
      left: -6px;
      top: calc(var(--smz-tooltip-arrow, 50%) - 5px);
      border-left-color: inherit;
      border-bottom-color: inherit;
    }

    @keyframes smz-tooltip-in {
      from {
        opacity: 0;
        transform: translate(var(--smz-tooltip-x, 0), var(--smz-tooltip-y, 0));
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .smz-tooltip[data-state='open'] { animation: none; }
    }
  `,
  template: `
    <div
      role="tooltip"
      data-smz-part="root"
      class="smz-tooltip"
      [id]="tooltipId()"
      [class]="classes()"
      [style.--smz-tooltip-arrow]="arrowOffset()"
      [attr.data-side]="side()"
      [attr.data-variant]="variant()"
      [attr.data-severity]="tone()"
      [attr.data-state]="side() ? 'open' : 'pending'"
      [attr.data-instant]="instant()"
    >
      @if (template(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" />
      }
      @else {
        @if (title()) {
          <div class="font-ui-tooltip-title" data-part="title" data-smz-part="title">{{ title() }}</div>
        }
        @if (text() || keys().length > 0) {
          <div class="flex items-center gap-ui-tooltip">
            @if (escape()) {
              <span data-part="text" [class]="textClasses()">{{ text() }}</span>
            }
            @else {
              <span data-part="text" [class]="textClasses()" [innerHTML]="text()"></span>
            }
            @if (keys().length > 0) {
              <span class="ml-auto inline-flex flex-none gap-ui-tooltip-shortcut" data-part="shortcut" data-smz-part="shortcut">
                @for (key of keys(); track $index) {
                  <kbd data-smz-part="key" class="rounded-ui-tooltip-key px-ui-tooltip-key-x font-ui-mono text-ui-tooltip-key-size leading-ui-tooltip-key" [class]="keyClasses()">{{ key }}</kbd>
                }
              </span>
            }
          </div>
        }
      }
      @if (arrow()) {
        <span class="smz-tooltip-arrow" aria-hidden="true"></span>
      }
    </div>
  `,
})
export class SmzTooltipComponent {
  public readonly text = input<string | null | undefined>('');
  public readonly template = input<TemplateRef<unknown> | null>(null);
  public readonly escape = input(true);
  public readonly title = input<string | null | undefined>('');
  public readonly shortcut = input<string | null | undefined>('');
  public readonly variant = input<SmzTooltipVariant>('dark');
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>(null);
  public readonly arrow = input(true);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly tooltipId = input<string>('');
  /** Lado real em relacao ao host (definido depois que o CDK posiciona). Vazio = ainda nao posicionado. */
  public readonly side = input<SmzTooltipSide | ''>('');
  /** Posicao da seta ao longo da borda (px a partir do canto), para ela apontar para o centro do host. */
  public readonly arrowOffset = input<string | null>(null);
  /** Sem animacao (aquecimento entre tooltips vizinhos). */
  public readonly instant = input(false);
  public readonly gap = input(GAP_WITH_ARROW);

  protected readonly tone = computed<SmzSeverity | null>(() => (this.severity() ? smzNormalizeSeverity(this.severity()) : null));

  protected readonly keys = computed(() => (this.shortcut() ?? '').split('+').map((key) => key.trim()).filter((key) => key.length > 0));

  protected readonly classes = computed(() => {
    const tone = this.tone();
    const rich = !!this.title() || !!this.template();
    return [
      'w-max max-w-ui-tooltip-max rounded-ui-tooltip border font-ui text-ui-tooltip-size leading-snug shadow-ui-tooltip',
      rich ? 'px-ui-tooltip-rich-x py-ui-tooltip-rich-y' : 'px-ui-tooltip-x py-ui-tooltip-y',
      tone ? SEVERITY_TONE[tone] : VARIANT_TONE[this.variant()],
      this.styleClass() ?? '',
    ].join(' ');
  });

  /** Com titulo, o texto vira descricao em tom mais suave (so nas variantes; nas severidades herda a cor). */
  protected readonly textClasses = computed(() => (this.title() && !this.tone() ? VARIANT_MUTED[this.variant()] : ''));

  protected readonly keyClasses = computed(() => (this.tone() ? 'bg-ui-tooltip-severity-key' : VARIANT_KEY[this.variant()]));

  protected readonly bridgeStyle = computed(() => {
    const side = this.side();
    return side ? `${BRIDGE_PROPERTY[side]}: ${this.gap()}px` : '';
  });
}

/** Estado compartilhado entre todos os tooltips: um aberto por vez e aquecimento entre vizinhos. */
const shared: { active: SmzTooltipDirective | null; lastClosedAt: number } = { active: null, lastClosedAt: 0 };

/**
 * Tooltip do ui-kit. Substitui o `pTooltip` do PrimeNG.
 * Requer o CSS do CDK Overlay no app (`@angular/cdk/overlay-prebuilt.css`).
 *
 * <button smzButton smzTooltip="Salvar" tooltipShortcut="Ctrl+S" tooltipPosition="bottom">...</button>
 * <span class="truncate" [smzTooltip]="nome" tooltipOnOverflow>{{ nome }}</span>
 * <i [smzTooltip]="ajuda" tooltipVariant="light"></i> <ng-template #ajuda>conteudo livre</ng-template>
 *
 * Abre no hover e no foco por teclado (`:focus-visible`), e por toque longo em telas de toque.
 * Elemento desabilitado nao emite eventos de mouse: envolva-o em um `<span tabindex="0" smzTooltip="...">`
 * e ponha `pointer-events-none` no elemento desabilitado, para o hover chegar ao wrapper.
 */
@Directive({
  selector: '[smzTooltip]',
  host: {
    '(mouseenter)': 'onEnter(\'hover\', $event)',
    '(mouseleave)': 'onLeave(\'hover\', $event)',
    '(focusin)': 'onEnter(\'focus\', $event)',
    '(focusout)': 'onLeave(\'focus\', $event)',
    '(keydown.escape)': 'hide()',
    '(touchstart)': 'onTouchStart()',
    '(touchend)': 'onTouchEnd()',
    '(touchmove)': 'onTouchEnd()',
    '(touchcancel)': 'onTouchEnd()',
  },
})
export class SmzTooltipDirective implements OnDestroy {
  public readonly text = input<SmzTooltipContent>('', { alias: 'smzTooltip' });
  public readonly tooltipPosition = input<SmzTooltipPosition | undefined>(undefined);
  public readonly showDelay = input<number | undefined>(undefined);
  public readonly hideDelay = input<number | undefined>(undefined);
  public readonly tooltipEvent = input<SmzTooltipEvent | undefined>(undefined);
  public readonly escape = input(true, { transform: booleanAttribute });
  public readonly tooltipStyleClass = input<string>('');
  public readonly tooltipZIndex = input<string | number>('');
  public readonly tooltipDisabled = input(false, { transform: booleanAttribute });
  public readonly tooltipTitle = input<string | null | undefined>('');
  public readonly tooltipShortcut = input<string | null | undefined>('');
  public readonly tooltipVariant = input<SmzTooltipVariant | undefined>(undefined);
  public readonly tooltipSeverity = input<SmzSeverity | SmzLegacySeverity | null | undefined>(null);
  public readonly tooltipArrow = input<boolean | undefined, unknown>(undefined, { transform: (value) => (value === undefined || value === null ? undefined : booleanAttribute(value)) });
  public readonly tooltipOnOverflow = input(false, { transform: booleanAttribute });
  /** Opcoes agrupadas (compatibilidade com `tooltipOptions` do PrimeNG). Sobrescrevem os inputs individuais. */
  public readonly tooltipOptions = input<SmzTooltipOptions | null | undefined>(undefined);
  /** Aceito por compatibilidade; o overlay do CDK ja e anexado ao body. */
  public readonly appendTo = input<unknown>(undefined);

  private readonly overrides = signal<SmzTooltipOptions>({});
  private readonly overlay = inject(Overlay);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly providedDefaults = inject(SMZ_TOOLTIP_DEFAULTS, { optional: true });
  private readonly tooltipId = `smz-tooltip-${nextId++}`;

  private get defaults(): SmzTooltipDefaults {
    return { ...SMZ_TOOLTIP_DEFAULT_OPTIONS, ...globalDefaults, ...(this.providedDefaults ?? {}) };
  }

  private overlayRef?: OverlayRef;
  private componentRef?: ComponentRef<SmzTooltipComponent>;
  private subscriptions?: Subscription;
  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private touchTimer?: ReturnType<typeof setTimeout>;
  private lastTouchAt = 0;
  private openedByTouch = false;
  private readonly onDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') this.hide();
  };
  private readonly onDocumentTouch = (event: Event): void => {
    const target = event.target as Node | null;
    if (target && (this.host.nativeElement.contains(target) || this.overlayRef?.overlayElement.contains(target))) return;
    this.hide();
  };
  private readonly onPanelEnter = (): void => clearTimeout(this.hideTimer);
  private readonly onPanelLeave = (event: MouseEvent): void => {
    if (this.host.nativeElement.contains(event.relatedTarget as Node | null)) return;
    if (this.openedByTouch || this.hasKeyboardFocus()) return;
    this.scheduleHide();
  };

  /** Ajuste programatico de opcoes (usado por diretivas que envolvem o tooltip). */
  public configure(options: SmzTooltipOptions): void {
    this.overrides.update((current) => ({ ...current, ...options }));
  }

  public onEnter(source: 'hover' | 'focus', event?: Event): void {
    if (!this.accepts(source)) return;
    if (source === 'hover') {
      // `mouseenter` sintetico depois de um toque: no toque quem abre e o toque longo.
      if (Date.now() - this.lastTouchAt < TOUCH_MOUSE_GUARD) return;
      this.show();
      return;
    }
    // No modo padrao (`both`) o foco so abre para quem navega por teclado; clique de mouse nao abre.
    // No modo `focus` explicito qualquer foco abre (ex.: `appTooltipTouchSupport`).
    if (this.option('tooltipEvent') === 'both' && !this.isFocusVisible(event?.target)) return;
    this.show(true);
  }

  public onLeave(source: 'hover' | 'focus', event?: Event): void {
    if (!this.accepts(source)) return;
    clearTimeout(this.showTimer);
    if (source === 'hover') {
      // Mouse indo do host para o proprio tooltip (conteudo "hoverable", WCAG 1.4.13): continua aberto.
      const related = (event as MouseEvent | undefined)?.relatedTarget as Node | null | undefined;
      if (related && this.overlayRef?.overlayElement.contains(related)) return;
      if (this.openedByTouch || this.hasKeyboardFocus()) return;
    }
    else {
      const related = (event as FocusEvent | undefined)?.relatedTarget as Node | null | undefined;
      if (related && this.overlayRef?.overlayElement.contains(related)) return;
    }
    this.scheduleHide();
  }

  public onTouchStart(): void {
    this.lastTouchAt = Date.now();
    if (this.option('tooltipEvent') === 'focus') return;
    clearTimeout(this.touchTimer);
    this.touchTimer = setTimeout(() => {
      this.openedByTouch = true;
      this.show(true);
    }, LONG_PRESS);
  }

  public onTouchEnd(): void {
    this.lastTouchAt = Date.now();
    clearTimeout(this.touchTimer);
  }

  /** Abre o tooltip. `immediate` ignora o `showDelay` (foco por teclado, toque longo). */
  public show(immediate: boolean = false): void {
    if (!this.canShow()) return;
    clearTimeout(this.hideTimer);
    if (this.overlayRef) return;

    clearTimeout(this.showTimer);
    const warm = this.isWarm();
    const delay = immediate || warm ? 0 : this.option('showDelay');
    if (delay > 0) this.showTimer = setTimeout(() => this.open(false), delay);
    else this.open(warm);
  }

  public hide(): void {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    clearTimeout(this.touchTimer);
    if (!this.overlayRef) return;

    const overlayRef = this.overlayRef;
    this.overlayRef = undefined;
    this.componentRef = undefined;
    this.openedByTouch = false;
    this.subscriptions?.unsubscribe();
    this.subscriptions = undefined;
    document.removeEventListener('keydown', this.onDocumentKeydown, true);
    document.removeEventListener('touchstart', this.onDocumentTouch, true);
    overlayRef.overlayElement.removeEventListener('mouseenter', this.onPanelEnter);
    overlayRef.overlayElement.removeEventListener('mouseleave', this.onPanelLeave);
    overlayRef.dispose();
    this.setDescribedBy(false);

    if (shared.active === this) {
      shared.active = null;
      shared.lastClosedAt = Date.now();
    }
  }

  public ngOnDestroy(): void {
    this.hide();
  }

  private scheduleHide(): void {
    clearTimeout(this.hideTimer);
    const delay = this.option('hideDelay');
    if (delay > 0) this.hideTimer = setTimeout(() => this.hide(), delay);
    else this.hide();
  }

  private accepts(source: 'hover' | 'focus'): boolean {
    const event = this.option('tooltipEvent');
    return event === 'both' || event === source;
  }

  private canShow(): boolean {
    if (this.option('tooltipDisabled')) return false;
    if (!this.text() && !this.option('tooltipTitle') && !this.option('tooltipShortcut')) return false;
    return !this.option('tooltipOnOverflow') || this.isOverflowing();
  }

  private isOverflowing(): boolean {
    const element = this.host.nativeElement;
    return element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight;
  }

  private isFocusVisible(target: EventTarget | null | undefined): boolean {
    const element = (target as Element | null | undefined) ?? this.host.nativeElement;
    try {
      return element.matches(':focus-visible');
    }
    catch {
      return true;
    }
  }

  private hasKeyboardFocus(): boolean {
    if (!this.accepts('focus')) return false;
    const active = document.activeElement;
    if (!active || !this.host.nativeElement.contains(active)) return false;
    return this.option('tooltipEvent') === 'focus' || this.isFocusVisible(active);
  }

  /** Outro tooltip aberto, ou fechado ha pouco: este abre na hora e sem animacao. */
  private isWarm(): boolean {
    const window = this.defaults.warmupWindow;
    if (window <= 0) return false;
    return (shared.active !== null && shared.active !== this) || Date.now() - shared.lastClosedAt < window;
  }

  private option<K extends keyof SmzTooltipOptions>(key: K): NonNullable<SmzTooltipOptions[K]> {
    const fromInputs: SmzTooltipOptions = {
      tooltipPosition: this.tooltipPosition() ?? this.defaults.position,
      showDelay: this.showDelay() ?? this.defaults.showDelay,
      hideDelay: this.hideDelay() ?? this.defaults.hideDelay,
      tooltipEvent: this.tooltipEvent() ?? this.defaults.tooltipEvent,
      escape: this.escape(),
      tooltipStyleClass: this.tooltipStyleClass(),
      tooltipZIndex: this.tooltipZIndex(),
      tooltipDisabled: this.tooltipDisabled(),
      tooltipTitle: this.tooltipTitle() ?? '',
      tooltipShortcut: this.tooltipShortcut() ?? '',
      tooltipVariant: this.tooltipVariant() ?? this.defaults.variant,
      tooltipSeverity: this.tooltipSeverity() ?? null,
      tooltipArrow: this.tooltipArrow() ?? this.defaults.arrow,
      tooltipOnOverflow: this.tooltipOnOverflow(),
    };
    const merged = { ...fromInputs, ...(this.tooltipOptions() ?? {}), ...this.overrides() };
    return merged[key] as NonNullable<SmzTooltipOptions[K]>;
  }

  private open(instant: boolean): void {
    if (this.overlayRef || !this.canShow()) return;

    // Um tooltip por vez: o anterior fecha na hora.
    if (shared.active && shared.active !== this) shared.active.hide();
    shared.active = this;

    const arrow = this.option('tooltipArrow');
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.host)
      .withPositions(POSITIONS[this.option('tooltipPosition')] ?? POSITIONS.top)
      .withPush(true);

    // Acompanha o host durante a rolagem e fecha so quando sai da vista. Fechar em qualquer rolagem derrubava o tooltip
    // aberto por foco quando o proprio foco rolava a pagina (Tab ate um elemento fora da tela).
    const scrollStrategy = this.overlay.scrollStrategies.reposition({ scrollThrottle: 20, autoClose: true });
    const overlayRef = this.overlay.create({ positionStrategy, scrollStrategy });
    this.overlayRef = overlayRef;
    smzInheritThemeScope(overlayRef, this.host.nativeElement);

    const zIndex = this.option('tooltipZIndex');
    if (zIndex !== '') overlayRef.hostElement.style.zIndex = String(zIndex);

    const content = this.text();
    const ref = overlayRef.attach(new ComponentPortal(SmzTooltipComponent, this.viewContainer));
    this.componentRef = ref;
    ref.setInput('tooltipId', this.tooltipId);
    ref.setInput('text', typeof content === 'string' ? content : '');
    ref.setInput('template', content instanceof TemplateRef ? content : null);
    ref.setInput('escape', this.option('escape'));
    ref.setInput('title', this.option('tooltipTitle'));
    ref.setInput('shortcut', this.option('tooltipShortcut'));
    ref.setInput('variant', this.option('tooltipVariant'));
    ref.setInput('severity', this.option('tooltipSeverity'));
    ref.setInput('arrow', arrow);
    ref.setInput('styleClass', this.option('tooltipStyleClass'));
    ref.setInput('instant', instant);
    ref.setInput('gap', arrow ? GAP_WITH_ARROW : GAP_PLAIN);
    ref.changeDetectorRef.detectChanges();

    this.subscriptions = new Subscription();
    this.subscriptions.add(this.watchPosition(positionStrategy, ref));
    // Fechado pelo CDK (host rolou para fora da vista): limpa o estado para poder abrir de novo.
    this.subscriptions.add(overlayRef.detachments().subscribe(() => this.hide()));

    overlayRef.overlayElement.addEventListener('mouseenter', this.onPanelEnter);
    overlayRef.overlayElement.addEventListener('mouseleave', this.onPanelLeave);
    document.addEventListener('keydown', this.onDocumentKeydown, true);
    if (this.openedByTouch) document.addEventListener('touchstart', this.onDocumentTouch, true);
    this.setDescribedBy(true);
  }

  /** Lado real e posicao da seta, recalculados sempre que o CDK reposiciona (inversao por falta de espaco). */
  private watchPosition(strategy: FlexibleConnectedPositionStrategy, ref: ComponentRef<SmzTooltipComponent>): Subscription {
    return strategy.positionChanges.subscribe((change) => {
      const side = sideOf(change.connectionPair);
      const sideChanged = ref.instance.side() !== side;
      ref.setInput('side', side);
      ref.changeDetectorRef.detectChanges();
      // A ponte (padding do lado do host) muda o tamanho do painel: reposiciona uma vez com o tamanho final.
      if (sideChanged) this.overlayRef?.updatePosition();

      const box = (ref.location.nativeElement as HTMLElement).querySelector<HTMLElement>('[role="tooltip"]');
      if (!box) return;
      const hostRect = this.host.nativeElement.getBoundingClientRect();
      const boxRect = box.getBoundingClientRect();
      const horizontal = side === 'top' || side === 'bottom';
      const length = horizontal ? boxRect.width : boxRect.height;
      const center = horizontal ? hostRect.left + hostRect.width / 2 - boxRect.left : hostRect.top + hostRect.height / 2 - boxRect.top;
      const inset = Math.min(ARROW_INSET, length / 2);
      ref.setInput('arrowOffset', `${Math.round(Math.max(inset, Math.min(length - inset, center)))}px`);
      ref.changeDetectorRef.detectChanges();
    });
  }

  /** Associa o tooltip ao host para leitores de tela enquanto estiver aberto. */
  private setDescribedBy(open: boolean): void {
    const element = this.host.nativeElement;
    const current = (element.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((id) => id && id !== this.tooltipId);
    if (open) current.push(this.tooltipId);
    if (current.length > 0) element.setAttribute('aria-describedby', current.join(' '));
    else element.removeAttribute('aria-describedby');
  }
}
