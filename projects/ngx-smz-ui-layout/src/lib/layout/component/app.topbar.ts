import { Component, computed, inject, input, Signal, TemplateRef, Type } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// eslint-disable-next-line import/no-deprecated -- uso interno do atalho depreciado, mantido até a remoção
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '../service/layout.service';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config';
import { ComponentInjectorDirective } from '../../shared/component-injector/directives/component-injector.directive';
import { InjectableComponent } from '../../shared/component-injector/interfaces/injectable';
import { NavigationService } from '../service/navigation.service';
import { PageTitleService } from '../service/page-title.service';
import { SmzButtonComponent, SmzMenuListComponent, SmzStyleClassDirective, SmzTooltipDirective, SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { AppTopbarNotifications, smzTopbarNotificationsAvailable } from './app.topbar-notifications';
import { AppTopbarProfileText, TopbarValue } from './app.topbar-profile';
import { SmzThemeEditorButtonComponent, SmzThemeEditorLauncher } from '@ngx-smz/core';

export type { TopbarValue } from './app.topbar-profile';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterModule, CommonModule, SmzStyleClassDirective, AppConfigurator, ComponentInjectorDirective, SmzTooltipDirective, SmzMenuListComponent, SmzButtonComponent, AppTopbarProfileText, SmzThemeEditorButtonComponent],
  template: `
  @if (data(); as topbar) {
    <div class="layout-topbar" [style.width]="dockedWidth()">
      <div class="layout-topbar-logo-container">
        @if (topbar.showMenuToggle) {
          <button class="layout-menu-button layout-topbar-action" (click)="layoutService.onMenuToggle()">
            <i class="fa-solid fa-bars"></i>
          </button>
        }
        <a class="layout-topbar-logo" routerLink="/">
          @if (topbar.logoPath?.light && !layoutService.isDarkTheme()) {
            <img [src]="topbar.logoPath?.light" [alt]="topbar.logoPath?.light" class="max-h-ui-layout-topbar-brand-logo-max min-h-ui-layout-topbar-brand-logo-min" />
          }
          @if (topbar.logoPath?.dark && layoutService.isDarkTheme()) {
            <img [src]="topbar.logoPath?.dark" [alt]="topbar.logoPath?.dark" class="max-h-ui-layout-topbar-brand-logo-max min-h-ui-layout-topbar-brand-logo-min" />
          }
        </a>
        @if (topbar.appName) {
          <span class="layout-topbar-app-name">{{ topbar.appName }}</span>
        }
      </div>
      <div class="layout-topbar-left-actions">
        @if (separatorVisible()) {
          <span class="topbar-separator"></span>
        }
        @if (topbar.showBackButton && navigationService.canGoBackSignal()) {
          <button class="layout-menu-button layout-topbar-action" (click)="navigationService.goBack()">
            <i class="fa-solid fa-arrow-left"></i>
          </button>
        }
        @if (pageTitleVisible()) {
          <span class="layout-topbar-page-title">
            <span>{{ pageTitleService.title() }}</span>
          </span>
        }
      </div>
      <div class="layout-topbar-right-actions">
        @if (extrasTemplate(); as extras) {
          <div class="layout-topbar-extras" data-smz-part="extras">
            <ng-container [ngTemplateOutlet]="extras"></ng-container>
          </div>
        }
        <!-- Botão do menu móvel das ações (abaixo de 992px): só existe quando há menuItems para mostrar nele. -->
        @if (topbar.menuItems?.length) {
          <button class="layout-topbar-menu-button layout-topbar-action" smzStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true">
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </button>
        }
        <div class="layout-topbar-menu hidden lg:block">
          <div class="layout-topbar-menu-content">
            @for (item of topbar.menuItems; track item) {
              @if (item.component != null) {
                <ng-template [componentInjector]="item.component"></ng-template>
              }
              @else {
              <button type="button" class="layout-topbar-action" (click)="item.callback()" [routerLink]="item.routerLink" [smzTooltip]="item.tooltip">
                <i [ngClass]="item.icon"></i>
                <span>{{ item.label }}</span>
              </button>
            }
          }
        </div>
      </div>
      <div class="layout-config-menu">
        @if (topbar.showDarkModeToggle) {
          <button type="button" class="layout-topbar-action" (click)="toggleDarkMode()" smzTooltip="Dark/Light">
            <i [ngClass]="{ 'fa-solid': true, 'fa-moon': layoutService.isDarkTheme(), 'fa-sun': !layoutService.isDarkTheme() }"></i>
          </button>
        }
        @if (topbar.showThemeEditor) {
          <button smzThemeEditorButton class="layout-topbar-action"></button>
        }
        @if (topbar.showConfigurator) {
          <div class="relative">
            <button class="layout-topbar-action layout-topbar-action-highlight" smzTooltip="Configurações"
              smzStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true">
              <i class="fa-solid fa-palette"></i>
            </button>
            <app-configurator></app-configurator>
          </div>
        }
        @if (topbar.showNotifications === true && notificationsAvailable) {
          <ng-container [ngComponentOutlet]="notificationsComponent"></ng-container>
        }
        @if (topbar.showProfileMenu !== false) {
          @for (feature of topbar.features; track feature) {
            <ui-menu #menu [model]="feature.menuItems" [popup]="true"></ui-menu>
            @if (feature.username != null || feature.profileMessage != null) {
              <button type="button" class="layout-topbar-profile-text" data-smz-part="profile-text" (click)="toggleProfileMenu(menu, $event)">
                <app-topbar-profile-text [message]="feature.profileMessage" [username]="feature.username"></app-topbar-profile-text>
              </button>
            }
            @if (feature.avatar && feature.avatar() != null) {
              <img [src]="feature.avatar()" [alt]="feature.label" class="layout-topbar-action w-ui-layout-topbar-avatar-size h-ui-layout-topbar-avatar-size rounded-ui-layout-topbar-avatar"
                (click)="toggleProfileMenu(menu, $event)" [smzTooltip]="feature.tooltip" (error)="handleMissingImage($event, feature.placeholder)"/>
            }
            @else {
            <button type="button" class="layout-topbar-action layout-topbar-profile-icon" (click)="toggleProfileMenu(menu, $event)" [smzTooltip]="feature.tooltip">
              <i [ngClass]="feature.icon()"></i>
            </button>
          }
          @if (feature.showCaret === true) {
            <i class="fa-solid fa-angle-down layout-topbar-profile-caret" data-smz-part="profile-caret" aria-hidden="true" (click)="toggleProfileMenu(menu, $event)"></i>
          }
        }
        }
    </div>
  </div>
  </div>
  }`
})
export class AppTopbar {
  public data: Signal<Topbar> = inject(SMZ_UI_LAYOUT_CONFIG).topbar;
  public layoutService: LayoutService = inject(LayoutService);
  public navigationService: NavigationService = inject(NavigationService);
  public pageTitleService: PageTitleService = inject(PageTitleService);

  /** Título da página (`data.title` da rota) visível: há título e `showPageTitle` não é `false`. */
  protected readonly pageTitleVisible = computed(() => this.data()?.showPageTitle !== false && this.pageTitleService.hasTitle());
  /** Separador depois da marca: há botão voltar ou título visível depois dele, e `showSeparator` não é `false`. */
  protected readonly separatorVisible = computed(() => {
    const topbar = this.data();

    return topbar?.showSeparator !== false && (topbar?.showBackButton === true || this.pageTitleVisible());
  });

  private readonly themeEditor = inject(SmzThemeEditorLauncher);
  /**
   * Width of the fixed topbar while the theme editor is docked to the side: the viewport minus the panel, so the
   * actions on the right stay reachable. `null` (the width of the style sheet) when the editor is closed.
   */
  protected readonly dockedWidth = computed(() => {
    const inset = this.themeEditor.dockedInset();

    return inset > 0 ? `calc(100% - ${inset}px)` : null;
  });

  /** Conteúdo extra da topbar (`<ng-template smzTemplate="headerExtras">` em `<app-layout>`), nas duas orientações. */
  public readonly headerExtras = input<TemplateRef<unknown> | undefined>(undefined);
  /** Variante do conteúdo extra com a tela em paisagem; tem precedência sobre `headerExtras`. */
  public readonly headerExtrasLandscape = input<TemplateRef<unknown> | undefined>(undefined);
  /** Variante do conteúdo extra com a tela em retrato; tem precedência sobre `headerExtras`. */
  public readonly headerExtrasPortrait = input<TemplateRef<unknown> | undefined>(undefined);

  protected readonly notificationsComponent: Type<unknown> = AppTopbarNotifications;
  protected readonly notificationsAvailable = smzTopbarNotificationsAvailable();

  private readonly portrait = toSignal(
    inject(BreakpointObserver).observe('(orientation: portrait)').pipe(map((state) => state.matches)),
    { initialValue: false },
  );

  protected readonly extrasTemplate = computed(() =>
    (this.portrait() ? this.headerExtrasPortrait() : this.headerExtrasLandscape()) ?? this.headerExtras(),
  );

  public toggleDarkMode(): void {
    this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }

  /**
   * Abre ou fecha o menu de perfil. O popup abre abaixo da topbar, alinhado com o gatilho, como no layout antigo:
   * ancorado só ao gatilho (centralizado na topbar), ele cobria a parte de baixo da barra.
   */
  public toggleProfileMenu(menu: SmzMenuListComponent, event: Event): void {
    if (menu.visible) {
      menu.hide();
      return;
    }
    const topbar = (event.currentTarget as Element | null)?.closest('.layout-topbar');
    if (topbar != null) {
      menu.showBelow(event, topbar);
    }
    else {
      menu.show(event);
    }
  }

  public handleMissingImage(event: Event, placeholder: string): void {
    (event.target as HTMLImageElement).src = placeholder;
  }
}

export interface Topbar
{
  showMenuToggle?: boolean;
  showBackButton?: boolean;
  /**
   * Mostra o título da página (`data.title` da rota ativa, `PageTitleService`) depois da marca. Padrão: `true`.
   * Os layouts antigos (`new-athena`) não mostravam o título: use `false` para reproduzi-los.
   */
  showPageTitle?: boolean;
  /**
   * Mostra o separador vertical depois da marca. Padrão: `true`, e ele só aparece quando há algo depois dele
   * (`showBackButton` ou o título da página visível). Com `false`, o separador some mesmo com o botão voltar ou o título.
   */
  showSeparator?: boolean;
  /**
   * Shows the `<app-configurator>` shortcut (primary colour, surface, menu mode).
   *
   * @deprecated Use the theme editor: `SmzUiBuilder.enableThemeEditor()` and `showThemeEditor`.
   */
  showConfigurator?: boolean;
  showDarkModeToggle?: boolean;
  /**
   * Shows the button that opens the theme editor of the core (controls icon with the DEV badge), before the
   * configurator. Needs the editor turned on in the app (`SmzUiBuilder.enableThemeEditor()` or
   * `provideSmzThemeEditor()`); without it, or in a production build, the button stays hidden.
   */
  showThemeEditor?: boolean;
  /** When false, hides profile/feature menus on the right of the topbar. Defaults to visible when omitted. */
  showProfileMenu?: boolean;
  /**
   * Mostra o sino de notificações do core (`smz-ui-notifications`) antes do perfil. Desligado por padrão.
   * Exige o que o sino exige: `provideSmzUi()` com as notificações configuradas (`rbkUtils.notifications`) e o
   * estado `ui.notifications` registrado. Sem a configuração do core, o sino não é criado.
   */
  showNotifications?: boolean;
  logoPath?: {
    light?: string;
    dark?: string;
  };
  appName?: string;
  features?: {
    icon?: Signal<string>;
    avatar?: Signal<string>;
    placeholder?: string;
    label?: string;
    tooltip?: string;
    menuItems?: SmzUiMenuItem[];
    /**
     * Nome do usuário, mostrado ao lado do avatar ou do ícone (antigo `usernameProperty`). Aceita texto fixo,
     * `Signal` ou `Observable`: a casca não lê o estado de autenticação do app, o app entrega o valor.
     * O avatar segue em `avatar` (antigos `useAvatar` e `avatarProperty`): sem valor, a topbar mostra o ícone.
     *
     * @example
     * ```ts
     * features: [{
     *   icon: signal('fa-solid fa-user'),
     *   profileMessage: 'Olá, ',
     *   username: inject(Store).select(AuthenticationSelectors.username),
     *   menuItems: profileItems,
     * }]
     * ```
     */
    username?: TopbarValue<string>;
    /** Mensagem escrita antes do nome do usuário (antigo `profileMessage`, por exemplo `'Olá, '`). */
    profileMessage?: TopbarValue<string>;
    /**
     * Mostra uma seta (`fa-angle-down`) depois do avatar ou do ícone, indicando o menu, como no `new-athena`.
     * Padrão: `false`. A seta usa a cor do texto do perfil (`layout.topbar.profile.color`) e também abre o menu.
     */
    showCaret?: boolean;
  }[]
  menuItems?: {
    icon?: string;
    label?: string;
    tooltip?: string;
    routerLink?: string;
    callback?: () => void;
    /**
     * Componente injetado no lugar do botão.
     *
     * @example
     * Troca de tenant com o `smz-tenant-switch` do core:
     * ```ts
     * menuItems: [{ component: { component: SmzTenantSwitchComponent, inputs: [], outputs: [] } }]
     * ```
     */
    component?: InjectableComponent<unknown>;
  }[];
}

