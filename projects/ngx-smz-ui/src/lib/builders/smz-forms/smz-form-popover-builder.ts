import { signal } from '@angular/core';
import { SmzFormsBaseControl } from '../../modules/smz-forms/models/controls';

export class SmzFormPopoverBuilder<TInput, TResponse> {
  private buttonIcon = 'fa-regular fa-circle-question';
  private buttonStyleClass = 'p-button-primary';

  constructor(
    private readonly inputBuilder: TInput,
    private readonly inputRef: SmzFormsBaseControl,
    private readonly content: string
  ) {
    this.applyPopover();
  }

  private applyPopover(): void {
    this.inputRef.popover = signal({
      content: this.content,
      buttonIcon: this.buttonIcon,
      buttonStyleClass: this.buttonStyleClass
    });
  }

  public withButtonIcon(buttonIcon: string): SmzFormPopoverBuilder<TInput, TResponse> {
    this.buttonIcon = buttonIcon;
    this.applyPopover();
    return this;
  }

  public withButtonStyleClass(buttonStyleClass: string): SmzFormPopoverBuilder<TInput, TResponse> {
    this.buttonStyleClass = buttonStyleClass;
    this.applyPopover();
    return this;
  }

  public get input(): TInput {
    return this.inputBuilder;
  }
}
