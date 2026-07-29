import { SmzCommentsBuilder, SmzCommentsState } from '@ngx-smz/core';
import { COMMENTS_DEMO_ENTITY_IDS } from './comments-demo.config';

export interface CommentsUseCase {
  id: string;
  title: string;
  description: string;
  getConfig: () => SmzCommentsState;
  snippet: string;
}

function buildBasicComments(): SmzCommentsState {
  return new SmzCommentsBuilder(COMMENTS_DEMO_ENTITY_IDS.basic)
    .setTitle('Comentários')
    .build();
}

function buildNoRepliesComments(): SmzCommentsState {
  return new SmzCommentsBuilder(COMMENTS_DEMO_ENTITY_IDS.noReplies)
    .setTitle('Sem respostas')
    .disableResponse()
    .build();
}

function buildEnglishComments(): SmzCommentsState {
  return new SmzCommentsBuilder(COMMENTS_DEMO_ENTITY_IDS.english)
    .setLocale('en-US')
    .setTitle('Comments (en-US)')
    .build();
}

function buildManualLoadComments(): SmzCommentsState {
  return new SmzCommentsBuilder(COMMENTS_DEMO_ENTITY_IDS.manualLoad)
    .avoidLoadOnInit()
    .useFocus()
    .setTitle('Carga manual')
    .build();
}

const SNIPPET_BASIC = `const state = new SmzCommentsBuilder('${COMMENTS_DEMO_ENTITY_IDS.basic}')
  .setTitle('Comentários')
  .build();

// template
<smz-comments-section [state]="state"></smz-comments-section>`;

const SNIPPET_NO_REPLIES = `const state = new SmzCommentsBuilder('${COMMENTS_DEMO_ENTITY_IDS.noReplies}')
  .setTitle('Sem respostas')
  .disableResponse()
  .build();`;

const SNIPPET_ENGLISH = `const state = new SmzCommentsBuilder('${COMMENTS_DEMO_ENTITY_IDS.english}')
  .setLocale('en-US')
  .setTitle('Comments (en-US)')
  .build();`;

const SNIPPET_MANUAL_LOAD = `const state = new SmzCommentsBuilder('${COMMENTS_DEMO_ENTITY_IDS.manualLoad}')
  .avoidLoadOnInit()
  .useFocus()
  .setTitle('Carga manual')
  .build();

// Sem loadOnInit, o usuário clica em "CARREGAR COMENTÁRIOS".
// useFocus() foca o textarea ao abrir o dialog de novo comentário.`;

export const COMMENTS_USE_CASES: CommentsUseCase[] = [
  {
    id: 'basic',
    title: 'Basic',
    description:
      'Seção padrão com carga automática, criação de comentários e respostas em árvore.',
    getConfig: buildBasicComments,
    snippet: SNIPPET_BASIC,
  },
  {
    id: 'no-replies',
    title: 'Sem respostas',
    description:
      'disableResponse() esconde o link "Responder" em cada comentário.',
    getConfig: buildNoRepliesComments,
    snippet: SNIPPET_NO_REPLIES,
  },
  {
    id: 'english',
    title: 'Locale en-US',
    description: 'Textos da UI em inglês via setLocale(\'en-US\').',
    getConfig: buildEnglishComments,
    snippet: SNIPPET_ENGLISH,
  },
  {
    id: 'manual-load',
    title: 'Carga manual',
    description:
      'avoidLoadOnInit() não busca ao montar; useFocus() foca o campo ao criar.',
    getConfig: buildManualLoadComments,
    snippet: SNIPPET_MANUAL_LOAD,
  },
];
