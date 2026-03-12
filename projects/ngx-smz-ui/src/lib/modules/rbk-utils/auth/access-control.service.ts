/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { inject, Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import { GlobalInjector } from '../../../common/services/global-injector';

@Injectable({providedIn: 'root'})
export class AccessControlService {
  private store = inject(Store);
  constructor() { }

  public hasClaim(claims: string[] | undefined): boolean {
    if (claims == null || claims.length === 0) {
      return true;
    }

    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
    return this.store.selectSnapshot(validationSelectors.hasAnyOfClaimAccess(claims));
  }

}