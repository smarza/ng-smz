import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { NgStyle } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { filter, merge } from 'rxjs';
import { SmzZIndex } from '../core/zindex';
import { smzInheritThemeScope } from '../theme/theme-scope';

/** Elemento real ou ancora virtual que apenas informa o retangulo. */
export type SmzPopoverTarget = Element | { getBoundingClientRect(): { left: number; top: number; width: number; height: number } };

/** O afastamento do gatilho vem da margem vertical do painel (token `popover.offset`), nao de `offsetY`. */
const POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
  { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top' },
  { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom' },
];

/**
 * Painel flutuante ancorado a um elemento. Substitui o `p-popover` do PrimeNG.
 *
 * <button smzButton (click)="op.toggle($event)"></button>
 * <ui-popover #op>conteudo</ui-popover>
 */
@Component({
  selector: 'ui-popover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgStyle],
  host: { class: 'contents' },
  template: `
    <ng-template #panel>
      <div
        role="dialog"
        data-smz-part="panel"
        class="rounded-ui-popover border border-ui-popover bg-ui-popover p-ui-popover font-ui text-ui-popover shadow-ui-popover"
        [class]="styleClass() ?? ''"
        [ngStyle]="style()"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class SmzPopoverComponent implements OnDestroy {
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly dismissable = input(true, { transform: booleanAttribute });
  public readonly autoZIndex = input(true, { transform: booleanAttribute });
  /** Aceito por compatibilidade; o overlay do CDK ja e anexado ao body. */
  public readonly appendTo = input<unknown>(undefined);

  public readonly shown = output<void>();
  public readonly hidden = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;
  private origin?: Element;

  public get overlayVisible(): boolean {
    return !!this.overlayRef;
  }

  public toggle(event: Event | null, target?: SmzPopoverTarget): void {
    if (this.overlayRef) this.hide();
    else this.show(event, target);
  }

  public show(event: Event | null, target?: SmzPopoverTarget): void {
    if (this.overlayRef) return;

    const anchor = target ?? (event?.currentTarget as SmzPopoverTarget | null) ?? (event?.target as SmzPopoverTarget);
    const origin = anchor instanceof Element ? anchor : this.toPoint(anchor);
    this.origin = anchor instanceof Element ? anchor : undefined;

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position().flexibleConnectedTo(origin).withPositions(POSITIONS).withPush(true),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      panelClass: 'my-ui-popover-offset',
    });

    if (this.autoZIndex()) SmzZIndex.set('overlay', this.overlayRef.hostElement, 1000);
    smzInheritThemeScope(this.overlayRef, this.origin ?? this.host.nativeElement);

    if (this.dismissable()) {
      merge(
        this.overlayRef.outsidePointerEvents().pipe(filter((outside) => !this.origin?.contains(outside.target as Node))),
        this.overlayRef.keydownEvents().pipe(filter((key) => key.key === 'Escape')),
      ).subscribe(() => this.hide());
    }

    this.overlayRef.attach(new TemplatePortal(this.panel(), this.viewContainer));
    this.forwardTestId();
    this.shown.emit();
  }

  public hide(): void {
    if (!this.overlayRef) return;
    SmzZIndex.clear(this.overlayRef.hostElement);
    this.overlayRef.dispose();
    this.overlayRef = undefined;
    this.origin = undefined;
    this.hidden.emit();
  }

  public ngOnDestroy(): void {
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  /** Ancora virtual (objeto com `getBoundingClientRect`) vira um ponto para o CDK. */
  private toPoint(anchor: SmzPopoverTarget): { x: number; y: number; width: number; height: number } {
    const rect = anchor.getBoundingClientRect();
    return { x: rect.left, y: rect.top, width: rect.width, height: rect.height };
  }

  /** O `data-testid` posto no hospedeiro vai para o painel renderizado no overlay (usado nos testes e2e). */
  private forwardTestId(): void {
    const testId = this.host.nativeElement.getAttribute('data-testid');
    if (testId) this.overlayRef?.overlayElement.querySelector('[role="dialog"]')?.setAttribute('data-testid', testId);
  }
}
