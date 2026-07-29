import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { ClaimDetails } from '../models/claim-details';
import { RolesDetails } from '../models/roles-details';
import { UserDetails } from '../models/user-details';
import { TenantDetails } from '../models/tenant-details';
import { CreateClaim } from '../models/create-claim';
import { UpdateClaim } from '../models/update-claim';
import { ProtectClaim } from '../models/protect-claim';
import { UnprotectClaim } from '../models/unprotect-claim';
import { CreateRole } from '../models/create-role';
import { RenameRole } from '../models/rename-role';
import { UpdateRoleClaims } from '../models/update-role-claims';
import { ReplaceUserRoles } from '../models/replace-user-roles';
import { AddClaimsOverride } from '../models/add-claims-override';
import { RemoveClaimsOverride } from '../models/remove-claims-override';
import { CreateTenant } from '../models/create-tenant';
import { UpdateTenant } from '../models/update-tenant';
import { BaseApiService } from '../../rbk-utils/http/base-api.service';
import { buildServerApiUrl } from '../../rbk-utils/http/build-server-api-url';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzEnvironment } from '../../../config/config';


@Injectable({ providedIn: 'root' })
export class AuthorizationService extends BaseApiService {
  private readonly environment = inject(SmzEnvironment);

  constructor(private http: HttpClient) {
    super();
  }

  private buildUrl(route: string): string {
    return buildServerApiUrl(this.environment.serverUrl, route);
  }

  public getAllClaims(): Observable<ClaimDetails[]> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.getAllClaims;

    return this.http.get<ClaimDetails[]>(this.buildUrl(route), this.generateDefaultHeaders({}));
  }

  public createClaim(data: CreateClaim): Observable<ClaimDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.createClaim;

    return this.http.post<ClaimDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public updateClaim(data: UpdateClaim): Observable<ClaimDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.updateClaim;

    return this.http.put<ClaimDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public deleteClaim(id: string): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.deleteClaim;

    return this.http.delete<void>(`${this.buildUrl(route)}/${id}`, this.generateDefaultHeaders({}));
  }

  public protectClaim(data: ProtectClaim): Observable<ClaimDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.protectClaim;

    return this.http.post<ClaimDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public unprotectClaim(data: UnprotectClaim): Observable<ClaimDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.unprotectClaim;

    return this.http.post<ClaimDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public getAllRoles(): Observable<RolesDetails[]> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.getAllRoles;

    return this.http.get<RolesDetails[]>(this.buildUrl(route), this.generateDefaultHeaders({}));
  }

  public createRole(data: CreateRole): Observable<RolesDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.createRole;

    return this.http.post<RolesDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public updateRole(data: RenameRole): Observable<RolesDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.updateRole;

    return this.http.put<RolesDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public deleteRole(id: string): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.deleteRole;

    return this.http.delete<void>(`${this.buildUrl(route)}/${id}`, this.generateDefaultHeaders({}));
  }

  public updateRoleClaims(data: UpdateRoleClaims): Observable<RolesDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.updateRoleClaims;

    return this.http.post<RolesDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public getAllUsers(): Observable<UserDetails[]> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.getAllUsers;

    return this.http.get<UserDetails[]>(this.buildUrl(route), this.generateDefaultHeaders({}));
  }

  public updateUserRoles(data: ReplaceUserRoles): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.updateUserRoles;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public addClaimsToUser(data: AddClaimsOverride): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.addClaimsToUser;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public removeClaimsFromUser(data: RemoveClaimsOverride): Observable<UserDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.removeClaimsFromUser;

    return this.http.post<UserDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public getAllTenants(): Observable<TenantDetails[]> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.getAllTenants;

    return this.http.get<TenantDetails[]>(this.buildUrl(route), this.generateDefaultHeaders({}));
  }

  public createTenant(data: CreateTenant): Observable<TenantDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.createTenant;

    return this.http.post<TenantDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public updateTenant(data: UpdateTenant): Observable<TenantDetails> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.updateTenant;

    return this.http.put<TenantDetails>(this.buildUrl(route), data, this.generateDefaultHeaders({}));
  }

  public deleteTenant(id: string): Observable<void> {
    const route = GlobalInjector.config.rbkUtils.authorization.endpointsRoutes.deleteTenant;

    return this.http.delete<void>(`${this.buildUrl(route)}/${id}`, this.generateDefaultHeaders({}));
  }
}
