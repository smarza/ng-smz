import { AuthenticationState, AuthenticationStateModel } from './authentication.state';
import { Selector, Store, createSelector } from '@ngxs/store';
import { AppStateModel } from '../../app.state';
import { BaseUserData } from '../../../modules/smz-access/models/base-user-data';
import { GlobalInjector } from '../../../common/services/global-injector';

export class AuthenticationSelectors {
    @Selector([AuthenticationState])
  public static accessToken(state: AuthenticationStateModel<BaseUserData>): string | null {
    return state.accessToken;
  }

    @Selector([AuthenticationState])
    public static refreshToken(state: AuthenticationStateModel<BaseUserData>): string | null {
      return state.refreshToken;
    }

    @Selector([AuthenticationState])
    public static isAuthenticated(state: AuthenticationStateModel<BaseUserData>): boolean {
      return !!state.accessToken;
    }

    @Selector([AuthenticationState])
    public static userdata(state: AuthenticationStateModel<BaseUserData>): BaseUserData {
      return state.userdata;
    }

    @Selector([AuthenticationState])
    public static userdataPicture(state: AuthenticationStateModel<BaseUserData>): string {
      return state.userdata.picture;
    }

    @Selector([AuthenticationState])
    public static username(state: AuthenticationStateModel<BaseUserData>): string {
      return state.userdata?.username ?? 'anonymous';
    }

    @Selector([AuthenticationState])
    public static isSuperuserLogged(state: AuthenticationStateModel<BaseUserData>): boolean {
      return state.userdata?.tenant === '';
    }

  // Retorna True se o usuário possuir todas as claims de acesso no token
  @Selector([AuthenticationState])
    public static hasGroupOfClaimAccess(claims: string[]): (state: AppStateModel) => boolean {
      return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
        const userdata = state.global.authentication.userdata as BaseUserData | null;
        if (userdata == null || userdata.roles == null) {
          return false;
        }
        const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
        if (validationSelectors?.hasGroupOfClaimAccess) {
          const store: Store = GlobalInjector.instance.get(Store);
          // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- config-driven selector
          return store.selectSnapshot(validationSelectors.hasGroupOfClaimAccess(claims)) as boolean;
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

  // Retorna True se o usuário possuir pelo menos uma das claims de acesso no token
  @Selector([AuthenticationState])
  public static hasAnyOfClaimAccess(claims: string[]): (state: AppStateModel) => boolean {
    return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
      const userdata = state.global.authentication.userdata as BaseUserData | null;
      if (userdata == null || userdata.roles == null) {
        return false;
      }
      const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
      if (validationSelectors?.hasAnyOfClaimAccess) {
        const store: Store = GlobalInjector.instance.get(Store);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- config-driven selector
        return store.selectSnapshot(validationSelectors.hasAnyOfClaimAccess(claims)) as boolean;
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

  // Retorna True se o usuário possuir a claim de acesso no token
  @Selector([AuthenticationState])
  public static hasClaimAccess(claim: string): (state: AppStateModel) => boolean {
    return createSelector([AuthenticationState], (state: AppStateModel): boolean => {
      const userdata = state.global.authentication.userdata as BaseUserData | null;
      if (userdata == null || userdata.roles == null) {
        return false;
      }
      const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
      if (validationSelectors?.hasClaimAccess) {
        const store: Store = GlobalInjector.instance.get(Store);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- config-driven selector
        return store.selectSnapshot(validationSelectors.hasClaimAccess(claim)) as boolean;
      }
      return userdata.roles.includes(claim);
    }) as (state: AppStateModel) => boolean;
  }
}