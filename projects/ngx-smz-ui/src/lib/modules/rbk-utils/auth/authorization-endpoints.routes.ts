export interface AuthorizationEndpointsRoutes {
  getAllClaims: string;
  createClaim: string;
  updateClaim: string;
  deleteClaim: string;
  protectClaim: string;
  unprotectClaim: string;
  getAllRoles: string;
  createRole: string;
  updateRole: string;
  deleteRole: string;
  updateRoleClaims: string;
  getAllUsers: string;
  updateUserRoles: string;
  addClaimsToUser: string;
  removeClaimsFromUser: string;
  getAllTenants: string;
  createTenant: string;
  updateTenant: string;
  deleteTenant: string;
}

export const DEFAULT_AUTHORIZATION_ENDPOINTS_ROUTES: AuthorizationEndpointsRoutes = {
  getAllClaims: 'api/authorization/claims',
  createClaim: 'api/authorization/claims',
  updateClaim: 'api/authorization/claims',
  deleteClaim: 'api/authorization/claims',
  protectClaim: 'api/authorization/claims/protect',
  unprotectClaim: 'api/authorization/claims/unprotect',
  getAllRoles: 'api/authorization/roles',
  createRole: 'api/authorization/roles',
  updateRole: 'api/authorization/roles',
  deleteRole: 'api/authorization/roles',
  updateRoleClaims: 'api/authorization/roles/update-claims',
  getAllUsers: 'api/authorization/users',
  updateUserRoles: 'api/authorization/users/set-roles',
  addClaimsToUser: 'api/authorization/users/add-claims',
  removeClaimsFromUser: 'api/authorization/users/remove-claims',
  getAllTenants: 'api/authorization/tenants',
  createTenant: 'api/authorization/tenants',
  updateTenant: 'api/authorization/tenants',
  deleteTenant: 'api/authorization/tenants',
};

const DEFAULT_AUTHORIZATION_BASE_PATH = 'authorization';

export function buildAuthorizationEndpointsRoutes(basePath: string = DEFAULT_AUTHORIZATION_BASE_PATH): AuthorizationEndpointsRoutes {
  const routes = { ...DEFAULT_AUTHORIZATION_ENDPOINTS_ROUTES };
  const prefix = `api/${DEFAULT_AUTHORIZATION_BASE_PATH}`;
  const replacement = `api/${basePath}`;

  return (Object.keys(routes) as (keyof AuthorizationEndpointsRoutes)[]).reduce(
    (result, key) => {
      result[key] = routes[key].replace(prefix, replacement);

      return result;
    },
    {} as AuthorizationEndpointsRoutes,
  );
}
