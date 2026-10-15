/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { SmzUiBlockService } from '../smz-ui-block/smz-ui-block.service';
import { SmzFormsResponse } from '../smz-forms/models/smz-forms';
import { SmzSubmitState } from './smz-submit';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
  imports: [CommonModule, SmzButtonComponent],
  selector: 'smz-ui-submit',
  template: `
  @if (state != null && response != null) {
    <div class="grid grid-nogutter items-center justify-start gap-2">
      <button smzButton smzRipple type="button" [icon]="saveIcon" [styleClass]="saveStyleClass" [disabled]="!response.isValid || !response.hasUnsavedChanges" (click)="submitSave()" [label]="saveLabel"></button>
      <button smzButton smzRipple type="button" [icon]="resetIcon" [styleClass]="resetStyleClass" [disabled]="!response.hasUnsavedChanges" (click)="cancel()" [label]="resetLabel"></button>
    </div>
  }
  `
})

export class SmzSubmitComponent implements OnInit, OnChanges, OnDestroy {
  @Input() public state: SmzSubmitState;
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
    if (changes['form']?.currentValue != null) {
      this.hookFormChanges();
    }
    else {
      this.dispose();
    }
  }

  public hookFormChanges(): void {
    setTimeout(() => {
      this.hook = this.state.statusChanges.subscribe((event) => {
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
    this.state.undoChanges();
  }

  public ngOnDestroy(): void {
    this.dispose();
  }
}