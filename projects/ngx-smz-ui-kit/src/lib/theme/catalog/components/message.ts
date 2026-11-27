import { SmzTokenGroup } from '../token.models';
import { SeverityName, alpha, bySeverity, color, dimension } from './helpers';

/** Semânticos de cada severidade da mensagem: fundo suave com borda. A secundária usa as superfícies, não uma cor de destaque. */
const TONE: Record<SeverityName, { borderColor: string; background: string; color: string }> = {
  primary: { borderColor: alpha('{color.primary.default}', 30), background: alpha('{color.primary.default}', 10), color: '{color.primary.default}' },
  secondary: { borderColor: '{color.line.default}', background: '{color.surface.3}', color: '{color.fg.default}' },
  danger: { borderColor: alpha('{color.danger.default}', 30), background: alpha('{color.danger.default}', 10), color: '{color.danger.default}' },
  success: { borderColor: alpha('{color.success.default}', 30), background: alpha('{color.success.default}', 10), color: '{color.success.default}' },
  warning: { borderColor: alpha('{color.warning.default}', 40), background: alpha('{color.warning.default}', 10), color: '{color.warning.default}' },
};

/** Tokens de `ui-message`. As severidades `info`, `warn` e `error` do componente usam `primary`, `warning` e `danger`. */
export const MESSAGE_TOKENS = {
  gap: dimension('0.5rem', 'Espaço entre o ícone e o texto da mensagem.'),
  radius: dimension('{radius.control}', 'Raio da mensagem.'),
  borderWidth: dimension('1px', 'Espessura da borda da mensagem.'),
  paddingX: dimension('0.75rem', 'Padding horizontal da mensagem.'),
  paddingY: dimension('0.5rem', 'Padding vertical da mensagem.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da mensagem.'),
  ...bySeverity((name, label) => ({
    borderColor: color(TONE[name].borderColor, `Borda da mensagem ${label}.`),
    background: color(TONE[name].background, `Fundo da mensagem ${label}.`),
    color: color(TONE[name].color, `Texto e ícone da mensagem ${label}.`),
  })),
} satisfies SmzTokenGroup;
