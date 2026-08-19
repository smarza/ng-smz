import { ChangeDetectorRef, Component, effect, Input, OnDestroy, Signal, inject, signal } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { merge, Subscription } from 'rxjs';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzControlTypes } from '../../models/control-types';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { SmzFormValidationMessagesService } from '../../services/smz-form-validation-messages.service';

@Component({
  selector: 'smz-validation-messages',
  templateUrl: './validation-messages.component.html',
  standalone: false
})
export class ValidationMessagesComponent implements OnDestroy {
  private validationMessagesService = inject(SmzFormValidationMessagesService);
  private changeDetectorRef = inject(ChangeDetectorRef);
  private controlSubscription?: Subscription;
  private formControl: AbstractControl;

  @Input() public input: SmzControlTypes;
  @Input() public set control(value: AbstractControl) {
    this.controlSubscription?.unsubscribe();
    this.formControl = value;
    this.controlMessages = this.validationMessagesService.getMessagesSignalByControl(value);

    if (value != null) {
      this.controlSubscription = merge(value.statusChanges, value.valueChanges).subscribe(() => {
        this.changeDetectorRef.markForCheck();
      });
    }
  }
  public get control(): AbstractControl {
    return this.formControl;
  }
  @Input() public behaviors: SmzFormsBehaviorsConfig;
  @Input() public extraMessages: string[] = [];

  public controlMessages: Signal<string[]> = signal([]);
  public uiConfig = GlobalInjector.config;

  constructor() {
    effect(() => {
      this.validationMessagesService.viewRefreshTick();
      this.changeDetectorRef.markForCheck();
    });
  }

  public ngOnDestroy(): void {
    this.controlSubscription?.unsubscribe();
  }
}
