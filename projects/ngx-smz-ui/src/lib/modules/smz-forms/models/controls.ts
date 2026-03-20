/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len */
import { SmzControlType } from './control-types';
import { AbstractControl } from '@angular/forms';
import { SmzFormsAdvancedSettings } from './advanced';
import { SmzTemplate } from '../../../common/models/templates';
import { WritableSignal } from '@angular/core';
import { LabelTooltip } from './label-tooltip';
import { LabelPopover } from './label-popover';

export interface SmzFormsBaseControl
{
    readonly propertyName?: string;
    readonly type?: SmzControlType;
    advancedSettings?: SmzFormsAdvancedSettings;
    template?: SmzTemplate;
    isVisible?: boolean;
    isDisabled?: boolean;
    name?: string;
    validatorsPreset?: SmzFormsValidatorsPreset;
    visibilityDependsOn?: { propertyName: string, reversed: boolean, formId?: string, condition?: any, conditions?: any[] };
    visibilityFunction?: (formValues: any) => boolean;
    warningFunction?: (formValues: any) => string | null;
    warning?: WritableSignal<LabelTooltip | null>;
    tooltip?: WritableSignal<LabelTooltip | null>;
    popover?: WritableSignal<LabelPopover | null>;
    dataDependency?: { propertyName: string, condition: 'some' | 'none', matchValues: any[], callback: (control: SmzFormsBaseControl) => void }[]
    _inputFormControl?: AbstractControl;
    styleClass?: string;
    hideLabel?: boolean;
    forceIncludeInResponse?: boolean;
}

export interface SmzFormsValidatorsPreset
{
    isRequired?: boolean;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
}