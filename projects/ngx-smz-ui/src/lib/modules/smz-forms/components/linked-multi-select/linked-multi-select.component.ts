/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len */
import { Component, Input, OnInit } from '@angular/core';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzLinkedMultiSelectControl } from '../../models/control-types';
import { SmzFormsDropdownService } from '../../services/smz-forms-dropdown.service';

@Component({
  selector: 'smz-linked-multi-select',
  templateUrl: './linked-multi-select.component.html',
  standalone: false
})
export class LinkedMultiSelectComponent implements OnInit {
    @Input() public input: SmzLinkedMultiSelectControl<any>;
    @Input() public formId: string;
    @Input() public control: any;
    @Input() public behaviors: SmzFormsBehaviorsConfig;
    constructor(public service: SmzFormsDropdownService) {
    }

    public ngOnInit(): void {
      this.service.registryDependsOnData(this.input, this.formId);
      this.service.registryObserver(this.input, this.formId);
    }

}
