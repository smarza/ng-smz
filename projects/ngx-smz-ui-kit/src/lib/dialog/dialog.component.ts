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
        class="pointer-events-auto flex max-h-[90vh] max-w-[95vw] flex-col rounded-overlay border border-ui-line bg-ui-surface-2 font-ui text-ui-fg shadow-overlay"
        [class]="styleClass() ?? ''"
        [ngStyle]="style()"
      >
        @if (headerTemplate(); as headerTpl) {
          <div class="border-b border-ui-line px-4 py-3">
            <ng-container [ngTemplateOutlet]="headerTpl" />
          </div>
        }
        @else if (header() || closable()) {
          <div class="flex items-center justify-between gap-4 border-b border-ui-line px-4 py-3">
            <span class="text-ui-lg font-medium">{{ header() }}</span>
            @if (closable()) {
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
        <div class="min-h-0 flex-1 overflow-auto p-4"><ng-content /></div>
        @if (footerTemplate(); as footerTpl) {
          <div class="flex justify-end gap-2 border-t border-ui-line px-4 py-3">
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

  public readonly shown = output<void>();
  public readonly hidden = output<void>();

  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly headerTemplate = computed(() => smzFindTemplate(this.templates(), 'header'));
  protected readonly footerTemplate = computed(() => smzFindTemplate(this.templates(), 'footer'));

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

    const modal = this.modal();
    this.overlayRef = this.overlay.create({
      hasBackdrop: modal,
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });

    SmzZIndex.set('modal', this.overlayRef.hostElement, 1100 + this.baseZIndex());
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
