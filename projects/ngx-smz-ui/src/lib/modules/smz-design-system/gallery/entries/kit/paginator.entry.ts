import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzPaginatorComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const PAGINA = 'button:not([aria-label]):not([aria-current])';
const PAGINA_ATUAL = 'button[aria-current=page]';
const PROXIMA = 'button[aria-label="Proxima pagina"]';
const ANTERIOR = 'button[aria-label="Pagina anterior"]';

/** Galeria: paginador nas posições, estados dos botões, relatório, linhas por página e, na cena `rpp-open`, o seletor aberto. */
@Component({
  selector: 'smz-gallery-paginator-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzPaginatorComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('rpp-open') {
        <smz-gallery-section label="Linhas por página aberto" [columns]="2">
          <smz-gallery-case label="seletor de linhas por página (10 selecionado)">
            <ui-paginator
              class="w-full"
              data-smz-auto-click
              (click)="clickInner($event, '.smz-paginator-rpp button')"
              [first]="20"
              [rows]="10"
              [totalRecords]="120"
              [rowsPerPageOptions]="opcoes"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Posição" [columns]="3">
          <smz-gallery-case label="primeira página (anterior desabilitado)">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="página do meio">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="última página (próxima desabilitado)">
            <ui-paginator class="w-full" [first]="110" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="segunda página">
            <ui-paginator class="w-full" [first]="10" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="página única (tudo desabilitado)">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="7" />
          </smz-gallery-case>
          <smz-gallery-case label="sem registros">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="0" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Estados dos botões" [columns]="3">
          <smz-gallery-case label="hover na página" force="hover" [target]="pagina">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="hover na página atual" force="hover" [target]="paginaAtual">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="foco na página" force="focus-visible" [target]="pagina">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="foco na página atual" force="focus-visible" [target]="paginaAtual">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="hover na seta" force="hover" [target]="proxima">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="foco na seta" force="focus-visible" [target]="proxima">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="hover na seta desabilitada (primeira página)" force="hover" [target]="anterior">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
          <smz-gallery-case label="hover na seta desabilitada (última página)" force="hover" [target]="proxima">
            <ui-paginator class="w-full" [first]="110" [rows]="10" [totalRecords]="120" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Links de página" [columns]="3">
          <smz-gallery-case label="pageLinkSize 3">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" [pageLinkSize]="3" />
          </smz-gallery-case>
          <smz-gallery-case label="pageLinkSize 7">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" [pageLinkSize]="7" />
          </smz-gallery-case>
          <smz-gallery-case label="menos páginas que links">
            <ui-paginator class="w-full" [first]="10" [rows]="10" [totalRecords]="25" />
          </smz-gallery-case>
          <smz-gallery-case label="sem links de página">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" [showPageLinks]="false" />
          </smz-gallery-case>
          <smz-gallery-case label="sem links · com relatório">
            <ui-paginator class="w-full" [first]="50" [rows]="10" [totalRecords]="120" [showPageLinks]="false" showCurrentPageReport />
          </smz-gallery-case>
          <smz-gallery-case label="números de três dígitos">
            <ui-paginator class="w-full" [first]="1490" [rows]="10" [totalRecords]="2000" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Relatório e linhas por página" [columns]="2">
          <smz-gallery-case label="relatório (modelo padrão)">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" showCurrentPageReport />
          </smz-gallery-case>
          <smz-gallery-case label="relatório (modelo próprio)">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" showCurrentPageReport [currentPageReportTemplate]="relatorio" />
          </smz-gallery-case>
          <smz-gallery-case label="relatório sem registros">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="0" showCurrentPageReport [currentPageReportTemplate]="relatorio" />
          </smz-gallery-case>
          <smz-gallery-case label="linhas por página (fechado)">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
          <smz-gallery-case label="linhas por página · 25">
            <ui-paginator class="w-full" [first]="25" [rows]="25" [totalRecords]="120" [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
          <smz-gallery-case label="linhas por página · hover no seletor" force="hover" target=".smz-paginator-rpp button">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
          <smz-gallery-case label="linhas por página · foco no seletor" force="focus focus-visible" target=".smz-paginator-rpp button">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
          <smz-gallery-case label="relatório e linhas por página">
            <ui-paginator class="w-full" [first]="20" [rows]="10" [totalRecords]="120" showCurrentPageReport [currentPageReportTemplate]="relatorio" [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Largura e visibilidade" [columns]="3">
          <smz-gallery-case label="estreito (quebra de linha)">
            <ui-paginator class="w-48" [first]="20" [rows]="10" [totalRecords]="120" showCurrentPageReport [rowsPerPageOptions]="opcoes" />
          </smz-gallery-case>
          <smz-gallery-case label="alwaysShow desligado, várias páginas">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="120" [alwaysShow]="false" />
          </smz-gallery-case>
          <smz-gallery-case label="alwaysShow desligado, página única (oculto)">
            <ui-paginator class="w-full" [first]="0" [rows]="10" [totalRecords]="7" [alwaysShow]="false" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class PaginatorGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly opcoes: number[] = [10, 25, 50];
  protected readonly relatorio = 'Mostrando {first} a {last} de {totalRecords}';

  protected readonly pagina = PAGINA;
  protected readonly paginaAtual = PAGINA_ATUAL;
  protected readonly proxima = PROXIMA;
  protected readonly anterior = ANTERIOR;

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
