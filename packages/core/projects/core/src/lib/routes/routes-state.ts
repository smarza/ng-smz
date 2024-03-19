import { Route } from '@angular/router';

export interface SmzRoutesState {
  rootRoute: Route;
  anonymousRoute: Route;
  authenticatedRoute: Route;
  authenticatedRoutePath: string;
  loginRoutePath: string;

}