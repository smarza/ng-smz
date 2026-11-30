import '@angular/compiler';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { SmzFormBuilder, SmzFormGroupBuilder } from '../../smz-forms/public-api';
import { SmzDialogBuilder } from '../../../builders/smz-dialogs/dialog-builder';
import { SmzTextColumnBuilder } from '../../../builders/smz-tables/column-builder';
import { FormGroupComponent } from '../../smz-forms/features/form-group/form-group.component';
import { SmzFormViewdata } from '../../smz-forms/models/form-viewdata';
import { SmzExportCellValue, SmzTableColumn } from '../../smz-tables/models/table-column';
import { SmzDialogSaveAction } from '../models/smz-dialogs';
import { showPersistentDialog } from './dialogs';

/** Tipagem pública que o app consumidor contornava com casts (smarza/ng-smz#101). Só tipos: nada é executado. */
interface ClientePayload {
  id: string;
  nome: string;
}

describe('tipagem pública do core', () => {
  it('showPersistentDialog aceita a classe de uma ação NGXS com payload tipado, sem cast', () => {
    // O diálogo faz `store.dispatch(new action(payload))`: a ação é uma classe, não uma função.
    class SalvarCliente {
      public static readonly type = '[Cliente] Salvar';
      constructor(public data: ClientePayload) {}
    }
    class SemPayload {
      public static readonly type = '[Cliente] Sem payload';
    }
    // Verificado pelo `tsc -p projects/ngx-smz-ui/tsconfig.spec.json`: as chamadas compilam sem `as unknown as ...`.
    const abrir = (): void => showPersistentDialog({ id: '1', nome: 'Maria' }, 'Cliente', 'Editar cliente', SalvarCliente);
    const abrirSemPayload = (): void => showPersistentDialog({}, 'Cliente', 'Editar cliente', SemPayload);
    const builder = (): SmzDialogBuilder<unknown> => new SmzDialogBuilder().onSave(SalvarCliente);

    expect(typeof abrir).toBe('function');
    expect(typeof abrirSemPayload).toBe('function');
    expect(typeof builder).toBe('function');
    expectTypeOf(showPersistentDialog<ClientePayload>).parameter(3).toEqualTypeOf<SmzDialogSaveAction<ClientePayload>>();
    // Uma função comum quebraria no `new` em tempo de execução, e a tipagem passa a recusá-la.
    const comFuncao = (): void =>
      // @ts-expect-error uma arrow function não é construtível
      showPersistentDialog<ClientePayload>({}, 'Cliente', 'Editar cliente', (payload: ClientePayload) => payload.id);
    expect(typeof comFuncao).toBe('function');
  });

  it('getData aceita uma interface, sem assinatura de índice (smarza/ng-smz#120)', () => {
    interface EscopoAtualizacao {
      id: string;
      ativo: boolean;
    }
    // Só tipos: as funções não são chamadas.
    const lerDoComponente = (form: FormGroupComponent): EscopoAtualizacao => form.getData<EscopoAtualizacao>().data;
    const lerDoViewdata = (viewdata: SmzFormViewdata): EscopoAtualizacao => viewdata.getData<EscopoAtualizacao>().data;
    const semTipo = (form: FormGroupComponent): Record<string, unknown> => form.getData().data;

    expect(typeof lerDoComponente).toBe('function');
    expect(typeof lerDoViewdata).toBe('function');
    expect(typeof semTipo).toBe('function');
  });

  it('setExportTransform aceita um valor de célula booleano, numérico ou data (smarza/ng-smz#121)', () => {
    interface Linha {
      ativo: boolean;
    }
    const booleano = (coluna: SmzTextColumnBuilder<Linha>): SmzTextColumnBuilder<Linha> =>
      coluna.setExportTransform((data: boolean) => data);
    const numero = (coluna: SmzTextColumnBuilder<Linha>): SmzTextColumnBuilder<Linha> =>
      coluna.setExportTransform((_data: unknown, linha: Linha) => (linha.ativo ? 1 : 0));

    expect(typeof booleano).toBe('function');
    expect(typeof numero).toBe('function');
    expectTypeOf<ReturnType<NonNullable<SmzTableColumn['export']['dataCallback']>>>().toEqualTypeOf<SmzExportCellValue>();
  });

  it('SmzFormGroupBuilder sai na API pública e é o tipo de SmzFormBuilder.group()', () => {
    expectTypeOf<ReturnType<SmzFormBuilder<ClientePayload>['group']>>().toEqualTypeOf<SmzFormGroupBuilder<ClientePayload>>();
    expect(SmzFormGroupBuilder).toBeTypeOf('function');
  });
});
