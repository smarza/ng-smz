import { SmzColumns, SmzTemplate } from '../../common/models/templates';
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import {
  SmzCalendarControl, SmzCheckBoxControl, SmzCheckBoxLabelPosition, SmzCheckBoxGroupControl, SmzColorPickerControl,
  SmzContentMaskControl, SmzControlType, SmzCurrencyControl, SmzDropDownControl, SmzFileControl,
  SmzLinkedDropDownControl, SmzLinkedMultiSelectControl, SmzListControl, SmzMaskControl,
  SmzMultiSelectControl, SmzNumberControl, SmzPasswordControl, SmzRadioControl, SmzSwitchControl,
  SmzTagAreaControl, SmzTextAreaControl, SmzTextControl, SmzTextButtonControl, SmzTreeControl,
  SmzAutocompleteTagAreaControl
} from '../../modules/smz-forms/models/control-types';
import { ParentEntity, SimpleEntity, SimpleParentEntity } from '../../common/models/simple-named-entity';
import { SmzFormBuilder } from './form-builder';
import { SmzFormGroup, SmzFormsResponse } from '../../modules/smz-forms/models/smz-forms';
import { SmzFormsBaseControl } from '../../modules/smz-forms/models/controls';
import { ValidatorFn, Validators } from '@angular/forms';
import { SmzTextPattern } from '../../modules/smz-forms/models/text-patterns';
import { MustBeUnique, MustMatch } from '../../common/utils/custom-validations';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzFormViewdata } from '../../modules/smz-forms/models/form-viewdata';
import { Observable } from 'rxjs';
import sortBy from 'lodash-es/sortBy';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzDataSourceTreeBuilder } from '../smz-trees/data-source-tree-builder';
import { getFirstElement, isArray } from '../../common/utils/utils';
import { SmzTreeNodeUtilityBuilder } from '../smz-trees/tree-nodes-utility-builder';
import { SmzTreeNode } from '../../modules/smz-trees/models/tree-node';
import { SmzFormsRepositoryService } from '../../modules/smz-forms/services/smz-forms-repository.service';
import { SmzSmartTagData } from '../../modules/smz-forms/directives/smart-tag.directive';
import { SmzSmartAutocompleteTagOption } from '../../modules/smz-forms/directives/smart-autocomplete-tag.directive';
import { SmzFormCustomTooltipBuilder } from './smz-form-custom-tooltip-builder';
import { SmzFormPopoverBuilder } from './smz-form-popover-builder';
import { SmzFormTooltipHelpBuilder } from './smz-form-tooltip-help-builder';
import { SmzFormConditionalTooltipBuilder } from './smz-form-conditional-tooltip-builder';
import { SmzButtonSeverity, SmzObjectUtils } from '@ngx-smz/ui-kit';

export { SmzFormCustomTooltipBuilder, SmzFormPopoverBuilder, SmzFormTooltipHelpBuilder, SmzFormConditionalTooltipBuilder };

export class SmzFormGroupBuilder<TResponse> extends SmzBuilderUtilities<SmzFormGroupBuilder<TResponse>> {
  protected override that = this;
  private defaultConfig = GlobalInjector.config.dialogs;
  /* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- sortBy/control builders dynamic types */
  constructor(public formBuilderRef: SmzFormBuilder<TResponse>, public group: SmzFormGroup) {
    super();
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    columns?: SmzColumns): SmzFormGroupBuilder<TResponse> {
    const template = getSmzTemplate(breakpoint, columns) as Record<string, unknown>;
    this.group.template = { ...this.group.template, ...template };
    return this;
  }

  public customizeStyles(styleClass: string): SmzFormGroupBuilder<TResponse> {
    this.group.styleClass = styleClass;
    return this;
  }

  public customizeInputStyles(styleClass: string): SmzFormGroupBuilder<TResponse> {
    this.group.inputStyleClass = styleClass;
    return this;
  }

  public hide(): SmzFormGroupBuilder<TResponse> {
    this.group.isHide = true;
    return this;
  }

  public reorder(...properties: string[]): SmzFormGroupBuilder<TResponse> {
    this.group.children = sortBy(this.group.children, (c: SmzFormsBaseControl) =>
      properties.indexOf(c.propertyName) !== -1 ? properties.indexOf(c.propertyName) : this.group.children.length);
    return this;
  }

  public calendar(property: string, label?: string, defaultValue?: Date): SmzFormCalendarBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for calendar.');
      }

      input = {
        propertyName: property, type: SmzControlType.CALENDAR, name: label,
        defaultValue: defaultValue, showIcon: true, showButtonBar: true
      };
      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormCalendarBuilder(this, input as SmzCalendarControl);
  }

  public checkbox(property: string, label?: string, defaultValue?: boolean): SmzFormCheckboxBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for checkbox.');
      }

      input = {
        propertyName: property, type: SmzControlType.CHECKBOX, name: label,
        defaultValue: defaultValue
      };
      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormCheckboxBuilder(this, input as SmzCheckBoxControl);
  }

  public checkboxGroup<T>(property: string, label: string, options: SimpleEntity<T>[], defaultValue?: T[]): SmzFormCheckboxGroupBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    const input: SmzCheckBoxGroupControl<T> = {
      propertyName: property, type: SmzControlType.CHECKBOX_GROUP, name: label,
      defaultValue: defaultValue, options: options
    };

    this.group.children.push(input);
    return new SmzFormCheckboxGroupBuilder<T,TResponse>(this, input);
  }

  public dropdown<T>(property: string, label?: string, options?: SimpleEntity<T>[], defaultValue?: T): SmzFormDropdownBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzDropDownControl<T>;

    if (input === null || input === undefined) {

      if (label === null || label === undefined || options === null || options === undefined) {
        throw Error('Label and options are required for dropdown.');
      }

      input = {
        propertyName: property, type: SmzControlType.DROPDOWN, name: label,
        defaultValue: defaultValue, options: options
      };

      this.group.children.push(input);
    }
    else {

      input.name = label ?? input.name;
      input.options = options ?? input.options;
      input.defaultValue = defaultValue ?? input.defaultValue;

    }

    return new SmzFormDropdownBuilder<T,TResponse>(this, input as SmzDropDownControl<T>);
  }

  public linkedDropdown<T>(property: string, dependsOn: string, label?: string, options?: SimpleParentEntity<T>[], defaultValue?: T): SmzFormLinkedDropdownBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzLinkedDropDownControl<T>;

    if (input === null || input === undefined) {

      if (label === null || label === undefined || options === null || options === undefined) {
        throw Error('Label and options are required for linked dropdown.');
      }

      input = {
        propertyName: property, type: SmzControlType.LINKED_DROPDOWN, name: label,
        defaultValue: defaultValue, options: options, dependsOn: { propertyName: dependsOn, formId: this.formBuilderRef.formState.formId }
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.options = options ?? input.options;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormLinkedDropdownBuilder<T,TResponse>(this, input as SmzLinkedDropDownControl<T>);
  }

  public multiselect<T>(property: string, label?: string, options?: SimpleEntity<T>[], defaultValue?: T[]): SmzFormMultiselectBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzMultiSelectControl<T>;

    if (input === null || input === undefined) {

      if (label === null || label === undefined || options === null || options === undefined) {
        throw Error('Label and options are required for multiselect.');
      }

      input = {
        propertyName: property, type: SmzControlType.MULTI_SELECT, name: label,
        defaultValue: defaultValue, options: options,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.options = options ?? input.options;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormMultiselectBuilder<T,TResponse>(this, input as SmzMultiSelectControl<T>);
  }

  public linkedMultiselect<T>(property: string, dependsOn: string, label?: string, options?: SimpleParentEntity<T>[], defaultValue?: T[]): SmzFormLinkedMultiselectBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    const input: SmzLinkedMultiSelectControl<T> = {
      propertyName: property, type: SmzControlType.LINKED_MULTISELECT, name: label,
      defaultValue: defaultValue, options: options, dependsOn: { propertyName: dependsOn, formId: this.formBuilderRef.formState.formId }
    };

    this.group.children.push(input);
    return new SmzFormLinkedMultiselectBuilder<T,TResponse>(this, input);
  }

  public colorPicker(property: string, label?: string, defaultValue?: string): SmzFormColorPickerBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for colorPicker');
      }

      input = {
        propertyName: property, type: SmzControlType.COLOR_PICKER, name: label,
        defaultValue: defaultValue,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormColorPickerBuilder(this, input as SmzColorPickerControl);
  }

  public currency(property: string, label?: string, defaultValue?: string): SmzFormCurrencyBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for currency');
      }

      input = {
        propertyName: property, type: SmzControlType.CURRENCY, name: label,
        defaultValue: defaultValue,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormCurrencyBuilder(this, input as SmzCurrencyControl);
  }

  public number(property: string, label?: string, defaultValue?: number): SmzFormNumberBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for currency');
      }

      input = {
        propertyName: property, type: SmzControlType.NUMBER, name: label,
        defaultValue: defaultValue,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormNumberBuilder(this, input as SmzNumberControl);
  }

  public radioGroup<T>(property: string, label?: string, options?: SimpleEntity<T>[], defaultValue?: T): SmzFormRadioGroupBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzRadioControl<T>;

    if (input === null || input === undefined) {

      if (label === null || label === undefined || options === null || options === undefined) {
        throw Error('Label and options are required for radioGroup.');
      }

      input = {
        propertyName: property, type: SmzControlType.RADIO, name: label,
        options: options, defaultValue: defaultValue
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.options = options ?? input.options;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormRadioGroupBuilder<T,TResponse>(this, input as SmzRadioControl<T>);
  }

  public switch(property: string, label?: string, defaultValue?: boolean): SmzFormSwitchBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for switch');
      }

      input = {
        propertyName: property, type: SmzControlType.SWITCH, name: label,
        defaultValue: defaultValue,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormSwitchBuilder(this, input as SmzSwitchControl);
  }

  public textArea(property: string, label?: string, defaultValue?: string): SmzFormTextAreaBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for textArea');
      }

      input = {
        propertyName: property, type: SmzControlType.TEXT_AREA, name: label,
        defaultValue: defaultValue
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormTextAreaBuilder(this, input as SmzTextAreaControl);
  }

  public contentMask(property: string, label?: string, defaultValue?: string): SmzFormContentMaskBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzContentMaskControl;

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for contentMask');
      }

      const defaults = this.defaultConfig.forms.controlTypes[SmzControlType.CONTENT_MASK] as SmzContentMaskControl;

      input = {
        ...defaults,
        propertyName: property, type: SmzControlType.CONTENT_MASK,
        name: label,
        defaultValue: defaultValue,
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormContentMaskBuilder(this, input as SmzContentMaskControl);
  }

  public tagArea(property: string, label: string, defaultValue?: string): SmzFormTagAreaBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    const input: SmzTagAreaControl = {
      propertyName: property, type: SmzControlType.TAG_AREA, name: label,
      config: {
        tagCharacteres: {
          open: '[',
          close: ']'
        },
        options: []
      },
      defaultValue: defaultValue,
      textAreaRows: 5
    };

    this.group.children.push(input);
    return new SmzFormTagAreaBuilder(this, input);
  }

  public autocompleteTagArea(property: string, label: string, defaultValue?: string): SmzFormAutocompleteTagAreaBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    const input: SmzAutocompleteTagAreaControl = {
      propertyName: property, type: SmzControlType.AUTOCOMPLETE_TAG_AREA, name: label,
      config: {
        tagCharacteres: {
          open: '[',
          close: ']'
        },
        options: []
      },
      defaultValue: defaultValue,
      textAreaRows: 5,
      allowCustomValues: false,
    };

    this.group.children.push(input);
    return new SmzFormAutocompleteTagAreaBuilder(this, input);
  }

  public text(property: string, label?: string, defaultValue?: string): SmzFormTextBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for text');
      }

      input = {
        propertyName: property, type: SmzControlType.TEXT, name: label,
        defaultValue: defaultValue,
        hideName: false
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormTextBuilder(this, input as SmzTextControl);
  }

  public textButton(property: string, label?: string, defaultValue?: string, callback?: (data: SmzFormsResponse<unknown>, utils: SmzFormViewdata) => Observable<{ isValid: boolean, messages?: string[] }>): SmzFormTextButtonBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzTextButtonControl;

    if (input === null || input === undefined) {

      if (label === null || label === undefined) throw Error('Label is required for text button');
      if (callback == null) throw Error('Callback is required for text button');

      input = {
        propertyName: property, type: SmzControlType.TEXT_BUTTON, name: label,
        defaultValue,
        callback,
        isButtonValid: false,
        buttonMessages: [],
        hideName: false,
        icon: 'fa-solid fa-rotate-right',
        placeholder: '',
        styleClass: ''
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormTextButtonBuilder(this, input as SmzTextButtonControl);
  }

  public file(property: string, label?: string): SmzFormFileBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for file');
      }

      input = {
        propertyName: property, type: SmzControlType.FILE, name: label,
        defaultValue: null,
        fileAccept: null,
        maxFileSize: null,
        thumbnailSize: '90px',
        allowZoom: true,
        dragIconClass: 'fa-solid fa-upload text-ui-form-upload-icon',
        showFileSize: true,
        shortenLength: 10,
        shortenSeparator: '...',
        outputFormat: 'base64'
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
    }

    return new SmzFormFileBuilder(this, input as SmzFileControl);
  }

  public list(property: string, label?: string, defaultValue?: string[] | number[]): SmzFormListBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      input = {
        propertyName: property,
        type: SmzControlType.LIST,
        name: label,
        defaultValue,
        height: '200px',
        showFilter: false,
        askBeforeRemoveItem: false,
        showAddButton: false,
        allowBatchCreation: false,
        showRemoveButton: false,
        showEditButton: false,
        showSortButton: false,
        showMoveButton: false,
        showClearButton: false,
        editMode: 'inline',
        hideName: false,
        emptyMessage: 'Lista Vazia',
        crud: {
          inputType: 'string',
          inputData: {},
          digitsInfo: null,
          validateForUniqueValues: false,
          insertAtBeginning: true,
          labelLocale: 'pt',
          inputLocale: 'pt-BR'
        },
        styleClass: ''
      } as SmzListControl;

      this.group.children.push(input);
    }
    else {
      if ((label !== null && label !== undefined) || (defaultValue !== null && defaultValue !== undefined)) {
        throw Error('Label, defaultValue come from uiDefinitions and cannot be changed.');
      }
    }

    return new SmzFormListBuilder(this, input as SmzListControl);
  }

  public mask(property: string, label?: string, defaultValue?: string): SmzFormMaskBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for mask');
      }

      input = {
        propertyName: property, type: SmzControlType.TEXT_MASK, name: label,
        defaultValue: defaultValue,
        exportPattern: null
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormMaskBuilder(this, input as SmzMaskControl);
  }

  public password(property: string, label?: string, defaultValue?: string): SmzFormPasswordBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property);

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label is required for password');
      }

      input = {
        propertyName: property, type: SmzControlType.PASSWORD, name: label,
        defaultValue: defaultValue,
        feedback: false,
        toggleMask: false,
        promptLabel: 'Digite a senha',
        weakLabel: 'Fraca',
        mediumLabel: 'Moderada',
        strongLabel: 'Forte',
        mediumRegex: '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})',
        strongRegex: '^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,}).',
        advancedSettings: { validators: [] }
      };

      this.group.children.push(input);
    }
    else {
      input.name = label ?? input.name;
      input.defaultValue = defaultValue ?? input.defaultValue;
    }

    return new SmzFormPasswordBuilder(this, input as SmzPasswordControl);
  }

  public addPasswordConfirmation (property: string, label?: string): SmzFormPasswordBuilder<TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property + '_confirmation');

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Confirmation label is required for password confirmation');
      }

      input = {
        propertyName: property + '_confirmation', type: SmzControlType.PASSWORD, name: label,
        defaultValue: null,
        feedback: false,
        toggleMask: false,
        promptLabel: 'Confirme a senha',
        advancedSettings: {
          validators : [MustMatch(property)],
          validationMessages: [{type: 'mustmatch', message: 'As senhas não são iguais.'}]
        }
      };

      this.group.children.push(input);
    }
    else {
      if (label !== null && label !== undefined) {
        throw Error('Label come from uiDefinitions and cannot be changed.');
      }
    }

    return new SmzFormPasswordBuilder(this, input as SmzPasswordControl);
  }

  public tree<T>(property: string, label?: string): SmzFormTreeBuilder<T,TResponse> {

    if (property.includes('.')) {
      throw Error('Property name cannot contain a dot (.)');
    }

    let input = this.group.children.find(x => x.propertyName === property) as SmzTreeControl<T>;

    if (input === null || input === undefined) {

      if (label === null || label === undefined) {
        throw Error('Label and nodes are required for tree.');
      }

      input = {
        propertyName: property,
        type: SmzControlType.TREE,
        name: label,
        defaultValue: null,
        options: [],
        showFilter: true,
        autofocusFilter: true,
        selectionMode: 'single',
        scrollHeight: '400px',
        display: 'comma',
        content: {
          sincronize: false,
          dataTransform: null
        },
        allTypes: []
      };

      this.group.children.push(input);
    }
    else {

      input.name = label ?? input.name;
    }

    return new SmzFormTreeBuilder<T,TResponse>(this, input as SmzTreeControl<T>);
  }

  public get form(): SmzFormBuilder<TResponse> {
    return this.formBuilderRef;
  }
}

export class SmzFormInputBuilder<TInput, TResponse> {
  protected that: TInput;
  constructor(public groupBuilderRef: SmzFormGroupBuilder<TResponse>, private inputRef: SmzFormsBaseControl) {
    if (this.inputRef.validatorsPreset === null || this.inputRef.validatorsPreset === undefined) {
      this.inputRef.validatorsPreset = { isRequired: false, max: null, maxLength: null, min: null, minLength: null };
    }

    if (this.inputRef.advancedSettings === null || this.inputRef.advancedSettings === undefined) {
      this.inputRef.advancedSettings = { };
    }
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    columns?: SmzColumns): TInput {
    const template = getSmzTemplate(breakpoint, columns) as Record<string, unknown>;
    this.inputRef.template = { ...this.inputRef.template, ...template };
    return this.that;
  }

  public customizeStyles(styleClass: string): TInput {
    this.inputRef.styleClass = styleClass;
    return this.that;
  }

  public hide(condition?: boolean): TInput {
    this.inputRef.isVisible = condition ?? false;
    return this.that;
  }

  /**
   * Esconde o rótulo de cima do campo. No checkbox avulso o nome vai para o lado da caixa, qualquer que seja
   * `defaults.form.checkbox.labelPosition` do tema.
   */
  public hideLabel(): TInput {
    this.inputRef.hideLabel = true;
    return this.that;
  }

  public disable(condition?: boolean): TInput {
    this.inputRef.isDisabled = condition ?? true;
    return this.that;
  }

  public excludeFromResponse(): TInput {
    this.inputRef.advancedSettings.excludeFromResponse = true;
    return this.that;
  }

  public overrideResponseFormat(format: 'AppendIdSuffix' | 'IdOnly' | 'Raw'): TInput {
    this.inputRef.advancedSettings.overrideResponseFormat = format;
    return this.that;
  }

  public withConditionalTooltip(resolveMessage: (formValues: any) => string | null): SmzFormConditionalTooltipBuilder<TInput, TResponse> {
    return new SmzFormConditionalTooltipBuilder(this.that, this.inputRef, resolveMessage);
  }

  public withHelp(message: string): SmzFormTooltipHelpBuilder<TInput, TResponse> {
    return new SmzFormTooltipHelpBuilder(this.that, this.inputRef, message);
  }

  public withCustomTooltip(message: string): SmzFormCustomTooltipBuilder<TInput, TResponse> {
    return new SmzFormCustomTooltipBuilder(this.that, this.inputRef, message);
  }

  public withPopover(content: string): SmzFormPopoverBuilder<TInput, TResponse> {
    return new SmzFormPopoverBuilder(this.that, this.inputRef, content);
  }

  public setVisibilityCondition(inputDependencyName: string, reversed: boolean, conditions?: unknown[]): TInput {

    if (this.inputRef.visibilityFunction !== null && this.inputRef.visibilityFunction !== undefined) {
      throw Error('You cannot set visibility condition and visibility condition form data at the same time');
    }

    this.inputRef.visibilityDependsOn = {
      propertyName: inputDependencyName,
      reversed,
      condition: conditions?.length === 1 ? conditions[0] : null,
      conditions: conditions?.length > 1 ? conditions : null
    };
    return this.that;
  }

  public setVisibilityFunction(callback: (formValues: TResponse) => boolean): TInput {
    if (this.inputRef.visibilityDependsOn !== null && this.inputRef.visibilityDependsOn !== undefined) {
      throw Error('You cannot set visibility condition form data and visibility condition at the same time');
    }

    this.inputRef.visibilityFunction = callback;
    return this.that;
  }

  public addDataDependency(inputDependencyName: string, condition: 'some' | 'none', matchValues: unknown[], callback: (control: SmzFormsBaseControl) => void): TInput {

    if (this.inputRef.dataDependency === null || this.inputRef.dataDependency === undefined) {
      this.inputRef.dataDependency = [];
    }

    this.inputRef.dataDependency.push({
      propertyName: inputDependencyName,
      condition,
      matchValues,
      callback
    });

    return this.that;
  }

  public validators(): SmzFormInputValidatorBuilder<TInput, TResponse> {
    return new SmzFormInputValidatorBuilder(this.that, this.inputRef, this.groupBuilderRef);
  }

  public placeAt(position: 'after' | 'before', propertyName: string): TInput {

    if (propertyName === this.inputRef.propertyName) {
      throw Error('Source and destiny input cant be the same to placeAt');
    }

    const destinyIndex = position == 'after' ? this.groupBuilderRef.group.children.findIndex(x => x.propertyName === propertyName) + 1:
      this.groupBuilderRef.group.children.findIndex(x => x.propertyName === propertyName);

    if (destinyIndex == -1) {
      throw Error(`Destiny property ${propertyName} does not exist do place ${this.inputRef.propertyName} after`);
    }

    const sourceIndex = this.groupBuilderRef.group.children.findIndex(x => x.propertyName == this.inputRef.propertyName);

    if (position == 'after' && sourceIndex == destinyIndex || position == 'before' && sourceIndex == destinyIndex -1) {
      throw Error(`Input ${this.inputRef.propertyName} is already in the desired position`);
    }

    this.groupBuilderRef.group.children[sourceIndex] = null;

    this.groupBuilderRef.group.children.splice(destinyIndex, 0, this.inputRef);

    this.groupBuilderRef.group.children = this.groupBuilderRef.group.children.filter(x => x !== null && x !== undefined);

    return this.that;
  }

  public get group(): SmzFormGroupBuilder<TResponse> {
    return this.groupBuilderRef;
  }
}

export class SmzFormCalendarBuilder<TResponse> extends SmzFormInputBuilder<SmzFormCalendarBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _calendarInput: SmzCalendarControl) {
    super(groupBuilderRef, _calendarInput);

    _calendarInput.timeOnly = false;
    _calendarInput.showTime = false;
  }

  public enableTouchUI(): SmzFormCalendarBuilder<TResponse> {
    this._calendarInput.touchUI = true;
    return this;
  }

  public setDateFormat(format: string): SmzFormCalendarBuilder<TResponse> {
    this._calendarInput.dateFormat = format;
    return this;
  }

  public useTodayAsDefaultValue(): SmzFormCalendarBuilder<TResponse> {
    this._calendarInput.defaultValue = new Date();
    return this;
  }

  public useTimeOnly(): SmzFormCalendarBuilder<TResponse> {
    this._calendarInput.timeOnly = true;
    return this;
  }

  public useDateAndTime(): SmzFormCalendarBuilder<TResponse> {
    this._calendarInput.showTime = true;
    return this;
  }
}

export class SmzFormCheckboxBuilder<TResponse> extends SmzFormInputBuilder<SmzFormCheckboxBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _checkboxInput: SmzCheckBoxControl) {
    super(groupBuilderRef, _checkboxInput);
  }

  /**
   * Texto próprio ao lado da caixa. O nome do campo fica em cima (com `*`, ajuda e aviso), qualquer que seja a
   * posição do tema ou de `setLabelPosition`. Num campo obrigatório o `*` passa do nome para este texto.
   */
  public useLabel(label: string): SmzFormCheckboxBuilder<TResponse> {
    this._checkboxInput.showLabel = true;
    this._checkboxInput.label = label;
    return this;
  }

  /**
   * Posição do nome deste checkbox: `'inline'` (ao lado da caixa) ou `'above'` (em cima). Vence
   * `defaults.form.checkbox.labelPosition` do tema; `hideLabel()` e `useLabel()` vencem esta opção.
   */
  public setLabelPosition(position: SmzCheckBoxLabelPosition): SmzFormCheckboxBuilder<TResponse> {
    this._checkboxInput.labelPosition = position;
    return this;
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {

    if (this._checkboxInput.validatorsPreset?.isRequired && this._checkboxInput.showLabel) {
      this._checkboxInput.label = `${this._checkboxInput.label} *`;
      this._checkboxInput.name = this._checkboxInput.name.replace(' *', '');
    }

    return this.groupBuilderRef;
  }
}

export class SmzFormColorPickerBuilder<TResponse> extends SmzFormInputBuilder<SmzFormColorPickerBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _colorPickerInput: SmzColorPickerControl) {
    super(groupBuilderRef, _colorPickerInput);
  }
}

export class SmzFormCurrencyBuilder<TResponse> extends SmzFormInputBuilder<SmzFormCurrencyBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _currencyInput: SmzCurrencyControl) {
    super(groupBuilderRef, _currencyInput);
  }
}

export class SmzFormSwitchBuilder<TResponse> extends SmzFormInputBuilder<SmzFormSwitchBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _switchInput: SmzSwitchControl) {
    super(groupBuilderRef, _switchInput);
  }
}

export class SmzFormCheckboxGroupBuilder<T,TResponse> extends SmzFormInputBuilder<SmzFormCheckboxGroupBuilder<T,TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _checkboxGroupInput: SmzCheckBoxGroupControl<T>) {
    super(groupBuilderRef, _checkboxGroupInput);
  }

  public addOption(option: SimpleEntity<T>): SmzFormCheckboxGroupBuilder<T,TResponse> {
    this._checkboxGroupInput.options.push(option);
    return this;
  }
}

interface FormValueReactions<T> { propertyName: string, newValue: (option: T) => string }
interface FormDisableReactions<T> { propertyName: string, condition: (option: T) => boolean }
interface FormGroupReactions<T> { groupKey: string, visibility: (option: T) => boolean }

export class SmzFormDropdownBuilder<T, TResponse> extends SmzFormInputBuilder<SmzFormDropdownBuilder<T, TResponse>, TResponse> {
  protected override that = this;
  private _groupReactions: FormGroupReactions<any>[] = [];
  private _valueReactions: FormValueReactions<any>[] = [];
  private _statusReactions: FormDisableReactions<any>[] = [];

  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _dropdownInput: SmzDropDownControl<T>) {
    super(groupBuilderRef, _dropdownInput);
  }

  public addOption(option: SimpleEntity<T>): SmzFormDropdownBuilder<T,TResponse> {
    this._dropdownInput.options.push(option);
    return this;
  }

  public showFilter(): SmzFormDropdownBuilder<T,TResponse> {
    this._dropdownInput.showFilter = true;
    this._dropdownInput.autofocusFilter = false;
    return this;
  }

  public autofocusFilter(): SmzFormDropdownBuilder<T,TResponse> {

    if (!this._dropdownInput.showFilter) {
      throw Error('You need to call `showFilter` before enabling the autofocusFilter');
    }

    this._dropdownInput.autofocusFilter = true;

    return this;
  }

  public showClear(): SmzFormDropdownBuilder<T,TResponse> {
    this._dropdownInput.showClear = true;
    return this;
  }

  public addValueReaction<TOption>(propertyName: string, newValue: (option: TOption) => string): SmzFormDropdownBuilder<T,TResponse> {
    this._valueReactions.push({ propertyName, newValue });
    return this;
  }

  public addStatusReaction<TOption>(propertyName: string, condition: (option: TOption) => boolean): SmzFormDropdownBuilder<T,TResponse> {
    this._statusReactions.push({ propertyName, condition });
    return this;
  }

  public addGroupReaction<TOption>(groupKey: string, visibility: (option: TOption) => boolean): SmzFormDropdownBuilder<T,TResponse> {
    this._groupReactions.push({ groupKey, visibility });
    return this;
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {

    if (this._valueReactions.length > 0 || this._statusReactions.length > 0 || this._groupReactions.length > 0) {

      if (this.groupBuilderRef.formBuilderRef.formState.functions.customBehavior !== null
        && this.groupBuilderRef.formBuilderRef.formState.functions.customBehavior !== undefined) {
        throw Error('You need to call `reactive` because \'functions.customBehavior\' is already in use.');
      }

      const formsRepository = GlobalInjector.instance.get(SmzFormsRepositoryService);

      this.groupBuilderRef.formBuilderRef.formState.functions.customBehavior = (data, config, form): void => {

        if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
          console.log(`Reacting to input '${this._dropdownInput.propertyName}...'`);
        }

        let inputValue;

        if (this.groupBuilderRef.formBuilderRef.formState.behaviors.flattenResponse) {
          inputValue = SmzObjectUtils.resolveFieldData(data.data, `${this._dropdownInput.propertyName}Id`);
        }
        else {
          inputValue = SmzObjectUtils.resolveFieldData(data.data, this._dropdownInput.propertyName)?.id;
        }

        if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
          console.log('Reactive Input Found:', inputValue);
        }

        let option;

        if (inputValue !== null && inputValue !== undefined) {
          option = this._dropdownInput.options.find(x => x.id === inputValue);
        }

        if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
          console.log('Reactive Option Selected:', option);
        }

        // VALUE REACTIONS
        this._valueReactions.forEach(reaction => {

          const newValue = reaction.newValue(option as any);

          if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
            console.log(`Reactive Updating input: '${reaction.propertyName}' with newValue: '${newValue}'`);
          }

          form.patchValue({ [reaction.propertyName]: newValue }, { emitEvent: false });
        });

        // DISABLE REACTIONS
        this._statusReactions.forEach(reaction => {

          const newState = reaction.condition(option as any);

          let destinationInput;

          config.groups.forEach(group => {
            const match = group.children.find(x => x.propertyName === reaction.propertyName);
            if (match !== null && match !== undefined) {
              destinationInput = match;
            }
          });

          if (destinationInput !== null && destinationInput !== undefined) {
            destinationInput.isDisabled = newState;

            if (newState) {
              if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
                console.log(`Reactive Disabling input: '${reaction.propertyName}'`);
              }
              destinationInput.inputRefFormControl.disable({ emitEvent: false });
            }
            else {
              if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
                console.log(`Reactive Enabling input: '${reaction.propertyName}'`);
              }
              destinationInput.inputRefFormControl.enable({ emitEvent: false });
            }
          }
        });

        // GROUP REACTIONS
        this._groupReactions.forEach(reaction => {

          const newState = reaction.visibility(option as any);

          const destinationGroup = formsRepository.getAllGroups().find(x => x.group.key === reaction.groupKey);

          if (destinationGroup !== null && destinationGroup !== undefined) {

            destinationGroup.group.isHide = !newState;

            if (newState) {
              if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
                console.log(`Reactive hiding group: '${reaction.groupKey}'`);
              }
            }
            else {
              if (this.groupBuilderRef.formBuilderRef.formState.isDebug) {
                console.log(`Reactive showing group: '${reaction.groupKey}'`);
              }

            }

            formsRepository.applyChanges(destinationGroup.formId);

          }

        });

      };

    }

    return this.groupBuilderRef;
  }
}

export class SmzFormLinkedDropdownBuilder<T,TResponse> extends SmzFormInputBuilder<SmzFormLinkedDropdownBuilder<T,TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _linkedDropdownInput: SmzLinkedDropDownControl<T>) {
    super(groupBuilderRef, _linkedDropdownInput);
  }

  public addOption(option: SimpleParentEntity<T>): SmzFormLinkedDropdownBuilder<T,TResponse> {
    this._linkedDropdownInput.options.push(option);
    return this;
  }

  public showFilter(): SmzFormLinkedDropdownBuilder<T,TResponse> {
    this._linkedDropdownInput.showFilter = true;
    this._linkedDropdownInput.autofocusFilter = false;
    return this;
  }

  public autofocusFilter(): SmzFormLinkedDropdownBuilder<T,TResponse> {

    if (!this._linkedDropdownInput.showFilter) {
      throw Error('You need to call `showFilter` before enabling the autofocusFilter');
    }

    this._linkedDropdownInput.autofocusFilter = true;

    return this;
  }

  public showClear(): SmzFormLinkedDropdownBuilder<T,TResponse> {
    this._linkedDropdownInput.showClear = true;
    return this;
  }

}

export class SmzFormLinkedMultiselectBuilder<T,TResponse> extends SmzFormInputBuilder<SmzFormLinkedMultiselectBuilder<T,TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _linkedMultiselectInput: SmzLinkedMultiSelectControl<T>) {
    super(groupBuilderRef, _linkedMultiselectInput);
  }

  public addOption(option: SimpleParentEntity<T>): SmzFormLinkedMultiselectBuilder<T,TResponse> {
    this._linkedMultiselectInput.options.push(option);
    return this;
  }

  public showFilter(): SmzFormLinkedMultiselectBuilder<T,TResponse> {
    this._linkedMultiselectInput.showFilter = true;
    this._linkedMultiselectInput.autofocusFilter = false;
    return this;
  }

  public autofocusFilter(): SmzFormLinkedMultiselectBuilder<T,TResponse> {

    if (!this._linkedMultiselectInput.showFilter) {
      throw Error('You need to call `showFilter` before enabling the autofocusFilter');
    }

    this._linkedMultiselectInput.autofocusFilter = true;

    return this;
  }

  public showClear(): SmzFormLinkedMultiselectBuilder<T,TResponse> {
    this._linkedMultiselectInput.showClear = true;
    return this;
  }

}

export class SmzFormMultiselectBuilder<T,TResponse> extends SmzFormInputBuilder<SmzFormMultiselectBuilder<T,TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _multiselectInput: SmzMultiSelectControl<T>) {
    super(groupBuilderRef, _multiselectInput);
  }

  public addOption(option: SimpleEntity<T>): SmzFormMultiselectBuilder<T,TResponse> {
    this._multiselectInput.options.push(option);
    return this;
  }

  public showFilter(): SmzFormMultiselectBuilder<T,TResponse> {
    this._multiselectInput.showFilter = true;
    this._multiselectInput.autofocusFilter = false;
    return this;
  }

  public autofocusFilter(): SmzFormMultiselectBuilder<T,TResponse> {

    if (!this._multiselectInput.showFilter) {
      throw Error('You need to call `showFilter` before enabling the autofocusFilter');
    }

    this._multiselectInput.autofocusFilter = true;

    return this;
  }

  public showClear(): SmzFormMultiselectBuilder<T,TResponse> {
    this._multiselectInput.showClear = true;
    return this;
  }
}

export class SmzFormRadioGroupBuilder<T,TResponse> extends SmzFormInputBuilder<SmzFormRadioGroupBuilder<T,TResponse> , TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _radioGroupInput: SmzRadioControl<T>) {
    super(groupBuilderRef, _radioGroupInput);
  }

  public addOption(option: SimpleEntity<T>): SmzFormRadioGroupBuilder<T,TResponse> {
    this._radioGroupInput.options.push(option);
    return this;
  }
}

export class SmzFormNumberBuilder<TResponse> extends SmzFormInputBuilder<SmzFormNumberBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _numberInput: SmzNumberControl) {
    super(groupBuilderRef, _numberInput);

    this._numberInput.minFractionDigits = 0;
    this._numberInput.useGrouping = false;
  }

  public setFraction(minFractionDigits: number = 0, maxFractionDigits: number): SmzFormNumberBuilder<TResponse> {
    this._numberInput.minFractionDigits = minFractionDigits;
    this._numberInput.maxFractionDigits = maxFractionDigits;

    this._numberInput.useFraction = true;
    return this;
  }

  public useGrouping(): SmzFormNumberBuilder<TResponse> {
    this._numberInput.useGrouping = true;
    this._numberInput.useFraction = true;

    return this;
  }

  public setLocale(locale: 'pt-BR'): SmzFormNumberBuilder<TResponse> {
    this._numberInput.locale = 'pt-BR';
    this._numberInput.useFraction = true;
    return this;
  }

}

export class SmzFormTextAreaBuilder<TResponse> extends SmzFormInputBuilder<SmzFormTextAreaBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _textAreaInput: SmzTextAreaControl) {
    super(groupBuilderRef, _textAreaInput);
  }

  public setRows(rows: number): SmzFormTextAreaBuilder<TResponse> {
    this._textAreaInput.textAreaRows = rows;
    return this;
  }

  public setSaveFormat(format: SmzTextPattern): SmzFormTextAreaBuilder<TResponse> {
    if (format !== SmzTextPattern.NONE) this._textAreaInput.exportPattern = format;
    return this;
  }
}

export class SmzFormContentMaskBuilder<TResponse> extends SmzFormInputBuilder<SmzFormContentMaskBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _contentMaskInput: SmzContentMaskControl) {
    super(groupBuilderRef, _contentMaskInput);
  }

  public setRows(rows: number): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.textAreaRows = rows;
    return this;
  }

  public setQuickAction(triggerKeyCode: number, callback: () => {}): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.quickActions.push({ keycode: triggerKeyCode, callback });
    return this;
  }

  // public changeVariableId(variableId: string): SmzFormContentMaskBuilder<TResponse> {
  //   this._contentMaskInput.variableId = variableId;
  //   return this;
  // }

  public setInputClass(classStyle: string): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.inputClass = classStyle;
    return this;
  }

  public setTagClass(classStyle: string): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.tagClass = classStyle;
    return this;
  }

  public setVariable(begin: string, end: string): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.variableBegin = begin;
    this._contentMaskInput.variableEnd = end;
    return this;
  }

  public exportHtmlNewLine(): SmzFormContentMaskBuilder<TResponse> {
    this._contentMaskInput.exportHtmlNewLine = true;
    return this;
  }

}


export class SmzFormTextBuilder<TResponse> extends SmzFormInputBuilder<SmzFormTextBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _textInput: SmzTextControl) {
    super(groupBuilderRef, _textInput);
  }

  public override hideLabel(): SmzFormTextBuilder<TResponse> {
    this._textInput.hideName = true;
    return this;
  }

  public setSaveFormat(format: SmzTextPattern): SmzFormTextBuilder<TResponse> {
    if (format !== SmzTextPattern.NONE) this._textInput.exportPattern = format;
    return this;
  }

  public autoFocus(): SmzFormTextBuilder<TResponse> {
    this._textInput.autoFocus = true;
    return this;
  }
}


export class SmzFormTextButtonBuilder<TResponse> extends SmzFormInputBuilder<SmzFormTextButtonBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _textButtonInput: SmzTextButtonControl) {
    super(groupBuilderRef, _textButtonInput);
  }

  public override hideLabel(): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.hideName = true;
    return this;
  }

  public useLabel(label: string): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.label = label;
    this._textButtonInput.icon = null;
    return this;
  }

  public useIcon(icon: string): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.label = null;
    this._textButtonInput.icon = icon;
    return this;
  }

  public setPlaceholder(placeholder: string): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.placeholder = placeholder;
    return this;
  }

  public setStyle(styleClass: string): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.styleClass = styleClass;
    return this;
  }

  /** Severidade do botão ao lado do campo. Padrão: `primary`. */
  public setSeverity(severity: SmzButtonSeverity): SmzFormTextButtonBuilder<TResponse> {
    this._textButtonInput.severity = severity;
    return this;
  }

}

export class SmzFormFileBuilder<TResponse> extends SmzFormInputBuilder<SmzFormFileBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _fileInput: SmzFileControl) {
    super(groupBuilderRef, _fileInput);
  }

  public setDefaultFile(base64: string, filename: string, mimetype: string): SmzFormFileBuilder<TResponse> {
    this._fileInput.defaultValue = base64;
    this._fileInput.defaultValueFilename = filename;
    this._fileInput.defaultValueMimetype = mimetype;
    return this;
  }

  public acceptImages(): SmzFormFileBuilder<TResponse> {
    if(this._fileInput.fileAccept == null) {
      this._fileInput.fileAccept = 'image/*';
    }
    else {
      this._fileInput.fileAccept += ',image/*';
    }
    return this;
  }

  public acceptPdf(): SmzFormFileBuilder<TResponse> {
    if(this._fileInput.fileAccept == null) {
      this._fileInput.fileAccept = 'application/pdf';
    }
    else {
      this._fileInput.fileAccept += ',application/pdf';
    }
    return this;
  }

  public acceptXlsx(): SmzFormFileBuilder<TResponse> {
    if(this._fileInput.fileAccept == null) {
      this._fileInput.fileAccept = '.xlsx, .xls';
    }
    else {
      this._fileInput.fileAccept += ',.xlsx,.xls';
    }
    return this;
  }

  public acceptCsv(): SmzFormFileBuilder<TResponse> {
    if(this._fileInput.fileAccept == null) {
      this._fileInput.fileAccept = 'application/csv';
    }
    else {
      this._fileInput.fileAccept += ',application/csv';
    }
    return this;
  }

  public accept(formats: string): SmzFormFileBuilder<TResponse> {
    if (this._fileInput.fileAccept !== null && this._fileInput.fileAccept !== undefined) {
      throw Error('This method can´t be used together with other accept method.');
    }
    this._fileInput.fileAccept = formats;
    return this;
  }

  public useBinaryFormat(): SmzFormFileBuilder<TResponse> {
    this._fileInput.outputFormat = 'file';
    return this;
  }

  public maxSize(size: number): SmzFormFileBuilder<TResponse> {
    this._fileInput.maxFileSize = size;
    return this;
  }

  public thumbnailSize(size: string): SmzFormFileBuilder<TResponse> {
    this._fileInput.thumbnailSize = size;
    return this;
  }

  public disableZoom(): SmzFormFileBuilder<TResponse> {
    this._fileInput.allowZoom = false;
    return this;
  }

  public hideFileSize(): SmzFormFileBuilder<TResponse> {
    this._fileInput.showFileSize = false;
    return this;
  }

  public dragIconClass(className: string): SmzFormFileBuilder<TResponse> {
    this._fileInput.dragIconClass = className;
    return this;
  }

  public inputMessage(message: string): SmzFormFileBuilder<TResponse> {
    this._fileInput.inputMessage = message;
    return this;
  }

  public maxDisplayName(length: number, separator: string = '...'): SmzFormFileBuilder<TResponse> {
    this._fileInput.shortenLength = length;
    this._fileInput.shortenSeparator = separator;
    return this;
  }

  public useGlobalLoader(): SmzFormFileBuilder<TResponse> {
    this._fileInput.useGlobalLoader = true;
    return this;
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {
    if(this._fileInput.outputFormat === 'file' && this._fileInput.useGlobalLoader) {
      throw Error('There is no need to call \'useGlobalLoader\' while using Binary File.');
    }

    return this.groupBuilderRef;
  }

}

export class SmzFormListBuilder<TResponse> extends SmzFormInputBuilder<SmzFormListBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _listInput: SmzListControl) {
    super(groupBuilderRef, _listInput);

    const textInput: SmzTextControl = {
      propertyName: 'name', name: 'nome', type: SmzControlType.TEXT, hideName: true,
      validatorsPreset: { isRequired: true },
      advancedSettings: { validators: [MustBeUnique(this._listInput.options)], validationMessages: [{ type: 'unique', message: 'Já existe um item com esse dado.' }] },
      template: { large: { row: 12 } },
    };

    this._listInput.crud.inputData = textInput;
  }

  public addOption(option: string): SmzFormListBuilder<TResponse> {
    this._listInput.options.push(option);
    return this;
  }

  public showFilter(): SmzFormListBuilder<TResponse> {
    this._listInput.showFilter = true;
    return this;
  }

  public allowBatchCreation(): SmzFormListBuilder<TResponse> {
    this._listInput.allowBatchCreation = true;
    return this;
  }

  public height(height: string): SmzFormListBuilder<TResponse> {
    this._listInput.height = height;
    return this;
  }

  public useDialogEditMode(): SmzFormListBuilder<TResponse> {
    this._listInput.editMode = 'dialog';
    return this;
  }

  public override hideLabel(): SmzFormListBuilder<TResponse> {
    this._listInput.hideName = true;
    return this;
  }

  public confirmBeforeRemoveItem(): SmzFormListBuilder<TResponse> {
    this._listInput.askBeforeRemoveItem = true;
    return this;
  }

  public setEmptyMessage(message: string): SmzFormListBuilder<TResponse> {
    this._listInput.emptyMessage = message;
    return this;
  }

  public allowOnlyUniqueData(): SmzFormListBuilder<TResponse> {
    this._listInput.crud.validateForUniqueValues = true;
    return this;
  }

  public setLimitCount(max: number): SmzFormListBuilder<TResponse> {
    this._listInput.limitCount = max;
    return this;
  }

  public appendNewItemToEnd(): SmzFormListBuilder<TResponse> {
    this._listInput.crud.insertAtBeginning = false;
    return this;
  }

  public useFractionNumberInput(label: string = 'Dado', digits: number = 2): SmzFormListBuilder<TResponse> {

    const numberInput: SmzNumberControl = {
      propertyName: 'name', name: label, type: SmzControlType.NUMBER,
      template: { large: { row: 12 } },
      locale: this._listInput.crud.inputLocale,
      useFraction: true,
      minFractionDigits: digits,
      maxFractionDigits: digits,
      autoFocus: true
    };

    this._listInput.crud.inputData = numberInput;
    this._listInput.crud.digitsInfo = `1.${digits}-${digits}`;
    this._listInput.crud.inputType = 'float';

    return this;
  }

  public useNumberInput(label: string = 'Dado'): SmzFormListBuilder<TResponse> {

    const numberInput: SmzNumberControl = {
      propertyName: 'name', name: label, type: SmzControlType.NUMBER,
      template: { large: { row: 12 } },
      useFraction: false,
      autoFocus: true
    };

    this._listInput.crud.inputData = numberInput;

    return this;
  }

  public buttons(): SmzFormListButtonsBuilder<TResponse> {
    return new SmzFormListButtonsBuilder<TResponse>(this, this._listInput);
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {
    if (this._listInput.allowBatchCreation && this._listInput.crud?.inputData?.type === SmzControlType.NUMBER) {
      throw Error('You cannot call allowBatchCreation while using a number list input');
    }

    this._listInput.styleClass += 'smz_inputRef_list ';

    if (!this._listInput.showAddButton && !this._listInput.showSortButton && !this._listInput.showClearButton) {
      this._listInput.styleClass += 'smz_inputRef_list-hide-header ';
    }

    return this.groupBuilderRef;
  }
}

export class SmzFormListButtonsBuilder<TResponse> {
  private _allEnabled = false;
  constructor(public _listBuilder: SmzFormListBuilder<TResponse>, private _listInput: SmzListControl) {
  }

  public add(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'add\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showAddButton = true;
    this._allEnabled = null;
    return this;
  }

  public remove(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'remove\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showRemoveButton = true;
    this._allEnabled = null;
    return this;
  }

  public edit(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'edit\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showEditButton = true;
    this._allEnabled = null;
    return this;
  }

  public sort(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'sort\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showSortButton = true;
    this._allEnabled = null;
    return this;
  }

  public move(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'move\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showMoveButton = true;
    this._allEnabled = null;
    return this;
  }

  public clear(): SmzFormListButtonsBuilder<TResponse> {
    if (this._allEnabled) {
      throw Error('You cannot call \'clear\' because you set all buttons to be visible in the input list control');
    }
    this._listInput.showClearButton = true;
    this._allEnabled = null;
    return this;
  }

  public all(): SmzFormListButtonsBuilder<TResponse> {

    if (this._allEnabled == null) {
      throw Error('You cannot call \'all\' because you already set other button manually in the input list control');
    }

    this._allEnabled = false;

    this.add();
    this.remove();
    this.edit();
    this.sort();
    this.move();
    this.clear();

    this._allEnabled = true;

    return this;
  }

  public get list(): SmzFormListBuilder<TResponse> {
    return this._listBuilder;
  }
}

export class SmzFormMaskBuilder<TResponse> extends SmzFormInputBuilder<SmzFormMaskBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _maskInput: SmzMaskControl) {
    super(groupBuilderRef, _maskInput);
  }

  public mask(mask: string): SmzFormMaskBuilder<TResponse> {
    this._maskInput.mask = mask;
    return this;
  }

  public characterPattern(pattern: string): SmzFormMaskBuilder<TResponse> {
    this._maskInput.characterPattern = pattern;
    return this;
  }

  public exportPattern(pattern: SmzTextPattern): SmzFormMaskBuilder<TResponse> {
    this._maskInput.exportPattern = pattern;
    return this;
  }

  public unmask(): SmzFormMaskBuilder<TResponse> {
    this._maskInput.unmask = true;
    return this;
  }
}

export class SmzFormPasswordBuilder<TResponse> extends SmzFormInputBuilder<SmzFormPasswordBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _passwordInput: SmzPasswordControl) {
    super(groupBuilderRef, _passwordInput);
  }

  public setFeedback(): SmzFormPasswordBuilder<TResponse> {
    this._passwordInput.feedback = true;
    return this;
  }

  public enableToggleMask(): SmzFormPasswordBuilder<TResponse> {
    this._passwordInput.toggleMask = true;
    return this;
  }

  public setStrengthRegex(medium: string, strong: string): SmzFormPasswordBuilder<TResponse> {
    this._passwordInput.mediumRegex = medium;
    this._passwordInput.strongRegex = strong;
    return this;
  }
}

export class SmzFormInputValidatorBuilder<TInput, TResponse>
  extends SmzBuilderUtilities<SmzFormInputValidatorBuilder<TInput, TResponse>> {
  protected override that = this;
  constructor(public inputRefBuilder: TInput, private inputRef: SmzFormsBaseControl, public groupBuilderRef: SmzFormGroupBuilder<TResponse>) {
    super();

    const previousValidatorsPreset = inputRef.validatorsPreset;
    inputRef.validatorsPreset = {
      isRequired: false,
      max: null,
      maxLength: null,
      min: null,
      minLength: null,
      ...previousValidatorsPreset
    };

    inputRef.advancedSettings = {
      validators: [],
      validationMessages: [],
      ...inputRef.advancedSettings
    };

  }

  public required(): SmzFormInputValidatorBuilder<TInput, TResponse> {
    this.inputRef.validatorsPreset.isRequired = true;
    if(this.inputRef.type == SmzControlType.CALENDAR) {
      (this.inputRef as SmzCalendarControl).showButtonBar = false;
    }

    if (!this.inputRef.name.endsWith('*')) this.inputRef.name = `${this.inputRef.name} *`;
    return this;
  }

  public length(min: number, max: number): SmzFormInputValidatorBuilder<TInput, TResponse> {
    this.inputRef.validatorsPreset.minLength = min;
    this.inputRef.validatorsPreset.maxLength = max;
    return this;
  }

  public range(min: number, max: number): SmzFormInputValidatorBuilder<TInput, TResponse> {
    this.inputRef.validatorsPreset.min = min;
    this.inputRef.validatorsPreset.max = max;
    return this;
  }

  public custom(validator: ValidatorFn, name?: string, message?: string): SmzFormInputValidatorBuilder<TInput, TResponse> {
    this.inputRef.advancedSettings.validators.push(validator);

    if ((name !== null && name !== undefined) && (message !== null && message !== undefined)) {
      this.inputRef.advancedSettings.validationMessages.push({ type: name, message });
    }

    return this;
  }

  public email(): SmzFormInputValidatorBuilder<TInput, TResponse> {
    this.inputRef.advancedSettings.validators.push(Validators.email);
    this.inputRef.advancedSettings.validationMessages.push({ type: 'email', message: 'Email com formato inválido.' });

    return this;
  }

  // public get group(): SmzFormGroupBuilder<TResponse> {
  //   return this.groupBuilderRef;
  // }

  public get input(): TInput {
    return this.inputRefBuilder;
  }
}

/** Template de um breakpoint. Sem numero de colunas assume 12 (largura toda), o que o legado `col-auto` fazia na pratica. */
export function getSmzTemplate(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE', columns?: SmzColumns | null): SmzTemplate {
  const row: SmzColumns = columns ?? 12;
  switch (breakpoint) {
  case 'EXTRA_SMALL':
    return { extraSmall: { row } };
  case 'SMALL':
    return { small: { row } };
  case 'MEDIUM':
    return { medium: { row } };
  case 'LARGE':
    return { large: { row } };
  case 'EXTRA_LARGE':
    return { extraLarge: { row } };
  default:
    return {};
  }
}

export class SmzFormTagAreaBuilder<TResponse> extends SmzFormInputBuilder<SmzFormTagAreaBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _tagAreaInput: SmzTagAreaControl) {
    super(groupBuilderRef, _tagAreaInput);
  }

  public setRows(rows: number): SmzFormTagAreaBuilder<TResponse> {
    this._tagAreaInput.textAreaRows = rows;
    return this;
  }

  public setSaveFormat(format: SmzTextPattern): SmzFormTagAreaBuilder<TResponse> {
    if (format !== SmzTextPattern.NONE) this._tagAreaInput.exportPattern = format;
    return this;
  }

  public setTagCharacters(open: string, close: string): SmzFormTagAreaBuilder<TResponse> {
    const config = this._tagAreaInput.config;
    if (config == null) {
      this._tagAreaInput.config = { tagCharacteres: { open, close }, options: [] };
    }
    else {
      this._tagAreaInput.config.tagCharacteres = { open, close };
    }
    return this;
  }

  public addOption(key: string, data: SmzSmartTagData[]): SmzFormTagAreaBuilder<TResponse> {
    const config = this._tagAreaInput.config;
    if (config == null) {
      this._tagAreaInput.config = { tagCharacteres: null, options: [] };
    }

    this._tagAreaInput.config.options.push({ key, data });
    return this;
  }
}

export class SmzFormAutocompleteTagAreaBuilder<TResponse> extends SmzFormInputBuilder<SmzFormAutocompleteTagAreaBuilder<TResponse>, TResponse> {
  protected override that = this;
  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _tagAreaInput: SmzAutocompleteTagAreaControl) {
    super(groupBuilderRef, _tagAreaInput);
  }

  public setRows(rows: number): SmzFormAutocompleteTagAreaBuilder<TResponse> {
    this._tagAreaInput.textAreaRows = rows;
    return this;
  }

  public allowCustomValues(): SmzFormAutocompleteTagAreaBuilder<TResponse> {
    this._tagAreaInput.allowCustomValues = true;
    return this;
  }

  public setSaveFormat(format: SmzTextPattern): SmzFormAutocompleteTagAreaBuilder<TResponse> {
    if (format !== SmzTextPattern.NONE) this._tagAreaInput.exportPattern = format;
    return this;
  }

  public setTagCharacters(open: string, close: string): SmzFormAutocompleteTagAreaBuilder<TResponse> {
    const config = this._tagAreaInput.config;
    if (config == null) {
      this._tagAreaInput.config = { tagCharacteres: { open, close }, options: [] };
    }
    else {
      this._tagAreaInput.config.tagCharacteres = { open, close };
    }
    return this;
  }

  public addOption(key: string): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    return new SmzFormAutocompleteTagAreaOptionBuilder<TResponse>(this, this._tagAreaInput, key);
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {
    return this.groupBuilderRef;
  }
}

export class SmzFormAutocompleteTagAreaOptionBuilder<TResponse> extends SmzBuilderUtilities<SmzFormAutocompleteTagAreaOptionBuilder<TResponse>> {
  protected override that = this;
  private _option: SmzSmartAutocompleteTagOption;
  constructor(protected _parent: SmzFormAutocompleteTagAreaBuilder<TResponse>, private _tagAreaInput: SmzAutocompleteTagAreaControl, private key: string) {
    super();

    this._option = {
      key,
      searchTriggerLength: 2,
      emptyMessage: '',
      dataSourceDisplayName: null,
      searchDispatchCallback: null,
      searchResults$: null,
      suggestions: [],
      selected: null
    };

    this._tagAreaInput.config.options.push(this._option);
  }

  public setSearchTriggerLength(charactersCount: number): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    this._option.searchTriggerLength = charactersCount;
    return this;
  }

  public setEmptyMessage(emptyMessage: string): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    this._option.emptyMessage = emptyMessage;
    return this;
  }

  public setLabel(text: string): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    this._option.dataSourceDisplayName = text;
    return this;
  }

  public setSearchTrigger(callback: (query: string) => any): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    this._option.searchDispatchCallback = callback;
    return this;
  }

  public setSearchResults(selector$: Observable<string[]>): SmzFormAutocompleteTagAreaOptionBuilder<TResponse> {
    this._option.searchResults$ = selector$;
    return this;
  }

  public get input(): SmzFormAutocompleteTagAreaBuilder<TResponse> {

    if (this._option.searchDispatchCallback == null) {
      throw Error('You need to call \'setSearchTrigger\' and setup a callback to that triggers the dispatch action');
    }

    if (this._option.searchResults$ == null) {
      throw Error('You need to call \'setSearchResults\' and set a selector with the results');
    }

    return this._parent;
  }
}

export class SmzFormTreeBuilder<T, TResponse> extends SmzFormInputBuilder<SmzFormTreeBuilder<T, TResponse>, TResponse> {
  protected override that = this;

  constructor(public override groupBuilderRef: SmzFormGroupBuilder<TResponse>, public _treeInput: SmzTreeControl<T>) {
    super(groupBuilderRef, _treeInput);

    if (this._treeInput.options == null) {
      this._treeInput.options = [];
    }
  }

  // Método para adicionar um nó individual ao Tree
  public addTreeNode(node: SmzTreeNode<T>): SmzFormTreeBuilder<T, TResponse> {
    // Inicializa o array de nós se estiver vazio
    if (this._treeInput.options.length === 0) {
      this._treeInput.options.push({ parentId: null, data: [] });
    }

    // Obtém o primeiro nó do array para adição
    const treeData = getFirstElement(this._treeInput.options);

    // Adiciona o novo nó ao array de dados
    treeData.data.push(node);

    return this;
  }

  // Método para adicionar múltiplos nós parentes
  public addParentTreeNodes(parents: ParentEntity<string, SmzTreeNode<T>>[]): SmzFormTreeBuilder<T, TResponse> {
    // Adiciona os nós parentes ao array de nós
    this._treeInput.options.push(...parents);

    return this;
  }

  // Define a propriedade de dependência para o Tree
  public setTreeDependency(dependencyPropertyName: string): SmzFormTreeBuilder<T, TResponse> {
    this._treeInput.dependsOn = {
      propertyName: dependencyPropertyName,
      formId: this.groupBuilderRef.formBuilderRef.formState.formId
    };
    return this;
  }

  // Prepara o Tree para transformação de dados
  public initializeDataTransformation(): SmzDataSourceTreeBuilder<SmzFormTreeBuilder<T, TResponse>> {
    // Cria uma nova instância do construtor de árvore com transformação de dados
    return new SmzDataSourceTreeBuilder<SmzFormTreeBuilder<T, TResponse>>(this, this._treeInput.content);
  }

  // Adiciona dados transformados ao Tree
  public addRawData(data: T[]): SmzFormTreeBuilder<T, TResponse> {
    // Verifica se a transformação de dados foi inicializada
    if (this._treeInput.content.dataTransform == null) {
      throw Error('You need to call initializeDataTransformation() before calling addRawData()');
    }

    // Inicializa o array de nós se estiver vazio
    if (this._treeInput.options.length === 0) {
      this._treeInput.options.push({ parentId: null, data: [] });
    }

    // Obtém o primeiro nó do array para adição
    const treeData = getFirstElement(this._treeInput.options);

    // Transforma e adiciona os dados ao nó
    const node = this._treeInput.content.dataTransform(data);
    treeData.data.push(...node);

    return this;
  }

  // Adiciona dados parentes transformados ao Tree
  public addParentRawData(parents: ParentEntity<string, T>[]): SmzFormTreeBuilder<T, TResponse> {
    // Verifica se a transformação de dados foi inicializada
    if (this._treeInput.content.dataTransform == null) {
      throw Error('You need to call initializeDataTransformation() before calling addParentRawData()');
    }

    // Prepara os nós parentes transformados para adição
    const parentNodes: ParentEntity<string, SmzTreeNode<T>>[] = [];
    parents?.forEach(element => {
      parentNodes.push({
        parentId: element.parentId,
        data: this._treeInput.content.dataTransform(element.data)
      });
    });

    // Adiciona os nós parentes ao array de nós
    this._treeInput.options.push(...parentNodes);

    return this;
  }

  public showFilter(): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.showFilter = true;
    this._treeInput.autofocusFilter = false;
    return this;
  }

  public setHeightInPixel(height: number): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.scrollHeight = `${height}px`;
    return this;
  }

  public useChipSeparator(): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.display = 'chip';
    return this;
  }

  public allowMultiple(): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.selectionMode = 'multiple';
    return this;
  }

  public allowCheckbox(): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.selectionMode = 'checkbox';
    return this;
  }

  public setDefaultValue(value: T | SimpleEntity<T>): SmzFormTreeBuilder<T,TResponse> {
    if (this._treeInput.selectionMode !== 'single') {
      throw Error('You can\'t call setDefaultValue for a Multiple or Checkbox Tree Input');
    }

    if (value !== null && value !== undefined) {
      this._treeInput.defaultValue = [value];
    }

    return this;
  }

  public setDefaultValues(values: T[] | SimpleEntity<T>[]): SmzFormTreeBuilder<T,TResponse> {
    if (this._treeInput.selectionMode === 'single') {
      throw Error('You can\'t call setDefaultValues for a Single Tree Input');
    }

    if (values !== null && values !== undefined && isArray(values)) {
      this._treeInput.defaultValue = values;
    }

    return this;
  }

  public autofocusFilter(): SmzFormTreeBuilder<T,TResponse> {

    if (!this._treeInput.showFilter) {
      throw Error('You need to call `showFilter` before enabling the autofocusFilter');
    }

    this._treeInput.autofocusFilter = true;

    return this;
  }

  public showClear(): SmzFormTreeBuilder<T,TResponse> {
    this._treeInput.showClear = true;
    return this;
  }

  public utilities(): SmzTreeNodeUtilityBuilder<SmzFormTreeBuilder<T, TResponse>> {

    if (this._treeInput.options == null) {
      throw Error('You can\'t call utilities without data. Please call \'addTreeNode\', \'addParentTreeNodes\', \'addRawData\' or \'addParentRawData\' before calling utilities()');
    }

    return new SmzTreeNodeUtilityBuilder<SmzFormTreeBuilder<T, TResponse>>(this, this._treeInput.options, null);
  }

  public override get group(): SmzFormGroupBuilder<TResponse> {

    if (this._treeInput.options?.length > 0) {

      this._treeInput.allTypes = [];

      this._treeInput.options?.forEach(option => {
        const allOptionTypes = extractUniqueTypesFromNodes(option.data);

        allOptionTypes.forEach(optionType => {
          if (!this._treeInput.allTypes.includes(optionType)) {
            this._treeInput.allTypes.push(optionType);
          }
        });

      });
    }

    return this.groupBuilderRef;
  }
}

function extractUniqueTypesFromNodes(nodes: SmzTreeNode<unknown>[]): string[] {
  const types: string[] = [];

  function traverseAndCollectTypes(currentNode: SmzTreeNode<unknown>) {
    const templateKey =
      currentNode.type != null && String(currentNode.type).length > 0
        ? currentNode.type
        : 'default';

    if (!types.includes(templateKey)) {
      types.push(templateKey);
    }

    currentNode.children?.forEach(childNode => {
      if (childNode != null) {
        traverseAndCollectTypes(childNode);
      }
    });
  }

  // Inicia a travessia para cada nodo raiz no array
  nodes.forEach(node => {
    if (node != null) {
      traverseAndCollectTypes(node);
    }
  });

  return types;
}