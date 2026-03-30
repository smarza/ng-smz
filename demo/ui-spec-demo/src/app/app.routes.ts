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
        path: 'registry-http',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-http-demo.component').then(
            (m) => m.RegistryHttpDemoComponent,
          ),
      },
      {
        path: 'registry-router',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-router-demo.component').then(
            (m) => m.RegistryRouterDemoComponent,
          ),
      },
      {
        path: 'registry-dispatch',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-dispatch-demo.component').then(
            (m) => m.RegistryDispatchDemoComponent,
          ),
      },
      {
        path: 'registry-export',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-export-demo.component').then(
            (m) => m.RegistryExportDemoComponent,
          ),
      },
      {
        path: 'registry-set-state',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-set-state-demo.component').then(
            (m) => m.RegistrySetStateDemoComponent,
          ),
      },
      {
        path: 'registry-validate-form',
        loadComponent: () =>
          import('./pages/demos/registry-handler-demos/registry-validate-form-demo.component').then(
            (m) => m.RegistryValidateFormDemoComponent,
          ),
      },
      {
        path: 'protocol-forms',
        loadComponent: () =>
          import('./pages/demos/protocol-forms-demo/protocol-forms-demo.component').then(
            (m) => m.ProtocolFormsDemoComponent,
          ),
      },
      {
        path: 'manual-spec-json',
        loadComponent: () =>
          import('./pages/demos/manual-spec-demo/manual-spec-demo.component').then(
            (m) => m.ManualSpecDemoComponent,
          ),
      },
    ],
  },
];
