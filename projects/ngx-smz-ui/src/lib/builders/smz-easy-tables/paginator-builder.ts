import { SmzEasyTableBuilder } from './state-builder';

export class SmzEasyTablePaginatorBuilder {
  constructor(private tableBuilderRef: SmzEasyTableBuilder, itemsPerPage: number = 10) {
    this.tableBuilderRef.tableState.paginator.itemsPerPage = itemsPerPage;
  }

  public disable(): SmzEasyTablePaginatorBuilder {
    this.tableBuilderRef.tableState.paginator.isVisible = false;
    this.tableBuilderRef.tableState.paginator.itemsPerPage = 999999999;
    return this;
  }

  public hideResults(): SmzEasyTablePaginatorBuilder {
    this.tableBuilderRef.tableState.paginator.showResults = false;
    return this;
  }

  public setMaxVisiblePages(amount: number): SmzEasyTablePaginatorBuilder {
    this.tableBuilderRef.tableState.paginator.maxVisiblePages = amount;
    return this;
  }

  public get table(): SmzEasyTableBuilder {
    return this.tableBuilderRef;
  }

}
