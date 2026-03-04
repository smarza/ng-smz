import { Observable } from 'rxjs';
import { SmzMultiTablesTab } from '../../modules/smz-multi-tables/multi-tables.state';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzMultiTablesBuilder } from './state-builder';
import { SmzMultiTablesTabHeaderBuilder } from './tab-header-builder';
import { SmzTableState } from '../../modules/smz-tables/models/table-state';

export class SmzMultiTablesTabBuilder extends SmzBuilderUtilities<SmzMultiTablesTabBuilder> {

  protected override that = this;
  constructor(
    private builderRef: SmzMultiTablesBuilder,
    private tabRef: SmzMultiTablesTab,
    private label: string
  ) {
    super();

    this.tabRef.header.label.name = label;
  }

  public setStyleClass(styleClass: string): SmzMultiTablesTabBuilder {
    this.tabRef.styleClass = styleClass;
    return this.that;
  }

  public allowClose(): SmzMultiTablesTabBuilder {
    throw new Error('Closeable tabs are not supported in PrimeNG v19');
    this.tabRef.closable = true;
    return this.that;
  }

  public setAsSelected(): SmzMultiTablesTabBuilder {
    throw new Error('Selected tab is not supported in PrimeNG v19');
    this.tabRef.selected = true;
    return this.that;
  }

  public allowDuplication(): SmzMultiTablesTabBuilder {
    this.tabRef.allowDuplication = true;
    return this.that;
  }

  public header(): SmzMultiTablesTabHeaderBuilder {
    return new SmzMultiTablesTabHeaderBuilder(this, this.tabRef);
  }

  public table(items$: Observable<unknown[]>, state: SmzTableState): SmzMultiTablesTabBuilder {
    this.tabRef.table.items$ = items$;
    this.tabRef.table.state = state;
    return this.that;
  }

  public get tab(): SmzMultiTablesBuilder {
    return this.builderRef;
  }
}
