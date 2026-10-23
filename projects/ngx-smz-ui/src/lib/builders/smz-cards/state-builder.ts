import { Type } from '@angular/core';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzCardsState } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzCardsMenuBuilder } from './menu-builder';
import { Observable } from 'rxjs';
import { SmzCardsTemplateBuilder, SmzCardViewBuilder } from './template-builder';
import { SmzCardsSourcesBuilder } from './source-builder';
import { SmzAdvancedInjectable } from '../../modules/smz-cards/models/smz-cards-component';

export class SmzCardsBuilder<TData> {
  private isGlobalFilterHidden = false;
  public cardsState: SmzCardsState<TData> = {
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
      /* eslint-disable-next-line no-underscore-dangle -- model property */
      _context: null,
      type: null,
      globalFilterProperties: [],
      gridComponent: null,
      listComponent: null
    },
    grid: {
      isVisible: false,
      styleClass: {
        all: '',
        layout: 'w-full flex-none lg:w-6/12 xl:w-3/12',
        padding: 'p-2',
        general: ''
      }
    },
    list: {
      isVisible: false,
      styleClass: {
        all: '',
        layout: 'w-full flex-none lg:w-6/12 xl:w-3/12',
        padding: 'p-2',
        general: ''
      }
    },
    buttons: {
      callback: null,
      buttonClass: 'p-0',
      styleClass: 'p-button-outlined p-button-plain',
      icon: 'fa-solid fa-ellipsis-vertical'
    },
    menu: {
      callback: null,
      buttonClass: 'p-0',
      styleClass: 'p-button-rounded p-button-text p-button-plain',
      icon: 'fa-solid fa-ellipsis-vertical'
    },
    view: {
      rowsPerPage: 9,
      paginator: true,
      showGlobalFilter: false,
      showLayoutOptions : true,
      filterBy: '',
      layout: 'grid',
      showHeader: true,
      dataViewContentStyles: '',
      dataViewStyleClass: '',
      gridStyleClass: '',
      emptyMessageType: 'html',
      emptyMessageComponent: null
    }
  };

  constructor(uiDefinitionName?: string) {

    if (uiDefinitionName) {
      throw Error('[SmzCards] Ui Definition integration is not implemented yet.');
    }

    this.setLocale('pt-BR');

  }

  public setSource(items$: Observable<TData[]>): SmzCardsBuilder<TData> {

    if (this.cardsState.sources.length > 0) {
      throw Error('You can\'t call setSource() after sources().');
    }

    this.cardsState.items$ = items$;
    return this;
  }

  public sources(): SmzCardsSourcesBuilder<TData> {
    return new SmzCardsSourcesBuilder<TData>(this);
  }

  public setTitle(title: string): SmzCardsBuilder<TData> {
    this.cardsState.title.isVisible = true;
    this.cardsState.title.getText = (): string => title;

    return this;
  }

  public hideHeader(): SmzCardsBuilder<TData> {
    this.cardsState.view.showHeader = false;

    return this;
  }

  public template(): SmzCardsTemplateBuilder<TData, SmzCardsBuilder<TData>> {
    return new SmzCardsTemplateBuilder(this, this.cardsState.template);
  }

  public grid(): SmzCardViewBuilder<TData> {
    return new SmzCardViewBuilder(this, this.cardsState.grid, 'grid');
  }

  public list(): SmzCardViewBuilder<TData> {
    return new SmzCardViewBuilder(this, this.cardsState.list, 'list');
  }

  public setDynamicTitle(callback: () => string): SmzCardsBuilder<TData> {
    this.cardsState.title.isVisible = true;
    this.cardsState.title.getText = callback;

    return this;
  }

  public setRowsPerPage(rows: number): SmzCardsBuilder<TData> {
    this.cardsState.view.rowsPerPage = rows;
    return this;
  }

  public setDataViewContainerStyles(styles: string): SmzCardsBuilder<TData> {
    this.cardsState.view.dataViewContentStyles = styles;
    return this;
  }

  public setDataVieStyleClass(styles: string): SmzCardsBuilder<TData> {
    this.cardsState.view.dataViewStyleClass = styles;
    return this;
  }

  public setGridStyleClass(styles: string): SmzCardsBuilder<TData> {
    this.cardsState.view.gridStyleClass = styles;
    return this;
  }

  public hidePaginator(): SmzCardsBuilder<TData> {
    this.cardsState.view.paginator = false;
    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzCardsBuilder<TData> {

    switch (language) {
    case 'pt-BR':
      this.cardsState.locale = {
        code: language,
        globalSearch: {
          placeholder: 'Pesquisa Global'
        },
        paginator: {
          previous: 'Anterior',
          next: 'Próximo',
          showing: 'Mostrando',
          to: 'a',
          of: 'de',
          results: 'Resultados',
        },
        emptyMessage: 'Lista Vazia',
      };

      break;

    case 'en-US':

      this.cardsState.locale = {
        code: language,
        globalSearch: {
          placeholder: 'Global Search'
        },
        paginator: {
          previous: 'Previous',
          next: 'Next',
          showing: 'Showing',
          to: 'to',
          of: 'of',
          results: 'Results',
        },
        emptyMessage: 'Empty List',
      };

      break;

    default:
      break;
    }

    return this;
  }

  public hideLayoutOptions(): SmzCardsBuilder<TData> {
    this.cardsState.view.showLayoutOptions = false;
    return this;
  }

  public setGlobalFilterProperties(...properties: string[]): SmzCardsBuilder<TData> {
    for (const property of properties) {
      const path = property?.trim();
      if (path == null || path === '') {
        continue;
      }

      if (!this.cardsState.template.globalFilterProperties.includes(path)) {
        this.cardsState.template.globalFilterProperties.push(path);
      }
    }

    return this;
  }

  public hideGlobalFilter(): SmzCardsBuilder<TData> {
    this.isGlobalFilterHidden = true;
    this.cardsState.view.showGlobalFilter = false;
    return this;
  }

  public setEmptyMessage(message: string): SmzCardsBuilder<TData> {
    this.cardsState.locale.emptyMessage = message;
    this.cardsState.view.emptyMessageType = 'html';
    return this;
  }

  public setComponentEmptyMessage(component: Type<unknown>): SmzCardsInjectableComponentBuilder<SmzCardsBuilder<TData>> {
    this.cardsState.view.emptyMessageType = 'component';
    this.cardsState.view.emptyMessageComponent = {
      component: component,
      inputs: [],
      outputs: []
    };

    return new SmzCardsInjectableComponentBuilder<SmzCardsBuilder<TData>>(this, this.cardsState.view.emptyMessageComponent);
  }

  public buttons(items?: SmzMenuItem[]): SmzCardsMenuBuilder<TData> {

    if (this.cardsState.buttons?.callback !== null && this.cardsState.buttons?.callback !== undefined) {
      throw Error('[Smz Cards] You can\'t call \'buttons\' because it is already set.');
    }

    return new SmzCardsMenuBuilder<TData>(this, this.cardsState.buttons, items);
  }

  public menu(items?: SmzMenuItem[]): SmzCardsMenuBuilder<TData> {

    if (this.cardsState.menu?.callback !== null && this.cardsState.menu?.callback !== undefined) {
      throw Error('[Smz Cards] You can\'t call \'menu\' because it is already set.');
    }

    return new SmzCardsMenuBuilder<TData>(this, this.cardsState.menu, items);
  }

  public debugMode(): SmzCardsBuilder<TData> {
    this.cardsState.isDebug = true;
    return this;
  }

  public build(): SmzCardsState<TData> {

    if (this.cardsState.template.type === null || this.cardsState.template.type === undefined) {
      throw Error('[Smz Cards] You need to set a template.');
    }

    const uniqueProperties = this.cardsState.template.globalFilterProperties
      .map(property => property?.trim())
      .filter((property): property is string => property != null && property !== '')
      .filter((property, index, all) => all.indexOf(property) === index);

    this.cardsState.template.globalFilterProperties.splice(0, this.cardsState.template.globalFilterProperties.length, ...uniqueProperties);
    this.cardsState.view.filterBy = uniqueProperties.join(',');
    this.cardsState.view.showGlobalFilter = !this.isGlobalFilterHidden;

    if (this.cardsState.sources.length > 0) {
      const defaultSource = this.cardsState.sources.some(x => x.isDefault) ? this.cardsState.sources.find(x => x.isDefault) : this.cardsState.sources[0];
      this.cardsState.selectedSource = defaultSource;
      this.cardsState.items$ = defaultSource.items$;
    }

    if (this.cardsState.items$ === null || this.cardsState.items$ === undefined) {
      throw Error('[Smz Cards] You can\'t call \'build()\' without setting the source.');
    }

    if (this.cardsState.grid.isVisible === false || this.cardsState.list.isVisible === false) {
      this.cardsState.view.showLayoutOptions = false;
    }

    if (this.cardsState.isDebug) {
      // console.log(cloneDeep(this.cardsState));
    }

    return this.cardsState;
  }
}

export class SmzCardsInjectableComponentBuilder<TBuilder> {
  protected that = this;

  constructor(protected parentBuilder: TBuilder, protected injectableConfig: SmzAdvancedInjectable) {
  }

  public addDataToInput(input: string): SmzCardsInjectableComponentBuilder<TBuilder> {
    this.injectableConfig.inputs.push({ input, value: null, injectData: true, injectState: false, dataPath: null });
    return this;
  }

  public addContextToInput(input: string): SmzCardsInjectableComponentBuilder<TBuilder> {
    this.injectableConfig.inputs.push({ input, value: null, injectData: false, injectState: true, dataPath: null });
    return this;
  }

  public addInputFromModel(input: string, dataPath: string): SmzCardsInjectableComponentBuilder<TBuilder> {
    this.injectableConfig.inputs.push({ input, dataPath, value: null, injectData: false, injectState: false });
    return this;
  }

  public addInput(input: string, value: unknown): SmzCardsInjectableComponentBuilder<TBuilder> {
    this.injectableConfig.inputs.push({ input, value, dataPath: null, injectData: false, injectState: false });
    return this;
  }

  public addOutput(output: string, callback: (data: unknown) => void): SmzCardsInjectableComponentBuilder<TBuilder> {
    this.injectableConfig.outputs.push({ output, callback });
    return this;
  }

  public get cards(): TBuilder {
    return this.parentBuilder;
  }

}