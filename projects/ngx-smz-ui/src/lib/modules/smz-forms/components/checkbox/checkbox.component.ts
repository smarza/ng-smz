import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzDialogsVisibilityService } from '../../../smz-dialogs/services/smz-dialogs-visibility.service';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzCheckBoxControl } from '../../models/control-types';
import { SmzFormsVisibilityService } from '../../services/smz-forms-visibility.service';

@Component({
  selector: 'smz-checkbox',
  templateUrl: './checkbox.component.html',
  host: { class: 'flex flex-wrap' },
  standalone: false
})
export class CheckBoxComponent implements OnInit {
    @Input() public input: SmzCheckBoxControl;
    @Input() public formId: string;
    @Input() public control: FormControl;
    @Input() public behaviors: SmzFormsBehaviorsConfig;
    constructor(public formsService: SmzFormsVisibilityService, public dialogVisibility: SmzDialogsVisibilityService) {
    }

    public ngOnInit(): void {
      this.formsService.registryDependsOnData(this.input, this.formId);
    }

    /**
     * Texto ao lado da caixa. O nome do campo aparece uma vez só: no rótulo de cima (`smz-label`) ou, com `hideLabel`,
     * ao lado da caixa. `useLabel(texto)` do builder (`showLabel`) é o opt-in de um segundo texto ao lado da caixa.
     */
    public sideLabel(input: SmzCheckBoxControl): string | null {
      if (input.showLabel === true) return input.label ?? input.name;

      return input.hideLabel === true ? input.name : null;
    }

    public emitChange(input: SmzCheckBoxControl, formId: string, event: unknown): void {
      this.formsService.setValue(input, formId, event);
      this.dialogVisibility.setValue(input, formId, event);
    }
}
