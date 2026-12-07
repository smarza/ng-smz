import { afterEveryRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzTreeBuilder } from '../../../../../builders/smz-trees/tree-builder';
import { SmzTreeNode } from '../../../../smz-trees/models/tree-node';
import { SmzTreeState } from '../../../../smz-trees/models/tree-state';
import { NgxSmzTreesModule } from '../../../../smz-trees/ngx-smz-trees.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Colaborador {
  id: string;
  nome: string;
  setor: { id: string; name: string };
  cargo: string;
}

const PASTA = 'fa-solid fa-folder';
const PDF = 'fa-regular fa-file-pdf';
const PLANILHA = 'fa-regular fa-file-excel';

const COLABORADORES: Colaborador[] = [
  { id: 'c01', nome: 'Ana Beatriz Lima', setor: { id: 'contabilidade', name: 'Contabilidade' }, cargo: 'Analista' },
  { id: 'c02', nome: 'Bruno Carvalho', setor: { id: 'compras', name: 'Compras' }, cargo: 'Coordenador' },
  { id: 'c03', nome: 'Carla Menezes', setor: { id: 'contabilidade', name: 'Contabilidade' }, cargo: 'Coordenador' },
  { id: 'c04', nome: 'Diego Fonseca', setor: { id: 'contabilidade', name: 'Contabilidade' }, cargo: 'Analista' },
  { id: 'c05', nome: 'Elaine Prado', setor: { id: 'compras', name: 'Compras' }, cargo: 'Analista' },
];

/** A árvore altera os nós (expandido, pai, seleção parcial): cada caso recebe a sua cópia. */
function documentos(): SmzTreeNode[] {
  return [
    {
      key: 'contabilidade', label: 'Contabilidade', type: 'pasta', icon: PASTA, expanded: true,
      children: [
        {
          key: 'balancetes', label: 'Balancetes', type: 'pasta', icon: PASTA, expanded: true,
          children: [
            { key: 'balancete-01', label: 'Balancete 01-2026.pdf', type: 'documento', icon: PDF },
            { key: 'balancete-02', label: 'Balancete 02-2026.pdf', type: 'documento', icon: PDF },
            { key: 'balancete-03', label: 'Balancete 03-2026.pdf', type: 'documento', icon: PDF },
          ],
        },
        {
          key: 'notas-fiscais', label: 'Notas fiscais', type: 'pasta', icon: PASTA,
          children: [
            { key: 'nf-1042', label: 'NF 1042.pdf', type: 'documento', icon: PDF },
            { key: 'nf-1043', label: 'NF 1043.pdf', type: 'documento', icon: PDF },
          ],
        },
        { key: 'plano-de-contas', label: 'Plano de contas.xlsx', type: 'documento', icon: PLANILHA },
      ],
    },
    {
      key: 'juridico', label: 'Jurídico', type: 'pasta', icon: PASTA, expanded: true,
      children: [
        { key: 'contrato-social', label: 'Contrato social.pdf', type: 'documento', icon: PDF },
        { key: 'procuracao', label: 'Procuração.pdf', type: 'documento', icon: PDF },
      ],
    },
    {
      key: 'compras', label: 'Compras', type: 'pasta', icon: PASTA,
      children: [
        { key: 'cotacoes', label: 'Cotações 2026.xlsx', type: 'documento', icon: PLANILHA },
      ],
    },
  ];
}

function noop(): void {
  // As ações da galeria não fazem nada: só os estados visuais interessam.
}

function comMenu(): SmzTreeState {
  return new SmzTreeBuilder()
    .hideHeader()
    .menu()
      .withInlineMenu('fa-solid fa-ellipsis-vertical', 'secondary')
      .item('Abrir', 'fa-solid fa-folder-open')
        .setCallback(noop)
        .showForTypes('pasta', 'documento')
        .menu
      .item('Renomear', 'fa-solid fa-pen')
        .setCallback(noop)
        .showForTypes('pasta', 'documento')
        .menu
      .separator()
      .item('Baixar', 'fa-solid fa-download')
        .setCallback(noop)
        .showForTypes('documento')
        .menu
      .item('Excluir', 'fa-solid fa-trash')
        .setCallback(noop)
        .showForTypes('documento')
        .menu
      .tree
    .build();
}

/**
 * Galeria: `smz-ui-tree` montada pelo `SmzTreeBuilder`. A seleção vem do input `selection` (chaves dos nós).
 * O menu de linha não tem gatilho na entrada: na cena `row-menu` o botão do nó recebe `data-smz-auto-click`.
 */
@Component({
  selector: 'smz-gallery-smz-trees-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzTreesModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('row-menu') {
        <smz-gallery-section label="Menu do nó aberto" [columns]="2">
          <smz-gallery-case label="menu em linha de um documento (itens por tipo de nó, separador)">
            <div class="w-full" data-gallery-tree="menu">
              <smz-ui-tree [state]="menuAberto" [items]="nosMenuAberto" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('fill-height') {
        <smz-gallery-section label="Árvore em um contêiner com altura" [columns]="2">
          <smz-gallery-case label="contêiner de 14rem: a árvore ocupa a altura e a lista rola por dentro">
            <div class="h-56 w-full" data-gallery-tree="altura"><smz-ui-tree [state]="altura" [items]="nosAltura" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('header-solid') {
        <smz-gallery-section label="Cabeçalho com botões sólidos (buttonType e color do builder)" [columns]="2">
          <smz-gallery-case label="rounded-filled: expandir/colapsar e selecionar/limpar em secondary sólido">
            <div class="w-full"><smz-ui-tree [state]="cabecalhoSolidoRedondo" [items]="nosCabecalhoSolidoRedondo" [selection]="selecaoCheckbox" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="square-filled: botões customizados sem cor, secondary e danger">
            <div class="w-full"><smz-ui-tree [state]="cabecalhoSolidoQuadrado" [items]="nosCabecalhoSolidoQuadrado" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Nós, ícones e seleção" [columns]="3">
          <smz-gallery-case label="título, filtro, nós expandidos e recolhidos, sem seleção">
            <div class="w-full"><smz-ui-tree [state]="padrao" [items]="nosPadrao" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="seleção única · nó selecionado">
            <div class="w-full"><smz-ui-tree [state]="unica" [items]="nosUnica" [selection]="selecaoUnica" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="seleção múltipla · dois nós selecionados">
            <div class="w-full"><smz-ui-tree [state]="multipla" [items]="nosMultipla" [selection]="selecaoMultipla" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="checkbox · marcado, parcial e desmarcado">
            <div class="w-full"><smz-ui-tree [state]="checkbox" [items]="nosCheckbox" [selection]="selecaoCheckbox" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="hover no nó" force="hover" target="[role='treeitem'] > div">
            <div class="w-full"><smz-ui-tree [state]="hover" [items]="nosHover" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="foco no nó" force="focus-visible" target="[role='treeitem'] > div">
            <div class="w-full"><smz-ui-tree [state]="foco" [items]="nosFoco" /></div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Cabeçalho, barra de ferramentas e menu" [columns]="2">
          <smz-gallery-case label="toolbar à direita: expandir/colapsar e selecionar tudo/limpar (rounded-outlined)">
            <div class="w-full"><smz-ui-tree [state]="toolbarPadrao" [items]="nosToolbarPadrao" [selection]="selecaoCheckbox" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="toolbar com botões customizados coloridos (square-filled)">
            <div class="w-full"><smz-ui-tree [state]="toolbarCustom" [items]="nosToolbarCustom" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="toolbar sem borda (rounded-borderless)">
            <div class="w-full"><smz-ui-tree [state]="toolbarSemBorda" [items]="nosToolbarSemBorda" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="sem cabeçalho, menu em linha por nó (fechado)">
            <div class="w-full"><smz-ui-tree [state]="menuFechado" [items]="nosMenuFechado" /></div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Fontes de dados do builder" [columns]="3">
          <smz-gallery-case label="lista plana (flat)">
            <div class="w-full"><smz-ui-tree [state]="plana" [items]="colaboradores" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="lista plana com raiz (flatWithRoot)">
            <div class="w-full"><smz-ui-tree [state]="planaComRaiz" [items]="colaboradores" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="agrupada por setor e cargo (grouping)">
            <div class="w-full"><smz-ui-tree [state]="agrupada" [items]="colaboradores" /></div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Vazio" [columns]="3">
          <smz-gallery-case label="vazio · destaque (mensagem padrão)">
            <div class="w-full"><smz-ui-tree [state]="vaziaPadrao" [items]="vazio" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="vazio · destaque com informação extra e botão">
            <div class="w-full"><smz-ui-tree [state]="vaziaDestaque" [items]="vazio" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="vazio · mensagem dentro da árvore">
            <div class="w-full"><smz-ui-tree [state]="vaziaNaArvore" [items]="vazio" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class SmzTreesGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly colaboradores: Colaborador[] = COLABORADORES;
  protected readonly vazio: SmzTreeNode[] = [];

  protected readonly selecaoUnica: string[] = ['contrato-social'];
  protected readonly selecaoMultipla: string[] = ['balancete-02', 'procuracao'];
  protected readonly selecaoCheckbox: string[] = ['balancete-01', 'contrato-social', 'procuracao'];

  protected readonly nosPadrao: SmzTreeNode[] = documentos();
  protected readonly nosUnica: SmzTreeNode[] = documentos();
  protected readonly nosMultipla: SmzTreeNode[] = documentos();
  protected readonly nosCheckbox: SmzTreeNode[] = documentos();
  protected readonly nosHover: SmzTreeNode[] = documentos();
  protected readonly nosFoco: SmzTreeNode[] = documentos();
  protected readonly nosToolbarPadrao: SmzTreeNode[] = documentos();
  protected readonly nosToolbarCustom: SmzTreeNode[] = documentos();
  protected readonly nosToolbarSemBorda: SmzTreeNode[] = documentos();
  protected readonly nosMenuFechado: SmzTreeNode[] = documentos();
  protected readonly nosMenuAberto: SmzTreeNode[] = documentos();
  protected readonly nosAltura: SmzTreeNode[] = documentos();
  protected readonly altura: SmzTreeState = new SmzTreeBuilder().setTitle('Documentos').build();

  protected readonly padrao: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .enableFilter()
    .setFilterPlaceholder('Filtrar documentos...')
    .build();

  protected readonly unica: SmzTreeState = new SmzTreeBuilder().setTitle('Seleção única').setSelection('single').build();
  protected readonly multipla: SmzTreeState = new SmzTreeBuilder().setTitle('Seleção múltipla').setSelection('multiple').build();
  protected readonly checkbox: SmzTreeState = new SmzTreeBuilder().setTitle('Checkbox').setSelection('checkbox').build();
  protected readonly hover: SmzTreeState = new SmzTreeBuilder().hideHeader().build();
  protected readonly foco: SmzTreeState = new SmzTreeBuilder().hideHeader().build();

  protected readonly toolbarPadrao: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .setSelection('checkbox')
    .toolbar('rounded-outlined')
      .setAlignment('end')
      .useTreeExpandButtons('Expandir', 'Colapsar')
      .useTreeSelectionButtons('Selecionar tudo', 'Limpar')
      .tree
    .build();

  protected readonly toolbarCustom: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .toolbar('square-filled')
      .buttons()
        .button('Nova pasta', 'fa-solid fa-folder-plus')
          .setCallback(noop)
          .setTooltip('Criar uma pasta')
          .buttons
        .button('Enviar', 'fa-solid fa-upload')
          .setCallback(noop)
          .setColor('success')
          .buttons
        .button('Imprimir', 'fa-solid fa-print')
          .setCallback(noop)
          .setColor('secondary')
          .buttons
        .button('Excluir', 'fa-solid fa-trash')
          .setCallback(noop)
          .setColor('danger')
          .buttons
        .toolbar
      .tree
    .build();

  protected readonly toolbarSemBorda: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .enableFilter()
    .toolbar('rounded-borderless')
      .useTreeExpandButtons()
      .buttons()
        .button('', 'fa-solid fa-download')
          .setCallback(noop)
          .setTooltip('Baixar tudo')
          .setColor('info')
          .buttons
        .button('', 'fa-solid fa-circle-question')
          .setCallback(noop)
          .setTooltip('Ajuda')
          .setColor('help')
          .buttons
        .button('', 'fa-solid fa-triangle-exclamation')
          .setCallback(noop)
          .setTooltip('Pendências')
          .setColor('warning')
          .buttons
        .toolbar
      .tree
    .build();

  protected readonly nosCabecalhoSolidoRedondo: SmzTreeNode[] = documentos();
  protected readonly nosCabecalhoSolidoQuadrado: SmzTreeNode[] = documentos();

  protected readonly cabecalhoSolidoRedondo: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .setSelection('checkbox')
    .toolbar('rounded-filled')
      .useTreeExpandButtons()
      .useTreeSelectionButtons()
      .tree
    .build();

  protected readonly cabecalhoSolidoQuadrado: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .toolbar('square-filled')
      .buttons()
        .button('Nova pasta', 'fa-solid fa-folder-plus')
          .setCallback(noop)
          .buttons
        .button('Imprimir', 'fa-solid fa-print')
          .setCallback(noop)
          .setColor('secondary')
          .buttons
        .button('Excluir', 'fa-solid fa-trash')
          .setCallback(noop)
          .setColor('danger')
          .buttons
        .toolbar
      .tree
    .build();

  protected readonly menuFechado: SmzTreeState = comMenu();
  protected readonly menuAberto: SmzTreeState = comMenu();

  protected readonly plana: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Colaboradores')
    .dataSource()
      .flat('id', 'nome')
      .tree
    .build();

  protected readonly planaComRaiz: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Colaboradores')
    .dataSource()
      .flatWithRoot('Todos os colaboradores', 'id', 'nome', { expanded: true, icon: 'fa-solid fa-users' }, { icon: 'fa-solid fa-user' })
      .tree
    .build();

  protected readonly agrupada: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Colaboradores por setor')
    .dataSource()
      .grouping({
        endNode: {
          keyPropertyValue: 'id',
          labelProperty: 'nome',
          type: 'colaborador',
          nodeOverrides: { icon: 'fa-solid fa-user' },
        },
        group: {
          keyPropertyValue: 'setor.id',
          keyPropertyData: 'setor',
          labelProperty: 'setor.name',
          type: 'setor',
          nodeOverrides: { expanded: true, icon: 'fa-solid fa-building' },
          group: {
            keyPropertyValue: 'cargo',
            keyPropertyData: 'cargo',
            labelProperty: 'cargo',
            type: 'cargo',
            nodeOverrides: { expanded: true, icon: 'fa-solid fa-id-badge' },
            group: null,
          },
        },
      })
      .tree
    .build();

  protected readonly vaziaPadrao: SmzTreeState = new SmzTreeBuilder().setTitle('Documentos').build();

  protected readonly vaziaDestaque: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .emptyFeedback()
      .setMessage('Nenhum documento enviado')
      .setExtraInfo('Envie o primeiro documento do setor para começar.')
      .setButtonLabel('Enviar documento')
      .setButtonCallback(noop)
      .tree
    .build();

  protected readonly vaziaNaArvore: SmzTreeState = new SmzTreeBuilder()
    .setTitle('Documentos')
    .emptyFeedback()
      .setMessage('Nenhum documento encontrado')
      .useTreeEmptyMessage()
      .tree
    .build();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterEveryRender(() => this.markAutoClick());
  }

  /** Na cena `row-menu`, marca (uma vez) o botão de menu do primeiro documento para a galeria clicar nele. */
  private markAutoClick(): void {
    if (this.scene() !== 'row-menu') {
      return;
    }

    const element = this.host.nativeElement.querySelectorAll<HTMLElement>('[data-gallery-tree="menu"] button[clickstoppropagation]').item(2);

    if (element != null && !element.hasAttribute('data-smz-auto-click')) {
      element.setAttribute('data-smz-auto-click', '');
    }
  }
}
