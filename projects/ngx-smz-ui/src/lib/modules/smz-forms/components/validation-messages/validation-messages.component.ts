import { Component, Input, Signal, inject, signal } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzControlTypes } from '../../models/control-types';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { SmzFormValidationMessagesService } from '../../services/smz-form-validation-messages.service';

@Component({
  selector: 'smz-validation-messages',
  templateUrl: './validation-messages.component.html',
  standalone: false
})
export class ValidationMessagesComponent {
  private validationMessagesService = inject(SmzFormValidationMessagesService);
  private formControl: AbstractControl;

  @Input() public input: SmzControlTypes;
  @Input() public set control(value: AbstractControl) {
    this.formControl = value;
    this.controlMessages = this.validationMessagesService.getMessagesSignalByControl(value);
  }
  public get control(): AbstractControl {
    return this.formControl;
  }
  @Input() public behaviors: SmzFormsBehaviorsConfig;
  @Input() public extraMessages: string[] = [];

  public controlMessages: Signal<string[]> = signal([]);
  public uiConfig = GlobalInjector.config;
}
