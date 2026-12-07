/* eslint-disable max-len -- classes Tailwind nos templates */
import { GlobalPositionStrategy, Overlay, OverlayRef } from '@angular/cdk/overlay';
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
  signal,
  model,
  output,
  viewChild,
} from '@angular/core';
import { filter } from 'rxjs';
import { smzFindTemplate, SmzTemplateDirective } from '../core/template.directive';
import { SmzZIndex } from '../core/zindex';
import { SMZ_DIALOG_DEFAULTS, SmzDialogDefaults, smzDialogCloseButtonClass, smzResolveDialogCloseButtonVariant } from './dialog-defaults';
import { smzSplitDialogSize } from './dialog-size';
import { smzComponentDefaults } from '../theme/component-defaults';
import { smzInheritThemeScope } from '../theme/theme-scope';

/** Posicoes aceitas por `ui-dialog`. */
export type SmzDialogPosition = 'center' | 'top' | 'bottom' | 'left' | 'right' | 'topleft' | 'topright' | 'bottomleft' | 'bottomright';

/**
 * Dialog declarativo. Substitui o `p-dialog` do PrimeNG.
 *
 * <ui-dialog header="Titulo" [(visible)]="aberto" [style]="{ width: '450px' }">
 *   conteudo
 *   <ng-template smzTemplate="footer"><button smzButton label="Salvar"></button></ng-template>
 * </ui-dialog>
 */
@Component({
  selector: 'ui-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgStyle, NgTemplateOutlet],
  template: `
    <ng-template #panel>
      <div
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="header() || null"
        data-smz-part="root"
        class="pointer-events-auto flex flex-col border border-ui-dialog bg-ui-dialog font-ui text-ui-dialog shadow-ui-dialog"
        [class]="(maximized() ? 'h-screen w-screen max-h-none max-w-none rounded-ui-dialog-maximized ' : 'max-h-ui-dialog-max max-w-ui-dialog-max rounded-ui-dialog ') + (resizable() && !maximized() ? 'resize overflow-auto ' : '') + (styleClass() ?? '')"
        [ngStyle]="maximized() ? null : sizing().rest"
        [style.width]="!maximized() && sizing().pane.width ? '100%' : null"
        [style.height]="!maximized() && sizing().pane.height ? '100%' : null"
        [style.transform]="maximized() || (dx() === 0 && dy() === 0) ? null : 'translate(' + dx() + 'px, ' + dy() + 'px)'"
      >
        @if (headerFullTemplate(); as fullTpl) {
          <div data-smz-part="header" class="border-b border-ui-dialog-header bg-ui-dialog-header text-ui-dialog-header px-ui-dialog-header-x py-ui-dialog-header-y" [class.rounded-t-ui-dialog]="!maximized()" [class.rounded-t-ui-dialog-maximized]="maximized()" [class.cursor-move]="draggable() && !maximized()" (pointerdown)="startDrag($event)">
            <ng-container [ngTemplateOutlet]="fullTpl" />
          </div>
        }
        @else if (header() || headerTemplate() || closable() || maximizable()) {
          <div
            data-smz-part="header"
            class="flex items-center justify-between gap-ui-dialog-header border-b border-ui-dialog-header bg-ui-dialog-header text-ui-dialog-header px-ui-dialog-header-x py-ui-dialog-header-y"
            [class.rounded-t-ui-dialog]="!maximized()"
            [class.rounded-t-ui-dialog-maximized]="maximized()"
            [class.cursor-move]="draggable() && !maximized()"
            (pointerdown)="startDrag($event)"
          >
            @if (header()) {
              <span data-smz-part="title" class="min-w-0 text-ui-dialog-title-size font-ui-dialog-title">{{ header() }}</span>
            }
            <!-- smzTemplate="header": acoes extras ao lado do titulo; maximizar/restaurar e fechar continuam na barra.
                 O titulo pode encolher/quebrar (min-w-0): com shrink-0 ele empurrava os botoes para fora do dialog em 375px (#53 follow-up). -->
            <div class="flex min-w-0 flex-1 items-center gap-2" [class.hidden]="!headerTemplate()">
              @if (headerTemplate(); as headerTpl) {
                <ng-container [ngTemplateOutlet]="headerTpl" />
              }
            </div>
            <div data-smz-part="actions" class="flex shrink-0 items-center gap-ui-dialog-actions">
            @if (maximizable()) {
              <button
                type="button"
                data-smz-part="maximize"
                class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui-dialog-action text-ui-dialog-action transition-colors duration-ui-dialog-action hover:bg-ui-dialog-action-hover hover:text-ui-dialog-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-dialog-action-focus"
                [attr.aria-label]="maximized() ? 'Restaurar' : 'Maximizar'"
                (click)="maximize()"
              >
                <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                  @if (maximized()) { <path d="M5 3h8v8M3 5h8v8H3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /> } @else { <rect x="3" y="3" width="10" height="10" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /> }
                </svg>
              </button>
            }
            @if (closable()) {
              <button
                type="button"
                data-smz-part="close"
                [attr.data-variant]="closeVariant"
                [class]="closeClass"
                aria-label="Fechar"
                (click)="close()"
              >
                <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
                </svg>
              </button>
            }
            </div>
          </div>
        }
        <div data-smz-part="content" class="min-h-0 flex-1 overflow-auto p-ui-dialog-content"><ng-content /></div>
        @if (footerTemplate(); as footerTpl) {
          <div data-smz-part="footer" class="flex justify-end gap-ui-dialog-footer border-t border-ui-dialog-footer px-ui-dialog-footer-x py-ui-dialog-footer-y">
            <ng-container [ngTemplateOutlet]="footerTpl" />
          </div>
        }
      </div>
    </ng-template>
  `,
})
export class SmzDialogComponent implements OnDestroy {
  public readonly visible = model(false);
  public readonly header = input<string | null | undefined>('');
  public readonly modal = input(true, { transform: booleanAttribute });
  public readonly closable = input(true, { transform: booleanAttribute });
  public readonly dismissableMask = input(false, { transform: booleanAttribute });
  public readonly closeOnEscape = input(true, { transform: booleanAttribute });
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly baseZIndex = input(0);
  /** Permite arrastar pelo cabecalho. */
  public readonly draggable = input(false, { transform: booleanAttribute });
  /** Mostra a alca nativa de redimensionar no canto inferior direito. */
  public readonly resizable = input(false, { transform: booleanAttribute });
  /** Mostra o botao de maximizar no cabecalho padrao (com `smzTemplate="header"` use `maximize()`). */
  public readonly maximizable = input(false, { transform: booleanAttribute });
  public readonly maximized = model(false);
  /** Posicao na tela (como o `position` do `p-dialog`). */
  public readonly position = input<SmzDialogPosition>('center');

  public readonly shown = output<void>();
  public readonly hidden = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly templates = contentChildren(SmzTemplateDirective);
  /** `header`: acoes extras na barra padrao (titulo, maximizar e fechar permanecem). `headerFull`: substitui a barra inteira. */
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly headerFullTemplate = computed(() => smzFindTemplate(this.templates(), 'headerFull'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));

  /** Variante do botão fechar: padrão do tema (`defaults.dialog.closeButtonVariant`) ou o do componente. */
  protected readonly closeVariant = smzResolveDialogCloseButtonVariant(smzComponentDefaults<SmzDialogDefaults>('dialog', SMZ_DIALOG_DEFAULTS));
  protected readonly closeClass = smzDialogCloseButtonClass(this.closeVariant);

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;

  /** `width`/`height`/`min-*`/`max-*` de `style` vao para o painel do overlay (relativos a viewport); o frame ocupa 100% dele. */
  protected readonly sizing = computed(() => smzSplitDialogSize(this.style()));

  protected readonly dx = signal(0);
  protected readonly dy = signal(0);

  constructor() {
    effect(() => {
      if (this.visible()) this.open();
      else this.dispose();
    });
    effect(() => {
      const maximized = this.maximized();
      const pane = this.sizing().pane;
      // `updateSize` do CDK so MESCLA as chaves recebidas: ao restaurar, height/max-height/min-* do maximizado
      // (100vh, 0) sobrevivem se nao forem repostos explicitamente (vazio = remove o estilo inline).
      this.overlayRef?.updateSize(maximized
        ? { width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', minWidth: '0', minHeight: '0' }
        : { width: pane.width ?? '', height: pane.height ?? '', minWidth: pane.minWidth ?? '', minHeight: pane.minHeight ?? '', maxWidth: pane.maxWidth ?? '95vw', maxHeight: pane.maxHeight ?? '' });
      // A estrategia global alinha por tamanho (flush a 100vh/100vw); reaplica para voltar ao alinhamento do `position`.
      this.overlayRef?.updatePosition();
    });
    effect(() => {
      const position = this.position();
      this.overlayRef?.updatePositionStrategy(this.strategyFor(position));
    });
  }

  /** Alterna entre maximizado e normal. */
  public maximize(): void {
    this.maximized.update((value) => !value);
    this.dx.set(0);
    this.dy.set(0);
  }

  protected startDrag(event: PointerEvent): void {
    if (!this.draggable() || this.maximized() || (event.target as HTMLElement).closest('button')) return;
    event.preventDefault();
    const startX = event.clientX - this.dx();
    const startY = event.clientY - this.dy();
    const move = (e: PointerEvent): void => {
      this.dx.set(e.clientX - startX);
      this.dy.set(e.clientY - startY);
    };
    const up = (): void => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  private strategyFor(position: SmzDialogPosition): GlobalPositionStrategy {
    const strategy = this.overlay.position().global();
    const horizontal = position.includes('left') ? 'left' : position.includes('right') ? 'right' : 'center';
    const vertical = position.startsWith('top') ? 'top' : position.startsWith('bottom') ? 'bottom' : position === 'left' || position === 'right' || position === 'center' ? 'center' : 'center';
    if (horizontal === 'left') strategy.left('0');
    else if (horizontal === 'right') strategy.right('0');
    else strategy.centerHorizontally();
    if (vertical === 'top') strategy.top('0');
    else if (vertical === 'bottom') strategy.bottom('0');
    else strategy.centerVertically();
    return strategy;
  }

  public close(): void {
    this.visible.set(false);
  }

  public ngOnDestroy(): void {
    this.dispose();
  }

  private open(): void {
    if (this.overlayRef) return;

    const modal = this.modal();
    this.overlayRef = this.overlay.create({
      hasBackdrop: modal,
      positionStrategy: this.strategyFor(this.position()),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      ...(this.maximized() ? { width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh' } : { ...this.sizing().pane, maxWidth: this.sizing().pane.maxWidth ?? '95vw' }),
    });

    SmzZIndex.set('modal', this.overlayRef.hostElement, 1100 + this.baseZIndex());
    smzInheritThemeScope(this.overlayRef, this.host.nativeElement);
    if (this.overlayRef.backdropElement) {
      this.overlayRef.backdropElement.style.zIndex = String(SmzZIndex.get(this.overlayRef.hostElement) - 1);
    }

    if (this.closeOnEscape()) {
      this.overlayRef.keydownEvents().pipe(filter((event) => event.key === 'Escape')).subscribe(() => this.close());
    }
    if (modal && this.dismissableMask()) {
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
