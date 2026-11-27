import { SmzTokenGroup } from '../token.models';
import { SeverityName, bySeverity, color, dimension, fontWeight } from './helpers';

/** Semânticos de cada severidade da tag. A secundária usa as superfícies, não uma cor de destaque. */
const TONE: Record<SeverityName, { background: string; color: string }> = {
  primary: { background: '{color.primary.default}', color: '{color.primary.contrast}' },
  secondary: { background: '{color.surface.3}', color: '{color.fg.default}' },
  danger: { background: '{color.danger.default}', color: '{color.danger.contrast}' },
  success: { background: '{color.success.default}', color: '{color.success.contrast}' },
  warning: { background: '{color.warning.default}', color: '{color.warning.contrast}' },
};

/** Tokens de `ui-tag`. */
export const TAG_TOKENS = {
  gap: dimension('0.25rem', 'Espaço entre o ícone e o texto da tag.'),
  paddingX: dimension('0.5rem', 'Padding horizontal da tag.'),
  paddingY: dimension('0.125rem', 'Padding vertical da tag.'),
  radius: dimension('{radius.control}', 'Raio da tag.'),
  rounded: {
    radius: dimension('{radius.pill}', 'Raio da tag arredondada (`rounded`).'),
  },
  fontSize: dimension('{text.xs}', 'Tamanho de fonte da tag.'),
  fontWeight: fontWeight('500', 'Peso da fonte da tag.'),
  ...bySeverity((name, label) => ({
    background: color(TONE[name].background, `Fundo da tag ${label}.`),
    color: color(TONE[name].color, `Texto e ícone da tag ${label}.`),
  })),
} satisfies SmzTokenGroup;
