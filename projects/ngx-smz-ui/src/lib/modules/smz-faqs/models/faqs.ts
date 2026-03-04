/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Store } from '@ngxs/store';

export interface FaqsRouterConfig {
    enabled: boolean;
    tag: string;
}

export interface FaqDetails {
    id: string;
    question: string;
    answer: string;
}


export interface FaqUpdate {
    id: string;
    tag: string;
    question: string;
    answer: string;
}

export interface FaqCreation {
    tag: string;
    question: string;
    answer: string;
}

export interface DbData<T>
{
    items: T;
    lastUpdated: Date | null;
}