/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { LayoutUiSelectors } from '../../state/ui/layout/layout.selectors';
import { SmzExportDialogService } from './smz-export-dialog.service';

@Component({
  selector: 'smz-export-dialog',
  template: '',
  providers: [SmzExportDialogService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class SmzExportDialogComponent implements OnInit {
  constructor(private store: Store, private exporter: SmzExportDialogService) {
    this.store
      .select(LayoutUiSelectors.exportData)
      .subscribe((exportData) => {
        if (exportData != null) {
          this.exporter.showExportDocumentDialog(exportData);
        }
      });
  }

  ngOnInit() { }
}