import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight } from './helpers';

/**
 * Tokens do diálogo de exportação do `@ngx-smz/core` (`SmzExportDialogService`): o título do documento gerado.
 * O documento é uma página de impressão (PDF), por isso as cores são fixas e não acompanham o modo escuro.
 * A moldura do diálogo lê `dynamicDialog.*` e a tabela do documento lê os tokens do módulo de documentos.
 */
export const EXPORT_DIALOG_TOKENS = {
  title: {
    background: color('#f8fafc', 'Fundo da faixa de título do documento de exportação.'),
    color: color('#000', 'Texto do título do documento de exportação.'),
    fontWeight: fontWeight('700', 'Peso da fonte do título do documento de exportação.'),
    fontSize: dimension('1.25rem', 'Tamanho de fonte do título do documento de exportação.'),
  },
} satisfies SmzTokenGroup;
