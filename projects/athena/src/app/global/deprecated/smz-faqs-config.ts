import { environment } from '../../../environments/environment';
import { SmzFaqsConfig } from '@ngx-smz/core';

export const smzFaqsConfig: SmzFaqsConfig = {
  endpoint: `${environment.serverUrl}/api/faqs`,
  databaseCacheTimeout: 2,
  creationClaim: 'MANAGE_FAQS',
  placeholders: {
    searchTitle: 'Como posso ajuda-lo?',
    searchPlaceholder: 'Digite palavras-chave para buscar respostas',
    contentTitle: 'Peguntas Frequentes?',
    creationTitle: 'Adicionar Conhecimento?',
    emptyMessage: 'Nenhum conteúdo foi encontrado.',
    creationMessage: 'Seja o primeiro a criar um conteúdo.',
    supportMessage: 'Caso precise, procure o suporte ou o administrador do seu sistema.',
    noSearchResultsMessage: 'Refine sua busca e tente novamente.'
  },
  layouts: {
    positions: {
      'top': '10%',
      'middle': '48%',
      'bottom': '80%',
    }
  }
};