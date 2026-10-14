import { createSelector } from '@ngxs/store';
import { cloneDeep } from 'lodash-es';
import { CommentsUiState, CommentsUiStateModel } from './comments.state';
import { DbData } from '../../../modules/smz-faqs/models/faqs';
import { SmzCommentsDetails } from '../../../modules/smz-comments/models/comments-details';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

function toComparableCommentDate(details: SmzCommentsDetails | null | undefined): number {
  if (details == null) {
    return 0;
  }

  const rawValue = details.lastUpdated ?? details.timestamp ?? details.date;

  if (rawValue == null) {
    return 0;
  }

  return new Date(rawValue).getTime();
}

function sortCommentsByDateDescending(
  items: SmzUiTreeNode<SmzCommentsDetails>[],
): SmzUiTreeNode<SmzCommentsDetails>[] {
  return [...items].sort((firstNode, secondNode) => {
    const firstDate = toComparableCommentDate(firstNode.data);
    const secondDate = toComparableCommentDate(secondNode.data);

    return secondDate - firstDate;
  });
}

export class CommentsUiSelector {
  public static comments(id: string): (state: CommentsUiStateModel) => DbData<SmzUiTreeNode<SmzCommentsDetails>[]> {
    return createSelector([CommentsUiState], (state: CommentsUiStateModel): DbData<SmzUiTreeNode<SmzCommentsDetails>[]> => {
      const raw = state.comments[id];
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- cloneDeep from lodash-es
      const data = raw != null ? (cloneDeep(raw) as DbData<SmzUiTreeNode<SmzCommentsDetails>[]>) : null;

      if (data != null) {
        return { ...data, items: sortCommentsByDateDescending(data.items) };
      }
      return {
        items: [],
        lastUpdated: new Date()
      };
    }) as (state: CommentsUiStateModel) => DbData<SmzUiTreeNode<SmzCommentsDetails>[]>;
  }
}
