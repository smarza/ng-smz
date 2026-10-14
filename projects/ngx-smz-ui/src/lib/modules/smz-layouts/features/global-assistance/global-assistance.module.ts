import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { GlobalAssistanceComponent } from './global-assistance.component';
import { FormsModule } from '@angular/forms';
import { InputBlurDetectionModule } from '../../../../common/input-detection/input-detection.module';
import { SmzButtonComponent, SmzDrawerComponent, SmzInputTextDirective, SmzSelectButtonComponent, SmzTemplateDirective, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [GlobalAssistanceComponent],
  imports: [
    CommonModule,
    FormsModule,
    SmzTemplateDirective,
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
