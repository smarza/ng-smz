/**
 * E2E harness form scenarios: every config is built with {@link SmzFormBuilder} as the entry point
 * (same chain style as `projects/demos/.../forms-use-cases.ts`, duplicated here to avoid a runtime dependency on the demos app).
 */
import { Validators } from '@angular/forms';
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';
import { getHarnessFormGroupBuilderConfig, HARNESS_FORM_GROUP_BUILDER_SCENARIO_IDS } from './harness-form-group-builder-scenarios';
import { getHarnessFormInputBuilderConfig, HARNESS_FORM_INPUT_BUILDER_SCENARIO_IDS } from './harness-form-input-builder-scenarios';
import {
  getHarnessFormCustomTooltipBuilderConfig,
  HARNESS_FORM_CUSTOM_TOOLTIP_BUILDER_SCENARIO_IDS,
} from './harness-form-custom-tooltip-builder-scenarios';
import {
  getHarnessFormConditionalTooltipBuilderConfig,
  HARNESS_FORM_CONDITIONAL_TOOLTIP_BUILDER_SCENARIO_IDS,
} from './harness-form-conditional-tooltip-builder-scenarios';
import { getHarnessFormPopoverBuilderConfig, HARNESS_FORM_POPOVER_BUILDER_SCENARIO_IDS } from './harness-form-popover-builder-scenarios';
import { getHarnessFormTooltipHelpBuilderConfig, HARNESS_FORM_TOOLTIP_HELP_BUILDER_SCENARIO_IDS } from './harness-form-tooltip-help-builder-scenarios';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

/**
 * Scenarios for harness Playwright tests (`e2e/harness/`, ver `e2e/COVERAGE.md`)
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
  'smz-form-builder-group',
  'smz-form-builder-duplicate-config',
  'smz-form-builder-apply-values',
  'smz-form-builder-apply-data',
  'smz-form-builder-flat-response',
  'smz-form-builder-nested-response',
  'smz-form-builder-debug',
  'smz-form-builder-run-custom-on-load',
  'smz-form-builder-emit-all-outputs',
  'smz-form-builder-custom-behavior',
  'smz-form-builder-debounce',
  'smz-form-builder-custom-validator',
  'smz-form-builder-multiple-errors',
  'smz-form-builder-blur-emit',
  'smz-form-builder-change-emit',
  'smz-form-builder-avoid-emit-load',
  'smz-form-builder-submit-enter',
  ...HARNESS_FORM_GROUP_BUILDER_SCENARIO_IDS,
  ...HARNESS_FORM_INPUT_BUILDER_SCENARIO_IDS,
  ...HARNESS_FORM_TOOLTIP_HELP_BUILDER_SCENARIO_IDS,
  ...HARNESS_FORM_CUSTOM_TOOLTIP_BUILDER_SCENARIO_IDS,
  ...HARNESS_FORM_POPOVER_BUILDER_SCENARIO_IDS,
  ...HARNESS_FORM_CONDITIONAL_TOOLTIP_BUILDER_SCENARIO_IDS,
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
    'smz-form-builder-group': buildSmzFormBuilderGroup,
    'smz-form-builder-duplicate-config': buildSmzFormBuilderDuplicateConfig,
    'smz-form-builder-apply-values': buildSmzFormBuilderApplyValues,
    'smz-form-builder-apply-data': buildSmzFormBuilderApplyData,
    'smz-form-builder-flat-response': buildSmzFormBuilderFlatResponse,
    'smz-form-builder-nested-response': buildSmzFormBuilderNestedResponse,
    'smz-form-builder-debug': buildSmzFormBuilderDebug,
    'smz-form-builder-run-custom-on-load': buildSmzFormBuilderRunCustomOnLoad,
    'smz-form-builder-emit-all-outputs': buildSmzFormBuilderEmitAllOutputs,
    'smz-form-builder-custom-behavior': buildSmzFormBuilderCustomBehavior,
    'smz-form-builder-debounce': buildSmzFormBuilderDebounce,
    'smz-form-builder-custom-validator': buildSmzFormBuilderCustomValidator,
    'smz-form-builder-multiple-errors': buildSmzFormBuilderMultipleErrors,
    'smz-form-builder-blur-emit': buildSmzFormBuilderBlurEmit,
    'smz-form-builder-change-emit': buildSmzFormBuilderChangeEmit,
    'smz-form-builder-avoid-emit-load': buildSmzFormBuilderAvoidEmitLoad,
    'smz-form-builder-submit-enter': buildSmzFormBuilderSubmitEnter,
  };

  const build = builders[caseId];

  if (build === undefined) {
    const tooltipHelpConfig = getHarnessFormTooltipHelpBuilderConfig(caseId);

    if (tooltipHelpConfig !== undefined) {
      return tooltipHelpConfig;
    }

    const customTooltipConfig = getHarnessFormCustomTooltipBuilderConfig(caseId);

    if (customTooltipConfig !== undefined) {
      return customTooltipConfig;
    }

    const popoverConfig = getHarnessFormPopoverBuilderConfig(caseId);

    if (popoverConfig !== undefined) {
      return popoverConfig;
    }

    const conditionalTooltipConfig = getHarnessFormConditionalTooltipBuilderConfig(caseId);

    if (conditionalTooltipConfig !== undefined) {
      return conditionalTooltipConfig;
    }

    const inputBuilderConfig = getHarnessFormInputBuilderConfig(caseId);

    if (inputBuilderConfig !== undefined) {
      return inputBuilderConfig;
    }

    return getHarnessFormGroupBuilderConfig(caseId);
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

function bumpHarnessCustomBehavior(): void {
  const globalRecord = globalThis as unknown as { smzHarnessCustomBehaviorCount?: number };
  globalRecord.smzHarnessCustomBehaviorCount = (globalRecord.smzHarnessCustomBehaviorCount ?? 0) + 1;
}

function buildSmzFormBuilderGroup(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group('Harness group heading')
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('inGroup', 'Inside grouped layout', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderDuplicateConfig(): SmzForm<unknown> {
  const valid = new SmzFormBuilder<unknown>()
    .group()
      .text('firstField', '')
    .group
      .text('secondField', '')
    .group
    .form
    .build();
  const invalid = structuredClone(valid) as unknown as {
    groups: { children: { propertyName: string }[] }[];
  };
  invalid.groups[0].children[1].propertyName = 'firstField';

  return invalid as SmzForm<unknown>;
}

function buildSmzFormBuilderApplyValues(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('preseed', 'Preseed', '')
    .group
    .form
    .applyValues({ propertyName: 'preseed', value: 'from applyValues' })
    .build();
}

function buildSmzFormBuilderApplyData(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('plainTitle', 'Plain', '')
    .group
      .dropdown('owner', 'Owner', [
        { id: '1', name: 'Alice' },
        { id: '2', name: 'Bob' },
      ], '1')
    .group
    .form
    .applyData({ plainTitle: 'Merged plain', owner: { id: '2', name: 'Bob' } }, true)
    .build();
}

function buildSmzFormBuilderFlatResponse(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('flatA', 'A', 'one')
    .group
      .text('flatB', 'B', 'two')
    .group
    .form
    .build();
}

function buildSmzFormBuilderNestedResponse(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .withNestedResponseKeySeparator('_')
    .disableFlattenResponse()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('parent_leaf', 'Nested key field', 'leaf-value')
    .group
    .form
    .build();
}

function buildSmzFormBuilderDebug(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .debugMode()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('debugField', 'Debug field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderRunCustomOnLoad(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .runCustomFunctionsOnLoad()
    .setCustomBehavior(() => {
      bumpHarnessCustomBehavior();
    })
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('customLoadField', 'Custom load', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderEmitAllOutputs(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitAllOutputsOnLoad()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('snapshotField', 'Snapshot', 'initial')
    .group
    .form
    .build();
}

function buildSmzFormBuilderCustomBehavior(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .avoidEmitChangesOnLoad()
    .emitChangesOnAllChanges()
    .setDebounceTime(80)
    .setCustomBehavior(() => {
      bumpHarnessCustomBehavior();
    })
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('customBehaviorField', 'Custom behavior field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderDebounce(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .avoidEmitChangesOnLoad()
    .emitChangesOnAllChanges()
    .setDebounceTime(750)
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('debouncedField', 'Debounced field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderCustomValidator(): FormConfig {
  return new SmzFormBuilder<{ title?: string }>()
    .runCustomFunctionsOnLoad()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('title', 'Title gate', '')
    .group
    .form
    .setCustomValidator((response) => ((response.data.title as string) ?? '').trim().length > 0)
    .build();
}

function buildSmzFormBuilderMultipleErrors(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .showMultipleErrorsMessages()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('multiInvalid', 'Multi validation field', '')
        .validators()
          .length(5, 20)
          .custom(Validators.pattern(/\d/), 'digit', 'Digite ao menos um número.')
        .input
    .group
    .form
    .build();
}

function buildSmzFormBuilderBlurEmit(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnFocusExit()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('blurField', 'Blur field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderChangeEmit(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnAllChanges()
    .setDebounceTime(200)
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('liveField', 'Live field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderAvoidEmitLoad(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .avoidEmitChangesOnLoad()
    .emitChangesOnAllChanges()
    .setDebounceTime(120)
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('slowField', 'Slow field', '')
    .group
    .form
    .build();
}

function buildSmzFormBuilderSubmitEnter(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .enableSubmitOnEnter()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('enterField', 'Press enter here', 'ready')
    .group
    .form
    .build();
}
