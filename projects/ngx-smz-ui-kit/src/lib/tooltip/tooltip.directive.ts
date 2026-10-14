import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ChangeDetectionStrategy, Component, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

export type SmzTooltipPosition = 'top' | 'bottom' | 'left' | 'right';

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
  selector: 'smz-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      role="tooltip"
      class="max-w-xs rounded-control bg-ui-fg px-2 py-1 font-ui text-ui-xs text-ui-surface-1 shadow-overlay"
    >
      {{ text() }}
    </div>
  `,
})
export class SmzTooltipComponent {
  public readonly text = input.required<string>();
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
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focusin)': 'show()',
    '(focusout)': 'hide()',
    '(keydown.escape)': 'hide()',
  },
})
export class SmzTooltipDirective implements OnDestroy {
  public readonly text = input<string | null | undefined>('', { alias: 'smzTooltip' });
  public readonly tooltipPosition = input<SmzTooltipPosition>('top');
  public readonly showDelay = input(300);
  public readonly tooltipDisabled = input(false);

  private readonly overlay = inject(Overlay);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;
  private timer?: ReturnType<typeof setTimeout>;

  public show(): void {
    const text = this.text();
    if (this.tooltipDisabled() || !text || this.overlayRef) return;

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.open(text), this.showDelay());
  }

  public hide(): void {
    clearTimeout(this.timer);
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  public ngOnDestroy(): void {
    this.hide();
  }

  private open(text: string): void {
    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.host)
        .withPositions(POSITIONS[this.tooltipPosition()])
        .withPush(true),
      scrollStrategy: this.overlay.scrollStrategies.close(),
    });
    const ref = this.overlayRef.attach(new ComponentPortal(SmzTooltipComponent));
    ref.setInput('text', text);
  }
}
