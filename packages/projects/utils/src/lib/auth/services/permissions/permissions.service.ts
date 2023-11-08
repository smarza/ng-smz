import { Injectable } from '@angular/core';
import { UserTokenService } from '../user-token/user-token.service';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {
  private _authenticatedRoot: string = '/';
  private _nonAuthenticatedRoot: string = '/';

  public setAuthenticatedRoot(path: string): PermissionsService {
    this._authenticatedRoot = path;
    return this;
  }

  public setnonAuthenticatedRoot(path: string): PermissionsService {
    this._nonAuthenticatedRoot = path;
    return this;
  }

  public canActivate(currentUser: UserTokenService): boolean {

    if (currentUser.isAuthenticated) {

      const hasAccess = true;

      if (hasAccess) {
        // Valida acesso caso o usuário tenha as Claims requeridas na rota
        return true;
      }
      else {
        // Usuário sem permissão de acesso a rota
        // Navegar para a rota authenticada
        // _authenticatedRoot
        return false;
      }

    }

    // Navegar para a rota não authenticada
    // _nonAuthenticatedRoot
    return false;
  }

}
