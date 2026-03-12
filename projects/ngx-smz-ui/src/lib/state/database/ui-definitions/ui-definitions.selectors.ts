import { createSelector, Selector } from '@ngxs/store';
import { UiDefinitionsDbState, UiDefinitionsDbStateModel } from './ui-definitions.state';
import { cloneDeep } from 'lodash-es';
import { FormDefinitionData, FormGroupConfig } from '../../../builders/smz-dialogs/dialog-input-conversion';

// @dynamic
export class UiDefinitionsDbSelectors {
  public static single(entity: string, mode: string): (state: UiDefinitionsDbStateModel) => FormGroupConfig[] {
    return createSelector([UiDefinitionsDbState], (state: UiDefinitionsDbStateModel): FormGroupConfig[] => {
      const entityData = state.data?.[entity];
      if (entityData == null) {
        return [];
      }
      if (mode === 'create') {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
        return cloneDeep(entityData.create) as FormGroupConfig[];
      }
      if (mode === 'update') {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
        return cloneDeep(entityData.update) as FormGroupConfig[];
      }
      throw new Error('The only allowed options for "mode" are \'create\' or \'update\'');
    }) as (state: UiDefinitionsDbStateModel) => FormGroupConfig[];
  }

  @Selector([UiDefinitionsDbState])
  public static data(state: UiDefinitionsDbStateModel): Record<string, FormDefinitionData> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
    return cloneDeep(state.data) as Record<string, FormDefinitionData>;
  }

}