import { SmzDialogBuilder, SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormBuilder} APIs that throw or return references without rendering a form.
 * Rendered by {@link HarnessFormBuilderContractsPageComponent} for Playwright.
 */
export function runSmzFormBuilderContracts(): HarnessFormBuilderContractResult[] {
  const results: HarnessFormBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  try {
    const uniqueNamesForm = new SmzFormBuilder<unknown>()
      .group()
        .text('firstDup', 'First', '')
      .group
        .text('secondDup', 'Second', '')
      .group
      .form
      .build();
    const corruptedForm = structuredClone(uniqueNamesForm) as unknown as {
      groups: { children: { propertyName: string }[] }[];
    };
    corruptedForm.groups[0].children[1].propertyName = 'firstDup';
    const formBuilderWithDuplicates = new SmzFormBuilder<unknown>();
    formBuilderWithDuplicates.formState = corruptedForm as typeof formBuilderWithDuplicates.formState;
    formBuilderWithDuplicates.build();
    add('build-rejects-duplicate-property-names', false, 'expected throw');
  }
  catch {
    add('build-rejects-duplicate-property-names', true, 'threw');
  }

  try {
    new SmzFormBuilder().withNestedResponseKeySeparator('.');
    add('nested-separator-rejects-dot', false, 'expected throw');
  }
  catch {
    add('nested-separator-rejects-dot', true, 'threw');
  }

  try {
    new SmzFormBuilder().applyValues({ propertyName: 'onlyField', value: 1 });
    add('apply-values-requires-group', false, 'expected throw');
  }
  catch {
    add('apply-values-requires-group', true, 'threw');
  }

  try {
    new SmzFormBuilder().applyData({ onlyField: 1 });
    add('apply-data-requires-group', false, 'expected throw');
  }
  catch {
    add('apply-data-requires-group', true, 'threw');
  }

  try {
    const formBuilder = new SmzFormBuilder<unknown>();
    formBuilder.fromUiDefinition('EntityA');
    formBuilder.fromUiDefinition('EntityB');
    add('from-ui-definition-single-use', false, 'expected throw');
  }
  catch {
    add('from-ui-definition-single-use', true, 'threw');
  }

  const dialogBuilder = new SmzDialogBuilder<Record<string, unknown>>();
  const formFromDialog = dialogBuilder.form();
  add(
    'dialog-getter-round-trip',
    formFromDialog.dialog === dialogBuilder,
    formFromDialog.dialog === dialogBuilder ? 'ok' : 'SmzFormBuilder.dialog mismatch',
  );

  const standaloneForm = new SmzFormBuilder<unknown>();
  const uiDefinitionBuilder = standaloneForm.fromUiDefinition('HarnessEntity');
  const entryOk = uiDefinitionBuilder.formBuilderRef === standaloneForm && standaloneForm.createdByUiDefinitions;
  add(
    'from-ui-definition-entry',
    entryOk,
    entryOk ? 'ok' : 'fromUiDefinition entry not wired',
  );

  try {
    new SmzFormBuilder()
      .withNestedResponseKeySeparator('__')
      .group()
        .text('nested__leaf', 'Nested', '')
      .group
      .form
      .build();
    add('nested-separator-accepted', true, 'ok');
  }
  catch (error) {
    add('nested-separator-accepted', false, String(error));
  }

  return results;
}
