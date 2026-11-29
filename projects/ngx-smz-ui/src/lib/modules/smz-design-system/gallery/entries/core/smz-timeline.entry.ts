import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { of } from 'rxjs';
import { SmzTimelineBuilder } from '../../../../../builders/smz-timeline/state-builder';
import { SmzTimelineComponent } from '../../../../smz-timeline/features/smz-timeline/smz-timeline.component';
import { SmzTimelineState } from '../../../../smz-timeline/models/smz-timeline-state';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Etapa {
  id: string;
  titulo: string;
  fase: string;
  data: string;
  responsavel: string;
  descricao: string;
  imagem: string;
}

type Alinhamento = 'left' | 'right' | 'alternate';

/** Imagem local (SVG em data URI), para o evento não depender de rede. */
function imagem(texto: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">' +
    '<rect width="300" height="200" fill="lightsteelblue"/>' +
    '<circle cx="150" cy="84" r="36" fill="steelblue"/>' +
    `<text x="150" y="160" font-family="sans-serif" font-size="20" text-anchor="middle" fill="midnightblue">${texto}</text>` +
    '</svg>';

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const ETAPAS: Etapa[] = [
  { id: 'e1', titulo: 'Abertura do projeto', fase: 'Planejamento', data: '12/01/2026', responsavel: 'Maria Souza', descricao: 'Reunião inicial com os setores e definição do escopo.', imagem: imagem('Abertura') },
  { id: 'e2', titulo: 'Protótipo aprovado', fase: 'Desenho', data: '03/02/2026', responsavel: 'João Lima', descricao: 'Telas validadas pela Contabilidade e pelo Comercial.', imagem: imagem('Protótipo') },
  { id: 'e3', titulo: 'Primeira entrega', fase: 'Desenvolvimento', data: '27/02/2026', responsavel: 'Ana Prado', descricao: 'Cadastro de clientes e emissão de boletos em homologação.', imagem: imagem('Entrega') },
  { id: 'e4', titulo: 'Publicação', fase: 'Implantação', data: '09/03/2026', responsavel: 'Carlos Dias', descricao: 'Versão 1.0 disponível para todos os usuários.', imagem: imagem('Publicação') },
];

const ESTILO_ETIQUETA = 'px-2 py-1 text-ui-xs bg-ui-surface-3 text-ui-fg';

function semAcao(): void {
  // A galeria só mostra os botões; não há ação a executar.
}

/**
 * Galeria: `smz-ui-timeline` montado pelo `SmzTimelineBuilder`: alinhamentos, modelos de cartão do evento
 * (info A e imagem com detalhes), marcador, cabeçalho e lista vazia.
 */
@Component({
  selector: 'smz-gallery-smz-timeline-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzTimelineComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Alinhamento (eventos em info A)" [columns]="1">
      <smz-gallery-case label="alternate (padrão) · com título, botões e menu">
        <smz-ui-timeline class="w-full" [state]="alternado"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="left">
        <smz-ui-timeline class="w-full" [state]="esquerda"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="right">
        <smz-ui-timeline class="w-full" [state]="direita"></smz-ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Evento em imagem com detalhes" [columns]="1">
      <smz-gallery-case label="alternate · imagem, título, subtítulo, etiqueta e texto">
        <smz-ui-timeline class="w-full" [state]="comImagem"></smz-ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Marcador e espaçamento" [columns]="2">
      <smz-gallery-case label="marcador padrão (círculo), sem espaçamento">
        <smz-ui-timeline class="w-full" [state]="marcadorPadrao"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="marcador com ícone e estilo próprios, espaçamento 4">
        <smz-ui-timeline class="w-full" [state]="marcadorProprio"></smz-ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Cabeçalho" [columns]="2">
      <smz-gallery-case label="sem cabeçalho">
        <smz-ui-timeline class="w-full" [state]="semCabecalho"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="título e seletor de fontes">
        <smz-ui-timeline class="w-full" [state]="comFontes"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="título e área própria (template header)">
        <smz-ui-timeline class="w-full" [state]="comTemplate">
          <ng-template smzTemplate="header">
            <span class="text-ui-sm text-ui-fg-muted">2 etapas concluídas</span>
          </ng-template>
        </smz-ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Vazio" [columns]="2">
      <smz-gallery-case label="mensagem padrão">
        <smz-ui-timeline class="w-full" [state]="vazioPadrao"></smz-ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="mensagem própria">
        <smz-ui-timeline class="w-full" [state]="vazioProprio"></smz-ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzTimelineGalleryEntryComponent {
  protected readonly alternado = this.buildCompleto();
  protected readonly esquerda = this.buildSimples(ETAPAS, 'left').setTitle('Etapas à esquerda').build();
  protected readonly direita = this.buildSimples(ETAPAS, 'right').setTitle('Etapas à direita').build();

  protected readonly comImagem = this.buildComImagem();

  protected readonly marcadorPadrao = this.buildSimples(ETAPAS.slice(0, 2), 'left', false).build();
  protected readonly marcadorProprio = this.buildMarcadorProprio();

  protected readonly semCabecalho = this.buildSimples(ETAPAS.slice(0, 2), 'left').build();
  protected readonly comFontes = this.buildComFontes();
  protected readonly comTemplate = this.buildSimples(ETAPAS.slice(0, 2), 'left').setTitle('Etapas do projeto').build();

  protected readonly vazioPadrao = this.buildSimples([], 'left').setTitle('Etapas do projeto').build();
  protected readonly vazioProprio = this.buildSimples([], 'left')
    .setTitle('Etapas do projeto')
    .setEmptyMessage('Nenhuma etapa registrada para este projeto.')
    .build();

  private buildCompleto(): SmzTimelineState<Etapa> {
    return new SmzTimelineBuilder<Etapa>()
      .setTitle('Etapas do projeto')
      .setSource(of(ETAPAS))
      .template()
        .infoA()
          .setCardStyles('bg-ui-surface-2')
          .setVerticalBarStyles('border-ui-primary')
          .title('titulo', 'Etapa')
            .template
          .subTitle('fase')
            .template
          .addTag('responsavel')
            .setStyles(ESTILO_ETIQUETA)
            .template
          .addInfo('data', 'Data', 'bg-ui-primary')
            .template
          .addInfo('descricao', 'Resumo', 'bg-ui-surface-3')
            .shorten(40)
            .template
          .template
        .cards
      .view()
        .setAlign('alternate')
        .addGap()
        .timeline
      .buttons()
        .item('Detalhes')
          .setCallback(semAcao)
          .menu
        .item('Reabrir', 'fa-solid fa-rotate-left')
          .setCallback(semAcao)
          .disable()
          .menu
        .timeline
      .menu()
        .item('Editar', 'fa-solid fa-pen')
          .setCallback(semAcao)
          .menu
        .separator()
        .item('Excluir', 'fa-solid fa-trash')
          .setCallback(semAcao)
          .menu
        .timeline
      .build();
  }

  /** Evento curto em info A, sem ações. */
  private buildSimples(etapas: Etapa[] | null, alinhamento: Alinhamento, comEspaco: boolean = true): SmzTimelineBuilder<Etapa> {
    const builder = new SmzTimelineBuilder<Etapa>();

    if (etapas != null) {
      builder.setSource(of(etapas));
    }

    const view = builder
      .template()
        .infoA()
          .setCardStyles('bg-ui-surface-2')
          .setVerticalBarStyles('border-ui-primary')
          .title('titulo', 'Etapa')
            .template
          .subTitle('data')
            .template
          .template
        .cards
      .view()
        .setAlign(alinhamento);

    return comEspaco ? view.addGap().timeline : view.timeline;
  }

  private buildComImagem(): SmzTimelineState<Etapa> {
    return new SmzTimelineBuilder<Etapa>()
      .setTitle('Etapas com imagem')
      .setSource(of(ETAPAS.slice(0, 3)))
      .template()
        .imageWithDetails()
          .setCardStyles('bg-ui-surface-2 border border-ui-line')
          .setContentStyles('px-3 py-2')
          .image('imagem')
            .disableMaximize()
            .template
          .title('titulo')
            .template
          .subTitle('fase')
            .template
          .addTag('data')
            .setStyles(ESTILO_ETIQUETA)
            .template
          .addText('descricao')
            .template
          .template
        .cards
      .view()
        .setAlign('alternate')
        .addGap()
        .timeline
      .build();
  }

  private buildMarcadorProprio(): SmzTimelineState<Etapa> {
    return this.buildSimples(ETAPAS.slice(0, 2), 'left', false)
      .view()
        .setAlign('left')
        .addGap(4)
        .timeline
      .marker()
        .style('flex h-8 w-8 items-center justify-center border border-ui-line bg-ui-surface-2 text-ui-primary')
        .setIcon('fa-solid fa-flag')
        .timeline
      .build();
  }

  private buildComFontes(): SmzTimelineState<Etapa> {
    return this.buildSimples(null, 'left')
      .setTitle('Etapas do projeto')
      .sources()
        .addSource(of(ETAPAS.slice(0, 2)), 'Concluídas')
          .setAsDefault()
          .source
        .addSource(of(ETAPAS.slice(2)), 'Em andamento')
          .source
        .timeline
      .build();
  }
}
