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

/**
 * Fluent builder for the entire form model ({@link SmzForm}).
 *
 * **Entry point:** start with `new SmzFormBuilder<T>()` (standalone) or obtain via
 * {@link SmzDialogBuilder.form} when the form is hosted inside a dialog. Always add at least
 * one {@link SmzFormBuilder.group} before defining controls, then call {@link SmzFormBuilder.build}
 * to get immutable state for `smz-form-group` / form features.
 */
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

  /**
   * @param dialogBuilderRef When non-null, this builder is owned by a dialog feature (see {@link SmzDialogBuilder.form}).
   * @param state Optional existing {@link SmzForm} to mutate (e.g. UI definition hydration).
   */
  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse> = null, state: SmzForm<TResponse> = null) {
    if (state !== null && state !== undefined) {
      this.formState = state;
    }

    if (this.dialogBuilderRef !== null && this.dialogBuilderRef !== undefined) {
      this.createdByUiDefinitions = this.dialogBuilderRef.createdByUiDefinitions;
    }
  }

  /** Turns on form debug logging in the form group component. */
  public debugMode(): SmzFormBuilder<TResponse> {
    this.formState.isDebug = true;
    return this;
  }

  /**
   * Sets {@link SmzForm.formTestId}: exposed on the root {@code <form>} as {@code data-testid}.
   * Pass a blank string to clear a previously set id.
   */
  public withFormTestId(testId: string): SmzFormBuilder<TResponse> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.formState.formTestId = undefined;
    }
    else {
      this.formState.formTestId = trimmed;
    }

    return this;
  }

  /**
   * Appends a new form group and returns a builder to add controls, layout, and validators.
   * @param name Optional group title; when set, the group can show a heading.
   * @param key Optional key used to identify the group in advanced scenarios (e.g. hide/show, reactions).
   */
  public group(name: string = null, key: string = null): SmzFormGroupBuilder<TResponse> {
    if (this.createdByUiDefinitions) {
      return new SmzFormGroupBuilder(this, this.formState.groups[this.formState.groups.length - 1]);
    }

    const group: SmzFormGroup = { name, showName: name !== null && name !== undefined, key, children: [] };
    this.formState.groups.push(group);
    return new SmzFormGroupBuilder(this, group);
  }

  /** If set, submitted data keeps nested object shape instead of flattening. */
  public disableFlattenResponse(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.flattenResponse = false;
    return this;
  }

  /**
   * When true, per-control custom “on load” logic runs as the form is initialized
   * (e.g. derived defaults).
   */
  public runCustomFunctionsOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.runCustomFunctionsOnLoad = true;
    return this;
  }

  /**
   * Emits output events for all controls on first load, not only on user interaction
   * (use when consumers need a full initial snapshot).
   */
  public emitAllOutputsOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.emitAllOutputsOnLoad = true;
    return this;
  }

  /**
   * Replaces the default “after change” behavior with a custom hook (advanced integration).
   * Prefer control-level and group-level configuration when possible.
   */
  public setCustomBehavior(callback: (data: SmzFormsResponse<TResponse>, config: SmzForm<TResponse>, form: UntypedFormGroup, outputEvents: Record<string, unknown>) => void): SmzFormBuilder<TResponse> {
    this.formState.functions.customBehavior = callback;
    return this;
  }

  /**
   * Sets the separator used in flattened response keys for nested data (e.g. `parent_child`).
   * The dot (`.`) is not allowed because it is reserved for nested object paths.
   */
  public withNestedResponseKeySeparator(separator: string): SmzFormBuilder<TResponse> {
    if (separator === '.') {
      throw Error('Separator cannot be a dot (.)');
    }

    this.formState.behaviors.nestedResponseKeySeparator = separator;
    return this;
  }

  /**
   * Sets default values on existing control definitions by `propertyName`.
   * **Requires** at least one group with controls. Unlike {@link applyData}, values are
   * applied directly as stored default values in the form model.
   */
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

  /**
   * Merges a data object into existing controls (handles simple-entity values by id).
   * **Requires** at least one group. Set `debug` to log merge steps in the console.
   */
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

  /** Debounce in ms for value emissions / validation feedback (form-level). */
  public setDebounceTime(debouceTime: number): SmzFormBuilder<TResponse> {
    this.formState.behaviors.debounceTime = debouceTime;
    return this;
  }

  /** Binds value updates to blur so emissions fire when leaving a field, not on every keystroke. */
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

  /** When appropriate for the host, allows submitting the form on Enter. */
  public enableSubmitOnEnter(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.submitOnEnter = true;
    return this;
  }

  /** Emits on every `change` event (as opposed to blur/submit). */
  public emitChangesOnAllChanges(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.updateOn = 'change';
    return this;
  }


  /** Skips the first emit pass after the form is built (avoids “dirty on load” in some UIs). */
  public avoidEmitChangesOnLoad(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.skipEmitChangesOnLoad = true;
    return this;
  }

  /** When validation yields multiple issues, show all messages instead of only the first. */
  public showMultipleErrorsMessages(): SmzFormBuilder<TResponse> {
    this.formState.behaviors.showMultipleErrorMessages = true;
    return this;
  }

  /**
   * Form-level custom validator: return `true` if the form is valid for your custom rules.
   * Works alongside Angular validators on each control.
   */
  public setCustomValidator(callback: (data: SmzFormsResponse<TResponse>, formGroup: UntypedFormGroup) => boolean): SmzFormBuilder<TResponse> {
    this.formState.functions.customValidator = callback;
    return this;
  }

  /** When this form was created from a dialog, returns the parent {@link SmzDialogBuilder}. */
  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }

  /**
   * Finalizes the form model. Throws if any duplicate `propertyName` exists across groups.
   * The returned state is what `smz-form-group` consumes as `[config]`.
   */
  public build(): SmzForm<TResponse> {

    if (!allInputsMustHaveUniquePropertyNames(this.formState.groups)) {
      throw Error('All inputs must have unique property names.');
    }

    return this.formState;
  }

  /**
   * Switches to UI-definition–driven form construction (server or bundle definitions).
   * Call once; further fluent API usage follows the UI definition builder.
   */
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


