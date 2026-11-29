import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SMZ_TREE_TABLE, SmzUiTreeNode } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Etapa {
  nome: string;
  responsavel: string;
  orcamento: number;
  orcamentoTexto: string;
}

interface Coluna {
  field: string;
  header: string;
}

type No = SmzUiTreeNode<Etapa>;

interface Caso {
  label: string;
  force: string;
  target: string;
  value: No[];
  modo: string | null;
  selecao: No | No[] | null;
  campo: string | null;
  ordem: 1 | -1;
  caixas: boolean;
  ordenavel: boolean;
  toggler: 'sm' | 'md' | 'lg';
  expandOnRowClick: boolean;
  rowHover: boolean;
  loading: boolean;
}

interface OpcoesCaso {
  force?: string;
  target?: string;
  expandidos?: string[];
  parciais?: string[];
  modo?: string;
  selecionados?: string[];
  campo?: string;
  ordem?: 1 | -1;
  caixas?: boolean;
  ordenavel?: boolean;
  toggler?: 'sm' | 'md' | 'lg';
  expandOnRowClick?: boolean;
  rowHover?: boolean;
  loading?: boolean;
  semDados?: boolean;
}

const TODOS: string[] = ['obras', 'fundacao', 'instalacoes'];
const LINHA_2 = 'tbody tr:nth-child(2)';

/**
 * Monta uma árvore nova a cada chamada: o `ui-tree-table` altera os nós (`expanded`, `partialSelected`),
 * então cada caso da galeria precisa da sua própria cópia.
 */
function etapas(expandidos: string[], parciais: string[]): No[] {
  const no = (key: string, nome: string, responsavel: string, orcamento: number, orcamentoTexto: string, children?: No[]): No => ({
    key,
    data: { nome, responsavel, orcamento, orcamentoTexto },
    expanded: expandidos.includes(key),
    partialSelected: parciais.includes(key),
    ...(children ? { children } : { leaf: true }),
  });

  return [
    no('obras', 'Obras civis', 'Ana Souza', 480000, 'R$ 480.000,00', [
      no('fundacao', 'Fundação', 'Bruno Lima', 120000, 'R$ 120.000,00', [
        no('estacas', 'Estacas', 'Carla Dias', 45000, 'R$ 45.000,00'),
        no('blocos', 'Blocos', 'Diego Reis', 75000, 'R$ 75.000,00'),
      ]),
      no('estrutura', 'Estrutura', 'Elisa Prado', 360000, 'R$ 360.000,00'),
    ]),
    no('instalacoes', 'Instalações', 'Fábio Nunes', 210000, 'R$ 210.000,00', [
      no('eletrica', 'Elétrica', 'Gabriela Melo', 90000, 'R$ 90.000,00'),
      no('hidraulica', 'Hidráulica', 'Hugo Teles', 120000, 'R$ 120.000,00'),
    ]),
    no('acabamento', 'Acabamento', 'Íris Faria', 95000, 'R$ 95.000,00'),
  ];
}

function achatar(nodes: No[]): No[] {
  return nodes.flatMap((node) => [node, ...achatar(node.children ?? [])]);
}

/** A seleção do `ui-tree-table` compara os nós por referência, então é resolvida sobre a árvore do próprio caso. */
function caso(label: string, opcoes: OpcoesCaso = {}): Caso {
  const value = opcoes.semDados ? [] : etapas(opcoes.expandidos ?? TODOS, opcoes.parciais ?? []);
  const modo = opcoes.modo ?? null;
  const escolhidos = achatar(value).filter((node) => (opcoes.selecionados ?? []).includes(node.key ?? ''));
  const selecao = modo === null ? null : modo === 'single' ? (escolhidos[0] ?? null) : escolhidos;

  return {
    label,
    force: opcoes.force ?? '',
    target: opcoes.target ?? '',
    value,
    modo,
    selecao,
    campo: opcoes.campo ?? null,
    ordem: opcoes.ordem ?? 1,
    caixas: opcoes.caixas ?? false,
    ordenavel: opcoes.ordenavel ?? false,
    toggler: opcoes.toggler ?? 'md',
    expandOnRowClick: opcoes.expandOnRowClick ?? false,
    rowHover: opcoes.rowHover ?? true,
    loading: opcoes.loading ?? false,
  };
}

const PARCIAL: OpcoesCaso = { modo: 'checkbox', caixas: true, parciais: ['obras', 'fundacao'], selecionados: ['estacas'] };
const ORDENAVEL: OpcoesCaso = { ordenavel: true };

/** Galeria: tabela em árvore com níveis, estados da linha, seleção (inclusive pai parcial), ordenação, paginação, carregando e vazio. */
@Component({
  selector: 'smz-gallery-tree-table-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SMZ_TREE_TABLE, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @for (secao of secoes; track secao.label) {
      <smz-gallery-section [label]="secao.label" [columns]="2">
        @for (caso of secao.casos; track caso.label) {
          <smz-gallery-case [label]="caso.label" [force]="caso.force" [target]="caso.target">
            <ui-tree-table
              class="w-full"
              emptyMessage="Nenhuma etapa cadastrada"
              [value]="caso.value"
              [columns]="colunas"
              [selectionMode]="caso.modo"
              [selection]="caso.selecao"
              [sortField]="caso.campo"
              [sortOrder]="caso.ordem"
              [expandOnRowClick]="caso.expandOnRowClick"
              [rowHover]="caso.rowHover"
              [loading]="caso.loading"
            >
              <ng-template smzTemplate="header" let-columns>
                <tr>
                  @for (coluna of columns; track coluna.field; let primeira = $first) {
                    @if (caso.ordenavel) {
                      <th [smzTtSortableColumn]="coluna.field">{{ coluna.header }}<ui-tree-table-sort-icon [field]="coluna.field" /></th>
                    } @else {
                      <th>
                        <span class="flex items-center gap-2">
                          @if (caso.caixas && primeira) {
                            <ui-tree-table-header-checkbox />
                          }
                          <span>{{ coluna.header }}</span>
                        </span>
                      </th>
                    }
                  }
                </tr>
              </ng-template>
              <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
                <tr [smzTtRow]="rowNode">
                  <td>
                    <span class="flex items-center gap-2">
                      <ui-tree-table-toggler [rowNode]="rowNode" [size]="caso.toggler" />
                      @if (caso.caixas) {
                        <ui-tree-table-checkbox [value]="rowNode" />
                      }
                      <span>{{ rowData.nome }}</span>
                    </span>
                  </td>
                  <td>{{ rowData.responsavel }}</td>
                  <td>{{ rowData.orcamentoTexto }}</td>
                </tr>
              </ng-template>
            </ui-tree-table>
          </smz-gallery-case>
        }
      </smz-gallery-section>
    }

    <smz-gallery-section label="Paginação (sobre os nós raiz)" [columns]="2">
      <smz-gallery-case label="primeira página">
        <ui-tree-table class="w-full" paginator [rows]="2" [first]="0" [value]="paginaA" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span>{{ rowData.nome }}</span></span></td>
              <td>{{ rowData.responsavel }}</td>
              <td>{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="última página">
        <ui-tree-table class="w-full" paginator [rows]="2" [first]="2" [value]="paginaB" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span>{{ rowData.nome }}</span></span></td>
              <td>{{ rowData.responsavel }}</td>
              <td>{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="relatório e linhas por página">
        <ui-tree-table class="w-full" paginator showCurrentPageReport [rows]="2" [first]="0" [rowsPerPageOptions]="opcoes" [value]="paginaC" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span>{{ rowData.nome }}</span></span></td>
              <td>{{ rowData.responsavel }}</td>
              <td>{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="paginador sem dados">
        <ui-tree-table class="w-full" paginator emptyMessage="Nenhuma etapa cadastrada" [rows]="2" [value]="[]" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Áreas opcionais e rolagem" [columns]="2">
      <smz-gallery-case label="legenda, rodapé da tabela e resumo">
        <ui-tree-table class="w-full" [value]="areasA" [columns]="colunas">
          <ng-template smzTemplate="caption"><span class="flex items-center justify-between gap-2"><span>Etapas da obra</span><span class="text-ui-fg-muted">Contrato 2024/018</span></span></ng-template>
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span>{{ rowData.nome }}</span></span></td>
              <td>{{ rowData.responsavel }}</td>
              <td>{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
          <ng-template smzTemplate="footer">
            <tr>
              <td colspan="2">Total</td>
              <td>R$ 785.000,00</td>
            </tr>
          </ng-template>
          <ng-template smzTemplate="summary"><span class="text-ui-fg-muted">3 etapas principais, 6 subetapas</span></ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="larguras por colgroup (tabela fixa)">
        <ui-tree-table class="w-full" [value]="areasB" [columns]="colunas">
          <ng-template smzTemplate="colgroup">
            <colgroup>
              <col class="w-1/2" />
              <col class="w-1/4" />
              <col class="w-1/4" />
            </colgroup>
          </ng-template>
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span class="truncate">{{ rowData.nome }}</span></span></td>
              <td class="truncate">{{ rowData.responsavel }}</td>
              <td class="truncate">{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="rolagem vertical (cabeçalho fixo)">
        <ui-tree-table class="w-full" scrollable scrollHeight="12rem" [value]="areasC" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
            <tr [smzTtRow]="rowNode">
              <td><span class="flex items-center gap-2"><ui-tree-table-toggler [rowNode]="rowNode" /><span>{{ rowData.nome }}</span></span></td>
              <td>{{ rowData.responsavel }}</td>
              <td>{{ rowData.orcamentoTexto }}</td>
            </tr>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
      <smz-gallery-case label="vazio (template emptymessage)">
        <ui-tree-table class="w-full" [value]="[]" [columns]="colunas">
          <ng-template smzTemplate="header" let-columns>
            <tr>
              @for (coluna of columns; track coluna.field) {
                <th>{{ coluna.header }}</th>
              }
            </tr>
          </ng-template>
          <ng-template smzTemplate="emptymessage">
            <span class="flex flex-col items-center gap-2"><i class="fa-solid fa-folder-open" aria-hidden="true"></i><span>Nenhuma etapa cadastrada para este contrato</span></span>
          </ng-template>
        </ui-tree-table>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class TreeTableGalleryEntryComponent {
  protected readonly colunas: Coluna[] = [
    { field: 'nome', header: 'Etapa' },
    { field: 'responsavel', header: 'Responsável' },
    { field: 'orcamento', header: 'Orçamento' },
  ];

  protected readonly opcoes: number[] = [2, 5, 10];

  protected readonly secoes: { label: string; casos: Caso[] }[] = [
    {
      label: 'Expansão e níveis',
      casos: [
        caso('tudo recolhido', { expandidos: [] }),
        caso('primeiro nível expandido', { expandidos: ['obras', 'instalacoes'] }),
        caso('tudo expandido (três níveis)'),
        caso('toggler sm', { toggler: 'sm' }),
        caso('toggler lg', { toggler: 'lg' }),
        caso('sem destaque de hover (rowHover desligado)', { rowHover: false, force: 'hover', target: LINHA_2 }),
      ],
    },
    {
      label: 'Estados da linha e do toggler',
      casos: [
        caso('hover na linha', { force: 'hover', target: LINHA_2 }),
        caso('hover no toggler', { force: 'hover', target: 'tbody tr:nth-child(1) ui-tree-table-toggler button' }),
        caso('foco no toggler', { force: 'focus-visible', target: 'tbody tr:nth-child(1) ui-tree-table-toggler button' }),
        caso('expandOnRowClick · hover na linha com filhos', { expandOnRowClick: true, force: 'hover', target: LINHA_2 }),
        caso('expandOnRowClick · foco na linha com filhos', { expandOnRowClick: true, force: 'focus-visible', target: LINHA_2 }),
        caso('expandOnRowClick · hover na linha folha', { expandOnRowClick: true, force: 'hover', target: 'tbody tr:nth-child(3)' }),
      ],
    },
    {
      label: 'Seleção única e múltipla',
      casos: [
        caso('single · sem seleção', { modo: 'single' }),
        caso('single · linha selecionada', { modo: 'single', selecionados: ['fundacao'] }),
        caso('single · hover na linha selecionada', { modo: 'single', selecionados: ['fundacao'], force: 'hover', target: LINHA_2 }),
        caso('single · hover em outra linha', { modo: 'single', selecionados: ['fundacao'], force: 'hover', target: 'tbody tr:nth-child(3)' }),
        caso('multiple · duas linhas selecionadas', { modo: 'multiple', selecionados: ['estacas', 'eletrica'] }),
        caso('multiple · linhas vizinhas selecionadas', { modo: 'multiple', selecionados: ['estacas', 'blocos', 'estrutura'] }),
      ],
    },
    {
      label: 'Seleção por caixas (checkbox)',
      casos: [
        caso('nenhuma marcada', { modo: 'checkbox', caixas: true }),
        caso('pai parcialmente marcado (dois níveis)', PARCIAL),
        caso('ramo inteiro marcado e outro parcial', { ...PARCIAL, selecionados: ['estacas', 'instalacoes', 'eletrica', 'hidraulica'] }),
        caso('todas marcadas (caixa do cabeçalho marcada)', {
          modo: 'checkbox',
          caixas: true,
          selecionados: ['obras', 'fundacao', 'estacas', 'blocos', 'estrutura', 'instalacoes', 'eletrica', 'hidraulica', 'acabamento'],
        }),
        caso('pai parcial recolhido', { ...PARCIAL, expandidos: [] }),
        caso('hover na linha marcada', { ...PARCIAL, force: 'hover', target: 'tbody tr:nth-child(3)' }),
        caso('foco na caixa parcial', { ...PARCIAL, force: 'focus-visible', target: 'tbody tr:nth-child(2) [role=checkbox]' }),
        caso('foco na caixa do cabeçalho', { ...PARCIAL, force: 'focus-visible', target: 'thead [role=checkbox]' }),
      ],
    },
    {
      label: 'Ordenação',
      casos: [
        caso('colunas ordenáveis, sem ordenação', ORDENAVEL),
        caso('ordenado por orçamento · crescente', { ...ORDENAVEL, campo: 'orcamento', ordem: 1 }),
        caso('ordenado por orçamento · decrescente', { ...ORDENAVEL, campo: 'orcamento', ordem: -1 }),
        caso('ordenado por etapa · crescente', { ...ORDENAVEL, campo: 'nome', ordem: 1 }),
        caso('hover no cabeçalho ordenável', { ...ORDENAVEL, force: 'hover', target: 'thead th:nth-child(2)' }),
        caso('hover no cabeçalho ordenado', { ...ORDENAVEL, campo: 'orcamento', ordem: 1, force: 'hover', target: 'thead th:nth-child(3)' }),
      ],
    },
    {
      label: 'Carregando e vazio',
      casos: [
        caso('carregando com dados', { loading: true, expandidos: ['obras'] }),
        caso('carregando sem dados', { loading: true, semDados: true }),
        caso('vazio (emptyMessage)', { semDados: true }),
        caso('vazio com caixas',{ semDados: true, modo: 'checkbox', caixas: true }),
      ],
    },
  ];

  protected readonly paginaA: No[] = etapas(['obras'], []);
  protected readonly paginaB: No[] = etapas(['obras'], []);
  protected readonly paginaC: No[] = etapas(['obras'], []);
  protected readonly areasA: No[] = etapas(['obras'], []);
  protected readonly areasB: No[] = etapas(['obras'], []);
  protected readonly areasC: No[] = etapas(TODOS, []);
}
