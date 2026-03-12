/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Selector, createSelector } from '@ngxs/store';
import { FaqsDbState, FaqsDbStateModel } from './faqs.state';
import { DbData, FaqDetails } from '../models/faqs';
import { deepClone } from '../../rbk-utils/utils/utils';

// @dynamic
export class FaqsDbSelector {
  public static all(id: string): any {
    return createSelector([FaqsDbState], (state: FaqsDbStateModel) => {

      const match = state.data[id];

      if (match != null) {
        return deepClone(match);
      }
      else {
        return {
          items: [],
          lastUpdated: new Date()
        } as DbData<FaqDetails[]>;
      }

    });
  }

}
