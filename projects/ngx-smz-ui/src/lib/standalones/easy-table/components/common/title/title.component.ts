/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { SmzEasyTableState } from '../../../models/smz-easy-table-state';

@Component({
  selector: 'et-title',
  template: `
  <h1 class="text-ui-easy-table-title-size leading-7 mb-2">{{ state.title.getText() }}</h1>
`,
  changeDetection: ChangeDetectionStrategy.Default,
  standalone: false
})

export class TitleComponent implements OnInit {
  @Input() public state: SmzEasyTableState;
  constructor() { }

  ngOnInit() { }
}