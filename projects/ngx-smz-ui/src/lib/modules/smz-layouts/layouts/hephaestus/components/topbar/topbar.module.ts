import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HephaestusTopbarComponent } from './topbar.component';
import { HephaestusProfileMenuModule } from '../profile-menu/profile-menu.module';
import { HephaestusNotificationsModule } from '../notifications/notifications.module';
import { SmzTenantSwitchComponent } from '../../../../features/tenant-switch/tenant-switch.component';
import { SmzLocalizationSwitchComponent } from '../../../../features/localization-switch/localization-switch.component';
import { SmzButtonComponent, SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [HephaestusTopbarComponent],
  imports: [
    CommonModule,
    SmzDrawerComponent,
    HephaestusProfileMenuModule,
    HephaestusNotificationsModule,
    SmzButtonComponent,
    SmzTenantSwitchComponent,
    SmzLocalizationSwitchComponent
  ],
  exports: [HephaestusTopbarComponent]
})
export class SmzDiamontTopbarModule { }
