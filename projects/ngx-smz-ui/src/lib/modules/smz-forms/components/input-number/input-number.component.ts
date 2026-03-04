import { Component, Input } from '@angular/core';
import { AbstractControl, UntypedFormGroup } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzNumberControl } from '../../models/control-types';

@Component({
  selector: 'smz-input-number',
  templateUrl: './input-number.component.html',
  standalone: false
})
export class InputNumberComponent {
  @Input() public input: SmzNumberControl;
  @Input() public control: AbstractControl;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
  @Input() public form: UntypedFormGroup;

  public onInput(event: { value: unknown }): void {
    if (this.form.updateOn !== 'blur') {
      this.control.setValue(event.value);
      this.control.updateValueAndValidity();
    }
  }
}
