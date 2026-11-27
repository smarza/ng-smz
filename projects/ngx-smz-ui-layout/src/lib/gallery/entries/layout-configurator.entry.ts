import { ChangeDetectionStrategy, Component, ElementRef, afterEveryRender, inject } from '@angular/core';
import { SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config/provide';
import { LayoutConfig } from '../../layout/service/layout.service';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_LOGO } from '../layout-gallery.fixtures';

interface ConfiguratorCase {
  label: string;
  config: SmzLayoutGalleryStageConfig;
}

/** Classe que mantém o painel fechado; no app, quem a tira é o botão da topbar (`smzStyleClass`). */
const CLOSED_CLASS = 'hidden';

/**
 * Galeria: painel do configurador (`app-configurator`: cor primária, superfície e modo do menu), aberto.
 * Mostra os três tokens do grupo `configurator`: a distância ao topo (`offset`), a sombra do painel (`shadow`) e o
 * peso dos rótulos das seções (`label.fontWeight`).
 *
 * No app o painel nasce fechado (classe `hidden`) e abre pelo botão da topbar. Aqui a entrada tira a classe depois de
 * cada renderização, sem clique, para a captura não depender de animação nem de foco.
 *
 * O painel não aplica escolhas: os palcos ficam dentro de um bloco `inert` (sem clique nem teclado), então o tema do
 * app não muda enquanto a galeria captura as outras cenas. A cor primária e a superfície que o app hospedeiro já
 * escolheu (quando ele usa `configureSmzUILayout()`) são repassadas ao palco: o configurador nasce com a mesma
 * escolha e não desfaz o que o configurador do app escreveu no tema.
 */
@Component({
  selector: 'smz-gallery-layout-configurator-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Painel do configurador aberto" [columns]="2">
      @for (item of panels; track item.label) {
        <smz-gallery-case [label]="item.label">
          <div inert>
            <smz-gallery-layout-stage piece="configurator" width="20rem" height="22rem" [config]="item.config" />
          </div>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Na topbar (showConfigurator)" [columns]="1">
      <smz-gallery-case label="painel aberto abaixo do botão de configurações">
        <div inert>
          <smz-gallery-layout-stage piece="topbar" height="22rem" [config]="topbar" />
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LayoutConfiguratorGalleryEntryComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Escolha de cor do app hospedeiro, quando ele configura o layout; sem ela, o painel não marca paleta nenhuma. */
  private readonly appChoice = this.readAppChoice();

  protected readonly panels: ConfiguratorCase[] = [
    { label: 'menu static', config: { layout: { ...this.appChoice, menuMode: 'static' } } },
    { label: 'menu overlay', config: { layout: { ...this.appChoice, menuMode: 'overlay' } } },
  ];

  protected readonly topbar: SmzLayoutGalleryStageConfig = {
    topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, appName: 'Gestão Comercial', showConfigurator: true, showDarkModeToggle: true },
    layout: { ...this.appChoice },
  };

  constructor() {
    // O palco recria a peça quando o modo claro/escuro muda, e ela volta fechada: reabre a cada renderização.
    afterEveryRender(() => {
      for (const panel of Array.from(this.host.nativeElement.querySelectorAll('app-configurator'))) panel.classList.remove(CLOSED_CLASS);
    });
  }

  private readAppChoice(): Pick<LayoutConfig, 'primary' | 'surface'> {
    const app = inject(SMZ_UI_LAYOUT_CONFIG, { optional: true })?.layout();
    const choice: Pick<LayoutConfig, 'primary' | 'surface'> = {};
    if (app?.primary != null) choice.primary = app.primary;
    if (app?.surface != null) choice.surface = app.surface;

    return choice;
  }
}
