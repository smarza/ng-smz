import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzOrderListComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Etapa {
  id: number;
  nome: string;
}

function etapas(): Etapa[] {
  return ['Triagem', 'Análise', 'Aprovação', 'Execução', 'Encerramento'].map((nome, index) => ({ id: index + 1, nome }));
}

function nomes(): string[] {
  return ['Triagem', 'Análise', 'Aprovação', 'Execução', 'Encerramento'];
}

/**
 * Galeria: order-list (lista reordenável com botões de ordem).
 *
 * Cena `default`: sem seleção (botões desabilitados), templates de cabeçalho e item, hover e foco no item.
 * Cenas `selection` (seleção simples e múltipla, hover e foco no botão), `disabled` e `no-controls`.
 * O componente reordena os arrays recebidos, por isso cada caso tem a sua lista.
 */
@Component({
  selector: 'smz-gallery-order-list-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzOrderListComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('selection') {
        <smz-gallery-section label="Seleção" [columns]="2">
          <smz-gallery-case label="um item selecionado (botões habilitados)">
            <ui-order-list class="w-full" header="Etapas" [value]="simples" [selection]="[simples[1]]" selectionMode="single" />
          </smz-gallery-case>
          <smz-gallery-case label="vários itens selecionados">
            <ui-order-list class="w-full" header="Etapas" [value]="multipla" [selection]="[multipla[0], multipla[2]]" />
          </smz-gallery-case>
          <smz-gallery-case label="hover no botão de ordem" force="hover" target="button:nth-child(2)">
            <ui-order-list class="w-full" header="Etapas" [value]="hoverBotao" [selection]="[hoverBotao[2]]" />
          </smz-gallery-case>
          <smz-gallery-case label="foco no botão de ordem" force="focus-visible" target="button:nth-child(2)">
            <ui-order-list class="w-full" header="Etapas" [value]="focoBotao" [selection]="[focoBotao[2]]" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('disabled') {
        <smz-gallery-section label="Desabilitado" [columns]="2">
          <smz-gallery-case label="desabilitado com item selecionado">
            <ui-order-list class="w-full" header="Etapas" disabled [value]="desabilitado" [selection]="[desabilitado[1]]" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('no-controls') {
        <smz-gallery-section label="Sem controles" [columns]="2">
          <smz-gallery-case label="sem botões, arrastar e soltar habilitado">
            <ui-order-list class="w-full" header="Etapas" dragdrop [showControls]="false" [value]="semControles" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="2">
          <smz-gallery-case label="padrão (sem seleção: botões desabilitados)">
            <ui-order-list class="w-full" header="Etapas" [value]="padrao" />
          </smz-gallery-case>
          <smz-gallery-case label="templates de cabeçalho e item, objetos com dataKey">
            <ui-order-list class="w-full" dataKey="id" [value]="objetos">
              <ng-template smzTemplate="header">Etapas do processo</ng-template>
              <ng-template smzTemplate="item" let-item let-index="index">{{ index + 1 }}. {{ item.nome }}</ng-template>
            </ui-order-list>
          </smz-gallery-case>
          <smz-gallery-case label="hover no item" force="hover" target="li:nth-child(2)">
            <ui-order-list class="w-full" header="Etapas" [value]="hoverItem" />
          </smz-gallery-case>
          <smz-gallery-case label="foco no item" force="focus-visible" target="li:nth-child(1)">
            <ui-order-list class="w-full" header="Etapas" [value]="focoItem" />
          </smz-gallery-case>
          <smz-gallery-case label="sem cabeçalho, altura limitada (rolagem)">
            <ui-order-list class="w-full" [value]="rolagem" [listStyle]="listaCurta" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class OrderListGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly padrao = nomes();
  protected readonly objetos = etapas();
  protected readonly hoverItem = nomes();
  protected readonly focoItem = nomes();
  protected readonly rolagem = nomes();
  protected readonly simples = nomes();
  protected readonly multipla = nomes();
  protected readonly hoverBotao = nomes();
  protected readonly focoBotao = nomes();
  protected readonly desabilitado = nomes();
  protected readonly semControles = nomes();
  protected readonly listaCurta: Record<string, string> = { 'max-height': '6rem', 'min-height': '6rem' };
}
