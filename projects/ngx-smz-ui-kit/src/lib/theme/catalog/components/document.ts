import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, shadow } from './helpers';

/**
 * Tokens do módulo `smz-documents` do `@ngx-smz/core` (`smz-ui-document` e o `SmzDocumentBuilder`).
 *
 * São os estilos padrão do documento (`documents.defaultStyles` do `SmzUiBuilder`) e as classes `smz-document-*`.
 * O documento é uma folha impressa: os padrões são literais (papel branco, texto preto) e não acompanham o modo
 * escuro. Cores que o app passa pelo builder (`setBackgroundColor`, `setTextColor`…) são dado e não passam por aqui.
 */
export const DOCUMENT_TOKENS = {
  viewer: {
    background: color('{color.surface.1}', 'Fundo da área do visualizador, em volta da folha do documento.'),
  },
  paper: {
    background: color('#ffffff', 'Fundo da folha do documento.'),
    color: color('#000000', 'Texto da folha do documento.'),
    borderColor: color('#ffffff', 'Borda da folha do documento.'),
    shadow: shadow('0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', 'Sombra da folha do documento.'),
  },
  text: {
    base: {
      fontSize: dimension('1em', 'Tamanho de fonte do texto padrão do documento (`smz-document-text-base`).'),
      lineHeight: dimension('1.5em', 'Altura de linha do texto padrão do documento (`smz-document-text-base`).'),
    },
    xs: {
      fontSize: dimension('0.75em', 'Tamanho de fonte do texto extra pequeno do documento (`smz-document-text-xs`).'),
      lineHeight: dimension('1em', 'Altura de linha do texto extra pequeno do documento (`smz-document-text-xs`).'),
    },
    lg: {
      fontSize: dimension('1.125em', 'Tamanho de fonte do texto grande do documento (`smz-document-text-lg`).'),
      lineHeight: dimension('1.75em', 'Altura de linha do texto grande do documento (`smz-document-text-lg`).'),
    },
    '2xl': {
      fontSize: dimension('1.5em', 'Tamanho de fonte do texto de título do documento (`smz-document-text-2xl`).'),
      lineHeight: dimension('2em', 'Altura de linha do texto de título do documento (`smz-document-text-2xl`).'),
    },
  },
  cell: {
    borderColor: color('#424242', 'Borda das células do documento (`smz-document-border` e variações por lado).'),
    borderWidth: dimension('1px', 'Espessura da borda das células do documento.'),
  },
  content: {
    background: color('#ffffff', 'Fundo de cada bloco de conteúdo do documento.'),
  },
  title: {
    background: color('#e5e7eb', 'Fundo do título do documento.'),
    color: color('#000000', 'Texto do título do documento.'),
    fontWeight: fontWeight('700', 'Peso da fonte do título do documento.'),
  },
  subTitle: {
    color: color('#000000', 'Texto do subtítulo do documento.'),
    fontWeight: fontWeight('700', 'Peso da fonte do subtítulo do documento.'),
  },
  field: {
    label: {
      color: color('#000000', 'Texto do rótulo do campo do documento.'),
    },
    text: {
      color: color('#000000', 'Texto do valor do campo do documento.'),
    },
    alert: {
      color: color('red', 'Texto do valor do campo do documento em alerta (`useAlert`).'),
    },
  },
  table: {
    background: color('#ffffff', 'Fundo da tabela do documento.'),
    color: color('#000000', 'Texto da tabela do documento.'),
    header: {
      background: color('#e5e7eb', 'Fundo do cabeçalho das colunas da tabela do documento.'),
    },
  },
  component: {
    background: color('#ffffff', 'Fundo da célula de componente injetado do documento.'),
    color: color('#000000', 'Texto da célula de componente injetado do documento.'),
  },
} satisfies SmzTokenGroup;
