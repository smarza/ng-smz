/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzDialog } from '../../smz-dialogs/models/smz-dialogs';
import { SmzPresets } from '../../smz-dialogs/models/smz-presets';
import { FaqDetails } from '../models/faqs';
import { FaqsForms } from './faqs.forms';

export namespace FaqsDialogs
{
    export function getDialog(data: FaqDetails, callback: (data: any) => void): SmzDialog<never> {

      return {
        presetId: SmzPresets.SimpleCrud,
        title: 'Editar Pergunta & Resposta',
        features: [FaqsForms.getFormFeature(data)],
        callbacks: {
          onConfirm: (data) => {
            callback(data);
          }
        }
      };

    }

}
