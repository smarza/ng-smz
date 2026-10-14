/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzControlType, SmzTextAreaControl } from '../../smz-forms/models/control-types';
import { SmzForm, SmzFormGroup } from '../../smz-forms/models/smz-forms';
import { SmzCommentsDetails } from '../models/comments-details';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';


export namespace CommentsForms
{
  export function getCommentForm(focus = false, comment: SmzUiTreeNode<SmzCommentsDetails> = null): SmzForm<any> {

    const form: SmzForm<any> = {
      formId: 'comment-form',
      behaviors: { flattenResponse: true, avoidFocusOnLoad: !focus },
      groups: [
        getCommentInput(comment),
      ],
    };

    return form;

  }


  export function getCommentInput(comment: SmzUiTreeNode<SmzCommentsDetails> = null): SmzFormGroup {
    const label = comment != null ? comment.label : null;

    const commentInput: SmzTextAreaControl = {
      propertyName: 'comment', name: 'Escreva seu comentário', type: SmzControlType.TEXT_AREA,
      defaultValue: label,
      template: { large: { row: 'col-12' } },
      validatorsPreset: { isRequired: true, minLength: 2 },
      isDisabled: false, textAreaRows: 7,
      advancedSettings: {
        validationMessages: [
          { type: 'minlength', message: 'O campo deve conter pelo menos 2 caracteres' },
        ]
      }
    };

    return {
      name: '', showName: false,
      children: [commentInput],
    };
  }

}




