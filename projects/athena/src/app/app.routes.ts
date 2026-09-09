import { RbkAuthGuard, RbkDatabaseStateGuard, UI_DEFINITIONS_STATE_NAME } from '@ngx-smz/core';
import { Routes } from '@angular/router';
import { AppLayout, ErrorsRoutes } from '@ngx-smz/layout';
import { HomePageComponent } from './ui/features/home/home-page.component';
import { HOME_PATH } from '../routes';
import { SsoRoutes } from './ui/features/login-sso/sso.routes';

export const routes: Routes = [
  ...SsoRoutes, // SSO Customization
  ...ErrorsRoutes, // Error Page, Access Page, Not Found Page
  {
    path: '',
    canActivate: [RbkAuthGuard],
    component: AppLayout,
    children: [
      {
        path: '',
        canActivate: [RbkDatabaseStateGuard],
        data: {
          smzUiRoot: true,
          requiredStates: [UI_DEFINITIONS_STATE_NAME]
        },
        children: [
          { path: HOME_PATH, component: HomePageComponent, data: { layout: { mode: 'full', contentPadding: '2em' } } },

          { path: '', redirectTo: HOME_PATH, pathMatch: 'full' },
        ]
      }
    ],
  },
];
