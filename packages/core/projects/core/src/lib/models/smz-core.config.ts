import { HttpBehaviorParameters } from '../http/base-api.service';
import { AuthenticationConfig } from '../models/authentication-config';
import { HttpBehaviors } from '../models/http-behaviors';
import { SmzRoutesState } from '../routes/routes-state';
import { DiagnosticsConfig } from './diagnostics-config';
import { ErrorsConfig } from './errors-config';

export class NgSmzUtilsConfig {
    public debugMode: boolean = false;
    public routes!: SmzRoutesState;
    public httpBehaviors: HttpBehaviors = new HttpBehaviors();
    public authentication!: AuthenticationConfig;
    public errors: ErrorsConfig = new ErrorsConfig();
    public diagnostics: DiagnosticsConfig = new DiagnosticsConfig();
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
