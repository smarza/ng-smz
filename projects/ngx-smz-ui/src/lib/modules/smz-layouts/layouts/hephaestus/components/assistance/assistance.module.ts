import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HephaestusAssistanceComponent } from './assistance.component';
import { SharedModule } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { InputBlurDetectionModule } from '../../../../../../common/input-detection/input-detection.module';
import { GlobalAssistanceModule } from '../../../../features/global-assistance/global-assistance.module';
import { SmzButtonComponent, SmzDrawerComponent, SmzInputTextDirective, SmzSelectButtonComponent, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [HephaestusAssistanceComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    SmzDrawerComponent,
    SmzButtonComponent,
    SmzSelectButtonComponent,
    SmzToggleSwitchComponent,
    SmzInputTextDirective,
    InputBlurDetectionModule,
    GlobalAssistanceModule
  ],
  exports: [HephaestusAssistanceComponent]
})
export class HephaestusAssistanceModule { }
