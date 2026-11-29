/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access */
import { Store } from '@ngxs/store';
import { cloneDeep, flatten, sortBy } from 'lodash-es';
import { GlobalInjector } from '../../../lib/common/services/global-injector';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzTableState } from '../../modules/smz-tables/models/table-state';
import { StateBuilderFunctions } from './state-builder-functions';
import { SmzColumnCollectionBuilder } from './column-builder';
import { SmzMenuTableBuilder } from './menu-builder';
import { SmzForm } from '../../modules/smz-forms/models/smz-forms';
import { SmzControlTypes } from '../../modules/smz-forms/models/control-types';
import { convertFormFeature } from '../smz-dialogs/dialog-input-conversion';
import { UiDefinitionsDbSelectors } from '../../state/database/ui-definitions/ui-definitions.selectors';
import { SmzBatchMenuBuilder } from './batch-menu-builder';
import { SmzEditableTableBuilder } from './editable-builder';
import { Observable } from 'rxjs';
import { SmzTableExcelBuilder } from './excel-builder';
import { SmzTableViewportBuilder } from './viewport';
import { SmzCaptionButtonsBuilder } from './caption-buttons-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { generateGUID } from '../../common/utils/guid-generator';
import { WritableSignal } from '@angular/core';
import { SmzTableSelectionHandle } from '../../modules/smz-tables/models/table-selection-handle';

// SCROLL TRUE =>
//   MIN-WIDTH PODE TER PX
//   MIN-WIDTH NÃO PODE SER AUTO

// SCROLL FALSE =>
//   MIN-WIDTH PODE SER PX
//   MIN-WIDTH PODE SER AUTO

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- public default generic; `unknown` would break consumers that omit TData
export class SmzTableBuilder<TData = any> extends SmzBuilderUtilities<SmzTableBuilder<TData>>{
  protected override that = this;
  public tableState: SmzTableState = {
    isValid: true,
    isDebug: false,
    columns: [],
    source: {
      items$: null,
      signalItems: null
    },
    actions: {
      customActions: {
        columnWidth: 0,
        isVisible: false,
        ngStyle: null
      },
      menu: {
        isVisible: false,
        items: [],
        styles: {
          icon: 'fa-solid fa-bars',
          styleClass: '',
          buttonClass: ''
        },
        behavior: 'overlay',
        minWidth: null
      },
      batchActions: {
        isVisible: false,
        items: [],
        ngStyle: null
      },
      rowBehavior: {
        clickCallback: null,
        hoverable: true,
        isClickable: false,
        expandRowOnClick: false,
        highlights: { ids: [] },
        preserveLayoutInSmallDevices: false,
        cellStyleClass: ''
      }
    },
    editable: {
      isEditable: false,
      update: {
        isButtonVisible: false,
        isButtonDisabled: false,
        accessClaim: null,
        overrideActionPayloadCallback: null,
        condition: () => true,
        onInit: () => {}
      },
      creation: {
        isButtonVisible: false,
        isButtonDisabled: false,
        buttonLabel: 'Criar',
        accessClaim: null,
        overrideActionPayloadCallback: null,
        onInit: () => {}
      },
      remove: {
        isButtonVisible: false,
        isButtonDisabled: false,
        accessClaim: null,
        overrideActionPayloadCallback: null,
        condition: () => true,
        onInit: () => {}
      },
      actions:
      {
        update: null,
        creation: null,
        remove: null,
      },
      mapResults: [],
      ngStyle: null
    },
    caption: {
      rowSelection: {
        isButtonVisible: false,
        isEnabled: false,
        callback: null,
        columnWidth: '3em',
        validationMode: 'none',
        ngStyle: null
      },
      exportToPdf: {
        isButtonVisible: false,
      },
      exportToExcel: {
        isButtonVisible: false,
        exportHyperLinkAsHtml: false,
        globalDateFormat: null,
        filename: 'export',
        maxFilenameLength: 100,
        maxFilenameShortenSuffix: '(...)',
        includeUserAsAuthor: false
      },
      clearFilters: {
        callback: null,
        isButtonVisible: false,
      },
      columnVisibility: {
        showDropdownSelector: false,
        showColumnHideButton: false,
      },
      globalFilter: {
        isVisible: false,
        expanded: false,
      },
      isVisible: false,
      title: null,
      toolbarAlignment: 'start',
      buttons: []
    },
    header: {
      isVisible: true
    },
    emptyFeedback: {
      actionButtons: [],
      extraInfo: null,
      image: 'assets/images/tables/empty.svg',
      message: 'Lista vazia',
      isFeatured: true
    },
    initialState: {
      skeleton: {
        isEnabled: true,
        rows: 10,
      },
    },
    pagination: {
      isVisible: false,
      pageReport: {
        isVisible: false,
        template: ''
      },
      rows: 10,
      rowsPerPageOptions: [5, 10, 25, 50],
      state: { first: 0, rows: 10 }
    },
    sort: {
      field: null,
      mode: 'single',
      multiSortMeta: null,
      order: 1
    },
    styles: {
      striped: false,
      showGrid: false,
      size: 'regular',
      columnsWidth: {
        estimate: false,
        samples: null,
        maxWidth: null,
        behavior: 'min-width',
        estimateFontBase: 'bold 14px sans-serif',
        estimatePadding: 36 // Pouco mais do que 1 rem (padrão da lib) | 1 rem = 32 px
      },
      tableStyleClass: ''
    },
    frozen: {
      isEnabled: false,
      width: '300px'
    },
    viewport: {
      scrollable: false,
      scrollHeight: null,
      scrollDirection: 'vertical',
      resizableColumns: false,
      columnResizeMode: 'fit',
      state: {
        isEnabled: false,
        persistance: 'none',
        saveTrigger: 'onDestroy',
        auto: {
          key: generateGUID(),
        },
        manual: {
          loadCallback: null,
          saveCallback: () => {}
        },
        onChangeCallback: () => {},
        data: null
      }
    },
    rowExpansion: {
      isButtonVisible: false,
      isEnabled: false,
      callback: null,
      columnWidth: 75,
      label: '',
      sincronize: false,
      ngStyle: null
    },
  };

  constructor(uiDefinitionName?: string) {
    super();

    if (uiDefinitionName) {
      const preferredUiModel = 'create';
      const store = GlobalInjector.instance.get(Store);

      const uiDefinition = store.selectSnapshot(UiDefinitionsDbSelectors.single(uiDefinitionName, preferredUiModel));

      if (uiDefinition === null || uiDefinition === undefined) {
        throw Error(`You need to supply a valid ui-definitions. There is no ${uiDefinitionName} in the store`);
      }

      const inputConfigs = flatten(uiDefinition.map(x => flatten(x.controls)));

      if (inputConfigs?.length === 0) {
        throw Error(`There are no elements in ui-definitions ${preferredUiModel}`);
      }

      const formFeature: SmzForm<unknown> = convertFormFeature(uiDefinitionName, store, null).data as SmzForm<unknown>;

      const children: SmzControlTypes[] = flatten(formFeature.groups.map(g => g.children));

      StateBuilderFunctions.createColumnsFromInputControls(this.tableState, inputConfigs, children);
    }

    this.setLocale('pt-BR');

  }

  /**
   * Sets {@link SmzTableState.tableTestId}: exposed as hierarchical `data-testid` values on the table shell.
   * Pass a blank string to clear a previously set id.
   */
  public withTableTestId(testId: string): SmzTableBuilder<TData> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.tableState.tableTestId = undefined;
    }
    else {
      this.tableState.tableTestId = trimmed;
    }

    return this;
  }

  public setTitle(title: string): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.title = title;
    return this;
  }

  public addSource(items$: Observable<unknown[]>): SmzTableBuilder<TData> {
    if (this.tableState.source.signalItems !== null && this.tableState.source.signalItems !== undefined) {
      throw Error('You can\'t call addSource() after addSignalSource().');
    }
    this.tableState.source.items$ = items$;
    return this;
  }

  public addSignalSource(signalItems: WritableSignal<unknown[]>): SmzTableBuilder<TData> {
    if (this.tableState.source.items$ !== null && this.tableState.source.items$ !== undefined) {
      throw Error('You can\'t call addSignalSource() after addSource().');
    }
    this.tableState.source.signalItems = signalItems;
    return this;
  }

  public enableGlobalFilter(): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.globalFilter.isVisible = true;

    return this;
  }

  /**
   * Defines how the global search term is matched. With `allWords` the term is split by spaces and every word must appear
   * in at least one searchable field, in any order (accent and case insensitive). Default is `contains`.
   */
  public setGlobalFilterMode(matchMode: 'contains' | 'allWords'): SmzTableBuilder<TData> {

    if (!this.tableState.caption.globalFilter.isVisible) {
      throw Error('You need to call \'enableGlobalFilter\' before');
    }

    this.tableState.caption.globalFilter.matchMode = matchMode;
    return this;
  }

  public expandGlobalFilterInput(): SmzTableBuilder<TData> {

    if (!this.tableState.caption.globalFilter.isVisible) {
      throw Error('You need to call \'enableGlobalFilter\' before');
    }

    this.tableState.caption.globalFilter.expanded = true;
    return this;
  }

  public enableColumnVisibility(showColumnHideButton: boolean = false): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.columnVisibility.showDropdownSelector = true;
    this.tableState.caption.columnVisibility.showColumnHideButton = showColumnHideButton;
    return this;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzTableBuilder<TData> {

    switch (language) {
    case 'pt-BR':
      this.tableState.locale = {
        language,
        columnVisibility: {
          placeholder: 'Colunas',
          selectedItemsLabel: '{0} colunas visíveis',
          pTooltip: 'Escolha as colunas que deseja visualizar na tabela.'
        },
        globalFilter: {
          placeholder: 'Pesquisa Global'
        },
        dropdownFilter: {
          placeholder: 'Todos'
        },
        exportToPdf: {
          label: 'Exportar PDF',
        },
        exportToExcel: {
          label: 'Exportar Excel',
        },
        clearFilters: {
          label: 'Limpar Filtros'
        },
        rowSelection: {
          label: 'Seleção'
        },
        paginator: {
          template: 'Mostrando {first} a {last} de {totalRecords} itens'
        }
      };

      break;

    case 'en-US':

      this.tableState.locale = {
        language,
        columnVisibility: {
          placeholder: 'Columns',
          selectedItemsLabel: '{0} visible columns',
          pTooltip: 'Choose the columns you want to view in the table.'
        },
        globalFilter: {
          placeholder: 'Global Search'
        },
        dropdownFilter: {
          placeholder: 'All'
        },
        exportToPdf: {
          label: 'Export PDF',
        },
        exportToExcel: {
          label: 'Export EXCEL',
        },
        clearFilters: {
          label: 'Clear Filters'
        },
        rowSelection: {
          label: 'Selection'
        },
        paginator: {
          template: 'Showing {first} to {last} of {totalRecords} items'
        }
      };

      break;

    default:
      break;
    }

    return this;
  }

  public setPaginatorTemplate(template: string): SmzTableBuilder<TData> {
    this.tableState.locale.paginator.template = template;
    return this;
  }

  public enableClearFilters(): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.clearFilters.isButtonVisible = true;
    return this;
  }

  public enableExportToPdf(): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.exportToPdf.isButtonVisible = true;
    return this;
  }


  public setClearFilterCallback(callback: () => void): SmzTableBuilder<TData> {
    if (!this.tableState.caption.clearFilters.isButtonVisible) {
      throw Error('You need to call \'enableClearFilters\' before');
    }
    this.tableState.caption.clearFilters.callback = callback;
    return this;
  }

  public setToolbarAlignment(alignment: 'start' | 'end'): SmzTableBuilder<TData> {
    this.tableState.caption.isVisible = true;
    this.tableState.caption.toolbarAlignment = alignment;
    return this;
  }

  public buttons(): SmzCaptionButtonsBuilder<TData> {
    return new SmzCaptionButtonsBuilder<TData>(this);
  }

  /**
   * Enables the checkbox for multiselection in the table
   * The user cannot disable this feature
   */
  public allowDefaultMultiSelection(): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.isEnabled = true;
    return this;
  }

  /**
   * Enables single selection: a radio button in each row, only one item selected at a time.
   * The callback (and the `selectionChange` output) receive the selected item, or null when cleared.
   */
  public allowSingleSelection(callback?: (item: TData | null) => void): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.isEnabled = true;
    this.tableState.caption.rowSelection.mode = 'single';

    if (callback != null) {
      this.tableState.caption.rowSelection.callback = callback;
    }

    return this;
  }

  /**
   * Decides, per row, if it can be selected. Rows that return false get a disabled checkbox/radio
   * and are skipped by the header 'select all' checkbox. Works with multiple and single selection.
   */
  public setRowSelectable(isSelectable: (item: TData) => boolean): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.isRowSelectable = isSelectable;
    return this;
  }

  /**
   * Binds a handle to the table so the selection can be cleared (or read) programmatically:
   * `const handle = new SmzTableSelectionHandle<Item>(); builder.useSelectionHandle(handle); ... handle.clear();`
   */
  public useSelectionHandle(handle: SmzTableSelectionHandle<TData>): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.attach = (controls): void => handle.attach(controls);
    return this;
  }

  /**
   * Renders only the header and the footer (totals) of the table, hiding the body rows.
   * Use it with `useSubTotal()` on the columns to build a summary table.
   */
  public footerOnly(): SmzTableBuilder<TData> {
    this.tableState.footer = { ...this.tableState.footer, hideBody: true };
    this.tableState.pagination.isVisible = false;
    return this;
  }

  /**
 * Enables the checkbox for multiselection in the table
 * and a creates a button to allow the user to disable the selection mode
 */
  public allowUserMultiSelection(initialState: 'enabled' | 'disabled' = 'enabled'): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.isEnabled = initialState === 'enabled';
    this.tableState.caption.rowSelection.isButtonVisible = true;
    this.tableState.caption.rowSelection.columnWidth = '3em';
    return this;
  }

  /**
   * The table will emit a validation statement through the variable isValid
   * So that the Dialog can control the submit button based on that
   * If the user select one or more items the table will be valid
   * otherwise the table is always invalid.
   */
  public setSelectionAsRequired(): SmzTableBuilder<TData> {
    this.tableState.caption.rowSelection.validationMode = 'required';
    this.tableState.isValid = false;
    return this;
  }

  /**
   * This callback is called when the user click on the selection activation button
   * and everytime a selection changes
   */
  public setMultiSelectionCallback(callback: (selection: unknown[]) => void): SmzTableBuilder<TData> {
    if (!this.tableState.caption.rowSelection.isEnabled) {
      throw Error('You need to call \'allowUserMultiSelection\' before');
    }
    this.tableState.caption.rowSelection.callback = callback;
    return this;
  }

  public setMultiSelectioncolumnWidth(width: string): SmzTableBuilder<TData> {
    if (!this.tableState.caption.rowSelection.isButtonVisible) {
      throw Error('You need to call \'allowUserMultiSelection\' before');
    }
    this.tableState.caption.rowSelection.columnWidth = width;
    return this;
  }


  public allowDefaultRowExpansion(): SmzTableBuilder<TData> {
    this.tableState.rowExpansion.isEnabled = true;
    this.tableState.rowExpansion.sincronize = true;
    this.tableState.rowExpansion.highlightNewItems = true;
    this.tableState.rowExpansion.highlightLabel = 'NOVO';
    return this;
  }

  public allowRowExpansion(label: string = 'Seleção', initialState: 'enabled' | 'disabled' = 'enabled'): SmzTableBuilder<TData> {
    this.tableState.rowExpansion.isEnabled = initialState === 'enabled';
    this.tableState.rowExpansion.isButtonVisible = true;
    this.tableState.rowExpansion.label = label;
    this.tableState.rowExpansion.columnWidth = 75;
    this.tableState.rowExpansion.sincronize = true;
    this.tableState.rowExpansion.highlightNewItems = true;
    this.tableState.rowExpansion.highlightLabel = 'NOVO';
    return this;
  }

  public disableRowExpansionSincronization(): SmzTableBuilder<TData> {
    if (!this.tableState.rowExpansion.isEnabled) {
      throw Error('You need to call \'allowDefaultRowExpansion or allowRowExpansion\' before');
    }
    this.tableState.rowExpansion.sincronize = false;
    return this;
  }

  public setNewItemsMessage(label: string): SmzTableBuilder<TData> {
    if (!this.tableState.rowExpansion.isEnabled) {
      throw Error('You need to call \'allowDefaultRowExpansion or allowRowExpansion\' before');
    }
    this.tableState.rowExpansion.label = label;
    return this;
  }

  public hideNewItemsMessage(): SmzTableBuilder<TData> {
    if (!this.tableState.rowExpansion.isEnabled) {
      throw Error('You need to call \'allowDefaultRowExpansion or allowRowExpansion\' before');
    }
    this.tableState.rowExpansion.highlightNewItems = false;
    return this;
  }

  public setRowExpansionCallback(callback: () => void): SmzTableBuilder<TData> {
    if (!this.tableState.rowExpansion.isButtonVisible) {
      throw Error('You need to call \'allowRowExpansion\' before');
    }
    this.tableState.rowExpansion.callback = callback;
    return this;
  }

  public setRowExpansionColumnWidth(pixels: number): SmzTableBuilder<TData> {
    if (!this.tableState.rowExpansion.isButtonVisible) {
      throw Error('You need to call \'allowRowExpansion\' before');
    }
    this.tableState.rowExpansion.columnWidth = pixels;
    return this;
  }

  public hideHeader(): SmzTableBuilder<TData> {
    this.tableState.header.isVisible = false;
    return this;
  }

  public setSkeletonRowsCount(rows: number): SmzTableBuilder<TData> {
    this.tableState.initialState.skeleton.isEnabled = true;
    this.tableState.initialState.skeleton.rows = rows;
    return this;
  }

  public setEmptyFeedbackMessage(message: string): SmzTableBuilder<TData> {
    this.tableState.emptyFeedback.message = message;
    return this;
  }

  public useTableEmptyMessage(): SmzTableBuilder<TData> {
    this.tableState.emptyFeedback.isFeatured = false;
    return this;
  }

  public setEmptyFeedbackExtraInfo(text: string): SmzTableBuilder<TData> {
    if (!this.tableState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTableEmptyMessage\'');
    }

    this.tableState.emptyFeedback.extraInfo = text;
    return this;
  }

  public addEmptyFeedbackButton(label: string, callback: () => void, icon: string = null): SmzTableBuilder<TData> {
    if (!this.tableState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTableEmptyMessage\'');
    }

    this.tableState.emptyFeedback.actionButtons.push({ callback, label, icon });
    return this;
  }

  public setEmptyFeedbackImage(path: string): SmzTableBuilder<TData> {
    if (!this.tableState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTableEmptyMessage\'');
    }

    this.tableState.emptyFeedback.image = path;
    return this;
  }

  public usePagination(): SmzTableBuilder<TData> {
    this.tableState.pagination.isVisible = true;
    this.tableState.pagination.rows = 10;
    this.tableState.pagination.rowsPerPageOptions = [5, 10, 25, 50, 100];
    this.tableState.pagination.pageReport = {
      isVisible: true,
    };
    this.tableState.pagination.state.rows = this.tableState.pagination.rows;
    return this;
  }

  public setPaginationDefaultRows(value: number): SmzTableBuilder<TData> {
    if (!this.tableState.pagination.isVisible) {
      throw Error('You need to call \'usePagination\' before');
    }
    this.tableState.pagination.rows = value;
    this.tableState.pagination.state.rows = value;
    return this;
  }

  public setPaginationPageOptions(value: number[]): SmzTableBuilder<TData> {
    if (!this.tableState.pagination.isVisible) {
      throw Error('You need to call \'usePagination\' before');
    }
    this.tableState.pagination.rowsPerPageOptions = value;
    return this;
  }

  public setPaginationInitialPage(page: number): SmzTableBuilder<TData> {
    if (!this.tableState.pagination.isVisible) {
      throw Error('You need to call \'usePagination\' before');
    }

    if (page <= 0) {
      throw Error('You need to provide a \'page number\' bigger then 0');
    }

    this.tableState.pagination.state.first = page - 1;
    return this;
  }

  public hidePaginationReport(): SmzTableBuilder<TData> {
    if (!this.tableState.pagination.isVisible) {
      throw Error('You need to call \'usePagination\' before');
    }
    this.tableState.pagination.pageReport.isVisible = false;
    return this;
  }

  public setPaginationReportTemplateText(template: string): SmzTableBuilder<TData> {
    if (!this.tableState.pagination.isVisible) {
      throw Error('You need to call \'usePagination\' before');
    }
    this.tableState.pagination.pageReport.template = template;
    return this;
  }

  public setInitialSorting(field: string, order: 1 | -1): SmzTableBuilder<TData> {
    this.tableState.sort.field = field;
    this.tableState.sort.order = order;
    return this;
  }

  public setCustomInitialSorting(data: { field?: string, mode?: 'single' | 'multiple', order?: 1 | -1, multiSortMeta?: { field: string, order: 1 | -1 }[] }): SmzTableBuilder<TData> {
    this.tableState.sort = data;
    return this;
  }

  public useStrippedStyle(): SmzTableBuilder<TData> {
    this.tableState.styles.striped = true;
    return this;
  }

  public useGridStyle(): SmzTableBuilder<TData> {
    this.tableState.styles.showGrid = true;
    return this;
  }

  public setSize(size: 'extra-small' | 'small' | 'regular' | 'large'): SmzTableBuilder<TData> {
    this.tableState.styles.size = size;

    switch (size) {
    case 'extra-small':
      this.tableState.actions.menu.styles = { icon: 'fa-solid fa-ellipsis', styleClass: 'p-button-text p-button-plain p-button-sm p-0 shadow-none hover:bg-inherit', buttonClass: 'p-0' };
      break;

    case 'small':
      this.tableState.actions.menu.styles = { icon: 'fa-solid fa-ellipsis', styleClass: 'p-button-text p-button-plain p-button-sm p-0 shadow-none hover:bg-inherit', buttonClass: 'p-0' };
      break;

    case 'regular':
      this.tableState.actions.menu.styles = { icon: 'fa-solid fa-bars', styleClass: '', buttonClass: '' };
      break;

    case 'large':
      this.tableState.actions.menu.styles = { icon: 'fa-solid fa-bars', styleClass: '', buttonClass: '' };
      break;
    default:
      break;
    }

    return this;
  }

  public useEstimatedColWidth(maxWidthPx?: number): SmzTableBuilder<TData> {

    if (this.tableState.editable.isEditable) {
      throw Error('You can\'t use \'useEstimatedColWidth\' while using \'editable Table\'');
    }

    this.tableState.viewport.scrollable = true;
    this.tableState.viewport.scrollHeight = 'flex';
    this.tableState.viewport.scrollDirection = 'both';

    this.tableState.styles.columnsWidth.estimate = true;
    this.tableState.styles.columnsWidth.samples = 50;
    this.tableState.styles.columnsWidth.behavior = 'min-width';
    this.tableState.styles.columnsWidth.maxWidth = maxWidthPx;

    return this;
  }

  public setEstimatedSamplesCount(samplesCount: number): SmzTableBuilder<TData> {

    if (!this.tableState.styles.columnsWidth.estimate) {
      throw Error('You need to call \'useEstimatedColWidth\' before');
    }

    this.tableState.styles.columnsWidth.samples = samplesCount;

    return this;
  }

  // public setColumnWidthBehavior(behavior: 'width' | 'min-width'): SmzTableBuilder<TData> {

  //   this.tableState.styles.columnsWidth.behavior = behavior;

  //   return this;
  // }

  public setEstimatedFontBase(fontBase: string): SmzTableBuilder<TData> {

    if (!this.tableState.styles.columnsWidth.estimate) {
      throw Error('You need to call \'useEstimatedColWidth\' before');
    }

    this.tableState.styles.columnsWidth.estimateFontBase = fontBase;

    return this;
  }

  public setEstimatedPadding(padding: number): SmzTableBuilder<TData> {

    if (!this.tableState.styles.columnsWidth.estimate) {
      throw Error('You need to call \'useEstimatedColWidth\' before');
    }

    this.tableState.styles.columnsWidth.estimatePadding = padding;

    return this;
  }

  public setTableStyleClass(styleClass: string): SmzTableBuilder<TData> {

    this.tableState.styles.tableStyleClass = styleClass;

    return this;
  }

  public reorder(...properties: string[]): SmzTableBuilder<TData> {
    this.tableState.columns = sortBy(this.tableState.columns, (c) => properties.indexOf(c.property) !== -1 ? properties.indexOf(c.property) : this.tableState.columns.length);
    return this;
  }

  public relabel(...operations: { property: string, header: string }[]): SmzTableBuilder<TData> {
    operations.forEach(o => {
      const column = this.tableState.columns.find(x => x.property === o.property);

      if (column === null || column === undefined) {
        throw Error(`There is no column with the property ${o.property}`);
      }

      column.header = o.header;
    });
    return this;
  }

  public resizeIgnoringCheck(...operations: { property: string, width: string }[]): SmzTableBuilder<TData> {
    operations.forEach(o => {
      const column = this.tableState.columns.find(x => x.property === o.property);

      if (column !== null && column !== undefined) {
        column.width = o.width;
      }

    });
    return this;
  }

  public resize(...operations: { property: string, width: string }[]): SmzTableBuilder<TData> {
    operations.forEach(o => {
      const column = this.tableState.columns.find(x => x.property === o.property);

      if (column === null || column === undefined) {
        throw Error(`There is no column with the property ${o.property}`);
      }

      column.width = o.width;
    });
    return this;
  }

  public useCustomActions(columnWidthPixels: number): SmzTableBuilder<TData> {
    this.tableState.actions.customActions.isVisible = true;
    this.tableState.actions.customActions.columnWidth += columnWidthPixels;
    return this;
  }

  public disableRowHoverEffect(): SmzTableBuilder<TData> {
    this.tableState.actions.rowBehavior.hoverable = false;
    return this;
  }

  public setRowClickCallback<T>(callback: (event: T) => void): SmzTableBuilder<TData> {
    this.tableState.actions.rowBehavior.isClickable = true;
    this.tableState.actions.rowBehavior.clickCallback = callback;
    return this;
  }

  public expandOnRowClick(): SmzTableBuilder<TData> {

    if (!this.tableState.rowExpansion.isEnabled) {
      throw Error('You need to call \'expandOnRowClick\' before calling \'expandOnRowClick\'');
    }

    this.tableState.actions.rowBehavior.expandRowOnClick = true;
    return this;
  }

  public setHighlightedRows(ids: string[]): SmzTableBuilder<TData> {
    this.tableState.actions.rowBehavior.highlights.ids = ids;
    return this;
  }

  public setPreserveLayoutInSmallDevices(): SmzTableBuilder<TData> {
    this.tableState.actions.rowBehavior.preserveLayoutInSmallDevices = true;
    return this;
  }

  public setCellStyleClass(styleClass: string): SmzTableBuilder<TData> {
    this.tableState.actions.rowBehavior.cellStyleClass = styleClass;
    return this;
  }

  public menu(items: SmzMenuItem[] = null): SmzMenuTableBuilder<TData, TData> {

    switch (this.tableState.styles.size) {
    case 'extra-small':
      this.tableState.actions.customActions.columnWidth += 45;
      break;

    case 'small':
      this.tableState.actions.customActions.columnWidth += 50;
      break;

    case 'regular':
      this.tableState.actions.customActions.columnWidth += 65;
      break;

    case 'large':
      this.tableState.actions.customActions.columnWidth += 70;
      break;

    default:
      break;
    }

    const menuBuilder = new SmzMenuTableBuilder<TData, TData>(this);

    if (items != null) {
      this.tableState.actions.menu.isVisible = true;
      this.tableState.actions.menu.items = items;
    }

    return menuBuilder;
  }

  public dynamicMenu(callback: (row: TData) => SmzMenuItem[]): SmzTableBuilder<TData> {

    if (this.tableState.actions.menu.items !== null && this.tableState.actions.menu.items !== undefined && this.tableState.actions.menu.items.length > 0) {
      throw Error('You can\'t call \'dynamicMenu\' if the menu items are already set');
    }

    this.tableState.actions.menu.isVisible = true;
    this.tableState.actions.customActions.columnWidth += (this.tableState.styles.size === 'extra-small' || this.tableState.styles.size === 'small') ? 40 : 63;
    this.tableState.actions.menu.callback = callback;
    this.tableState.actions.menu.items = null;

    return this;
  }

  public batchMenu(items: SmzMenuItem[] = null): SmzBatchMenuBuilder<TData> {

    if (!this.tableState.caption.rowSelection.isEnabled) {
      throw Error('You need to call \'allowDefaultMultiSelection\' or \'allowUserMultiSelection\' before');
    }

    const batchMenuBuilder = new SmzBatchMenuBuilder<TData>(this);

    if (items != null) {
      this.tableState.actions.batchActions.isVisible = true;
      this.tableState.actions.batchActions.items = items;
    }

    return batchMenuBuilder;
  }

  public editable(): SmzEditableTableBuilder<TData> {

    if (this.tableState.editable.isEditable) {
      throw Error('You cannot call \'editable\' twice');
    }

    if (this.tableState.styles.columnsWidth.estimate) {
      throw Error('You can\'t use \'editable\' while using \'useEstimatedColWidth\'');
    }

    const editableBuilder = new SmzEditableTableBuilder(this);

    return editableBuilder;
  }

  public setScrollDirection(direction: 'vertical' | 'horizontal' | 'both' = 'vertical'): SmzTableBuilder<TData> {

    if (this.tableState.styles.columnsWidth.estimate) {
      throw Error('You can\'t use \'setScrollDirection\' while using \'useEstimatedColWidth\'');
    }

    this.tableState.viewport.scrollable = true;
    this.tableState.viewport.scrollHeight = 'flex';
    this.tableState.viewport.scrollDirection = direction;

    return this;
  }

  public useVerticalScrollHeight(height: string): SmzTableBuilder<TData> {

    if (this.tableState.styles.columnsWidth.estimate) {
      throw Error('You can\'t use \'useVerticalScrollHeight\' while using \'useEstimatedColWidth\'');
    }

    this.tableState.viewport.scrollable = true;
    this.tableState.viewport.scrollDirection = 'vertical';
    this.tableState.viewport.scrollHeight = height;

    return this;
  }

  // public enableResizableColumns(mode: 'fit' | 'expand' = 'fit'): SmzTableBuilder<TData> {

  //   if (!this.tableState.viewport.scrollable) {
  //     throw Error('You need to call \'useScrolling\' before');
  //   }

  //   this.tableState.viewport.resizableColumns = true;
  //   this.tableState.viewport.columnResizeMode = mode;

  //   return this;
  // }

  public debugMode(): SmzTableBuilder<TData> {
    this.tableState.isDebug = true;
    return this;
  }

  public columns(): SmzColumnCollectionBuilder<TData> {
    return new SmzColumnCollectionBuilder<TData>(this);
  }

  public viewport(): SmzTableViewportBuilder<TData> {
    return new SmzTableViewportBuilder<TData>(this);
  }

  public excel(): SmzTableExcelBuilder<TData> {
    return new SmzTableExcelBuilder<TData>(this);
  }

  public build(): SmzTableState {

    this.tableState.columns.forEach(col => {

      // Caso o modo de persistencia esteja ligado e já exista um state salvo no storage
      if (this.tableState.viewport.state.persistance !== 'none' && this.tableState.viewport.state.data !== null && this.tableState.viewport.state.data !== undefined) {

        const viewportColumn = this.tableState.viewport.state.data.visibility.find(x => x.key === col.property);

        if (viewportColumn !== null && viewportColumn !== undefined) {
          // Aplicar visibilidade do storage na coluna
          col.isVisible = viewportColumn.isVisible;
        }
      }

      col.content.ngStyle = applyTableContentNgStyle(this.tableState, null, col.width);

      if (this.tableState.isDebug) {
        col.headerStyleClass = col.headerStyleClass + ' border border-1 border-red-300';
      }

      if (this.tableState.viewport.scrollable && col.width?.includes('%')) {
        throw Error('You cannot set any column width with percentage while using scrollable table.');
      }

    });

    if (this.tableState.viewport.state.persistance !== 'none'
      && this.tableState.viewport.state.data != null
      && this.tableState.pagination?.isVisible) {

      if (this.tableState.viewport.state.data.pagination != null) {
        this.tableState.pagination.state = {
          first: this.tableState.viewport.state.data.pagination.first,
          rows: this.tableState.viewport.state.data.pagination.rows,
        };
        this.tableState.pagination.rows = this.tableState.viewport.state.data.pagination.rows;
      }
    }

    if (this.tableState.viewport.state.persistance !== 'none'
      && this.tableState.viewport.state.data != null
      && this.tableState.viewport.state.data.sort?.field != null) {

      this.tableState.sort.field = this.tableState.viewport.state.data.sort.field;
      this.tableState.sort.order = this.tableState.viewport.state.data.sort.order;
    }

    const selectionWidth = this.tableState.caption.rowSelection.columnWidth;
    this.tableState.caption.rowSelection.ngStyle = applyTableContentNgStyle(this.tableState, null, selectionWidth);

    const customWidth = this.tableState.actions.customActions.columnWidth;
    const minWidth = this.tableState.actions.menu.minWidth;

    if (this.tableState.actions.menu.behavior === 'inline') {
      // Configurar a coluna de actions para automática para comportar o tamanho dos botões em linha

      // Ajuste de largura da coluna de botões customizáveis
      this.tableState.actions.customActions.ngStyle = applyTableContentNgStyle(this.tableState, null, minWidth);
      this.tableState.actions.batchActions.ngStyle = applyTableContentNgStyle(this.tableState, null, minWidth);

      // Ajuste de largura da coluna de botões editáveis
      this.tableState.editable.ngStyle = applyTableContentNgStyle(this.tableState, null, minWidth);
    }
    else if (this.tableState.actions.menu.behavior === 'overlay') {
      // Configurar a coluna de actions para ocupar o espaço do botão toggle do menu
      this.tableState.actions.customActions.ngStyle = applyTableContentNgStyle(this.tableState, customWidth, minWidth);
      this.tableState.actions.batchActions.ngStyle = applyTableContentNgStyle(this.tableState, customWidth, minWidth);

      // Ajuste de largura da coluna de botões editáveis
      this.tableState.editable.ngStyle = applyTableContentNgStyle(this.tableState, customWidth, minWidth);
    }

    // Ajuste de largura da coluna do botão expansor de linhas
    const expansionWidth = this.tableState.rowExpansion.columnWidth;
    this.tableState.rowExpansion.ngStyle = applyTableContentNgStyle(this.tableState, expansionWidth, null);

    if (this.tableState.isDebug) {
      // eslint-disable-next-line no-console -- debug build output
      console.log(cloneDeep(this.tableState));
    }
    return this.tableState;
  }
}

export function applyTableContentNgStyle(state: SmzTableState, size: number | null, finalWidth?: string | null): { 'min-width'?: string; 'width'?: string; 'max-width'?: string } {

  const behavior = state.styles.columnsWidth.behavior;
  const isScrollable = state.viewport.scrollable;
  const hasGlobalMaxWidth = state.styles.columnsWidth.maxWidth !== null && state.styles.columnsWidth.maxWidth !== undefined;
  const globalMaxWidth = state.styles.columnsWidth.maxWidth;
  const maxWidthStyle = `${state.styles.columnsWidth.maxWidth}px`;
  const sizeStyle = `${size}px`;

  if (state.isDebug) {
    // eslint-disable-next-line no-console -- debug
    console.log('___________________');
    // eslint-disable-next-line no-console -- debug
    console.log('applyTableContentNgStyle');
    // eslint-disable-next-line no-console -- debug
    console.log('behavior', behavior);
    // eslint-disable-next-line no-console -- debug
    console.log('isScrollable', isScrollable);
    // eslint-disable-next-line no-console -- debug
    console.log('hasMaxWidth', hasGlobalMaxWidth);
    // eslint-disable-next-line no-console -- debug
    console.log('width', size);
    // eslint-disable-next-line no-console -- debug
    console.log('global maxWidth', state.styles.columnsWidth.maxWidth);
  }

  let minWidth = '';
  let width = '';
  let maxWidth = '';

  if (finalWidth && !hasGlobalMaxWidth) {
    // Estimativa desligada
    // Valor máximo global não definido
    // Replicar igualmente o width da col definido para todos os parâmetros do html
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(0);
    }
    minWidth = finalWidth;
    width = finalWidth;
    maxWidth = finalWidth;
  }
  else if (finalWidth && hasGlobalMaxWidth) {
    // Estimativa desligada
    // Valor máximo global definido
    // Se a col estiver com auto => todos os parametros serão iguais ao máximo
    // Se a col estiver com valores definidos => usar valores definidos
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(1);
    }
    minWidth = finalWidth === 'auto' ? maxWidthStyle : finalWidth;
    width = finalWidth === 'auto' ? maxWidthStyle : finalWidth;
    maxWidth = finalWidth === 'auto' ? maxWidthStyle : finalWidth;
  }
  else if (isScrollable && hasGlobalMaxWidth) {
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(2);
    }
    const sizeNum = size ?? 0;
    minWidth = sizeNum < globalMaxWidth ? sizeStyle : maxWidthStyle;
    width = sizeNum < globalMaxWidth ? sizeStyle : maxWidthStyle;
    maxWidth = sizeNum < globalMaxWidth ? sizeStyle: maxWidthStyle;
  }
  else if (isScrollable && !hasGlobalMaxWidth) {
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(3);
    }
    minWidth = sizeStyle;
    width = sizeStyle;
    maxWidth = sizeStyle;
  }
  else if (!isScrollable && hasGlobalMaxWidth) {
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(4);
    }
    const sizeNum = size ?? 0;
    minWidth = sizeNum < globalMaxWidth ? sizeStyle : maxWidthStyle;
    width = sizeNum < globalMaxWidth ? sizeStyle : maxWidthStyle;
    maxWidth = maxWidthStyle;
  }
  else {
    if (state.isDebug) {
      // eslint-disable-next-line no-console -- debug
      console.log(5);
    }
    minWidth = sizeStyle;
    width = sizeStyle;
    maxWidth = sizeStyle;
  }

  switch (behavior) {
  case 'min-width':
    return { 'min-width': minWidth, 'width': width, 'max-width': maxWidth };

  case 'width':
    return { 'width': width, 'max-width': maxWidth };
  }

}