/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { CommentsForms } from './comments.forms';
import { SmzCommentsDetails } from '../models/comments-details';
import { SmzDialogFeature } from '../../smz-dialogs/models/smz-dialogs';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';


export namespace CommentsDialogs
{

    export function getComment(focus = false, comment: SmzUiTreeNode<SmzCommentsDetails> = null): SmzDialogFeature {
      return {
        type: 'form',
        data: CommentsForms.getCommentForm(focus)
      };

    }

}