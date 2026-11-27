import { Routes } from '@angular/router';
import { RbkAuthGuard } from '@ngx-smz/core';
import { DemosLayoutComponent } from './layout/demos-layout.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: DemosLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      {
        path: 'chart',
        loadComponent: () =>
          import('./pages/demos/chart/chart-demo.component').then((m) => m.ChartDemoComponent),
      },
      {
        path: 'forms',
        loadComponent: () =>
          import('./pages/demos/forms/forms-demo.component').then((m) => m.FormsDemoComponent),
      },
      {
        path: 'table',
        loadComponent: () =>
          import('./pages/demos/table/table-demo.component').then((m) => m.TableDemoComponent),
      },
      {
        path: 'comments',
        loadComponent: () =>
          import('./pages/demos/comments/comments-demo.component').then((m) => m.CommentsDemoComponent),
      },
      {
        path: 'dialogs',
        loadComponent: () =>
          import('./pages/demos/dialog/dialog-demo.component').then((m) => m.DialogDemoComponent),
      },
      {
        path: 'tree',
        loadComponent: () =>
          import('./pages/demos/tree/tree-demo.component').then((m) => m.TreeDemoComponent),
      },
      {
        path: 'cards',
        loadComponent: () =>
          import('./pages/demos/cards/cards-demo.component').then((m) => m.CardsDemoComponent),
      },
      {
        path: 'toast',
        loadComponent: () =>
          import('./pages/demos/toast/toast-demo.component').then((m) => m.ToastDemoComponent),
      },
      {
        path: 'tooltip',
        loadComponent: () =>
          import('./pages/demos/tooltip/tooltip-demo.component').then((m) => m.TooltipDemoComponent),
      },
      {
        path: 'appearance',
        loadComponent: () =>
          import('./pages/demos/appearance/appearance-demo.component').then((m) => m.AppearanceDemoComponent),
      },
      {
        path: 'timeline',
        loadComponent: () =>
          import('./pages/demos/timeline/timeline-demo.component').then((m) => m.TimelineDemoComponent),
      },
      {
        path: 'faqs',
        loadComponent: () =>
          import('./pages/demos/faqs/faqs-demo.component').then((m) => m.FaqsDemoComponent),
        data: {
          faqs: {
            enabled: true,
            tag: 'demo',
          },
        },
      },
      {
        path: 'ui-kit',
        loadComponent: () =>
          import('./pages/demos/ui-kit/ui-kit-demo.component').then((m) => m.UiKitDemoComponent),
      },
      {
        path: 'ui-kit-extras',
        loadComponent: () =>
          import('./pages/demos/ui-kit/ui-kit-extras-demo.component').then((m) => m.UiKitExtrasDemoComponent),
      },
      {
        path: 'design-system/gallery',
        loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES),
      },
      {
        path: 'gauge',
        loadComponent: () =>
          import('./pages/demos/gauge/gauge-demo.component').then((m) => m.GaugeDemoComponent),
      },
      {
        path: 'multi-tables',
        loadComponent: () =>
          import('./pages/demos/multi-tables/multi-tables-demo.component').then((m) => m.MultiTablesDemoComponent),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./pages/demos/notifications/notifications-demo.component').then(
            (m) => m.NotificationsDemoComponent,
          ),
      },
      {
        path: 'document',
        loadComponent: () =>
          import('./pages/demos/document/document-demo.component').then((m) => m.DocumentDemoComponent),
      },
      {
        path: 'login-return',
        loadComponent: () =>
          import('./pages/demos/login-return/login-return-hub.component').then(
            (m) => m.LoginReturnHubComponent,
          ),
      },
      {
        path: 'login-return/login',
        loadComponent: () =>
          import('./pages/demos/login-return/login-return-login.component').then(
            (m) => m.LoginReturnLoginComponent,
          ),
      },
      {
        path: 'login-return/target',
        canActivate: [RbkAuthGuard],
        loadComponent: () =>
          import('./pages/demos/login-return/login-return-target.component').then(
            (m) => m.LoginReturnTargetComponent,
          ),
      },
    ],
  },
];
