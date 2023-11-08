import { Routes } from '@angular/router';
import { SmzRouteBuilder, smzRoutes } from '@ng-smz/utils';
import { HOME_PATH, HomePageComponent } from './home-page/home-page.component';

export const routes: Routes = smzRoutes;

new SmzRouteBuilder(HOME_PATH, HomePageComponent)
  .isRoot()
  .execute();
