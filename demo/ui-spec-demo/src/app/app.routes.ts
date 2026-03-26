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
    ],
  },
];
