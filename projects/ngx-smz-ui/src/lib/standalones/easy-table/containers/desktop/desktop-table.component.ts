/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzEasyTableState } from '../../models/smz-easy-table-state';
import { TableContentService } from '../../services/table-content.service';
import { TableDataSourceService } from '../../services/table-data-source.service';

@Component({
  selector: 'et-desktop-table',
  templateUrl: 'desktop-table.component.html',
  standalone: false
})

export class DesktopTableComponent implements OnInit {
  @Input() public state: SmzEasyTableState;
  @Input() public dataSource: TableDataSourceService;
  @Input() public contentService: TableContentService;
  constructor() { }

  ngOnInit() { }
}