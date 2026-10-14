import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  OnDestroy,
  booleanAttribute,
  inject,
  input,
  signal,
} from '@angular/core';

export type SmzTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type SmzTooltipEvent = 'hover' | 'focus' | 'both';

export interface SmzTooltipOptions {
  tooltipPosition?: SmzTooltipPosition;
  showDelay?: number;
  hideDelay?: number;
  tooltipEvent?: SmzTooltipEvent;
  escape?: boolean;
  tooltipStyleClass?: string;
  tooltipZIndex?: string | number;
  tooltipDisabled?: boolean;
}

const OFFSET = 8;

const POSITIONS: Record<SmzTooltipPosition, ConnectedPosition[]> = {
  top: [
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -OFFSET },
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: OFFSET },
  ],
  bottom: [
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: OFFSET },
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -OFFSET },
  ],
  left: [
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -OFFSET },
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: OFFSET },
  ],
  right: [
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: OFFSET },
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -OFFSET },
  ],
};

@Component({
  selector: 'ui-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (escape()) {
      <div role="tooltip" [class]="classes">{{ text() }}</div>
    }
    @else {
      <div role="tooltip" [class]="classes" [innerHTML]="text()"></div>
    }
  `,
})
export class SmzTooltipComponent {
  public readonly text = input.required<string>();
  public readonly escape = input(true);
  protected readonly classes =
    'max-w-xs rounded-control bg-ui-fg px-2 py-1 font-ui text-ui-xs text-ui-surface-1 shadow-overlay';
}

/**
 * Tooltip do ui-kit. Substitui o `pTooltip` do PrimeNG.
 * Requer o CSS do CDK Overlay no app (`@angular/cdk/overlay-prebuilt.css`).
 *
 * <button smzButton smzTooltip="Salvar" tooltipPosition="bottom">...</button>
 */
@Directive({
  selector: '[smzTooltip]',
  host: {
    '(mouseenter)': 'onEnter(\'hover\')',
    '(mouseleave)': 'onLeave(\'hover\')',
    '(focusin)': 'onEnter(\'focus\')',
    '(focusout)': 'onLeave(\'focus\')',
    '(keydown.escape)': 'hide()',
  },
})
export class SmzTooltipDirective implements OnDestroy {
  public readonly text = input<string | null | undefined>('', { alias: 'smzTooltip' });
  public readonly tooltipPosition = input<SmzTooltipPosition>('top');
  public readonly showDelay = input(300);
  public readonly hideDelay = input(0);
  public readonly tooltipEvent = input<SmzTooltipEvent>('hover');
  public readonly escape = input(true, { transform: booleanAttribute });
  public readonly tooltipStyleClass = input<string>('');
  public readonly tooltipZIndex = input<string | number>('');
  public readonly tooltipDisabled = input(false, { transform: booleanAttribute });
  /** Opcoes agrupadas (compatibilidade com `tooltipOptions` do PrimeNG). Sobrescrevem os inputs individuais. */
  public readonly tooltipOptions = input<SmzTooltipOptions | null | undefined>(undefined);
  /** Aceito por compatibilidade; o overlay do CDK ja e anexado ao body. */
  public readonly appendTo = input<unknown>(undefined);

  private readonly overrides = signal<SmzTooltipOptions>({});
  private readonly overlay = inject(Overlay);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;
  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;

  /** Ajuste programatico de opcoes (usado por diretivas que envolvem o tooltip). */
  public configure(options: SmzTooltipOptions): void {
    this.overrides.update((current) => ({ ...current, ...options }));
  }

  public onEnter(source: 'hover' | 'focus'): void {
    if (!this.accepts(source)) return;
    this.show();
  }

  public onLeave(source: 'hover' | 'focus'): void {
    if (!this.accepts(source)) return;
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    const delay = this.option('hideDelay');
    if (delay > 0) this.hideTimer = setTimeout(() => this.hide(), delay);
    else this.hide();
  }

  public show(): void {
    const text = this.text();
    if (this.option('tooltipDisabled') || !text) return;
    clearTimeout(this.hideTimer);
    if (this.overlayRef) return;

    clearTimeout(this.showTimer);
    this.showTimer = setTimeout(() => this.open(text), this.option('showDelay'));
  }

  public hide(): void {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  public ngOnDestroy(): void {
    this.hide();
  }

  private accepts(source: 'hover' | 'focus'): boolean {
    const event = this.option('tooltipEvent');
    return event === 'both' || event === source;
  }

  private option<K extends keyof SmzTooltipOptions>(key: K): NonNullable<SmzTooltipOptions[K]> {
    const fromInputs: Required<SmzTooltipOptions> = {
      tooltipPosition: this.tooltipPosition(),
      showDelay: this.showDelay(),
      hideDelay: this.hideDelay(),
      tooltipEvent: this.tooltipEvent(),
      escape: this.escape(),
      tooltipStyleClass: this.tooltipStyleClass(),
      tooltipZIndex: this.tooltipZIndex(),
      tooltipDisabled: this.tooltipDisabled(),
    };
    const merged = { ...fromInputs, ...(this.tooltipOptions() ?? {}), ...this.overrides() };
    return merged[key] as NonNullable<SmzTooltipOptions[K]>;
  }

  private open(text: string): void {
    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.host)
        .withPositions(POSITIONS[this.option('tooltipPosition')])
        .withPush(true),
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });

    const zIndex = this.option('tooltipZIndex');
    if (zIndex !== '') this.overlayRef.hostElement.style.zIndex = String(zIndex);

    const ref = this.overlayRef.attach(new ComponentPortal(SmzTooltipComponent));
    ref.setInput('text', text);
    ref.setInput('escape', this.option('escape'));
  }
}
