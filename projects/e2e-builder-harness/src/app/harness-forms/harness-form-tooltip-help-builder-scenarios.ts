/**
 * E2E harness scenarios for {@link SmzFormTooltipHelpBuilder} (via {@link SmzFormInputBuilder#withHelp}).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_TOOLTIP_HELP_BUILDER_SCENARIO_IDS = [
  'smz-form-tooltip-help-builder-default',
  'smz-form-tooltip-help-builder-with-style-class',
  'smz-form-tooltip-help-builder-positions',
  'smz-form-tooltip-help-builder-input-getter-chain',
] as const;

export type HarnessFormTooltipHelpBuilderScenarioId = (typeof HARNESS_FORM_TOOLTIP_HELP_BUILDER_SCENARIO_IDS)[number];

export function getHarnessFormTooltipHelpBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-tooltip-help-builder-default': buildDefaultFromWithHelp,
    'smz-form-tooltip-help-builder-with-style-class': buildWithStyleClass,
    'smz-form-tooltip-help-builder-positions': buildAllPositions,
    'smz-form-tooltip-help-builder-input-getter-chain': buildInputGetterChain,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

/** `withHelp(message)` only — default style and position from {@link SmzFormTooltipHelpBuilder}. */
function buildDefaultFromWithHelp(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('thDefault', 'Tooltip help default field', '')
        .withHelp('Harness default tooltip help message.')
          .input
    .group
    .form
    .build();
}

function buildWithStyleClass(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('thStyled', 'Tooltip help styled field', '')
        .withHelp('Styled tooltip help.')
          .withStyleClass('harness-probe-tooltip-help-style')
          .input
    .group
    .form
    .build();
}

function buildAllPositions(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('thPosTop', 'Tooltip position top', '')
        .withHelp('help-top')
          .withPosition('top')
          .input
      .group
      .text('thPosBottom', 'Tooltip position bottom', '')
        .withHelp('help-bottom')
          .withPosition('bottom')
          .input
      .group
      .text('thPosLeft', 'Tooltip position left', '')
        .withHelp('help-left')
          .withPosition('left')
          .input
      .group
      .text('thPosRight', 'Tooltip position right', '')
        .withHelp('help-right')
          .withPosition('right')
          .input
    .group
    .form
    .build();
}

function buildInputGetterChain(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('thChainA', 'After help chain A', '')
        .withHelp('Chain proves input getter returns text builder.')
          .input
      .group
      .text('thChainB', 'After help chain B', '')
    .group
    .form
    .build();
}
