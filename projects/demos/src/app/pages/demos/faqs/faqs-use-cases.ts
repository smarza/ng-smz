export interface FaqsUseCase {
  id: string;
  title: string;
  description: string;
  snippet: string;
}

const SNIPPET_SETUP = `import { NgxSmzFaqsModule, SmzFaqsConfig } from '@ngx-smz/core';

export const smzFaqsConfig: SmzFaqsConfig = {
  endpoint: '/api/faqs',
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

// app.config.ts
importProvidersFrom(
  NgxSmzFaqsModule.forRoot(smzFaqsConfig),
);

// app.component.html (layout raiz)
<smz-faqs></smz-faqs>`;

const SNIPPET_ROUTE_DATA = `import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'faqs',
    loadComponent: () =>
      import('./pages/demos/faqs/faqs-demo.component').then(
        (module) => module.FaqsDemoComponent
      ),
    data: {
      faqs: {
        enabled: true,
        tag: 'demo',
      },
    },
  },
];`;

const SNIPPET_POSITIONS = `<!-- Posição vertical do botão flutuante (padrão: bottom) -->
<smz-faqs verticalPosition="bottom"></smz-faqs>
<smz-faqs verticalPosition="middle"></smz-faqs>
<smz-faqs verticalPosition="top"></smz-faqs>

<!-- Abrir já expandido -->
<smz-faqs [expanded]="true"></smz-faqs>`;

const SNIPPET_API = `// GET    {endpoint}/{tag}     → FaqDetails[]
// POST   {endpoint}           → FaqCreation → FaqDetails
// PUT    {endpoint}           → FaqUpdate → FaqDetails
// DELETE {endpoint}/{id}      → void

interface FaqDetails {
  id: string;
  question: string;
  answer: string; // HTML permitido
}

interface FaqsRouterConfig {
  enabled: boolean;
  tag: string;
}`;

export const FAQS_USE_CASES: FaqsUseCase[] = [
  {
    id: 'setup',
    title: 'Setup (forRoot)',
    description:
      'Registre o módulo com forRoot no bootstrap e coloque <smz-faqs> uma vez no layout raiz da aplicação.',
    snippet: SNIPPET_SETUP,
  },
  {
    id: 'route-data',
    title: 'Ativação por rota',
    description:
      'O painel só aparece quando a rota ativa tem data.faqs.enabled = true. O tag identifica o conjunto de FAQs carregado da API.',
    snippet: SNIPPET_ROUTE_DATA,
  },
  {
    id: 'positions',
    title: 'Posição do botão',
    description:
      'Use verticalPosition para posicionar o botão (top, middle ou bottom). Os percentuais vêm de SmzFaqsConfig.layouts.positions.',
    snippet: SNIPPET_POSITIONS,
  },
  {
    id: 'api',
    title: 'Contrato da API',
    description:
      'O módulo espera um CRUD REST no endpoint configurado. As respostas (answer) aceitam HTML.',
    snippet: SNIPPET_API,
  },
];
