/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len */
import { Component, Input } from '@angular/core';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzTextControl } from '../../models/control-types';

@Component({
  selector: 'smz-input-text',
  templateUrl: './input-text.component.html',
  standalone: false
})
export class InputTextComponent {
    @Input() public input: SmzTextControl;
    @Input() public control: any;
    @Input() public behaviors: SmzFormsBehaviorsConfig;
}
