import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_AVATAR, GALLERY_BACKGROUND, GALLERY_LOGO } from '../layout-gallery.fixtures';

interface FooterCase {
  label: string;
  config: SmzLayoutGalleryStageConfig;
}

/**
 * Galeria: rodapé (`app-footer`), um caso por combinação do contrato `Footer`. O logotipo segue o modo claro/escuro.
 *
 * Cenas: `texts-and-images` (texto livre dos dois lados e imagens de marca à direita) e `slot` (conteúdo extra por
 * template `footerExtras`; o palco entrega o template direto ao rodapé, como `<app-layout>` faz com o que recebe por
 * projeção) e `background-padding` (fundo e espaçamento do rodapé trocados por tokens e as imagens da direita em um
 * rodapé estreito).
 */
@Component({
  selector: 'smz-gallery-layout-footer-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('texts-and-images') {
        <smz-gallery-section label="Rodapé: texto livre e imagens de marca" [columns]="1">
          @for (item of textsAndImages; track item.label) {
            <smz-gallery-case [label]="item.label">
              <smz-gallery-layout-stage piece="footer" [config]="item.config" />
            </smz-gallery-case>
          }
        </smz-gallery-section>
      }
      @case ('slot') {
        <ng-template #extras>
          <span class="text-ui-md leading-5 text-ui-primary">Política de privacidade</span>
          <span class="rounded-pill border border-ui-line px-3 py-1 text-ui-xs leading-4 text-ui-fg">Ambiente de homologação</span>
        </ng-template>

        <smz-gallery-section label="Rodapé: conteúdo extra por template" [columns]="1">
          <smz-gallery-case label="footerExtras sozinho">
            <smz-gallery-layout-stage piece="footer" [config]="empty" [inputs]="{ footerExtras: extras }" />
          </smz-gallery-case>
          <smz-gallery-case label="footerExtras entre o texto da direita e as imagens, com versão e copyright">
            <smz-gallery-layout-stage piece="footer" [config]="complete" [inputs]="{ footerExtras: extras }" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('background-padding') {
        <smz-gallery-section label="Rodapé: fundo, espaçamento e imagens em pouco espaço" [columns]="1">
          <smz-gallery-case label="layout.footer.background, paddingX e paddingY trocados pelo tema">
            <div [style.--smz-layout-footer-background]="'rgb(var(--smz-color-surface-2))'" [style.--smz-layout-footer-padding-x]="'2rem'" [style.--smz-layout-footer-padding-y]="'0.75rem'">
              <smz-gallery-layout-stage piece="footer" [config]="complete" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="rightSideImages em um rodapé estreito com layout.footer.image.minWidth 0: as imagens encolhem e não passam da borda">
            <div [style.--smz-layout-footer-image-min-width]="'0'">
              <smz-gallery-layout-stage piece="footer" width="28rem" [config]="narrow" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Rodapé" [columns]="1">
          @for (item of cases; track item.label) {
            <smz-gallery-case [label]="item.label">
              <smz-gallery-layout-stage piece="footer" [config]="item.config" />
            </smz-gallery-case>
          }
        </smz-gallery-section>
      }
    }
  `,
})
export class LayoutFooterGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly cases: FooterCase[] = [
    { label: 'vazio (só a linha superior)', config: { footer: {} } },
    { label: 'versão', config: { footer: { version: 'v21.10.0' } } },
    { label: 'copyright', config: { footer: { copyright: '© 2026 Gestão Comercial' } } },
    { label: 'versão e copyright', config: { footer: { version: 'v21.10.0', copyright: '© 2026 Gestão Comercial' } } },
    { label: 'logotipo à esquerda e versão', config: { footer: { leftLogoPath: GALLERY_LOGO, version: 'v21.10.0' } } },
    { label: 'logotipo à direita', config: { footer: { rightLogoPath: GALLERY_LOGO } } },
    {
      label: 'completo: logotipos à esquerda e à direita, versão e copyright',
      config: { footer: { leftLogoPath: GALLERY_LOGO, rightLogoPath: GALLERY_LOGO, version: 'v21.10.0', copyright: '© 2026 Gestão Comercial' } },
    },
  ];

  private readonly images = [GALLERY_LOGO.light, GALLERY_AVATAR, GALLERY_BACKGROUND];

  protected readonly empty: SmzLayoutGalleryStageConfig = { footer: {} };

  protected readonly complete: SmzLayoutGalleryStageConfig = {
    footer: {
      leftLogoPath: GALLERY_LOGO,
      leftSideText: 'Gestão Comercial',
      rightSideText: 'Desenvolvido pela equipe de produto',
      rightSideImages: this.images,
      version: 'v21.10.0',
      copyright: '© 2026 Gestão Comercial',
    },
  };

  protected readonly narrow: SmzLayoutGalleryStageConfig = {
    footer: { leftLogoPath: GALLERY_LOGO, rightSideImages: [...this.images, ...this.images], version: 'v21.10.0' },
  };

  protected readonly textsAndImages: FooterCase[] = [
    { label: 'leftSideText', config: { footer: { leftSideText: 'Gestão Comercial' } } },
    { label: 'rightSideText', config: { footer: { rightSideText: 'Desenvolvido pela equipe de produto' } } },
    { label: 'leftSideText e rightSideText', config: { footer: { leftSideText: 'Gestão Comercial', rightSideText: 'Desenvolvido pela equipe de produto' } } },
    { label: 'logotipo à esquerda seguido de leftSideText', config: { footer: { leftLogoPath: GALLERY_LOGO, leftSideText: 'Gestão Comercial' } } },
    { label: 'rightSideImages (três imagens, classe padrão max-w-24)', config: { footer: { rightSideImages: this.images } } },
    { label: 'rightSideImages com rightSideImageStyleClass (max-w-12)', config: { footer: { rightSideImages: this.images, rightSideImageStyleClass: 'max-w-12' } } },
    { label: 'completo: logotipo, textos, imagens, versão e copyright', config: this.complete },
  ];
}
