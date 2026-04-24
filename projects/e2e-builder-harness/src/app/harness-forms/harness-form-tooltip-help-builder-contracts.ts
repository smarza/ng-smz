import { SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormTooltipHelpBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormTooltipHelpBuilder} (signal state on controls after `build()`).
 */
export function runSmzFormTooltipHelpBuilderContracts(): HarnessFormTooltipHelpBuilderContractResult[] {
  const results: HarnessFormTooltipHelpBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  const cfgDefault = new SmzFormBuilder<unknown>()
    .group()
      .text('td', 'Label', '')
        .withHelp('Harness tooltip message')
          .input
    .group
    .form
    .build();

  const tipDefault = cfgDefault.groups[0].children[0].tooltip?.();

  add(
    'tooltip-help-default-position-top',
    tipDefault?.position === 'top',
    tipDefault?.position ?? 'missing',
  );

  add(
    'tooltip-help-default-style-blue-and-question',
    Boolean(
      tipDefault != null
      && tipDefault.styleClass.includes('text-blue-500')
      && tipDefault.styleClass.includes('fa-circle-question'),
    ),
    tipDefault?.styleClass ?? 'missing',
  );

  const cfgStyled = new SmzFormBuilder<unknown>()
    .group()
      .text('ts', 'Label', '')
        .withHelp('Styled')
          .withStyleClass('harness-contract-tooltip-help-style')
        .input
    .group
    .form
    .build();

  const tipStyled = cfgStyled.groups[0].children[0].tooltip?.();

  add(
    'tooltip-help-with-style-class',
    Boolean(tipStyled?.styleClass.includes('harness-contract-tooltip-help-style')),
    tipStyled?.styleClass ?? 'missing',
  );

  for (const pos of ['bottom', 'left', 'right'] as const) {
    const cfg = new SmzFormBuilder<unknown>()
      .group()
        .text(`tp_${pos}`, 'Label', '')
          .withHelp('pos')
            .withPosition(pos)
          .input
      .group
      .form
      .build();

    const tip = cfg.groups[0].children[0].tooltip?.();

    add(`tooltip-help-with-position-${pos}`, tip?.position === pos, tip?.position ?? 'missing');
  }

  const cfgChain = new SmzFormBuilder<unknown>()
    .group()
      .text('thA', 'First', '')
        .withHelp('chain')
          .input
      .group
      .text('thB', 'Second', '')
    .group
    .form
    .build();

  const names = cfgChain.groups[0].children.map((c) => c.propertyName).join(',');

  add(
    'tooltip-help-input-getter-adds-second-control',
    cfgChain.groups[0].children.length === 2 && cfgChain.groups[0].children[1].propertyName === 'thB',
    names,
  );

  return results;
}
