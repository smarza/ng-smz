import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { SmzFormBuilder } from '@ngx-smz/core';
import type { SmzForm } from '@ngx-smz/core';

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

  return validators;
}

function appendEmailFieldToSmzForm(
  groupBuilder: ReturnType<SmzFormBuilder<Record<string, unknown>>['group']>,
  fieldNode: JsonRenderTreeNode,
): ReturnType<SmzFormBuilder<Record<string, unknown>>['group']> {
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

  return validatorBuilder.input.group;
}

function appendPasswordFieldToSmzForm(
  groupBuilder: ReturnType<SmzFormBuilder<Record<string, unknown>>['group']>,
  fieldNode: JsonRenderTreeNode,
): ReturnType<SmzFormBuilder<Record<string, unknown>>['group']> {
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

  return validatorBuilder.input.group;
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

  return validatorBuilder.input.group;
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

  let groupBuilder = builder.group().setLayout('EXTRA_SMALL', 'col-12');

  for (const child of formNode.children ?? []) {
    if (child.type === 'Input') {
      const inputKind = child.props?.['type'];

      if (inputKind === 'password') {
        groupBuilder = appendPasswordFieldToSmzForm(groupBuilder, child);
      }
      else {
        groupBuilder = appendEmailFieldToSmzForm(groupBuilder, child);
      }

      continue;
    }

    if (child.type === 'Checkbox') {
      groupBuilder = appendCheckboxFieldToSmzForm(groupBuilder, child);
    }
  }

  return builder.build();
}

function buildFormControlsRecord(formNode: JsonRenderTreeNode): Record<string, FormControl<unknown>> {
  const controls: Record<string, FormControl<unknown>> = {};

  for (const child of formNode.children ?? []) {
    const props = child.props ?? {};

    if (child.type === 'Input') {
      const name = getStringProp(props, 'name');

      if (name === undefined) {
        continue;
      }

      const validators = createAngularValidatorsFromDeclarative(readDeclarativeValidators(props));
      const defaultRaw = props['defaultValue'];
      const initial = typeof defaultRaw === 'string' ? defaultRaw : '';
      controls[name] = new FormControl<string>(initial, { nonNullable: false, validators });
      continue;
    }

    if (child.type === 'Checkbox') {
      const name = getStringProp(props, 'name');

      if (name === undefined) {
        continue;
      }

      const validators = createAngularValidatorsFromDeclarative(readDeclarativeValidators(props));
      const defaultRaw = props['defaultValue'];
      const initial = typeof defaultRaw === 'boolean' ? defaultRaw : false;
      controls[name] = new FormControl<boolean>(initial, { nonNullable: true, validators });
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
