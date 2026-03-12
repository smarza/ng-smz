/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Selector, createSelector } from '@ngxs/store';
import { UsersStateModel, UsersState } from './users.state';
import { UserDetails } from '../../models/user-details';

export class UsersSelectors {

  @Selector([UsersState])
  public static all(state: UsersStateModel): UserDetails[] {
    return state.items;
  }

  @Selector([UsersState])
  public static activated(state: UsersStateModel): UserDetails[] {
    return state.items.filter(x => x.isActive);
  }

  @Selector([UsersState])
  public static deactivated(state: UsersStateModel): UserDetails[] {
    return state.items.filter(x => !x.isActive);
  }

  public static single(username: string) {
    return createSelector([UsersState], (state: UsersStateModel) => state.items.find(x => x.username === username));
  }

}
