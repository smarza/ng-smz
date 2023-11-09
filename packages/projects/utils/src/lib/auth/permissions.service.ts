import { Injectable, inject } from '@angular/core';
import { UserTokenService } from './user-token.service';
import { SmzRouteService } from '../routes/smz-route.service';
import { LoggerService } from '../logger/logger.service';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {
  private readonly smzRouteService = inject(SmzRouteService);
  private readonly logger = inject(LoggerService);

  public canActivate(currentUser: UserTokenService): boolean {

    if (!currentUser.isAuthenticated) {

      try {
        this.logger.info('User not authenticated, trying to login from localstorage...');
        currentUser.retrieveLocalUserToken();
      }
      catch (ex) {
        this.logger.warn('Error while trying to authenticate the user: ', ex);
      }

    }

    if (currentUser.isAuthenticated) {

      const hasAccess = true;

      if (hasAccess) {
        // Valida acesso caso o usuário tenha as Claims requeridas na rota
        return true;
      }
      else {
        // Usuário sem permissão de acesso a rota
        // Navegar para a rota authenticada
        this.smzRouteService.navigateToAuthenticatedRoot();
        return false;
      }

    }

    // Navegar para a rota não authenticada
    this.smzRouteService.navigateToLogin();

    return false;
  }

}
