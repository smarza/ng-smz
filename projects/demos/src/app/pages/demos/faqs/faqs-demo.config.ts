import { SmzFaqsConfig } from '@ngx-smz/core';

export const FAQS_DEMO_ENDPOINT = '/api/faqs';
export const FAQS_DEMO_TAG = 'demo';

export const smzFaqsDemoConfig: SmzFaqsConfig = {
  endpoint: FAQS_DEMO_ENDPOINT,
  databaseCacheTimeout: 10,
  creationClaim: 'MANAGE_FAQS',
  placeholders: {
    searchTitle: 'Como posso ajudar?',
    searchPlaceholder: 'Digite palavras-chave para buscar respostas',
    contentTitle: 'Perguntas Frequentes',
    creationTitle: 'Adicionar Conhecimento',
    emptyMessage: 'Nenhum conteúdo foi encontrado.',
    creationMessage: 'Seja o primeiro a criar um conteúdo.',
    supportMessage: 'Caso precise, procure o suporte ou o administrador do seu sistema.',
    noSearchResultsMessage: 'Refine sua busca e tente novamente.',
  },
  layouts: {
    positions: {
      top: '10%',
      middle: '48%',
      bottom: '80%',
    },
  },
};
