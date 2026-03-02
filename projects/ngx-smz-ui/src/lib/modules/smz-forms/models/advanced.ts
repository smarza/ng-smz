import { AsyncValidator, ValidatorFn } from '@angular/forms';

export interface ValidationMessage
{
    type: string;
    message: string;
}


export interface SmzFormsAdvancedSettings
{
    validators?: ValidatorFn[];
    validationMessages?: Array<ValidationMessage>;
    asyncValidators?: AsyncValidator[];
    excludeFromResponse?: boolean;
    propagationCallback?: (value: any) => void;
    isPropagating?: boolean;

    // Override the response format for the input.
    // This is used to control the format of the response for the input.
    // The default is to use the flattenResponse configuration of the form.
    // The possible values are:
    // - 'AppendIdSuffix': Append the id suffix to the property name.
    // - 'IdOnly': Return only the id of the item.
    // - 'Raw': Return the raw value of the item.
    overrideResponseFormat?: 'AppendIdSuffix' | 'IdOnly' | 'Raw';
}