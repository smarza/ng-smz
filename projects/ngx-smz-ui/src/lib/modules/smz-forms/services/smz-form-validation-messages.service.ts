
import { Injectable, Signal, computed, signal } from '@angular/core';
import { AbstractControl, UntypedFormGroup, ValidationErrors } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ValidationMessage } from '../models/advanced';
import { SmzForm } from '../models/smz-forms';

@Injectable()
export class SmzFormValidationMessagesService {
  private form: UntypedFormGroup = null;
  private subscriptions = new Subscription();
  private readonly controlToPropertyName = new WeakMap<AbstractControl, string>();
  private readonly validationMessagesByPropertyName = new Map<string, ValidationMessage[]>();
  private readonly messagesByPropertyNameSignal = signal<Record<string, string[]>>({});
  private readonly controlMessagesSignals = new WeakMap<AbstractControl, Signal<string[]>>();
  private readonly viewRefreshSignal = signal(0);

  public readonly messagesByPropertyName = this.messagesByPropertyNameSignal.asReadonly();
  public readonly viewRefreshTick = this.viewRefreshSignal.asReadonly();

  public initialize(config: SmzForm<unknown>, form: UntypedFormGroup): void {
    this.resetState();
    this.form = form;

    for (const group of config.groups) {
      for (const input of group.children) {
        const control = this.form.controls[input.propertyName];

        if (control == null) {
          continue;
        }

        this.controlToPropertyName.set(control, input.propertyName);
        this.validationMessagesByPropertyName.set(input.propertyName, input.advancedSettings?.validationMessages ?? []);
      }
    }

    this.refreshAllMessages();

    this.subscriptions.add(this.form.statusChanges.subscribe(() => {
      this.refreshAllMessages();
    }));

    this.subscriptions.add(this.form.valueChanges.subscribe(() => {
      this.refreshAllMessages();
    }));
  }

  public notifyViewRefresh(): void {
    this.viewRefreshSignal.update(value => value + 1);
  }

  public getMessagesSignalByControl(control: AbstractControl): Signal<string[]> {
    if (control == null) {
      return computed(() => []);
    }

    const cachedSignal = this.controlMessagesSignals.get(control);

    if (cachedSignal != null) {
      return cachedSignal;
    }

    const controlMessagesSignal = computed(() => {
      const propertyName = this.controlToPropertyName.get(control);

      if (propertyName == null) {
        return [];
      }

      return this.messagesByPropertyNameSignal()[propertyName] ?? [];
    });

    this.controlMessagesSignals.set(control, controlMessagesSignal);

    return controlMessagesSignal;
  }

  public getMessagesByPropertyName(): Record<string, string[]> {
    return this.messagesByPropertyNameSignal();
  }

  private refreshAllMessages(): void {
    const nextMessagesByPropertyName: Record<string, string[]> = {};

    this.validationMessagesByPropertyName.forEach((validationMessages, propertyName) => {
      const control = this.form.controls[propertyName];

      if (control != null) {
        nextMessagesByPropertyName[propertyName] = this.resolveValidationMessages(control.errors, validationMessages);
      }
    });

    this.messagesByPropertyNameSignal.set(nextMessagesByPropertyName);
  }

  private resolveValidationMessages(errors: ValidationErrors, messages: ValidationMessage[]): string[] {
    if (errors == null) {
      return [];
    }

    const resolvedMessages: string[] = [];

    for (const errorType of Object.keys(errors)) {
      const matchedMessage = messages.find(message => message.type === errorType);

      if (matchedMessage != null) {
        resolvedMessages.push(matchedMessage.message);
      }
      else {
        resolvedMessages.push(`Erro desconhecido: ${errorType}`);
      }
    }

    return resolvedMessages;
  }

  private resetState(): void {
    this.subscriptions.unsubscribe();
    this.subscriptions = new Subscription();
    this.validationMessagesByPropertyName.clear();
    this.messagesByPropertyNameSignal.set({});
    this.viewRefreshSignal.set(0);
    this.form = null;
  }
}
