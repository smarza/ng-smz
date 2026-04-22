import { Routes } from '@angular/router';
import { HarnessFormsPageComponent } from './harness-forms/harness-forms-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'harness/forms/text',
  },
  {
    path: 'harness/forms/:caseId',
    component: HarnessFormsPageComponent,
  },
];
