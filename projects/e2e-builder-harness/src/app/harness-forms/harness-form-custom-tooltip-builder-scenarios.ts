/**
 * E2E harness scenarios for {@link SmzFormCustomTooltipBuilder} (via {@link SmzFormInputBuilder#withCustomTooltip}).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_CUSTOM_TOOLTIP_BUILDER_SCENARIO_IDS = [
  'smz-form-custom-tooltip-builder-default',
  'smz-form-custom-tooltip-builder-with-style-class',
  'smz-form-custom-tooltip-builder-positions',
  'smz-form-custom-tooltip-builder-input-getter-chain',
] as const;

export type HarnessFormCustomTooltipBuilderScenarioId =
  (typeof HARNESS_FORM_CUSTOM_TOOLTIP_BUILDER_SCENARIO_IDS)[number];

export function getHarnessFormCustomTooltipBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-custom-tooltip-builder-default': buildDefaultFromWithCustomTooltip,
    'smz-form-custom-tooltip-builder-with-style-class': buildWithStyleClass,
    'smz-form-custom-tooltip-builder-positions': buildAllPositions,
    'smz-form-custom-tooltip-builder-input-getter-chain': buildInputGetterChain,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

/** `withCustomTooltip(message)` only — default empty style class and `top` from {@link SmzFormCustomTooltipBuilder}. */
function buildDefaultFromWithCustomTooltip(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('ctDefault', 'Custom tooltip default field', '')
        .withCustomTooltip('Harness custom tooltip body.')
          .input
    .group
    .form
    .build();
}

function buildWithStyleClass(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('ctStyled', 'Custom tooltip styled field', '')
        .withCustomTooltip('Styled custom tooltip.')
          .withStyleClass('harness-probe-custom-tooltip-builder-style')
          .input
    .group
    .form
    .build();
}

function buildAllPositions(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('ctPosTop', 'Custom tooltip position top', '')
        .withCustomTooltip('t')
          .withStyleClass('harness-ct-pos-top')
          .withPosition('top')
          .input
      .group
      .text('ctPosBottom', 'Custom tooltip position bottom', '')
        .withCustomTooltip('b')
          .withStyleClass('harness-ct-pos-bottom')
          .withPosition('bottom')
          .input
      .group
      .text('ctPosLeft', 'Custom tooltip position left', '')
        .withCustomTooltip('l')
          .withStyleClass('harness-ct-pos-left')
          .withPosition('left')
          .input
      .group
      .text('ctPosRight', 'Custom tooltip position right', '')
        .withCustomTooltip('r')
          .withStyleClass('harness-ct-pos-right')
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
      .text('ctChainA', 'Custom tooltip chain A', '')
        .withCustomTooltip('chain')
          .input
      .group
      .text('ctChainB', 'Custom tooltip chain B', '')
    .group
    .form
    .build();
}
