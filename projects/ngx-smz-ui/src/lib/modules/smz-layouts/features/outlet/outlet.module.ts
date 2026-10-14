import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { OutletComponent } from './outlet.component';
import { SmzThemeManagerModule } from '../theme-manager/theme-manager.module';
import { GlobalLoaderModule } from '../global-loader/global-loader.module';
import { NgxSmzDockModule } from '../../../smz-dock/smz-dock.module';
import { NgxSmzUiBlockModule } from '../../../smz-ui-block/smz-ui-block.module';
import { SmzExportDialogModule } from '../../../smz-export-dialog/smz-export-dialog.module';
import { SmzTemplateDirective, SmzToastContainerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [OutletComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    SmzThemeManagerModule,
    GlobalLoaderModule,
    NgxSmzDockModule,
    NgxSmzUiBlockModule,
    SmzExportDialogModule,
    SmzToastContainerComponent
  ],
  exports: [OutletComponent]
})
export class OutletModule { }
