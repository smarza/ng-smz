/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, Injectable, inject } from '@angular/core';
import { SmzButtonComponent } from '../button/button.component';
import { SmzDialogConfig, SmzDialogRef } from '../dialog/dialog-ref';
import { SmzDialogService } from '../dialog/dialog.service';

/** Opcoes de `SmzConfirmationService.confirm` (mesmos nomes do `Confirmation` do PrimeNG). */
export interface SmzConfirmation {
  message?: string;
  header?: string;
  /** Classe do icone exibido ao lado da mensagem (ex.: `fa-solid fa-triangle-exclamation`). */
  icon?: string;
  acceptLabel?: string;
  rejectLabel?: string;
  /** Esconde o botao de aceitar/rejeitar. */
  acceptVisible?: boolean;
  rejectVisible?: boolean;
  /** Severidade do botao de aceitar (ex.: `danger` destrutivo, `success` aprovar). */
  acceptSeverity?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
  accept?: () => void;
  reject?: () => void;
  width?: string;
  closeOnEscape?: boolean;
}

@Component({
  selector: 'ui-confirm-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent],
  template: `
    <div data-smz-part="confirm" class="flex items-start gap-ui-dialog-confirm font-ui text-ui-dialog-confirm-size text-ui-dialog-confirm">
      @if (options.icon) {
        <i [class]="options.icon + ' mt-0.5 text-ui-dialog-confirm-icon-size text-ui-dialog-confirm-icon'" aria-hidden="true"></i>
      }
      <p class="m-0 flex-1">{{ options.message }}</p>
    </div>
    <div data-smz-part="confirm-actions" class="mt-5 flex justify-end gap-ui-dialog-confirm-actions">
      @if (options.rejectVisible !== false) {
        <button smzButton type="button" severity="secondary" variant="outlined" [label]="options.rejectLabel ?? 'Não'" (click)="close(false)"></button>
      }
      @if (options.acceptVisible !== false) {
        <button smzButton type="button" [severity]="options.acceptSeverity ?? 'primary'" [label]="options.acceptLabel ?? 'Sim'" (click)="close(true)"></button>
      }
    </div>
  `,
})
export class SmzConfirmContentComponent {
  protected readonly options: SmzConfirmation = inject(SmzDialogConfig).data as SmzConfirmation;
  private readonly ref = inject(SmzDialogRef<boolean>);

  protected close(accepted: boolean): void {
    this.ref.close(accepted);
  }
}

/**
 * Confirmacao modal. Substitui o `ConfirmationService` + `<p-confirmdialog>` do PrimeNG
 * (nao ha componente a declarar no template).
 *
 * confirm.confirm({ message: 'Excluir?', header: 'Confirmacao', icon: 'fa-solid fa-triangle-exclamation', accept: () => ..., reject: () => ... });
 */
@Injectable({ providedIn: 'root' })
export class SmzConfirmationService {
  private readonly dialogs = inject(SmzDialogService);

  public confirm(confirmation: SmzConfirmation): SmzDialogRef<boolean> {
    const ref = this.dialogs.open<boolean>(SmzConfirmContentComponent, {
      header: confirmation.header ?? 'Confirmação',
      width: confirmation.width ?? '28rem',
      closeOnEscape: confirmation.closeOnEscape ?? true,
      data: confirmation,
    });
    ref.onClose.subscribe((accepted) => {
      if (accepted === true) confirmation.accept?.();
      else confirmation.reject?.();
    });
    return ref;
  }
}
