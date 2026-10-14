import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { GlobalAssistanceComponent } from './global-assistance.component';
import { SharedModule } from 'primeng/api';
import { DrawerModule } from 'primeng/drawer';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { InputBlurDetectionModule } from '../../../../common/input-detection/input-detection.module';
import { SmzButtonComponent, SmzInputTextDirective, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [GlobalAssistanceComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    DrawerModule,
    SmzButtonComponent,
    SelectButtonModule,
    SmzToggleSwitchComponent ,
    SmzInputTextDirective,
    InputBlurDetectionModule
  ],
  exports: [GlobalAssistanceComponent]
})
export class GlobalAssistanceModule { }
