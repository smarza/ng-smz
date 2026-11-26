import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SmzDockItem, SmzDockService } from '../../../../smz-dock/services/smz-dock.service';
import { NgxSmzDockModule } from '../../../../smz-dock/smz-dock.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Ícone fixo embutido de janela minimizada: a entrada não depende dos arquivos de imagem do app hospedeiro. */
const JANELA = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
  + '<rect x="4" y="8" width="56" height="48" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>'
  + '<path d="M4 20h56" stroke="#64748b" stroke-width="2"/>'
  + '<circle cx="12" cy="14" r="2" fill="#64748b"/><circle cx="20" cy="14" r="2" fill="#64748b"/>'
  + '</svg>'
);

/** Itens sem `type`: clicar neles não restaura nenhum diálogo. */
const ITENS: SmzDockItem[] = [
  { id: 'galeria-dock-1', label: 'Cadastro', icon: JANELA },
  { id: 'galeria-dock-2', label: 'Relatório', icon: JANELA },
  { id: 'galeria-dock-3', icon: JANELA },
];

/**
 * Galeria: `smz-ui-dock` (barra fixa no rodapé da tela com os diálogos minimizados).
 *
 * Os itens vêm do `SmzDockService`, que é único no app: a entrada grava três itens fixos e devolve a lista
 * anterior ao sair. Sem itens o componente fica oculto. Se o app já tiver um `smz-ui-dock` montado, a
 * entrada usa esse e não cria outro, para os itens não aparecerem duas vezes.
 */
@Component({
  selector: 'smz-gallery-smz-dock-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzDockModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Dock" [columns]="2">
      <smz-gallery-case label="três janelas minimizadas · duas com rótulo e uma sem">
        <span class="text-ui-md text-ui-fg">A barra fica presa ao rodapé da tela, centralizada, por cima do conteúdo.</span>
      </smz-gallery-case>
    </smz-gallery-section>

    @if (proprio) {
      <smz-ui-dock></smz-ui-dock>
    }
  `,
})
export class SmzDockGalleryEntryComponent {
  /** Verdadeiro quando o app hospedeiro não tem um `smz-ui-dock` montado: a entrada cria o seu. */
  protected readonly proprio = inject(DOCUMENT).querySelector('smz-ui-dock') == null;

  private readonly dock = inject(SmzDockService);

  constructor() {
    const anteriores = this.dock.dockItems();

    this.dock.dockItems.set(ITENS);

    inject(DestroyRef).onDestroy(() => this.dock.dockItems.set(anteriores));
  }
}
