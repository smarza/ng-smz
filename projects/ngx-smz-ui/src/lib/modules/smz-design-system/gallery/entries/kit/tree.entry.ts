import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject } from '@angular/core';
import { SmzTemplateDirective, SmzUiTreeComponent, SmzUiTreeNode } from '@ngx-smz/ui-kit';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface OpcoesArvore {
  expandidos?: string[];
  parciais?: string[];
  icones?: boolean;
}

const TODOS: string[] = ['administrativo', 'financeiro', 'tecnologia'];

/**
 * Monta uma árvore nova a cada chamada: o `ui-tree` altera os nós (`expanded`, `partialSelected`, `parent`),
 * então cada caso da galeria precisa da sua própria cópia.
 */
function setores(opcoes: OpcoesArvore = {}): SmzUiTreeNode[] {
  const expandidos = opcoes.expandidos ?? [];
  const parciais = opcoes.parciais ?? [];
  const pasta = (key: string, label: string, children: SmzUiTreeNode[]): SmzUiTreeNode => ({
    key,
    label,
    children,
    expanded: expandidos.includes(key),
    partialSelected: parciais.includes(key),
    ...(opcoes.icones ? { expandedIcon: 'fa-solid fa-folder-open', collapsedIcon: 'fa-solid fa-folder' } : {}),
  });
  const folha = (key: string, label: string): SmzUiTreeNode => ({
    key,
    label,
    leaf: true,
    ...(opcoes.icones ? { icon: 'fa-solid fa-file-lines' } : {}),
  });

  return [
    pasta('administrativo', 'Administrativo', [
      pasta('financeiro', 'Financeiro', [folha('pagar', 'Contas a pagar'), folha('receber', 'Contas a receber')]),
      folha('contabilidade', 'Contabilidade'),
    ]),
    pasta('tecnologia', 'Tecnologia', [folha('suporte', 'Suporte'), folha('desenvolvimento', 'Desenvolvimento')]),
    folha('juridico', 'Jurídico'),
  ];
}

/** A seleção do `ui-tree` compara os nós por `key`, então basta a chave. */
function chaves(...keys: string[]): SmzUiTreeNode[] {
  return keys.map((key) => ({ key }));
}

/** Galeria: árvore com níveis aninhados, estados do nó, modos de seleção (inclusive pai parcial), filtro, carregando e vazio. */
@Component({
  selector: 'smz-gallery-tree-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzUiTreeComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'drag-drop') {
      <smz-gallery-section label="Arrastar e soltar" [columns]="3">
        <smz-gallery-case label="soltar acima do nó"><ui-tree class="w-full" data-drop="0.1" draggableNodes droppableNodes [value]="arrastarA" /></smz-gallery-case>
        <smz-gallery-case label="soltar dentro do nó"><ui-tree class="w-full" data-drop="0.5" draggableNodes droppableNodes [value]="arrastarB" /></smz-gallery-case>
        <smz-gallery-case label="soltar abaixo do nó"><ui-tree class="w-full" data-drop="0.9" draggableNodes droppableNodes [value]="arrastarC" /></smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
    <smz-gallery-section label="Expansão e níveis" [columns]="4">
      <smz-gallery-case label="tudo recolhido">
        <ui-tree class="w-full" [value]="recolhida" />
      </smz-gallery-case>
      <smz-gallery-case label="primeiro nível expandido">
        <ui-tree class="w-full" [value]="umNivel" />
      </smz-gallery-case>
      <smz-gallery-case label="tudo expandido (três níveis)">
        <ui-tree class="w-full" [value]="expandida" />
      </smz-gallery-case>
      <smz-gallery-case label="ícones (pasta aberta, fechada e folha)">
        <ui-tree class="w-full" [value]="comIcones" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estados do nó (sem seleção)" [columns]="4">
      <smz-gallery-case label="hover no nó" force="hover" target="li:nth-child(2) > div">
        <ui-tree class="w-full" [value]="estadoA" />
      </smz-gallery-case>
      <smz-gallery-case label="foco no nó" force="focus-visible" target="li:nth-child(2) > div">
        <ui-tree class="w-full" [value]="estadoB" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no botão de expandir" force="hover" target="li:nth-child(1) button">
        <ui-tree class="w-full" [value]="estadoC" />
      </smz-gallery-case>
      <smz-gallery-case label="hover em nó folha" force="hover" target="li:nth-child(3) > div">
        <ui-tree class="w-full" [value]="estadoD" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Seleção única e múltipla" [columns]="4">
      <smz-gallery-case label="single · sem seleção">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaA" [selection]="null" />
      </smz-gallery-case>
      <smz-gallery-case label="single · nó selecionado">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaB" [selection]="umSelecionado" />
      </smz-gallery-case>
      <smz-gallery-case label="single · hover no nó" force="hover" target="li:nth-child(2) > div">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaC" [selection]="umSelecionado" />
      </smz-gallery-case>
      <smz-gallery-case label="single · hover no nó selecionado" force="hover" target="li:nth-child(5) > div">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaD" [selection]="umSelecionado" />
      </smz-gallery-case>
      <smz-gallery-case label="single · foco no nó selecionado" force="focus-visible" target="li:nth-child(5) > div">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaE" [selection]="umSelecionado" />
      </smz-gallery-case>
      <smz-gallery-case label="single · pai selecionado (expandido)">
        <ui-tree class="w-full" selectionMode="single" [value]="unicaF" [selection]="paiSelecionado" />
      </smz-gallery-case>
      <smz-gallery-case label="multiple · dois nós selecionados">
        <ui-tree class="w-full" selectionMode="multiple" [value]="multiplaA" [selection]="doisSelecionados" />
      </smz-gallery-case>
      <smz-gallery-case label="multiple · nós selecionados vizinhos">
        <ui-tree class="w-full" selectionMode="multiple" [value]="multiplaB" [selection]="vizinhos" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Seleção por caixas (checkbox)" [columns]="4">
      <smz-gallery-case label="nenhum marcado">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaA" [selection]="vazio" />
      </smz-gallery-case>
      <smz-gallery-case label="pai parcialmente marcado (dois níveis)">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaB" [selection]="parcial" />
      </smz-gallery-case>
      <smz-gallery-case label="ramo inteiro marcado e outro parcial">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaC" [selection]="ramoEParcial" />
      </smz-gallery-case>
      <smz-gallery-case label="todos marcados">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaD" [selection]="todos" />
      </smz-gallery-case>
      <smz-gallery-case label="pai parcial recolhido">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaE" [selection]="parcial" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no nó marcado" force="hover" target="li:nth-child(3) > div">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaF" [selection]="parcial" />
      </smz-gallery-case>
      <smz-gallery-case label="foco no nó parcial" force="focus-visible" target="li:nth-child(2) > div">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaG" [selection]="parcial" />
      </smz-gallery-case>
      <smz-gallery-case label="checkbox com ícones">
        <ui-tree class="w-full" selectionMode="checkbox" [value]="caixaH" [selection]="parcial" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Filtro, carregando e vazio" [columns]="4">
      <smz-gallery-case label="com filtro">
        <ui-tree class="w-full" filter filterPlaceholder="Buscar setor" [value]="filtroA" />
      </smz-gallery-case>
      <smz-gallery-case label="com filtro · foco no campo" force="focus" target="input">
        <ui-tree class="w-full" filter filterPlaceholder="Buscar setor" [value]="filtroB" />
      </smz-gallery-case>
      <smz-gallery-case label="carregando">
        <ui-tree class="w-full" loading [value]="carregandoA" />
      </smz-gallery-case>
      <smz-gallery-case label="carregando · sem dados">
        <ui-tree class="w-full" loading emptyMessage="Carregando setores" [value]="[]" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio (mensagem)">
        <ui-tree class="w-full" emptyMessage="Nenhum setor cadastrado" [value]="[]" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio (template)">
        <ui-tree class="w-full" [value]="[]">
          <ng-template smzTemplate="empty"><span class="flex items-center gap-2 px-2 py-1 text-ui-fg-muted"><i class="fa-solid fa-folder-open" aria-hidden="true"></i>Nenhum setor cadastrado</span></ng-template>
        </ui-tree>
      </smz-gallery-case>
      <smz-gallery-case label="vazio (sem mensagem)">
        <ui-tree class="w-full" [value]="null" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio com filtro">
        <ui-tree class="w-full" filter filterPlaceholder="Buscar setor" emptyMessage="Nenhum setor encontrado" [value]="[]" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Templates e rolagem" [columns]="4">
      <smz-gallery-case label="cabeçalho e rodapé">
        <ui-tree class="w-full" [value]="comAreas">
          <ng-template smzTemplate="header"><span>Setores da empresa</span></ng-template>
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">7 setores</span></ng-template>
        </ui-tree>
      </smz-gallery-case>
      <smz-gallery-case label="template de nó">
        <ui-tree class="w-full" selectionMode="single" [value]="comTemplate" [selection]="umSelecionado">
          <ng-template smzTemplate="default" let-node>
            <span class="flex min-w-0 items-center justify-between gap-2">
              <span class="truncate">{{ node.label }}</span>
              <span>{{ node.children?.length ?? 0 }}</span>
            </span>
          </ng-template>
        </ui-tree>
      </smz-gallery-case>
      <smz-gallery-case label="altura limitada (scrollHeight)">
        <ui-tree class="w-full" scrollHeight="8rem" [value]="comRolagem" />
      </smz-gallery-case>
      <smz-gallery-case label="rótulo longo (truncado)">
        <ui-tree class="w-40" [value]="rotuloLongo" />
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class TreeGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Cena `drag-drop`: os indicadores só existem durante o arrasto, então são disparados por eventos sintéticos. */
  protected readonly arrastarA: SmzUiTreeNode[] = setores();
  protected readonly arrastarB: SmzUiTreeNode[] = setores();
  protected readonly arrastarC: SmzUiTreeNode[] = setores();

  constructor() {
    afterNextRender(() => {
      if (this.scene() !== 'drag-drop') return;

      this.host.nativeElement.querySelectorAll<HTMLElement>('ui-tree[data-drop]').forEach((tree) => {
        const nodes = tree.querySelectorAll<HTMLElement>('[data-smz-part="node"]');
        const dragged = nodes[2];
        const target = nodes[1];
        if (dragged == null || target == null) return;

        const rect = target.getBoundingClientRect();
        dragged.dispatchEvent(new MouseEvent('dragstart', { bubbles: true, cancelable: true }));
        target.dispatchEvent(new MouseEvent('dragover', { bubbles: true, cancelable: true, clientY: rect.top + rect.height * Number(tree.dataset['drop']) }));
      });
    });
  }

  protected readonly recolhida: SmzUiTreeNode[] = setores();
  protected readonly umNivel: SmzUiTreeNode[] = setores({ expandidos: ['administrativo', 'tecnologia'] });
  protected readonly expandida: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly comIcones: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'], icones: true });

  protected readonly estadoA: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly estadoB: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly estadoC: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly estadoD: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });

  protected readonly unicaA: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly unicaB: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly unicaC: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly unicaD: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly unicaE: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly unicaF: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly multiplaA: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly multiplaB: SmzUiTreeNode[] = setores({ expandidos: TODOS });

  protected readonly caixaA: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly caixaB: SmzUiTreeNode[] = setores({ expandidos: TODOS, parciais: ['administrativo', 'financeiro'] });
  protected readonly caixaC: SmzUiTreeNode[] = setores({ expandidos: TODOS, parciais: ['administrativo', 'financeiro'] });
  protected readonly caixaD: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly caixaE: SmzUiTreeNode[] = setores({ parciais: ['administrativo', 'financeiro'] });
  protected readonly caixaF: SmzUiTreeNode[] = setores({ expandidos: TODOS, parciais: ['administrativo', 'financeiro'] });
  protected readonly caixaG: SmzUiTreeNode[] = setores({ expandidos: TODOS, parciais: ['administrativo', 'financeiro'] });
  protected readonly caixaH: SmzUiTreeNode[] = setores({ expandidos: TODOS, parciais: ['administrativo', 'financeiro'], icones: true });

  protected readonly filtroA: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly filtroB: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly carregandoA: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });

  protected readonly comAreas: SmzUiTreeNode[] = setores({ expandidos: ['administrativo'] });
  protected readonly comTemplate: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly comRolagem: SmzUiTreeNode[] = setores({ expandidos: TODOS });
  protected readonly rotuloLongo: SmzUiTreeNode[] = [
    {
      key: 'compras',
      label: 'Compras e suprimentos de materiais indiretos',
      expanded: true,
      children: [{ key: 'cotacoes', label: 'Cotações internacionais em andamento', leaf: true }],
    },
  ];

  protected readonly vazio: SmzUiTreeNode[] = [];
  protected readonly umSelecionado: SmzUiTreeNode = { key: 'contabilidade' };
  protected readonly paiSelecionado: SmzUiTreeNode = { key: 'tecnologia' };
  protected readonly doisSelecionados: SmzUiTreeNode[] = chaves('pagar', 'suporte');
  protected readonly vizinhos: SmzUiTreeNode[] = chaves('suporte', 'desenvolvimento', 'juridico');
  protected readonly parcial: SmzUiTreeNode[] = chaves('pagar');
  protected readonly ramoEParcial: SmzUiTreeNode[] = chaves('pagar', 'tecnologia', 'suporte', 'desenvolvimento');
  protected readonly todos: SmzUiTreeNode[] = chaves(
    'administrativo',
    'financeiro',
    'pagar',
    'receber',
    'contabilidade',
    'tecnologia',
    'suporte',
    'desenvolvimento',
    'juridico',
  );
}
