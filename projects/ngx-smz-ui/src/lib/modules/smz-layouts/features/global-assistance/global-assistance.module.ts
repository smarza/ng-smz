import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { GlobalAssistanceComponent } from './global-assistance.component';
import { SharedModule } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { InputBlurDetectionModule } from '../../../../common/input-detection/input-detection.module';
import { SmzButtonComponent, SmzDrawerComponent, SmzInputTextDirective, SmzSelectButtonComponent, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [GlobalAssistanceComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    SmzDrawerComponent,
    SmzButtonComponent,
    SmzSelectButtonComponent,
    SmzToggleSwitchComponent ,
    SmzInputTextDirective,
    InputBlurDetectionModule
  ],
  exports: [GlobalAssistanceComponent]
})
export class GlobalAssistanceModule { }
