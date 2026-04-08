import { Routes } from '@angular/router';
import { AccessPageComponent } from './access';
import { ErrorPageComponent } from './error';
import { NotfoundPageComponent } from './notfound';

export const ErrorsRoutes: Routes = [
  { path: 'access', data: { layout: { mode: 'none', contentPadding: '0em' } }, component: AccessPageComponent },
  { path: 'error', data: { layout: { mode: 'none', contentPadding: '0em' } }, component: ErrorPageComponent },
  { path: 'notfound', data: { layout: { mode: 'none', contentPadding: '0em' } }, component: NotfoundPageComponent }
];
