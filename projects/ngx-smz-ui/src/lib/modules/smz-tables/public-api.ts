// MODULES
export * from './ngx-smz-tables.module';

// TABELA BASE (substitui o p-table do PrimeNG; seletores p-table, pSortableColumn, p-columnFilter... mantidos)
export * from './ui-table/ui-table';

// COMPONENTS
export * from './features/table/table.component';

// MODELS
export * from './models/table-column';
export * from './models/table-state';
export * from './models/table-footer';
export * from './models/table-selection-handle';
export * from './models/smz-table-test-ids';
export * from './models/content-types';
export * from './models/filter-types';
export * from './models/editable-types';
export * from './models/table-configs';

// BUILDERS
export * from '../../builders/smz-tables/state-builder';
export * from '../../builders/smz-tables/column-builder';
export * from '../../builders/smz-tables/menu-builder';
export * from '../../builders/smz-tables/editable-builder';

export * from './services/table-helper.service';
export * from './pipes/sincronize-table.pipe';