import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { of } from 'rxjs';
import { Topbar } from '../../layout/component/app.topbar';
import { smzTopbarNotificationsAvailable } from '../../layout/component/app.topbar-notifications';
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
 * `canGoBack`. Os menus de perfil (popup) ficam fechados. `showConfigurator` fica na entrada
 * `layout-configurator`, que abre o painel.
 *
 * Cenas: `page-title` (`showPageTitle` e `showSeparator` desligados), `slots` (conteúdo extra por template: `headerExtras` e a variante por orientação; o palco entrega os
 * templates direto à topbar, como `<app-layout>` faz com os que recebe por projeção), `profile` (mensagem e nome do
 * usuário ao lado do perfil, por texto fixo, `Signal` e `Observable`), `profile-caret` (seta depois do perfil com
 * `showCaret`) e `notifications` (sino do core; depende da
 * configuração de notificações e do estado `ui.notifications` do app hospedeiro, que a galeria não fornece: sem a
 * configuração, a cena mostra um aviso no lugar da topbar).
 */
@Component({
  selector: 'smz-gallery-layout-topbar-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('slots') {
        <ng-template #extras>
          <span class="text-ui-md leading-5 text-ui-fg-muted">Unidade</span>
          <span class="rounded-pill border border-ui-line px-3 py-1 text-ui-xs leading-4 text-ui-fg">Matriz · Rio de Janeiro</span>
        </ng-template>
        <ng-template #landscape>
          <span class="rounded-pill border border-ui-line px-3 py-1 text-ui-xs leading-4 text-ui-fg">Paisagem: unidade Matriz · Rio de Janeiro</span>
        </ng-template>
        <ng-template #portrait>
          <span class="rounded-pill border border-ui-line px-3 py-1 text-ui-xs leading-4 text-ui-fg">Retrato: Matriz</span>
        </ng-template>

        <smz-gallery-section label="Conteúdo extra por template" [columns]="1">
          <smz-gallery-case label="headerExtras (o mesmo template nas duas orientações)">
            <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="slotsBrand" [inputs]="{ headerExtras: extras }" />
          </smz-gallery-case>
          <smz-gallery-case label="headerExtras ao lado de menuItems, modo escuro e perfil">
            <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="complete" [inputs]="{ headerExtras: extras }" />
          </smz-gallery-case>
          <smz-gallery-case label="headerExtrasLandscape e headerExtrasPortrait (a tela da galeria está em paisagem)">
            <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="slotsBrand" [inputs]="{ headerExtrasLandscape: landscape, headerExtrasPortrait: portrait }" />
          </smz-gallery-case>
          <smz-gallery-case label="headerExtrasLandscape tem precedência sobre headerExtras">
            <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="slotsBrand" [inputs]="{ headerExtras: extras, headerExtrasLandscape: landscape }" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('profile') {
        <smz-gallery-section label="Perfil: mensagem e nome do usuário" [columns]="1">
          @for (item of profile; track item.label) {
            <smz-gallery-case [label]="item.label">
              <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
            </smz-gallery-case>
          }
          <smz-gallery-case label="foco visível no texto do perfil" force="focus-visible" target=".layout-topbar-profile-text">
            <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="profile[0].config" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('profile-caret') {
        <smz-gallery-section label="Perfil: seta do menu (showCaret)" [columns]="1">
          @for (item of profileCaret; track item.label) {
            <smz-gallery-case [label]="item.label">
              <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
            </smz-gallery-case>
          }
        </smz-gallery-section>
      }
      @case ('page-title') {
        <smz-gallery-section label="Título da página e separador" [columns]="1">
          @for (item of pageTitle; track item.label) {
            <smz-gallery-case [label]="item.label">
              <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="item.config" />
            </smz-gallery-case>
          }
        </smz-gallery-section>
      }
      @case ('notifications') {
        <smz-gallery-section label="Notificações na topbar" [columns]="1">
          <smz-gallery-case label="showNotifications · sino do core antes do perfil">
            @if (notificationsAvailable) {
              <smz-gallery-layout-stage piece="topbar" height="4rem" [config]="notifications" />
            } @else {
              <span class="text-ui-md leading-5 text-ui-fg-muted">Este app não configura as notificações do core; a topbar não cria o sino.</span>
            }
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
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
      }
    }
  `,
})
export class LayoutTopbarGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly notificationsAvailable = smzTopbarNotificationsAvailable();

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

  protected readonly pageTitle: TopbarCase[] = [
    { label: 'showPageTitle false: a rota tem título, a topbar não o mostra (como o new-athena)', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showPageTitle: false }, pageTitle: 'Clientes' } },
    {
      label: 'showPageTitle false com showBackButton: o separador fica antes do botão voltar',
      config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showPageTitle: false, showBackButton: true }, pageTitle: 'Clientes', canGoBack: true },
    },
    { label: 'showSeparator false: título sem o separador', config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showSeparator: false }, pageTitle: 'Clientes' } },
    {
      label: 'showSeparator false com showBackButton e título',
      config: { topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showSeparator: false, showBackButton: true }, pageTitle: 'Clientes', canGoBack: true },
    },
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

  protected readonly slotsBrand: SmzLayoutGalleryStageConfig = {
    topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, appName: 'Gestão Comercial' },
  };

  protected readonly profile: TopbarCase[] = [
    {
      label: 'profileMessage e username (texto fixo) com ícone',
      config: { topbar: { logoPath: GALLERY_LOGO, features: [{ ...this.iconFeature, profileMessage: 'Olá, ', username: 'Maria Souza' }] } },
    },
    {
      label: 'profileMessage e username (Signal) com avatar',
      config: { topbar: { logoPath: GALLERY_LOGO, features: [{ ...this.avatarFeature, profileMessage: signal('Bem-vinda, '), username: signal('Maria Souza') }] } },
    },
    {
      label: 'só username (Observable), sem mensagem',
      config: { topbar: { logoPath: GALLERY_LOGO, features: [{ ...this.avatarFeature, username: of('Maria Souza') }] } },
    },
    {
      label: 'nome longo (cortado com reticências)',
      config: {
        topbar: {
          logoPath: GALLERY_LOGO,
          features: [{ ...this.avatarFeature, profileMessage: 'Olá, ', username: 'Maria Aparecida de Souza Albuquerque Cavalcanti' }],
        },
      },
    },
    {
      label: 'completo: menuItems, modo escuro e perfil com nome',
      config: { ...this.complete, topbar: { ...this.complete.topbar, features: [{ ...this.avatarFeature, profileMessage: 'Olá, ', username: 'Maria Souza' }] } },
    },
  ];

  /** Cena `profile-caret`: a seta depois do perfil, como no `new-athena` (opcional, desligada por padrão). */
  protected readonly profileCaret: TopbarCase[] = [
    { label: 'showCaret com ícone', config: { topbar: { logoPath: GALLERY_LOGO, features: [{ ...this.iconFeature, showCaret: true }] } } },
    {
      label: 'showCaret com avatar, mensagem e nome (seta na cor de layout.topbar.profile.color)',
      config: { topbar: { logoPath: GALLERY_LOGO, features: [{ ...this.avatarFeature, profileMessage: 'Olá, ', username: 'Maria Souza', showCaret: true }] } },
    },
  ];

  protected readonly notifications: SmzLayoutGalleryStageConfig = {
    topbar: { showMenuToggle: true, logoPath: GALLERY_LOGO, showNotifications: true, features: [this.avatarFeature] },
  };
}
