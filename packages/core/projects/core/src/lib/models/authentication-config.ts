import { LoginResponse } from '../auth/login-response';

export class AuthenticationConfig {

  public login!: {
      url: string;
      route: string;
      superuserRoute?: string;
      loadingBehavior: 'global' | 'local' | 'none';
      errorHandlingType: 'toast' | 'dialog' | 'none';
      responsePropertyName: string; // this is used in the login and refresh token endpoint responses
      redirectCallback?: (response: LoginResponse) => void;
      superuser: string;
      applicationTenant: string;
      showTenantSelector: boolean;
      forceLowercaseUsername?: boolean;
  };
  public refreshToken!: {
      url: string;
      loadingBehavior: 'global' | 'local' | 'none';
      errorHandlingType: 'toast' | 'dialog' | 'none';
      responsePropertyName: string; // this is used in the login and refresh token endpoint responses
      extraProperties?: { [name: string]: string };
  };
  public accessTokenClaims?: { claimName: string; propertyName: string; type: 'string' | 'array' | 'boolean' }[];
  public useWindowsAuthentication?: boolean;
  constructor(private environment: any) {

    this.login = {
      url: `${environment?.authenticationApi}/api/authentication/login`,
      route: 'login',
      errorHandlingType: 'toast',
      responsePropertyName: 'accessToken',
      loadingBehavior: 'global',
      superuser: 'superuser',
      applicationTenant: '',
      showTenantSelector: false,
    };

    this.refreshToken = {
      url: `${environment.authenticationApi}/api/authentication/refresh-token`,
      errorHandlingType: 'toast',
      responsePropertyName: 'refreshToken',
      loadingBehavior: 'global',
      extraProperties: {}
    };

    this.accessTokenClaims = [
      { claimName: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name', propertyName: 'username', type: 'string' },
    ];

  }
}