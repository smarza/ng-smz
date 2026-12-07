import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';
import {
  SmzAccordionComponent,
  SmzAccordionContentComponent,
  SmzAccordionHeaderComponent,
  SmzAccordionPanelComponent,
  SmzAccordionValue,
} from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Secao {
  value: string;
  titulo: string;
  texto: string;
}

interface Caso {
  label: string;
  value: SmzAccordionValue | SmzAccordionValue[] | null;
  multiple: boolean;
  force: string;
  target: string;
}

/** Galeria: acordeão recolhido, com um ou vários painéis abertos e os estados do cabeçalho. */
@Component({
  selector: 'smz-gallery-accordion-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SmzAccordionComponent,
    SmzAccordionContentComponent,
    SmzAccordionHeaderComponent,
    SmzAccordionPanelComponent,
    SmzGalleryCaseComponent,
    SmzGallerySectionComponent,
  ],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'disabled') {
      <smz-gallery-section label="Painel desabilitado" [columns]="3">
        @for (caso of desabilitados; track caso.label) {
          <smz-gallery-case [label]="caso.label" [force]="caso.force" [target]="caso.target">
            <ui-accordion class="w-full" [multiple]="caso.multiple" [value]="caso.value">
              @for (secao of secoes; track secao.value) {
                <ui-accordion-panel [value]="secao.value" [disabled]="secao.value === 'contato'">
                  <ui-accordion-header>{{ secao.titulo }}</ui-accordion-header>
                  <ui-accordion-content>{{ secao.texto }}</ui-accordion-content>
                </ui-accordion-panel>
              }
            </ui-accordion>
          </smz-gallery-case>
        }
      </smz-gallery-section>
    }
    @else {
    <smz-gallery-section label="Abertura" [columns]="3">
      @for (caso of abertura; track caso.label) {
        <smz-gallery-case [label]="caso.label">
          <ui-accordion class="w-full" [multiple]="caso.multiple" [value]="caso.value">
            @for (secao of secoes; track secao.value) {
              <ui-accordion-panel [value]="secao.value">
                <ui-accordion-header>{{ secao.titulo }}</ui-accordion-header>
                <ui-accordion-content>{{ secao.texto }}</ui-accordion-content>
              </ui-accordion-panel>
            }
          </ui-accordion>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Estados do cabeçalho" [columns]="3">
      @for (caso of estados; track caso.label) {
        <smz-gallery-case [label]="caso.label" [force]="caso.force" [target]="caso.target">
          <ui-accordion class="w-full" [multiple]="caso.multiple" [value]="caso.value">
            @for (secao of secoes; track secao.value) {
              <ui-accordion-panel [value]="secao.value">
                <ui-accordion-header>{{ secao.titulo }}</ui-accordion-header>
                <ui-accordion-content>{{ secao.texto }}</ui-accordion-content>
              </ui-accordion-panel>
            }
          </ui-accordion>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo" [columns]="3">
      <smz-gallery-case label="painel único">
        <ui-accordion class="w-full" [value]="'dados'">
          <ui-accordion-panel value="dados">
            <ui-accordion-header>Dados cadastrais</ui-accordion-header>
            <ui-accordion-content>Nome, documento e endereço do cliente.</ui-accordion-content>
          </ui-accordion-panel>
        </ui-accordion>
      </smz-gallery-case>
      <smz-gallery-case label="cabeçalho com ícone e contador">
        <ui-accordion class="w-full" [value]="'pendencias'">
          <ui-accordion-panel value="pendencias">
            <ui-accordion-header>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-bell" aria-hidden="true"></i>
                <span class="min-w-0 flex-1 truncate">Pendências</span>
                <span class="text-ui-fg-muted">3</span>
              </span>
            </ui-accordion-header>
            <ui-accordion-content>Três documentos aguardam assinatura.</ui-accordion-content>
          </ui-accordion-panel>
          <ui-accordion-panel value="historico">
            <ui-accordion-header>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>
                <span class="min-w-0 flex-1 truncate">Histórico</span>
                <span class="text-ui-fg-muted">12</span>
              </span>
            </ui-accordion-header>
            <ui-accordion-content>Doze movimentações registradas.</ui-accordion-content>
          </ui-accordion-panel>
        </ui-accordion>
      </smz-gallery-case>
      <smz-gallery-case label="título longo e conteúdo longo">
        <ui-accordion class="w-full" [value]="'longo'">
          <ui-accordion-panel value="longo">
            <ui-accordion-header>Condições gerais de fornecimento, prazos de entrega e penalidades por atraso</ui-accordion-header>
            <ui-accordion-content>
              <div class="flex flex-col gap-2">
                <p>O fornecedor se compromete a entregar os itens em até trinta dias corridos após a confirmação do pedido.</p>
                <p>Atrasos superiores a dez dias geram multa de dois por cento sobre o valor do item em atraso.</p>
              </div>
            </ui-accordion-content>
          </ui-accordion-panel>
        </ui-accordion>
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class AccordionGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly secoes: Secao[] = [
    { value: 'dados', titulo: 'Dados cadastrais', texto: 'Nome, documento e endereço do cliente.' },
    { value: 'contato', titulo: 'Contato', texto: 'Telefone, e-mail e responsável pelo atendimento.' },
    { value: 'financeiro', titulo: 'Financeiro', texto: 'Limite de crédito e condições de pagamento.' },
  ];

  protected readonly abertura: Caso[] = [
    { label: 'todos recolhidos', value: null, multiple: false, force: '', target: '' },
    { label: 'um painel aberto', value: 'contato', multiple: false, force: '', target: '' },
    { label: 'múltiplo · dois abertos', value: ['dados', 'financeiro'], multiple: true, force: '', target: '' },
    { label: 'múltiplo · todos abertos', value: ['dados', 'contato', 'financeiro'], multiple: true, force: '', target: '' },
    { label: 'primeiro aberto', value: 'dados', multiple: false, force: '', target: '' },
    { label: 'último aberto', value: 'financeiro', multiple: false, force: '', target: '' },
  ];

  protected readonly estados: Caso[] = [
    { label: 'hover no cabeçalho recolhido', value: 'contato', multiple: false, force: 'hover', target: 'ui-accordion-panel:nth-of-type(1) ui-accordion-header' },
    { label: 'hover no cabeçalho aberto', value: 'contato', multiple: false, force: 'hover', target: 'ui-accordion-panel:nth-of-type(2) ui-accordion-header' },
    { label: 'foco no cabeçalho recolhido', value: 'contato', multiple: false, force: 'focus-visible', target: 'ui-accordion-panel:nth-of-type(1) ui-accordion-header' },
    { label: 'foco no cabeçalho aberto', value: 'contato', multiple: false, force: 'focus-visible', target: 'ui-accordion-panel:nth-of-type(2) ui-accordion-header' },
    { label: 'foco no último cabeçalho', value: null, multiple: false, force: 'focus-visible', target: 'ui-accordion-panel:nth-of-type(3) ui-accordion-header' },
    { label: 'hover + foco', value: null, multiple: false, force: 'hover focus-visible', target: 'ui-accordion-panel:nth-of-type(2) ui-accordion-header' },
  ];

  /** Cena `disabled`: o painel do meio ("Contato") está travado. */
  protected readonly desabilitados: Caso[] = [
    { label: 'desabilitado · recolhido', value: null, multiple: false, force: '', target: '' },
    { label: 'desabilitado · aberto por código', value: 'contato', multiple: false, force: '', target: '' },
    { label: 'desabilitado · hover', value: null, multiple: false, force: 'hover', target: 'ui-accordion-panel:nth-of-type(2) ui-accordion-header' },
  ];
}
