import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { SmzFormBuilder, SmzColumns } from '@ngx-smz/core';
import type { SmzForm } from '@ngx-smz/core';
import { of } from 'rxjs';

import type { JsonRenderTreeNode } from '../types/json-render-spec.types';
import type { SmzValidatorsConfig } from '../types/json-render-spec.types';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStringProp(props: Record<string, unknown> | undefined, key: string): string | undefined {
  if (props === undefined) {
    return undefined;
  }

  const value = props[key];

  if (typeof value !== 'string') {
    return undefined;
  }

  return value;
}

function readDeclarativeValidators(props: Record<string, unknown> | undefined): SmzValidatorsConfig | undefined {
  if (props === undefined) {
    return undefined;
  }

  const raw = props['validators'];

  if (!isPlainObject(raw)) {
    return undefined;
  }

  return raw as SmzValidatorsConfig;
}

/**
 * Maps declarative JSON validators to Angular `ValidatorFn`s (FR-005).
 */
export function createAngularValidatorsFromDeclarative(config: SmzValidatorsConfig | undefined): ValidatorFn[] {
  const validators: ValidatorFn[] = [];

  if (config === undefined) {
    return validators;
  }

  if (config.required === true) {
    validators.push(Validators.required);
  }

  if (config.email === true) {
    validators.push(Validators.email);
  }

  if (config.minLength != null && config.maxLength != null) {
    validators.push(Validators.minLength(config.minLength));
    validators.push(Validators.maxLength(config.maxLength));
  }
  else {
    if (config.minLength != null) {
      validators.push(Validators.minLength(config.minLength));
    }

    if (config.maxLength != null) {
      validators.push(Validators.maxLength(config.maxLength));
    }
  }

  if (config.min != null) {
    validators.push(Validators.min(config.min));
  }

  if (config.max != null) {
    validators.push(Validators.max(config.max));
  }

  return validators;
}

type GroupBuilder = ReturnType<SmzFormBuilder<Record<string, unknown>>['group']>;

const FORM_GROUP_LAYOUT_BREAKPOINTS = [
  'EXTRA_SMALL',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'EXTRA_LARGE',
] as const;

const FORM_GROUP_LAYOUT_COLS = [
  'col-1',
  'col-2',
  'col-3',
  'col-4',
  'col-5',
  'col-6',
  'col-7',
  'col-8',
  'col-9',
  'col-10',
  'col-11',
  'col-12',
] as const;

type FormGroupLayoutBreakpoint = (typeof FORM_GROUP_LAYOUT_BREAKPOINTS)[number];
type FormGroupLayoutCol = (typeof FORM_GROUP_LAYOUT_COLS)[number];

/** O protocolo JSON continua a aceitar `col-N`; o builder (21.10) recebe o numero de colunas. */
function formGroupLayoutColumns(col: FormGroupLayoutCol): SmzColumns {
  return Number(col.slice('col-'.length)) as SmzColumns;
}


function isFormGroupLayoutBreakpoint(value: string): value is FormGroupLayoutBreakpoint {
  return (FORM_GROUP_LAYOUT_BREAKPOINTS as readonly string[]).includes(value);
}

function isFormGroupLayoutCol(value: string): value is FormGroupLayoutCol {
  return (FORM_GROUP_LAYOUT_COLS as readonly string[]).includes(value);
}

type ValidatorWithSmzFieldInput = {
  input: {
    disable: (condition?: boolean) => unknown;
    hide: (condition?: boolean) => unknown;
    hideLabel: () => unknown;
    customizeStyles: (styleClass: string) => unknown;
    group: GroupBuilder;
  };
};

function finishFieldWithCommonProps(validatorBuilder: ValidatorWithSmzFieldInput, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const input = validatorBuilder.input;
  const fieldProps = fieldNode.props ?? {};

  if (fieldProps['isVisible'] === false) {
    input.hide();
  }

  if (fieldProps['isDisabled'] === true) {
    input.disable();
  }

  if (fieldProps['hideLabel'] === true) {
    input.hideLabel();
  }

  const inputStyleClass = fieldProps['inputStyleClass'];

  if (typeof inputStyleClass === 'string' && inputStyleClass !== '') {
    input.customizeStyles(inputStyleClass);
  }

  return input.group;
}

interface NamedEntityJson {
  readonly id: string;
  readonly name: string;
}

function parseNamedEntities(raw: unknown): NamedEntityJson[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const out: NamedEntityJson[] = [];

  for (const item of raw) {
    if (!isPlainObject(item)) {
      continue;
    }

    const idRaw = item['id'];
    const nameRaw = item['name'] ?? item['label'];
    const id = typeof idRaw === 'string' || typeof idRaw === 'number' ? String(idRaw) : '';

    if (id === '' || typeof nameRaw !== 'string' || nameRaw === '') {
      continue;
    }

    out.push({ id, name: nameRaw });
  }

  return out;
}

function parseParentEntityGroups(raw: unknown): { parentId: string | null; data: NamedEntityJson[] }[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const out: { parentId: string | null; data: NamedEntityJson[] }[] = [];

  for (const item of raw) {
    if (!isPlainObject(item)) {
      continue;
    }

    const parentId = item['parentId'];
    const parentKey =
      parentId === null || parentId === undefined ? null : typeof parentId === 'string' ? parentId : String(parentId);
    const data = parseNamedEntities(item['data']);

    if (data.length === 0) {
      continue;
    }

    out.push({ parentId: parentKey, data });
  }

  return out;
}

function appendPlainTextFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.text(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  if (validators?.minLength != null || validators?.maxLength != null) {
    const minLength = validators.minLength ?? 0;
    const maxLength = validators.maxLength ?? 999_999;
    validatorBuilder = validatorBuilder.length(minLength, maxLength);
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendEmailFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.text(name, label).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  if (validators?.email === true) {
    validatorBuilder = validatorBuilder.email();
  }

  if (validators?.minLength != null || validators?.maxLength != null) {
    const minLength = validators.minLength ?? 0;
    const maxLength = validators.maxLength ?? 999_999;
    validatorBuilder = validatorBuilder.length(minLength, maxLength);
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendPasswordFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.password(name, label).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  if (validators?.minLength != null || validators?.maxLength != null) {
    const minLength = validators.minLength ?? 0;
    const maxLength = validators.maxLength ?? 999_999;
    validatorBuilder = validatorBuilder.length(minLength, maxLength);
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function resolveInputVariant(fieldNode: JsonRenderTreeNode): 'email' | 'text' | 'password' | 'tel' | 'url' | 'search' {
  const props = fieldNode.props ?? {};
  const legacyType = props['type'];
  const variant = props['variant'];

  if (legacyType === 'password') {
    return 'password';
  }

  if (legacyType === 'email') {
    return 'email';
  }

  if (typeof variant === 'string') {
    if (variant === 'text' || variant === 'email' || variant === 'password' || variant === 'tel' || variant === 'url' || variant === 'search') {
      return variant;
    }
  }

  return 'email';
}

function appendInputFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const variant = resolveInputVariant(fieldNode);

  if (variant === 'password') {
    return appendPasswordFieldToSmzForm(groupBuilder, fieldNode);
  }

  if (variant === 'email') {
    return appendEmailFieldToSmzForm(groupBuilder, fieldNode);
  }

  return appendPlainTextFieldToSmzForm(groupBuilder, fieldNode);
}

function appendTextAreaFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const rowsRaw = props['rows'];
  const rows = typeof rowsRaw === 'number' && Number.isFinite(rowsRaw) ? rowsRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let builder = groupBuilder.textArea(name, label, initial);

  if (rows !== undefined) {
    builder = builder.setRows(rows);
  }

  let validatorBuilder = builder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  if (validators?.minLength != null || validators?.maxLength != null) {
    const minLength = validators.minLength ?? 0;
    const maxLength = validators.maxLength ?? 999_999;
    validatorBuilder = validatorBuilder.length(minLength, maxLength);
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendMaskInputFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const mask = typeof props['mask'] === 'string' ? props['mask'] : '';

  if (name === undefined || label === undefined || mask === '') {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  const builder = groupBuilder.mask(name, label, initial).mask(mask);
  let validatorBuilder = builder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendContentMaskFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let builder = groupBuilder.contentMask(name, label, initial);
  const rowsRaw = props['rows'];

  if (typeof rowsRaw === 'number' && Number.isFinite(rowsRaw)) {
    builder = builder.setRows(rowsRaw);
  }

  let validatorBuilder = builder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendCheckboxGroupFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const options = parseNamedEntities(props['options']);

  if (name === undefined || label === undefined || options.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultIds = Array.isArray(defaultRaw)
    ? defaultRaw.filter((x): x is string | number => typeof x === 'string' || typeof x === 'number').map(String)
    : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.checkboxGroup(name, label, options as never, defaultIds as never).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendSwitchFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'boolean' ? defaultRaw : false;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.switch(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendRadioGroupFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const options = parseNamedEntities(props['options']);

  if (name === undefined || label === undefined || options.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultId =
    typeof defaultRaw === 'string' || typeof defaultRaw === 'number'
      ? String(defaultRaw)
      : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.radioGroup(name, label, options as never, defaultId as never).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendInputNumberFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const numberKind = props['numberKind'];
  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'number' && Number.isFinite(defaultRaw) ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let builder = groupBuilder.number(name, label, initial);

  if (numberKind === 'decimal') {
    const minFrac = typeof props['minFractionDigits'] === 'number' ? props['minFractionDigits'] : 0;
    const maxFrac = typeof props['maxFractionDigits'] === 'number' ? props['maxFractionDigits'] : 2;
    builder = builder.setFraction(minFrac, maxFrac);
  }

  let validatorBuilder = builder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendCurrencyFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.currency(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendDatePickerFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial =
    defaultRaw instanceof Date && !Number.isNaN(defaultRaw.getTime())
      ? defaultRaw
      : typeof defaultRaw === 'string'
        ? new Date(defaultRaw)
        : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.calendar(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendColorPickerFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.colorPicker(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendSelectFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const options = parseNamedEntities(props['options']);

  if (name === undefined || label === undefined || options.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultId =
    typeof defaultRaw === 'string' || typeof defaultRaw === 'number'
      ? String(defaultRaw)
      : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.dropdown(name, label, options as never, defaultId as never).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendMultiSelectFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const options = parseNamedEntities(props['options']);

  if (name === undefined || label === undefined || options.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultIds = Array.isArray(defaultRaw)
    ? defaultRaw.filter((x): x is string | number => typeof x === 'string' || typeof x === 'number').map(String)
    : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.multiselect(name, label, options as never, defaultIds as never).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendLinkedSelectFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const dependsOn = props['dependsOnPropertyName'];
  const dependsOnName = typeof dependsOn === 'string' ? dependsOn : '';
  const groups = parseParentEntityGroups(props['options']);

  if (name === undefined || label === undefined || dependsOnName === '' || groups.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultId =
    typeof defaultRaw === 'string' || typeof defaultRaw === 'number'
      ? String(defaultRaw)
      : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder
    .linkedDropdown(name, dependsOnName, label, groups as never, defaultId as never)
    .validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendLinkedMultiSelectFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const dependsOn = props['dependsOnPropertyName'];
  const dependsOnName = typeof dependsOn === 'string' ? dependsOn : '';
  const groups = parseParentEntityGroups(props['options']);

  if (name === undefined || label === undefined || dependsOnName === '' || groups.length === 0) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultIds = Array.isArray(defaultRaw)
    ? defaultRaw.filter((x): x is string | number => typeof x === 'string' || typeof x === 'number').map(String)
    : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder
    .linkedMultiselect(name, dependsOnName, label, groups as never, defaultIds as never)
    .validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendFileUploadFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.file(name, label).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendEditableListFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');
  const defaultRaw = props['defaultValue'];
  const initial = Array.isArray(defaultRaw)
    ? defaultRaw.filter((x): x is string | number => typeof x === 'string' || typeof x === 'number').map(String)
    : undefined;

  if (name === undefined) {
    return groupBuilder;
  }

  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.list(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendTagAreaFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.tagArea(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendAutocompleteTagAreaFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const validators = readDeclarativeValidators(props);
  let validatorBuilder = groupBuilder.autocompleteTagArea(name, label, initial).validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendTreeSelectFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const validators = readDeclarativeValidators(props);
  let treeBuilder = groupBuilder.tree<string>(name, label);
  const nodes = props['treeNodes'];

  if (Array.isArray(nodes)) {
    for (const item of nodes) {
      if (isPlainObject(item) && typeof item['key'] === 'string') {
        treeBuilder = treeBuilder.addTreeNode(item as never);
      }
    }
  }

  let validatorBuilder = treeBuilder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendTextButtonFieldToSmzForm(groupBuilder: GroupBuilder, fieldNode: JsonRenderTreeNode): GroupBuilder {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const initial = typeof defaultRaw === 'string' ? defaultRaw : undefined;
  const placeholder = typeof props['placeholder'] === 'string' ? props['placeholder'] : '';
  const validators = readDeclarativeValidators(props);
  let textButtonBuilder = groupBuilder.textButton(name, label, initial, () => of({ isValid: true }));

  if (placeholder !== '') {
    textButtonBuilder = textButtonBuilder.setPlaceholder(placeholder);
  }

  let validatorBuilder = textButtonBuilder.validators();

  if (validators?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

function appendCheckboxFieldToSmzForm(
  groupBuilder: ReturnType<SmzFormBuilder<Record<string, unknown>>['group']>,
  fieldNode: JsonRenderTreeNode,
): ReturnType<SmzFormBuilder<Record<string, unknown>>['group']> {
  const props = fieldNode.props ?? {};
  const name = getStringProp(props, 'name');
  const label = getStringProp(props, 'label');

  if (name === undefined || label === undefined) {
    return groupBuilder;
  }

  const defaultRaw = props['defaultValue'];
  const defaultValue = typeof defaultRaw === 'boolean' ? defaultRaw : false;

  let validatorBuilder = groupBuilder.checkbox(name, label, defaultValue).validators();

  if (readDeclarativeValidators(props)?.required === true) {
    validatorBuilder = validatorBuilder.required();
  }

  return finishFieldWithCommonProps(validatorBuilder, fieldNode);
}

/**
 * Builds an SMZ form configuration for `smz-form-group` from a `Form` subtree (field nodes only).
 */
export function buildSmzFormFromFormSubtree(formNode: JsonRenderTreeNode): SmzForm<Record<string, unknown>> {
  const formId = getStringProp(formNode.props, 'formId');

  if (formId === undefined || formId === '') {
    throw new Error('Form requires props.formId.');
  }

  const builder = new SmzFormBuilder<Record<string, unknown>>();
  builder.formState.formId = formId;
  builder.disableFlattenResponse();

  const formProps = formNode.props ?? {};
  const groupHeading = getStringProp(formProps, 'groupHeading');
  const groupKey = getStringProp(formProps, 'groupKey');
  let groupBuilder: GroupBuilder;

  if (groupHeading !== undefined && groupHeading !== '') {
    groupBuilder =
      groupKey !== undefined ? builder.group(groupHeading, groupKey) : builder.group(groupHeading);
  }
  else if (groupKey !== undefined) {
    groupBuilder = builder.group(null, groupKey);
  }
  else {
    groupBuilder = builder.group();
  }

  if (typeof formProps['groupShowHeading'] === 'boolean') {
    groupBuilder.group.showName = formProps['groupShowHeading'];
  }

  const layoutBp = formProps['groupLayoutBreakpoint'];
  const layoutCol = formProps['groupLayoutCol'];

  if (
    typeof layoutBp === 'string' &&
    isFormGroupLayoutBreakpoint(layoutBp) &&
    typeof layoutCol === 'string' &&
    isFormGroupLayoutCol(layoutCol)
  ) {
    groupBuilder = groupBuilder.setLayout(layoutBp, formGroupLayoutColumns(layoutCol));
  }
  else {
    groupBuilder = groupBuilder.setLayout('EXTRA_SMALL', 12);
  }

  const groupStyleClass = getStringProp(formProps, 'groupStyleClass');

  if (groupStyleClass !== undefined && groupStyleClass !== '') {
    groupBuilder = groupBuilder.customizeStyles(groupStyleClass);
  }

  const groupInputStyleClass = getStringProp(formProps, 'groupInputStyleClass');

  if (groupInputStyleClass !== undefined && groupInputStyleClass !== '') {
    groupBuilder = groupBuilder.customizeInputStyles(groupInputStyleClass);
  }

  if (formProps['groupHidden'] === true) {
    groupBuilder = groupBuilder.hide();
  }

  for (const child of formNode.children ?? []) {
    switch (child.type) {
    case 'Input': {
      groupBuilder = appendInputFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'TextArea': {
      groupBuilder = appendTextAreaFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'MaskInput': {
      groupBuilder = appendMaskInputFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'ContentMask': {
      groupBuilder = appendContentMaskFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'Checkbox': {
      groupBuilder = appendCheckboxFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'CheckboxGroup': {
      groupBuilder = appendCheckboxGroupFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'Switch': {
      groupBuilder = appendSwitchFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'RadioGroup': {
      groupBuilder = appendRadioGroupFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'InputNumber': {
      groupBuilder = appendInputNumberFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'CurrencyInput': {
      groupBuilder = appendCurrencyFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'DatePicker': {
      groupBuilder = appendDatePickerFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'ColorPicker': {
      groupBuilder = appendColorPickerFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'Select': {
      groupBuilder = appendSelectFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'MultiSelect': {
      groupBuilder = appendMultiSelectFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'LinkedSelect': {
      groupBuilder = appendLinkedSelectFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'LinkedMultiSelect': {
      groupBuilder = appendLinkedMultiSelectFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'FileUpload': {
      groupBuilder = appendFileUploadFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'EditableList': {
      groupBuilder = appendEditableListFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'TagArea': {
      groupBuilder = appendTagAreaFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'AutocompleteTagArea': {
      groupBuilder = appendAutocompleteTagAreaFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'TreeSelect': {
      groupBuilder = appendTreeSelectFieldToSmzForm(groupBuilder, child);

      break;
    }

    case 'TextButton': {
      groupBuilder = appendTextButtonFieldToSmzForm(groupBuilder, child);

      break;
    }

    default: {
      break;
    }
    }
  }

  return builder.build();
}

function buildFormControlsRecord(formNode: JsonRenderTreeNode): Record<string, FormControl<unknown>> {
  const controls: Record<string, FormControl<unknown>> = {};

  for (const child of formNode.children ?? []) {
    const props = child.props ?? {};
    const name = getStringProp(props, 'name');

    if (name === undefined) {
      continue;
    }

    const validators = createAngularValidatorsFromDeclarative(readDeclarativeValidators(props));

    switch (child.type) {
    case 'Input':
    case 'TextArea':
    case 'MaskInput':
    case 'ContentMask':
    case 'CurrencyInput':
    case 'ColorPicker':
    case 'TagArea':
    case 'AutocompleteTagArea':
    case 'TextButton': {
      const defaultRaw = props['defaultValue'];
      const initial = typeof defaultRaw === 'string' ? defaultRaw : '';

      controls[name] = new FormControl<string>(initial, { nonNullable: false, validators });
      break;
    }

    case 'Checkbox':
    case 'Switch': {
      const defaultRaw = props['defaultValue'];
      const initial = typeof defaultRaw === 'boolean' ? defaultRaw : false;

      controls[name] = new FormControl<boolean>(initial, { nonNullable: true, validators });
      break;
    }

    case 'CheckboxGroup':
    case 'MultiSelect':
    case 'LinkedMultiSelect':
    case 'EditableList': {
      const defaultRaw = props['defaultValue'];
      const initial = Array.isArray(defaultRaw) ? defaultRaw : [];

      controls[name] = new FormControl<unknown[]>(initial, { nonNullable: false, validators });
      break;
    }

    case 'RadioGroup':
    case 'Select':
    case 'LinkedSelect': {
      const defaultRaw = props['defaultValue'];
      const initial =
        typeof defaultRaw === 'string' || typeof defaultRaw === 'number' ? String(defaultRaw) : '';

      controls[name] = new FormControl<string>(initial, { nonNullable: false, validators });
      break;
    }

    case 'InputNumber': {
      const defaultRaw = props['defaultValue'];
      const initial = typeof defaultRaw === 'number' && Number.isFinite(defaultRaw) ? defaultRaw : null;

      controls[name] = new FormControl<number | null>(initial, { nonNullable: false, validators });
      break;
    }

    case 'DatePicker': {
      const defaultRaw = props['defaultValue'];
      let initial: Date | null = null;

      if (defaultRaw instanceof Date && !Number.isNaN(defaultRaw.getTime())) {
        initial = defaultRaw;
      }
      else if (typeof defaultRaw === 'string') {
        const parsed = new Date(defaultRaw);

        initial = Number.isNaN(parsed.getTime()) ? null : parsed;
      }

      controls[name] = new FormControl<Date | null>(initial, { nonNullable: false, validators });
      break;
    }

    case 'FileUpload':
    case 'TreeSelect': {
      controls[name] = new FormControl<unknown>(null, { validators });
      break;
    }

    default: {
      break;
    }
    }
  }

  return controls;
}

/**
 * Creates a `FormGroup` that mirrors declarative validators for all field nodes under a `Form` node.
 */
export function createFormGroupFromFormSubtree(formNode: JsonRenderTreeNode): FormGroup {
  const formBuilder = new FormBuilder();
  const controls = buildFormControlsRecord(formNode);

  return formBuilder.group(controls);
}
