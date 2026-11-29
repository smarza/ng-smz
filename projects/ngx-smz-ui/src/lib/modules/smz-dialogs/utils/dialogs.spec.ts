import '@angular/compiler';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { SmzFormBuilder, SmzFormGroupBuilder } from '../../smz-forms/public-api';
import { showPersistentDialog } from './dialogs';

/** Tipagem pública que o app consumidor contornava com casts (smarza/ng-smz#101). Só tipos: nada é executado. */
interface ClientePayload {
  id: string;
  nome: string;
}

describe('tipagem pública do core', () => {
  it('showPersistentDialog aceita uma ação com payload tipado, sem cast', () => {
    const salvar = (payload: ClientePayload): void => {
      expect(payload.nome).toBeDefined();
    };
    // Verificado pelo `tsc -p projects/ngx-smz-ui/tsconfig.spec.json`: a chamada compila sem `as unknown as ...`.
    const abrir = (): void => showPersistentDialog({ id: '1', nome: 'Maria' }, 'Cliente', 'Editar cliente', salvar);
    const abrirSemTipo = (): void => showPersistentDialog({}, 'Cliente', 'Editar cliente', (payload) => expectTypeOf(payload).toBeUnknown());

    expect(typeof abrir).toBe('function');
    expect(typeof abrirSemTipo).toBe('function');
    expectTypeOf(showPersistentDialog<ClientePayload>).parameter(3).toEqualTypeOf<(payload: ClientePayload) => void>();
  });

  it('SmzFormGroupBuilder sai na API pública e é o tipo de SmzFormBuilder.group()', () => {
    expectTypeOf<ReturnType<SmzFormBuilder<ClientePayload>['group']>>().toEqualTypeOf<SmzFormGroupBuilder<ClientePayload>>();
    expect(SmzFormGroupBuilder).toBeTypeOf('function');
  });
});
