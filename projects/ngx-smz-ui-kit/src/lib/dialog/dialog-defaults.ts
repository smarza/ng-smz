/* eslint-disable max-len -- classes Tailwind literais */
import type { SmzButtonLegacySeverity, SmzButtonSeverity, SmzButtonVariant } from '../button/button.component';

/**
 * Aparência do botão fechar do cabeçalho do dialog: só o ícone (`text`) ou com borda (`outlined`).
 * A borda usa a cor das linhas do cabeçalho (`dialog.header.borderColor`).
 */
export type SmzDialogCloseButtonVariant = 'text' | 'outlined';

/** Aparência dos botões do dialog que o tema pode definir (`defaults.dialog` do arquivo de tema). */
export interface SmzDialogDefaults {
  /** Botão fechar do `ui-dialog` e da moldura do `SmzDialogService`. */
  closeButtonVariant: SmzDialogCloseButtonVariant;
  /** Botão Cancelar dos diálogos do `@ngx-smz/core`, quando `builtInButtons.cancelClass` não foi definido. */
  cancelButtonVariant: SmzButtonVariant;
  /** Severidade do mesmo botão. Sem valor, vale a severidade padrão do botão (`defaults.button.severity`). */
  cancelButtonSeverity?: SmzButtonSeverity | SmzButtonLegacySeverity;
}

export const SMZ_DIALOG_DEFAULTS: SmzDialogDefaults = { closeButtonVariant: 'text', cancelButtonVariant: 'outlined' };

const CLOSE_BUTTON_BASE =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui-dialog-action text-ui-dialog-action transition-colors duration-ui-dialog-action hover:bg-ui-dialog-action-hover hover:text-ui-dialog-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-dialog-action-focus';

const CLOSE_BUTTON_VARIANT: Record<SmzDialogCloseButtonVariant, string> = {
  text: '',
  outlined: 'border border-ui-dialog-header',
};

/** Variante do botão fechar: o padrão do tema vence o do componente; um valor desconhecido cai no do componente. */
export function smzResolveDialogCloseButtonVariant(defaults: Partial<SmzDialogDefaults> = SMZ_DIALOG_DEFAULTS): SmzDialogCloseButtonVariant {
  const variant = defaults.closeButtonVariant;

  return variant != null && variant in CLOSE_BUTTON_VARIANT ? variant : SMZ_DIALOG_DEFAULTS.closeButtonVariant;
}

/** Classes do botão fechar do cabeçalho do dialog para a variante dada. */
export function smzDialogCloseButtonClass(variant: SmzDialogCloseButtonVariant): string {
  const extra = CLOSE_BUTTON_VARIANT[variant];

  return extra ? `${CLOSE_BUTTON_BASE} ${extra}` : CLOSE_BUTTON_BASE;
}

/** Variante e severidade que o rodapé do diálogo passa ao botão Cancelar. `undefined` deixa o botão decidir. */
export interface SmzDialogCancelButton {
  variant?: SmzButtonVariant;
  severity?: SmzButtonSeverity | SmzButtonLegacySeverity;
}

/**
 * Aparência do botão Cancelar dos diálogos do core. Precedência: `cancelClass` (da chamada, do preset ou da
 * configuração de diálogos do app) decide sozinho, como sempre; sem ele vale o padrão do tema, e por fim o do componente.
 */
export function smzResolveDialogCancelButton(cancelClass: string | null | undefined, defaults: Partial<SmzDialogDefaults> = SMZ_DIALOG_DEFAULTS): SmzDialogCancelButton {
  if (cancelClass != null && cancelClass.trim() !== '') return {};

  return {
    variant: defaults.cancelButtonVariant ?? SMZ_DIALOG_DEFAULTS.cancelButtonVariant,
    severity: defaults.cancelButtonSeverity ?? SMZ_DIALOG_DEFAULTS.cancelButtonSeverity,
  };
}
