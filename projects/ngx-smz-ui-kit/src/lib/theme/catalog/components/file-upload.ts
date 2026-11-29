import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, fontWeight, number } from './helpers';

/** Tokens de `ui-file-upload`. */
export const FILE_UPLOAD_TOKENS = {
  color: color('{color.fg.default}', 'Texto da seleção de arquivos: botão de escolher e nome dos arquivos.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da seleção de arquivos.'),
  duration: duration('{duration.default}', 'Duração da transição de cor da área de soltar e do botão de escolher.'),
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade da área de soltar quando a seleção de arquivos está desabilitada.'),
  },
  dropzone: {
    background: color('{color.surface.1}', 'Fundo da área de soltar arquivos.'),
    borderColor: color('{color.line.strong}', 'Borda tracejada da área de soltar arquivos.'),
    radius: dimension('{radius.card}', 'Raio da área de soltar arquivos.'),
    padding: dimension('1.5rem', 'Padding da área de soltar arquivos.'),
    gap: dimension('0.5rem', 'Espaço entre o botão de escolher e o texto de apoio da área de soltar.'),
    dragging: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo da área de soltar enquanto um arquivo é arrastado sobre ela.'),
      borderColor: color('{color.primary.default}', 'Borda da área de soltar enquanto um arquivo é arrastado sobre ela.'),
    },
  },
  button: {
    borderColor: color('{color.line.strong}', 'Borda do botão de escolher arquivo.'),
    radius: dimension('{radius.control}', 'Raio do botão de escolher arquivo.'),
    paddingX: dimension('{control.paddingX.md}', 'Padding horizontal do botão de escolher arquivo.'),
    paddingY: dimension('0.5rem', 'Padding vertical do botão de escolher arquivo.'),
    fontWeight: fontWeight('500', 'Peso da fonte do botão de escolher arquivo.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de escolher arquivo sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Cor do anel de foco do botão de escolher arquivo.'),
    },
  },
  hint: {
    color: color('{color.fg.muted}', 'Texto de apoio da área de soltar ("ou arraste aqui").'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do texto de apoio da área de soltar.'),
  },
  list: {
    gap: dimension('0.5rem', 'Espaço entre os arquivos escolhidos.'),
  },
  item: {
    borderColor: color('{color.line.default}', 'Borda do arquivo escolhido.'),
    radius: dimension('{radius.control}', 'Raio do arquivo escolhido.'),
    paddingX: dimension('0.75rem', 'Padding horizontal do arquivo escolhido.'),
    paddingY: dimension('0.5rem', 'Padding vertical do arquivo escolhido.'),
    gap: dimension('0.5rem', 'Espaço entre o nome do arquivo escolhido e o botão de remover.'),
    meta: {
      color: color('{color.fg.muted}', 'Texto do tamanho do arquivo escolhido.'),
      fontSize: dimension('{text.sm}', 'Tamanho de fonte do tamanho do arquivo escolhido.'),
    },
  },
  remove: {
    size: dimension('1.5rem', 'Largura e altura do botão de remover arquivo.'),
    radius: dimension('{radius.pill}', 'Raio do botão de remover arquivo.'),
    color: color('{color.fg.muted}', 'Ícone do botão de remover arquivo.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de remover arquivo sob o ponteiro.'),
    },
  },
} satisfies SmzTokenGroup;
