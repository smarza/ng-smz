/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
export interface SmzAdvancedInjectable
{
    component: any;
    inputs: SmzAdvancedInjectableInput[];
    outputs?: SmzAdvancedInjectableOutput[];
}

export interface SmzAdvancedInjectableInput
{
    input: string;
    dataPath: string;
    value: any;
    injectData: boolean;
    injectState: boolean;
}

export interface SmzAdvancedInjectableOutput
{
    output: string;
    callback?: (data: any) => void;
}