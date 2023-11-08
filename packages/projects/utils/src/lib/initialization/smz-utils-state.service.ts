import { Injectable, inject } from '@angular/core';
import { SmzRouteBuilder } from '../routes/smz-routes';
import { SMZ_LOGIN_PAGE, SmzLoginPageComponent } from '../login-page/smz-login-page.component';
import { PermissionsService } from '../auth/services/permissions/permissions.service';

@Injectable({
  providedIn: 'root'
})
export class SmzUtilsStateService {

  constructor() {

    // Mover para o builder de configuração
    new SmzRouteBuilder(SMZ_LOGIN_PAGE, SmzLoginPageComponent)
      .allowAnonymous()
      .execute();

    inject(PermissionsService)
      .setAuthenticatedRoot('home')
      .setnonAuthenticatedRoot(SMZ_LOGIN_PAGE);

  }


}
