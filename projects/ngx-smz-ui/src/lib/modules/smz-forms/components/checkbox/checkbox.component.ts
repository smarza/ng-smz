import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzDialogsVisibilityService } from '../../../smz-dialogs/services/smz-dialogs-visibility.service';
import { smzComponentDefaults } from '@ngx-smz/ui-kit';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzCheckBoxLabelLayout, SmzFormDefaults, smzResolveCheckboxLabel } from '../../models/checkbox-label';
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
    /** `defaults.form.checkbox` do arquivo de tema. */
    private readonly formDefaults = smzComponentDefaults<SmzFormDefaults>('form', {});

    constructor(public formsService: SmzFormsVisibilityService, public dialogVisibility: SmzDialogsVisibilityService) {
    }

    public ngOnInit(): void {
      this.formsService.registryDependsOnData(this.input, this.formId);
    }

    /** Onde o nome do campo aparece (uma vez só) e o texto extra ao lado da caixa. Ver `smzResolveCheckboxLabel`. */
    public labelLayout(input: SmzCheckBoxControl): SmzCheckBoxLabelLayout {
      return smzResolveCheckboxLabel(input, this.formDefaults.checkbox?.labelPosition);
    }

    public emitChange(input: SmzCheckBoxControl, formId: string, event: unknown): void {
      this.formsService.setValue(input, formId, event);
      this.dialogVisibility.setValue(input, formId, event);
    }
}