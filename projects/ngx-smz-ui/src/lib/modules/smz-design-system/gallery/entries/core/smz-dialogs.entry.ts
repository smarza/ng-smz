import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { SmzDialogBuilder } from '../../../../../builders/smz-dialogs/dialog-builder';
import { SmzDialogsService } from '../../../../smz-dialogs/services/smz-dialogs.service';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface CadastroColaborador {
  nome: string;
  email: string;
  setor: string;
  admissao: Date;
  ativo: boolean;
  observacoes: string;
}

function noop(): void {
  // Os botões dos diálogos da galeria não fazem nada além de fechar.
}

/**
 * Galeria: diálogos montados pelo `SmzDialogBuilder` e abertos pelo `SmzDialogsService`.
 * A cena `default` mostra só os gatilhos; cada cena abre um diálogo pelo gatilho com `data-smz-auto-click`.
 */
@Component({
  selector: 'smz-gallery-smz-dialogs-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('message') {
        <smz-gallery-section label="Mensagem aberta" [columns]="2">
          <smz-gallery-case label="título, linhas de mensagem (com HTML) e botão OK">
            <button smzButton type="button" label="Abrir mensagem" data-smz-auto-click (click)="abrirMensagem()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('confirmation') {
        <smz-gallery-section label="Confirmação aberta" [columns]="2">
          <smz-gallery-case label="preset Confirmation: mensagem, cancelar e confirmar">
            <button smzButton type="button" label="Arquivar cadastro" data-smz-auto-click (click)="abrirConfirmacao()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('critical-confirmation') {
        <smz-gallery-section label="Confirmação crítica aberta" [columns]="2">
          <smz-gallery-case label="preset CriticalConfirmation">
            <button smzButton type="button" label="Excluir cadastro" severity="danger" data-smz-auto-click (click)="abrirConfirmacaoCritica()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('form') {
        <smz-gallery-section label="Diálogo com formulário aberto" [columns]="2">
          <smz-gallery-case label="formulário em duas colunas, maximizar, botão customizado, cancelar e salvar (depende da validação)">
            <button smzButton type="button" label="Novo colaborador" data-smz-auto-click (click)="abrirFormulario()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Diálogos fechados (gatilhos)" [columns]="4">
          <smz-gallery-case label="mensagem">
            <button smzButton type="button" label="Abrir mensagem" variant="outlined" (click)="abrirMensagem()"></button>
          </smz-gallery-case>
          <smz-gallery-case label="confirmação">
            <button smzButton type="button" label="Arquivar cadastro" variant="outlined" (click)="abrirConfirmacao()"></button>
          </smz-gallery-case>
          <smz-gallery-case label="confirmação crítica">
            <button smzButton type="button" label="Excluir cadastro" severity="danger" (click)="abrirConfirmacaoCritica()"></button>
          </smz-gallery-case>
          <smz-gallery-case label="formulário">
            <button smzButton type="button" label="Novo colaborador" (click)="abrirFormulario()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class SmzDialogsGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly dialogs = inject(SmzDialogsService);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.dialogs.closeAll());
  }

  protected abrirMensagem(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Fechamento do mês')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 6)
        .message([
          'O fechamento de <strong>março de 2026</strong> foi concluído.',
          '',
          'Foram processados 128 lançamentos do setor Contabilidade.',
          'Os relatórios ficam disponíveis a partir de 01/04/2026.',
        ])
        .buttons()
          .ok('Entendi')
            .buttons
          .dialog
        .build()
    );
  }

  protected abrirConfirmacao(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Arquivar cadastro')
        .setPreset('Confirmation')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 4)
        .message(['O cadastro de Maria Souza será arquivado. Deseja continuar?'])
        .buttons()
          .confirm('Arquivar')
            .callback(noop)
            .buttons
          .cancel('Cancelar')
            .callback(noop)
            .buttons
          .dialog
        .build()
    );
  }

  protected abrirConfirmacaoCritica(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Excluir cadastro')
        .setPreset('CriticalConfirmation')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 4)
        .message(['O cadastro de Maria Souza será excluído e não poderá ser recuperado. Deseja continuar?'])
        .buttons()
          .confirm('Excluir')
            .callback(noop)
            .buttons
          .cancel('Cancelar')
            .callback(noop)
            .buttons
          .dialog
        .build()
    );
  }

  protected abrirFormulario(): void {
    this.dialogs.open(
      new SmzDialogBuilder<CadastroColaborador>()
        .setTitle('Novo colaborador')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 8)
        .allowMaximize()
        .form()
          .group('Dados pessoais')
            .setLayout('EXTRA_SMALL', 12)
            .text('nome', 'Nome', 'Maria Souza')
              .setLayout('EXTRA_SMALL', 6)
              .validators().required().input
              .group
            .text('email', 'E-mail')
              .setLayout('EXTRA_SMALL', 6)
              .validators().required().email().input
              .group
            .dropdown('setor', 'Setor', [
              { id: 'contabilidade', name: 'Contabilidade' },
              { id: 'compras', name: 'Compras' },
              { id: 'juridico', name: 'Jurídico' },
            ], 'contabilidade')
              .setLayout('EXTRA_SMALL', 6)
              .validators().required().input
              .group
            .calendar('admissao', 'Admissão', new Date(2026, 2, 15))
              .setLayout('EXTRA_SMALL', 6)
              .group
            .switch('ativo', 'Ativo', true)
              .setLayout('EXTRA_SMALL', 12)
              .group
            .textArea('observacoes', 'Observações', 'Contratação aprovada na reunião de 10/03/2026.')
              .setLayout('EXTRA_SMALL', 12)
              .setRows(3)
              .group
            .form
          .dialog
        .buttons()
          .custom('Salvar rascunho')
            .setIcon('fa-solid fa-floppy-disk')
            .callback(noop)
            .buttons
          .cancel('Cancelar')
            .buttons
          .confirm('Salvar')
            .dependsOnValidation()
            .callback(noop)
            .buttons
          .dialog
        .build()
    );
  }
}
