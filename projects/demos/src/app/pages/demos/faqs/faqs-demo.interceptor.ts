import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { FaqCreation, FaqDetails, FaqUpdate } from '@ngx-smz/core';
import { FAQS_DEMO_ENDPOINT, FAQS_DEMO_TAG } from './faqs-demo.config';

const INITIAL_DEMO_FAQS: FaqDetails[] = [
  {
    id: 'faq-1',
    question: 'O que é o NgxSmzFaqsModule?',
    answer:
      '<p>É um painel flutuante de perguntas frequentes ativado por rota. Coloque <code>&lt;smz-faqs&gt;</code> no layout raiz e habilite via <code>data.faqs</code> na rota.</p>',
  },
  {
    id: 'faq-2',
    question: 'Como ativar o painel em uma página?',
    answer:
      '<p>Na definição da rota, informe <code>data: { faqs: { enabled: true, tag: \'demo\' } }</code>. O botão de ajuda só aparece nas rotas com FAQs habilitados.</p>',
  },
  {
    id: 'faq-3',
    question: 'De onde vêm as perguntas e respostas?',
    answer:
      '<p>O módulo chama o endpoint configurado em <code>SmzFaqsConfig.endpoint</code> (GET <code>{endpoint}/{tag}</code>). Neste demo as respostas são mockadas localmente.</p>',
  },
  {
    id: 'faq-4',
    question: 'Quem pode criar ou editar FAQs?',
    answer:
      '<p>Ações de criação, edição e exclusão exigem a claim definida em <code>creationClaim</code> (neste demo: <code>MANAGE_FAQS</code>).</p>',
  },
];

const faqsByTag: Record<string, FaqDetails[]> = {
  [FAQS_DEMO_TAG]: [...INITIAL_DEMO_FAQS],
};

function isFaqsDemoRequest(url: string): boolean {
  return url.includes(FAQS_DEMO_ENDPOINT);
}

function createIdentifier(): string {
  return `faq-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

/**
 * Intercepta chamadas ao endpoint de FAQs do demo e devolve dados em memória,
 * para o painel funcionar sem backend.
 */
export const faqsDemoInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isFaqsDemoRequest(request.url)) {
    return next(request);
  }

  if (request.method === 'GET') {
    const tag = request.url.split('/').pop() ?? FAQS_DEMO_TAG;
    const items = faqsByTag[tag] ?? [];

    return of(new HttpResponse({ status: 200, body: items }));
  }

  if (request.method === 'POST') {
    const payload = request.body as FaqCreation;
    const created: FaqDetails = {
      id: createIdentifier(),
      question: payload.question,
      answer: payload.answer,
    };
    const existingItems = faqsByTag[payload.tag] ?? [];

    faqsByTag[payload.tag] = [created, ...existingItems];

    return of(new HttpResponse({ status: 200, body: created }));
  }

  if (request.method === 'PUT') {
    const payload = request.body as FaqUpdate;
    const existingItems = faqsByTag[payload.tag] ?? [];
    const updated: FaqDetails = {
      id: payload.id,
      question: payload.question,
      answer: payload.answer,
    };

    faqsByTag[payload.tag] = existingItems.map((item) => {
      if (item.id === payload.id) {
        return updated;
      }

      return item;
    });

    return of(new HttpResponse({ status: 200, body: updated }));
  }

  if (request.method === 'DELETE') {
    const id = request.url.split('/').pop() ?? '';

    Object.keys(faqsByTag).forEach((tag) => {
      faqsByTag[tag] = faqsByTag[tag].filter((item) => item.id !== id);
    });

    return of(new HttpResponse({ status: 200, body: null }));
  }

  return next(request);
};
