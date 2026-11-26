/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, NgZone } from '@angular/core';
import { isWithinTime } from '../utils/utils';
import { GlobalInjector } from '../../../common/services/global-injector';
import { Message } from '../../smz-toast/toast';
import { SmzMessageService, SmzToastHandle } from '@ngx-smz/ui-kit';

@Injectable({providedIn: 'root'})
export class ToastService {
  public lastMessage: Message;
  public lastUpdated: Date;
  constructor(private messageService: SmzMessageService, private zone: NgZone) {

    if (GlobalInjector.config.rbkUtils.toastConfig == null || GlobalInjector.config.rbkUtils.toastConfig.debounceDistinctDelay == null) {
      throw Error('You need to set the \'debounceDistinctDelay\' at rbkconfig.rbkUtils.toastConfig.');
    }

  }

  public add(message: Message): void {
    if (GlobalInjector.config.rbkUtils.toastConfig.debounceDistinctDelay != null) {
      // Delay ativado

      // Verificar se a mensagem atual é a mesma da anterior
      if (this.lastMessage?.detail === message.detail) {
        const cacheTime = (GlobalInjector.config.rbkUtils.toastConfig?.debounceDistinctDelay ?? 0) / 1000 / 60;

        // Verificar se não existe uma mensagem anterior ou se a mesma já pode ser emitida
        if (this.lastUpdated == null || !isWithinTime(this.lastUpdated, cacheTime)) {
          // Mensagem pode ser mostrada
          this.send(message);
        }
        else {
          // Suprimir mensagem mas registrar no cache
          this.registry(message);
        }
      }
      else {
        // Mensagem diferente da anterior
        this.send(message);
      }

    }
    else {
      // Delay desativado
      this.send(message);
    }
  }

  /**
   * Toast de carregamento que depois vira o resultado, no mesmo lugar:
   * `const toast = toastService.loading('Gerando Excel...'); ... toast.success('Excel gerado com sucesso.');`
   */
  public loading(message: string | Message): SmzToastHandle {
    return this.messageService.loading(message);
  }

  private send(message: Message): void {
    this.messageService.add(message);
    this.registry(message);
  }

  private registry(message: Message): void {
    this.lastUpdated = new Date();
    this.lastMessage = message;
  }

}
