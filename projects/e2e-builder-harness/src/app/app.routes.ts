import { Routes } from '@angular/router';
import { HarnessFormConditionalTooltipBuilderContractsPageComponent } from './harness-forms/harness-form-conditional-tooltip-builder-contracts-page.component';
import { HarnessFormBuilderContractsPageComponent } from './harness-forms/harness-form-builder-contracts-page.component';
import { HarnessFormGroupBuilderContractsPageComponent } from './harness-forms/harness-form-group-builder-contracts-page.component';
import { HarnessFormInputBuilderContractsPageComponent } from './harness-forms/harness-form-input-builder-contracts-page.component';
import { HarnessFormCustomTooltipBuilderContractsPageComponent } from './harness-forms/harness-form-custom-tooltip-builder-contracts-page.component';
import { HarnessFormPopoverBuilderContractsPageComponent } from './harness-forms/harness-form-popover-builder-contracts-page.component';
import { HarnessFormTooltipHelpBuilderContractsPageComponent } from './harness-forms/harness-form-tooltip-help-builder-contracts-page.component';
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
    path: 'harness/form-tooltip-help-builder-contracts',
    component: HarnessFormTooltipHelpBuilderContractsPageComponent,
  },
  {
    path: 'harness/form-custom-tooltip-builder-contracts',
    component: HarnessFormCustomTooltipBuilderContractsPageComponent,
  },
  {
    path: 'harness/form-popover-builder-contracts',
    component: HarnessFormPopoverBuilderContractsPageComponent,
  },
  {
    path: 'harness/form-conditional-tooltip-builder-contracts',
    component: HarnessFormConditionalTooltipBuilderContractsPageComponent,
  },
  {
    path: 'harness/forms/:caseId',
    component: HarnessFormsPageComponent,
  },
];
