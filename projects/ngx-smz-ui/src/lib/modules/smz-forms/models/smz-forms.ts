/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, @typescript-eslint/no-unused-vars, max-len */
import { ComponentData } from '../../../common/modules/inject-content/models/injectable.model';
import { SmzFormsBehaviorsConfig, SmzFormsBehaviorsFunctions as SmzFormCustomFunctions } from './behaviors';
import { SmzControlTypes } from './control-types';
import { SmzTemplate } from '../../../common/models/templates';
import { UntypedFormGroup } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

export interface SmzForm<T>
{
    context?: SmzFormContext<T>;
    isDebug?: boolean;
    formId?: string;
    /** If set, root `<form>` of `smz-form-group` gets `data-testid` with this value. */
    formTestId?: string;
    behaviors?: SmzFormsBehaviorsConfig;
    functions?: SmzFormCustomFunctions<T>;
    groups: SmzFormGroup[];
    entryComponents?: ComponentData[];
    template?: SmzTemplate;

}

export interface SmzFormContext<T> {
    applyGlobalStyles: boolean;
    form: UntypedFormGroup;
    cdf: ChangeDetectorRef;
    data: () => SmzFormsResponse<T>;
    valid: () => boolean;
}

export interface SmzFormGroup
{
    readonly key?: string;
    readonly name: string;
    isHide?: boolean;
    showName: boolean;
    template?: SmzTemplate;
    children: SmzControlTypes[];
    inputStyleClass?: string;
    styleClass?: string;
}

export interface SmzFormsResponse<T>
{
    data: T;
    isValid: boolean;
    hasUnsavedChanges: boolean;
    validationMessagesByField?: Record<string, string[]>;
}