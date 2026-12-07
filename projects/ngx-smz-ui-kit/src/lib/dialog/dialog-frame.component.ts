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
import { SMZ_DIALOG_DEFAULTS, SmzDialogDefaults, smzDialogCloseButtonClass, smzResolveDialogCloseButtonVariant } from './dialog-defaults';
import { SmzDialogConfig, SmzDialogRef } from './dialog-ref';
import { smzSplitDialogSize } from './dialog-size';
import { smzComponentDefaults } from '../theme/component-defaults';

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
      data-smz-part="root"
      class="flex max-h-ui-dialog-max max-w-ui-dialog-max flex-col rounded-ui-dialog border border-ui-dialog bg-ui-dialog font-ui text-ui-dialog shadow-ui-dialog"
      [class]="config.styleClass ?? ''"
      [style.width]="size.pane.width ? '100%' : null"
      [style.height]="size.pane.height ? '100%' : null"
      [ngStyle]="size.rest"
    >
      @if (config.showHeader !== false) {
        <div data-smz-part="header" class="flex items-center justify-between gap-ui-dialog-header rounded-t-ui-dialog border-b border-ui-dialog-header bg-ui-dialog-header text-ui-dialog-header px-ui-dialog-header-x py-ui-dialog-header-y">
          <span data-smz-part="title" class="text-ui-dialog-title-size font-ui-dialog-title">{{ config.header }}</span>
          @if (config.closable !== false) {
            <button
              type="button"
              data-smz-part="close"
              [attr.data-variant]="closeVariant"
              [class]="closeClass"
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
      <div data-smz-part="content" class="min-h-0 flex-1 overflow-auto p-ui-dialog-content" [ngStyle]="config.contentStyle">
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

  /** Variante do botão fechar: padrão do tema (`defaults.dialog.closeButtonVariant`) ou o do componente. */
  protected readonly closeVariant = smzResolveDialogCloseButtonVariant(smzComponentDefaults<SmzDialogDefaults>('dialog', SMZ_DIALOG_DEFAULTS));
  protected readonly closeClass = smzDialogCloseButtonClass(this.closeVariant);

  private readonly injector = inject(Injector);
  private readonly contentType = inject(SMZ_DIALOG_CONTENT);
  private readonly host = viewChild.required('content', { read: ViewContainerRef });

  constructor() {
    afterNextRender(() => {
      this.host().createComponent(this.contentType, { injector: this.injector });
    });
  }
}
