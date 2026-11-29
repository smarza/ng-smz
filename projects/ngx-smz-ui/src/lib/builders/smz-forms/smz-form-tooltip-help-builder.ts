import { signal } from '@angular/core';
import { SmzFormsBaseControl } from '../../modules/smz-forms/models/controls';

export class SmzFormTooltipHelpBuilder<TInput, TResponse> {
  private styleClass = 'text-ui-form-label-help';
  private position: 'top' | 'bottom' | 'left' | 'right' = 'top';

  constructor(
    private readonly inputBuilder: TInput,
    private readonly inputRef: SmzFormsBaseControl,
    private readonly message: string
  ) {
    this.applyTooltip();
  }

  private applyTooltip(): void {
    this.inputRef.tooltip = signal({
      value: this.message,
      styleClass: `fa-solid fa-circle-question ${this.styleClass}`,
      position: this.position
    });
  }

  public withStyleClass(styleClass: string): SmzFormTooltipHelpBuilder<TInput, TResponse> {
    this.styleClass = styleClass;
    this.applyTooltip();
    return this;
  }

  public withPosition(position: 'top' | 'bottom' | 'left' | 'right'): SmzFormTooltipHelpBuilder<TInput, TResponse> {
    this.position = position;
    this.applyTooltip();
    return this;
  }

  public get input(): TInput {
    return this.inputBuilder;
  }
}
