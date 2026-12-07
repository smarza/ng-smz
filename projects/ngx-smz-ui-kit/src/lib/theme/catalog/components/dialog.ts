import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, shadow } from './helpers';

/** Tokens de `ui-dialog`, da moldura do `SmzDialogService` e do conteúdo do `SmzConfirmationService`. */
export const DIALOG_TOKENS = {
  maxWidth: dimension('95vw', 'Largura máxima do dialog (fora do modo maximizado).'),
  maxHeight: dimension('90vh', 'Altura máxima do dialog (fora do modo maximizado).'),
  radius: dimension('{radius.overlay}', 'Raio do dialog.'),
  maximized: {
    radius: dimension('0', 'Raio do dialog maximizado, que ocupa a tela toda.'),
  },
  background: color('{color.surface.2}', 'Fundo do dialog.'),
  color: color('{color.fg.default}', 'Texto do dialog.'),
  borderColor: color('{color.line.default}', 'Borda do dialog.'),
  shadow: shadow('{shadow.overlay}', 'Sombra do dialog.'),
  header: {
    gap: dimension('1rem', 'Espaço entre o título e as ações do cabeçalho do dialog.'),
    paddingX: dimension('1rem', 'Padding horizontal do cabeçalho do dialog.'),
    paddingY: dimension('0.75rem', 'Padding vertical do cabeçalho do dialog.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho do dialog e borda do botão fechar na variante `outlined`.'),
    background: color('transparent', 'Fundo do cabeçalho do dialog. Os cantos de cima seguem `dialog.radius`. Para um cabeçalho escuro, ajuste também `dialog.action.color` e `dialog.action.hover.*`.'),
    color: color('{dialog.color}', 'Texto (título) do cabeçalho do dialog.'),
  },
  title: {
    fontSize: dimension('{text.lg}', 'Tamanho de fonte do título do dialog.'),
    fontWeight: fontWeight('500', 'Peso da fonte do título do dialog.'),
  },
  actions: {
    gap: dimension('0.25rem', 'Espaço entre os botões de maximizar e fechar do dialog.'),
  },
  action: {
    radius: dimension('{radius.pill}', 'Raio dos botões de maximizar e fechar do dialog.'),
    color: color('{color.fg.muted}', 'Ícone dos botões de maximizar e fechar do dialog.'),
    duration: duration('{duration.default}', 'Duração da transição de cor dos botões de maximizar e fechar do dialog.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo dos botões de maximizar e fechar do dialog sob o ponteiro.'),
      color: color('{dialog.action.color}', 'Ícone dos botões de maximizar e fechar do dialog sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco dos botões de maximizar e fechar do dialog.'),
    },
  },
  content: {
    padding: dimension('1rem', 'Padding da área de conteúdo do dialog.'),
  },
  footer: {
    gap: dimension('0.5rem', 'Espaço entre os botões do rodapé do dialog.'),
    paddingX: dimension('1rem', 'Padding horizontal do rodapé do dialog.'),
    paddingY: dimension('0.75rem', 'Padding vertical do rodapé do dialog.'),
    borderColor: color('{color.line.default}', 'Divisor acima do rodapé do dialog.'),
  },
  confirm: {
    gap: dimension('0.75rem', 'Espaço entre o ícone e a mensagem da confirmação.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte da mensagem da confirmação.'),
    color: color('{color.fg.default}', 'Texto da mensagem da confirmação.'),
    icon: {
      fontSize: dimension('{text.xl}', 'Tamanho do ícone da confirmação.'),
      color: color('{color.warning.default}', 'Cor do ícone da confirmação.'),
    },
    actions: {
      gap: dimension('0.5rem', 'Espaço entre os botões de rejeitar e aceitar da confirmação.'),
    },
  },
} satisfies SmzTokenGroup;
