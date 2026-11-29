/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzMultiTablesState, SmzMultiTablesTab } from './multi-tables.state';
import { cloneDeep } from 'lodash-es';
import { generateGUID } from '../../common/utils/guid-generator';

@Component({
  selector: 'smz-ui-multi-tables',
  template: `
@if (state != null) {
  <ui-tabs [value]="0" [ngClass]="state.styleClass">
    <ui-tab-list>
      @for (tab of state.tabs; track $index) {
        <ui-tab [value]="$index">
          @if (tab.header.icon.isVisible) {
            <i class="{{ tab.header.icon.name }} mr-2" [ngClass]="tab.header.icon.styleClass"></i>
          }
          <span [innerHTML]="tab.header.label.name | safeHtml"></span>
          @if (tab.allowDuplication) {
            <i class="fa-solid fa-clone cursor-pointer ml-2" (click)="duplicate(tab)"></i>
          }
        </ui-tab>
      }
    </ui-tab-list>
    <ui-tab-panels>
      @for (tab of state.tabs; track $index) {
        <ui-tab-panel [value]="$index">
          @if (tab.table != null) {
            <smz-ui-table [items]="tab.table.items$ | async" [state]="tab.table.state"></smz-ui-table>
          }
        </ui-tab-panel>
      }
    </ui-tab-panels>
  </ui-tabs>
}
`,
  standalone: false
})

export class SmzMultiTablesComponent implements OnInit {
  @Input() public state: SmzMultiTablesState;
  constructor() { }
  ngOnInit() { }
  public duplicate(tab: SmzMultiTablesTab): void {

    const copy = cloneDeep(tab);

    const id = generateGUID();

    copy._isDuplicated = true;
    copy.allowDuplication = false;
    copy.closable = true;
    copy._id = id;

    const count = this.state.tabs
      .filter(s => s._originalId === tab._id)
      .length;

    copy.header.label.name += ` (${count + 1})`;

    this.state.tabs.push(copy);
  }
}