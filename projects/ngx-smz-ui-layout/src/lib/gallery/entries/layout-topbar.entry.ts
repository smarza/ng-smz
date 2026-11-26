import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { Topbar } from '../../layout/component/app.topbar';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_AVATAR, GALLERY_LOGO } from '../layout-gallery.fixtures';

interface TopbarCase {
  label: string;
  config: SmzLayoutGalleryStageConfig;
}

function noop(): void {}

/**
 * Galeria: topbar isolada (`app-topbar`), um caso por combinação do contrato `Topbar`. O título da página e
 * o botão voltar dependem de `PageTitleService` e `NavigationService`; o palco os fixa por `pageTitle` e
 * `canGoBack`. Os menus de perfil (popup) ficam fechados. `showConfigurator` fica de fora: o `AppConfigurator`
 * chama `SmzThemeService.reset()` ao nascer e apagaria as sobrescritas de tema feitas pela galeria.
 */
@Component({
  selector: 'smz-gallery-layout-topbar-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Marca: alternador de menu, logotipo e nome" [columns]="1">
      @for (item of brand; track item.label) {
        <smz-gallery-case [label]="item.label">
          <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Navegação: voltar e título da página" [columns]="1">
      @for (item of navigation; track item.label) {
        <smz-gallery-case [label]="item.label">
          <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Ações à direita" [columns]="1">
      @for (item of actions; track item.label) {
        <smz-gallery-case [label]="item.label">
          <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Estados de uma ação" [columns]="1">
      <smz-gallery-case label="hover no alternador de menu" force="hover" target=".layout-menu-button">
        <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="complete" />
      </smz-gallery-case>
      <smz-gallery-case label="foco visível no alternador de menu" force="focus-visible" target=".layout-menu-button">
        <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="complete" />
      </smz-gallery-case>
      <smz-gallery-case label="hover em ação de menuItems" force="hover" target=".layout-topbar-menu-content .layout-topbar-action">
        <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="complete" />
      </smz-gallery-case>
      <smz-gallery-case label="foco visível no logotipo" force="focus-visible" target=".layout-topbar-logo">
        <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="complete" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LayoutTopbarGalleryEntryComponent {
  private readonly profileItems: SmzUiMenuItem[] = [
    { label: 'Meu perfil', icon: 'fa-solid fa-user' },
    { label: 'Sair', icon: 'fa-solid fa-right-from-bracket' },
  ];

  private readonly menuItems: Topbar['menuItems'] = [
    { icon: 'fa-solid fa-bell', label: 'Notificações', tooltip: 'Notificações', callback: noop },
    { icon: 'fa-solid fa-circle-question', label: 'Ajuda', tooltip: 'Ajuda', callback: noop },
    { icon: 'fa-solid fa-gear', label: 'Preferências', tooltip: 'Preferências', callback: noop },
  ];

  private readonly iconFeature: NonNullable<Topbar['features']>[number] = {
    icon: signal('fa-solid fa-user'),
    label: 'Maria Souza',
    tooltip: 'Maria Souza',
    menuItems: this.profileItems,
  };

  private readonly avatarFeature: NonNullable<Topbar['features']>[number] = {
    avatar: signal(GALLERY_AVATAR),
    placeholder: GALLERY_AVATAR,
    label: 'Maria Souza',
    tooltip: 'Maria Souza',
    menuItems: this.profileItems,
  };

  protected readonly brand: TopbarCase[] = [
    { label: 'alternador de menu, logotipo e nome do app', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, appName: 'Gestão Comercial' } } },
    { label: 'logotipo e nome do app, sem alternador', config: { topbar: { showMenuToggle: false, logoPath: GALLERY_LOGO, appName: 'Gestão Comercial' } } },
    { label: 'só logotipo', config: { topbar: { logoPath: GALLERY_LOGO } } },
    { label: 'só nome do app', config: { topbar: { appName: 'Gestão Comercial' } } },
    { label: 'alternador de menu sem marca', config: { topbar: { showMenuToggle: true } } },
  ];

  protected readonly navigation: TopbarCase[] = [
    { label: 'título da página', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO }, pageTitle: 'Clientes' } },
    { label: 'showBackButton com histórico e título', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showBackButton: true }, pageTitle: 'Clientes', canGoBack: true } },
    { label: 'showBackButton sem histórico (só o separador)', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showBackButton: true } } },
    { label: 'showBackButton com histórico, sem título', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showBackButton: true }, canGoBack: true } },
  ];

  protected readonly actions: TopbarCase[] = [
    { label: 'menuItems (ícone; rótulo só no menu móvel)', config: { topbar: { logoPath: GALLERY_LOGO, menuItems: this.menuItems } } },
    { label: 'showDarkModeToggle', config: { topbar: { logoPath: GALLERY_LOGO, showDarkModeToggle: true } } },
    { label: 'perfil com ícone', config: { topbar: { logoPath: GALLERY_LOGO, features: [this.iconFeature] } } },
    { label: 'perfil com avatar', config: { topbar: { logoPath: GALLERY_LOGO, features: [this.avatarFeature] } } },
    { label: 'dois recursos de perfil (avatar e ícone)', config: { topbar: { logoPath: GALLERY_LOGO, features: [this.avatarFeature, this.iconFeature] } } },
    { label: 'showProfileMenu false (perfil configurado, oculto)', config: { topbar: { logoPath: GALLERY_LOGO, showProfileMenu: false, features: [this.avatarFeature] } } },
  ];

  protected readonly complete: SmzLayoutGalleryStageConfig = {
    topbar: {
      showMenuToggle: true,
      showBackButton: true,
      showDarkModeToggle: true,
      showProfileMenu: true,
      logoPath: GALLERY_LOGO,
      appName: 'Gestão Comercial',
      menuItems: this.menuItems,
      features: [this.avatarFeature],
    },
    pageTitle: 'Clientes',
    canGoBack: true,
  };
}
