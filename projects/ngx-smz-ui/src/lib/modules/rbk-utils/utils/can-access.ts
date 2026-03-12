/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

import { Store } from '@ngxs/store';
import { SmzPresets } from '../../smz-dialogs/models/smz-presets';
import { SmzDialogsService } from '../../smz-dialogs/services/smz-dialogs.service';
import { ToastActions } from '../../../state/global/application/application.actions.toast';
import { GlobalInjector } from '../../../common/services/global-injector';

export function CanAccess(
  /**
  * claim.
  */
  claim: string,
  /**
  * Message.
  */
  message?: string,
  /**
  *
  * Define o método para mostrar a mensagem caso o usuário não possua acesso
  */
  displayMethod?: 'dialog' | 'toast') {
  return (target: object, key: string | symbol, descriptor: PropertyDescriptor) => {
    const original = descriptor.value;

    descriptor.value = function (...args: never[]) {
      const dialogs = GlobalInjector.instance.get(SmzDialogsService);
      const store = GlobalInjector.instance.get(Store);
      const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

      if (store.selectSnapshot(validationSelectors.hasClaimAccess(claim))) {
        return original.apply(this, args);
      }
      else {
        const displayMessage = message ?? 'Usuário não possuí acesso para acessar essa funcionalidade.';

        if (displayMethod === 'toast') {
          // Mostrar com toast
          store.dispatch(new ToastActions.Warning(displayMessage));
        }
        else {
          // Mostrar com diálogo (padrão)
          dialogs.open({
            title: 'Acesso negado',
            features: [{ type: 'message', data: displayMessage }],
            callbacks: {
              onClose: () => null
            },
            presetId: SmzPresets.Message,
          });
        }
      }
    };

    return descriptor;
  };
}