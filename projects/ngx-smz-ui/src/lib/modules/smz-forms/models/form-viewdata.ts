import { ChangeDetectorRef } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { SmzFormsManagerService } from '../services/smz-forms-manager.service';
import { CONTROL_FUNCTIONS } from './control-type-functions';
import { SmzControlType, SmzControlTypes, SmzTextButtonControl } from './control-types';
import { SmzForm, SmzFormsResponse } from './smz-forms';
import { createObjectFromString, deepMerge } from '../../../common/utils/utils';

export class SmzFormViewdata {
    public isValid: boolean = false;
    public isCustomValidationValid: boolean = true;

    // Is the data different from the original state?
    public get hasChangesFromInitialState(): boolean { return this._hasChangesFromInitialState; }
    private set hasChangesFromInitialState(value: boolean) { this._hasChangesFromInitialState = value; }
    private _hasChangesFromInitialState: boolean = false;
    private originalState: string = '';

    // Is the data different from the previous state?
    public get hasChangesFromLastKnownState(): boolean { return this._hasChangesFromLastKnownState; }
    private set hasChangesFromLastKnownState(value: boolean) { this._hasChangesFromLastKnownState = value; }
    private _hasChangesFromLastKnownState: boolean = false;
    private previousState: string = '';
    private cachedResponse: SmzFormsResponse<any> = null;

    constructor(
        public config: SmzForm<any>,
        public form: UntypedFormGroup,
        public manager: SmzFormsManagerService,
        public cdf: ChangeDetectorRef
    ) { }

    /** Retorna o objeto com os valores dos inputs; Esse objeto seguirá a nomemclatura do campo name de cada inputConfig */
    public getData<T>(): SmzFormsResponse<T> {

        if (this.config.isDebug) {
            console.log('--------------------------');
            console.log('-------- getData ---------');
        }

        const data: T = {} as T;
        const response: SmzFormsResponse<T> = { data, isValid: true, hasUnsavedChanges: false };
        const formFlattenResponse = this.config.behaviors?.flattenResponse ?? false;

        for (const group of this.config.groups) {
            for (const input of group.children) {

                if (this.config.isDebug) {
                    console.log('--------------------------');
                    console.log(`> ${input.propertyName}`, input);
                    console.log('isVisible', input.isVisible);
                    console.log('visibilityDependsOn', input.visibilityDependsOn);
                    console.log('visibilityFunction', input.visibilityFunction);
                }

                if (input.advancedSettings == null || !input.advancedSettings.excludeFromResponse) {

                    const value = CONTROL_FUNCTIONS[input.type].getValue(this.form, input, formFlattenResponse);

                    if (input.isVisible || input.forceIncludeInResponse) {

                        if (group.isHide) {
                            // Forçando a validação para true porque o grupo esta oculto
                            response.isValid = response.isValid && true;
                        }
                        else if (input.isDisabled) {
                            // Forçando a validação para true porque o campo esta desabilitado
                            response.isValid = response.isValid && true; // this.manager.manuallyValidate(input, value);
                        }
                        else if (input.type === SmzControlType.TEXT_BUTTON) {
                            const textButtonInput = input as SmzTextButtonControl;
                            response.isValid = response.isValid && input._inputFormControl.valid && textButtonInput.isButtonValid;
                        }
                        else if (input.type === SmzControlType.CHECKBOX) {
                            response.isValid = response.isValid && value[input.propertyName] != null;
                        }
                        else if (!input.isDisabled) {
                            // Refletindo a validação do angular na resposta
                            response.isValid = response.isValid && input._inputFormControl.valid;
                        }

                        let applied = false;

                        if (value != null && this.config.behaviors?.nestedResponseKeySeparator != null) {

                            const keys = Object.keys(value);
                            if (keys?.length > 0) {

                                if (keys[0].includes(this.config.behaviors.nestedResponseKeySeparator)) {
                                    const valueOfKey = Reflect.get(value, keys[0]);
                                    const objectValue = createObjectFromString(keys[0], valueOfKey, this.config.behaviors.nestedResponseKeySeparator, this.config.isDebug);

                                    if (this.config.isDebug) {
                                        console.log(`Splitting response by separator. Any inputs with name containing ${this.config.behaviors.nestedResponseKeySeparator} will be added as an object into the response data`, objectValue);
                                    }

                                    response.data = deepMerge(response.data, objectValue);

                                    applied = true;
                                }
                            }
                        }

                        if (!applied) {

                            if (this.config.isDebug) {
                                console.log('merging value into response data', value);
                            }

                            // response.data = mergeClone(response.data, value);
                            response.data = { ...response.data, ...value };
                        }

                        if (this.config.isDebug) {
                            console.log('>> response.data', response.data);
                        }

                    }
                }

            };
        };

        // console.log('response.isValid', response.isValid);
        this.isValid = response.isValid;

        // console.log('Final isValid', this.isValid);

        this.cachedResponse = response;

        return this.cachedResponse;

    }

    /** Atualiza os valores dos inputs com seus dados default */
    public updateFormValues(updateValue = true): void {

        for (const group of this.config.groups) {
            for (const input of group.children) {
                const control = this.form.controls[input.propertyName];

                if (input.isDisabled) {
                    control.disable();
                }
                else {
                    control.enable();
                }

                if (updateValue) {
                    CONTROL_FUNCTIONS[input.type].applyDefaultValue(control, input);
                };
            };
        };

        this.form.markAsPristine();
        this.cdf.markForCheck();
    }

    public updateInputValue(property: string, newValue: any): void {

        var modified = false;

        this.config.groups.forEach(group => {
            group.children.forEach((input, index) => {
                if (input.propertyName === property) {
                    input.defaultValue = newValue;
                    const control = this.form.controls[input.propertyName];
                    CONTROL_FUNCTIONS[input.type].applyDefaultValue(control, input);
                    modified = true;
                }
            })
        });

        if (modified) {
            this.form.markAsPristine();
            this.cdf.markForCheck();
            this.getData();
        }
    }

    public updateInputConfig(property: string, overrides: Partial<SmzControlTypes>): void {

        var modified = false;

        this.config.groups.forEach(group => {
            group.children.forEach((input, index) => {
                if (input.propertyName === property) {
                    group.children[index] = { ...input, ...(overrides as any) };
                    modified = true;
                }
            })
        });

        if (modified) {
            this.updateFormValues(false);
            this.getData();
        }
    }

    public resetState(): void {

        const data = this.getData().data;
        this.originalState = JSON.stringify(data).replace(/['"]+/g, '');

        this.previousState = this.originalState;
        this.hasChangesFromInitialState = false;

        if (this.config.isDebug) {
            console.groupCollapsed('resetState()');
            console.log('data', data);
            console.log('originalState', this.originalState);
            console.log('previousState', this.previousState);
            console.log('hasChanges', this.hasChangesFromInitialState);
            console.groupEnd();
        }
    }

    public resetValidation(): void {
        this.isValid = false;
        this.hasChangesFromInitialState = false;
    }

    public updateState(): void {

        const current = this.convertDataToString(this.cachedResponse.data);

        // originalState está null aqui
        if (this.originalState === '') {
            this.originalState = current;
            this.previousState = current;
        }

        this.hasChangesFromInitialState = this.originalState !== current;
        this.hasChangesFromLastKnownState = this.previousState !== current;

        if (this.config.isDebug) {
            console.groupCollapsed('UpdateHasChanges');
            console.log('response', this.cachedResponse);
            console.log('original', this.originalState);
            console.log('current', current);
            console.log('hasChangesFromInitialState', this.hasChangesFromInitialState);
            console.log('hasChangesFromLastKnownState', this.hasChangesFromLastKnownState);
            console.groupEnd();
        }

        this.previousState = current;
        this.cachedResponse.hasUnsavedChanges = this.hasChangesFromInitialState;
    }

    private convertDataToString(data: any): string {
        return JSON.stringify(data).replace(/['"]+/g, '')
    }
}