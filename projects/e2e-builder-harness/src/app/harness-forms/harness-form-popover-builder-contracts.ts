import { SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormPopoverBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormPopoverBuilder} (signal state on controls after `build()`).
 */
export function runSmzFormPopoverBuilderContracts(): HarnessFormPopoverBuilderContractResult[] {
  const results: HarnessFormPopoverBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  const cfgDefault = new SmzFormBuilder<unknown>()
    .group()
      .text('pd', 'Label', '')
        .withPopover('<p>Popover content</p>')
          .input
    .group
    .form
    .build();

  const popDefault = cfgDefault.groups[0].children[0].popover?.();

  add(
    'popover-from-with-popover',
    popDefault != null
      && popDefault.content === '<p>Popover content</p>'
      && popDefault.buttonIcon === 'fa-regular fa-circle-question'
      && popDefault.buttonStyleClass === 'p-button-primary',
    JSON.stringify(popDefault ?? null),
  );

  const cfgIcon = new SmzFormBuilder<unknown>()
    .group()
      .text('pi', 'Label', '')
        .withPopover('x')
          .withButtonIcon('fa-solid fa-bolt harness-contract-popover-icon')
        .input
    .group
    .form
    .build();

  const popIcon = cfgIcon.groups[0].children[0].popover?.();

  add(
    'popover-with-button-icon',
    Boolean(popIcon?.buttonIcon.includes('harness-contract-popover-icon')),
    popIcon?.buttonIcon ?? 'missing',
  );

  const cfgStyle = new SmzFormBuilder<unknown>()
    .group()
      .text('ps', 'Label', '')
        .withPopover('y')
          .withButtonStyleClass('p-button-help harness-contract-popover-style')
        .input
    .group
    .form
    .build();

  const popStyle = cfgStyle.groups[0].children[0].popover?.();

  add(
    'popover-with-button-style-class',
    Boolean(popStyle?.buttonStyleClass.includes('harness-contract-popover-style')),
    popStyle?.buttonStyleClass ?? 'missing',
  );

  const cfgChain = new SmzFormBuilder<unknown>()
    .group()
      .text('pA', 'First', '')
        .withPopover('h')
          .input
      .group
      .text('pB', 'Second', '')
    .group
    .form
    .build();

  const names = cfgChain.groups[0].children.map((c) => c.propertyName).join(',');

  add(
    'popover-input-getter-adds-second-control',
    cfgChain.groups[0].children.length === 2 && cfgChain.groups[0].children[1].propertyName === 'pB',
    names,
  );

  return results;
}
