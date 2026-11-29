import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, DestroyableInjector, Injector, Type, afterRenderEffect, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SmzThemeService, SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { NEVER } from 'rxjs';
import { SmzUILayout, SmzUILayoutConfigType } from '../config/config';
import { SMZ_UI_LAYOUT_CONFIG } from '../config/provide';
import { AccessPageComponent } from '../errors/access';
import { ErrorPageComponent } from '../errors/error';
import { ErrorPagesConfig, ErrorPagesConfigService } from '../errors/errors-pages-service';
import { NotfoundPageComponent } from '../errors/notfound';
// eslint-disable-next-line import/no-deprecated -- uso interno do atalho depreciado, mantido até a remoção
import { AppConfigurator } from '../layout/component/app.configurator';
import { AppFooter, Footer } from '../layout/component/app.footer';
import { AppLayout } from '../layout/component/app.layout';
import { AppSidebar } from '../layout/component/app.sidebar';
import { AppTopbar, Topbar } from '../layout/component/app.topbar';
import { LayoutConfig, LayoutService, LayoutState } from '../layout/service/layout.service';
import { NavigationService } from '../layout/service/navigation.service';
import { PageTitleService } from '../layout/service/page-title.service';
import type { LayoutToast } from '../config/config';
import type { LayoutAssistance } from '../layout/component/app.assistance';
import type { LayoutLoader } from '../layout/component/app.loader';
import { LayoutLoaderService } from '../layout/service/layout-loader.service';
import { LayoutRouteData, RouteLayoutService } from '../layout/service/route-layout.service';

export type SmzLayoutGalleryPiece = 'layout' | 'topbar' | 'sidebar' | 'footer' | 'configurator' | 'error' | 'access' | 'notfound';

/** Configuração de um palco: os mesmos dados que o app entrega em `configureSmzUILayout()`, como valores simples. */
export interface SmzLayoutGalleryStageConfig {
  sidebar?: SmzUiMenuItem[];
  footer?: Footer;
  topbar?: Topbar;
  layout?: LayoutConfig;
  state?: LayoutState;
  hasClaim?: (claims: string[]) => boolean;
  /** Título da página na topbar. No app vem de `data.title` da rota (`PageTitleService`). */
  pageTitle?: string;
  /** Habilita o botão voltar da topbar. No app vem do histórico de navegação (`NavigationService`). */
  canGoBack?: boolean;
  errors?: Partial<ErrorPagesConfig>;
  /** Loader da casca (`withLoader`). No palco ele fica visível o tempo todo; no app, até a primeira navegação terminar. */
  loader?: LayoutLoader;
  /**
   * Serviço do loader que a cena controla (`show()`, `hide()`). Sem ele o palco cria um preso na fase de carga inicial
   * (visível o tempo todo, com o fundo da carga inicial); com ele o loader segue só as fontes que a cena liga (o
   * `<app-loader>` ainda segue o carregamento global).
   */
  loaderService?: LayoutLoaderService;
  /** Toast da casca (`withToast`). */
  toast?: LayoutToast;
  /** Assistência da casca (`withAssistance`). */
  assistance?: LayoutAssistance;
  /** Layout por rota. No app vem de `data.layout` da rota ativa; o palco impõe o valor com `RouteLayoutService.set()`. */
  routeLayout?: LayoutRouteData;
  /**
   * Casca antes da primeira navegação terminar (`RouteLayoutService.pending`). O `RouteLayoutService` do palco lê um
   * roteador que ainda não navegou, e `routeLayout` é ignorado.
   */
  pendingNavigation?: boolean;
}

/** Roteador que nunca navegou, só para o `RouteLayoutService` da cena de navegação pendente. */
const PENDING_ROUTER: Pick<Router, 'navigated' | 'events'> = { navigated: false, events: NEVER };

const PIECES: Record<SmzLayoutGalleryPiece, Type<unknown>> = {
  layout: AppLayout,
  topbar: AppTopbar,
  sidebar: AppSidebar,
  footer: AppFooter,
  configurator: AppConfigurator,
  error: ErrorPageComponent,
  access: AccessPageComponent,
  notfound: NotfoundPageComponent,
};

/**
 * Palco da galeria para as peças do shell: renderiza uma peça dentro de uma caixa com borda, com a
 * configuração do layout fornecida por um injector próprio (o app da galeria não precisa de
 * `configureSmzUILayout()`), de modo que cada caso tem o seu `LayoutService`.
 *
 * A caixa interna tem `transform`, então os filhos com `position: fixed` (topbar, sidebar, máscara) ficam
 * presos nela. Com `scale` diferente de 1, `width` e `height` devem ser em unidades de viewport: a peça é
 * desenhada nesse tamanho e reduzida (páginas de erro, que são `w-screen h-screen`).
 */
@Component({
  selector: 'smz-gallery-layout-stage',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgComponentOutlet],
  host: { class: 'block w-full min-w-0' },
  template: `
    <div class="relative max-w-full overflow-hidden border border-ui-line" data-smz-gallery-layout-stage [style.width]="boxWidth()" [style.height]="boxHeight()">
      <div [style.width]="scaled() ? width() : '100%'" [style.height]="scaled() ? height() : '100%'" [style.transform]="transform()" [style.transform-origin]="'top left'">
        <ng-container [ngComponentOutlet]="component()" [ngComponentOutletInjector]="injector()" [ngComponentOutletInputs]="inputs()" />
      </div>
    </div>
  `,
})
export class SmzLayoutGalleryStageComponent {
  public readonly piece = input.required<SmzLayoutGalleryPiece>();
  public readonly config = input<SmzLayoutGalleryStageConfig>({});
  public readonly width = input('100%');
  public readonly height = input('auto');
  public readonly scale = input(1);
  /** Inputs da peça (por exemplo os templates de slot que `<app-layout>` repassa à topbar e ao rodapé). */
  public readonly inputs = input<Record<string, unknown> | undefined>(undefined);

  protected readonly component = computed(() => PIECES[this.piece()]);
  protected readonly scaled = computed(() => this.scale() !== 1);
  protected readonly boxWidth = computed(() => (this.scaled() ? `calc(${this.width()} * ${this.scale()})` : this.width()));
  protected readonly boxHeight = computed(() => (this.scaled() ? `calc(${this.height()} * ${this.scale()})` : this.height()));
  protected readonly transform = computed(() => (this.scaled() ? `scale(${this.scale()})` : 'translateZ(0)'));
  protected readonly injector = computed(() => this.createInjector(this.config(), this.theme.mode() === 'dark' || this.theme.isDark()));

  private readonly theme = inject(SmzThemeService);
  private readonly parent = inject(Injector);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly created: DestroyableInjector[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.created.forEach((injector) => injector.destroy()));

    // `AppMenuitem` marca o item ativo dentro de um `Promise.then`, sem sinal nem `markForCheck`. Sem zone.js
    // isso não é desenhado; esta volta extra de detecção garante o submenu da rota ativa expandido na captura.
    afterRenderEffect(() => {
      this.injector();
      queueMicrotask(() => this.changeDetector.markForCheck());
    });
  }

  private createInjector(config: SmzLayoutGalleryStageConfig, dark: boolean): DestroyableInjector {
    const feature: SmzUILayoutConfigType = {
      sidebar: signal(config.sidebar ?? []),
      footer: signal(config.footer ?? {}),
      topbar: signal(config.topbar ?? {}),
      // Sem `primary`/`surface`: o configurador não reaplica paleta sobre o tema da galeria.
      layout: signal({ menuMode: 'static', darkTheme: dark, ...config.layout }),
      state: signal({
        staticMenuDesktopInactive: false,
        overlayMenuActive: false,
        configSidebarVisible: false,
        staticMenuMobileActive: false,
        menuHoverActive: false,
        ...config.state,
      }),
      hasClaim: config.hasClaim,
    };
    if (config.loader != null) feature.loader = signal(config.loader);
    if (config.toast != null) feature.toast = signal(config.toast);
    if (config.assistance != null) feature.assistance = signal(config.assistance);
    const pageTitle: Pick<PageTitleService, 'title' | 'hasTitle'> = {
      title: signal(config.pageTitle ?? ''),
      hasTitle: signal(config.pageTitle != null),
    };
    const navigation: Pick<NavigationService, 'canGoBackSignal' | 'goBack'> = {
      canGoBackSignal: (): boolean => config.canGoBack === true,
      goBack: (): void => {},
    };

    const injector = Injector.create({
      parent: this.parent,
      providers: [
        { provide: SMZ_UI_LAYOUT_CONFIG, useValue: feature },
        LayoutService,
        {
          provide: SmzUILayout,
          useFactory: (): SmzUILayout => {
            const layout = new SmzUILayout();
            layout.setConfig(feature);

            return layout;
          },
        },
        { provide: PageTitleService, useValue: pageTitle },
        { provide: NavigationService, useValue: navigation },
        {
          // O palco não navega: o layout "da rota" é imposto, e o `data.layout` da rota da galeria não vaza para a peça.
          provide: RouteLayoutService,
          useFactory: (): RouteLayoutService => {
            if (config.pendingNavigation === true) {
              const pending = Injector.create({ parent: this.parent, providers: [{ provide: Router, useValue: PENDING_ROUTER }, RouteLayoutService] });
              this.created.push(pending);

              return pending.get(RouteLayoutService);
            }
            const routeLayout = new RouteLayoutService();
            routeLayout.set(config.routeLayout ?? {});

            return routeLayout;
          },
        },
        {
          provide: LayoutLoaderService,
          useFactory: (): LayoutLoaderService => {
            if (config.loaderService != null) return config.loaderService;
            // Sem serviço da cena, o loader fica na fase de carga inicial (fundo `layout.preloader.background`): o
            // serviço lê um roteador que nunca navega, e a carga inicial não termina.
            const pending = Injector.create({ parent: this.parent, providers: [{ provide: Router, useValue: PENDING_ROUTER }, LayoutLoaderService] });
            this.created.push(pending);
            const loader = pending.get(LayoutLoaderService);
            if (config.loader != null) loader.startInitial();

            return loader;
          },
        },
        {
          provide: ErrorPagesConfigService,
          useFactory: (): ErrorPagesConfigService => {
            const errors = new ErrorPagesConfigService();
            errors.updateConfig(config.errors ?? {});

            return errors;
          },
        },
      ],
    });
    this.created.push(injector);

    return injector;
  }
}
