import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgxSmzFormsModule } from '../../../smz-forms/smz-forms.module';
import { SmzLoginComponent } from './login.component';
import { NgxSmzDataPipesModule } from '../../../../common/data-pipes/data-pipes.module';
import { NgxSmzMenuModule } from '../../../smz-menu/smz-menu.module';
import { SmzButtonComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [SmzLoginComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    SmzButtonComponent,
    NgxSmzFormsModule,
    NgxSmzDataPipesModule,
    NgxSmzMenuModule
  ],
  exports: [SmzLoginComponent]
})
export class SmzLoginModule { }
