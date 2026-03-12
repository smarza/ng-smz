/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzCommentsState } from '../../modules/smz-comments/models/smz-comments-state';

export class SmzCommentsBuilder {
  public _state: SmzCommentsState = {
    entityId: null,
    loadOnInit: true,
    fullWidth: true,
    focus: false,
    response: {
      enabled: true
    },
    locale: null,
  };
  constructor(entityId: string) {
    this._state.entityId = entityId;

    this.setLocale('pt-BR');
  }

  public avoidLoadOnInit(): SmzCommentsBuilder {
    this._state.loadOnInit = false;
    return this;
  }

  public useFocus(): SmzCommentsBuilder {
    this._state.focus = true;
    return this;
  }

  public disableResponse(): SmzCommentsBuilder {
    this._state.response.enabled = false;
    return this;
  }

  public setTitle(title: string): SmzCommentsBuilder {
    this._state.locale.title = title;
    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzCommentsBuilder {

    switch (language) {
    case 'pt-BR':
      this._state.locale = {
        code: language,
        title: 'Comentários',
        emptyMessage: 'Nenhum Comentário.',
        refreshButton: 'ATUALIZAR',
        createButton: 'NOVO',
        updateMessage: 'Última atualização',
        firstMessage: 'Seja o primeiro a fazer um comentário.',
        answser: 'Responder'
      };

      break;

    case 'en-US':

      this._state.locale = {
        code: language,
        title: 'Comments',
        emptyMessage: 'No comments.',
        refreshButton: 'REFRESH',
        createButton: 'NEW',
        updateMessage: 'Last update',
        firstMessage: 'Be the first to make a comment.',
        answser: 'Answer'
      };

      break;

    default:
      break;
    }

    return this;
  }

  public build(): SmzCommentsState {
    return this._state;
  }
}