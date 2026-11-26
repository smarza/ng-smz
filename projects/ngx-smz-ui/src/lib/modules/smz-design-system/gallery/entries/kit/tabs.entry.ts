import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  SmzTabComponent,
  SmzTabListComponent,
  SmzTabPanelComponent,
  SmzTabPanelsComponent,
  SmzTabsComponent,
  SmzTemplateDirective,
} from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Aba {
  value: string;
  titulo: string;
  icone: string;
  texto: string;
  disabled: boolean;
}

interface Caso {
  label: string;
  value: string | null;
  force: string;
  target: string;
}

/** Galeria: abas com a aba ativa em cada posição, estados da aba (hover, foco, desabilitada), ícones, quebra e lazy. */
@Component({
  selector: 'smz-gallery-tabs-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SmzTabComponent,
    SmzTabListComponent,
    SmzTabPanelComponent,
    SmzTabPanelsComponent,
    SmzTabsComponent,
    SmzTemplateDirective,
    SmzGalleryCaseComponent,
    SmzGallerySectionComponent,
  ],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Aba ativa" [columns]="2">
      @for (caso of ativas; track caso.label) {
        <smz-gallery-case [label]="caso.label">
          <ui-tabs class="w-full" [value]="caso.value">
            <ui-tab-list>
              @for (aba of abas; track aba.value) {
                <ui-tab [value]="aba.value" [disabled]="aba.disabled">{{ aba.titulo }}</ui-tab>
              }
            </ui-tab-list>
            <ui-tab-panels>
              @for (aba of abas; track aba.value) {
                <ui-tab-panel [value]="aba.value">{{ aba.texto }}</ui-tab-panel>
              }
            </ui-tab-panels>
          </ui-tabs>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Estados da aba" [columns]="2">
      @for (caso of estados; track caso.label) {
        <smz-gallery-case [label]="caso.label" [force]="caso.force" [target]="caso.target">
          <ui-tabs class="w-full" [value]="caso.value">
            <ui-tab-list>
              @for (aba of abas; track aba.value) {
                <ui-tab [value]="aba.value" [disabled]="aba.disabled">{{ aba.titulo }}</ui-tab>
              }
            </ui-tab-list>
            <ui-tab-panels>
              @for (aba of abas; track aba.value) {
                <ui-tab-panel [value]="aba.value">{{ aba.texto }}</ui-tab-panel>
              }
            </ui-tab-panels>
          </ui-tabs>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo da aba e da lista" [columns]="2">
      <smz-gallery-case label="ícone e contador na aba">
        <ui-tabs class="w-full" [value]="'itens'">
          <ui-tab-list>
            @for (aba of abas; track aba.value) {
              <ui-tab [value]="aba.value" [disabled]="aba.disabled">
                <i [class]="aba.icone" aria-hidden="true"></i>
                <span>{{ aba.titulo }}</span>
                @if (aba.value === 'itens') {
                  <span>(8)</span>
                }
              </ui-tab>
            }
          </ui-tab-list>
          <ui-tab-panels>
            @for (aba of abas; track aba.value) {
              <ui-tab-panel [value]="aba.value">{{ aba.texto }}</ui-tab-panel>
            }
          </ui-tab-panels>
        </ui-tabs>
      </smz-gallery-case>
      <smz-gallery-case label="só ícones">
        <ui-tabs class="w-full" [value]="'dados'">
          <ui-tab-list>
            @for (aba of abas; track aba.value) {
              <ui-tab [value]="aba.value" [disabled]="aba.disabled" [attr.aria-label]="aba.titulo"><i [class]="aba.icone" aria-hidden="true"></i></ui-tab>
            }
          </ui-tab-list>
          <ui-tab-panels>
            @for (aba of abas; track aba.value) {
              <ui-tab-panel [value]="aba.value">{{ aba.texto }}</ui-tab-panel>
            }
          </ui-tab-panels>
        </ui-tabs>
      </smz-gallery-case>
      <smz-gallery-case label="muitas abas (quebra de linha)">
        <ui-tabs class="w-full" [value]="'m5'">
          <ui-tab-list>
            @for (mes of meses; track mes.value) {
              <ui-tab [value]="mes.value">{{ mes.titulo }}</ui-tab>
            }
          </ui-tab-list>
          <ui-tab-panels>
            @for (mes of meses; track mes.value) {
              <ui-tab-panel [value]="mes.value">Fechamento de {{ mes.titulo }}.</ui-tab-panel>
            }
          </ui-tab-panels>
        </ui-tabs>
      </smz-gallery-case>
      <smz-gallery-case label="só a lista de abas (sem painéis)">
        <ui-tabs class="w-full" [value]="'itens'">
          <ui-tab-list>
            @for (aba of abas; track aba.value) {
              <ui-tab [value]="aba.value" [disabled]="aba.disabled">{{ aba.titulo }}</ui-tab>
            }
          </ui-tab-list>
        </ui-tabs>
      </smz-gallery-case>
      <smz-gallery-case label="duas abas">
        <ui-tabs class="w-full" [value]="0">
          <ui-tab-list>
            <ui-tab [value]="0">Abertos</ui-tab>
            <ui-tab [value]="1">Encerrados</ui-tab>
          </ui-tab-list>
          <ui-tab-panels>
            <ui-tab-panel [value]="0">12 chamados abertos.</ui-tab-panel>
            <ui-tab-panel [value]="1">48 chamados encerrados.</ui-tab-panel>
          </ui-tab-panels>
        </ui-tabs>
      </smz-gallery-case>
      <smz-gallery-case label="lazy (conteúdo por template)">
        <ui-tabs class="w-full" lazy [value]="'itens'">
          <ui-tab-list>
            @for (aba of abas; track aba.value) {
              <ui-tab [value]="aba.value" [disabled]="aba.disabled">{{ aba.titulo }}</ui-tab>
            }
          </ui-tab-list>
          <ui-tab-panels>
            @for (aba of abas; track aba.value) {
              <ui-tab-panel [value]="aba.value">
                <ng-template smzTemplate="content">{{ aba.texto }}</ng-template>
              </ui-tab-panel>
            }
          </ui-tab-panels>
        </ui-tabs>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class TabsGalleryEntryComponent {
  protected readonly abas: Aba[] = [
    { value: 'dados', titulo: 'Dados gerais', icone: 'fa-solid fa-file-lines', texto: 'Pedido 4812, emitido em 10/03/2025 para Metalúrgica Aurora.', disabled: false },
    { value: 'itens', titulo: 'Itens', icone: 'fa-solid fa-list', texto: 'Oito itens, total de R$ 18.640,00.', disabled: false },
    { value: 'entregas', titulo: 'Entregas', icone: 'fa-solid fa-truck', texto: 'Duas entregas programadas para abril.', disabled: false },
    { value: 'fiscal', titulo: 'Fiscal (indisponível)', icone: 'fa-solid fa-receipt', texto: 'Notas fiscais vinculadas ao pedido.', disabled: true },
  ];

  protected readonly meses: { value: string; titulo: string }[] = [
    { value: 'm1', titulo: 'Janeiro' },
    { value: 'm2', titulo: 'Fevereiro' },
    { value: 'm3', titulo: 'Março' },
    { value: 'm4', titulo: 'Abril' },
    { value: 'm5', titulo: 'Maio' },
    { value: 'm6', titulo: 'Junho' },
    { value: 'm7', titulo: 'Julho' },
    { value: 'm8', titulo: 'Agosto' },
    { value: 'm9', titulo: 'Setembro' },
    { value: 'm10', titulo: 'Outubro' },
    { value: 'm11', titulo: 'Novembro' },
    { value: 'm12', titulo: 'Dezembro' },
  ];

  protected readonly ativas: Caso[] = [
    { label: 'primeira aba ativa', value: 'dados', force: '', target: '' },
    { label: 'aba do meio ativa', value: 'itens', force: '', target: '' },
    { label: 'última aba habilitada ativa', value: 'entregas', force: '', target: '' },
    { label: 'nenhuma aba ativa', value: null, force: '', target: '' },
  ];

  protected readonly estados: Caso[] = [
    { label: 'hover na aba inativa', value: 'dados', force: 'hover', target: 'ui-tab:nth-of-type(2)' },
    { label: 'hover na aba ativa', value: 'dados', force: 'hover', target: 'ui-tab:nth-of-type(1)' },
    { label: 'foco na aba inativa', value: 'dados', force: 'focus-visible', target: 'ui-tab:nth-of-type(2)' },
    { label: 'foco na aba ativa', value: 'dados', force: 'focus-visible', target: 'ui-tab:nth-of-type(1)' },
    { label: 'aba desabilitada (última)', value: 'dados', force: '', target: '' },
    { label: 'hover na aba desabilitada', value: 'dados', force: 'hover', target: 'ui-tab:nth-of-type(4)' },
    { label: 'aba desabilitada e ativa', value: 'fiscal', force: '', target: '' },
    { label: 'hover + foco na aba inativa', value: 'dados', force: 'hover focus-visible', target: 'ui-tab:nth-of-type(3)' },
  ];
}
