import { NgTemplateOutlet } from '@angular/common';
import { afterEveryRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzTagComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { Observable, of } from 'rxjs';
import { SmzEasyTableBuilder } from '../../../../../builders/smz-easy-tables/state-builder';
import { SmzEasyTableState } from '../../../../../standalones/easy-table/models/smz-easy-table-state';
import { SmzEasyTableModule } from '../../../../../standalones/easy-table/smz-easy-table.module';
import { SmzMenuItem } from '../../../../smz-menu/models/smz-menu-item';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

type Situacao = 'Pago' | 'Pendente' | 'Cancelado';

interface Pedido {
  id: string;
  cliente: string;
  cidade: string;
  emissao: Date;
  valor: number;
  situacao: Situacao;
}

/** Já em ordem crescente de cliente: a captura não depende da ordenação inicial da tabela. */
const PEDIDOS: Pedido[] = [
  { id: 'ped-01', cliente: 'Ana Beatriz Lima', cidade: 'Recife', emissao: new Date(2026, 1, 3), valor: 1250.9, situacao: 'Pago' },
  { id: 'ped-02', cliente: 'Bruno Carvalho', cidade: 'Curitiba', emissao: new Date(2026, 1, 5), valor: 380, situacao: 'Pendente' },
  { id: 'ped-03', cliente: 'Carla Menezes', cidade: 'Salvador', emissao: new Date(2026, 1, 9), valor: 2199.5, situacao: 'Pago' },
  { id: 'ped-04', cliente: 'Diego Fernandes', cidade: 'Porto Alegre', emissao: new Date(2026, 1, 12), valor: 74.3, situacao: 'Cancelado' },
  { id: 'ped-05', cliente: 'Eduarda Nogueira', cidade: 'Belo Horizonte', emissao: new Date(2026, 1, 16), valor: 640, situacao: 'Pago' },
  { id: 'ped-06', cliente: 'Felipe Araújo', cidade: 'Fortaleza', emissao: new Date(2026, 1, 20), valor: 915.75, situacao: 'Pendente' },
  { id: 'ped-07', cliente: 'Gabriela Souza', cidade: 'São Paulo', emissao: new Date(2026, 1, 24), valor: 3120, situacao: 'Pago' },
  { id: 'ped-08', cliente: 'Henrique Prado', cidade: 'Manaus', emissao: new Date(2026, 1, 27), valor: 128.4, situacao: 'Pendente' },
  { id: 'ped-09', cliente: 'Isabela Rocha', cidade: 'Goiânia', emissao: new Date(2026, 2, 2), valor: 455, situacao: 'Cancelado' },
  { id: 'ped-10', cliente: 'João Pedro Alves', cidade: 'Florianópolis', emissao: new Date(2026, 2, 6), valor: 1780.2, situacao: 'Pago' },
];

function noop(): void {
  // As ações por linha da galeria não executam nada.
}

function reais(valor: unknown): string {
  return 'R$ ' + (valor as number).toFixed(2).replace('.', ',');
}

/** Título e colunas de todos os tipos: texto, data, transformação de dado e conteúdo customizado. */
function base(titulo: string, ordem: 'asc' | 'desc'): SmzEasyTableBuilder {
  return new SmzEasyTableBuilder()
    .setTitle(titulo)
    .columns()
      .text('Cliente', 'cliente', 'cliente')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .useSort(ordem)
        .columns
      .text('Cidade', 'cidade', 'cidade')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .columns
      .date('Emissão', 'emissao', 'emissao')
        .setDateFormat('shortDate')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .columns
      .dataTransform('Valor', 'valor', 'valor')
        .setCallback(reais)
        .setSearchAndSortDataPath('valor')
        .setHeaderStyles('p-3 text-right')
        .setCellStyles('p-3 text-right')
        .columns
      .custom('Situação', 'situacao', 'situacao')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .columns
      .table;
}

function completa(): SmzEasyTableState {
  return base('Pedidos de fevereiro e março', 'asc')
    .paginator(4)
      .table
    .menu()
      .setHeader('Ações')
      .setHeaderStyles('p-3')
      .item('Editar', 'fa-solid fa-pen')
        .setCallback(noop)
        .menu
      .item('Duplicar', 'fa-solid fa-copy')
        .setCallback(noop)
        .menu
      .separator()
      .item('Reenviar cobrança', 'fa-solid fa-paper-plane')
        .setCallback(noop)
        .disable()
        .menu
      .item('Excluir', 'fa-solid fa-trash')
        .setCallback(noop)
        .menu
      .table
    .build();
}

function muitasPaginas(): SmzEasyTableState {
  return base('Paginação com reticências', 'asc')
    .paginator(2)
      .setMaxVisiblePages(3)
      .hideResults()
      .table
    .menu()
      .useDynamic((pedido: unknown): SmzMenuItem[] => acoesPorSituacao(pedido as Pedido))
      .table
    .build();
}

function acoesPorSituacao(pedido: Pedido): SmzMenuItem[] {
  return [
    { label: 'Ver pedido', icon: 'fa-solid fa-eye', command: noop },
    { label: 'Registrar pagamento', icon: 'fa-solid fa-money-bill', command: noop, disabled: pedido.situacao !== 'Pendente' },
  ];
}

function enxuta(): SmzEasyTableState {
  const state = new SmzEasyTableBuilder()
    .columns()
      .text('Cliente', 'cliente', 'cliente')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .useSort('desc')
        .columns
      .text('Cidade', 'cidade', 'cidade')
        .hide()
        .columns
      .date('Emissão', 'emissao', 'emissao')
        .setDateFormat('mediumDate')
        .setHeaderStyles('p-3 text-left')
        .setCellStyles('p-3')
        .columns
      .dataTransform('Valor', 'valor', 'valor')
        .setCallback(reais)
        .setSearchAndSortDataPath('valor')
        .setHeaderStyles('p-3 text-right')
        .setCellStyles('p-3 text-right')
        .columns
      .table
    .paginator()
      .disable()
      .table
    .build();

  // O builder não tem método para desligar a busca global; o estado tem a opção.
  state.globalSearch.isEnabled = false;

  return state;
}

function vazia(): SmzEasyTableState {
  return base('Pedidos cancelados em janeiro', 'asc')
    .setEmptyMessage('Nenhum pedido encontrado')
    .build();
}

/**
 * Galeria: `smz-easy-table` montada pelo `SmzEasyTableBuilder`.
 * A cena `row-menu` abre o menu de ações da primeira linha (o botão interno recebe `data-smz-auto-click`).
 * Cada tabela tem o seu estado: o componente altera a ordenação dentro dele.
 */
@Component({
  selector: 'smz-gallery-easy-table-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, SmzEasyTableModule, SmzTagComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <ng-template #situacao let-valor>
      <ui-tag [value]="valor" [severity]="severidades[valor]" />
    </ng-template>

    @if (scene() === 'row-menu') {
      <smz-gallery-section label="Menu de ações da linha aberto" [columns]="1">
        <smz-gallery-case label="itens com ícone, separador e item desabilitado">
          <div class="w-full" data-smz-gallery-row-menu>
            <smz-easy-table [state]="completa" [dataSource]="pedidos$">
              <ng-template smzTemplate="content" let-valor>
                <ng-container [ngTemplateOutlet]="situacao" [ngTemplateOutletContext]="{ $implicit: valor }" />
              </ng-template>
            </smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
    @else if (scene() === 'states') {
      <smz-gallery-section label="Estados do paginador" [columns]="1">
        <smz-gallery-case label="hover no botão de página" force="hover" target="et-pagination nav button:not([aria-current]):nth-of-type(3)">
          <div class="w-full">
            <smz-easy-table [state]="paginadorHover" [dataSource]="pedidos$">
              <ng-template smzTemplate="content" let-valor>
                <ng-container [ngTemplateOutlet]="situacao" [ngTemplateOutletContext]="{ $implicit: valor }" />
              </ng-template>
            </smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      <smz-gallery-section label="Tabela completa" [columns]="1">
        <smz-gallery-case label="título · busca global · coluna ordenada (asc) · texto, data, valor transformado e conteúdo customizado · ações por linha · paginação na primeira página">
          <div class="w-full">
            <smz-easy-table [state]="completa" [dataSource]="pedidos$">
              <ng-template smzTemplate="content" let-valor>
                <ng-container [ngTemplateOutlet]="situacao" [ngTemplateOutletContext]="{ $implicit: valor }" />
              </ng-template>
            </smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Paginação" [columns]="1">
        <smz-gallery-case label="2 por página · 3 páginas visíveis com reticências · sem total de resultados · menu dinâmico por linha">
          <div class="w-full">
            <smz-easy-table [state]="muitasPaginas" [dataSource]="pedidos$">
              <ng-template smzTemplate="content" let-valor>
                <ng-container [ngTemplateOutlet]="situacao" [ngTemplateOutletContext]="{ $implicit: valor }" />
              </ng-template>
            </smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Sem título, sem busca, sem paginação" [columns]="1">
        <smz-gallery-case label="coluna ordenada (desc) · coluna oculta · data em formato médio · só o total de resultados">
          <div class="w-full">
            <smz-easy-table [state]="enxuta" [dataSource]="pedidosDecrescente$"></smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Vazio" [columns]="1">
        <smz-gallery-case label="sem linhas · mensagem customizada">
          <div class="w-full">
            <smz-easy-table [state]="vazia" [dataSource]="nenhum$"></smz-easy-table>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class EasyTableGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly pedidos$: Observable<Pedido[]> = of(PEDIDOS);
  protected readonly pedidosDecrescente$: Observable<Pedido[]> = of([...PEDIDOS].reverse());
  protected readonly nenhum$: Observable<Pedido[]> = of<Pedido[]>([]);

  protected readonly completa = completa();
  protected readonly muitasPaginas = muitasPaginas();
  protected readonly paginadorHover = muitasPaginas();
  protected readonly enxuta = enxuta();
  protected readonly vazia = vazia();

  protected readonly severidades: Record<Situacao, 'success' | 'warning' | 'danger'> = {
    Pago: 'success',
    Pendente: 'warning',
    Cancelado: 'danger',
  };

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private marcado = false;

  constructor() {
    // Na cena `row-menu`, marca o botão de ações da primeira linha para a galeria clicar nele.
    afterEveryRender(() => this.marcarMenuDaLinha());
  }

  private marcarMenuDaLinha(): void {
    if (this.marcado || this.scene() !== 'row-menu') {
      return;
    }

    const botao = this.element.nativeElement.querySelector<HTMLElement>('[data-smz-gallery-row-menu] smz-menu button');
    if (botao != null) {
      botao.setAttribute('data-smz-auto-click', '');
      this.marcado = true;
    }
  }
}
