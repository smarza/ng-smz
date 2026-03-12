/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzTableContextColumn } from '../../models/table-column';

@Component({
  selector: 'smz-table-content',
  templateUrl: 'table-content.component.html',
  standalone: false
})

export class SmzTableContentComponent implements OnInit {
  @Input() public col: SmzTableContextColumn;
  @Input() public contentTypes;
  @Input() public item;
  @Input() public rowIndex;
  @Input() public contentTemplate;
  constructor() { }

  ngOnInit() {
  }
}