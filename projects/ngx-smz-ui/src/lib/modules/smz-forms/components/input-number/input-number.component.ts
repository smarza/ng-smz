import { Component, inject, Input } from '@angular/core';
import { FormControl, UntypedFormGroup } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzNumberControl } from '../../models/control-types';
import { SmzFormValidationMessagesService } from '../../services/smz-form-validation-messages.service';

@Component({
  selector: 'smz-input-number',
  templateUrl: './input-number.component.html',
  standalone: false
})
export class InputNumberComponent {
  private validationMessagesService = inject(SmzFormValidationMessagesService);

  @Input() public input: SmzNumberControl;
  @Input() public control: FormControl;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
  @Input() public form: UntypedFormGroup;

  public onInput(event: { value: unknown }): void {
    if (this.form.updateOn !== 'blur') {
      this.control.setValue(event.value);
      this.control.updateValueAndValidity();
    }
  }

  public onInputMaskBlur(): void {
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
    this.validationMessagesService.notifyViewRefresh();
  }

  public onInputMaskInput(): void {
    if (this.form.updateOn !== 'blur') {
      this.control.updateValueAndValidity();
    }
  }
}
