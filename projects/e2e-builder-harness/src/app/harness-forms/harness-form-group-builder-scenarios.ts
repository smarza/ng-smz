/**
 * E2E harness scenarios for {@link SmzFormGroupBuilder} (via {@link SmzFormBuilder#group}).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';
import { of } from 'rxjs';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_GROUP_BUILDER_SCENARIO_IDS = [
  'smz-form-group-builder-set-layout',
  'smz-form-group-builder-customize-styles',
  'smz-form-group-builder-customize-input-styles',
  'smz-form-group-builder-hide',
  'smz-form-group-builder-reorder',
  'smz-form-group-builder-calendar',
  'smz-form-group-builder-checkbox',
  'smz-form-group-builder-checkbox-group',
  'smz-form-group-builder-dropdown',
  'smz-form-group-builder-linked-dropdown',
  'smz-form-group-builder-multiselect',
  'smz-form-group-builder-linked-multiselect',
  'smz-form-group-builder-color-picker',
  'smz-form-group-builder-currency',
  'smz-form-group-builder-number',
  'smz-form-group-builder-radio-group',
  'smz-form-group-builder-switch',
  'smz-form-group-builder-text-area',
  'smz-form-group-builder-content-mask',
  'smz-form-group-builder-tag-area',
  'smz-form-group-builder-autocomplete-tag-area',
  'smz-form-group-builder-text',
  'smz-form-group-builder-text-required',
  'smz-form-group-builder-text-button',
  'smz-form-group-builder-file',
  'smz-form-group-builder-list',
  'smz-form-group-builder-mask',
  'smz-form-group-builder-password',
  'smz-form-group-builder-password-confirmation',
  'smz-form-group-builder-tree',
  'smz-form-group-builder-form-getter-flow',
] as const;

export type HarnessFormGroupBuilderScenarioId = (typeof HARNESS_FORM_GROUP_BUILDER_SCENARIO_IDS)[number];

export function getHarnessFormGroupBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-group-builder-set-layout': buildSetLayout,
    'smz-form-group-builder-customize-styles': buildCustomizeStyles,
    'smz-form-group-builder-customize-input-styles': buildCustomizeInputStyles,
    'smz-form-group-builder-hide': buildHide,
    'smz-form-group-builder-reorder': buildReorder,
    'smz-form-group-builder-calendar': buildCalendar,
    'smz-form-group-builder-checkbox': buildCheckbox,
    'smz-form-group-builder-checkbox-group': buildCheckboxGroup,
    'smz-form-group-builder-dropdown': buildDropdown,
    'smz-form-group-builder-linked-dropdown': buildLinkedDropdown,
    'smz-form-group-builder-multiselect': buildMultiselect,
    'smz-form-group-builder-linked-multiselect': buildLinkedMultiselect,
    'smz-form-group-builder-color-picker': buildColorPicker,
    'smz-form-group-builder-currency': buildCurrency,
    'smz-form-group-builder-number': buildNumber,
    'smz-form-group-builder-radio-group': buildRadioGroup,
    'smz-form-group-builder-switch': buildSwitch,
    'smz-form-group-builder-text-area': buildTextArea,
    'smz-form-group-builder-content-mask': buildContentMask,
    'smz-form-group-builder-tag-area': buildTagArea,
    'smz-form-group-builder-autocomplete-tag-area': buildAutocompleteTagArea,
    'smz-form-group-builder-text': buildText,
    'smz-form-group-builder-text-required': buildTextRequired,
    'smz-form-group-builder-text-button': buildTextButton,
    'smz-form-group-builder-file': buildFile,
    'smz-form-group-builder-list': buildList,
    'smz-form-group-builder-mask': buildMask,
    'smz-form-group-builder-password': buildPassword,
    'smz-form-group-builder-password-confirmation': buildPasswordConfirmation,
    'smz-form-group-builder-tree': buildTree,
    'smz-form-group-builder-form-getter-flow': buildFormGetterFlow,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

function buildSetLayout(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-6')
    .setLayout('LARGE', 'col-3')
    .setLayout('MEDIUM', 'col-4')
    .text('layoutProbe', 'Layout probe', '')
  .group
  .form
  .build();
}

function buildCustomizeStyles(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .customizeStyles('harness-probe-group-style')
    .text('onlyText', 'Styled group', 'ok')
  .group
  .form
  .build();
}

function buildCustomizeInputStyles(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .customizeInputStyles('harness-probe-group-input-style')
    .text('a', 'A', '')
    .group
    .text('b', 'B', '')
  .group
  .form
  .build();
}

function buildHide(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group('Hidden group')
    .setLayout('EXTRA_SMALL', 'col-12')
    .hide()
    .text('never', 'Should not show', 'x')
  .group
  .form
  .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('visibleSolo', 'Visible after hide group', 'y')
  .group
  .form
  .build();
}

function buildReorder(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group('Reorder group')
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('fieldA', 'First', 'a')
    .group
    .text('fieldB', 'Second', 'b')
    .group
    .text('fieldC', 'Third', 'c')
    .group
    .reorder('fieldC', 'fieldA', 'fieldB')
  .form
  .build();
}

function buildCalendar(): FormConfig {
  const t0 = new Date(2020, 3, 10);
  const t1 = new Date(2021, 5, 1);

  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .calendar('calField', 'Calendar field', t0)
    .group
    .calendar('calField', 'Calendar relabel', t1)
  .group
  .form
  .build();
}

function buildCheckbox(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .checkbox('ck', 'Check one', false)
    .group
    .checkbox('ck', 'Check updated', true)
  .group
  .form
  .build();
}

function buildCheckboxGroup(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .checkboxGroup('cgb', 'Checkbox group', [
      { id: '1', name: 'Alpha' },
      { id: '2', name: 'Beta' },
    ])
  .group
  .form
  .build();
}

function buildDropdown(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .dropdown('dd', 'Dropdown', [
      { id: '1', name: 'One' },
      { id: '2', name: 'Two' },
    ], '1')
    .group
    .dropdown('dd', 'Dropdown v2', [
      { id: '1', name: 'One' },
      { id: '2', name: 'Two' },
    ], '2')
  .group
  .form
  .build();
}

function buildLinkedDropdown(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .dropdown('regionId', 'Region', [
      { id: 'north', name: 'North' },
      { id: 'south', name: 'South' },
    ], 'north')
    .group
    .linkedDropdown('cityId', 'regionId', 'City', [
      { parentId: 'north', data: [{ id: 'n1', name: 'City N1' }] },
      { parentId: 'south', data: [{ id: 's1', name: 'City S1' }] },
    ], 'n1')
  .group
  .form
  .build();
}

function buildMultiselect(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .multiselect('ms', 'Multiselect', [
      { id: '1', name: 'A' },
      { id: '2', name: 'B' },
    ], ['1'])
    .group
    .multiselect('ms', 'Multiselect v2', [
      { id: '1', name: 'A' },
      { id: '2', name: 'B' },
    ], ['1', '2'])
  .group
  .form
  .build();
}

function buildLinkedMultiselect(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .dropdown('parentMs', 'Parent for linked MS', [
      { id: 'p1', name: 'P1' },
    ], 'p1')
    .group
    .linkedMultiselect('linkMs', 'parentMs', 'Linked multiselect', [
      { parentId: 'p1', data: [{ id: '1', name: 'Child 1' }] },
    ], ['1'])
  .group
  .form
  .build();
}

function buildColorPicker(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .colorPicker('cp', 'Color', 'ff0000')
    .group
    .colorPicker('cp', 'Color v2', '00ff00')
  .group
  .form
  .build();
}

function buildCurrency(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .currency('cur', 'Amount', '10,00')
    .group
    .currency('cur', 'Amount v2', '20,50')
  .group
  .form
  .build();
}

function buildNumber(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .number('num', 'Number', 1)
    .group
    .number('num', 'Number v2', 42)
  .group
  .form
  .build();
}

function buildRadioGroup(): FormConfig {
  const opts = [
    { id: 'x', name: 'X' },
    { id: 'y', name: 'Y' },
  ];

  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .radioGroup('rg', 'Radio group', opts, 'x')
    .group
    .radioGroup('rg', 'Radio group v2', opts, 'y')
  .group
  .form
  .build();
}

function buildSwitch(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .switch('sw', 'Switch field', false)
    .group
    .switch('sw', 'Switch v2', true)
  .group
  .form
  .build();
}

function buildTextArea(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .textArea('ta', 'Text area', 'first')
    .group
    .textArea('ta', 'Text area v2', 'second')
  .group
  .form
  .build();
}

function buildContentMask(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .contentMask('cm', 'Content mask', 'hello')
    .group
    .contentMask('cm', 'Content mask v2', 'world')
  .group
  .form
  .build();
}

function buildTagArea(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .tagArea('tags', 'Tag area', '')
  .group
  .form
  .build();
}

function buildAutocompleteTagArea(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .autocompleteTagArea('ata', 'Autocomplete tag area', '')
  .group
  .form
  .build();
}

function buildText(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('tx', 'Text', 'v1')
    .group
    .text('tx', 'Text v2', 'v2')
  .group
  .form
  .build();
}

function buildTextRequired(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnAllChanges()
    .setDebounceTime(200)
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('reqT', 'Required text', '')
      .validators()
        .required()
        .input
    .group
  .form
  .build();
}

function buildTextButton(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .textButton('tbtn', 'Text button', 'init', () => of({ isValid: true, messages: [] }))
  .group
  .form
  .build();
}

function buildFile(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .file('f', 'File label A')
    .group
    .file('f', 'File label B')
  .group
  .form
  .build();
}

function buildList(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .list('li', 'List field', [])
  .group
  .form
  .build();
}

function buildMask(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .mask('mk', 'Mask', '1')
    .mask('9')
    .group
    .mask('mk', 'Mask v2', '2')
    .mask('99')
  .group
  .form
  .build();
}

function buildPassword(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .password('pw', 'Password only', 'secret1')
    .group
    .password('pw', 'Password only v2', 'secret2')
  .group
  .form
  .build();
}

function buildPasswordConfirmation(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnAllChanges()
    .setDebounceTime(200)
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .password('pMain', 'Password')
    .group
    .addPasswordConfirmation('pMain', 'Confirm password')
  .group
  .form
  .build();
}

function buildTree(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
    .setLayout('EXTRA_SMALL', 'col-12')
    .tree<string>('tr', 'Tree field')
    .addTreeNode({ label: 'N1' })
    .group
    .tree<string>('tr', 'Tree field renamed')
  .group
  .form
  .build();
}

function buildFormGetterFlow(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group('First')
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('getterFlow', 'Form getter', 'round-trip')
    .group
    .form
    .group('Second')
    .setLayout('EXTRA_SMALL', 'col-12')
    .text('innerOnly', 'Inner', 'z')
  .group
  .form
  .build();
}
