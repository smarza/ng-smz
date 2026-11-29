import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzDialogsVisibilityService } from '../../../smz-dialogs/services/smz-dialogs-visibility.service';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzCheckBoxControl, SmzDropDownControl } from '../../models/control-types';
import { SmzFormsDropdownService } from '../../services/smz-forms-dropdown.service';
import { SmzFormsVisibilityService } from '../../services/smz-forms-visibility.service';
import { SmzSelectChangeEvent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-dropdown',
  templateUrl: './dropdown.component.html',
  standalone: false
})
export class DropdownComponent implements OnInit {
    @Input() public input: SmzDropDownControl<unknown>;
    @Input() public formId: string;
    @Input() public control: FormControl;
    @Input() public behaviors: SmzFormsBehaviorsConfig;
    constructor(public dropdownService: SmzFormsDropdownService, public formsVisibility: SmzFormsVisibilityService, public dialogVisibility: SmzDialogsVisibilityService) {
    }

    public ngOnInit(): void {
      this.dropdownService.registryDependsOnData(this.input, this.formId);
      this.formsVisibility.registryDependsOnData(this.input as SmzCheckBoxControl, this.formId);

      if (this.input.defaultValue !== null && this.input.defaultValue !== undefined) {
        const option = this.input.options.find(x => x.id === this.input.defaultValue);

        if (option !== null && option !== undefined) {
          setTimeout(() => {
            this.dropdownService.setValue(this.input, this.formId, { value : option, originalEvent: null });
          }, 0);
        }
      }
    }

    public emitChange(input: SmzDropDownControl<unknown>, formId: string, event: SmzSelectChangeEvent): void {
      this.dropdownService.setValue(input, formId, event);
      this.dialogVisibility.setValue(input as SmzCheckBoxControl, formId, event);
      this.formsVisibility.setValue(input as SmzCheckBoxControl, formId, event);
    }

}
