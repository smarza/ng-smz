import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzEasyMenuTableBuilder } from './menu-builder';
import { SmzEasyTableBodyColumn, SmzEasyTableHeader, SmzEasyTableState } from '../../standalones/easy-table/models/smz-easy-table-state';
import { SmzEasyTableActionContent } from '../../standalones/easy-table/models/smz-easy-table-contents';
import { SmzEasyColumnCollectionBuilder } from './column-builder';
import { SmzEasyTablePaginatorBuilder } from './paginator-builder';
import { SmzEasyTableOptimizationsBuilder } from './optimizations-builder';

export class SmzEasyTableBuilder {
  public tableState: SmzEasyTableState = {
    isDebug: false,
    title: {
      isVisible: false,
      getText: null
    },
    locale: null,
    config: {
      dataIdProperty: 'id',
      throttle: {
        isEnabled: false,
        interval: 500,
        method: 'auto',
        incrementPercentage: 200
      }
    },
    desktop: {
      enabled: true,
      containerStyleClass: 'overflow-auto rounded-ui-easy-table shadow-ui-easy-table hidden md:block',
      tableStyleClass: 'w-full',
      layout: 'auto',
      head: {
        styleClass: 'bg-ui-easy-table-header border-b-2 border-ui-easy-table-header',
        sortMode: 'multiple',
        headers: [],
        visibleCount: 0
      },
      body: {
        styleClass: 'divide-y divide-ui-easy-table-row',
        evenRow: {
          styleClass: 'bg-ui-easy-table-row-odd'
        },
        oddRow: {
          styleClass: 'bg-ui-easy-table-row-even'
        },
        columns: []
      }
    },
    mobile: {
      enabled: false,
      head: null,
      body: null
    },
    paginator: {
      itemsPerPage: 6,
      maxVisiblePages: 6,
      isVisible: true,
      showResults: true,
    },
    globalSearch: {
      isEnabled: true,
      isOptimized: false,
      interval: 1000,
      incrementPercentage: 200
    }
  };

  public tempMenuRef: { column: SmzEasyTableBodyColumn, header: SmzEasyTableHeader } = null;

  constructor(uiDefinitionName?: string) {

    if (uiDefinitionName) {
      throw Error('[Smz Eazy Table] Ui Definition integration is not implemented yet.');
    }

    this.setLocale('pt-BR');

  }

  public setTitle(title: string): SmzEasyTableBuilder {
    this.tableState.title.isVisible = true;
    this.tableState.title.getText = (): string => title;

    return this;
  }

  public setDynamicTitle(callback: () => string): SmzEasyTableBuilder {
    this.tableState.title.isVisible = true;
    this.tableState.title.getText = callback;

    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzEasyTableBuilder {

    switch (language) {
    case 'pt-BR':
      this.tableState.locale = {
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

      this.tableState.locale = {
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

  public setEmptyMessage(message: string): SmzEasyTableBuilder {
    this.tableState.locale.emptyMessage = message;
    return this;
  }

  public paginator(itemsPerPage: number = 10): SmzEasyTablePaginatorBuilder {
    return new SmzEasyTablePaginatorBuilder(this, itemsPerPage);
  }

  public optimize(): SmzEasyTableOptimizationsBuilder {
    return new SmzEasyTableOptimizationsBuilder(this);
  }

  public setDataIdProperty(property: string): SmzEasyTableBuilder {
    this.tableState.config.dataIdProperty = property;
    return this;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- reserved for future implementation
  public setSize(_size: 'small' | 'regular' | 'large'): SmzEasyTableBuilder {
    throw Error('[Smz Eazy Table] setSize is not implemented yet.');
    return this;
  }

  public menu(items?: SmzMenuItem[]): SmzEasyMenuTableBuilder {

    if (this.tempMenuRef !== null && this.tempMenuRef !== undefined
      && (this.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== null
      && (this.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== undefined) {
      throw Error('[Smz Eazy Table] You can\'t call \'menu\' while using dynamic menu.');
    }

    return new SmzEasyMenuTableBuilder(this, items);
  }

  public columns(): SmzEasyColumnCollectionBuilder {
    return new SmzEasyColumnCollectionBuilder(this);
  }

  public debugMode(): SmzEasyTableBuilder {
    this.tableState.isDebug = true;
    return this;
  }

  public build(): SmzEasyTableState {

    this.tableState.desktop.head.visibleCount = this.tableState.desktop.head.headers.filter(x => x.isVisible).length;

    if (this.tempMenuRef !== null && this.tempMenuRef !== undefined) {

      this.tableState.desktop.head.headers.push(this.tempMenuRef.header);
      this.tableState.desktop.body.columns.push(this.tempMenuRef.column);
    }

    if (this.tableState.isDebug) {
      // eslint-disable-next-line no-console -- debug only
      console.log(this.tableState);
    }

    return this.tableState;
  }
}