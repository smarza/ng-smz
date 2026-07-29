import { buildServerApiUrl } from '../http/build-server-api-url';

export interface AuthenticationEndpointsRoutes {
  login: string;
  refreshToken: string;
  resetPassword: string;
  redefinePassword: string;
  resendConfirmation: string;
  confirmEmail: string;
  switchTenant: string;
  changePassword: string;
  register: string;
  createUser: string;
  deleteUser: string;
  deactivateUser: string;
  activateUser: string;
}

export const DEFAULT_AUTHENTICATION_ENDPOINTS_ROUTES: AuthenticationEndpointsRoutes = {
  login: 'api/authentication/login',
  refreshToken: 'api/authentication/refresh-token',
  resetPassword: 'api/authentication/reset-password',
  redefinePassword: 'api/authentication/redefine-password',
  resendConfirmation: 'api/authentication/resend-confirmation',
  confirmEmail: 'api/authentication/confirm-email',
  switchTenant: 'api/authentication/switch-tenant',
  changePassword: 'api/authentication/change-password',
  register: 'api/authentication/user/register',
  createUser: 'api/authentication/user/create',
  deleteUser: 'api/authentication/user/delete',
  deactivateUser: 'api/authentication/user/deactivate',
  activateUser: 'api/authentication/user/activate',
};

const DEFAULT_AUTHENTICATION_BASE_PATH = 'authentication';

export function buildAuthenticationEndpointsRoutes(basePath: string = DEFAULT_AUTHENTICATION_BASE_PATH): AuthenticationEndpointsRoutes {
  const routes = { ...DEFAULT_AUTHENTICATION_ENDPOINTS_ROUTES };
  const prefix = `api/${DEFAULT_AUTHENTICATION_BASE_PATH}`;
  const replacement = `api/${basePath}`;

  return (Object.keys(routes) as (keyof AuthenticationEndpointsRoutes)[]).reduce(
    (result, key) => {
      result[key] = routes[key].replace(prefix, replacement);

      return result;
    },
    {} as AuthenticationEndpointsRoutes,
  );
}

/** @deprecated Use {@link buildServerApiUrl} from `@ngx-smz/core`. */
export function buildAuthenticationUrl(serverUrl: string, route: string): string {
  return buildServerApiUrl(serverUrl, route);
}
