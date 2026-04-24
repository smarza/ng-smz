/**
 * E2E harness scenarios for {@link SmzFormInputBuilder} (via concrete input builders on {@link SmzFormGroupBuilder}).
 */
import { Validators, type AbstractControl } from '@angular/forms';
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_INPUT_BUILDER_SCENARIO_IDS = [
  'smz-form-input-builder-set-layout',
  'smz-form-input-builder-customize-styles',
  'smz-form-input-builder-hide',
  'smz-form-input-builder-hide-label',
  'smz-form-input-builder-disable',
  'smz-form-input-builder-exclude-from-response',
  'smz-form-input-builder-override-response-format',
  'smz-form-input-builder-with-help',
  'smz-form-input-builder-with-custom-tooltip',
  'smz-form-input-builder-with-popover',
  'smz-form-input-builder-with-conditional-tooltip',
  'smz-form-input-builder-visibility-condition',
  'smz-form-input-builder-visibility-function',
  'smz-form-input-builder-data-dependency-some',
  'smz-form-input-builder-data-dependency-none',
  'smz-form-input-builder-validator-length',
  'smz-form-input-builder-validator-range',
  'smz-form-input-builder-validator-custom',
  'smz-form-input-builder-validator-email',
  'smz-form-input-builder-validator-required-calendar',
  'smz-form-input-builder-place-at',
  'smz-form-input-builder-group-getter-chain',
] as const;

export type HarnessFormInputBuilderScenarioId = (typeof HARNESS_FORM_INPUT_BUILDER_SCENARIO_IDS)[number];

function disableInputControlForHarness(control: {
  isDisabled?: boolean;
  _inputFormControl?: AbstractControl | null;
}): void {
  control.isDisabled = true;
  control._inputFormControl?.disable({ emitEvent: false });
}

export function getHarnessFormInputBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-input-builder-set-layout': buildInputSetLayout,
    'smz-form-input-builder-customize-styles': buildInputCustomizeStyles,
    'smz-form-input-builder-hide': buildInputHide,
    'smz-form-input-builder-hide-label': buildInputHideLabel,
    'smz-form-input-builder-disable': buildInputDisable,
    'smz-form-input-builder-exclude-from-response': buildExcludeFromResponse,
    'smz-form-input-builder-override-response-format': buildOverrideResponseFormat,
    'smz-form-input-builder-with-help': buildWithHelp,
    'smz-form-input-builder-with-custom-tooltip': buildWithCustomTooltip,
    'smz-form-input-builder-with-popover': buildWithPopover,
    'smz-form-input-builder-with-conditional-tooltip': buildWithConditionalTooltip,
    'smz-form-input-builder-visibility-condition': buildVisibilityCondition,
    'smz-form-input-builder-visibility-function': buildVisibilityFunction,
    'smz-form-input-builder-data-dependency-some': buildDataDependencySome,
    'smz-form-input-builder-data-dependency-none': buildDataDependencyNone,
    'smz-form-input-builder-validator-length': buildValidatorLength,
    'smz-form-input-builder-validator-range': buildValidatorRange,
    'smz-form-input-builder-validator-custom': buildValidatorCustom,
    'smz-form-input-builder-validator-email': buildValidatorEmail,
    'smz-form-input-builder-validator-required-calendar': buildValidatorRequiredCalendar,
    'smz-form-input-builder-place-at': buildPlaceAt,
    'smz-form-input-builder-group-getter-chain': buildGroupGetterChain,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

function probeForm(): SmzFormBuilder<unknown> {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnAllChanges()
    .setDebounceTime(80);
}

function buildInputSetLayout(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('layoutInput', 'Input layout probe', '')
        .setLayout('EXTRA_SMALL', 'col-4')
    .group
    .form
    .build();
}

function buildInputCustomizeStyles(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('styledInput', 'Styled input', '')
        .customizeStyles('harness-probe-input-style-class')
    .group
    .form
    .build();
}

function buildInputHide(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('hiddenInput', 'Hidden input label', 'x')
        .hide()
      .group
      .text('visibleInput', 'Visible input', 'y')
    .group
    .form
    .build();
}

function buildInputHideLabel(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('hideLabelField', 'Probe hide label text', '')
        .hideLabel()
    .group
    .form
    .build();
}

function buildInputDisable(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('disabledField', 'Disabled field', 'cannot type')
        .disable()
    .group
    .form
    .build();
}

function buildExcludeFromResponse(): FormConfig {
  return probeForm()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('includedField', 'Included in response', 'keep-me')
      .group
      .text('excludedField', 'Excluded from response', 'secret')
        .excludeFromResponse()
    .group
    .form
    .build();
}

function buildOverrideResponseFormat(): FormConfig {
  return probeForm()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .dropdown(
        'formatIdOnly',
        'Id only dropdown',
        [
          { id: '1', name: 'Alpha' },
          { id: '2', name: 'Beta' },
        ],
        '2',
      )
        .overrideResponseFormat('IdOnly')
    .group
    .form
    .build();
}

function buildWithHelp(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('helpField', 'With help icon', '')
        .withHelp('Harness help message for input builder.')
          .input
    .group
    .form
    .build();
}

function buildWithCustomTooltip(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('customTipField', 'Custom tooltip field', '')
        .withCustomTooltip('Custom tooltip body.')
          .withStyleClass('harness-probe-custom-tooltip-icon')
          .withPosition('left')
          .input
    .group
    .form
    .build();
}

function buildWithPopover(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('popoverField', 'Popover field', '')
        .withPopover('<strong>Popover</strong> HTML for harness.')
          .withButtonIcon('fa-regular fa-circle-question')
          .withButtonStyleClass('p-button-secondary harness-probe-popover-button')
          .input
    .group
    .form
    .build();
}

function buildWithConditionalTooltip(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('condTipField', 'Type show for conditional tooltip', '')
        .withConditionalTooltip((formValues: { condTipField?: string } | null | undefined) => {
          const value = formValues?.condTipField;

          if (value === 'show') {
            return 'Conditional tooltip resolved.';
          }

          return null;
        })
          .withStyleClass('harness-probe-conditional-tooltip-icon')
          .withPosition('right')
          .input
    .group
    .form
    .build();
}

function buildVisibilityCondition(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .checkbox('visCondToggle', 'Show conditional field', false)
      .group
      .text('visCondText', 'Appears when toggle is on', '')
        .setVisibilityCondition('visCondToggle', false, [true])
    .group
    .form
    .build();
}

function buildVisibilityFunction(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .checkbox('visFnDriver', 'Drive visibility', false)
      .group
      .text('visFnText', 'Visible when driver is checked', '')
        .setVisibilityFunction((formValues: { visFnDriver?: boolean }) => formValues.visFnDriver === true)
    .group
    .form
    .build();
}

function buildDataDependencySome(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .checkbox('depDriverSomeCb', 'Driver some (checkbox)', false)
      .group
      .text('depTargetSome', 'Target some', 'ready')
        .addDataDependency('depDriverSomeCb', 'some', [true], (control) => {
          disableInputControlForHarness(control);
        })
    .group
    .form
    .build();
}

function buildDataDependencyNone(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .checkbox('depDriverNoneCb', 'Driver none (checkbox)', false)
      .group
      .text('depTargetNone', 'Target none', 'ready')
        .addDataDependency('depDriverNoneCb', 'none', [true], (control) => {
          disableInputControlForHarness(control);
        })
    .group
    .form
    .build();
}

function buildValidatorLength(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('lenField', 'Length 3–5', '')
        .validators()
          .length(3, 5)
        .input
    .group
    .form
    .build();
}

function buildValidatorRange(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .number('rangeField', 'Number range 5–10', 7)
        .validators()
          .range(5, 10)
        .input
    .group
    .form
    .build();
}

function buildValidatorCustom(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('customField', 'Needs a digit', '')
        .validators()
          .custom(Validators.pattern(/\d/), 'digit', 'Include at least one digit.')
        .input
    .group
    .form
    .build();
}

function buildValidatorEmail(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('emailField', 'Email', '')
        .validators()
          .email()
        .input
    .group
    .form
    .build();
}

function buildValidatorRequiredCalendar(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .calendar('reqCal', 'Required calendar')
        .validators()
          .required()
        .input
    .group
    .form
    .build();
}

function buildPlaceAt(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('paA', 'First', 'a')
      .group
      .text('paB', 'Second', 'b')
      .group
      .text('paC', 'Third', 'c')
        .placeAt('before', 'paA')
    .group
    .form
    .build();
}

function buildGroupGetterChain(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('cgFirst', 'Chain first', 'a')
        .validators()
          .required()
        .input
      .group
      .text('cgSecond', 'Chain second', 'b')
    .group
    .form
    .build();
}
