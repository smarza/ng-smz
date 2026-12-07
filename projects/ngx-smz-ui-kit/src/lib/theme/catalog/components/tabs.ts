import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, number } from './helpers';

/** Tokens de `ui-tabs` e das suas peças (`ui-tab-list`, `ui-tab`, `ui-tab-panels`). */
export const TABS_TOKENS = {
  color: color('{color.fg.default}', 'Texto das abas e dos seus painéis.'),
  list: {
    borderColor: color('{color.line.default}', 'Linha abaixo da lista de abas.'),
    background: color('transparent', 'Fundo da lista de abas.'),
  },
  tab: {
    gap: dimension('0.5rem', 'Espaço entre o ícone e o rótulo da aba.'),
    paddingX: dimension('1rem', 'Padding horizontal da aba.'),
    paddingY: dimension('0.75rem', 'Padding vertical da aba.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte da aba.'),
    fontWeight: fontWeight('500', 'Peso da fonte da aba.'),
    color: color('{color.fg.muted}', 'Texto da aba inativa.'),
    borderColor: color('transparent', 'Linha sob a aba inativa.'),
    borderWidth: dimension('2px', 'Espessura da linha sob a aba (a barra da aba ativa).'),
    background: color('transparent', 'Fundo da aba inativa.'),
    duration: duration('{duration.default}', 'Duração da transição de cor da aba.'),
    hover: {
      color: color('{color.fg.default}', 'Texto da aba inativa sob o ponteiro.'),
      background: color('transparent', 'Fundo da aba inativa sob o ponteiro.'),
    },
    active: {
      color: color('{color.primary.default}', 'Texto da aba ativa.'),
      borderColor: color('{color.primary.default}', 'Linha sob a aba ativa.'),
      background: color('transparent', 'Fundo da aba ativa.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco da aba.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade da aba desabilitada.'),
    },
  },
  panels: {
    padding: dimension('1rem', 'Espaço entre a lista de abas e o conteúdo do painel.'),
  },
} satisfies SmzTokenGroup;
