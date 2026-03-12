/* eslint-disable @typescript-eslint/no-unsafe-call -- cloneDeep */
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { Observable } from 'rxjs';
import { SmzTimelineMarkerBuilder, SmzTimelineViewBuilder } from './template-builder';
import { cloneDeep } from 'lodash-es';
import { SmzTimelineState } from '../../modules/smz-timeline/models/smz-timeline-state';
import { SmzCardsTemplateBuilder } from '../smz-cards/template-builder';
import { SmzTimelineSourcesBuilder } from './source-builder';
import { SmzTimelineMenuBuilder } from './menu-builder';

export class SmzTimelineBuilder<T> {
  public timelineState: SmzTimelineState<T> = {
    items$: null,
    sources: [],
    selectedSource: null,
    isDebug: false,
    title: {
      isVisible: false,
      getText: null
    },
    locale: null,
    template: {
      _context: null,
      type: null,
      globalFilterProperties: [],
      listComponent: null,
      gridComponent: null
    },
    buttons: {
      callback: null,
      buttonClass: 'p-0',
      styleClass: 'p-button-rounded p-button-text p-button-plain',
      icon: 'fa-solid fa-ellipsis-vertical'
    },
    menu: {
      callback: null,
      buttonClass: 'p-0',
      styleClass: 'p-button-rounded p-button-text p-button-plain',
      icon: 'fa-solid fa-ellipsis-vertical'
    },
    view: {
      styleClass: {
        event: '',
        timeline: '',
      },
      align: 'alternate',
      layout: 'vertical'
    },
    marker: {
      styleClass: '',
      icon: 'fa-solid fa-circle'
    }
  };

  constructor(uiDefinitionName?: string) {

    if (uiDefinitionName) {
      throw Error('[SmzTimeline] Ui Definition integration is not implemented yet.');
    }

    this.setLocale('pt-BR');

  }

  public setSource(items$: Observable<T[]>): SmzTimelineBuilder<T> {

    if (this.timelineState.sources.length > 0) {
      throw Error('You can\'t call setSource() after sources().');
    }

    this.timelineState.items$ = items$;
    return this;
  }

  public sources(): SmzTimelineSourcesBuilder<T> {
    return new SmzTimelineSourcesBuilder<T>(this);
  }

  public setTitle(title: string): SmzTimelineBuilder<T> {
    this.timelineState.title.isVisible = true;
    this.timelineState.title.getText = (): string => title;

    return this;
  }

  public template(): SmzCardsTemplateBuilder<T, SmzTimelineBuilder<T>> {
    return new SmzCardsTemplateBuilder(this, this.timelineState.template);
  }

  public view(): SmzTimelineViewBuilder<T> {
    return new SmzTimelineViewBuilder<T>(this, this.timelineState.view, 'vertical');
  }

  public marker(): SmzTimelineMarkerBuilder<T> {
    return new SmzTimelineMarkerBuilder<T>(this, this.timelineState.marker);
  }

  public setDynamicTitle(callback: () => string): SmzTimelineBuilder<T> {
    this.timelineState.title.isVisible = true;
    this.timelineState.title.getText = callback;

    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzTimelineBuilder<T> {

    switch (language) {
    case 'pt-BR':
      this.timelineState.locale = {
        code: language,
        emptyMessage: 'Lista Vazia',
      };

      break;

    case 'en-US':

      this.timelineState.locale = {
        code: language,
        emptyMessage: 'Empty List',
      };

      break;

    default:
      break;
    }

    return this;
  }

  public setEmptyMessage(message: string): SmzTimelineBuilder<T> {
    this.timelineState.locale.emptyMessage = message;
    return this;
  }

  public buttons(items?: SmzMenuItem[]): SmzTimelineMenuBuilder<T> {

    if (this.timelineState.buttons?.callback !== null && this.timelineState.buttons?.callback !== undefined) {
      throw Error('[Smz Timeline] You can\'t call \'buttons\' because it is already set.');
    }

    return new SmzTimelineMenuBuilder<T>(this, this.timelineState.buttons, items);
  }

  public menu(items?: SmzMenuItem[]): SmzTimelineMenuBuilder<T> {

    if (this.timelineState.menu?.callback !== null && this.timelineState.menu?.callback !== undefined) {
      throw Error('[Smz Timeline] You can\'t call \'menu\' because it is already set.');
    }

    return new SmzTimelineMenuBuilder<T>(this, this.timelineState.menu, items);
  }

  public debugMode(): SmzTimelineBuilder<T> {
    this.timelineState.isDebug = true;
    return this;
  }

  public build(): SmzTimelineState<T> {

    if (this.timelineState.template.type === null || this.timelineState.template.type === undefined) {
      throw Error('[Smz Timeline] You need to set a template.');
    }

    if (this.timelineState.sources.length > 0) {
      const defaultSource = this.timelineState.sources.some(x => x.isDefault) ? this.timelineState.sources.find(x => x.isDefault) : this.timelineState.sources[0];
      this.timelineState.selectedSource = defaultSource;
      this.timelineState.items$ = defaultSource.items$;
    }

    if (this.timelineState.items$ === null || this.timelineState.items$ === undefined) {
      throw Error('[Smz Timeline] You can\'t call \'build()\' without setting the source.');
    }

    if (this.timelineState.isDebug) {
      // eslint-disable-next-line no-console -- debug only
      console.log(cloneDeep(this.timelineState));
    }

    return this.timelineState;
  }
}