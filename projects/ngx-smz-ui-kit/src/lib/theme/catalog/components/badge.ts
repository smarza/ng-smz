import { SmzTokenGroup } from '../token.models';
import { SeverityName, bySeverity, color, dimension, fontWeight } from './helpers';

/** Semânticos de cada severidade do badge. A secundária usa as superfícies, não uma cor de destaque. */
const TONE: Record<SeverityName, { background: string; color: string }> = {
  primary: { background: '{color.primary.default}', color: '{color.primary.contrast}' },
  secondary: { background: '{color.surface.3}', color: '{color.fg.default}' },
  danger: { background: '{color.danger.default}', color: '{color.danger.contrast}' },
  success: { background: '{color.success.default}', color: '{color.success.contrast}' },
  warning: { background: '{color.warning.default}', color: '{color.warning.contrast}' },
};

/** Tokens de `ui-badge` e do badge sobreposto da diretiva `smzBadge` (parte `overlay`). */
export const BADGE_TOKENS = {
  height: dimension('1.25rem', 'Altura do badge.'),
  minWidth: dimension('1.25rem', 'Largura mínima do badge.'),
  paddingX: dimension('0.375rem', 'Padding horizontal do badge.'),
  radius: dimension('{radius.pill}', 'Raio do badge.'),
  fontSize: dimension('{text.xs}', 'Tamanho de fonte do badge.'),
  fontWeight: fontWeight('500', 'Peso da fonte do badge.'),
  overlay: {
    height: dimension('1rem', 'Altura do badge sobreposto a um elemento (`smzBadge`).'),
    minWidth: dimension('1rem', 'Largura mínima do badge sobreposto a um elemento (`smzBadge`).'),
    paddingX: dimension('0.25rem', 'Padding horizontal do badge sobreposto a um elemento (`smzBadge`).'),
  },
  ...bySeverity((name, label) => ({
    background: color(TONE[name].background, `Fundo do badge ${label}.`),
    color: color(TONE[name].color, `Texto do badge ${label}.`),
  })),
} satisfies SmzTokenGroup;
