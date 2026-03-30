import { Routes } from '@angular/router';
import { DemosLayoutComponent } from './layout/demos-layout.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: DemosLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      {
        path: 'ui-spec-ui-render',
        loadComponent: () =>
          import('./pages/demos/ui-spec-ui-render/ui-spec-ui-render-demo.component').then(
            (m) => m.UiSpecUiRenderDemoComponent,
          ),
      },
      {
        path: 'demos/registry-http',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-http-demo.component').then(
            (m) => m.RegistryHttpDemoComponent,
          ),
      },
      {
        path: 'demos/registry-router',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-router-demo.component').then(
            (m) => m.RegistryRouterDemoComponent,
          ),
      },
      {
        path: 'demos/registry-dispatch',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-dispatch-demo.component').then(
            (m) => m.RegistryDispatchDemoComponent,
          ),
      },
    ],
  },
];
