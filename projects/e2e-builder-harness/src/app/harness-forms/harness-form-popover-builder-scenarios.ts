/**
 * E2E harness scenarios for {@link SmzFormPopoverBuilder} (via {@link SmzFormInputBuilder#withPopover}).
 */
import { SmzFormBuilder, type SmzForm } from '@ngx-smz/core';

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

export const HARNESS_FORM_POPOVER_BUILDER_SCENARIO_IDS = [
  'smz-form-popover-builder-default',
  'smz-form-popover-builder-with-button-icon',
  'smz-form-popover-builder-with-button-style-class',
  'smz-form-popover-builder-input-getter-chain',
] as const;

export type HarnessFormPopoverBuilderScenarioId = (typeof HARNESS_FORM_POPOVER_BUILDER_SCENARIO_IDS)[number];

export function getHarnessFormPopoverBuilderConfig(caseId: string): SmzForm<unknown> | undefined {
  const builders: Record<string, () => FormConfig> = {
    'smz-form-popover-builder-default': buildDefaultFromWithPopover,
    'smz-form-popover-builder-with-button-icon': buildWithButtonIcon,
    'smz-form-popover-builder-with-button-style-class': buildWithButtonStyleClass,
    'smz-form-popover-builder-input-getter-chain': buildInputGetterChain,
  };

  const build = builders[caseId];

  if (build === undefined) {
    return undefined;
  }

  return build();
}

/** `withPopover(content)` only — defaults from {@link SmzFormPopoverBuilder}. */
function buildDefaultFromWithPopover(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('popDefault', 'Popover default field', '')
        .withPopover('<strong>Harness</strong> popover HTML.')
          .input
    .group
    .form
    .build();
}

function buildWithButtonIcon(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('popIcon', 'Popover custom icon field', '')
        .withPopover('Icon probe body.')
          .withButtonIcon('fa-solid fa-star harness-probe-popover-icon-star')
          .input
    .group
    .form
    .build();
}

function buildWithButtonStyleClass(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('popStyle', 'Popover custom style field', '')
        .withPopover('Style probe body.')
          .withButtonStyleClass('p-button-secondary harness-probe-popover-builder-btn')
          .input
    .group
    .form
    .build();
}

function buildInputGetterChain(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 'col-12')
      .text('popChainA', 'Popover chain A', '')
        .withPopover('A')
          .input
      .group
      .text('popChainB', 'Popover chain B', '')
    .group
    .form
    .build();
}
