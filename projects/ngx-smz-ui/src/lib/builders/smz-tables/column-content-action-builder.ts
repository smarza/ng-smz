import { SmzBaseColumnBuilder } from './column-builder';
import { SmzTableBuilder } from './state-builder';
import { SmzTableColumn, SmzTableContentAction } from '../../modules/smz-tables/models/table-column';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';

export class SmzContentActionsBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> extends SmzBuilderUtilities<SmzContentActionsBuilder<TColumn, TData>> {
  protected override that = this;
  constructor(protected tableRef: SmzTableBuilder<TData>, protected parentRef: SmzBaseColumnBuilder<TColumn, TData>) {
    super();
  }

  public add(icon: string, callback: (item: unknown) => void): SmzContentActionIconBuilder<TColumn, TData> {
    return new SmzContentActionIconBuilder<TColumn, TData>(this.tableRef, this.parentRef.columnRef, this, icon, callback);
  }

  public placeAtBeginning(): SmzContentActionsBuilder<TColumn, TData> {
    this.parentRef.columnRef.actionsAlignment = 'begin';
    return this.that;
  }

  public get column(): SmzBaseColumnBuilder<TColumn, TData> {
    return this.parentRef;
  }
}

export class SmzContentActionIconBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> {
  private actionRef: SmzTableContentAction;

  constructor(protected tableRef: SmzTableBuilder<TData>, protected columnRef: SmzTableColumn, protected parentRef: SmzContentActionsBuilder<TColumn, TData>, icon: string, callback?: (item: unknown) => void) {
    this.actionRef = {
      icon,
      tooltip: null,
      condition: (): boolean => true,
      callback,
      styleClass: ''
    };
  }

  public setStyleClass(styleClass: string): SmzContentActionIconBuilder<TColumn, TData> {
    this.actionRef.styleClass = styleClass;
    return this;
  }

  public setTooltip(tooltip: (item: unknown) => string): SmzContentActionIconBuilder<TColumn, TData> {
    this.actionRef.tooltip = tooltip;
    return this;
  }

  public condition(condition: (item: unknown) => boolean): SmzContentActionIconBuilder<TColumn, TData> {
    this.actionRef.condition = condition;
    return this;
  }

  public callback(callback: (item: unknown) => boolean): SmzContentActionIconBuilder<TColumn, TData> {

    if (this.actionRef.callback !== null && this.actionRef.callback !== undefined) {
      throw Error('You already set the callback for this column action.');
    }

    this.actionRef.callback = callback;
    return this;
  }

  public get action(): SmzContentActionsBuilder<TColumn, TData> {
    this.columnRef.actions.push(this.actionRef);
    return this.parentRef;
  }
}