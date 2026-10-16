/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgStyle } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  InjectionToken,
  Injector,
  Type,
  ViewContainerRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { SmzDialogConfig, SmzDialogRef } from './dialog-ref';
import { smzSplitDialogSize } from './dialog-size';

/** Componente que sera criado dentro do dialog. */
export const SMZ_DIALOG_CONTENT = new InjectionToken<Type<unknown>>('SMZ_DIALOG_CONTENT');

/** Moldura do dialog: cabecalho com titulo e botao fechar, mais a area do conteudo. */
@Component({
  selector: 'ui-dialog-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgStyle],
  // O painel do CDK e `display:flex`: o host e item flex e so ocupa o painel dimensionado se tiver largura/altura 100%.
  host: { class: 'pointer-events-auto block', '[class.w-full]': '!!size.pane.width', '[class.h-full]': '!!size.pane.height' },
  template: `
    <div
      role="dialog"
      aria-modal="true"
      [attr.aria-label]="config.header || null"
      class="flex max-h-[90vh] max-w-[95vw] flex-col rounded-overlay border border-ui-line bg-ui-surface-2 font-ui text-ui-fg shadow-overlay"
      [class]="config.styleClass ?? ''"
      [style.width]="size.pane.width ? '100%' : null"
      [style.height]="size.pane.height ? '100%' : null"
      [ngStyle]="size.rest"
    >
      @if (config.showHeader !== false) {
        <div class="flex items-center justify-between gap-4 border-b border-ui-line px-4 py-3">
          <span class="text-ui-lg font-medium">{{ config.header }}</span>
          @if (config.closable !== false) {
            <button
              type="button"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ui-fg-muted transition-colors duration-ui hover:bg-ui-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus"
              aria-label="Fechar"
              (click)="ref.close()"
            >
              <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
              </svg>
            </button>
          }
        </div>
      }
      <div class="min-h-0 flex-1 overflow-auto p-4" [ngStyle]="config.contentStyle">
        <ng-container #content />
      </div>
    </div>
  `,
})
export class SmzDialogFrameComponent {
  protected readonly config = inject(SmzDialogConfig);
  protected readonly ref = inject(SmzDialogRef);
  /** Tamanho vai para o painel do overlay (ver `smzSplitDialogSize`); o frame ocupa 100% dele. */
  protected readonly size = smzSplitDialogSize(this.config.style, { width: this.config.width, height: this.config.height });

  private readonly injector = inject(Injector);
  private readonly contentType = inject(SMZ_DIALOG_CONTENT);
  private readonly host = viewChild.required('content', { read: ViewContainerRef });

  constructor() {
    afterNextRender(() => {
      this.host().createComponent(this.contentType, { injector: this.injector });
    });
  }
}
