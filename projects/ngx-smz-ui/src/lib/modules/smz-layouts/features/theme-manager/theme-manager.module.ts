import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ThemeManagerComponent } from './theme-manager.component';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [ThemeManagerComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
  ],
  exports: [ThemeManagerComponent]
})
export class SmzThemeManagerModule { }
