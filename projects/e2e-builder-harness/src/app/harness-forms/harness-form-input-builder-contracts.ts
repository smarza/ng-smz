import { SmzFormBuilder } from '@ngx-smz/core';

export interface HarnessFormInputBuilderContractResult {
  id: string;
  pass: boolean;
  detail: string;
}

/**
 * Runtime checks for {@link SmzFormInputBuilder} (via {@link SmzFormBuilder#group} input chains).
 */
export function runSmzFormInputBuilderContracts(): HarnessFormInputBuilderContractResult[] {
  const results: HarnessFormInputBuilderContractResult[] = [];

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

  expectThrow('input-placeAt-same-property', () => {
    group()
      .text('same', 'A', '')
      .placeAt('after', 'same');
  });

  expectThrow('input-placeAt-destiny-missing', () => {
    group()
      .text('orphan', 'A', '')
      .placeAt('after', 'missing');
  });

  expectThrow('input-placeAt-already-after', () => {
    group()
      .text('paX', 'X', '')
      .group
      .text('paY', 'Y', '')
      .placeAt('after', 'paX');
  });

  expectThrow('input-placeAt-already-before', () => {
    const g = group();
    const first = g.text('xbA', 'A', '');
    g.text('xbB', 'B', '');
    first.placeAt('before', 'xbB');
  });

  expectThrow('input-visibility-condition-conflicts-function', () => {
    group()
      .checkbox('c1', 'C', false)
      .group
      .text('t1', 'T', '')
        .setVisibilityFunction(() => true)
        .setVisibilityCondition('c1', false, [true]);
  });

  expectThrow('input-visibility-function-conflicts-condition', () => {
    group()
      .checkbox('c2', 'C', false)
      .group
      .text('t2', 'T', '')
        .setVisibilityCondition('c2', false, [true])
        .setVisibilityFunction(() => true);
  });

  return results;
}
