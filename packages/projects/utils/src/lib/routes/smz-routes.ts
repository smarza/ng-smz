import { Route, Routes } from '@angular/router';
import { smzAuthGuard } from '../auth/guards/smz-auth.guard';

const rootRoute: Route = { path: '', redirectTo: '/', pathMatch: 'full' };

const anonymousRoute: Route = {
  path: '',
  canActivate: [],
  children: [],
};

const authenticatedRoute: Route = {
  path: '',
  canActivate: [smzAuthGuard],
  children: [],
};

export const smzRoutes: Routes = [
  rootRoute,
  anonymousRoute,
  authenticatedRoute
];

export class SmzRouteBuilder {
  private isAnonymous = false;

  constructor(private path: string, private component: any) {

  }

  public isRoot(): SmzRouteBuilder {
    rootRoute.redirectTo = this.path;
    return this;
  }

  public allowAnonymous(): SmzRouteBuilder {
    this.isAnonymous = true;
    return this;
  }

  public execute(): SmzRouteBuilder {
    if (this.isAnonymous) {
      anonymousRoute?.children?.push({ path: this.path, component: this.component });
    }
    else {
      authenticatedRoute?.children?.push({ path: this.path, component: this.component });
    }
    return this;
  }

}
