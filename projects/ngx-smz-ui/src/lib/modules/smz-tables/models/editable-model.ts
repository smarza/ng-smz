/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { isSimpleNamedEntity } from '../../../common/utils/utils';
import { UntypedFormGroup } from '@angular/forms';

export interface EditableRowContext {
    transactionId: string;
    rowId: string;
    original: any;
    editing: any;
    hasChanged: boolean;
    isLoading: boolean;
    hasErrors: boolean;
    errors: string[];
    form: UntypedFormGroup;
 }

export interface EditableChanges<T>
{
    [key: string]: EditableChangeTrack<T>
}

export interface EditableChangeTrack<T>
{
    id: string;
    before: EditableChangesData<T>,
    after: EditableChangesData<T>
}

export interface EditableChangesData<T>
{
    data: T;
    propertyData: any;
    value: string | number | boolean | Date;
}

export interface EditableSaveEvent
{
    key: string;
    data: any;
}

export function flattenMapResults(data: any, changes: EditableChanges<any>) {

  // console.log('defaultMapResults');
  // console.log('data', data);
  // console.log('change', change);

  const result = {};

  const after = data;

  for (const key of Object.keys(after)) {

    const isSimpleNamed = isSimpleNamedEntity(after[key]);

    if (isSimpleNamed) {
      result[`${key}Id`] = after[key].id;
    }
    else {
      result[key] = after[key];
    }

  }

  return { id: data.id, ...result };
}