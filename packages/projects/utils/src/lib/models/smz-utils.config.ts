import { HttpBehaviorParameters } from '../http/base-api.service';
import { AuthenticationConfig } from '../models/authentication-config';
import { HttpBehaviors } from '../models/http-behaviors';
import { SmzRoutesState } from '../routes/routes-state';

export class NgSmzUtilsConfig {
    public debugMode: boolean = false;
    public routes!: SmzRoutesState;
    public httpBehaviors: HttpBehaviors = new HttpBehaviors();
    public authentication!: AuthenticationConfig;
    constructor(private environment: any) {

      this.authentication = new AuthenticationConfig(environment);

        this.debugMode = false;

        this.routes = {
          rootRoute: { path: '', redirectTo: '', pathMatch: 'full' },
          anonymousRoute: { path: '', canActivate: [], children: [] },
          authenticatedRoute: { path: '', canActivate: [], children: [] },
          authenticatedRoutePath: '',
          loginRoutePath: ''
        };

    }

}
