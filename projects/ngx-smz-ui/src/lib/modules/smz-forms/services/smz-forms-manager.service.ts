/* eslint-disable @typescript-eslint/no-explicit-any -- form/control generics */
/* eslint-disable @typescript-eslint/no-unsafe-assignment -- config/control values */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- control/defaultValue */
/* eslint-disable @typescript-eslint/no-unsafe-call -- .some */
/* eslint-disable no-console -- dev diagnostic */
import { Injectable } from '@angular/core';
import { Validators, ValidatorFn } from '@angular/forms';
import { ValidationMessage } from '../models/advanced';
import { SmzControlTypes, SmzDropDownControl, SmzLinkedDropDownControl } from '../models/control-types';
import { SmzTemplate } from '../../../common/models/templates';
import { SmzFormsDropdownService } from './smz-forms-dropdown.service';
import { SmzForm } from '../models/smz-forms';
import { SmzFormsVisibilityService } from './smz-forms-visibility.service';
import { GlobalInjector } from '../../../common/services/global-injector';

@Injectable({
  providedIn: 'root'
})
export class SmzFormsManagerService {

  constructor(private dropDownService: SmzFormsDropdownService, private service: SmzFormsVisibilityService) { }

  public getValidators(control: SmzControlTypes): Validators {
    const validators: ValidatorFn[] = [];
    const config = GlobalInjector.config.dialogs.forms?.validators;
    const input = control.validatorsPreset;

    const isRequired = this.checkValidatorPreset(config.isRequired, input?.isRequired);
    // console.groupCollapsed('getValidators');
    // console.log('control', control);
    // console.log('input', input);
    // console.log('config.isRequired', config.isRequired);
    // console.log('input?.isRequired', input?.isRequired);
    // console.log('isRequired', isRequired);
    // console.groupEnd();
    if (isRequired != null) validators.push(Validators.required);

    const min = this.checkValidatorPreset(config.min, input?.min);
    if (min != null) validators.push(Validators.min(min as number));

    const max = this.checkValidatorPreset(config.max, input?.max);
    if (max != null) validators.push(Validators.max(max as number));

    const minLength = this.checkValidatorPreset(config.minLength, input?.minLength);
    if (minLength != null) validators.push(Validators.minLength(minLength as number));

    const maxLength = this.checkValidatorPreset(config.maxLength, input?.maxLength);
    if (maxLength != null) validators.push(Validators.maxLength(maxLength as number));

    const response = [...validators, ...(control.advancedSettings?.validators ?? [])];

    return response.length > 0 ? Validators.compose(response) : [];
  }

  public getValidatorsMessages(control: SmzControlTypes): ValidationMessage[] {
    const response: ValidationMessage[] = [];

    response.push(...(GlobalInjector.config.dialogs?.forms?.validationMessages ?? []));

    if (control.advancedSettings?.validationMessages != null) {
      control.advancedSettings.validationMessages.forEach(v => {
        const matchIndex = response.findIndex(r => r.type === v.type);

        if (matchIndex > -1) {
          response[matchIndex].message = v.message;
        }
        else {
          response.push(v);
        }
      });
    }
    return response;
  }


  private checkValidatorPreset(fromConfig: unknown, fromInput: unknown): unknown {
    if (fromInput === false) return null;
    else if (fromInput) return fromInput;
    else if (fromConfig) return fromConfig;
    else return null;
  }

  public setupTemplate(dataTemplate: SmzTemplate, configTemplate: SmzTemplate): SmzTemplate {

    // USING USER'S TEMPLATE
    if (dataTemplate != null) return dataTemplate;

    // USING CONFIG'S TEMPLATE
    if (configTemplate != null) return configTemplate;

    // USING BUILT-IN PRESET
    return {
      extraSmall: {
        row: 'col-12',
        horizontalAlignment: 'justify-start',
        verticalAlignment: 'items-start'
      }
    };

  }

  public setupGlobalStyles(): void {
    // console.log('setupGlobalStyles...');

    const globalScale = GlobalInjector.config.dialogs?.forms?.globalStyleScale != null ?
      `${GlobalInjector.config.dialogs?.forms?.globalStyleScale}rem` : // USING USER'S TEMPLATE
      '1rem'; // USING BUILT-IN PRESET

    document.documentElement.style.setProperty('--smz-form-global-scale', globalScale);

    const spacer = GlobalInjector.config.dialogs?.forms?.spacer != null ?
      GlobalInjector.config.dialogs.forms.spacer : // USING USER'S TEMPLATE
      '0.4em'; // USING BUILT-IN PRESET

    document.documentElement.style.setProperty('--smz-spacer', spacer);

  }

  public setupDropdownServices(input: SmzDropDownControl<any>, form: SmzForm<any>): void {

    if (input.defaultValue !== null) {
      const value = input.defaultValue;

      const option = input.options.find(x => x.id === value);

      if (option != null) {
        this.dropDownService.setValue(input, form.formId, { originalEvent: null, value: option });
      }
    }
  }

  public setupLinkedDropdownServices(input: SmzLinkedDropDownControl<any>, form: SmzForm<any>): void {
    // console.log('----- setupLinkedDropdownServices');

    if (input.defaultValue !== null) {
      const value = input.defaultValue;

      const option = input.options.find(x => x.parentId === value);
      // console.log('setupLinkedDropdownServices option...', option);

      if (option != null) {
        this.dropDownService.setValue(input, form.formId, { originalEvent: null, value: option });
      }
    }
  }

  public setupVisibilityServices(inputData: SmzControlTypes, form: SmzForm<any>): void {
    this.service.registrySource(inputData, form.formId);

    if (inputData.visibilityDependsOn != null) {
      this.service.registryObserver(inputData, form.formId);

      if (inputData.visibilityDependsOn.formId == null) {
        const visible = this.resolveInitialVisibility(inputData, form, new Set<SmzControlTypes>());
        if (visible != null) {
          inputData.isVisible = visible;
        }
      }
      else {
        console.log(`Não foi encontrada a dependencia para o Input ${inputData.propertyName}. Provavelmente o formId está setado errado ou é de form de terceiros.`);
      }
    }
  }

  /** Registers how to read the current raw value of an input (used when visibility is re-evaluated). */
  public setupVisibilityValueResolver(inputData: SmzControlTypes, form: SmzForm<any>, resolver: () => unknown): void {
    this.service.registryValueResolver(inputData, form.formId, resolver);
  }

  /** Re-evaluates (and cascades) the observers of an input whose visibility changed. */
  public notifyVisibilityChanged(inputData: SmzControlTypes, form: SmzForm<any>): void {
    this.service.notifyVisibilityChanged(inputData, form.formId);
  }

  /**
   * Initial visibility from the dependency's default value. A hidden dependency hides its observers;
   * the chain is resolved recursively (guarded against circular dependencies).
   */
  private resolveInitialVisibility(inputData: SmzControlTypes, form: SmzForm<any>, seen: Set<SmzControlTypes>): boolean | null {
    const dependsOn = inputData.visibilityDependsOn;
    if (dependsOn == null || dependsOn.formId != null || seen.has(inputData)) {
      return inputData.isVisible ?? true;
    }
    seen.add(inputData);

    for (const group of form.groups) {
      for (const input of group.children) {
        if (input.propertyName === dependsOn.propertyName) {
          if (input.visibilityDependsOn != null) {
            const sourceVisible = this.resolveInitialVisibility(input, form, seen);
            if (sourceVisible === false) {
              return false;
            }
          }
          else if (input.isVisible === false) {
            return false;
          }

          const value = this.service.normalizeValue(input.type, input.defaultValue);
          return this.service.evaluateVisibility(input.type, value, dependsOn);
        }
      }
    }

    return null;
  }

}
