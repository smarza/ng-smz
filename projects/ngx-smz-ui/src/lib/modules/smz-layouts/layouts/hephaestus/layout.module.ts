import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HephaestusLayoutComponent } from './layout.component';
import { OutletModule } from '../../features/outlet/outlet.module';
import { SmzDiamontTopbarModule } from './components/topbar/topbar.module';
import { SmzDiamontSidebarModule } from './components/sidebar/sidebar.module';
import { SmzDiamontFooterModule } from './components/footer/footer.module';
import { HephaestusAssistanceModule } from './components/assistance/assistance.module';
import { SmzTenantSwitchComponent } from '../../features/tenant-switch/tenant-switch.component';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

/** @deprecated Layout legado, fora do contrato de tema do Design System (ADR 0001). Use a casca do `@ngx-smz/layout` (`<app-layout>`). Sai na 22.0. */
@NgModule({
  declarations: [HephaestusLayoutComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    OutletModule,
    SmzDiamontTopbarModule,
    SmzDiamontSidebarModule,
    SmzDiamontFooterModule,
    HephaestusAssistanceModule,
    SmzTenantSwitchComponent
  ],
  exports: [
    HephaestusLayoutComponent,
    SmzTemplateDirective
  ]
})
export class HephaestusLayoutModule { }