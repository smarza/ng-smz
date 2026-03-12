import { createSelector } from '@ngxs/store';
import { cloneDeep } from 'lodash-es';
import { CommentsUiState, CommentsUiStateModel } from './comments.state';
import { sortArray } from '../../../common/utils/utils';
import { DbData } from '../../../modules/smz-faqs/models/faqs';
import { TreeNode } from 'primeng/api';
import { SmzCommentsDetails } from '../../../modules/smz-comments/models/comments-details';

export class CommentsUiSelector {
  public static comments(id: string): (state: CommentsUiStateModel) => DbData<TreeNode<SmzCommentsDetails>[]> {
    return createSelector([CommentsUiState], (state: CommentsUiStateModel): DbData<TreeNode<SmzCommentsDetails>[]> => {
      const raw = state.comments[id];
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
      const data = raw != null ? (cloneDeep(raw) as DbData<TreeNode<SmzCommentsDetails>[]>) : null;

      if (data != null) {
        return { ...data, items: sortArray(data.items, 'data.date', -1) };
      }
      return {
        items: [],
        lastUpdated: new Date()
      };
    }) as (state: CommentsUiStateModel) => DbData<TreeNode<SmzCommentsDetails>[]>;
  }
}
