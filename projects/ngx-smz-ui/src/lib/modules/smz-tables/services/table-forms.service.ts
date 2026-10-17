/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { SmzEditableType } from '../models/editable-types';
import { SmzTableState } from '../models/table-state';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { SmzTableColumn } from '../models/table-column';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

// SERVIÇO COM INSTANCIAS DIFERENTES POR TABELA
@Injectable()
export class TableFormsService {

  // BINDING DO STATE ORIGINAL DA TABELA
  public state: SmzTableState;

  constructor() { }

  public createForm(row: any): UntypedFormGroup {
    const form: UntypedFormGroup = new UntypedFormGroup({});

    // PERCORRER COLUNAS EDITÁVEIS
    this.state.columns
            .filter(c => c.editable.type !== SmzEditableType.NONE)
            .forEach(col => {

              // console.log('flex-1', col);

              // VALOR
              const value = SmzObjectUtils.resolveFieldData(row, col.editable.property);

              // CRIAR VALIDADORES COM BASE NA CONFIGURAÇÃO DA COLUNA
              const validators = this.getValidators(col);

              // CRIAR CONTROL
              form.addControl(col.editable.property, new UntypedFormControl(value, validators));
            });

    // console.log('form', form);

    return form;

  }

  private getValidators(col: SmzTableColumn): any[] {
    const results = [];

    if (col.editable.validatorsPreset.isRequired) results.push(Validators.required);
    if (col.editable.validatorsPreset.max) results.push(Validators.max(col.editable.validatorsPreset.max));
    if (col.editable.validatorsPreset.maxLength) results.push(Validators.maxLength(col.editable.validatorsPreset.maxLength));
    if (col.editable.validatorsPreset.min) results.push(Validators.min(col.editable.validatorsPreset.min));
    if (col.editable.validatorsPreset.minLength) results.push(Validators.minLength(col.editable.validatorsPreset.minLength));

    return results;
  }

}