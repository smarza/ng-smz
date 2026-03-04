/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ComponentData } from '../../../common/modules/inject-content/models/injectable.model';
import { SmzDialog } from '../../smz-dialogs/models/smz-dialogs';


export namespace ShowCommentsDialogs
{

    export function showComents(data: { id: string, number: string}): SmzDialog<any> {
      const componentData: ComponentData = {
        component: CommentsSectionComponent,
        inputs: [
          { input: 'orderId', data: data.id },
          { input: 'loadOnInit', data: true },
          { input: 'fullWidth', data: true }
        ]
      };

      return {
        title: `Comentários: ${data.number}`,
        domElementId: 'comments-dialog',
        features: [
          { type: 'component', data: componentData }
        ],
        behaviors: {
          showCancelButton: false,
          showCloseButton: true,
          showConfirmButton: false,
          showFooter: false,
          closeOnEscape: true,
          // contentPadding: '2em'
        },
        dialogTemplate: {
          extraLarge: { row: 'col-8' },
          large: { row: 'col-10' },
          medium: { row: 'col-10' },
          small: { row: 'col-12' },
        }
      };
    }

}