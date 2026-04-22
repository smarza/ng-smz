/**
 * E2E harness form scenarios: every config is built with {@link SmzFormBuilder} as the entry point
 * (same chain style as `projects/demos/.../forms-use-cases.ts`, duplicated here to avoid a runtime dependency on the demos app).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

/**
 * Scenarios that mirror the legacy MVP Playwright tests under `e2e/forms/mvp-forms.spec.ts`
 * and can be used to migrate those tests to the harness.
 */
export const HARNESS_FORM_SCENARIO_IDS = [
  'visibility-condition',
  'text',
  'checkbox',
  'checkbox-group',
  'multiselect',
  'all-inputs',
  /**
   * Label / tooltip / popover demos: split into one form each — a single large form with all
   * label variants failed to mount in the minimal harness (likely interaction between features).
   */
  'labelHelpPopover',
  'labelHelpCustomTooltip',
  'labelHelpPopoverDialog',
  'labelHelpConditional',
] as const;

export type HarnessFormScenarioId = (typeof HARNESS_FORM_SCENARIO_IDS)[number];

export function getHarnessFormConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'visibility-condition': buildVisibilityCondition,
    'text': buildText,
    'checkbox': buildCheckbox,
    'checkbox-group': buildCheckboxGroup,
    'multiselect': buildMultiselect,
    'all-inputs': buildAllInputs,
    labelHelpPopover: buildLabelHelpWithHelpOnly,
    labelHelpCustomTooltip: buildLabelHelpCustomTooltipOnly,
    labelHelpPopoverDialog: buildLabelHelpPopoverOnly,
    labelHelpConditional: buildLabelHelpConditionalOnly,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

function buildVisibilityCondition(): FormConfig {
  return new SmzFormBuilder<{
    multiselect1Ids: string[];
    check1: boolean;
    check2: boolean;
    check3: boolean;
  }>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .multiselect('multiselect1', 'Multiselect', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ], [])
        .validators()
          .required()
          .input
        .group

      .text('text1', 'Multiselect has Option 1')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('1'))
        .validators()
          .required()
          .input
        .group

      .checkbox('check2', 'Multiselect has Option 2')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('2'))
        .group

      .checkbox('check3', 'Multiselect has Option 3')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('3'))
        .group

      .radioGroup('inspectionDataLoadBehavior', 'Método de carregamento', [
        { id: 'hephaestus', name: 'Via Hephaestus' },
        { id: 'spreadsheet', name: 'Via Upload de Planilha' },
      ])
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('3'))
        .overrideResponseFormat('Raw')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildAllInputs(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .withNestedResponseKeySeparator('_')
    .disableFlattenResponse()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('info_input1', 'I\'m required', 'sample')
        .setLayout('EXTRA_SMALL', 'col-4')
        .validators()
          .required()
          .input
        .group

      .checkbox('info_input3', 'I\'m required')
        .setLayout('EXTRA_SMALL', 'col-4')
        .useLabel('Label Text')
        .validators()
          .required()
          .input
        .group

      .checkboxGroup('info_input4', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .setLayout('EXTRA_SMALL', 'col-4')
        .validators()
          .required()
          .input
        .group

      .calendar('info_input2', 'Date', new Date())
        .setLayout('EXTRA_SMALL', 'col-4')
        .validators()
          .required()
          .input
        .group

      .dropdown('info_input6', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .multiselect('info_input9', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .colorPicker('info_input12', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .currency('metadata_input13', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .number('metadata_input14', 'Fraction Number')
        .setFraction(2, 2)
        .setLocale('pt-BR')
        .validators()
          .required()
          .input
        .group

      .radioGroup('metadata_input15', 'Radio', [
        { id: 'Nenhum', name: 'Nenhum' },
        { id: 'Irregularidade', name: 'Irregularidade' },
        { id: 'Tortuosidade', name: 'Tortuosidade' },
      ], 'Irregularidade')
        .validators()
          .required()
          .input
        .group

      .switch('metadata_input16', 'IsContracted')
        .validators()
          .required()
          .input
        .group

      .password('metadata_input21', 'Password')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCheckbox(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .checkbox('input1', 'I\'m not required')
        .group

      .checkbox('input2', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCheckboxGroup(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .checkboxGroup('input1', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildMultiselect(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .multiselect('input1', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildText(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('input1', 'I\'m not required')
        .group

      .text('input2', 'I\'m required', 'sample')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildLabelHelpWithHelpOnly(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('fieldWithHelp', 'With help (defaults)')
        .withHelp('Default question icon and blue hint class; position top.')
          .input
        .group

      .form
    .build();
}

function buildLabelHelpCustomTooltipOnly(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('fieldCustomTooltip', 'Custom tooltip')
        .withCustomTooltip('Full control over icon CSS classes.')
          .withStyleClass('fa-solid fa-circle-info text-emerald-600')
          .withPosition('bottom')
          .input
        .group

      .form
    .build();
}

function buildLabelHelpPopoverOnly(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('fieldPopover', 'With popover')
        .withPopover('Popover accepts <strong>HTML</strong> content.')
          .withButtonIcon('fa-regular fa-circle-question')
          .withButtonStyleClass('p-button-secondary')
          .input
        .group

      .form
    .build();
}

function buildLabelHelpConditionalOnly(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')

      .text('fieldConditionalTooltip', 'Conditional tooltip (type "show" to reveal)')
        .withConditionalTooltip(
          (formValues: { fieldConditionalTooltip?: string } | null | undefined) => {
            const value = formValues?.fieldConditionalTooltip;

            if (value === 'show') {
              return 'Tooltip when the condition is met.';
            }

            return null;
          }
        )
          .withStyleClass('fa-solid fa-exclamation-triangle text-purple-500')
          .withPosition('top')
          .input
        .group

      .form
    .build();
}
