import { SmzTableBuilder } from './state-builder';
import { SmzTableCaptionButton } from '../../modules/smz-tables/models/table-column';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';

export class SmzCaptionButtonsBuilder<TData> extends SmzBuilderUtilities<SmzCaptionButtonsBuilder<TData>> {
  protected override that = this;
  constructor(protected parentRef: SmzTableBuilder<TData>) {
    super();
  }

  public add(label: string, callback: () => void): SmzCaptionButtonBuilder<TData> {
    return new SmzCaptionButtonBuilder(this.parentRef, this, label, callback);
  }

  public get table(): SmzTableBuilder<TData> {
    return this.parentRef;
  }
}


export class SmzCaptionButtonBuilder<TData> {
  private actionRef: SmzTableCaptionButton;

  constructor(protected tableRef: SmzTableBuilder<TData>, protected parentRef: SmzCaptionButtonsBuilder<TData>, label: string, callback?: () => void) {
    this.actionRef = {
      icon: null,
      label,
      tooltip: null,
      visibilityCondition: (): boolean => true,
      activationCondition: (): boolean => true,
      callback,
      styleClass: '',
      claimsWithAccess: null
    };
  }

  public customAuthorize(claimsWithAccess: string): SmzCaptionButtonBuilder<TData> {
    this.actionRef.claimsWithAccess = claimsWithAccess;
    return this;
  }

  public setIcon(icon: string): SmzCaptionButtonBuilder<TData> {
    this.actionRef.icon = icon;
    return this;
  }

  public setStyleClass(styleClass: string): SmzCaptionButtonBuilder<TData> {
    this.actionRef.styleClass = styleClass;
    return this;
  }

  public setTooltip(tooltip: () => string): SmzCaptionButtonBuilder<TData> {
    this.actionRef.tooltip = tooltip;
    return this;
  }

  public setVisibility(condition: () => boolean): SmzCaptionButtonBuilder<TData> {
    this.actionRef.visibilityCondition = condition;
    return this;
  }

  public setActivation(condition: () => boolean): SmzCaptionButtonBuilder<TData> {
    this.actionRef.activationCondition = condition;
    return this;
  }

  /**
   * Sets a stable key for `data-testid` (`{tableTestId}-caption-{testId}`).
   * Pass a blank string to clear a previously set id.
   */
  public withTestId(testId: string): SmzCaptionButtonBuilder<TData> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.actionRef.testId = undefined;
    }
    else {
      this.actionRef.testId = trimmed;
    }

    return this;
  }

  public callback(callback: () => boolean): SmzCaptionButtonBuilder<TData> {

    if (this.actionRef.callback !== null && this.actionRef.callback !== undefined) {
      throw Error('You already set the callback for this caption button.');
    }

    this.actionRef.callback = callback;
    return this;
  }

  public get buttons(): SmzCaptionButtonsBuilder<TData> {
    this.tableRef.tableState.caption.buttons.push(this.actionRef);
    return this.parentRef;
  }
}