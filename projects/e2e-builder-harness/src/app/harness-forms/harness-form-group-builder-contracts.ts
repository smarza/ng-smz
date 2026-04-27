import { of } from 'rxjs';
import { SmzControlType, type SmzContentMaskControl, SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormGroupBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

const breakpointTemplateKey: Record<
  'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
  'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge'
> = {
  EXTRA_SMALL: 'extraSmall',
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
  EXTRA_LARGE: 'extraLarge',
};

/**
 * Runtime checks for {@link SmzFormGroupBuilder} (via {@link SmzFormBuilder#group}).
 * Rendered by {@link HarnessFormGroupBuilderContractsPageComponent} for Playwright.
 */
export function runSmzFormGroupBuilderContracts(): HarnessFormGroupBuilderContractResult[] {
  const results: HarnessFormGroupBuilderContractResult[] = [];

  const add = (id: string, pass: boolean, detail: string): void => {
    results.push({ id, pass, detail });
  };

  const expectThrow = (id: string, run: () => void): void => {
    try {
      run();
      add(id, false, 'expected throw');
    }
    catch {
      add(id, true, 'threw');
    }
  };

  const group = (): ReturnType<SmzFormBuilder<unknown>['group']> => new SmzFormBuilder<unknown>().group();

  expectThrow('group-property-dot-calendar', () => {
    group().calendar('a.b', 'L');
  });

  expectThrow('group-property-dot-checkbox', () => {
    group().checkbox('a.b', 'L');
  });

  expectThrow('group-property-dot-checkbox-group', () => {
    group().checkboxGroup('a.b', 'L', [{ id: '1', name: 'A' }]);
  });

  expectThrow('group-property-dot-dropdown', () => {
    group().dropdown('a.b', 'L', [{ id: '1', name: 'A' }]);
  });

  expectThrow('group-property-dot-linked-dropdown', () => {
    group().linkedDropdown('a.b', 'p', 'L', [{ parentId: 'p', data: [{ id: '1', name: 'A' }] }], '1');
  });

  expectThrow('group-property-dot-multiselect', () => {
    group().multiselect('a.b', 'L', [{ id: '1', name: 'A' }]);
  });

  expectThrow('group-property-dot-linked-multiselect', () => {
    group().linkedMultiselect('a.b', 'p', 'L', [{ parentId: 'p', data: [{ id: '1', name: 'A' }] }], []);
  });

  expectThrow('group-property-dot-colorPicker', () => {
    group().colorPicker('a.b', 'L');
  });

  expectThrow('group-property-dot-currency', () => {
    group().currency('a.b', 'L');
  });

  expectThrow('group-property-dot-number', () => {
    group().number('a.b', 'L');
  });

  expectThrow('group-property-dot-radioGroup', () => {
    group().radioGroup('a.b', 'L', [{ id: '1', name: 'A' }]);
  });

  expectThrow('group-property-dot-switch', () => {
    group().switch('a.b', 'L');
  });

  expectThrow('group-property-dot-textArea', () => {
    group().textArea('a.b', 'L');
  });

  expectThrow('group-property-dot-contentMask', () => {
    group().contentMask('a.b', 'L');
  });

  expectThrow('group-property-dot-tagArea', () => {
    group().tagArea('a.b', 'L');
  });

  expectThrow('group-property-dot-autocompleteTagArea', () => {
    group().autocompleteTagArea('a.b', 'L');
  });

  expectThrow('group-property-dot-text', () => {
    group().text('a.b', 'L');
  });

  expectThrow('group-property-dot-textButton', () => {
    group().textButton('a.b', 'L', '', () => of({ isValid: true }));
  });

  expectThrow('group-property-dot-file', () => {
    group().file('a.b', 'L');
  });

  expectThrow('group-property-dot-list', () => {
    group().list('a.b', 'L');
  });

  expectThrow('group-property-dot-mask', () => {
    group().mask('a.b', 'L');
  });

  expectThrow('group-property-dot-password', () => {
    group().password('a.b', 'L');
  });

  expectThrow('group-property-dot-tree', () => {
    group().tree('a.b', 'L');
  });

  expectThrow('group-property-dot-addPasswordConfirmation', () => {
    group().addPasswordConfirmation('a.b', 'Confirm label');
  });

  expectThrow('group-dropdown-missing-label-and-options', () => {
    group().dropdown('onlyName');
  });

  expectThrow('group-textButton-callback-required', () => {
    group().textButton('tb', 'TB', '');
  });

  try {
    const formBuilder = new SmzFormBuilder<unknown>();
    const firstGroup = formBuilder.group();
    firstGroup.list('li', 'A');
    firstGroup.list('li', 'Relabel');
    add('group-list-relabel-when-exists-throws', false, 'expected throw');
  }
  catch {
    add('group-list-relabel-when-exists-throws', true, 'threw');
  }

  {
    const formBuilder = new SmzFormBuilder<unknown>();
    const groupBuilder = formBuilder.group();
    const formRef = groupBuilder.form;
    const ok = formRef === formBuilder;
    add('group-form-getter-round-trip', ok, ok ? 'ok' : 'group.form mismatch');
  }

  {
    const form = new SmzFormBuilder<unknown>()
      .group()
      .setLayout('MEDIUM', 'col-6')
    .form
    .build();
    const template = form.groups[0].template as Record<string, { row?: string }> | null | undefined;
    const key = breakpointTemplateKey.MEDIUM;
    const row = template?.[key]?.row;
    const pass = row === 'col-6';
    add('group-setLayout-merges-template-row', pass, pass ? 'ok' : `row was ${row}`);
  }

  {
    const breakpoints: Array<['EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE', 'col-12']> = [
      ['EXTRA_SMALL', 'col-12'],
      ['SMALL', 'col-12'],
      ['MEDIUM', 'col-12'],
      ['LARGE', 'col-12'],
      ['EXTRA_LARGE', 'col-12'],
    ];
    let allPass = true;
    const details: string[] = [];
    for (const [bp, col] of breakpoints) {
      const built = new SmzFormBuilder<unknown>().group().setLayout(bp, col).form.build();
      const t = built.groups[0].template as Record<string, { row?: string }> | null | undefined;
      const k = breakpointTemplateKey[bp];
      const r = t?.[k]?.row;
      if (r !== col) {
        allPass = false;
        details.push(`${bp}:${String(r)}`);
      }
    }
    add('getSmzTemplate-all-breakpoints-via-setLayout', allPass, allPass ? 'ok' : details.join(', '));
  }

  {
    const form = new SmzFormBuilder<unknown>()
      .group()
      .contentMask('cm', 'Content mask defaults')
    .group
    .form
    .build();
    const child = form.groups[0].children[0] as SmzContentMaskControl;
    const pass =
      child != null
      && child.type === SmzControlType.CONTENT_MASK
      && child.tagClass === 'text-green-500 font-bold'
      && child.variableBegin === '{{'
      && child.variableEnd === '}}';
    add('group-contentMask-creation-uses-control-defaults', pass, pass ? 'ok' : 'default spread from module config not applied');
  }

  return results;
}
