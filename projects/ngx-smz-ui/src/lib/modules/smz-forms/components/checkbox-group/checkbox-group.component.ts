import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzCheckBoxGroupControl } from '../../models/control-types';

@Component({
  selector: 'smz-checkbox-group',
  templateUrl: './checkbox-group.component.html',
  host: { class: 'flex flex-wrap' },
  standalone: false
})
export class CheckBoxGroupComponent {
    @Input() public input: SmzCheckBoxGroupControl<unknown>;
    @Input() public control: FormControl;
    @Input() public behaviors: SmzFormsBehaviorsConfig;

}
