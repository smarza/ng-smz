import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { TemplateRef, ViewContainerRef } from '@angular/core';
import { filter, merge, Observable, Subscription } from 'rxjs';
import { SmzZIndex } from './zindex';
import { smzInheritThemeScope } from '../theme/theme-scope';

const POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
  { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 4 },
  { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -4 },
];

/** Mesmas posicoes sem o afastamento fixo: usadas quando ele vem de uma classe de margem (token do componente). */
const FLUSH_POSITIONS: ConnectedPosition[] = POSITIONS.map((position) => ({ ...position, offsetY: 0 }));

export interface SmzAnchoredPanelOptions {
  /** O painel tem pelo menos a largura da ancora. */
  matchWidth?: boolean;
  /** Fecha ao clicar fora (padrao: true). */
  closeOnOutsideClick?: boolean;
  /**
   * Classe de margem vertical aplicada ao painel (`my-ui-select-panel-offset`): o afastamento da ancora passa a vir
   * do token do componente. Sem ela vale o afastamento fixo de 4px.
   */
  offsetClass?: string;
  /** Chamado quando o painel e fechado por clique fora ou Escape. */
  onDismiss?: () => void;
}

/**
 * Painel suspenso ancorado a um elemento (CDK Overlay): base dos selects, datepicker, autocomplete etc.
 * Fecha com Escape ou clique fora (exceto na propria ancora).
 */
export class SmzAnchoredPanel {
  private overlayRef?: OverlayRef;
  private subscription?: Subscription;

  constructor(private readonly overlay: Overlay, private readonly viewContainer: ViewContainerRef) {
  }

  public get isOpen(): boolean {
    return !!this.overlayRef;
  }

  /** Elemento raiz do painel renderizado (para foco e medidas). */
  public get element(): HTMLElement | null {
    return this.overlayRef?.overlayElement ?? null;
  }

  public open(anchor: HTMLElement, template: TemplateRef<unknown>, options: SmzAnchoredPanelOptions = {}): void {
    if (this.overlayRef) return;

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position().flexibleConnectedTo(anchor).withPositions(options.offsetClass ? FLUSH_POSITIONS : POSITIONS).withPush(true),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      minWidth: options.matchWidth ? anchor.getBoundingClientRect().width : undefined,
      panelClass: options.offsetClass || undefined,
    });

    SmzZIndex.set('overlay', this.overlayRef.hostElement, 1000);
    smzInheritThemeScope(this.overlayRef, anchor);

    const dismiss = (): void => {
      this.close();
      options.onDismiss?.();
    };

    const streams: Array<Observable<unknown>> = [this.overlayRef.keydownEvents().pipe(filter((event) => event.key === 'Escape'))];
    if (options.closeOnOutsideClick !== false) {
      streams.push(
        this.overlayRef.outsidePointerEvents().pipe(filter((event) => !anchor.contains(event.target as Node))),
      );
    }
    this.subscription = merge(...streams).subscribe(dismiss);

    this.overlayRef.attach(new TemplatePortal(template, this.viewContainer));
  }

  public close(): void {
    this.subscription?.unsubscribe();
    this.subscription = undefined;
    if (!this.overlayRef) return;
    SmzZIndex.clear(this.overlayRef.hostElement);
    this.overlayRef.dispose();
    this.overlayRef = undefined;
  }

  public updatePosition(): void {
    this.overlayRef?.updatePosition();
  }
}
