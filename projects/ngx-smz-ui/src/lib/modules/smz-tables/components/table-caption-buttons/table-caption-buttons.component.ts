/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzTableCaptionButton } from '../../models/table-column';
import { buildSmzTableTestId, slugSmzTableTestIdKey } from '../../models/smz-table-test-ids';

@Component({
  selector: 'smz-table-caption-buttons',
  templateUrl: 'table-caption-buttons.component.html',
  host: { class: 'grid grid-nogutter items-center justify-start gap-2' },
  standalone: false
})

export class SmzTableCaptionButtonsComponent implements OnInit {
  @Input() public buttons: SmzTableCaptionButton[];
  @Input() public tableTestId: string | undefined;
  constructor() { }

  ngOnInit() { }

  public buildCaptionButtonTestId(action: SmzTableCaptionButton): string | null {
    const explicitKey = action.testId?.trim();
    const key = explicitKey != null && explicitKey !== ''
      ? explicitKey
      : slugSmzTableTestIdKey(action.label);

    if (key === '') {
      return null;
    }

    return buildSmzTableTestId(this.tableTestId, `caption-${key}`);
  }
}