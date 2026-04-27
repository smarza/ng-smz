import { SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormCustomTooltipBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormCustomTooltipBuilder} (signal state on controls after `build()`).
 */
export function runSmzFormCustomTooltipBuilderContracts(): HarnessFormCustomTooltipBuilderContractResult[] {
  const results: HarnessFormCustomTooltipBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  const cfgDefault = new SmzFormBuilder<unknown>()
    .group()
      .text('ctd', 'Label', '')
        .withCustomTooltip('Custom tooltip message')
          .input
    .group
    .form
    .build();

  const tipDefault = cfgDefault.groups[0].children[0].tooltip?.();

  add(
    'custom-tooltip-from-with-custom-tooltip',
    tipDefault != null
      && tipDefault.value === 'Custom tooltip message'
      && tipDefault.position === 'top'
      && tipDefault.styleClass === '',
    JSON.stringify(tipDefault ?? null),
  );

  const cfgStyled = new SmzFormBuilder<unknown>()
    .group()
      .text('cts', 'Label', '')
        .withCustomTooltip('Body')
          .withStyleClass('harness-contract-custom-tooltip-style')
        .input
    .group
    .form
    .build();

  const tipStyled = cfgStyled.groups[0].children[0].tooltip?.();

  add(
    'custom-tooltip-with-style-class',
    Boolean(tipStyled?.styleClass.includes('harness-contract-custom-tooltip-style')),
    tipStyled?.styleClass ?? 'missing',
  );

  for (const pos of ['bottom', 'left', 'right'] as const) {
    const cfg = new SmzFormBuilder<unknown>()
      .group()
        .text(`ctp_${pos}`, 'Label', '')
          .withCustomTooltip('x')
            .withPosition(pos)
          .input
      .group
      .form
      .build();

    const tip = cfg.groups[0].children[0].tooltip?.();

    add(`custom-tooltip-with-position-${pos}`, tip?.position === pos, tip?.position ?? 'missing');
  }

  const cfgChain = new SmzFormBuilder<unknown>()
    .group()
      .text('ctA', 'First', '')
        .withCustomTooltip('h')
          .input
      .group
      .text('ctB', 'Second', '')
    .group
    .form
    .build();

  const names = cfgChain.groups[0].children.map((c) => c.propertyName).join(',');

  add(
    'custom-tooltip-input-getter-adds-second-control',
    cfgChain.groups[0].children.length === 2 && cfgChain.groups[0].children[1].propertyName === 'ctB',
    names,
  );

  return results;
}
