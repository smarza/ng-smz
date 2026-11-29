import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgxSmzFormsModule } from '../../../smz-forms/smz-forms.module';
import { SmzRouteData } from '../../core/models/route-layout-data';
import { DiagnosticsDataCollectComponent } from './diagnostics-data-collect.component';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

const data: SmzRouteData = {
  layout: {
    mode: 'none'
  },
  title: 'Diagnóstico',
  clearReusableRoutes: true,
  requiredStates: []
};

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    component: DiagnosticsDataCollectComponent,
    data
  },
];

export const routerModuleForChildDiagnosticsDataCollectModule = RouterModule.forChild(routes);

@NgModule({
  declarations: [DiagnosticsDataCollectComponent],
  imports: [
    CommonModule,
    routerModuleForChildDiagnosticsDataCollectModule,
    SmzButtonComponent,
    NgxSmzFormsModule,
  ],
  exports: []
})
export class DiagnosticsDataCollectModule { }
