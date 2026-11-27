import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_LOGO } from '../layout-gallery.fixtures';

interface FooterCase {
  label: string;
  config: SmzLayoutGalleryStageConfig;
}

/** Galeria: rodapé (`app-footer`), um caso por combinação do contrato `Footer`. O logotipo segue o modo claro/escuro. */
@Component({
  selector: 'smz-gallery-layout-footer-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Rodapé" [columns]="1">
      @for (item of cases; track item.label) {
        <smz-gallery-case [label]="item.label">
          <smz-gallery-layout-stage piece="footer" [config]="item.config" />
        </smz-gallery-case>
      }
    </smz-gallery-section>
  `,
})
export class LayoutFooterGalleryEntryComponent {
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
}
