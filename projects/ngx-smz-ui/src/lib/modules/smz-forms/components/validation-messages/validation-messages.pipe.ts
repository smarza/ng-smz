/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-useless-escape, max-len, @typescript-eslint/no-useless-constructor */
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { ValidationErrors } from '@angular/forms';
import { ValidationMessage } from '../../models/advanced';

@Pipe({
  name: 'validationMessages',
  pure: false,
  standalone: false
})

@Injectable()
export class ValidationMessagesPipe implements PipeTransform {
  constructor() {

  }
  public transform(errors: ValidationErrors, messages: ValidationMessage[]): string[] {
    if (errors == null) return [];

    const result: string[] = [];

    for (const error of Object.keys(errors)) {
      const match = messages.find(x => x.type === error);

      if (match != null) {
        result.push(match.message);
      }
      else {
        result.push(`Erro desconhecido: ${error}`);
      }
    }

    return result;
  }
}
