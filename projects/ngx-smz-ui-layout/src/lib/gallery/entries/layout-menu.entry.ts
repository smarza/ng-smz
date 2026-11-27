import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_MENU_SHORT, galleryDeepMenu, galleryMenu } from '../layout-gallery.fixtures';

/**
 * Galeria: menu lateral (`app-sidebar` com `app-menu`/`app-menuitem`). O submenu só expande por clique ou
 * pela rota ativa (`expanded` do item é ignorado), então o caso expandido usa um item cujo `routerLink` é a
 * rota da própria galeria. `disabled` não tem estilo próprio e `badge` não é desenhado pelo `app-menuitem`.
 */
@Component({
  selector: 'smz-gallery-layout-menu-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Painel da sidebar (altura da viewport)" [columns]="3">
      <smz-gallery-case label="grupos, separador, rota ativa (Categorias) com submenu expandido, submenu recolhido, item desabilitado">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="full" />
      </smz-gallery-case>
      <smz-gallery-case label="hasClaim negando tudo: itens com claims somem, e o grupo sem filho visível também">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="denied" />
      </smz-gallery-case>
      <smz-gallery-case label="seis níveis de submenu, rota ativa no último">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="deep" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Estados de um item" [columns]="3">
      <smz-gallery-case label="padrão (sem rota ativa, submenu recolhido)">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
      </smz-gallery-case>
      <smz-gallery-case label="hover em item" force="hover" target=".layout-menu ul li:nth-child(1) > a">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
      </smz-gallery-case>
      <smz-gallery-case label="foco em item" force="focus" target=".layout-menu ul li:nth-child(2) > a">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
      </smz-gallery-case>
      <smz-gallery-case label="hover em item com submenu" force="hover" target=".layout-menu ul li:nth-child(3) > a">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no item da rota ativa" force="hover" target=".layout-menu a.active-route">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="36rem" [config]="full" />
      </smz-gallery-case>
      <smz-gallery-case label="foco no item da rota ativa" force="focus" target=".layout-menu a.active-route">
        <smz-gallery-layout-stage piece="sidebar" width="24rem" height="36rem" [config]="full" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LayoutMenuGalleryEntryComponent {
  private readonly path = inject(Router).url.split(/[?#]/)[0];

  protected readonly full: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path) };
  protected readonly denied: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path), hasClaim: (): boolean => false };
  protected readonly deep: SmzLayoutGalleryStageConfig = { sidebar: galleryDeepMenu(this.path) };
  protected readonly short: SmzLayoutGalleryStageConfig = { sidebar: GALLERY_MENU_SHORT };
}
