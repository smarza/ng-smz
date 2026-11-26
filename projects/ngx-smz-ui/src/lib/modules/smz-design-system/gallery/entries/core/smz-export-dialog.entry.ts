import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { Store } from '@ngxs/store';
import { LayoutUiActions } from '../../../../../state/ui/layout/layout.actions';
import { SmzDialogsService } from '../../../../smz-dialogs/services/smz-dialogs.service';
import { SmzExportDialogData, SmzExportableColumn } from '../../../../smz-export-dialog/smz-export-dialog.model';
import { SmzExportDialogModule } from '../../../../smz-export-dialog/smz-export-dialog.module';
import { SmzExportableContentType } from '../../../../smz-tables/models/content-types';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Colaborador {
  nome: string;
  setor: { nome: string };
  admissao: string;
  salario: number;
  ativo: boolean;
}

const COLABORADORES: Colaborador[] = [
  { nome: 'Ana Beatriz Lima', setor: { nome: 'Contabilidade' }, admissao: '03/02/2021', salario: 6200.5, ativo: true },
  { nome: 'Bruno Carvalho', setor: { nome: 'Compras' }, admissao: '17/08/2019', salario: 4800, ativo: true },
  { nome: 'Carla Menezes', setor: { nome: 'Jurídico' }, admissao: '09/11/2022', salario: 9150.75, ativo: false },
  { nome: 'Diego Fernandes', setor: { nome: 'Recursos Humanos' }, admissao: '21/05/2018', salario: 5300, ativo: true },
  { nome: 'Eduarda Nogueira', setor: { nome: 'Tecnologia' }, admissao: '02/01/2024', salario: 11200, ativo: true },
];

function coluna(field: string, header: string, type: SmzExportableContentType, callback: (valor: unknown) => unknown): SmzExportableColumn {
  return { field, header, type, callback, isMultilined: false, newLineSeparator: '', dataFormat: '' };
}

function texto(valor: unknown): unknown {
  return valor;
}

const DADOS: SmzExportDialogData = {
  title: 'Colaboradores por setor',
  filename: 'colaboradores-por-setor',
  items: COLABORADORES,
  columns: [
    coluna('nome', 'Nome', SmzExportableContentType.TEXT, texto),
    coluna('setor.nome', 'Setor', SmzExportableContentType.TEXT, texto),
    coluna('admissao', 'Admissão', SmzExportableContentType.TEXT, texto),
    coluna('salario', 'Salário', SmzExportableContentType.NUMBER, (valor) => 'R$ ' + (valor as number).toFixed(2).replace('.', ',')),
    coluna('ativo', 'Situação', SmzExportableContentType.BOOLEAN, (valor) => (valor === true ? 'Ativo' : 'Inativo')),
  ],
};

/**
 * Galeria: `smz-export-dialog` (diálogo de exportação com a pré-visualização do documento em A4 paisagem).
 *
 * O componente não tem aparência própria: ele observa `exportData` no estado de layout e abre o diálogo quando
 * recebe os dados. O gatilho despacha `LayoutUiActions.ShowExportDialog` com dados fixos; a cena `default`
 * mostra só o gatilho e a cena `open` clica nele. Se o app já tiver um `smz-export-dialog` montado (a casca
 * do layout tem), a entrada usa esse e não cria outro, para não abrir dois diálogos.
 */
@Component({
  selector: 'smz-gallery-smz-export-dialog-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzExportDialogModule, SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section [label]="scene() === 'open' ? 'Diálogo de exportação aberto' : 'Diálogo de exportação fechado (gatilho)'" [columns]="2">
      <smz-gallery-case label="título, pré-visualização do documento com tabela de cinco colunas, maximizar e fechar">
        <button
          smzButton
          type="button"
          label="Exportar colaboradores"
          icon="fa-solid fa-file-export"
          [attr.data-smz-auto-click]="scene() === 'open' ? '' : null"
          (click)="abrir()"
        ></button>
      </smz-gallery-case>
    </smz-gallery-section>

    @if (proprio) {
      <smz-export-dialog></smz-export-dialog>
    }
  `,
})
export class SmzExportDialogGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  /** Verdadeiro quando o app hospedeiro não tem um `smz-export-dialog` montado: a entrada cria o seu. */
  protected readonly proprio = inject(DOCUMENT).querySelector('smz-export-dialog') == null;

  private readonly store = inject(Store);
  private readonly dialogs = inject(SmzDialogsService);

  constructor() {
    // Começa sem dados pendentes: o componente abriria o diálogo ao nascer.
    this.store.dispatch(new LayoutUiActions.HideExportDialog());

    inject(DestroyRef).onDestroy(() => {
      this.store.dispatch(new LayoutUiActions.HideExportDialog());
      this.dialogs.closeAll();
    });
  }

  protected abrir(): void {
    this.store.dispatch(new LayoutUiActions.ShowExportDialog(DADOS));
  }
}
