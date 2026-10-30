import { signal } from '@angular/core';
import { SmzFilterType, SmzTableBuilder, SmzTableSelectionHandle, SmzTableState } from '@ngx-smz/core';

export interface TableUseCase {
  id: string;
  title: string;
  getConfig: () => SmzTableState;
  getData: () => unknown[];
  snippet: string;
}

/** Last row clicked in the setRowClickCallback demo (null until the user clicks). */
export const tableRowClickDemoFeedback = signal<string | null>(null);

/** Handle bound to the 'selection-clear' demo: the page button calls `clear()` on it. */
export const tableSelectionClearHandle = new SmzTableSelectionHandle<SampleProduct>();

interface SampleProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  date: Date;
  active: boolean;
}

const SAMPLE_PRODUCTS: SampleProduct[] = [
  { id: 'notebook-pro', name: 'Notebook Pro', category: 'Electronics', price: 4599.90, stock: 12, rating: 4.5, date: new Date(2024, 0, 15), active: true },
  { id: 'wireless-mouse', name: 'Wireless Mouse', category: 'Accessories', price: 129.90, stock: 85, rating: 4.2, date: new Date(2024, 1, 20), active: true },
  { id: 'mechanical-keyboard', name: 'Mechanical Keyboard', category: 'Accessories', price: 349.90, stock: 34, rating: 4.8, date: new Date(2024, 2, 10), active: true },
  { id: 'monitor-27', name: 'Monitor 27"', category: 'Electronics', price: 2199.00, stock: 8, rating: 4.6, date: new Date(2024, 3, 5), active: false },
  { id: 'usb-c-hub', name: 'USB-C Hub', category: 'Accessories', price: 189.90, stock: 120, rating: 3.9, date: new Date(2024, 4, 12), active: true },
  { id: 'webcam-hd', name: 'Webcam HD', category: 'Electronics', price: 299.90, stock: 45, rating: 4.1, date: new Date(2024, 5, 8), active: true },
  { id: 'headset-gamer', name: 'Headset Gamer', category: 'Audio', price: 459.90, stock: 22, rating: 4.7, date: new Date(2024, 6, 1), active: false },
  { id: 'desk-lamp', name: 'Desk Lamp', category: 'Office', price: 89.90, stock: 60, rating: 3.5, date: new Date(2024, 7, 18), active: true },
  { id: 'ssd-1tb', name: 'SSD 1TB', category: 'Storage', price: 549.90, stock: 30, rating: 4.9, date: new Date(2024, 8, 25), active: true },
  { id: 'standing-desk', name: 'Standing Desk', category: 'Office', price: 1899.00, stock: 5, rating: 4.3, date: new Date(2024, 9, 3), active: true },
  { id: 'bluetooth-speaker', name: 'Bluetooth Speaker', category: 'Audio', price: 199.90, stock: 50, rating: 4.0, date: new Date(2024, 10, 14), active: false },
  { id: 'external-hdd-2tb', name: 'External HDD 2TB', category: 'Storage', price: 389.90, stock: 18, rating: 4.4, date: new Date(2024, 11, 22), active: true },
];

interface Named {
  id: string;
  name: string;
}

interface SampleEmployee {
  id: string;
  name: string;
  department: Named;
  team: Named;
  roles: Named[];
}

const DEPARTMENTS: Named[] = [{ id: 'd-eng', name: 'Engineering' }, { id: 'd-ops', name: 'Operations' }, { id: 'd-fin', name: 'Finance' }];
const TEAMS: Named[] = [{ id: 't-a', name: 'Alpha' }, { id: 't-b', name: 'Beta' }];
const ROLES: Named[] = [{ id: 'r-admin', name: 'Admin' }, { id: 'r-dev', name: 'Developer' }, { id: 'r-audit', name: 'Auditor' }];

const SAMPLE_EMPLOYEES: SampleEmployee[] = [
  { id: 'ana', name: 'Ana', department: DEPARTMENTS[0], team: TEAMS[0], roles: [ROLES[0], ROLES[1]] },
  { id: 'bruno', name: 'Bruno', department: DEPARTMENTS[0], team: TEAMS[1], roles: [ROLES[1]] },
  { id: 'carla', name: 'Carla', department: DEPARTMENTS[1], team: TEAMS[0], roles: [ROLES[2]] },
  { id: 'diego', name: 'Diego', department: DEPARTMENTS[2], team: TEAMS[1], roles: [ROLES[0], ROLES[2]] },
  { id: 'elisa', name: 'Elisa', department: DEPARTMENTS[1], team: TEAMS[1], roles: [ROLES[1], ROLES[2]] },
];

function buildObjectFiltersTable(): SmzTableState {
  return new SmzTableBuilder<SampleEmployee>()
    .withTableTestId('object-filters')
    .setTitle('Object filters (dropdown, multiselect, array)')
    .enableClearFilters()
    .columns()
      .text('name', 'Employee', '10em')
        .columns

      .dataTransform('department', 'Department', (department: Named) => department.name)
        .setFilter(SmzFilterType.DROPDOWN)
        .columns

      .dataTransform('team', 'Team', (team: Named) => team.name)
        .setFilter(SmzFilterType.MULTI_SELECT)
        .columns

      .dataTransform('roles', 'Roles', (roles: Named[]) => roles.map((role) => role.name).join(', '))
        .setFilter(SmzFilterType.MULTI_SELECT_ARRAY)
        .columns

      .table
    .build();
}

function buildBasicTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('basic')
    .setTitle('Basic Table')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .text('price', 'Price', '8em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .build();
}

function buildViewportPersistenceTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('viewport-persistence')
    .setTitle('Viewport persistence (per user)')
    .enableGlobalFilter()
    .enableClearFilters()
    .enableColumnVisibility()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .text('price', 'Price', '8em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .viewport()
      .usePersistenceByUser('basic-table')
      .saveTriggerOnChange()
      .table
    .build();
}

function buildColumnsWithFilterTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('columns-with-filter')
    .setTitle('Columns with Filters')
    .enableGlobalFilter()
    .setGlobalFilterMode('allWords')
    .enableClearFilters()
    .enableColumnVisibility()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .currency('price', 'Price', '10em')
        .overrideFilter('price', SmzFilterType.CURRENCY)
        .columns

      .text('stock', 'Stock', '6em')
        .setFilter(SmzFilterType.NUMERIC)
        .columns

      .date('date', 'Date', '10em')
        .columns

      .text('active', 'Active', '6em')
        .setFilter(SmzFilterType.BOOLEAN)
        .columns

      .table
    .build();
}

function buildDataTransformTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('data-transform')
    .setTitle('Data Transform')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .setFilterAllWords()
        .columns

      .dataTransform('price', 'Formatted Price', (price) => `R$ ${price.toFixed(2)}`, '10em')
        .columns

      .dataTransform('stock', 'Availability', (stock) => stock > 20 ? 'In Stock' : 'Low Stock', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .dataTransform('rating', 'Rating', (rating) => `${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}`, '10em')
        .columns

      .table
    .build();
}

function buildFilterableDataTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('filterable-data')
    .setTitle('Filterable data')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .dataTransform('rating', 'Rating', (rating) => `${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}`, '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .setFilterableData((rating) => {
          if (rating >= 4.5) {
            return 'Excellent';
          }

          if (rating >= 4) {
            return 'Good';
          }

          return 'Fair';
        })
        .columns

      .table
    .build();
}

function buildMenuActionsTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('menu-actions')
    .setTitle('Menu Actions')
    .enableGlobalFilter()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .menu()
      .item('View Details')
        .setCallback((row: SampleProduct) => { document.body.dataset['lastMenuAction'] = `view:${row.name}`; })
        .setIcon('fa-solid fa-eye')
        .menu

      .item('Edit')
        .setCallback(() => { /* demo: edit */ })
        .setIcon('fa-solid fa-pencil')
        .menu

      .item('Delete')
        .setCallback(() => { /* demo: delete */ })
        .setIcon('fa-solid fa-trash')
        .menu

      .table
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .currency('price', 'Price', '8em')
        .columns

      .table
    .build();
}

function buildRowClickCallbackTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('row-click-callback')
    .setTitle('Row click callback')
    .enableGlobalFilter()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .setRowClickCallback((product: SampleProduct) => {
      tableRowClickDemoFeedback.set(`${product.name} · ${product.category}`);
    })
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .currency('price', 'Price', '8em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .build();
}

function buildMultiSelectionTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('multi-selection')
    .setTitle('Multi Selection')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .allowDefaultMultiSelection()
    .setMultiSelectionCallback((selection) => {
      // O consumidor recebe os itens selecionados (aqui expostos no body para o e2e).
      document.body.dataset['lastSelection'] = (selection as SampleProduct[]).map((item) => item.id).join(',');
    })
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .currency('price', 'Price', '10em')
        .columns

      .table
    .build();
}

function buildGridStyleTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('grid-style')
    .setTitle('Grid Style')
    .enableGlobalFilter()
    .enableClearFilters()
    .enableColumnVisibility()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useGridStyle()
    .useStrippedStyle()
    .setCustomInitialSorting({ field: 'price', order: -1 })
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .currency('price', 'Price', '10em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .date('date', 'Date', '10em')
        .columns

      .table
    .build();
}

function buildSizeSmallTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('size-small')
    .setTitle('Size: Small')
    .enableGlobalFilter()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useGridStyle()
    .useStrippedStyle()
    .setSize('small')
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .currency('price', 'Price', '8em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .build();
}

function buildSizeLargeTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('size-large')
    .setTitle('Size: Large')
    .enableGlobalFilter()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useGridStyle()
    .useStrippedStyle()
    .setSize('large')
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .currency('price', 'Price', '8em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .build();
}

function buildConditionalColumnsTable(): SmzTableState {
  const showRating = true;
  const showDate = false;

  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('conditional-columns')
    .setTitle('Conditional Columns')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .if(showRating)
        .text('rating', 'Rating', '6em')
          .columns
        .endIf

      .if(showDate)
        .date('date', 'Date', '10em')
          .columns
        .endIf

      .currency('price', 'Price', '8em')
        .columns

      .table
    .build();
}

function buildEmptyFeedbackTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('empty-feedback')
    .setTitle('Empty State Feedback')
    .enableGlobalFilter()
    .setEmptyFeedbackMessage('No products found')
    .setEmptyFeedbackExtraInfo('Try adjusting your search or add new products.')
    .setEmptyFeedbackImage('')
    .addEmptyFeedbackButton('Reload', () => { /* demo: reload */ })
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .columns

      .currency('price', 'Price', '8em')
        .columns

      .table
    .build();
}

function buildEstimatedWidthTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('estimated-width')
    .setTitle('Estimated Column Width')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useEstimatedColWidth(200)
    .useStrippedStyle()
    .columns()
      .text('name', 'Product', 'auto')
        .columns

      .text('category', 'Category', 'auto')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .dataTransform('price', 'Price Info', (price) => `R$ ${price.toFixed(2)} (${price > 500 ? 'Premium' : 'Standard'})`, 'auto')
        .columns

      .text('stock', 'Stock', '80px')
        .columns

      .table
    .build();
}

function buildRowExpansionTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('row-expansion')
    .setTitle('Row Expansion')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(10)
    .useStrippedStyle()
    .allowDefaultRowExpansion()
    .columns()
      .text('name', 'Product', '16em')
        .columns

      .text('category', 'Category', '10em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns

      .currency('price', 'Price', '10em')
        .columns

      .text('stock', 'Stock', '6em')
        .columns

      .table
    .build();
}

// ────────────────────────────────────────────────────────
// Snippets
// ────────────────────────────────────────────────────────

const SNIPPET_BASIC = `new SmzTableBuilder<SampleProduct>()
  .withTableTestId('basic')
  .setTitle('Basic Table')
  .enableGlobalFilter()
  .enableClearFilters()
  .usePagination()
  .setPaginationDefaultRows(10)
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em')
      .columns
    .text('category', 'Category', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING)
      .columns
    .text('price', 'Price', '8em')
      .columns
    .text('stock', 'Stock', '6em')
      .columns
    .table
  .build();`;

const SNIPPET_VIEWPORT_PERSISTENCE = `// Persists sort, filters, column visibility, and pagination (page + page size) in localStorage (key: NGXS username + 'basic-table'). Default save is onDestroy.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('viewport-persistence')
  .setTitle('Viewport persistence (per user)')
  .enableGlobalFilter()
  .enableClearFilters()
  .enableColumnVisibility()
  .usePagination()
  .setPaginationDefaultRows(10)
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em')
      .columns
    .text('category', 'Category', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING)
      .columns
    .text('price', 'Price', '8em')
      .columns
    .text('stock', 'Stock', '6em')
      .columns
    .table
  .viewport()
    .usePersistenceByUser('basic-table')
    .table
  .build();`;

const SNIPPET_COLUMNS_WITH_FILTER = `new SmzTableBuilder<SampleProduct>()
  .withTableTestId('columns-with-filter')
  .setTitle('Columns with Filters')
  .enableGlobalFilter()
  .setGlobalFilterMode('allWords')
  .enableClearFilters()
  .enableColumnVisibility()
  .usePagination()
  .setPaginationDefaultRows(10)
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em')
      .columns
    .text('category', 'Category', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING)
      .columns
    .currency('price', 'Price', '10em')
      .columns
    .text('stock', 'Stock', '6em')
      .setFilter(SmzFilterType.NUMERIC)
      .columns
    .date('date', 'Date', '10em')
      .columns
    .table
  .build();`;

const SNIPPET_DATA_TRANSFORM = `// price, stock and rating are inferred from SampleProduct. No parameter annotation.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('data-transform')
  .setTitle('Data Transform')
  .enableGlobalFilter()
  .usePagination()
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em')
      .setFilterAllWords()
      .columns
    .dataTransform('price', 'Formatted Price',
      (price) => \`R$ \${price.toFixed(2)}\`, '10em')
      .columns
    .dataTransform('stock', 'Availability',
      (stock) => stock > 20 ? 'In Stock' : 'Low Stock', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING)
      .columns
    .dataTransform('rating', 'Rating',
      (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating)), '10em')
      .columns
    .table
  .build();`;

const SNIPPET_FILTERABLE_DATA = `// The cell shows stars. Call setFilter before setFilterableData so the filter searches the label.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('filterable-data')
  .setTitle('Filterable data')
  .enableGlobalFilter()
  .enableClearFilters()
  .usePagination()
  .setPaginationDefaultRows(10)
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em')
      .columns
    .text('category', 'Category', '10em')
      .columns
    .dataTransform('rating', 'Rating', (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating)), '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING)
      .setFilterableData((rating) => {
        if (rating >= 4.5) {
          return 'Excellent';
        }

        if (rating >= 4) {
          return 'Good';
        }

        return 'Fair';
      })
      .columns
    .table
  .build();`;

const SNIPPET_MENU_ACTIONS = `// Row context menu with icons and callbacks.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('menu-actions')
  .setTitle('Menu Actions')
  .enableGlobalFilter()
  .usePagination()
  .useStrippedStyle()
  .menu()
    .item('View Details')
      .setCallback(() => { /* demo: view */ })
      .setIcon('fa-solid fa-eye')
      .menu
    .item('Edit')
      .setCallback(() => { /* demo: edit */ })
      .setIcon('fa-solid fa-pencil')
      .menu
    .item('Delete')
      .setCallback(() => { /* demo: delete */ })
      .setIcon('fa-solid fa-trash')
      .menu
    .table
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '8em').columns
    .table
  .build();`;

const SNIPPET_ROW_CLICK_CALLBACK = `// Makes rows clickable and runs a callback with the row data.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('row-click-callback')
  .setTitle('Row click callback')
  .enableGlobalFilter()
  .usePagination()
  .useStrippedStyle()
  .setRowClickCallback((product) => {
    console.log('Row clicked', product);
  })
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '8em').columns
    .text('stock', 'Stock', '6em').columns
    .table
  .build();`;

const SNIPPET_MULTI_SELECTION = `// Checkbox selection with callback.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('multi-selection')
  .setTitle('Multi Selection')
  .enableGlobalFilter()
  .usePagination()
  .useStrippedStyle()
  .allowDefaultMultiSelection()
  .setMultiSelectionCallback(() => {
    /* demo: selection */
  })
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING).columns
    .currency('price', 'Price', '10em').columns
    .table
  .build();`;

function buildFooterTotalsTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('footer-totals')
    .setTitle('Footer totals')
    .enableGlobalFilter()
    .usePagination()
    .setPaginationDefaultRows(5)
    .columns()
      .text('name', 'Product', '16em')
        .setFooterLabel('Total')
        .columns
      .text('category', 'Category', '10em')
        .columns
      .currency('price', 'Price', '10em')
        .useSubTotal()
        .columns
      .text('stock', 'Stock', '8em')
        .useSubTotal({ aggregate: 'sum' })
        .columns
      .text('rating', 'Rating (avg)', '10em')
        .useSubTotal({ aggregate: 'avg', format: (value) => Number(value).toFixed(1) })
        .columns
      .table
    .build();
}

function buildFooterOnlyTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('footer-only')
    .setTitle('Footer only (summary)')
    .footerOnly()
    .columns()
      .text('name', 'Summary', '16em')
        .setFooterLabel('Total of the order')
        .columns
      .currency('price', 'Price', '10em')
        .useSubTotal()
        .columns
      .text('stock', 'Items', '8em')
        .useSubTotal()
        .columns
      .table
    .build();
}

function buildRowSelectableTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('row-selectable')
    .setTitle('Row selectable (inactive products are disabled)')
    .usePagination()
    .setPaginationDefaultRows(12)
    .allowDefaultMultiSelection()
    .setRowSelectable((item) => item.active)
    .setMultiSelectionCallback((selection) => {
      document.body.dataset['lastRowSelectable'] = (selection as SampleProduct[]).map((item) => item.id).join(',');
    })
    .columns()
      .text('name', 'Product', '16em')
        .columns
      .text('active', 'Active', '8em')
        .columns
      .table
    .build();
}

function buildSingleSelectionTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('single-selection')
    .setTitle('Single selection (radio)')
    .usePagination()
    .setPaginationDefaultRows(5)
    .allowSingleSelection((item) => {
      document.body.dataset['lastSingleSelection'] = item?.id ?? '';
    })
    .setRowSelectable((item) => item.stock > 10)
    .columns()
      .text('name', 'Product', '16em')
        .columns
      .text('stock', 'Stock', '8em')
        .columns
      .table
    .build();
}

function buildSelectionClearTable(): SmzTableState {
  return new SmzTableBuilder<SampleProduct>()
    .withTableTestId('selection-clear')
    .setTitle('Clear selection programmatically')
    .usePagination()
    .setPaginationDefaultRows(5)
    .allowDefaultMultiSelection()
    .useSelectionHandle(tableSelectionClearHandle)
    .setMultiSelectionCallback((selection) => {
      document.body.dataset['lastClearSelection'] = (selection as SampleProduct[]).map((item) => item.id).join(',');
    })
    .columns()
      .text('name', 'Product', '16em')
        .columns
      .text('category', 'Category', '10em')
        .columns
      .table
    .build();
}

const SNIPPET_FOOTER_TOTALS = `// Totals row in the footer (all filtered items, not only the current page).
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('footer-totals')
  .columns()
    .text('name', 'Product', '16em').setFooterLabel('Total').columns
    .currency('price', 'Price', '10em').useSubTotal().columns
    .text('stock', 'Stock', '8em').useSubTotal({ aggregate: 'sum' }).columns
    .text('rating', 'Rating (avg)', '10em')
      .useSubTotal({ aggregate: 'avg', format: (v) => Number(v).toFixed(1) }).columns
    .table
  .build();`;

const SNIPPET_FOOTER_ONLY = `// Summary table: header + footer only.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('footer-only')
  .footerOnly()
  .columns()
    .text('name', 'Summary', '16em').setFooterLabel('Total of the order').columns
    .currency('price', 'Price', '10em').useSubTotal().columns
    .table
  .build();`;

const SNIPPET_ROW_SELECTABLE = `// Disable the checkbox of some rows.
new SmzTableBuilder<SampleProduct>()
  .allowDefaultMultiSelection()
  .setRowSelectable((item) => item.active)
  .setMultiSelectionCallback((selection) => { /* only selectable rows */ })
  .columns()
    .text('name', 'Product', '16em').columns
    .table
  .build();`;

const SNIPPET_SINGLE_SELECTION = `// Radio selection, the callback receives the item (or null).
new SmzTableBuilder<SampleProduct>()
  .allowSingleSelection((item) => { /* item | null */ })
  .setRowSelectable((item) => item.stock > 10)
  .columns()
    .text('name', 'Product', '16em').columns
    .table
  .build();`;

const SNIPPET_SELECTION_CLEAR = `// Clear the selection from outside the table.
const handle = new SmzTableSelectionHandle<SampleProduct>();

new SmzTableBuilder<SampleProduct>()
  .allowDefaultMultiSelection()
  .useSelectionHandle(handle)
  .columns()
    .text('name', 'Product', '16em').columns
    .table
  .build();

// later, ie. after a batch was processed
handle.clear();`;

const SNIPPET_GRID_STYLE = `// Grid lines, sorted by price descending, column visibility toggle.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('grid-style')
  .setTitle('Grid Style')
  .enableGlobalFilter()
  .enableClearFilters()
  .enableColumnVisibility()
  .usePagination()
  .useGridStyle()
  .useStrippedStyle()
  .setCustomInitialSorting({ field: 'price', order: -1 })
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING).columns
    .currency('price', 'Price', '10em').columns
    .text('stock', 'Stock', '6em').columns
    .date('date', 'Date', '10em').columns
    .table
  .build();`;

const SNIPPET_SIZE_SMALL = `// Dense layout using setSize('small').
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('size-small')
  .setTitle('Size: Small')
  .usePagination()
  .useGridStyle()
  .useStrippedStyle()
  .setSize('small')
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '8em').columns
    .text('stock', 'Stock', '6em').columns
    .table
  .build();`;

const SNIPPET_SIZE_LARGE = `// Spacious layout using setSize('large').
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('size-large')
  .setTitle('Size: Large')
  .usePagination()
  .useGridStyle()
  .useStrippedStyle()
  .setSize('large')
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '8em').columns
    .text('stock', 'Stock', '6em').columns
    .table
  .build();`;

const SNIPPET_CONDITIONAL_COLUMNS = `// Show or hide columns based on runtime conditions.
const showRating = true;
const showDate = false;

new SmzTableBuilder<SampleProduct>()
  .withTableTestId('conditional-columns')
  .setTitle('Conditional Columns')
  .usePagination()
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .if(showRating)
      .text('rating', 'Rating', '6em').columns
      .endIf
    .if(showDate)
      .date('date', 'Date', '10em').columns
      .endIf
    .currency('price', 'Price', '8em').columns
    .table
  .build();`;

const SNIPPET_EMPTY_FEEDBACK = `// Custom message, extra info, and action button for empty state.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('empty-feedback')
  .setTitle('Empty State Feedback')
  .setEmptyFeedbackMessage('No products found')
  .setEmptyFeedbackExtraInfo('Try adjusting your search or add new products.')
  .setEmptyFeedbackImage('')
  .addEmptyFeedbackButton('Reload', () => { /* demo: reload */ })
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '8em').columns
    .table
  .build();`;

const SNIPPET_ESTIMATED_WIDTH = `// Auto-estimate column widths with a max cap.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('estimated-width')
  .setTitle('Estimated Column Width')
  .enableGlobalFilter()
  .usePagination()
  .useEstimatedColWidth(200)
  .useStrippedStyle()
  .columns()
    .text('name', 'Product', 'auto').columns
    .text('category', 'Category', 'auto')
      .setFilter(SmzFilterType.MULTI_SELECT_STRING).columns
    .dataTransform('price', 'Price Info',
      (price) => \`R$ \${price.toFixed(2)} (\${price > 500 ? 'Premium' : 'Standard'})\`, 'auto')
      .columns
    .text('stock', 'Stock', '80px').columns
    .table
  .build();`;

const SNIPPET_ROW_EXPANSION = `// Expand rows to show extra content via smzTemplate="rowContent" on smz-ui-table.
new SmzTableBuilder<SampleProduct>()
  .withTableTestId('row-expansion')
  .setTitle('Row Expansion')
  .enableGlobalFilter()
  .usePagination()
  .useStrippedStyle()
  .allowDefaultRowExpansion()
  .columns()
    .text('name', 'Product', '16em').columns
    .text('category', 'Category', '10em').columns
    .currency('price', 'Price', '10em').columns
    .text('stock', 'Stock', '6em').columns
    .table
  .build();

// Template:
// <smz-ui-table [state]="state" [items]="items">
//   <ng-template smzTemplate="rowContent" let-row>
//     <div>Extra details for {{ row.name }}</div>
//   </ng-template>
// </smz-ui-table>`;

export const TABLE_USE_CASES: TableUseCase[] = [
  {
    id: 'basic',
    title: 'Basic',
    getConfig: buildBasicTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_BASIC,
  },
  {
    id: 'viewport-persistence',
    title: 'Viewport persistence (per user)',
    getConfig: buildViewportPersistenceTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_VIEWPORT_PERSISTENCE,
  },
  {
    id: 'columns-with-filter',
    title: 'Columns with filters',
    getConfig: buildColumnsWithFilterTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_COLUMNS_WITH_FILTER,
  },
  {
    id: 'object-filters',
    title: 'Object filters',
    getConfig: buildObjectFiltersTable,
    getData: () => SAMPLE_EMPLOYEES,
    snippet: `.dataTransform('department', 'Department', (d: Named) => d.name).setFilter(SmzFilterType.DROPDOWN)
.dataTransform('team', 'Team', (t: Named) => t.name).setFilter(SmzFilterType.MULTI_SELECT)
.dataTransform('roles', 'Roles', (r: Named[]) => r.map((x) => x.name).join(', ')).setFilter(SmzFilterType.MULTI_SELECT_ARRAY)`,
  },
  {
    id: 'data-transform',
    title: 'Data transform',
    getConfig: buildDataTransformTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_DATA_TRANSFORM,
  },
  {
    id: 'filterable-data',
    title: 'Filterable data',
    getConfig: buildFilterableDataTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_FILTERABLE_DATA,
  },
  {
    id: 'menu-actions',
    title: 'Menu actions',
    getConfig: buildMenuActionsTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_MENU_ACTIONS,
  },
  {
    id: 'row-click-callback',
    title: 'Row click callback',
    getConfig: buildRowClickCallbackTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_ROW_CLICK_CALLBACK,
  },
  {
    id: 'multi-selection',
    title: 'Multi selection',
    getConfig: buildMultiSelectionTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_MULTI_SELECTION,
  },
  {
    id: 'grid-style',
    title: 'Grid style',
    getConfig: buildGridStyleTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_GRID_STYLE,
  },
  {
    id: 'size-small',
    title: 'Size: Small',
    getConfig: buildSizeSmallTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_SIZE_SMALL,
  },
  {
    id: 'size-large',
    title: 'Size: Large',
    getConfig: buildSizeLargeTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_SIZE_LARGE,
  },
  {
    id: 'conditional-columns',
    title: 'Conditional columns',
    getConfig: buildConditionalColumnsTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_CONDITIONAL_COLUMNS,
  },
  {
    id: 'empty-feedback',
    title: 'Empty state feedback',
    getConfig: buildEmptyFeedbackTable,
    getData: () => [],
    snippet: SNIPPET_EMPTY_FEEDBACK,
  },
  {
    id: 'estimated-width',
    title: 'Estimated column width',
    getConfig: buildEstimatedWidthTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_ESTIMATED_WIDTH,
  },
  {
    id: 'row-expansion',
    title: 'Row expansion',
    getConfig: buildRowExpansionTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_ROW_EXPANSION,
  },
  {
    id: 'footer-totals',
    title: 'Footer totals',
    getConfig: buildFooterTotalsTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_FOOTER_TOTALS,
  },
  {
    id: 'footer-only',
    title: 'Footer only',
    getConfig: buildFooterOnlyTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_FOOTER_ONLY,
  },
  {
    id: 'row-selectable',
    title: 'Row selectable',
    getConfig: buildRowSelectableTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_ROW_SELECTABLE,
  },
  {
    id: 'single-selection',
    title: 'Single selection',
    getConfig: buildSingleSelectionTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_SINGLE_SELECTION,
  },
  {
    id: 'selection-clear',
    title: 'Clear selection',
    getConfig: buildSelectionClearTable,
    getData: () => SAMPLE_PRODUCTS,
    snippet: SNIPPET_SELECTION_CLEAR,
  },
];
