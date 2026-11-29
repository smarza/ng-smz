import { afterEveryRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzTagComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzTableBuilder } from '../../../../../builders/smz-tables/state-builder';
import { SmzFilterType } from '../../../../smz-tables/models/filter-types';
import { SmzTableState } from '../../../../smz-tables/models/table-state';
import { NgxSmzTablesModule } from '../../../../smz-tables/ngx-smz-tables.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Cargo {
  id: string;
  name: string;
}

interface Colaborador {
  id: string;
  nome: string;
  setor: string;
  cargo: Cargo;
  salario: number;
  admissao: Date;
  ativo: boolean;
  situacao: string;
}

/** Alvo interno de um componente (sem gatilho na entrada) que a galeria deve clicar depois de renderizar. */
interface AutoClickTarget {
  scene: string;
  selector: string;
  index: number;
}

const ANALISTA: Cargo = { id: 'analista', name: 'Analista' };
const COORDENADOR: Cargo = { id: 'coordenador', name: 'Coordenador' };
const ASSISTENTE: Cargo = { id: 'assistente', name: 'Assistente' };

const COLABORADORES: Colaborador[] = [
  { id: 'c01', nome: 'Ana Beatriz Lima', setor: 'Contabilidade', cargo: ANALISTA, salario: 6200.5, admissao: new Date(2019, 2, 11), ativo: true, situacao: 'Efetivo' },
  { id: 'c02', nome: 'Bruno Carvalho', setor: 'Compras', cargo: COORDENADOR, salario: 9800, admissao: new Date(2016, 7, 1), ativo: true, situacao: 'Efetivo' },
  { id: 'c03', nome: 'Carla Menezes', setor: 'Jurídico', cargo: ANALISTA, salario: 7450.75, admissao: new Date(2021, 0, 18), ativo: false, situacao: 'Afastado' },
  { id: 'c04', nome: 'Diego Fonseca', setor: 'Contabilidade', cargo: ASSISTENTE, salario: 3100, admissao: new Date(2023, 4, 2), ativo: true, situacao: 'Experiência' },
  { id: 'c05', nome: 'Elaine Prado', setor: 'Recursos Humanos', cargo: COORDENADOR, salario: 10250.9, admissao: new Date(2014, 10, 24), ativo: true, situacao: 'Efetivo' },
  { id: 'c06', nome: 'Fábio Nogueira', setor: 'Compras', cargo: ASSISTENTE, salario: 2980.4, admissao: new Date(2024, 1, 5), ativo: true, situacao: 'Experiência' },
  { id: 'c07', nome: 'Gabriela Souza', setor: 'Jurídico', cargo: COORDENADOR, salario: 11900, admissao: new Date(2012, 5, 13), ativo: false, situacao: 'Desligado' },
  { id: 'c08', nome: 'Henrique Tavares', setor: 'Recursos Humanos', cargo: ANALISTA, salario: 5890.3, admissao: new Date(2020, 8, 30), ativo: true, situacao: 'Efetivo' },
];

const POUCOS: Colaborador[] = COLABORADORES.slice(0, 4);

/** Linhas marcadas como novas: a coluna de expansão mostra a etiqueta de item novo. */
const NOVOS: (Colaborador & { _isNew: boolean })[] = POUCOS.map((item, index) => ({ ...item, _isNew: index < 2 }));

/** Campo interno (sem gatilho na entrada) que recebe o evento de foco depois de renderizar: mostra o anel de foco da caixa de seleção. */
const AUTO_FOCUS: AutoClickTarget = { scene: 'states', selector: '[data-gallery-table="foco"] p-tableCheckbox input', index: 0 };

const AUTO_CLICKS: AutoClickTarget[] = [
  { scene: 'default', selector: '[data-gallery-table="multipla"] p-tableCheckbox .p-checkbox', index: 1 },
  { scene: 'default', selector: '[data-gallery-table="unica"] p-tableRadioButton .p-radiobutton', index: 2 },
  { scene: 'row-menu', selector: '[data-gallery-table="menu"] smz-menu button', index: 0 },
  { scene: 'column-filter', selector: '[data-gallery-table="filtro"] .p-column-filter-menu-button', index: 0 },
];

function noop(): void {
  // As ações da galeria não fazem nada: só os estados visuais interessam.
}

function completa(): SmzTableState {
  return new SmzTableBuilder<Colaborador>()
    .setTitle('Colaboradores')
    .enableGlobalFilter()
    .enableClearFilters()
    .enableColumnVisibility()
    .usePagination()
    .setPaginationDefaultRows(5)
    .setPaginationPageOptions([5, 10, 25])
    .setInitialSorting('nome', 1)
    .useStrippedStyle()
    .buttons()
      .add('Novo colaborador', noop)
        .setIcon('fa-solid fa-plus')
        .buttons
      .table
    .columns()
      .text('nome', 'Nome', '16em')
        .columns
      .text('setor', 'Setor', '12em')
        .setFilter(SmzFilterType.MULTI_SELECT_STRING)
        .columns
      .dataTransform('cargo', 'Cargo', (cargo: Cargo) => cargo.name, '10em')
        .columns
      .currency('salario', 'Salário', '10em')
        .overrideFilter('salario', SmzFilterType.CURRENCY)
        .useSubTotal()
        .columns
      .date('admissao', 'Admissão', '10em')
        .setDateFormat('shortDate')
        .columns
      .icon('ativo', 'Ativo', '6em')
        .addIconConfiguration('fa-solid fa-circle-check', true, null, 'Ativo')
        .addIconConfiguration('fa-solid fa-circle-xmark', false, null, 'Inativo')
        .columns
      .custom('situacao', 'Situação', '10em')
        .columns
      .table
    .build();
}

function simples(titulo: string): SmzTableBuilder<Colaborador> {
  return new SmzTableBuilder<Colaborador>()
    .setTitle(titulo)
    .columns()
      .text('nome', 'Nome', '16em')
        .columns
      .text('setor', 'Setor', '12em')
        .columns
      .currency('salario', 'Salário', '10em')
        .columns
      .table;
}

/**
 * Galeria: `smz-ui-table` montada pelo `SmzTableBuilder`.
 *
 * A seleção de linha e os overlays (menu de linha, filtro de coluna) não têm input nem gatilho na entrada:
 * o alvo interno recebe `data-smz-auto-click` depois de renderizar, e a galeria clica nele.
 */
@Component({
  selector: 'smz-gallery-smz-tables-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzTablesModule, SmzTagComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('row-menu') {
        <smz-gallery-section label="Menu de linha aberto" [columns]="1">
          <smz-gallery-case label="menu em overlay (item com ícone, separador, item desabilitado)">
            <div class="w-full" data-gallery-table="menu">
              <smz-ui-table [state]="menuAberto" [items]="poucos" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('row-menu-small') {
        <smz-gallery-section label="Menu de linha nos tamanhos pequenos (botão &quot;…&quot;)" [columns]="2">
          <smz-gallery-case label="small · botão de texto só com ícone">
            <div class="w-full"><smz-ui-table [state]="menuPequena" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="extra-small · botão de texto só com ícone">
            <div class="w-full"><smz-ui-table [state]="menuExtraPequena" [items]="poucos" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('column-filter') {
        <smz-gallery-section label="Filtro de coluna aberto" [columns]="1">
          <smz-gallery-case label="filtro de texto (modo de comparação, operador e adicionar regra)">
            <div class="w-full" data-gallery-table="filtro">
              <smz-ui-table [state]="filtroAberto" [items]="poucos" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('states') {
        <smz-gallery-section label="Estados do cabeçalho" [columns]="2">
          <smz-gallery-case label="hover no cabeçalho ordenável" force="hover" target="th.p-sortable-column">
            <div class="w-full"><smz-ui-table [state]="cabecalhoHover" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="foco no cabeçalho ordenável" force="focus-visible" target="th.p-sortable-column">
            <div class="w-full"><smz-ui-table [state]="cabecalhoFoco" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="hover no botão de filtro de coluna" force="hover" target=".p-column-filter-menu-button">
            <div class="w-full"><smz-ui-table [state]="filtroHover" [items]="poucos" /></div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Seleção e expansão" [columns]="2">
          <smz-gallery-case label="foco na caixa de seleção de linha">
            <div class="w-full" data-gallery-table="foco">
              <smz-ui-table [state]="selecaoFoco" [items]="poucos" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="expansão de linha · botão de expandir e etiqueta de item novo">
            <div class="w-full"><smz-ui-table [state]="expansao" [items]="novos" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Tabela completa" [columns]="1">
          <smz-gallery-case label="título, botão de caption, limpar filtros, colunas visíveis, filtro global, ordenação inicial, listrado, rodapé com subtotal e paginação">
            <div class="w-full">
              <smz-ui-table [state]="completa" [items]="colaboradores">
                <ng-template smzTemplate="content" let-item let-col="col">
                  @if (col.field === 'situacao') {
                    <ui-tag [value]="item.situacao" [severity]="severidades[item.situacao]" />
                  }
                </ng-template>
              </smz-ui-table>
            </div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Seleção de linhas" [columns]="2">
          <smz-gallery-case label="múltipla · linha selecionada, linha não selecionável">
            <div class="w-full" data-gallery-table="multipla">
              <smz-ui-table [state]="multipla" [items]="poucos" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="única (radio) · linha selecionada">
            <div class="w-full" data-gallery-table="unica">
              <smz-ui-table [state]="unica" [items]="poucos" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Ações de linha" [columns]="2">
          <smz-gallery-case label="menu em overlay (fechado)">
            <div class="w-full">
              <smz-ui-table [state]="menuFechado" [items]="poucos" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="menu em linha (botões, um desabilitado)">
            <div class="w-full">
              <smz-ui-table [state]="menuEmLinha" [items]="poucos" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="hover na linha" force="hover" target="tbody tr:nth-child(2)">
            <div class="w-full">
              <smz-ui-table [state]="hover" [items]="poucos" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="sem efeito de hover" force="hover" target="tbody tr:nth-child(2)">
            <div class="w-full">
              <smz-ui-table [state]="semHover" [items]="poucos" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Tamanhos e grade" [columns]="2">
          <smz-gallery-case label="extra-small">
            <div class="w-full"><smz-ui-table [state]="extraPequena" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="small">
            <div class="w-full"><smz-ui-table [state]="pequena" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="large">
            <div class="w-full"><smz-ui-table [state]="grande" [items]="poucos" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="grade (linhas de borda) e sem cabeçalho de caption">
            <div class="w-full"><smz-ui-table [state]="grade" [items]="poucos" /></div>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Vazio e carregando" [columns]="2">
          <smz-gallery-case label="vazio · mensagem dentro da tabela">
            <div class="w-full"><smz-ui-table [state]="vaziaNaTabela" [items]="vazio" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="vazio · destaque com informação extra e botão">
            <div class="w-full"><smz-ui-table [state]="vaziaDestaque" [items]="vazio" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="carregando (esqueleto, itens ainda nulos)">
            <div class="w-full"><smz-ui-table [state]="esqueleto" [items]="null" /></div>
          </smz-gallery-case>
          <smz-gallery-case label="carregando (input loading)">
            <div class="w-full"><smz-ui-table [state]="carregando" [items]="poucos" [loading]="true" /></div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class SmzTablesGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly colaboradores: Colaborador[] = COLABORADORES;
  protected readonly poucos: Colaborador[] = POUCOS;
  protected readonly vazio: Colaborador[] = [];
  protected readonly novos: Colaborador[] = NOVOS;
  protected readonly severidades: Record<string, 'success' | 'warning' | 'danger' | 'secondary'> = {
    Efetivo: 'success',
    Experiência: 'warning',
    Afastado: 'secondary',
    Desligado: 'danger',
  };

  protected readonly completa: SmzTableState = completa();

  protected readonly multipla: SmzTableState = simples('Seleção múltipla')
    .allowDefaultMultiSelection()
    .setRowSelectable((item: Colaborador) => item.ativo)
    .build();

  protected readonly unica: SmzTableState = simples('Seleção única')
    .allowSingleSelection()
    .build();

  protected readonly menuFechado: SmzTableState = this.comMenu('Menu em overlay').build();
  protected readonly menuAberto: SmzTableState = this.comMenu('Menu em overlay').build();
  protected readonly menuPequena: SmzTableState = this.comMenu('Menu small').setSize('small').build();
  protected readonly menuExtraPequena: SmzTableState = this.comMenu('Menu extra-small').setSize('extra-small').build();

  protected readonly menuEmLinha: SmzTableState = simples('Menu em linha')
    .menu()
      .useInline('8em')
      .item('Editar', 'fa-solid fa-pen', 'Editar')
        .setCallback(noop)
        .menu
      .item('Histórico', 'fa-solid fa-clock-rotate-left', 'Histórico')
        .setCallback(noop)
        .menu
      .item('Excluir', 'fa-solid fa-trash', 'Excluir')
        .setCallback(noop)
        .setActivationRule((item: Colaborador) => !item.ativo)
        .menu
      .table
    .build();

  protected readonly hover: SmzTableState = simples('Com hover').build();
  protected readonly semHover: SmzTableState = simples('Sem hover').disableRowHoverEffect().build();

  protected readonly extraPequena: SmzTableState = simples('Extra-small').setSize('extra-small').build();
  protected readonly pequena: SmzTableState = simples('Small').setSize('small').build();
  protected readonly grande: SmzTableState = simples('Large').setSize('large').build();
  protected readonly grade: SmzTableState = new SmzTableBuilder<Colaborador>()
    .useGridStyle()
    .columns()
      .text('nome', 'Nome', '16em')
        .columns
      .text('setor', 'Setor', '12em')
        .disableSort()
        .disableFilter()
        .columns
      .currency('salario', 'Salário', '10em')
        .columns
      .table
    .build();

  protected readonly filtroAberto: SmzTableState = simples('Filtro de coluna').build();

  protected readonly cabecalhoHover: SmzTableState = simples('Cabeçalho com hover').build();
  protected readonly cabecalhoFoco: SmzTableState = simples('Cabeçalho com foco').build();
  protected readonly filtroHover: SmzTableState = simples('Filtro com hover').build();
  protected readonly selecaoFoco: SmzTableState = simples('Seleção com foco').allowDefaultMultiSelection().build();
  protected readonly expansao: SmzTableState = simples('Expansão de linha')
    .allowDefaultRowExpansion()
    .disableRowExpansionSincronization()
    .build();

  protected readonly vaziaNaTabela: SmzTableState = simples('Sem registros')
    .setEmptyFeedbackMessage('Nenhum colaborador encontrado')
    .useTableEmptyMessage()
    .build();

  protected readonly vaziaDestaque: SmzTableState = simples('Sem registros')
    .setEmptyFeedbackMessage('Nenhum colaborador cadastrado')
    .setEmptyFeedbackImage('')
    .setEmptyFeedbackExtraInfo('Cadastre o primeiro colaborador do setor para começar.')
    .addEmptyFeedbackButton('Novo colaborador', noop, 'fa-solid fa-plus')
    .build();

  protected readonly esqueleto: SmzTableState = simples('Carregando').setSkeletonRowsCount(4).build();
  protected readonly carregando: SmzTableState = simples('Carregando').build();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterEveryRender(() => this.markAutoClicks());
  }

  private comMenu(titulo: string): SmzTableBuilder<Colaborador> {
    return simples(titulo)
      .menu()
        .item('Editar', 'fa-solid fa-pen')
          .setCallback(noop)
          .menu
        .item('Histórico', 'fa-solid fa-clock-rotate-left')
          .setCallback(noop)
          .menu
        .separator()
        .item('Excluir', 'fa-solid fa-trash')
          .setCallback(noop)
          .disable()
          .menu
        .table;
  }

  /** Marca os alvos internos da cena ativa com `data-smz-auto-click` (uma vez), para a galeria clicar neles. */
  private markAutoClicks(): void {
    const scene = this.scene();

    for (const target of AUTO_CLICKS) {
      if (target.scene !== scene) {
        continue;
      }

      const element = this.host.nativeElement.querySelectorAll<HTMLElement>(target.selector).item(target.index);

      if (element != null && !element.hasAttribute('data-smz-auto-click')) {
        element.setAttribute('data-smz-auto-click', '');
      }
    }

    if (AUTO_FOCUS.scene === scene) {
      const field = this.host.nativeElement.querySelectorAll<HTMLElement>(AUTO_FOCUS.selector).item(AUTO_FOCUS.index);

      if (field != null && !field.hasAttribute('data-gallery-focused')) {
        field.setAttribute('data-gallery-focused', '');
        // O evento é disparado direto: o foco real depende de a janela estar ativa e não é determinístico na captura.
        field.dispatchEvent(new FocusEvent('focus'));
      }
    }
  }
}
