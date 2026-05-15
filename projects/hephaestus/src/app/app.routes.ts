import { Routes } from '@angular/router';
import { RbkAuthGuard, RbkDatabaseStateGuard, UI_DEFINITIONS_STATE_NAME } from '@ngx-smz/core';
import { ErrorsRoutes } from '@ngx-smz/layout';
import { HOME_PATH } from '../routes';
import { SsoRoutes } from './ui/features/login-sso/sso.routes';
import { HomePageComponent } from './ui/features/home/home-page.component';
import { PLANTS_STATE_NAME } from './ui/features/home/state/plants/plants.state';

export const routes: Routes = [
  ...SsoRoutes, // SSO Customization
  ...ErrorsRoutes, // Error Page, Access Page, Not Found Page
  {
    path: '',
    canActivate: [RbkAuthGuard],
    children: [
      {
        path: '',
        canActivate: [RbkDatabaseStateGuard],
        data: {
          smzUiRoot: true,
          requiredStates: [UI_DEFINITIONS_STATE_NAME]
        },
        children: [
          {
            path: HOME_PATH,
            component: HomePageComponent,
            canActivate: [RbkDatabaseStateGuard],
            data: {
              layout: { mode: 'full', contentPadding: '2em' },
              smzUiRoot: true,
              requiredStates: [PLANTS_STATE_NAME]
            }
          },

          { path: '', redirectTo: HOME_PATH, pathMatch: 'full' },
        ]
      }
    ],
  },
];