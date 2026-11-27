import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight } from './helpers';

/**
 * Tokens de `smz-form-group` (`@ngx-smz/core`): o que o formulário acrescenta em volta dos campos.
 * Os campos são componentes do kit e leem os próprios tokens (`input.*`, `select.*`, `checkbox.*`…).
 */
export const FORM_TOKENS = {
  field: {
    margin: dimension('0.5em', 'Margem acima e abaixo de cada campo do formulário (espaço entre campos).'),
    fontSize: dimension('1em', 'Tamanho de fonte do valor dos campos dentro do formulário, relativo à escala do formulário.'),
  },
  groupTitle: {
    fontSize: dimension('1.3em', 'Tamanho de fonte do título de grupo do formulário.'),
    fontWeight: fontWeight('600', 'Peso da fonte do título de grupo do formulário.'),
    margin: dimension('0.6em', 'Margem acima do título de grupo do formulário.'),
    gap: dimension('0.2em', 'Espaço entre o título de grupo e os campos do grupo.'),
  },
  label: {
    fontSize: dimension('1em', 'Tamanho de fonte do rótulo de campo, relativo à escala do formulário.'),
    gap: dimension('0.25em', 'Espaço entre o rótulo e o campo.'),
    help: {
      color: color('#3b82f6', 'Cor padrão do ícone de ajuda ao lado do rótulo (`withHelp`).'),
    },
    warning: {
      color: color('#ef4444', 'Cor padrão do ícone de aviso ao lado do rótulo (`withConditionalTooltip`).'),
    },
  },
  error: {
    fontSize: dimension('0.8em', 'Tamanho de fonte da mensagem de validação do campo.'),
    color: color('red', 'Cor da mensagem de validação do campo e da tabela obrigatória em diálogo.'),
  },
  upload: {
    radius: dimension('5px', 'Raio da caixa do campo de arquivo.'),
    background: color('{input.background}', 'Fundo da caixa do campo de arquivo.'),
    borderColor: color('{input.borderColor}', 'Borda da caixa do campo de arquivo.'),
    icon: {
      color: color('{color.primary.default}', 'Cor padrão do ícone de envio do campo de arquivo.'),
    },
    link: {
      color: color('{color.primary.default}', 'Cor do texto clicável "escolha o arquivo" do campo de arquivo.'),
      disabled: {
        color: color('#6b7280', 'Cor do texto "escolha o arquivo" com o campo de arquivo desabilitado.'),
      },
    },
  },
  checkbox: {
    label: {
      fontSize: dimension('0.875rem', 'Tamanho de fonte do rótulo ao lado de um checkbox do formulário (avulso ou de grupo).'),
      lineHeight: dimension('1.25rem', 'Altura de linha do rótulo ao lado de um checkbox do formulário.'),
    },
  },
  contentMask: {
    color: color('{input.color}', 'Texto do campo de conteúdo com variáveis (content mask).'),
    background: color('{input.background}', 'Fundo do campo de conteúdo com variáveis.'),
    borderColor: color('{color.line.default}', 'Borda do campo de conteúdo com variáveis.'),
    radius: dimension('2px', 'Raio do campo de conteúdo com variáveis.'),
    padding: dimension('0.5em', 'Padding do campo de conteúdo com variáveis.'),
    disabled: {
      color: color('{color.surface.3}', 'Texto do campo de conteúdo com variáveis desabilitado.'),
    },
    variable: {
      color: color('#22c55e', 'Cor padrão das variáveis dentro do campo de conteúdo com variáveis.'),
      fontWeight: fontWeight('700', 'Peso da fonte das variáveis dentro do campo de conteúdo com variáveis.'),
    },
  },
} satisfies SmzTokenGroup;
