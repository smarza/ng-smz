import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_FOOTER, GALLERY_TOPBAR, galleryMenu } from '../layout-gallery.fixtures';

interface ShellScene {
  section: string;
  label: string;
  config: SmzLayoutGalleryStageConfig;
}

/**
 * Galeria: `<app-layout>` inteiro (topbar, sidebar, área principal e rodapé) dentro de uma caixa com a
 * altura da viewport. Uma cena por modo/estado de menu, porque cada `<app-layout>` traz um `<router-outlet>`.
 * A área principal fica vazia: o conteúdo do shell vem do `<router-outlet>`, que aqui não tem rota filha.
 * As regras de `max-width: 991px` (menu móvel) dependem da viewport, não da caixa, e não são cobertas.
 */
@Component({
  selector: 'smz-gallery-layout-shell-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section [label]="current.section" [columns]="1">
      <smz-gallery-case [label]="current.label">
        <smz-gallery-layout-stage piece="layout" height="100vh" [config]="current.config" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LayoutShellGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly path = inject(Router).url.split(/[?#]/)[0];
  private readonly base: SmzLayoutGalleryStageConfig = {
    sidebar: galleryMenu(this.path),
    topbar: GALLERY_TOPBAR,
    footer: GALLERY_FOOTER,
    pageTitle: 'Categorias',
  };

  private readonly scenes: Record<string, ShellScene> = {
    default: {
      section: 'Menu estático',
      label: 'menuMode static · sidebar visível',
      config: { ...this.base, layout: { menuMode: 'static' } },
    },
    'static-inactive': {
      section: 'Menu estático recolhido',
      label: 'menuMode static · staticMenuDesktopInactive',
      config: { ...this.base, layout: { menuMode: 'static' }, state: { staticMenuDesktopInactive: true } },
    },
    overlay: {
      section: 'Menu overlay fechado',
      label: 'menuMode overlay',
      config: { ...this.base, layout: { menuMode: 'overlay' } },
    },
    'overlay-active': {
      section: 'Menu overlay aberto',
      label: 'menuMode overlay · overlayMenuActive',
      config: { ...this.base, layout: { menuMode: 'overlay' }, state: { overlayMenuActive: true } },
    },
    'no-sidebar': {
      section: 'Sem sidebar',
      label: 'showSidebar false · topbar sem alternador de menu',
      config: { ...this.base, topbar: { ...GALLERY_TOPBAR, showMenuToggle: false }, layout: { menuMode: 'static', showSidebar: false } },
    },
  };

  // A entrada é recriada a cada troca de cena (o host da galeria recarrega o componente).
  protected readonly current = this.scenes[this.scene()] ?? this.scenes['default'];
}
