import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzButtonComponent, SmzToolbarComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: barra de ferramentas com um, dois e três grupos, título, quebra de linha e estados dos botões internos. */
@Component({
  selector: 'smz-gallery-toolbar-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzToolbarComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Grupos" [columns]="2">
      <smz-gallery-case label="início e fim">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" icon="fa-solid fa-plus"></button>
            <button smzButton type="button" label="Importar" icon="fa-solid fa-upload" variant="outlined"></button>
          </div>
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Exportar" icon="fa-solid fa-download" variant="text" severity="secondary"></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="um grupo (fica no início)">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" icon="fa-solid fa-plus"></button>
            <button smzButton type="button" label="Importar" icon="fa-solid fa-upload" variant="outlined"></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="início, centro e fim">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" icon="fa-solid fa-arrow-left" variant="text" severity="secondary" aria-label="Voltar"></button>
          </div>
          <span>Pedido 4812</span>
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Salvar"></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="título e ações só com ícone">
        <ui-toolbar class="w-full">
          <span class="flex min-w-0 flex-col">
            <span class="truncate">Fornecedores</span>
            <span class="truncate text-ui-fg-muted">128 registros</span>
          </span>
          <div class="flex items-center gap-1">
            <button smzButton type="button" icon="fa-solid fa-filter" variant="text" severity="secondary" aria-label="Filtrar"></button>
            <button smzButton type="button" icon="fa-solid fa-rotate" variant="text" severity="secondary" aria-label="Recarregar"></button>
            <button smzButton type="button" icon="fa-solid fa-ellipsis-vertical" variant="text" severity="secondary" aria-label="Mais ações"></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="só texto">
        <ui-toolbar class="w-full"><span>3 itens selecionados</span></ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="vazia">
        <ui-toolbar class="w-full" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estados dos itens internos" [columns]="2">
      <smz-gallery-case label="hover no botão" force="hover">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" icon="fa-solid fa-plus"></button>
            <button smzButton type="button" label="Importar" icon="fa-solid fa-upload" variant="outlined"></button>
          </div>
          <button smzButton type="button" label="Exportar" icon="fa-solid fa-download" variant="text" severity="secondary"></button>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="foco no botão" force="focus-visible">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" icon="fa-solid fa-plus"></button>
            <button smzButton type="button" label="Importar" icon="fa-solid fa-upload" variant="outlined"></button>
          </div>
          <button smzButton type="button" label="Exportar" icon="fa-solid fa-download" variant="text" severity="secondary"></button>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="ações desabilitadas">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Editar" icon="fa-solid fa-pen" variant="outlined" disabled></button>
            <button smzButton type="button" label="Excluir" icon="fa-solid fa-trash" variant="outlined" severity="danger" disabled></button>
          </div>
          <span class="text-ui-fg-muted">Nenhum item selecionado</span>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="ação carregando">
        <ui-toolbar class="w-full">
          <span>Pedido 4812</span>
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Cancelar" variant="text" severity="secondary" disabled></button>
            <button smzButton type="button" label="Salvar" loading></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Largura" [columns]="3">
      <smz-gallery-case label="estreita (quebra de linha)">
        <ui-toolbar class="w-56">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" icon="fa-solid fa-plus"></button>
            <button smzButton type="button" label="Importar" variant="outlined"></button>
          </div>
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Exportar" variant="text" severity="secondary"></button>
          </div>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="botões pequenos">
        <ui-toolbar class="w-full">
          <div class="flex items-center gap-2">
            <button smzButton type="button" label="Novo" size="sm"></button>
            <button smzButton type="button" label="Importar" size="sm" variant="outlined"></button>
          </div>
          <button smzButton type="button" label="Exportar" size="sm" variant="text" severity="secondary"></button>
        </ui-toolbar>
      </smz-gallery-case>
      <smz-gallery-case label="botões grandes">
        <ui-toolbar class="w-full">
          <button smzButton type="button" label="Novo" size="lg"></button>
          <button smzButton type="button" label="Exportar" size="lg" variant="text" severity="secondary"></button>
        </ui-toolbar>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class ToolbarGalleryEntryComponent {}
