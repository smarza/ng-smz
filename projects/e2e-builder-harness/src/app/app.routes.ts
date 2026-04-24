import { Routes } from '@angular/router';
import { HarnessFormBuilderContractsPageComponent } from './harness-forms/harness-form-builder-contracts-page.component';
import { HarnessFormGroupBuilderContractsPageComponent } from './harness-forms/harness-form-group-builder-contracts-page.component';
import { HarnessFormInputBuilderContractsPageComponent } from './harness-forms/harness-form-input-builder-contracts-page.component';
import { HarnessFormsPageComponent } from './harness-forms/harness-forms-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'harness/forms/text',
  },
  {
    path: 'harness/form-builder-contracts',
    component: HarnessFormBuilderContractsPageComponent,
  },
  {
    path: 'harness/form-group-builder-contracts',
    component: HarnessFormGroupBuilderContractsPageComponent,
  },
  {
    path: 'harness/form-input-builder-contracts',
    component: HarnessFormInputBuilderContractsPageComponent,
  },
  {
    path: 'harness/forms/:caseId',
    component: HarnessFormsPageComponent,
  },
];
