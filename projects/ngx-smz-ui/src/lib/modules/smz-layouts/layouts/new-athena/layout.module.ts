import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NewAthenaLayoutComponent } from './layout.component';
import { OutletModule } from '../../features/outlet/outlet.module';
import { SmzAthenaTopbarModule } from './components/topbar/topbar.module';
import { SmzAthenaFooterModule } from './components/footer/footer.module';
import { AthenaAssistanceModule } from './components/assistance/assistance.module';
import { SmzAthenaHorizontalMenuModule } from './components/horizontal-menu/horizontal-menu.module';
import { SmzTenantSwitchComponent } from '../../features/tenant-switch/tenant-switch.component';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

/** @deprecated Layout legado, fora do contrato de tema do Design System (ADR 0001). Use a casca do `@ngx-smz/layout` (`<app-layout>`). Sai na 22.0. */
@NgModule({
  declarations: [NewAthenaLayoutComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    OutletModule,
    SmzAthenaTopbarModule,
    SmzAthenaFooterModule,
    AthenaAssistanceModule,
    SmzAthenaHorizontalMenuModule,
    SmzTenantSwitchComponent
  ],
  exports: [
    NewAthenaLayoutComponent,
    SmzTemplateDirective
  ]
})
export class NewAthenaLayoutModule { }