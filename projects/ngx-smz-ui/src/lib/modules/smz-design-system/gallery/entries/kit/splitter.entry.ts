import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzSplitterComponent, SmzSplitterPanelComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: divisor horizontal e vertical, tamanhos, vários painéis, aninhamento e os estados da barra. */
@Component({
  selector: 'smz-gallery-splitter-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSplitterComponent, SmzSplitterPanelComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Layout" [columns]="2">
      <smz-gallery-case label="horizontal (padrão, partes iguais)">
        <div class="h-40 w-full">
          <ui-splitter>
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical">
        <div class="h-40 w-full">
          <ui-splitter layout="vertical">
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Tamanhos" [columns]="2">
      <smz-gallery-case label="panelSizes 30 / 70">
        <div class="h-40 w-full">
          <ui-splitter [panelSizes]="trintaSetenta">
            <ui-splitter-panel><div class="p-3">Menu</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Conteúdo</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="size no painel (20) e o restante livre">
        <div class="h-40 w-full">
          <ui-splitter>
            <ui-splitter-panel [size]="20"><div class="p-3">Menu</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Conteúdo</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · panelSizes 30 / 70">
        <div class="h-40 w-full">
          <ui-splitter layout="vertical" [panelSizes]="trintaSetenta">
            <ui-splitter-panel><div class="p-3">Resumo</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Itens</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="tamanhos mínimos (minSizes 20 / 40)">
        <div class="h-40 w-full">
          <ui-splitter [panelSizes]="trintaSetenta" [minSizes]="minimos">
            <ui-splitter-panel><div class="p-3">Menu</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Conteúdo</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estados da barra" [columns]="2">
      <smz-gallery-case label="hover na barra (horizontal)" force="hover" target="[role=separator]">
        <div class="h-40 w-full">
          <ui-splitter>
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="foco na barra (horizontal)" force="focus-visible" target="[role=separator]">
        <div class="h-40 w-full">
          <ui-splitter>
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="hover na barra (vertical)" force="hover" target="[role=separator]">
        <div class="h-40 w-full">
          <ui-splitter layout="vertical">
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="foco na barra (vertical)" force="focus-visible" target="[role=separator]">
        <div class="h-40 w-full">
          <ui-splitter layout="vertical">
            <ui-splitter-panel><div class="p-3">Lista de pedidos</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Detalhe do pedido</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Vários painéis, aninhamento e rolagem" [columns]="2">
      <smz-gallery-case label="três painéis (20 / 50 / 30)">
        <div class="h-40 w-full">
          <ui-splitter [panelSizes]="tres">
            <ui-splitter-panel><div class="p-3">Pastas</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Mensagens</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Leitura</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="três painéis · vertical">
        <div class="h-56 w-full">
          <ui-splitter layout="vertical" [panelSizes]="tres">
            <ui-splitter-panel><div class="p-3">Pastas</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Mensagens</div></ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Leitura</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="aninhado (horizontal com vertical dentro)">
        <div class="h-56 w-full">
          <ui-splitter [panelSizes]="trintaSetenta">
            <ui-splitter-panel><div class="p-3">Pastas</div></ui-splitter-panel>
            <ui-splitter-panel>
              <ui-splitter layout="vertical">
                <ui-splitter-panel><div class="p-3">Mensagens</div></ui-splitter-panel>
                <ui-splitter-panel><div class="p-3">Leitura</div></ui-splitter-panel>
              </ui-splitter>
            </ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="conteúdo maior que o painel (rolagem)">
        <div class="h-40 w-full">
          <ui-splitter [panelSizes]="trintaSetenta">
            <ui-splitter-panel>
              <div class="flex flex-col gap-2 p-3">
                @for (pasta of pastas; track pasta) {
                  <span>{{ pasta }}</span>
                }
              </div>
            </ui-splitter-panel>
            <ui-splitter-panel><div class="p-3">Conteúdo</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="painel único (sem barra)">
        <div class="h-24 w-full">
          <ui-splitter>
            <ui-splitter-panel><div class="p-3">Conteúdo</div></ui-splitter-panel>
          </ui-splitter>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SplitterGalleryEntryComponent {
  protected readonly trintaSetenta: number[] = [30, 70];
  protected readonly minimos: number[] = [20, 40];
  protected readonly tres: number[] = [20, 50, 30];
  protected readonly pastas: string[] = ['Entrada', 'Enviados', 'Rascunhos', 'Contratos', 'Fornecedores', 'Financeiro', 'Arquivados', 'Lixeira'];
}
