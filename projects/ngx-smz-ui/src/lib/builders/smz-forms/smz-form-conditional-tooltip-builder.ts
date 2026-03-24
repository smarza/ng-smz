import { signal } from '@angular/core';
import { SmzFormsBaseControl } from '../../modules/smz-forms/models/controls';

export class SmzFormConditionalTooltipBuilder<TInput, TResponse> {
  private styleClass = 'fa-solid fa-exclamation-triangle text-red-500';
  private position: 'top' | 'bottom' | 'left' | 'right' = 'top';

  constructor(
    private readonly inputBuilder: TInput,
    private readonly inputRef: SmzFormsBaseControl,
    private readonly resolveMessage: (formValues: any) => string | null
  ) {
    this.inputRef.warningFunction = this.resolveMessage;
    this.initializeTooltip();
  }

  private initializeTooltip(): void {
    this.inputRef.warning = signal({
      value: null,
      styleClass: this.styleClass,
      position: this.position
    });
  }

  public withStyleClass(styleClass: string): SmzFormConditionalTooltipBuilder<TInput, TResponse> {
    this.styleClass = styleClass;
    this.inputRef.warning?.update((previous) => ({
      ...previous,
      styleClass: this.styleClass
    }));
    return this;
  }

  public withPosition(position: 'top' | 'bottom' | 'left' | 'right'): SmzFormConditionalTooltipBuilder<TInput, TResponse> {
    this.position = position;
    this.inputRef.warning?.update((previous) => ({
      ...previous,
      position: this.position
    }));
    return this;
  }

  public get input(): TInput {
    return this.inputBuilder;
  }
}
