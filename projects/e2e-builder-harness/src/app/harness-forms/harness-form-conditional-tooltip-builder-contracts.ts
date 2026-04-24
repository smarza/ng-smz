import { SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormConditionalTooltipBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormConditionalTooltipBuilder} (`warning` signal and `warningFunction` on the control).
 */
export function runSmzFormConditionalTooltipBuilderContracts(): HarnessFormConditionalTooltipBuilderContractResult[] {
  const results: HarnessFormConditionalTooltipBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  const cfgDefault = new SmzFormBuilder<unknown>()
    .group()
      .text('cw', 'Label', '')
        .withConditionalTooltip((v: { cw?: string } | null | undefined) => (v?.cw === 'x' ? 'warning text' : null))
          .input
    .group
    .form
    .build();

  const inputDefault = cfgDefault.groups[0].children[0];
  const warnDefault = inputDefault.warning?.();

  add(
    'conditional-tooltip-warning-signal-defaults',
    warnDefault != null
      && warnDefault.value === null
      && warnDefault.position === 'top'
      && warnDefault.styleClass.includes('fa-exclamation-triangle')
      && warnDefault.styleClass.includes('text-red-500'),
    warnDefault?.styleClass ?? 'missing',
  );

  const fn = inputDefault.warningFunction;

  add(
    'conditional-tooltip-resolve-message',
    fn != null && fn({ cw: 'x' }) === 'warning text' && fn({ cw: 'n' }) === null,
    fn === null ? 'no fn' : 'ok',
  );

  const cfgStyled = new SmzFormBuilder<unknown>()
    .group()
      .text('cws', 'Label', '')
        .withConditionalTooltip(() => null)
          .withStyleClass('harness-contract-conditional-tooltip-style')
        .input
    .group
    .form
    .build();

  const warnStyled = cfgStyled.groups[0].children[0].warning?.();

  add(
    'conditional-tooltip-with-style-class',
    Boolean(warnStyled?.styleClass.includes('harness-contract-conditional-tooltip-style')),
    warnStyled?.styleClass ?? 'missing',
  );

  for (const pos of ['bottom', 'left', 'right'] as const) {
    const cfg = new SmzFormBuilder<unknown>()
      .group()
        .text(`cwp_${pos}`, 'Label', '')
          .withConditionalTooltip(() => null)
            .withPosition(pos)
          .input
      .group
      .form
      .build();

    const w = cfg.groups[0].children[0].warning?.();

    add(`conditional-tooltip-with-position-${pos}`, w?.position === pos, w?.position ?? 'missing');
  }

  const cfgChain = new SmzFormBuilder<unknown>()
    .group()
      .text('cA', 'First', '')
        .withConditionalTooltip(() => null)
          .input
      .group
      .text('cB', 'Second', '')
    .group
    .form
    .build();

  const names = cfgChain.groups[0].children.map((c) => c.propertyName).join(',');

  add(
    'conditional-tooltip-input-getter-adds-second-control',
    cfgChain.groups[0].children.length === 2 && cfgChain.groups[0].children[1].propertyName === 'cB',
    names,
  );

  return results;
}
