import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzLayoutGalleryPiece, SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_ERRORS, GALLERY_ERRORS_FULL } from '../layout-gallery.fixtures';

interface ErrorScene {
  section: string;
  label: string;
  piece: SmzLayoutGalleryPiece;
  config: SmzLayoutGalleryStageConfig;
}

/**
 * Galeria: páginas de erro, acesso restrito e não encontrada. As páginas são `w-screen h-screen`, então cada
 * cena desenha uma delas no tamanho da viewport e reduz à metade dentro da caixa. A imagem de fundo
 * (`backgroundPath`) é um SVG embutido.
 */
@Component({
  selector: 'smz-gallery-layout-errors-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section [label]="current.section" [columns]="1">
      <smz-gallery-case [label]="current.label">
        <smz-gallery-layout-stage width="100vw" height="100vh" [piece]="current.piece" [scale]="0.5" [config]="current.config" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LayoutErrorsGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly scenes: Record<string, ErrorScene> = {
    default: { section: 'Erro', label: 'ErrorPageComponent · um botão danger', piece: 'error', config: { errors: GALLERY_ERRORS } },
    'error-buttons': { section: 'Erro com vários botões', label: 'ErrorPageComponent · todas as severidades de botão', piece: 'error', config: { errors: GALLERY_ERRORS_FULL } },
    access: { section: 'Acesso restrito', label: 'AccessPageComponent', piece: 'access', config: { errors: GALLERY_ERRORS } },
    notfound: { section: 'Não encontrada', label: 'NotfoundPageComponent · sem atalhos', piece: 'notfound', config: { errors: GALLERY_ERRORS } },
    'notfound-links': { section: 'Não encontrada com atalhos', label: 'NotfoundPageComponent · links e dois botões', piece: 'notfound', config: { errors: GALLERY_ERRORS_FULL } },
  };

  // A entrada é recriada a cada troca de cena (o host da galeria recarrega o componente).
  protected readonly current = this.scenes[this.scene()] ?? this.scenes['default'];
}
