import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { NgxSmzDataInfoModule } from '../../../../smz-data-info/smz-data-info.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Acao {
  label: string;
  icon?: string;
  callback: (event: MouseEvent) => void;
}

/** Ilustração fixa embutida: a entrada não depende dos arquivos de imagem do app hospedeiro. */
const ILUSTRACAO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" fill="none" stroke="#64748b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'
  + '<path d="M20 50l20-30h50l14 16h76v84H20z"/>'
  + '<path d="M78 84h44M100 62v44"/>'
  + '</svg>'
);

function noop(): void {
  // Os botões da galeria não executam nada.
}

/**
 * Galeria: `smz-data-info` (aviso centralizado para listas vazias e estados sem dado), com imagem, mensagem,
 * texto de apoio em HTML, botão de retorno (`callbackLabel`), lista de ações e template de ações.
 * Cena `title`: o título fora da regra de `h3` do demos, com o tamanho de `dataInfo.title.fontSize` (o `h3` da casca).
 */
@Component({
  selector: 'smz-gallery-smz-data-info-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzDataInfoModule, SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'title') {
      <smz-gallery-section label="Título com o tamanho da lib (dataInfo.title.fontSize)" [columns]="2">
        <smz-gallery-case label="imagem e título, sem a regra de h3 do app de demonstração">
          <div class="w-full" data-smz-gallery-native-headings>
            <smz-data-info [image]="ilustracao" message="Nenhum pedido encontrado"></smz-data-info>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
    <smz-gallery-section label="Mensagem e texto de apoio" [columns]="3">
      <smz-gallery-case label="só mensagem">
        <div class="w-full">
          <smz-data-info message="Nenhum pedido encontrado"></smz-data-info>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="mensagem e texto de apoio (HTML)">
        <div class="w-full">
          <smz-data-info message="Nenhum pedido encontrado" [callbackInfo]="apoio"></smz-data-info>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="imagem, mensagem e texto de apoio">
        <div class="w-full">
          <smz-data-info [image]="ilustracao" message="Esta pasta está vazia" [callbackInfo]="apoio"></smz-data-info>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Ações" [columns]="3">
      <smz-gallery-case label="botão de retorno (callbackLabel)">
        <div class="w-full">
          <smz-data-info message="Nenhum pedido encontrado" [callbackInfo]="apoio" callbackLabel="Novo pedido"></smz-data-info>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="lista de ações, com e sem ícone">
        <div class="w-full">
          <smz-data-info message="Não foi possível carregar os pedidos" [actions]="acoes"></smz-data-info>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="template de ações, botão de retorno e lista de ações juntos">
        <div class="w-full">
          <smz-data-info [image]="ilustracao" message="Esta pasta está vazia" callbackLabel="Novo pedido" [actions]="acoes">
            <ng-template smzTemplate="actions">
              <button smzButton type="button" label="Importar planilha" icon="fa-solid fa-file-import" variant="outlined" severity="secondary"></button>
            </ng-template>
          </smz-data-info>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Foco e hover no botão de retorno" [columns]="3">
      <smz-gallery-case label="hover" force="hover">
        <div class="w-full">
          <smz-data-info message="Nenhum pedido encontrado" callbackLabel="Novo pedido"></smz-data-info>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible">
        <div class="w-full">
          <smz-data-info message="Nenhum pedido encontrado" callbackLabel="Novo pedido"></smz-data-info>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class SmzDataInfoGalleryEntryComponent {
  protected readonly ilustracao = ILUSTRACAO;
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly apoio = 'Ajuste os filtros ou cadastre um <b>novo pedido</b> para começar.';
  protected readonly acoes: Acao[] = [
    { label: 'Tentar novamente', icon: 'fa-solid fa-rotate-right', callback: noop },
    { label: 'Voltar', callback: noop },
  ];
}
