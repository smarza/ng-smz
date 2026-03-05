import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzPasswordControl } from '../../models/control-types';

@Component({
  selector: 'smz-input-password',
  templateUrl: './input-password.component.html',
  standalone: false
})
export class InputPasswordComponent {
  @Input() public input: SmzPasswordControl;
  @Input() public control: FormControl;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
}
