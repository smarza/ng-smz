import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzSwitchControl } from '../../models/control-types';

@Component({
  selector: 'smz-input-switch',
  templateUrl: './input-switch.component.html',
  host: { class: 'grid grid-nogutter' },
  standalone: false
})
export class InputSwitchComponent {
  @Input() public input: SmzSwitchControl;
  @Input() public control: FormControl;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
}
