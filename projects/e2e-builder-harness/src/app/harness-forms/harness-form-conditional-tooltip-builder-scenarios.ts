/**
 * E2E harness scenarios for {@link SmzFormConditionalTooltipBuilder} (via {@link SmzFormInputBuilder#withConditionalTooltip}).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_CONDITIONAL_TOOLTIP_BUILDER_SCENARIO_IDS = [
  'smz-form-conditional-tooltip-builder-default',
  'smz-form-conditional-tooltip-builder-with-style-class',
  'smz-form-conditional-tooltip-builder-positions',
  'smz-form-conditional-tooltip-builder-input-getter-chain',
] as const;

export type HarnessFormConditionalTooltipBuilderScenarioId =
  (typeof HARNESS_FORM_CONDITIONAL_TOOLTIP_BUILDER_SCENARIO_IDS)[number];

export function getHarnessFormConditionalTooltipBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-conditional-tooltip-builder-default': buildDefault,
    'smz-form-conditional-tooltip-builder-with-style-class': buildWithStyleClass,
    'smz-form-conditional-tooltip-builder-positions': buildAllPositions,
    'smz-form-conditional-tooltip-builder-input-getter-chain': buildInputGetterChain,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

function buildDefault(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('condDef', 'Conditional tooltip default field', '')
        .withConditionalTooltip((formValues: { condDef?: string } | null | undefined) => {
          const value = formValues?.condDef;

          if (value === 'yes') {
            return 'Conditional warning when value is yes.';
          }

          return null;
        })
          .input
    .group
    .form
    .build();
}

function buildWithStyleClass(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('condStyled', 'Conditional styled field', '')
        .withConditionalTooltip((formValues: { condStyled?: string } | null | undefined) => {
          const value = formValues?.condStyled;

          if (value === 'show') {
            return 'Styled conditional message.';
          }

          return null;
        })
          .withStyleClass('harness-probe-conditional-tooltip-builder-style')
          .withPosition('right')
          .input
    .group
    .form
    .build();
}

function buildAllPositions(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('cwpTop', 'CW position top', '')
        .withConditionalTooltip((v: { cwpTop?: string } | null | undefined) => (v?.cwpTop === 'go' ? 't' : null))
          .withStyleClass('harness-cwarn-pos-top')
          .withPosition('top')
          .input
      .group
      .text('cwpBottom', 'CW position bottom', '')
        .withConditionalTooltip((v: { cwpBottom?: string } | null | undefined) => (v?.cwpBottom === 'go' ? 'b' : null))
          .withStyleClass('harness-cwarn-pos-bottom')
          .withPosition('bottom')
          .input
      .group
      .text('cwpLeft', 'CW position left', '')
        .withConditionalTooltip((v: { cwpLeft?: string } | null | undefined) => (v?.cwpLeft === 'go' ? 'l' : null))
          .withStyleClass('harness-cwarn-pos-left')
          .withPosition('left')
          .input
      .group
      .text('cwpRight', 'CW position right', '')
        .withConditionalTooltip((v: { cwpRight?: string } | null | undefined) => (v?.cwpRight === 'go' ? 'r' : null))
          .withStyleClass('harness-cwarn-pos-right')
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
      .text('cwtA', 'Conditional chain A', '')
        .withConditionalTooltip(() => null)
          .input
      .group
      .text('cwtB', 'Conditional chain B', '')
    .group
    .form
    .build();
}
