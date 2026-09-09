/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiAuthenticationLoginBuilder } from './authentication-login-builder';
import { SmzUiBuilder } from './ui-builder';
import { AuthenticationEndpointsRoutes } from '../../modules/rbk-utils/auth/authentication-endpoints.routes';

export class SmzUiAuthenticationBuilder extends SmzBuilderUtilities<SmzUiAuthenticationBuilder> {
  protected override that = this;
  constructor(private _builder: SmzUiBuilder) {
    super();
  }

  public setEndpointRoute(key: keyof AuthenticationEndpointsRoutes, route: string): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.endpointsRoutes[key] = route;
    return this.that;
  }

  public setLocalStoragePrefix(prefix: string): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.localStoragePrefix = prefix;
    return this.that;
  }

  public setAuthenticatedRoot(path: string): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.authenticatedRoot = path;
    return this.that;
  }

  public setNonAuthenticatedRoot(path: string): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.nonAuthenticatedRoot = path;
    this._builder._state.rbkUtils.authentication.login.route = path;
    this._builder._state.rbkUtils.authentication.login.page.useSmzLoginModule = false;
    return this.that;
  }

  /**
   * After a successful remote login, navigate back to the route the auth guard intercepted
   * (including query parameters) instead of always using `authenticatedRoot`.
   * `authenticatedRoot` remains the fallback when no attempted route was stored.
   */
  public returnToAttemptedRoute(): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.returnToAttemptedRoute = true;
    return this.that;
  }

  public mapAccessTokenData(from: string, to: string, type: 'array' | 'string' | 'boolean'): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.accessTokenClaims.push({ claimName: from, propertyName: to, type });
    return this.that;
  }

  public setTokenResponse(token: string, refreshToken: string): SmzUiAuthenticationBuilder {
    this._builder._state.rbkUtils.authentication.login.responsePropertyName = token;
    this._builder._state.rbkUtils.authentication.refreshToken.responsePropertyName = refreshToken;
    return this.that;
  }

  public login(): SmzUiAuthenticationLoginBuilder {
    return new SmzUiAuthenticationLoginBuilder(this, this._builder._state);
  }

  public setTenantDisplayName(name: string): SmzUiAuthenticationBuilder {
    this._builder._state.locale.authorization.tenant.displayName = name;
    return this.that;
  }

  public get builder(): SmzUiBuilder {
    return this._builder;
  }
}
