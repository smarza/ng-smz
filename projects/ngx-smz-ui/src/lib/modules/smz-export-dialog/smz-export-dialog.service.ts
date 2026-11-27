/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, local-rules/no-unknown-member-access */
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { SmzDocumentState } from '../smz-documents/models/smz-document';
import { SmzDocumentBuilder } from '../../builders/smz-documents/document-builder';
import { SmzDialogsService } from '../smz-dialogs/services/smz-dialogs.service';
import { SmzExportDialogData } from './smz-export-dialog.model';
import { SmzDialogBuilder } from '../../builders/smz-dialogs/dialog-builder';
import { Store } from '@ngxs/store';
import { LayoutUiActions } from '../../state/ui/layout/layout.actions';
import { SmzExportableContentSource } from '../smz-tables/public-api';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

@Injectable()
export class SmzExportDialogService {
  constructor(private dialogs: SmzDialogsService, private store: Store) { }

  public showExportDocumentDialog(data: SmzExportDialogData): void {

    const plainItems = data.items.map((item, index) => (this.convertItem(data, item, index)));
    const documentState: SmzDocumentState = this.buildDocumentState(data, plainItems);

    this.dialogs.open(new SmzDialogBuilder()
      .setTitle(data.title)
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('LARGE', 10)
      .setLayout('EXTRA_LARGE', 10)
      .closeOnEscape()
      .allowMaximize()
      .dismissableMask()
      .document(documentState)
      .setMinHeight(80)
      .buttons()
        .confirm().hide().buttons
        .cancel().hide().buttons
        .close().callback(() => {
          this.store.dispatch(new LayoutUiActions.HideExportDialog);
        }).buttons
        .dialog
      .build());

  }

  private convertItem(data: SmzExportDialogData, item: any, index: number): any {
    const result = {};

    data.columns.forEach(column => {

      const normalizedField = column.field.replace(/\.+/g, '');

      result[normalizedField] = column.callback(this.resolveData(item, column.field).result, item, index);

    });

    return result;
  }

  private buildDocumentState(data: SmzExportDialogData, items: any[]): SmzDocumentState {
    let document = new SmzDocumentBuilder()
      .setRenderer('html2pdf')
      .setQuality(1.5)
      .setPaddingCompensation(5)
      .hidePageNumbers()
      .hidePrintHour()
      // .debugMode()

      .setUnit('cm')
      .setMargins(0.5, 0.5, 0.5, 0.5)
      .setFilename(data.filename)
      .setPage('a4', 'landscape')

      .viewer()
        .allowDownload()
        .document;

    document = this.buildTableState(document, data, items);

    return document.build();
  }

  private buildTableState(builder: SmzDocumentBuilder, data: SmzExportDialogData, items: any[]): SmzDocumentBuilder {

    return builder
    .header()

    .row()

    // TÍTULO
    .title(data.title)
    .overrideContainerStyles('justify-around bg-ui-export-dialog-title pt-2')
    .overrideTextStyles('text-ui-export-dialog-title text-ui-export-dialog-title-size leading-7 font-ui-export-dialog-title')
    .row

    .content

    .document

    .content()

    .row().spacer().setHeight('20px').row.content

    .row()

      // TABELA
      .table()
        .setSource(null, of(items))
        .for(data.columns,
          (x, item) =>
            x.addColumn((item as { field: string; header: string }).field.replace(/\.+/g, ''), (item as { field: string; header: string }).header)
              .table
        )
        .row
      .content

    // .row().spacer().setHeight('20px').row.content

    .document;

  }

  private resolveData(data: any, field: string): { result: string } {
    if (data == null) return { result: '' };
    return { result: SmzObjectUtils.resolveFieldData(data, field) };
  }

}