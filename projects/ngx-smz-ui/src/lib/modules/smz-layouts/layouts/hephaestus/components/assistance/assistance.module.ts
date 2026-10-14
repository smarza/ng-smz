import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HephaestusAssistanceComponent } from './assistance.component';
import { SharedModule } from 'primeng/api';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { InputBlurDetectionModule } from '../../../../../../common/input-detection/input-detection.module';
import { GlobalAssistanceModule } from '../../../../features/global-assistance/global-assistance.module';
import { SmzButtonComponent, SmzDrawerComponent, SmzInputTextDirective, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [HephaestusAssistanceComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    SmzDrawerComponent,
    SmzButtonComponent,
    SelectButtonModule,
    SmzToggleSwitchComponent,
    SmzInputTextDirective,
    InputBlurDetectionModule,
    GlobalAssistanceModule
  ],
  exports: [HephaestusAssistanceComponent]
})
export class HephaestusAssistanceModule { }
