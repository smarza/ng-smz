import { DOCUMENT } from '@angular/common';
import { afterEveryRender, ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SmzButtonComponent, smzSetComponentDefaults, SmzThemeService } from '@ngx-smz/ui-kit';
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
 * A cena `cancel-theme` troca, enquanto está aberta, o padrão de tema do botão Cancelar (`defaults.dialog`).
 * A cena `header-token` define, enquanto está aberta, os tokens do cabeçalho no `<html>` como faria o tema do app
 * (o diálogo abre fora da entrada): cabeçalho pintado e `dynamicDialog.header.padding`, que vence o `contentPadding`
 * do diálogo em todos os lados, base incluída (smarza/ng-smz#160).
 * A cena `root-font-14` aplica, enquanto está aberta, `base.rootFontSize: 14` ao tema do app e raiz de 14px no `<html>`,
 * como nos consumidores: o motor declara o padrão convertido dos paddings do diálogo, que não pode vencer o
 * `contentPadding` do builder (aqui `0.5em`). Os outros gatilhos abrem o diálogo com o padrão do builder e sem padding.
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
      @case ('cancel-theme') {
        <smz-gallery-section label="Botão Cancelar pelo tema" [columns]="2">
          <smz-gallery-case label="defaults.dialog: cancelButtonVariant 'text', cancelButtonSeverity 'secondary'">
            <button smzButton type="button" label="Editar setor" data-smz-auto-click (click)="abrirCancelarDoTema()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('header-token') {
        <smz-gallery-section label="Cabeçalho pintado com padding pelo tema" [columns]="2">
          <smz-gallery-case label="dynamicDialog.header.padding 0.75rem 1rem, header.background e header.color no tema, contentPadding padrão (1.5em) · título centrado na faixa">
            <button smzButton type="button" label="Abrir cabeçalho pintado" data-smz-auto-click (click)="abrirMensagem()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('root-font-14') {
        <smz-gallery-section label="Raiz de 14px no tema (base.rootFontSize), sem token de padding" [columns]="3">
          <smz-gallery-case label="padding('0.5em') · cabeçalho e rodapé com 0.5em, como na 21.11.0">
            <button smzButton type="button" label="Padding 0.5em" data-smz-auto-click data-smz-dialog-trigger="half-em" (click)="abrirMeioEm()"></button>
          </smz-gallery-case>
          <smz-gallery-case label="contentPadding padrão (1.5em)">
            <button smzButton type="button" label="Padrão" variant="outlined" data-smz-dialog-trigger="default" (click)="abrirMensagem()"></button>
          </smz-gallery-case>
          <smz-gallery-case label="padding('') · padrão convertido do catálogo">
            <button smzButton type="button" label="Sem padding" variant="outlined" data-smz-dialog-trigger="none" (click)="abrirSemPadding()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('css-padding-hover') {
        <smz-gallery-section label="Diálogo sem padding do builder, botão do cabeçalho sob o ponteiro" [columns]="2">
          <smz-gallery-case label="padding('') · cabeçalho, conteúdo e rodapé com o padding da folha de estilo · maximizar em hover">
            <button smzButton type="button" label="Abrir aviso" data-smz-auto-click (click)="abrirSemPadding()"></button>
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

  private readonly document = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => this.dialogs.closeAll());

    // O rodapé do diálogo nasce no injetor raiz: o padrão do tema é trocado no registro global e desfeito ao sair da cena.
    if (this.scene() === 'cancel-theme') {
      destroyRef.onDestroy(smzSetComponentDefaults({ dialog: { cancelButtonVariant: 'text', cancelButtonSeverity: 'secondary' } }));
    }
    if (this.scene() === 'header-token') {
      destroyRef.onDestroy(this.definirTokensDoCabecalho());
    }
    if (this.scene() === 'root-font-14') {
      destroyRef.onDestroy(this.aplicarRaiz14());
    }
    afterEveryRender(() => this.forcarHoverDoCabecalho());
  }

  /**
   * Cena `css-padding-hover`: o diálogo abre fora da entrada, onde `<smz-gallery-case force>` não alcança.
   * O grupo de botões do cabeçalho recebe os atributos que a captura usa para forçar `:hover` no primeiro botão.
   */
  private forcarHoverDoCabecalho(): void {
    if (this.scene() !== 'css-padding-hover') return;
    const holder = this.document.querySelector<HTMLElement>('.p-dialog .p-dialog-header-icons');
    if (holder == null || holder.hasAttribute('data-smz-force')) return;
    holder.setAttribute('data-smz-force', 'hover');
    holder.setAttribute('data-smz-force-target', '.p-dialog-header-icon');
  }

  /** Tokens do cabeçalho no `<html>`, como no tema do app; devolve a função que os remove. */
  private definirTokensDoCabecalho(): () => void {
    const style = this.document.documentElement.style;
    const tokens: Record<string, string> = {
      '--smz-dynamic-dialog-header-padding': '0.75rem 1rem',
      '--smz-dynamic-dialog-header-background': 'var(--smz-primary)',
      '--smz-dynamic-dialog-header-color': 'var(--smz-on-primary)',
      '--smz-dynamic-dialog-action-color': 'var(--smz-on-primary)',
    };
    for (const [name, value] of Object.entries(tokens)) style.setProperty(name, value);

    return (): void => Object.keys(tokens).forEach((name) => style.removeProperty(name));
  }

  /** `base.rootFontSize: 14` no tema do app e raiz de 14px no `<html>`; devolve a função que restaura os dois. */
  private aplicarRaiz14(): () => void {
    const theme = inject(SmzThemeService);
    const previous = theme.theme();
    const style = this.document.documentElement.style;
    const fontSize = style.fontSize;
    theme.patch({ base: { rootFontSize: 14 } });
    style.fontSize = '14px';

    return (): void => {
      theme.setTheme(previous);
      style.fontSize = fontSize;
    };
  }

  protected abrirMeioEm(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Lançamento conferido')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 4)
        .padding('0.5em')
        .message(['O lançamento 128 do setor Contabilidade foi conferido em 31/03/2026.'])
        .buttons()
          .ok('Entendi')
            .buttons
          .dialog
        .build()
    );
  }

  protected abrirSemPadding(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Backup concluído')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 4)
        .padding('')
        .allowMaximize()
        .message(['O backup de 16/03/2026 foi concluído sem erros.'])
        .buttons()
          .ok('Entendi')
            .buttons
          .dialog
        .build()
    );
  }

  protected abrirCancelarDoTema(): void {
    this.dialogs.open(
      new SmzDialogBuilder<void>()
        .setTitle('Editar setor')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 4)
        .message(['O setor Contabilidade passa a se chamar Controladoria a partir de 01/04/2026.'])
        .buttons()
          .confirm('Salvar')
            .callback(noop)
            .buttons
          .cancel('Cancelar')
            .callback(noop)
            .buttons
          .dialog
        .build()
    );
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
