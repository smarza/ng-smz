import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { NgxSmzFormsModule } from '../smz-forms/smz-forms.module';
import { InjectContentAppModule } from '../../common/modules/inject-content/inject-content.module';
import { DialogContentManagerComponent } from './features/dialog-content-manager/dialog-content-manager.component';
import { NgGroupByPipeModule } from '../../common/pipes/group-by.pipe';
import { SmzDynamicDialogConfig } from './models/smz-dialogs';
import { MessageContentComponent } from './features/message-content/message-content.component';
import { DynamicDialogRef } from './dynamicdialog/dynamicdialog-ref';
import { DynamicDialogModule } from './dynamicdialog/dynamicdialog';
import { DynamicDialogConfig } from './dynamicdialog/dynamicdialog-config';
import { DialogFooterComponent, ConfirmOnEnterDirective } from './features/dialog-footer/dialog-footer.component';
import { SmzTemplatesPipeModule } from '../../common/pipes/templates.pipe';
import { HtmlContentComponent } from './features/html-content/html-content.component';
import { SafeContentPipeModule } from '../../common/pipes/safe-html.pipe';
import { NgxSmzTablesModule } from '../smz-tables/ngx-smz-tables.module';
import { TableContentComponent } from './features/table-content/table-content.component';
import { NgxSmzDocumentsModule } from '../smz-documents/ngx-smz-documents.module';
import { DocumentContentComponent } from './features/document-content/document-content.component';
import { MarkdownContentComponent } from './features/markdown-content/markdown-content.component';
import { GuideFooterComponent } from './features/guide-footer/guide-footer.component';
import { MessageFromObservableContentComponent } from './features/message-from-observable-content/message-from-observable-content.component';
import { SmzAutoFocusDirective, SmzButtonComponent, SmzMessageComponent, SmzProgressBarComponent, SmzToolbarComponent, SmzTooltipDirective } from '@ngx-smz/ui-kit';

// export const ngxsModuleForFeatureDialogsState = NgxsModule.forFeature([DialogsState]);

@NgModule({
  declarations: [
    DialogContentManagerComponent,
    MessageContentComponent,
    MessageFromObservableContentComponent,
    HtmlContentComponent,
    TableContentComponent,
    DialogFooterComponent,
    GuideFooterComponent,
    ConfirmOnEnterDirective,
    DocumentContentComponent,
    MarkdownContentComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    // ngxsModuleForFeatureDialogsState,
    TableModule,
    SmzButtonComponent,
    SmzToolbarComponent,
    SmzMessageComponent,
    NgxSmzFormsModule,
    InjectContentAppModule,
    NgGroupByPipeModule,
    DynamicDialogModule,
    SmzTemplatesPipeModule,
    SmzTooltipDirective,
    SmzProgressBarComponent,
    SafeContentPipeModule,
    NgxSmzTablesModule,
    NgxSmzDocumentsModule,
    SmzAutoFocusDirective,
  ],
  providers: [SmzDynamicDialogConfig, DynamicDialogConfig, DynamicDialogRef]
})

export class NgxSmzDialogsModule {
  public static forRoot(): ModuleWithProviders<NgxSmzDialogsModule> {
    return {
      ngModule: NgxSmzDialogsModule,
      providers: []
    };
  }
}
