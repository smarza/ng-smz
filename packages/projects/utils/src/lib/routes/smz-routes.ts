import { GlobalInjector } from '../initialization/global-injector';

export class SmzRouteBuilder {
  private isAnonymous = false;

  constructor(private path: string, private component: any) {
  }

  public isRoot(): SmzRouteBuilder {
    GlobalInjector.config.routes.rootRoute.redirectTo = this.path;
    GlobalInjector.config.routes.authenticatedRoutePath = this.path;
    return this;
  }

  public isLogin(): SmzRouteBuilder {
    GlobalInjector.config.routes.loginRoutePath = this.path;
    return this.allowAnonymous();
  }

  public allowAnonymous(): SmzRouteBuilder {
    this.isAnonymous = true;
    return this;
  }

  public execute(): SmzRouteBuilder {
    if (this.isAnonymous) {
      GlobalInjector.config.routes.anonymousRoute.children?.push({ path: this.path, component: this.component });
    }
    else {
      GlobalInjector.config.routes.authenticatedRoute.children?.push({ path: this.path, component: this.component });
    }

    return this;
  }

}