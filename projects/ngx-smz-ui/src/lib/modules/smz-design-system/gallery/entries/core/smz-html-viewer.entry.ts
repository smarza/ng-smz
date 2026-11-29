import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzHtmlViewerModule } from '../../../../smz-html-viewer/smz-html-viewer.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

const TEXTO_SIMPLES = 'Contratação aprovada na reunião de 10/03/2026.';

const TEXTO_FORMATADO = '<p>O colaborador <b>Maria Souza</b> foi transferido para o setor de <i>Contabilidade</i> '
  + 'a partir de <u>15/03/2026</u>.</p>'
  + '<p>Consulte o <a href="#">regulamento interno</a> para os próximos passos.</p>';

const TITULOS_E_LISTAS = '<h3>Fechamento mensal</h3>'
  + '<p>Antes de encerrar o mês, confira:</p>'
  + '<ul><li>Notas fiscais lançadas</li><li>Conciliação bancária</li><li>Guias de impostos emitidas</li></ul>'
  + '<h4>Ordem das aprovações</h4>'
  + '<ol><li>Gestor do setor</li><li>Diretoria financeira</li></ol>';

const TABELA = '<table>'
  + '<thead><tr><th>Setor</th><th>Colaboradores</th><th>Orçamento</th></tr></thead>'
  + '<tbody>'
  + '<tr><td>Contabilidade</td><td>28</td><td>R$ 184.000,00</td></tr>'
  + '<tr><td>Compras</td><td>17</td><td>R$ 96.500,00</td></tr>'
  + '<tr><td>Jurídico</td><td>9</td><td>R$ 71.200,00</td></tr>'
  + '</tbody>'
  + '</table>';

const CITACAO_E_CODIGO = '<blockquote>Todo lançamento precisa de documento de origem.</blockquote>'
  + '<p>Código do centro de custo: <code>CC-2026-031</code></p>'
  + '<hr>'
  + '<pre>Receita   1.250,90\nDespesa     380,00</pre>';

/**
 * Galeria: `smz-html-viewer` (renderiza uma string HTML confiável). O componente não aplica estilo próprio:
 * o conteúdo aparece com a tipografia que o app define para as tags.
 */
@Component({
  selector: 'smz-gallery-smz-html-viewer-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzHtmlViewerModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Texto" [columns]="3">
      <smz-gallery-case label="texto simples">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="textoSimples"></smz-html-viewer>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="parágrafos, negrito, itálico, sublinhado e link">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="textoFormatado"></smz-html-viewer>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vazio (string vazia)">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="vazio"></smz-html-viewer>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estruturas" [columns]="3">
      <smz-gallery-case label="títulos, lista e lista numerada">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="titulosEListas"></smz-html-viewer>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="tabela">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="tabela"></smz-html-viewer>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="citação, código, linha e texto pré-formatado">
        <div class="w-full text-ui-md text-ui-fg">
          <smz-html-viewer [html]="citacaoECodigo"></smz-html-viewer>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzHtmlViewerGalleryEntryComponent {
  protected readonly textoSimples = TEXTO_SIMPLES;
  protected readonly textoFormatado = TEXTO_FORMATADO;
  protected readonly vazio = '';
  protected readonly titulosEListas = TITULOS_E_LISTAS;
  protected readonly tabela = TABELA;
  protected readonly citacaoECodigo = CITACAO_E_CODIGO;
}
