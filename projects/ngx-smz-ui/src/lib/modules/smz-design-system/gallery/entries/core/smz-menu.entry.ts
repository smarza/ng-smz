import { afterEveryRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzMenuItem } from '../../../../smz-menu/models/smz-menu-item';
import { NgxSmzMenuModule } from '../../../../smz-menu/smz-menu.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Documento {
  id: string;
  nome: string;
  arquivado: boolean;
}

const CONTRATO: Documento = { id: 'doc-1', nome: 'Contrato de prestação de serviços', arquivado: false };
const ATA: Documento = { id: 'doc-2', nome: 'Ata da reunião de 10/03/2026', arquivado: true };

function noop(): void {
  // Os itens de menu da galeria não executam nada.
}

/** Menu em popup: ícones, submenu, separador e item desabilitado. */
const ITENS: SmzMenuItem[] = [
  { label: 'Editar', icon: 'fa-solid fa-pen', visible: true, command: noop },
  { label: 'Duplicar', icon: 'fa-solid fa-copy', visible: true, command: noop },
  {
    label: 'Exportar',
    icon: 'fa-solid fa-file-export',
    visible: true,
    items: [
      { label: 'PDF', icon: 'fa-solid fa-file-pdf', visible: true, command: noop },
      { label: 'Planilha', icon: 'fa-solid fa-file-excel', visible: true, command: noop },
    ],
  },
  { separator: true },
  { label: 'Arquivar', icon: 'fa-solid fa-box-archive', visible: true, disabled: true, command: noop },
  { label: 'Excluir', icon: 'fa-solid fa-trash', visible: true, command: noop },
];

/** Modo inline: um botão de ícone por item visível, com tooltip. */
const ITENS_INLINE: SmzMenuItem[] = [
  { label: 'Editar', icon: 'fa-solid fa-pen', tooltip: 'Editar', visible: true, command: noop },
  { label: 'Duplicar', icon: 'fa-solid fa-copy', tooltip: 'Duplicar', visible: true, command: noop },
  { label: 'Arquivar', icon: 'fa-solid fa-box-archive', tooltip: 'Arquivar', visible: true, disabled: true, command: noop },
  { label: 'Auditoria', icon: 'fa-solid fa-shield-halved', tooltip: 'Auditoria', visible: false, command: noop },
  { label: 'Excluir', icon: 'fa-solid fa-trash', tooltip: 'Excluir', visible: true, command: noop },
];

/** Regras por dado: `conditional` decide a visibilidade ou a habilitação a partir do `data` do menu. */
const ITENS_CONDICIONAIS: SmzMenuItem[] = [
  { label: 'Editar', icon: 'fa-solid fa-pen', tooltip: 'Editar', visible: true, command: noop },
  {
    label: 'Arquivar',
    icon: 'fa-solid fa-box-archive',
    tooltip: 'Arquivar',
    visible: true,
    command: noop,
    conditional: { property: 'visible', condition: (documento: Documento): boolean => !documento.arquivado },
  },
  {
    label: 'Restaurar',
    icon: 'fa-solid fa-rotate-left',
    tooltip: 'Restaurar',
    visible: true,
    command: noop,
    conditional: { property: 'visible', condition: (documento: Documento): boolean => documento.arquivado },
  },
  {
    label: 'Excluir',
    icon: 'fa-solid fa-trash',
    tooltip: 'Excluir',
    visible: true,
    command: noop,
    conditional: { property: 'disabled', condition: (documento: Documento): boolean => !documento.arquivado },
  },
];

/**
 * Galeria: `smz-menu` nos dois comportamentos — `overlay` (botão que abre um popup) e `inline` (um botão por item).
 * A cena `open` abre o popup: o botão interno do componente recebe `data-smz-auto-click` depois de renderizar.
 */
@Component({
  selector: 'smz-gallery-smz-menu-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzMenuModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'open') {
      <smz-gallery-section label="Popup aberto" [columns]="2">
        <smz-gallery-case label="itens com ícone, submenu, separador e item desabilitado">
          <smz-menu [items]="itens" [data]="contrato"></smz-menu>
        </smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      <smz-gallery-section label="Overlay (botão que abre o popup)" [columns]="5">
        <smz-gallery-case label="padrão">
          <smz-menu [items]="itens" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="hover" force="hover" target="button">
          <smz-menu [items]="itens" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="foco" force="focus-visible" target="button">
          <smz-menu [items]="itens" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="ícone customizado">
          <smz-menu [items]="itens" [data]="contrato" icon="fa-solid fa-ellipsis-vertical"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="itens dinâmicos (callback)">
          <smz-menu [callback]="itensPorDocumento" [data]="ata" icon="fa-solid fa-gear"></smz-menu>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Inline (um botão por item)" [columns]="4">
        <smz-gallery-case label="itens com tooltip · um desabilitado · um oculto">
          <smz-menu behavior="inline" [items]="itensInline" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="hover no primeiro item" force="hover" target="button">
          <smz-menu behavior="inline" [items]="itensInline" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="regras por dado · documento ativo">
          <smz-menu behavior="inline" [items]="itensCondicionais" [data]="contrato"></smz-menu>
        </smz-gallery-case>
        <smz-gallery-case label="regras por dado · documento arquivado">
          <smz-menu behavior="inline" [items]="itensCondicionais" [data]="ata"></smz-menu>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class SmzMenuGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly contrato = CONTRATO;
  protected readonly ata = ATA;
  protected readonly itens = ITENS;
  protected readonly itensInline = ITENS_INLINE;
  protected readonly itensCondicionais = ITENS_CONDICIONAIS;

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private marcado = false;

  constructor() {
    // Na cena `open`, marca o botão interno do menu para a galeria clicar nele (abre o popup).
    afterEveryRender(() => this.marcarGatilho());
  }

  protected itensPorDocumento(documento: Documento): SmzMenuItem[] {
    return [
      { label: 'Abrir ' + documento.nome, icon: 'fa-solid fa-folder-open', visible: true, command: noop },
      { label: 'Restaurar', icon: 'fa-solid fa-rotate-left', visible: true, disabled: !documento.arquivado, command: noop },
    ];
  }

  private marcarGatilho(): void {
    if (this.marcado || this.scene() !== 'open') {
      return;
    }

    const botao = this.element.nativeElement.querySelector<HTMLElement>('smz-menu button');
    if (botao != null) {
      botao.setAttribute('data-smz-auto-click', '');
      this.marcado = true;
    }
  }
}
