/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import {Subject} from 'rxjs';
import { replaceNgOnInit } from './replace-ng-oninit';

const stream = new Subject<any>();

export function Tunnel(): PropertyDecorator {
  return (prototype: { ngOnInit(): void }, key: string): void => {
    const tunnel = {
      emit: (obj: any) => {
        stream.next(obj);
      },
      stream$: stream.asObservable(),
    };

    replaceNgOnInit(prototype, function(): void {
      this[key] = tunnel;
    });
  };
}
