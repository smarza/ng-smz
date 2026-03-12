import { BaseUserData } from '../../../modules/smz-access/models/base-user-data';
import { AuthenticationState } from './authentication.state';
import { Selector, createSelector } from '@ngxs/store';
import { AppStateModel } from '../../app.state';

export class LegacyAuthenticationSelectors {
  @Selector([AuthenticationState])
  public static hasGroupOfClaimAccess(claims: string[]): (state: AppStateModel) => boolean {
    return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
      const userdata = state.global.authentication.userdata as BaseUserData | null;
      if (userdata == null || userdata.roles == null) {
        return false;
      }
      const roles: string[] = userdata.roles;
      for (const checkedClaim of claims) {
        if (!roles.includes(checkedClaim)) {
          return false;
        }
      }
      return true;
    }) as (state: AppStateModel) => boolean;
  }

  @Selector([AuthenticationState])
  public static hasAnyOfClaimAccess(claims: string[]): (state: AppStateModel) => boolean {
    return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
      const userdata = state.global.authentication.userdata as BaseUserData | null;
      if (userdata == null || userdata.roles == null) {
        return false;
      }
      if (claims?.length === 0) {
        return true;
      }
      const roles: string[] = userdata.roles;
      for (const checkedClaim of claims) {
        if (roles.includes(checkedClaim)) {
          return true;
        }
      }
      return false;
    }) as (state: AppStateModel) => boolean;
  }

  @Selector([AuthenticationState])
  public static hasClaimAccess(claim: string): (state: AppStateModel) => boolean {
    return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
      const userdata = state.global.authentication.userdata as BaseUserData | null;
      if (userdata == null || userdata.roles == null) {
        return false;
      }
      return userdata.roles.includes(claim);
    }) as (state: AppStateModel) => boolean;
  }
}