import { Router } from '@angular/router';
import { GlobalInjector } from './global-injector';
import { smzAuthGuard } from '../auth/guards/smz-auth.guard';

export function runRoutesInitialization(router: Router) {
  const config = GlobalInjector.config;

  config.routes.authenticatedRoute.canActivate?.push(smzAuthGuard);

  const newRoutes = [];

  newRoutes.push(config.routes.rootRoute);
  newRoutes.push(config.routes.anonymousRoute);
  newRoutes.push(config.routes.authenticatedRoute);

  if (newRoutes.length > 0) {
    router.resetConfig([...newRoutes]);
  }
}