import { NgTemplateOutlet } from '@angular/common';
import { afterEveryRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzTagComponent } from '@ngx-smz/ui-kit';
import { of } from 'rxjs';
import { SmzTreeWithDetailsBuilder } from '../../../../../builders/smz-tree-with-details/state-builder';
import { SmzTreeBuilder } from '../../../../../builders/smz-trees/tree-builder';
import { SmzTreeWithDetailsState } from '../../../../smz-tree-with-details/models/tree-with-details-state';
import { NgxSmzTreeWithDetailsModule } from '../../../../smz-tree-with-details/ngx-smz-tree-with-details.module';
import { SmzTreeNode } from '../../../../smz-trees/models/tree-node';
import { SmzTreeState } from '../../../../smz-trees/models/tree-state';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Documento {
  autor: string;
  tamanho: string;
  atualizadoEm: string;
  situacao: string;
}

const PASTA = 'fa-solid fa-folder';
const PDF = 'fa-regular fa-file-pdf';
const PLANILHA = 'fa-regular fa-file-excel';

const BALANCETE_01: SmzTreeNode<Documento> = {
  key: 'balancete-01', label: 'Balancete 01-2026.pdf', type: 'documento', icon: PDF,
  data: { autor: 'Ana Beatriz Lima', tamanho: '248 KB', atualizadoEm: '05/02/2026', situacao: 'Aprovado' },
};

/** A árvore altera os nós (expandido, selecionável): cada caso recebe a sua cópia. */
function documentos(): SmzTreeNode<Documento>[] {
  return [
    {
      key: 'contabilidade', label: 'Contabilidade', type: 'pasta', icon: PASTA, expanded: true,
      children: [
        { ...BALANCETE_01 },
        {
          key: 'balancete-02', label: 'Balancete 02-2026.pdf', type: 'documento', icon: PDF,
          data: { autor: 'Diego Fonseca', tamanho: '251 KB', atualizadoEm: '04/03/2026', situacao: 'Em revisão' },
        },
        {
          key: 'plano-de-contas', label: 'Plano de contas.xlsx', type: 'documento', icon: PLANILHA,
          data: { autor: 'Carla Menezes', tamanho: '96 KB', atualizadoEm: '12/01/2026', situacao: 'Aprovado' },
        },
      ],
    },
    {
      key: 'juridico', label: 'Jurídico', type: 'pasta', icon: PASTA, expanded: true,
      children: [
        {
          key: 'contrato-social', label: 'Contrato social.pdf', type: 'documento', icon: PDF,
          data: { autor: 'Gabriela Souza', tamanho: '1,2 MB', atualizadoEm: '20/11/2025', situacao: 'Aprovado' },
        },
      ],
    },
    {
      key: 'compras', label: 'Compras', type: 'pasta', icon: PASTA,
      children: [
        {
          key: 'cotacoes', label: 'Cotações 2026.xlsx', type: 'documento', icon: PLANILHA,
          data: { autor: 'Bruno Carvalho', tamanho: '64 KB', atualizadoEm: '02/03/2026', situacao: 'Em revisão' },
        },
      ],
    },
  ];
}

function arvore(): SmzTreeState {
  return new SmzTreeBuilder()
    .setTitle('Documentos')
    .enableFilter()
    .setFilterPlaceholder('Filtrar documentos...')
    .toolbar('rounded-outlined')
      .useTreeExpandButtons('Expandir', 'Colapsar')
      .tree
    .build();
}

function estado(): SmzTreeWithDetailsBuilder {
  return new SmzTreeWithDetailsBuilder()
    .setTree(arvore())
    .setSource(of(documentos()))
    .addSelectableTypes('documento');
}

/**
 * Galeria: `smz-ui-tree-with-details` (árvore à esquerda, painel de detalhes à direita).
 *
 * O componente ocupa o contêiner posicionado (`absolute inset-0`), por isso cada caso tem altura fixa.
 * `setSelectedNode()` do builder preenche o painel mas não destaca o nó na árvore; o caso "nó selecionado"
 * marca o nó com `data-smz-auto-click` para a galeria clicar nele.
 */
@Component({
  selector: 'smz-gallery-smz-tree-with-details-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, NgxSmzTreeWithDetailsModule, SmzTagComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Nó selecionado" [columns]="1">
      <smz-gallery-case label="documento selecionado na árvore, detalhes no painel">
        <div class="relative h-96 w-full" data-gallery-tree="selecionado">
          <smz-ui-tree-with-details [state]="selecionado">
            <ng-template smzTemplate="details" let-node>
              <ng-container [ngTemplateOutlet]="detalhes" [ngTemplateOutletContext]="{ $implicit: node }" />
            </ng-template>
          </smz-ui-tree-with-details>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="nó inicial pelo builder (setSelectedNode): painel preenchido">
        <div class="relative h-96 w-full">
          <smz-ui-tree-with-details [state]="inicial">
            <ng-template smzTemplate="details" let-node>
              <ng-container [ngTemplateOutlet]="detalhes" [ngTemplateOutletContext]="{ $implicit: node }" />
            </ng-template>
          </smz-ui-tree-with-details>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Sem seleção e vazio" [columns]="1">
      <smz-gallery-case label="nenhum nó selecionado (mensagem padrão)">
        <div class="relative h-96 w-full">
          <smz-ui-tree-with-details [state]="semSelecao">
            <ng-template smzTemplate="details" let-node>
              <ng-container [ngTemplateOutlet]="detalhes" [ngTemplateOutletContext]="{ $implicit: node }" />
            </ng-template>
          </smz-ui-tree-with-details>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="nenhum nó selecionado (template EmptySelection), detalhes em 1/3 da largura">
        <div class="relative h-96 w-full">
          <smz-ui-tree-with-details [state]="semSelecaoCustom">
            <ng-template smzTemplate="EmptySelection">
              <div class="flex flex-col items-center justify-center gap-2 p-6">
                <i class="fa-regular fa-hand-pointer"></i>
                <span class="text-ui-md text-ui-fg">Escolha um documento na árvore</span>
                <span class="text-ui-sm text-ui-fg-muted">Só documentos abrem o painel de detalhes; pastas apenas expandem.</span>
              </div>
            </ng-template>
          </smz-ui-tree-with-details>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="árvore vazia">
        <div class="relative h-96 w-full">
          <smz-ui-tree-with-details [state]="vazio" />
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <ng-template #detalhes let-node>
      <div class="flex flex-col gap-4 p-6">
        <div class="flex flex-wrap items-center gap-3">
          <i [class]="node.icon"></i>
          <span class="text-ui-lg text-ui-fg">{{ node.label }}</span>
          <ui-tag [value]="node.data.situacao" [severity]="node.data.situacao === 'Aprovado' ? 'success' : 'warning'" />
        </div>
        <div class="flex flex-col gap-2">
          <div class="flex gap-2"><span class="w-32 text-ui-sm text-ui-fg-muted">Autor</span><span class="text-ui-sm text-ui-fg">{{ node.data.autor }}</span></div>
          <div class="flex gap-2"><span class="w-32 text-ui-sm text-ui-fg-muted">Tamanho</span><span class="text-ui-sm text-ui-fg">{{ node.data.tamanho }}</span></div>
          <div class="flex gap-2"><span class="w-32 text-ui-sm text-ui-fg-muted">Atualizado em</span><span class="text-ui-sm text-ui-fg">{{ node.data.atualizadoEm }}</span></div>
        </div>
      </div>
    </ng-template>
  `,
})
export class SmzTreeWithDetailsGalleryEntryComponent {
  protected readonly selecionado: SmzTreeWithDetailsState = estado().build();
  protected readonly inicial: SmzTreeWithDetailsState = estado().setSelectedNode({ ...BALANCETE_01 }).build();
  protected readonly semSelecao: SmzTreeWithDetailsState = estado().build();

  protected readonly semSelecaoCustom: SmzTreeWithDetailsState = estado()
    .overrideDetailsContainerStyles('p-2 w-4/12 flex-none')
    .build();

  protected readonly vazio: SmzTreeWithDetailsState = new SmzTreeWithDetailsBuilder()
    .setTree(new SmzTreeBuilder()
      .setTitle('Documentos')
      .emptyFeedback()
        .setMessage('Nenhum documento enviado')
        .tree
      .build())
    .setSource(of([]))
    .addSelectableTypes('documento')
    .build();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterEveryRender(() => this.markAutoClick());
  }

  /** Marca (uma vez) o primeiro documento da árvore do caso "selecionado" para a galeria clicar nele. */
  private markAutoClick(): void {
    const element = this.host.nativeElement.querySelectorAll<HTMLElement>('[data-gallery-tree="selecionado"] [role="treeitem"] > div').item(1);

    if (element != null && !element.hasAttribute('data-smz-auto-click')) {
      element.setAttribute('data-smz-auto-click', '');
    }
  }
}
