import { SmzRoutesState } from '../routes/routes-state';

export class NgSmzUtilsConfig {
    public debugMode: boolean = false;
    public routes!: SmzRoutesState;

    constructor() {
        this.debugMode = false;
        this.routes = {
          rootRoute: { path: '', redirectTo: '', pathMatch: 'full' },
          anonymousRoute: { path: '', canActivate: [], children: [] },
          authenticatedRoute: { path: '', canActivate: [], children: [] },
          authenticatedRoutePath: '',
          loginRoutePath: ''
        }
    }

}
