/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor */
import { Component, Input } from '@angular/core';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzTextAreaControl } from '../../models/control-types';

@Component({
  selector: 'smz-input-text-area',
  templateUrl: './input-text-area.component.html',
  standalone: false
})
export class InputTextAreaComponent {
  @Input() public input: SmzTextAreaControl;
  @Input() public control: any;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
}
