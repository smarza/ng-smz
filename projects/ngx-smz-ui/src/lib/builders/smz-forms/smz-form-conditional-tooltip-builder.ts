import { signal } from '@angular/core';
import { SmzFormsBaseControl } from '../../modules/smz-forms/models/controls';

export class SmzFormConditionalTooltipBuilder<TInput, TResponse> {
  private styleClass = 'fa-solid fa-exclamation-triangle text-ui-form-label-warning';
  private position: 'top' | 'bottom' | 'left' | 'right' = 'top';

  constructor(
    private readonly inputBuilder: TInput,
    private readonly inputRef: SmzFormsBaseControl,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- must match SmzFormsBaseControl.warningFunction; a stricter type would break existing callers
    private readonly resolveMessage: (formValues: any) => string | null
  ) {
    this.inputRef.warningFunction = this.resolveMessage;
    this.applyWarningState();
  }

  /** Reassigns the warning signal; `update()` is unsafe when the builder runs inside an Angular `computed` (NG0600). */
  private applyWarningState(): void {
    this.inputRef.warning = signal({
      value: null,
      styleClass: this.styleClass,
      position: this.position
    });
  }

  public withStyleClass(styleClass: string): SmzFormConditionalTooltipBuilder<TInput, TResponse> {
    this.styleClass = styleClass;
    this.applyWarningState();
    return this;
  }

  public withPosition(position: 'top' | 'bottom' | 'left' | 'right'): SmzFormConditionalTooltipBuilder<TInput, TResponse> {
    this.position = position;
    this.applyWarningState();
    return this;
  }

  public get input(): TInput {
    return this.inputBuilder;
  }
}
