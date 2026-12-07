import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, fontWeight, number, shadow } from './helpers';

/** Tokens de `ui-date-picker`. */
export const DATE_PICKER_TOKENS = {
  field: {
    height: dimension('{input.md.height}', 'Altura do campo do date-picker.'),
    radius: dimension('{input.radius}', 'Raio do campo do date-picker.'),
    paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo do date-picker.'),
    fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo do date-picker.'),
    background: color('{input.background}', 'Fundo do campo do date-picker.'),
    color: color('{input.color}', 'Texto da data no campo do date-picker.'),
    borderColor: color('{input.borderColor}', 'Borda do campo do date-picker.'),
    duration: duration('{input.duration}', 'Duração da transição de cor do campo do date-picker.'),
    focus: {
      borderColor: color('{input.focus.borderColor}', 'Borda do campo do date-picker em foco.'),
      ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo do date-picker.'),
    },
    invalid: {
      borderColor: color('{input.invalid.borderColor}', 'Borda do campo do date-picker inválido.'),
    },
    disabled: {
      opacity: number('{input.disabled.opacity}', 'Opacidade do campo do date-picker desabilitado.'),
      background: color('{datePicker.field.background}', 'Fundo do campo do date-picker desabilitado.'),
      color: color('{datePicker.field.color}', 'Texto do campo do date-picker desabilitado.'),
      borderColor: color('{datePicker.field.borderColor}', 'Borda do campo do date-picker desabilitado.'),
    },
  },
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto do placeholder do date-picker.'),
  },
  icon: {
    radius: dimension('{radius.control}', 'Raio dos cantos direitos do botão de calendário do date-picker.'),
    color: color('{color.fg.muted}', 'Ícone do botão de calendário do date-picker.'),
    hover: {
      color: color('{color.fg.default}', 'Ícone do botão de calendário do date-picker sob o ponteiro.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do botão de calendário do date-picker desabilitado.'),
    },
  },
  panel: {
    offset: dimension('4px', 'Distância entre o campo e o painel do date-picker.'),
    width: dimension('18rem', 'Largura do painel do date-picker.'),
    padding: dimension('0.75rem', 'Padding do painel do date-picker.'),
    radius: dimension('{radius.overlay}', 'Raio do painel do date-picker.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do painel do date-picker.'),
    background: color('{color.surface.2}', 'Fundo do painel do date-picker.'),
    color: color('{color.fg.default}', 'Texto do painel do date-picker.'),
    borderColor: color('{color.line.default}', 'Borda do painel do date-picker.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel do date-picker.'),
  },
  header: {
    gap: dimension('0.25rem', 'Espaço entre a navegação e o título (mês e ano) do date-picker.'),
    fontWeight: fontWeight('500', 'Peso da fonte do título (mês e ano) do date-picker.'),
  },
  button: {
    hover: {
      background: color('{color.surface.3}', 'Fundo dos botões do painel do date-picker sob o ponteiro: navegação, título, hora e AM/PM.'),
    },
  },
  nav: {
    radius: dimension('{radius.pill}', 'Raio dos botões de mês anterior e seguinte do date-picker.'),
  },
  title: {
    radius: dimension('{radius.control}', 'Raio dos botões de mês e ano no título do date-picker.'),
    paddingX: dimension('0.5rem', 'Padding horizontal dos botões de mês e ano no título do date-picker.'),
    paddingY: dimension('0.25rem', 'Padding vertical dos botões de mês e ano no título do date-picker.'),
  },
  grid: {
    gap: dimension('0.25rem', 'Espaço entre as linhas de dias e entre as células de mês e ano do date-picker.'),
  },
  weekday: {
    paddingY: dimension('0.25rem', 'Padding vertical do nome do dia da semana no date-picker.'),
    fontSize: dimension('{text.xs}', 'Tamanho de fonte do nome do dia da semana no date-picker.'),
    fontWeight: fontWeight('500', 'Peso da fonte do nome do dia da semana no date-picker.'),
    color: color('{color.fg.muted}', 'Texto do nome do dia da semana no date-picker.'),
  },
  day: {
    radius: dimension('{radius.pill}', 'Raio do dia no calendário do date-picker.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do dia no calendário do date-picker.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do dia no calendário do date-picker.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do dia sob o ponteiro no date-picker.'),
    },
    selected: {
      background: color('{color.primary.default}', 'Fundo do dia selecionado no date-picker.'),
      color: color('{color.primary.contrast}', 'Texto do dia selecionado no date-picker.'),
    },
    range: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo dos dias dentro do intervalo selecionado no date-picker.'),
      color: color('{color.primary.default}', 'Texto dos dias dentro do intervalo selecionado no date-picker.'),
    },
    today: {
      borderColor: color('{color.primary.default}', 'Borda do dia de hoje no date-picker.'),
      color: color('{color.primary.default}', 'Texto do dia de hoje no date-picker.'),
    },
    outside: {
      color: color('{color.fg.subtle}', 'Texto dos dias de outro mês no date-picker.'),
    },
    disabled: {
      opacity: number('0.4', 'Opacidade do dia fora dos limites mínimo e máximo no date-picker.'),
    },
  },
  cell: {
    radius: dimension('{radius.control}', 'Raio da célula de mês ou de ano do date-picker.'),
    paddingX: dimension('0.5rem', 'Padding horizontal da célula de mês ou de ano do date-picker.'),
    paddingY: dimension('0.75rem', 'Padding vertical da célula de mês ou de ano do date-picker.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte da célula de mês ou de ano do date-picker.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo da célula de mês ou de ano sob o ponteiro no date-picker.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do mês ou do ano em exibição no date-picker.'),
      color: color('{color.primary.default}', 'Texto do mês ou do ano em exibição no date-picker.'),
    },
  },
  time: {
    gap: dimension('0.25rem', 'Espaço entre hora, minuto e segundo no date-picker.'),
    fontSize: dimension('{text.lg}', 'Tamanho de fonte da hora no date-picker.'),
    borderColor: color('{color.line.default}', 'Divisor entre o calendário e a hora do date-picker.'),
    step: {
      radius: dimension('0.25rem', 'Raio dos botões de aumentar e diminuir a hora do date-picker.'),
    },
  },
  ampm: {
    radius: dimension('{radius.control}', 'Raio do botão AM/PM do date-picker.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do botão AM/PM do date-picker.'),
    borderColor: color('{color.line.strong}', 'Borda do botão AM/PM do date-picker.'),
  },
  buttonbar: {
    borderColor: color('{color.line.default}', 'Divisor acima da barra de botões do date-picker.'),
    button: {
      radius: dimension('{radius.control}', 'Raio dos botões "hoje" e "limpar" do date-picker.'),
      paddingX: dimension('0.75rem', 'Padding horizontal dos botões "hoje" e "limpar" do date-picker.'),
      paddingY: dimension('0.25rem', 'Padding vertical dos botões "hoje" e "limpar" do date-picker.'),
      fontSize: dimension('{text.sm}', 'Tamanho de fonte dos botões "hoje" e "limpar" do date-picker.'),
      color: color('{color.primary.default}', 'Texto dos botões "hoje" e "limpar" do date-picker.'),
      hover: {
        background: color(alpha('{color.primary.default}', 10), 'Fundo dos botões "hoje" e "limpar" do date-picker sob o ponteiro.'),
      },
    },
  },
} satisfies SmzTokenGroup;
