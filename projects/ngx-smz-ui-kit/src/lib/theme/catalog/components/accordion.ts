import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, number } from './helpers';

/** Tokens de `ui-accordion` e das suas peças (`ui-accordion-panel`, `ui-accordion-header`, `ui-accordion-content`). */
export const ACCORDION_TOKENS = {
  radius: dimension('{radius.control}', 'Raio do acordeão.'),
  color: color('{color.fg.default}', 'Texto do acordeão.'),
  borderColor: color('{color.line.default}', 'Borda do acordeão.'),
  panel: {
    borderColor: color('{color.line.default}', 'Divisor entre os painéis do acordeão.'),
  },
  header: {
    gap: dimension('0.5rem', 'Espaço entre o título e a seta do cabeçalho do acordeão.'),
    paddingX: dimension('1rem', 'Padding horizontal do cabeçalho do acordeão.'),
    paddingY: dimension('0.75rem', 'Padding vertical do cabeçalho do acordeão.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do cabeçalho do acordeão.'),
    fontWeight: fontWeight('500', 'Peso da fonte do cabeçalho do acordeão.'),
    background: color('{color.surface.1}', 'Fundo do cabeçalho do acordeão.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do cabeçalho e do giro da seta do acordeão.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do cabeçalho do acordeão sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do cabeçalho do acordeão.'),
    },
    icon: {
      color: color('{color.fg.muted}', 'Seta do cabeçalho do acordeão.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do cabeçalho do painel desabilitado do acordeão.'),
    },
  },
  content: {
    paddingX: dimension('1rem', 'Padding horizontal do conteúdo do painel do acordeão.'),
    paddingY: dimension('0.75rem', 'Padding vertical do conteúdo do painel do acordeão.'),
  },
} satisfies SmzTokenGroup;
