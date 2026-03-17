/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- applyData/flatten dynamic form state */
import { SmzDialogBuilder } from '../smz-dialogs/dialog-builder';
import { SmzForm, SmzFormGroup, SmzFormsResponse } from '../../modules/smz-forms/models/smz-forms';
import { SmzFormGroupBuilder } from './form-group-builder';
import { SmzFormUiDefinitionBuilder } from './form-ui-definition-builder';
import { isSimpleNamedEntity } from '../../common/utils/utils';
import flatten from 'lodash-es/flatten';
import { GlobalInjector } from '../../common/services/global-injector';
import { UntypedFormGroup } from '@angular/forms';
import { generateGUID } from '../../common/utils/guid-generator';
export class SmzFormBuilder<TResponse> {
  private defaultConfig = GlobalInjector.config.dialogs;
  public formState: SmzForm<TResponse> = {
    isDebug: false,
    formId: generateGUID(),
    groups: [],
    template: {
      extraSmall: { horizontalAlignment: 'justify-between', verticalAlignment: 'items-start' },
      small: { horizontalAlignment: 'justify-between', verticalAlignment: 'items-start' },
      ...this.defaultConfig?.forms?.formTemplates
    },
    behaviors: {
      avoidFocusOnLoad: false,
      debounceTime: 400,
      flattenResponse: true,
      runCustomFunctionsOnLoad: false,
      skipFunctionAfterNextEmit: false,
      skipEmitChangesOnLoad: false,
      showErrorsMethod: 'touched',
      showMultipleErrorMessages: false,
      nestedResponseKeySeparator: undefined,
      // updateOn: 'change',
      ...this.defaultConfig?.forms?.behaviors
    },
    functions: {
      customBehavior: null
    }
  };

  public createdByUiDefinitions = false;

  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse> = null, state: SmzForm<TResponse> = null) {
    if (state !== null && state !== undefined) {
      this.formState = state;
    }

    if (this.dialogBuilderRef !== null && this.dialogBuilderRef !== undefined) {
      this.createdByUiDefinitions = this.dialogBuilderRef.createdByUiDefinitions;
    }
  }

  public debugMode(): SmzFormBuilder<TResponse> {
    this.formState.isDebug = true;
    return this;
  }

  public group(name: string = null, key: string = null): SmzFormGroupBuilder<TResponse> {
    if (this.createdByUiDefinitions) {
      return new SmzFormGroupBuilder(this, this.formState.groups[this.formState.groups.length - 1]);
    }

    const group: SmzFormGroup = { name, showName: name !== null && name !== undefined, key, children: [] };
    this.formState.groups.push(group);
    return new SmzFormGroupBuilder(this, group);
  }

  public disableFlattenResponse(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.flattenResponse = false;
    return this;
  }

  public runCustomFunctionsOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.runCustomFunctionsOnLoad = true;
    return this;
  }

  public emitAllOutputsOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.emitAllOutputsOnLoad = true;
    return this;
  }

  public setCustomBehavior(callback: (data: SmzFormsResponse<TResponse>, config: SmzForm<TResponse>, form: UntypedFormGroup, outputEvents: Record<string, unknown>) => void): SmzFormBuilder<TResponse> {
    this.formState.functions.customBehavior = callback;
    return this;
  }

  public withNestedResponseKeySeparator(separator: string): SmzFormBuilder<TResponse> {
    if (separator === '.') {
      throw Error('Separator cannot be a dot (.)');
    }

    this.formState.behaviors.nestedResponseKeySeparator = separator;
    return this;
  }

  public applyValues(...values: { propertyName: string, value: unknown }[]): SmzFormBuilder<TResponse> {

    if (this.formState.groups.length === 0) {
      throw Error('You need to have at least one group to applyValues');
    }

    this.formState.groups.forEach(group => {
      group.children.forEach(input => {
        const value = values.find(x => x.propertyName === input.propertyName);
        if (value !== null && value !== undefined) {
          input.defaultValue = value.value;
        }
      });
    });

    return this;
  }

  public applyData(data: Record<string, unknown>, debug: boolean = false): SmzFormBuilder<TResponse> {

    if (this.formState.groups.length === 0) {
      throw Error('You need to have at least one group to applyData');
    }

    const inputs = flatten(this.formState.groups.map((x: SmzFormGroup) => x.children));

    /* eslint-disable no-console -- debug only */
    if (debug) {
      console.log('flatten inputs', inputs);
    }

    Reflect
      .ownKeys(data)
      .forEach((key: string | symbol) => {
        if (debug) {
          console.log('------ key', key);
        }

        const value = data[key as string];
        if (debug) {
          console.log('------ value', value);
        }

        if (isSimpleNamedEntity(value)) {
          const input = inputs.find((x: { propertyName: string }) => x.propertyName === key);
          if (debug) {
            console.log('------ isSimpleNamedEntity', input, (value as { id: unknown }).id);
          }
          if (input !== null && input !== undefined) {
            input.defaultValue = (value as { id: unknown }).id;
          }
        }
        else {
          const input = inputs.find((x: { propertyName: string }) => x.propertyName === key);
          if (debug) {
            console.log('------ else', input, value);
          }
          if (input !== null && input !== undefined) {
            input.defaultValue = value;
          }
        }

      });

    if (debug) {
      console.log('state', this.formState);
    }
    /* eslint-enable no-console */

    return this;
  }

  public setDebounceTime(debouceTime: number): SmzFormBuilder<TResponse> {
    this.formState.behaviors.debounceTime = debouceTime;
    return this;
  }

  public emitChangesOnFocusExit(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.updateOn = 'blur';
    this.formState.behaviors.skipEmitChangesOnLoad = true;
    return this;
  }

  // public EmitChangesOnSubmit(): SmzFormBuilder<TResponse> {
  //   this.formState.behaviors.updateOn = 'submit';
  //   this.formState.behaviors.skipEmitChangesOnLoad = true;
  //   return this;
  // }

  public enableSubmitOnEnter(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.submitOnEnter = true;
    return this;
  }

  public emitChangesOnAllChanges(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.updateOn = 'change';
    return this;
  }


  public avoidEmitChangesOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.skipEmitChangesOnLoad = true;
    return this;
  }

  public showMultipleErrorsMessages(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.showMultipleErrorMessages = true;
    return this;
  }

  public setCustomValidator(callback: (data: SmzFormsResponse<TResponse>, formGroup: UntypedFormGroup) => boolean): SmzFormBuilder<TResponse> {
    this.formState.functions.customValidator = callback;
    return this;
  }

  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }

  public build(): SmzForm<TResponse> {

    if (!allInputsMustHaveUniquePropertyNames(this.formState.groups)) {
      throw Error('All inputs must have unique property names.');
    }

    return this.formState;
  }

  public fromUiDefinition(entity: string): SmzFormUiDefinitionBuilder<TResponse> {
    if (this.createdByUiDefinitions) {
      throw Error('Form already created from ui definition.');
    }
    this.createdByUiDefinitions = true;
    return new SmzFormUiDefinitionBuilder(this, entity);
  }
}

function allInputsMustHaveUniquePropertyNames(groups: SmzFormGroup[]): boolean {
  const propertyNames = groups.flatMap(group => group.children.map(input => input.propertyName));
  const uniquePropertyNames = new Set(propertyNames);
  return propertyNames.length === uniquePropertyNames.size;
}


