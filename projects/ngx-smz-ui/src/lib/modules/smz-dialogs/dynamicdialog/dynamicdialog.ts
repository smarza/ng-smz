/* eslint-disable max-len -- template and config strings */
/* eslint-disable @angular-eslint/no-output-on-prefix -- PrimeNG-style outputs */
import { Component, NgModule, Type, ViewChild, OnDestroy, ComponentRef, AfterViewInit, ChangeDetectorRef, Renderer2, NgZone, ElementRef, ChangeDetectionStrategy, ViewRef, HostListener, HostBinding, OnInit, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { trigger, style, transition, animate, AnimationEvent, animation, useAnimation } from '@angular/animations';
import { DynamicDialogContent, DynamicDialogFooter } from './dynamicdialogcontent';
import { DynamicDialogConfig } from './dynamicdialog-config';
import { CommonModule } from '@angular/common';
import { DynamicDialogRef } from './dynamicdialog-ref';
import { SmzDynamicDialogConfig } from '../models/smz-dialogs';
import { SmzDockService } from '../../smz-dock/services/smz-dock.service';
import { DialogOverlayPanel } from './dialog-overlay-panel';
import { SafeContentPipeModule } from '../../../common/pipes/safe-html.pipe';
import { SmzDialogTopbarButton } from '../models/smz-dialogs';
import { buildSmzDialogTestId, buildSmzDialogTopbarButtonTestId } from '../models/smz-dialog-test-ids';
import { SmzAutoFocusDirective, SmzDomHandler, SmzTooltipDirective, SmzZIndex } from '@ngx-smz/ui-kit';

/** Z-index base dos dialogs modais (mesmo valor padrao do PrimeNG). */
const MODAL_Z_INDEX = 1100;

const showAnimation = animation([
  style({ transform: '{{transform}}', opacity: 0 }),
  animate('{{transition}}', style({ transform: 'none', opacity: 1 }))
]);

const hideAnimation = animation([
  animate('{{transition}}', style({ transform: '{{transform}}', opacity: 0 }))
]);

@Component({
  selector: 'smz-dynamicDialog',
  template: `

@if (dialogConfig.data.behaviors.showAsLinkedOverlayPanel) {
  <div #overlayBlendClip id="blend-clip" class="fixed inset-0" [ngClass]="dialogConfig.data.overlayPanel?.overlayBlendStylesClass"></div>
}
@if (dialogConfig.data.behaviors.showAsLinkedOverlayPanel) {
  <div #overlayPanelClip id="overlay-clip" class="fixed inset-0 p-component-overlay p-component-overlay-enter" [ngClass]="dialogConfig.data.overlayPanel?.overlayPanelStylesClass"></div>
}
@if (dialogConfig.data.behaviors.showAsLinkedOverlayPanel) {
  <div #highlightPanel id="highlight-clip" class="fixed inset-0" [ngClass]="dialogConfig.data.overlayPanel?.hightlightStyleClass"></div>
}
<div #mask id="dialog-mask" [attr.data-testid]="buildDialogTestId('mask')" [ngClass]="{'p-dialog-mask-free': dialogConfig.data.behaviors.showAsLinkedOverlayPanel, 'p-component-overlay p-component-overlay-enter' : config.modal !== false && !dialogConfig.data.behaviors.showAsLinkedOverlayPanel, 'p-dialog-mask-scrollblocker': config.modal !== false, 'smz-dialog-minimized': minimized }" class="smz_form_grid_container p-dialog-mask">
  @if (visible) {
    <div #dialogContainer id="dialog-container" [attr.data-testid]="buildDialogTestId()" [smzAutoFocus]="config.autoFocus" [ngClass]="{'p-dialog p-dynamic-dialog p-component': true, 'p-dialog-rtl': config.rtl, 'p-dialog-maximized': maximized}" [ngStyle]="config.style" class="{{ config.styleClass }} {{ dialogConfig?.data?.containerStyleClass }}"
      [@animation]="{value: 'visible', params: {transform: transformOptions, transition: config.transitionOptions || '150ms cubic-bezier(0, 0, 0.2, 1)'}}"
      (@animation.start)="onAnimationStart($event)" (@animation.done)="onAnimationEnd($event)" role="dialog"
      [style.width]="config.width" [style.height]="config.height">
      @if (config.showHeader === false ? false: true) {
        <div class="p-dialog-header" [attr.data-testid]="buildDialogTestId('header')" [ngStyle]="config.headerStyle">
          <div class="p-dialog-title w-full" [attr.data-testid]="buildDialogTestId('title')" [innerHTML]="config.header | safeHtml"></div>
          <div class="p-dialog-header-icons flex gap-3" [ngClass]="{ 'disable-a': dialogConfig.data._context.isGlobalDisabled }">
            @for (topbarButton of dialogConfig.data.topbarButtons; track $index) {
              @if (topbarButton.visible) {
                <button [ngClass]="'p-dialog-header-icon p-dialog-header-maximize p-link duration-ui-dynamic-dialog-action'" type="button" [attr.data-testid]="buildTopbarButtonTestId(topbarButton, $index)" (click)="topbarButton.onClick()" [smzTooltip]="topbarButton.tooltip">
                  <span [ngClass]="topbarButton.class"></span>
                </button>
              }
            }
            @if (config.minimizable !== false) {
              <button [ngClass]="'p-dialog-header-icon p-dialog-header-maximize p-link duration-ui-dynamic-dialog-action'" type="button" [attr.data-testid]="buildDialogTestId('minimize')" (click)="minimize()" (keydown.enter)="minimize()">
                <span class="p-dialog-header-close-icon fa-solid fa-minus"></span>
              </button>
            }
            @if (config.maximizable !== false && !maximized) {
              <button [ngClass]="'p-dialog-header-icon p-dialog-header-maximize p-link duration-ui-dynamic-dialog-action'" type="button" [attr.data-testid]="buildDialogTestId('maximize')" (click)="maximize()" (keydown.enter)="maximize()">
                <span class="p-dialog-header-close-icon" [ngClass]="maximizeIcon"></span>
              </button>
            }
            @if (maximized && !config.blockRestoreButton) {
              <button [ngClass]="'p-dialog-header-icon p-dialog-header-maximize p-link duration-ui-dynamic-dialog-action'" type="button" [attr.data-testid]="buildDialogTestId('restore')" (click)="maximize()" (keydown.enter)="maximize()">
                <span class="p-dialog-header-close-icon" [ngClass]="minimizeIcon"></span>
              </button>
            }
            @if (config.closable !== false) {
              <button [ngClass]="'p-dialog-header-icon p-dialog-header-maximize p-link duration-ui-dynamic-dialog-action'" type="button" [attr.data-testid]="buildDialogTestId('close')" (click)="hide()" (keydown.enter)="hide()">
                <span class="p-dialog-header-close-icon fa-solid fa-xmark"></span>
              </button>
            }
          </div>
        </div>
      }
      <div class="p-dialog-content {{ dialogConfig?.data?.contentStyleClass }}" [attr.data-testid]="buildDialogTestId('content')" [ngStyle]="config.contentStyle" [ngClass]="{ 'disable-ui-dialog-content': dialogConfig.data._context.isGlobalDisabled }">
        <ng-template pDynamicDialogContent></ng-template>
      </div>
      @if (config.footer) {
        <div class="p-dialog-footer" [attr.data-testid]="buildDialogTestId('footer')" [ngStyle]="config.footerStyle" [ngClass]="{ 'disable-container': dialogConfig.data._context.isGlobalDisabled }">
          <ng-template pDynamicDialogFooter></ng-template>
        </div>
      }
    </div>
  }
</div>
`,
  animations: [
    trigger('animation', [
      transition('void => visible', [
        useAnimation(showAnimation)
      ]),
      transition('visible => void', [
        useAnimation(hideAnimation)
      ])
    ])
  ],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./dialog.css'],
  host: {
    'class': 'p-element'
  },
  standalone: false
})
export class DynamicDialogComponent implements AfterViewInit, OnInit, OnDestroy {

  public visible = true;

  public componentRef: ComponentRef<unknown>;

  public mask: HTMLDivElement;

  @ViewChild(DynamicDialogContent) public insertionPoint: DynamicDialogContent;
  @ViewChild(DynamicDialogFooter) public insertionFooter: DynamicDialogFooter;

  @ViewChild('mask') public maskViewChild: ElementRef;

  @ViewChild('dialogContainer') public containerViewChild: ElementRef;

  @ViewChild('highlightPanel') public highlightPanelViewChild: ElementRef;

  @ViewChild('overlayPanelClip') public overlayPanelClipViewChild: ElementRef;
  @ViewChild('overlayBlendClip') public overlayBlendClipViewChild: ElementRef;

  public childComponentType: Type<unknown>;
  public footerComponentType: Type<unknown>;

  public container: HTMLDivElement | null;

  public wrapper: HTMLElement;

  public documentKeydownListener: ((event: KeyboardEvent) => void) | null = null;

  public documentEscapeListener: (() => void) | null = null;

  public maskClickListener: (() => void) | null = null;

  public transformOptions = 'scale(0.7)';
  @HostBinding('attr.id') public domId = 'smz-dialog';
  public minimizeIcon = 'fa-solid fa-window-minimize';
  public maximizeIcon = 'fa-solid fa-window-maximize';
  @Output() public onMaximize: EventEmitter<unknown> = new EventEmitter();
  public maximized: boolean;

  @Output() public onMinimize: EventEmitter<unknown> = new EventEmitter();
  public minimized: boolean;

  public preMaximizeContentHeight: number;

  public preMaximizeContainerWidth: number;

  public preMaximizeContainerHeight: number;

  public preMaximizePageX: number;

  public preMaximizePageY: number;
  private overlayPanel: DialogOverlayPanel;

  constructor(private cd: ChangeDetectorRef, public renderer: Renderer2,
    public config: DynamicDialogConfig, private dialogRef: DynamicDialogRef, public zone: NgZone, public dialogConfig: SmzDynamicDialogConfig, public dockService: SmzDockService) {
  }

  public ngOnInit(): void {
    if (this.config.domElementId != null) {
      this.domId = this.config.domElementId;
    }
  }

  public buildDialogTestId(suffix?: string): string | null {
    return buildSmzDialogTestId(this.dialogConfig?.data?.dialogTestId, suffix);
  }

  public buildTopbarButtonTestId(button: SmzDialogTopbarButton, index: number): string | null {
    return buildSmzDialogTopbarButtonTestId(this.dialogConfig?.data?.dialogTestId, button, index);
  }

  public ngAfterViewInit(): void {
    if (this.dialogConfig.data.behaviors.showAsLinkedOverlayPanel) {
      setTimeout(() => {
        this.overlayPanel = new DialogOverlayPanel(this.dialogConfig.data.overlayPanel, this.container, this.maskViewChild.nativeElement, this.overlayPanelClipViewChild.nativeElement, this.highlightPanelViewChild.nativeElement, this.overlayBlendClipViewChild.nativeElement);
        this.overlayPanel.initializeOverlay();
      }, 0);
    }

    this.loadChildComponent(this.childComponentType);

    if (this.config.footer != null && this.config.footer !== '') {
      this.loadFooterComponent(this.footerComponentType);
    }

    this.cd.detectChanges();
  }

  @HostListener('document:keydown.escape', ['$event'])
  public onEscapeHandler(_event: Event): void {
    void _event;
    const data = this.dialogConfig.data as { context?: { isLoading?: boolean } };
    const dialogContext = data.context ?? (data as unknown as { _context?: { isLoading?: boolean } })['_context'];
    if (this.config?.closeOnEscape && !dialogContext?.isLoading) {
      this.close();
    }
  }

  public loadChildComponent(componentType: Type<unknown>): void {
    if (this.insertionPoint == null) {
      return;
    }
    const viewContainerRef = this.insertionPoint.viewContainerRef;
    viewContainerRef.clear();
    this.componentRef = viewContainerRef.createComponent(componentType);
  }

  public loadFooterComponent(componentType: Type<unknown>): void {
    if (this.insertionFooter == null) {
      return;
    }
    const viewContainerRef = this.insertionFooter.viewContainerRef;
    viewContainerRef.clear();
    this.componentRef = viewContainerRef.createComponent(componentType);
  }

  public moveOnTop(): void {
    if (this.config.autoZIndex === false || !this.container) {
      return;
    }
    SmzZIndex.set('modal', this.container, (this.config.baseZIndex ?? 0) + MODAL_Z_INDEX);
    this.wrapper.style.zIndex = String(parseInt(this.container.style.zIndex, 10) - 1);
  }

  public onAnimationStart(event: AnimationEvent): void {
    switch (event.toState) {
    case 'visible':
      this.container = event.element as HTMLDivElement;
      this.wrapper = this.container.parentElement as HTMLElement;
      this.moveOnTop();
      this.promoteToTopLayer();
      this.bindGlobalListeners();

      if (this.config.modal !== false) {
        this.enableModality();
      }
      this.focus();
      break;

    case 'void':
      if (this.wrapper && this.config.modal !== false) {
        SmzDomHandler.addClass(this.wrapper, 'p-component-overlay-leave');
      }
      break;
    }
  }

  /**
   * Overlays do CDK (ui-drawer, ui-dialog, menus...) vivem na top layer do navegador (Popover API), onde `z-index` nao
   * adianta: um dialog fora dela fica SEMPRE atras do backdrop deles. Promove a mascara do dialog a `popover="manual"`:
   * a top layer empilha pela ordem de abertura, entao um dialog aberto depois aparece acima do que ja estava aberto.
   * Sem suporte a Popover API, segue so com z-index.
   */
  private promoteToTopLayer(): void {
    const mask = this.maskViewChild?.nativeElement as (HTMLElement & { showPopover?: () => void; hidePopover?: () => void }) | undefined;
    if (!mask || typeof mask.showPopover !== 'function') {
      return;
    }
    try {
      mask.setAttribute('popover', 'manual');
      mask.showPopover();
    }
    catch {
      mask.removeAttribute('popover');
    }
  }

  public onAnimationEnd(event: AnimationEvent): void {
    if (event.toState === 'void') {
      this.onContainerDestroy();
      this.dialogRef.destroy();
    }
  }

  public onContainerDestroy(): void {
    this.unbindGlobalListeners();

    if (this.container && this.config.autoZIndex !== false) {
      SmzZIndex.clear(this.container);
    }

    if (this.config.modal !== false) {
      this.disableModality();
    }
    this.container = null;
  }

  public close(): void {
    this.visible = false;
    this.cd.markForCheck();
  }

  public hide(): void {
    if (this.dialogRef) {
      this.dialogRef.close();
    }
  }

  public restore(): void {
    this.minimized = false;
    this.onMinimize.emit({ minimized: this.minimized });
    this.cd.detectChanges();
  }

  public minimize(): void {
    this.minimized = true;
    this.dockService.appendDialog(this);
    this.onMinimize.emit({ minimized: this.minimized });
  }

  public maximize(): void {
    this.maximized = !this.maximized;
    this.syncSizeAroundMaximize();

    if (!this.config.modal) {
      if (this.maximized) {
        SmzDomHandler.addClass(document.body, 'p-overflow-hidden');
      }
      else {
        SmzDomHandler.removeClass(document.body, 'p-overflow-hidden');
      }
    }

    this.onMaximize.emit({ maximized: this.maximized });
  }

  /**
   * O dialog tem tamanho automatico (segue o conteudo). Conteudo que fixa tamanho em px enquanto o dialog esta
   * maximizado (tabelas, graficos, componentes que medem o contentor) o deixaria maior ao restaurar. Guarda o
   * tamanho de antes de maximizar e, ao restaurar, o usa como teto (max-width/max-height): o dialog volta ao
   * tamanho original e ainda pode encolher se o conteudo encolher. Tamanhos definidos pelo consumidor (`width`,
   * `height`, `style`) sao respeitados e nao sao tocados.
   */
  private syncSizeAroundMaximize(): void {
    const container = this.container;
    if (!container) return;

    container.style.removeProperty('max-width');
    container.style.removeProperty('max-height');

    if (this.maximized) {
      this.preMaximizeContainerWidth = container.offsetWidth;
      this.preMaximizeContainerHeight = container.offsetHeight;
      return;
    }

    const configStyle = (this.config.style ?? {}) as Record<string, unknown>;
    if (this.preMaximizeContainerWidth > 0 && !this.config.width && configStyle['width'] == null && configStyle['maxWidth'] == null) {
      container.style.maxWidth = `${this.preMaximizeContainerWidth}px`;
    }
    if (this.preMaximizeContainerHeight > 0 && !this.config.height && configStyle['height'] == null && configStyle['maxHeight'] == null) {
      container.style.maxHeight = `${this.preMaximizeContainerHeight}px`;
    }
  }

  public enableModality(): void {
    if (this.config.closable !== false && this.config.dismissableMask) {
      this.maskClickListener = this.renderer.listen(this.wrapper, 'mousedown', (event: MouseEvent) => {
        if (this.wrapper && this.wrapper.isSameNode(event.target as Node)) {
          this.hide();
        }
      });
    }

    if (this.config.modal !== false) {
      SmzDomHandler.addClass(document.body, 'p-overflow-hidden');
    }
  }

  public disableModality(): void {
    if (this.wrapper) {
      if (this.config.dismissableMask) {
        this.unbindMaskClickListener();
      }

      if (this.config.modal !== false) {
        SmzDomHandler.removeClass(document.body, 'p-overflow-hidden');
      }

      if (!(this.cd as ViewRef).destroyed) {
        this.cd.detectChanges();
      }
    }
  }

  public onKeydown(event: KeyboardEvent): void {
    if (event.which === 9) {
      event.preventDefault();

      if (!this.container) {
        return;
      }
      const focusableElements = SmzDomHandler.getFocusableElements(this.container) as HTMLElement[];

      if (focusableElements?.length > 0) {
        const first = focusableElements[0];
        const activeEl = first.ownerDocument.activeElement;

        if (!activeEl) {
          first.focus();
        }
        else {
          const focusedIndex = focusableElements.indexOf(activeEl as HTMLElement);

          if (event.shiftKey) {
            if (focusedIndex === -1 || focusedIndex === 0) {
              focusableElements[focusableElements.length - 1].focus();
            }
            else {
              focusableElements[focusedIndex - 1].focus();
            }
          }
          else {
            if (focusedIndex === -1 || focusedIndex === focusableElements.length - 1) {
              focusableElements[0].focus();
            }
            else {
              focusableElements[focusedIndex + 1].focus();
            }
          }
        }
      }
    }
  }

  public focus(): void {
    if (!this.container) {
      return;
    }
    const focusable = SmzDomHandler.findSingle(this.container, '[autofocus]') as HTMLElement | null;
    if (focusable) {
      this.zone.runOutsideAngular(() => {
        setTimeout(() => focusable.focus(), 5);
      });
    }
  }

  public bindGlobalListeners(): void {
    this.bindDocumentKeydownListener();

    if (this.config.closeOnEscape !== false && this.config.closable !== false) {
      this.bindDocumentEscapeListener();
    }
  }

  public unbindGlobalListeners(): void {
    this.unbindDocumentKeydownListener();
    this.unbindDocumentEscapeListener();
  }

  public bindDocumentKeydownListener(): void {
    this.zone.runOutsideAngular(() => {
      const listener = this.onKeydown.bind(this) as (event: KeyboardEvent) => void;
      this.documentKeydownListener = listener;
      window.document.addEventListener('keydown', listener);
    });
  }

  public unbindDocumentKeydownListener(): void {
    if (this.documentKeydownListener) {
      window.document.removeEventListener('keydown', this.documentKeydownListener);
      this.documentKeydownListener = null;
    }
  }

  public bindDocumentEscapeListener(): void {
    // Captura na `window` (antes do listener no `body` do CDK): o ESC do dialog do topo fecha so ele e nao chega a um
    // overlay do CDK aberto por baixo (ex.: ui-drawer), que fecharia junto.
    const listener = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || !this.container) {
        return;
      }
      if (parseInt(this.container.style.zIndex, 10) !== SmzZIndex.getCurrent()) {
        return;
      }
      event.stopPropagation();
      const data = this.dialogConfig.data as { context?: { isLoading?: boolean } };
      const dialogContext = data.context ?? (data as unknown as { _context?: { isLoading?: boolean } })['_context'];
      if (!dialogContext?.isLoading) {
        this.zone.run(() => this.hide());
      }
    };
    window.addEventListener('keydown', listener, true);
    this.documentEscapeListener = (): void => window.removeEventListener('keydown', listener, true);
  }

  public unbindDocumentEscapeListener(): void {
    if (this.documentEscapeListener) {
      this.documentEscapeListener();
      this.documentEscapeListener = null;
    }
  }

  public unbindMaskClickListener(): void {
    if (this.maskClickListener) {
      this.maskClickListener();
      this.maskClickListener = null;
    }
  }

  public ngOnDestroy(): void {
    this.onContainerDestroy();

    if (this.componentRef) {
      this.componentRef.destroy();
    }

    this.overlayPanel?.kill();
  }
}

@NgModule({
  imports: [CommonModule, SmzTooltipDirective, SafeContentPipeModule, SmzAutoFocusDirective],
  declarations: [DynamicDialogComponent, DynamicDialogContent, DynamicDialogFooter]
})
export class DynamicDialogModule { }
