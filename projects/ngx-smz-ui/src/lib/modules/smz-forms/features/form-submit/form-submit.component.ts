/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len */
import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { SmzUiBlockService } from '../../../smz-ui-block/smz-ui-block.service';
import { SmzFormsResponse } from '../../models/smz-forms';
import { FormGroupComponent } from '../form-group/form-group.component';

@Component({
  selector: 'smz-ui-form-submit',
  templateUrl: 'form-submit.component.html',
  standalone: false
})

export class FormSubmitComponent implements OnInit, OnChanges, OnDestroy {
  @Input() public form: FormGroupComponent;
  @Input() public unBlockOnSave = true;
  @Input() public useBlockUi = true;

  @Input() public resetLabel: string;
  @Input() public resetStyleClass = 'p-button-rounded p-button-danger p-button-text';
  @Input() public resetIcon = 'fa-solid fa-xmark';
  @Input() public saveLabel: string;
  @Input() public saveStyleClass = 'p-button-rounded p-button-text';
  @Input() public saveIcon = 'fa-solid fa-check';
  @Output() public save: EventEmitter<any> = new EventEmitter<any>();
  public response: SmzFormsResponse<any>;
  public hook: Subscription;
  constructor(private uiBlockService: SmzUiBlockService) {}

  public ngOnInit(): void { }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['form'].currentValue != null) {
      this.hookFormChanges();
    }
    else {
      this.dispose();
    }
  }

  public hookFormChanges(): void {
    setTimeout(() => {
      this.hook = this.form.statusChanges.subscribe((event) => {
        this.response = event;

        if (!this.useBlockUi) {
          return;
        }

        if (event.hasUnsavedChanges) {
          this.uiBlockService.blockAll();
        }
        else {
          this.uiBlockService.unBlockAll();
        }

      });
    }, 0);
  }

  public dispose(): void {
    this.uiBlockService.unBlockAll();
    this.hook?.unsubscribe();
  }

  public submitSave(): void {
    setTimeout(() => {
      this.save.emit(this.response?.data);

      if (this.useBlockUi && this.unBlockOnSave) {
        this.uiBlockService.unBlockAll();
      }
    }, 0);
  }

  public cancel(): void {
    this.form.undoChanges();
  }

  public ngOnDestroy(): void {
    this.dispose();
  }
}