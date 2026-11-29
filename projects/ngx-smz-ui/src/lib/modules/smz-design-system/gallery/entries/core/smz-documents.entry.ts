import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzDocumentBuilder } from '../../../../../builders/smz-documents/document-builder';
import { SmzDocumentState } from '../../../../smz-documents/models/smz-document';
import { NgxSmzDocumentsModule } from '../../../../smz-documents/ngx-smz-documents.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface ItemPedido {
  codigo: string;
  descricao: string;
  quantidade: number;
  valor: string;
}

const ITENS: ItemPedido[] = [
  { codigo: 'A-1020', descricao: 'Cadeira giratória com braços', quantidade: 12, valor: 'R$ 5.388,00' },
  { codigo: 'B-3310', descricao: 'Mesa retangular 1,40 m', quantidade: 6, valor: 'R$ 4.140,00' },
  { codigo: 'C-0075', descricao: 'Gaveteiro volante 3 gavetas', quantidade: 6, valor: 'R$ 2.094,00' },
];

/** Componente próprio injetado em uma célula do documento (cena `component`). */
@Component({
  selector: 'smz-gallery-smz-documents-note',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block p-2' },
  template: 'Observação do setor de compras: entrega em duas remessas, conferência no recebimento.',
})
export class SmzDocumentsNoteGalleryComponent {}

/**
 * Galeria: `smz-ui-document` montado pelo `SmzDocumentBuilder`: barra do visualizador (zoom, abrir, imprimir,
 * exportar), cabeçalho e as células de conteúdo (título, subtítulo, divisor, campo, grupo de campos, tabela,
 * espaçador, quebras) em retrato, em paisagem e no modo de depuração.
 *
 * A célula de imagem fica de fora porque busca o arquivo por requisição; a de gráfico é coberta na entrada de gráficos.
 * Cena `component`: acrescenta um documento com a célula de componente injetado.
 */
@Component({
  selector: 'smz-gallery-smz-documents-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzDocumentsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Documento completo (A4 retrato)" [columns]="1">
      <smz-gallery-case label="zoom, abrir, imprimir e exportar · cabeçalho, título, subtítulo, divisor, campos, grupo, tabela e espaçador">
        <smz-ui-document class="w-full" [state]="completo"></smz-ui-document>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estados do campo" [columns]="1">
      <smz-gallery-case label="sem rótulo, negrito, centralizado, alerta, com borda, com cores · sem controles de zoom, só exportar">
        <smz-ui-document class="w-full" [state]="campos"></smz-ui-document>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Tabela" [columns]="1">
      <smz-gallery-case label="A4 paisagem · colunas com largura, centralização, transformação e cores; tabela sem cabeçalho; tabela vazia · sem barra do visualizador">
        <smz-ui-document class="w-full" [state]="tabelas"></smz-ui-document>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Quebras e depuração" [columns]="1">
      <smz-gallery-case label="quebra de página entre conteúdos, quebra oculta e quebra dentro da linha">
        <smz-ui-document class="w-full" [state]="quebras"></smz-ui-document>
      </smz-gallery-case>
      <smz-gallery-case label="modo de depuração (contornos das células; botões desabilitados)">
        <smz-ui-document class="w-full" [state]="depuracao"></smz-ui-document>
      </smz-gallery-case>
    </smz-gallery-section>

    @if (scene() === 'component') {
      <smz-gallery-section label="Célula de componente" [columns]="1">
        <smz-gallery-case label="componente próprio injetado em uma célula · estilos padrão do contêiner">
          <smz-ui-document class="w-full" [state]="componente"></smz-ui-document>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class SmzDocumentsGalleryEntryComponent {
  protected readonly completo = this.buildCompleto();
  protected readonly campos = this.buildCampos();
  protected readonly tabelas = this.buildTabelas();
  protected readonly quebras = this.buildQuebras();
  protected readonly depuracao = this.buildDepuracao();
  protected readonly componente = this.buildComponente();
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private buildCompleto(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .setUnit('cm')
      .setMargins(1, 1, 1, 1)
      .setFilename('pedido-de-compra-0142')
      .setPage('a4', 'portrait')
      .viewer()
        .setZoom(1, 0.5, 2, 0.25)
        .allowOpen()
        .allowPrint()
        .allowDownload()
        .document
      .header()
        .row()
          .field('PEDIDO DE COMPRA', 'Documento')
            .setWidth('col-6')
            .useBold()
            .row
          .field('05/03/2026', 'Emissão')
            .setWidth('col-3')
            .useCentralized()
            .row
          .field('Nº 0142', 'Número')
            .setWidth('col-3')
            .useCentralized()
            .row
          .content
        .document
      .content()
        .row()
          .title('Mobiliário do setor Contabilidade')
            .row
          .content
        .row()
          .subTitle('Dados do solicitante')
            .row
          .content
        .row()
          .field('Maria Souza', 'Solicitante')
            .setWidth('col-6')
            .row
          .field('Contabilidade', 'Setor')
            .setWidth('col-3')
            .row
          .field('Alta', 'Prioridade')
            .setWidth('col-3')
            .useBold()
            .row
          .content
        .row()
          .divider()
            .row
          .content
        .row()
          .subTitle('Entrega')
            .row
          .content
        .row()
          .group()
            .addField('Rua das Acácias, 120', 'Endereço')
              .setWidth('col-6')
              .group
            .addField('São Paulo / SP', 'Cidade')
              .setWidth('col-3')
              .group
            .addField('20/03/2026', 'Previsão')
              .setWidth('col-3')
              .useBold()
              .group
            .row
          .content
        .row()
          .spacer()
            .setSpacerHeight('16px')
            .row
          .content
        .row()
          .subTitle('Itens')
            .row
          .content
        .row()
          .table()
            .addColumn('codigo', 'Código')
              .setWidth('col-2')
              .table
            .addColumn('descricao', 'Descrição')
              .table
            .addColumn('quantidade', 'Qtd.')
              .setWidth('col-2')
              .useCentralized()
              .table
            .addColumn('valor', 'Valor')
              .setWidth('col-3')
              .table
            .setSource(undefined, undefined, ITENS)
            .row
          .content
        .row()
          .field('R$ 11.622,00', 'Total do pedido')
            .setWidth('col-12')
            .useBold()
            .row
          .content
        .document
      .build();
  }

  private buildCampos(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .setUnit('cm')
      .setMargins(1, 1, 1, 1)
      .setFilename('estados-do-campo')
      .setPage('a4', 'portrait')
      .viewer()
        .disableZoomControls()
        .allowDownload()
        .document
      .header()
        .row()
          .field('FICHA CADASTRAL', 'Documento')
            .setWidth('col-12')
            .useBold()
            .row
          .content
        .document
      .content()
        .row()
          .field('Campo com rótulo', 'Rótulo')
            .setWidth('col-4')
            .row
          .field('Campo sem rótulo')
            .setWidth('col-4')
            .row
          .field('Campo em negrito', 'Negrito')
            .setWidth('col-4')
            .useBold()
            .row
          .content
        .row()
          .field('Campo centralizado', 'Centralizado')
            .setWidth('col-4')
            .useCentralized()
            .row
          .field('Cadastro vencido', 'Alerta')
            .setWidth('col-4')
            .useAlert()
            .row
          .field('Campo com borda', 'Borda')
            .setWidth('col-4')
            .useBorder()
            .row
          .content
        .row()
          .field('Fundo, rótulo e texto com cores do tema', 'Cores')
            .setWidth('col-8')
            .setBackgroundColor('var(--smz-surface-2)')
            .setLabelColor('var(--smz-primary)')
            .setTextColor('var(--smz-primary)')
            .row
          .field('Linha 1<br>Linha 2', 'Texto com HTML')
            .setWidth('col-4')
            .row
          .content
        .row()
          .group()
            .useBorder()
            .addField('Grupo com borda', 'Grupo')
              .group
            .addField('Campo centralizado', 'No grupo')
              .useCentralized()
              .group
            .addField('Cadastro vencido', 'Alerta')
              .useAlert()
              .group
            .row
          .content
        .document
      .build();
  }

  private buildTabelas(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .setUnit('cm')
      .setMargins(0.6, 0.6, 0.6, 0.6)
      .setFilename('itens-do-pedido')
      .setPage('a4', 'landscape')
      .viewer()
        .disableZoomControls()
        .document
      .header()
        .row()
          .field('ITENS DO PEDIDO', 'Relatório')
            .setWidth('col-8')
            .useBold()
            .row
          .field('Março de 2026', 'Período')
            .setWidth('col-4')
            .useCentralized()
            .row
          .content
        .document
      .content()
        .row()
          .subTitle('Colunas com largura, centralização, transformação e cores')
            .row
          .content
        .row()
          .table()
            .useBorder()
            .addColumn('codigo', 'Código')
              .setWidth('col-2')
              .setTextColor(undefined, 'var(--smz-primary)')
              .table
            .addColumn('descricao', 'Descrição')
              .dataTransform((value: string, _row: unknown, index: number) => `${index + 1}. ${value}`)
              .table
            .addColumn('quantidade', 'Qtd.')
              .setWidth('col-1')
              .useCentralized()
              .table
            .addColumn('valor', 'Valor')
              .setWidth('col-2')
              .setBackgroundColor(undefined, 'var(--smz-surface-2)')
              .table
            .setSource(undefined, undefined, ITENS)
            .row
          .content
        .row()
          .subTitle('Tabela sem cabeçalho de colunas rotuladas e tabela sem linhas')
            .row
          .content
        .row()
          .table()
            .setBackgroundColor('var(--smz-surface-2)', undefined)
            .addColumn('codigo', 'Código')
              .setWidth('col-3')
              .table
            .addColumn('descricao', 'Descrição')
              .table
            .setSource(undefined, undefined, [])
            .row
          .content
        .document
      .build();
  }

  private buildQuebras(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .setUnit('cm')
      .setMargins(1, 1, 1, 1)
      .setFilename('quebras')
      .setPage('a4', 'portrait')
      .viewer()
        .disableZoomControls()
        .document
      .header()
        .row()
          .field('CONTRATO DE PRESTAÇÃO DE SERVIÇOS', 'Documento')
            .setWidth('col-12')
            .useBold()
            .row
          .content
        .document
      .content()
        .row()
          .subTitle('Cláusula primeira')
            .row
          .content
        .row()
          .field('O contratado prestará serviços de manutenção mensal dos equipamentos.', 'Objeto')
            .setWidth('col-12')
            .row
          .content
        .row()
          .hiddenBreak()
            .row
          .content
        .row()
          .field('Vigência de doze meses a partir de 01/04/2026.', 'Prazo')
            .setWidth('col-12')
            .row
          .content
        .document
      .pageBreak()
      .content()
        .row()
          .subTitle('Cláusula segunda (depois da quebra de página)')
            .row
          .content
        .row()
          .field('Pagamento até o dia 10 de cada mês.', 'Condições')
            .setWidth('col-12')
            .row
          .content
        .row()
          .pageBreak()
            .row
          .content
        .row()
          .field('São Paulo, 05 de março de 2026.', 'Local e data')
            .setWidth('col-12')
            .row
          .content
        .document
      .build();
  }

  private buildComponente(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .setUnit('cm')
      .setMargins(1, 1, 1, 1)
      .setFilename('observacao')
      .setPage('a4', 'portrait')
      .viewer()
        .disableZoomControls()
        .document
      .header()
        .row()
          .field('OBSERVAÇÕES', 'Documento')
            .useBold()
            .row
          .content
        .document
      .content()
        .row()
          .component(SmzDocumentsNoteGalleryComponent)
            .row
          .content
        .document
      .build();
  }

  private buildDepuracao(): SmzDocumentState {
    return new SmzDocumentBuilder()
      .debugMode()
      .setUnit('cm')
      .setMargins(1, 1, 1, 1)
      .setFilename('depuracao')
      .setPage('a4', 'portrait')
      .viewer()
        .allowOpen()
        .allowPrint()
        .allowDownload()
        .document
      .header()
        .row()
          .field('PEDIDO DE COMPRA', 'Documento')
            .setWidth('col-8')
            .useBold()
            .row
          .field('Nº 0142', 'Número')
            .setWidth('col-4')
            .useCentralized()
            .row
          .content
        .document
      .content()
        .row()
          .title('Mobiliário do setor Contabilidade')
            .row
          .content
        .row()
          .field('Maria Souza', 'Solicitante')
            .setWidth('col-6')
            .row
          .field('Contabilidade', 'Setor')
            .setWidth('col-6')
            .row
          .content
        .document
      .build();
  }
}
