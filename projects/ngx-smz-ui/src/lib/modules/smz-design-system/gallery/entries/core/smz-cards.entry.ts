import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { of } from 'rxjs';
import { SmzCardsBuilder } from '../../../../../builders/smz-cards/state-builder';
import { SmzCardsState } from '../../../../smz-cards/models/smz-cards-state';
import { NgxSmzCardsModule } from '../../../../smz-cards/smz-cards.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Projeto {
  id: string;
  titulo: string;
  setor: string;
  situacao: string;
  responsavel: string;
  prazo: string;
  descricao: string;
  imagem: string;
}

/** Imagem local (SVG em data URI), para o cartão não depender de rede. */
function imagem(texto: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">' +
    '<rect width="300" height="200" fill="lightsteelblue"/>' +
    '<circle cx="150" cy="84" r="36" fill="steelblue"/>' +
    `<text x="150" y="160" font-family="sans-serif" font-size="20" text-anchor="middle" fill="midnightblue">${texto}</text>` +
    '</svg>';

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const PROJETOS: Projeto[] = [
  { id: 'p1', titulo: 'Portal do Cliente', setor: 'Comercial', situacao: 'Em andamento', responsavel: 'Maria Souza', prazo: '20/04/2026',
    descricao: 'Nova área logada com segunda via de boletos e histórico de pedidos.', imagem: imagem('Portal') },
  { id: 'p2', titulo: 'Fechamento Contábil', setor: 'Contabilidade', situacao: 'Atrasado', responsavel: 'João Lima', prazo: '28/02/2026',
    descricao: 'Automação da conciliação bancária e dos lançamentos de fim de mês.', imagem: imagem('Fechamento') },
  { id: 'p3', titulo: 'Inventário 2026', setor: 'Logística', situacao: 'Concluído', responsavel: 'Ana Prado', prazo: '15/01/2026',
    descricao: 'Contagem cíclica dos três centros de distribuição com coletores.', imagem: imagem('Inventário') },
  { id: 'p4', titulo: 'Folha de Pagamento', setor: 'Recursos Humanos', situacao: 'Em andamento', responsavel: 'Carlos Dias', prazo: '05/05/2026',
    descricao: 'Migração do cálculo de férias e décimo terceiro para o novo sistema.', imagem: imagem('Folha') },
];

const ESTILO_CARTAO = 'bg-ui-surface-2 border border-ui-line';
const ESTILO_ETIQUETA = 'px-2 py-1 text-ui-xs bg-ui-surface-3 text-ui-fg';
const GRADE = 'w-3/12 flex-none';
const LISTA = 'w-full flex-none';

function semAcao(): void {
  // A galeria só mostra os botões; não há ação a executar.
}

/** Cartão próprio usado pelo modelo `raw`, que injeta o componente e escreve os inputs direto na instância. */
@Component({
  selector: 'smz-gallery-smz-cards-raw-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex w-full' },
  template: `
    @if (item != null) {
      <div class="flex w-full items-center justify-between gap-3 border border-ui-line bg-ui-surface-2 p-3">
        <div class="flex min-w-0 flex-col gap-1">
          <span class="text-ui-md text-ui-fg">{{ item.titulo }}</span>
          <span class="text-ui-sm text-ui-fg-muted">{{ item.setor }} · {{ item.responsavel }}</span>
        </div>
        <span class="text-ui-xs text-ui-fg-muted">{{ modo }} · {{ item.prazo }}</span>
      </div>
    }
  `,
})
export class SmzCardsRawCardGalleryComponent {
  @Input() public item: Projeto | null = null;
  @Input() public modo = '';
}

/**
 * Galeria: `smz-ui-cards` montado pelo `SmzCardsBuilder`, com os quatro modelos de cartão (imagem com detalhes,
 * info A, flip card e raw), as visões em grade e em lista, as áreas do cabeçalho, o paginador e a mensagem de vazio.
 */
@Component({
  selector: 'smz-gallery-smz-cards-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzCardsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Modelo imagem com detalhes" [columns]="1">
      <smz-gallery-case label="grade · imagem, título, subtítulo, etiquetas, texto encurtado, botões (um desabilitado) e menu">
        <smz-ui-cards class="w-full" [state]="imagemGrade"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="lista · mesmo modelo">
        <smz-ui-cards class="w-full" [state]="imagemLista"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="grade · estilos padrão do modelo (sem estilos informados), sem ações">
        <smz-ui-cards class="w-full" [state]="imagemPadrao"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Modelo info A" [columns]="1">
      <smz-gallery-case label="grade · barra lateral, legenda do título, etiqueta com estilo condicional, informações com marcador, botões e menu">
        <smz-ui-cards class="w-full" [state]="infoGrade"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="lista · mesmo modelo">
        <smz-ui-cards class="w-full" [state]="infoLista"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="grade · estilos padrão do modelo (sem estilos informados), sem ações">
        <smz-ui-cards class="w-full" [state]="infoPadrao"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Modelo flip card (só em grade)" [columns]="1">
      <smz-gallery-case label="frente e verso em HTML · o segundo cartão nasce virado (verso, com botões)">
        <smz-ui-cards class="w-full" [state]="flip"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="frente com imagem, sem verso (não vira)">
        <smz-ui-cards class="w-full" [state]="flipImagem"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Modelo raw (componente próprio)" [columns]="1">
      <smz-gallery-case label="grade">
        <smz-ui-cards class="w-full" [state]="rawGrade"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="lista">
        <smz-ui-cards class="w-full" [state]="rawLista"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Cabeçalho e paginador" [columns]="1">
      <smz-gallery-case label="título, busca global e seletor de fontes">
        <smz-ui-cards class="w-full" [state]="cabecalhoCompleto"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="busca global · foco no campo" force="focus" target="input">
        <smz-ui-cards class="w-full" [state]="cabecalhoBusca"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="área de cabeçalho própria (template header)">
        <smz-ui-cards class="w-full" [state]="cabecalhoTemplate">
          <ng-template smzTemplate="header">
            <span class="text-ui-sm text-ui-fg-muted">4 projetos em 4 setores</span>
          </ng-template>
        </smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="sem cabeçalho">
        <smz-ui-cards class="w-full" [state]="semCabecalho"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="com paginador (2 por página)">
        <smz-ui-cards class="w-full" [state]="paginado"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Vazio" [columns]="2">
      <smz-gallery-case label="mensagem padrão">
        <smz-ui-cards class="w-full" [state]="vazioPadrao"></smz-ui-cards>
      </smz-gallery-case>
      <smz-gallery-case label="mensagem em HTML">
        <smz-ui-cards class="w-full" [state]="vazioHtml"></smz-ui-cards>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzCardsGalleryEntryComponent {
  protected readonly imagemGrade = this.buildImagem('grid');
  protected readonly imagemLista = this.buildImagem('list');
  protected readonly imagemPadrao = this.buildImagemPadrao();

  protected readonly infoGrade = this.buildInfo('grid');
  protected readonly infoLista = this.buildInfo('list');
  protected readonly infoPadrao = this.buildInfoPadrao();

  protected readonly flip = this.buildFlip();
  protected readonly flipImagem = this.buildFlipImagem();

  protected readonly rawGrade = this.buildRaw('grid');
  protected readonly rawLista = this.buildRaw('list');

  protected readonly cabecalhoCompleto = this.buildCabecalhoCompleto();
  protected readonly cabecalhoBusca = this.buildCompacto().setTitle('Projetos').build();
  protected readonly cabecalhoTemplate = this.buildCompacto().setTitle('Projetos').hideGlobalFilter().build();
  protected readonly semCabecalho = this.buildCompacto().hideHeader().build();
  protected readonly paginado = this.buildPaginado();

  protected readonly vazioPadrao = this.buildVazio().build();
  protected readonly vazioHtml = this.buildVazio()
    .setEmptyMessage('<div class="text-ui-md text-ui-fg">Nenhum projeto encontrado.</div><div class="text-ui-sm text-ui-fg-muted">Cadastre o primeiro projeto do setor.</div>')
    .build();

  private buildImagem(visao: 'grid' | 'list'): SmzCardsState<Projeto> {
    const builder = new SmzCardsBuilder<Projeto>()
      .setTitle(visao === 'grid' ? 'Projetos em grade' : 'Projetos em lista')
      .setSource(of(PROJETOS))
      .hideGlobalFilter()
      .hidePaginator()
      .template()
        .imageWithDetails()
          .setCardStyles(ESTILO_CARTAO)
          .setContentStyles('px-3 py-2')
          .image('imagem')
            .setDynamicTitle((item: Projeto) => item.titulo)
            .template
          .title('titulo')
            .template
          .subTitle('setor')
            .template
          .addTag('situacao')
            .setStyles(ESTILO_ETIQUETA)
            .template
          .addTag('responsavel')
            .setStyles(ESTILO_ETIQUETA)
            .template
          .addText('descricao')
            .shorten(48)
            .template
          .addText('prazo')
            .transform((prazo: unknown) => `Prazo: ${String(prazo)}`)
            .template
          .template
        .cards
      .buttons()
        .item('Abrir')
          .setCallback(semAcao)
          .menu
        .item('Arquivar', 'fa-solid fa-box-archive')
          .setCallback(semAcao)
          .disable()
          .menu
        .cards
      .menu()
        .item('Editar', 'fa-solid fa-pen')
          .setCallback(semAcao)
          .menu
        .separator()
        .item('Excluir', 'fa-solid fa-trash')
          .setCallback(semAcao)
          .menu
        .cards;

    return this.aplicarVisao(builder, visao).build();
  }

  private buildImagemPadrao(): SmzCardsState<Projeto> {
    return new SmzCardsBuilder<Projeto>()
      .setSource(of(PROJETOS))
      .hideHeader()
      .hidePaginator()
      .template()
        .imageWithDetails()
          .image('imagem')
            .disableMaximize()
            .template
          .title('titulo')
            .template
          .subTitle('setor')
            .template
          .addTag('situacao')
            .template
          .addText('descricao')
            .template
          .template
        .cards
      .grid()
        .setLayout(GRADE)
        .setPadding('p-2')
        .cards
      .build();
  }

  private buildInfo(visao: 'grid' | 'list'): SmzCardsState<Projeto> {
    const builder = new SmzCardsBuilder<Projeto>()
      .setTitle(visao === 'grid' ? 'Projetos em grade' : 'Projetos em lista')
      .setSource(of(PROJETOS))
      .hideGlobalFilter()
      .hidePaginator()
      .template()
        .infoA()
          .setCardStyles('bg-ui-surface-2')
          .setVerticalBarStyles('border-ui-primary')
          .setBulletsStyles('bg-ui-primary')
          .title('titulo', 'Projeto')
            .template
          .subTitle('setor')
            .template
          .addTag('situacao')
            .setStylesConditionally((item: Projeto) => this.estiloSituacao(item))
            .template
          .addTag('responsavel')
            .setStyles(ESTILO_ETIQUETA)
            .template
          .addInfo('prazo', 'Prazo', 'bg-ui-primary')
            .template
          .addInfo('descricao', 'Resumo', 'bg-ui-surface-3')
            .shorten(32)
            .template
          .template
        .cards
      .buttons()
        .item('Abrir')
          .setCallback(semAcao)
          .menu
        .item('Arquivar', 'fa-solid fa-box-archive')
          .setCallback(semAcao)
          .disable()
          .menu
        .cards
      .menu()
        .item('Editar', 'fa-solid fa-pen')
          .setCallback(semAcao)
          .menu
        .cards;

    return this.aplicarVisao(builder, visao).build();
  }

  private buildInfoPadrao(): SmzCardsState<Projeto> {
    return new SmzCardsBuilder<Projeto>()
      .setSource(of(PROJETOS))
      .hideHeader()
      .hidePaginator()
      .template()
        .infoA()
          .title('titulo', 'Projeto')
            .template
          .subTitle('setor')
            .template
          .addTag('situacao')
            .template
          .addInfo('prazo', 'Prazo')
            .template
          .template
        .cards
      .grid()
        .setLayout(GRADE)
        .setPadding('p-2')
        .cards
      .build();
  }

  private buildFlip(): SmzCardsState<Projeto> {
    return new SmzCardsBuilder<Projeto>()
      .setTitle('Cartões que viram')
      .setSource(of(PROJETOS))
      .hideGlobalFilter()
      .hidePaginator()
      .template()
        .flipCard()
          .setKey('id')
          .applyData([{ key: 'p2', status: 'back' }])
          .setCardSize('180px', '220px')
          .setCardStyles('')
          .setContentStyles('')
          .setButtonsLocation('back')
          .front()
            .html('<div class="flex h-full w-full items-center justify-center border border-ui-line bg-ui-surface-2 text-ui-md text-ui-fg">Frente</div>')
            .front
          .back()
            .html('<div class="flex h-full w-full items-center justify-center border border-ui-line bg-ui-surface-3 text-ui-md text-ui-fg">Verso</div>')
            .back
          .template
        .cards
      .buttons()
        .item('Detalhes')
          .setCallback(semAcao)
          .menu
        .cards
      .grid()
        .setLayout('')
        .setPadding('p-2')
        .cards
      .build();
  }

  private buildFlipImagem(): SmzCardsState<Projeto> {
    return new SmzCardsBuilder<Projeto>()
      .setSource(of(PROJETOS))
      .hideHeader()
      .hidePaginator()
      .template()
        .flipCard()
          .setCardSize('180px', '120px')
          .setCardStyles('')
          .setContentStyles('')
          .front()
            .image('imagem')
              .disableMaximize()
              .template
            .front
          .template
        .cards
      .grid()
        .setLayout('')
        .setPadding('p-2')
        .cards
      .build();
  }

  private buildRaw(visao: 'grid' | 'list'): SmzCardsState<Projeto> {
    const builder = new SmzCardsBuilder<Projeto>()
      .setTitle(visao === 'grid' ? 'Componente próprio em grade' : 'Componente próprio em lista')
      .setSource(of(PROJETOS))
      .hideGlobalFilter()
      .hidePaginator()
      .template()
        .raw()
          .setGrid(SmzCardsRawCardGalleryComponent)
            .addDataToInput('item')
            .addInput('modo', 'Grade')
            .template
          .setList(SmzCardsRawCardGalleryComponent)
            .addDataToInput('item')
            .addInput('modo', 'Lista')
            .template
          .template
        .cards;

    return this.aplicarVisao(builder, visao).build();
  }

  /** Cartão curto (info A sem ações), usado nos casos de cabeçalho e paginador. */
  private buildCompacto(fonteUnica: boolean = true, paginar: boolean = false): SmzCardsBuilder<Projeto> {
    const builder = new SmzCardsBuilder<Projeto>();

    if (fonteUnica) {
      builder.setSource(of(PROJETOS));
    }

    if (!paginar) {
      builder.hidePaginator();
    }

    return builder
      .template()
        .infoA()
          .setCardStyles('bg-ui-surface-2')
          .setVerticalBarStyles('border-ui-primary')
          .title('titulo', 'Projeto')
            .enableGlobalFilter()
            .template
          .subTitle('setor')
            .enableGlobalFilter()
            .template
          .template
        .cards
      .grid()
        .setLayout(GRADE)
        .setPadding('p-2')
        .cards;
  }

  private buildCabecalhoCompleto(): SmzCardsState<Projeto> {
    return this.buildCompacto(false)
      .setTitle('Projetos')
      .sources()
        .addSource(of(PROJETOS.slice(0, 2)), 'Em aberto')
          .setAsDefault()
          .source
        .addSource(of(PROJETOS.slice(2)), 'Encerrados')
          .source
        .cards
      .build();
  }

  private buildPaginado(): SmzCardsState<Projeto> {
    return this.buildCompacto(true, true).setTitle('Projetos').hideGlobalFilter().setRowsPerPage(2).build();
  }

  private buildVazio(): SmzCardsBuilder<Projeto> {
    return new SmzCardsBuilder<Projeto>()
      .setTitle('Projetos')
      .setSource(of([]))
      .hideGlobalFilter()
      .hidePaginator()
      .template()
        .infoA()
          .title('titulo', 'Projeto')
            .template
          .template
        .cards
      .grid()
        .setLayout(GRADE)
        .setPadding('p-2')
        .cards;
  }

  private aplicarVisao(builder: SmzCardsBuilder<Projeto>, visao: 'grid' | 'list'): SmzCardsBuilder<Projeto> {
    if (visao === 'grid') {
      return builder
        .grid()
          .setLayout(GRADE)
          .setPadding('p-2')
          .useAsDefault()
          .cards;
    }

    return builder
      .list()
        .setLayout(LISTA)
        .setPadding('px-0 pt-4')
        .useAsDefault()
        .cards;
  }

  private estiloSituacao(item: Projeto): string {
    switch (item.situacao) {
    case 'Atrasado':
      return 'px-2 py-1 text-ui-xs bg-ui-surface-3 text-ui-danger';
    case 'Concluído':
      return 'px-2 py-1 text-ui-xs bg-ui-surface-3 text-ui-success';
    default:
      return 'px-2 py-1 text-ui-xs bg-ui-surface-3 text-ui-warning';
    }
  }
}
