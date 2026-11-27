import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, fontWeight, number, shadow } from './helpers';

/**
 * Medidas da opção em um tamanho do grupo. A altura é a do controle menos o padding do grupo em cima e embaixo.
 * O padding horizontal padrão é o mesmo nos três tamanhos, como sempre foi; o token por tamanho deixa o tema variar.
 */
const size = (control: 'sm' | 'md' | 'lg', label: string, text: string): SmzTokenGroup => ({
  height: dimension(`calc({control.height.${control}} - 0.5rem)`, `Altura da opção do grupo de botões de seleção ${label}.`),
  paddingX: dimension('{control.paddingX.md}', `Padding horizontal da opção do grupo de botões de seleção ${label}.`),
  fontSize: dimension(`{text.${text}}`, `Tamanho de fonte da opção do grupo de botões de seleção ${label}.`),
});

/** Tokens de `ui-select-button`. */
export const SELECT_BUTTON_TOKENS = {
  background: color('{color.surface.3}', 'Fundo do grupo de botões de seleção.'),
  radius: dimension('{radius.control}', 'Raio do grupo de botões de seleção.'),
  padding: dimension('0.25rem', 'Padding do grupo de botões de seleção, em volta das opções.'),
  gap: dimension('0.25rem', 'Espaço entre as opções do grupo de botões de seleção.'),
  sm: size('sm', 'pequeno', 'sm'),
  md: size('md', 'padrão', 'md'),
  lg: size('lg', 'grande', 'lg'),
  option: {
    color: color('{color.fg.muted}', 'Texto e ícone da opção não selecionada.'),
    radius: dimension('{radius.control}', 'Raio da opção do grupo de botões de seleção.'),
    gap: dimension('0.5rem', 'Espaço entre o ícone e o rótulo da opção.'),
    fontWeight: fontWeight('500', 'Peso da fonte da opção do grupo de botões de seleção.'),
    duration: duration('{duration.default}', 'Duração da transição de cor da opção.'),
    hover: {
      color: color('{color.fg.default}', 'Texto e ícone da opção não selecionada sob o ponteiro.'),
    },
    selected: {
      background: color('{color.surface.1}', 'Fundo da opção selecionada.'),
      color: color('{color.fg.default}', 'Texto e ícone da opção selecionada.'),
      shadow: shadow('{shadow.card}', 'Sombra da opção selecionada.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Cor do anel de foco da opção.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade da opção desabilitada.'),
    },
  },
} satisfies SmzTokenGroup;
