import { ChangeDetectionStrategy, Component, DestroyRef, Injector, inject } from '@angular/core';
import { Event as RouterEvent, NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ApplicationActions, SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { Store } from '@ngxs/store';
import { LayoutLoaderService } from '../../layout/service/layout-loader.service';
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
 *
 * As cenas `loader*`, `route-*` e `assistance` mostram o que a casca monta por configuração (`withLoader`,
 * `withAssistance`) e o layout por rota. O palco não navega: o `data.layout` da cena entra por `routeLayout`, que o
 * palco impõe com `RouteLayoutService.set()`. A cena `pending-navigation` é a exceção: o palco entrega ao serviço um
 * roteador que ainda não navegou, e a casca fica no estado de espera da primeira navegação.
 *
 * A cena `loader-sources` entrega ao palco um `LayoutLoaderService` com um roteador próprio que ainda não navegou e
 * botões que despacham `StartGlobalLoading` / `StopGlobalLoading` na store do app, chamam `show()` / `hide()` e
 * encerram a primeira navegação (`NavigationEnd`): o loader aparece enquanto qualquer fonte o pede, com o fundo da
 * carga inicial enquanto ela durar e o fundo translúcido depois (`e2e/layout/shell-loader-sources.spec.ts`). A captura
 * mostra a carga inicial. A cena `loader-overlay` mostra o loader de um `show()` depois da carga inicial
 * (`layout.preloader.overlay.background`); nas demais cenas `loader*` o palco prende o loader na carga inicial.
 *
 * As cenas `content` e `preloader` não usam `<app-layout>`: mostram o CSS global da casca que nenhuma peça desenha
 * (`.card` e a tipografia de `_typography.scss`; a tela de pré-carregamento de `_preloading.scss`), dentro de uma
 * caixa com o mesmo atributo do palco. A cena `content-body` acrescenta o que `body` recebe em um app com a casca
 * (`layout.lineHeight`); nas demais o palco herda a altura de linha da página da galeria. A cena `content-root` faz o
 * mesmo com o tamanho de fonte que `html` recebe (`layout.root.fontSize`), na caixa marcada com
 * `data-smz-gallery-layout-root`.
 *
 * A cena `content-max-width` limita a largura do conteúdo pelo token `layout.content.maxWidth` (padrão `none`) em um
 * `div` em volta do palco, como faria o tema; o fundo de `contentStyleClass` mostra a área centralizada. A largura em
 * viewports largas (1959, 1960 e 2560px), com e sem o token, é medida em `e2e/layout/shell-content-max-width.spec.ts`.
 *
 * A cena `dark-initial` passa `darkTheme: true` no valor inicial do signal de `withLayout`: o `LayoutService` aplica o
 * modo escuro ao nascer (classe `app-dark` no `<html>`), então a captura do modo claro também sai escura
 * (`e2e/layout/shell-dark-initial.spec.ts`).
 */
@Component({
  selector: 'smz-gallery-layout-shell-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('content') {
        <smz-gallery-section label="Conteúdo: cartão e tipografia" [columns]="1">
          <smz-gallery-case label=".card com h1 a h6, parágrafo, mark, blockquote e hr">
            <div class="relative max-w-full overflow-hidden border border-ui-line p-8" data-smz-gallery-layout-stage>
              <div class="card">
                <h1>Título de nível 1</h1>
                <h2>Título de nível 2</h2>
                <h3>Título de nível 3</h3>
                <h4>Título de nível 4</h4>
                <h5>Título de nível 5</h5>
                <h6>Título de nível 6</h6>
                <p>Parágrafo do conteúdo, com um <mark>texto marcado</mark> no meio da frase.</p>
                <blockquote>Citação em bloco, com a barra lateral.</blockquote>
                <hr />
                <p>Último parágrafo do cartão.</p>
              </div>
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('content-body') {
        <smz-gallery-section label="Conteúdo com a altura de linha de body" [columns]="1">
          <smz-gallery-case label="texto solto e lista com layout.lineHeight, que body recebe em um app com a casca (p e títulos têm altura própria)">
            <div class="relative max-w-full overflow-hidden border border-ui-line p-8" data-smz-gallery-layout-stage data-smz-gallery-layout-body>
              <div class="card">
                <div>
                  Texto solto do conteúdo, longo o bastante para quebrar em mais de uma linha dentro do cartão e mostrar o espaço
                  entre as linhas que a casca aplica ao texto que não define altura de linha própria, como células, rótulos e itens de lista.
                </div>
                <ul>
                  <li>Item de lista com a altura de linha herdada</li>
                  <li>Outro item de lista</li>
                </ul>
                <div>Último texto solto do cartão.</div>
              </div>
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('content-root') {
        <smz-gallery-section label="Conteúdo com o tamanho de fonte da raiz" [columns]="1">
          <smz-gallery-case label="texto com layout.root.fontSize, que html recebe em um app com a casca (base de todo rem; a galeria não troca a raiz da página, a caixa faz esse papel)">
            <div class="relative max-w-full overflow-hidden border border-ui-line p-8" data-smz-gallery-layout-stage data-smz-gallery-layout-root>
              <div class="card">
                <div>Texto no tamanho da raiz do documento: em um app com a casca, todo rem do app parte deste valor.</div>
                <div>Por padrão ele segue text.md; um app com raiz própria fixa layout.root.fontSize no tema.</div>
              </div>
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('preloader') {
        <smz-gallery-section label="Pré-carregamento" [columns]="1">
          <smz-gallery-case label=".preloader · tela cheia, reduzida à metade (os anéis só aparecem com a animação)">
            <div class="relative max-w-full overflow-hidden border border-ui-line" data-smz-gallery-layout-stage [style.width]="'calc(100vw * 0.5)'" [style.height]="'calc(100vh * 0.5)'">
              <div [style.width]="'100vw'" [style.height]="'100vh'" [style.transform]="'scale(0.5)'" [style.transform-origin]="'top left'">
                <div class="preloader">
                  <div class="preloader-content"></div>
                </div>
              </div>
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('content-max-width') {
        <smz-gallery-section label="Largura máxima do conteúdo pelo tema" [columns]="1">
          <smz-gallery-case label="layout.content.maxWidth 10rem (padrão none: largura inteira) · conteúdo centralizado na área principal · contentStyleClass bg-ui-surface-1 mostra a área">
            <div class="w-full" [style.--smz-layout-content-max-width]="'10rem'">
              <smz-gallery-layout-stage piece="layout" height="100vh" [config]="contentMaxWidthConfig" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('loader-sources') {
        <smz-gallery-section label="Loader da casca: fontes somadas" [columns]="1">
          <smz-gallery-case label="withLoader · carregamento global do core (StartGlobalLoading / StopGlobalLoading) e show() / hide() do app · visível enquanto qualquer fonte pede">
            <div class="flex flex-col gap-4" data-smz-gallery-loader-sources>
              <div class="flex flex-wrap gap-2">
                <button smzButton type="button" label="StartGlobalLoading" data-smz-gallery-loader-action="global-start" (click)="globalLoading(true)"></button>
                <button smzButton type="button" label="StopGlobalLoading" data-smz-gallery-loader-action="global-stop" (click)="globalLoading(false)"></button>
                <button smzButton type="button" variant="outlined" label="show()" data-smz-gallery-loader-action="show" (click)="loaderService.show()"></button>
                <button smzButton type="button" variant="outlined" label="hide()" data-smz-gallery-loader-action="hide" (click)="loaderService.hide()"></button>
                <button smzButton type="button" variant="outlined" label="NavigationEnd" data-smz-gallery-loader-action="navigation-end" (click)="endInitialNavigation()"></button>
              </div>
              <smz-gallery-layout-stage piece="layout" height="100vh" [config]="loaderSourcesConfig" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section [label]="current.section" [columns]="1">
          <smz-gallery-case [label]="current.label">
            <smz-gallery-layout-stage piece="layout" height="100vh" [config]="current.config" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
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
    'menu-horizontal': {
      section: 'Menu horizontal',
      label: 'menuMode horizontal · barra abaixo da topbar, alternador de menu oculto, área principal abaixo da barra',
      config: { ...this.base, layout: { menuMode: 'horizontal' } },
    },
    'menu-slim': {
      section: 'Menu slim',
      label: 'menuMode slim · sidebar só com ícones, alternador de menu oculto, área principal recuada pela largura slim',
      config: { ...this.base, layout: { menuMode: 'slim' } },
    },
    'sidebar-width': {
      section: 'Largura da sidebar pela configuração',
      label: 'menuMode static · sidebarWidth 14rem (sobrescreve o token layout.sidebar.width)',
      config: { ...this.base, layout: { menuMode: 'static', sidebarWidth: '14rem' } },
    },
    loader: {
      section: 'Loader da casca: cube',
      label: 'withLoader · type cube · título e mensagem padrão (os cubos pulsam com a animação)',
      config: { ...this.base, layout: { menuMode: 'static' }, loader: { type: 'cube' } },
    },
    'loader-square': {
      section: 'Loader da casca: square',
      label: 'withLoader · type square · título e mensagem da configuração',
      config: { ...this.base, layout: { menuMode: 'static' }, loader: { type: 'square', title: 'Gestão Comercial', message: 'Carregando os cadastros da sua unidade' } },
    },
    'route-full': {
      section: 'Layout por rota: full',
      label: 'data.layout · mode full · hideFooter · contentPadding 0 · contentStyleClass bg-ui-surface-1',
      config: { ...this.base, layout: { menuMode: 'static' }, routeLayout: { mode: 'full', hideFooter: true, contentPadding: '0', contentStyleClass: 'bg-ui-surface-1' } },
    },
    'route-topbar-only': {
      section: 'Layout por rota: topbar-only',
      label: 'data.layout · mode topbar-only · sem menu e sem rodapé',
      config: { ...this.base, topbar: { ...GALLERY_TOPBAR, showMenuToggle: false }, layout: { menuMode: 'static' }, routeLayout: { mode: 'topbar-only' } },
    },
    'route-menu-only': {
      section: 'Layout por rota: menu-only',
      label: 'data.layout · mode menu-only · sem topbar e sem rodapé',
      config: { ...this.base, layout: { menuMode: 'static' }, routeLayout: { mode: 'menu-only' } },
    },
    'pending-navigation': {
      section: 'Antes da primeira navegação',
      label: 'navegação inicial pendente · withLoader e withAssistance · só o router-outlet e o loader: sem topbar, menu, rodapé, slots nem assistência',
      config: { ...this.base, layout: { menuMode: 'static' }, loader: { type: 'cube' }, assistance: { buttonPosition: 'right-bottom', position: 'right' }, pendingNavigation: true },
    },
    assistance: {
      section: 'Assistência',
      label: 'withAssistance · botão flutuante em right-bottom (o painel abre em um overlay, fora do palco)',
      config: { ...this.base, layout: { menuMode: 'static' }, assistance: { buttonPosition: 'right-bottom', position: 'right' } },
    },
    'loader-overlay': {
      section: 'Loader da casca depois da carga inicial',
      label: 'withLoader · show() do app ou carregamento global · fundo translúcido layout.preloader.overlay.background sobre a página, que segue bloqueada',
      config: { ...this.base, layout: { menuMode: 'static' }, loader: { type: 'cube' }, loaderService: this.scene() === 'loader-overlay' ? this.shownLoader() : undefined },
    },
    'dark-initial': {
      section: 'Modo escuro no valor inicial',
      label: 'withLayout com darkTheme true no valor inicial (como um app que restaura a escolha do storage) · a casca abre escura, também na captura do modo claro',
      config: { ...this.base, layout: { menuMode: 'static', darkTheme: true } },
    },
  };

  // A entrada é recriada a cada troca de cena (o host da galeria recarrega o componente).
  protected readonly current = this.scenes[this.scene()] ?? this.scenes['default'];

  /**
   * Cena `loader-sources`: roteador próprio da cena, que ainda não navegou. O `<app-loader>` liga a carga inicial ao
   * nascer, e o botão `NavigationEnd` a encerra.
   */
  private readonly sceneRouterEvents = new Subject<RouterEvent>();
  private readonly sceneRouter: Pick<Router, 'navigated' | 'events'> = { navigated: false, events: this.sceneRouterEvents.asObservable() };
  private readonly sceneInjector = Injector.create({ parent: inject(Injector), providers: [{ provide: Router, useValue: this.sceneRouter }, LayoutLoaderService] });

  /** Cena `loader-sources`: serviço do loader da cena, sem fonte ligada até o `<app-loader>` iniciar a carga inicial. */
  protected readonly loaderService = this.sceneInjector.get(LayoutLoaderService);

  /** Cena `content-max-width`: o fundo do conteúdo (`contentStyleClass`) deixa ver a largura limitada e centralizada. */
  protected readonly contentMaxWidthConfig: SmzLayoutGalleryStageConfig = {
    ...this.base,
    layout: { menuMode: 'static' },
    routeLayout: { contentStyleClass: 'bg-ui-surface-1' },
  };

  protected readonly loaderSourcesConfig: SmzLayoutGalleryStageConfig = {
    ...this.base,
    layout: { menuMode: 'static' },
    loader: { type: 'cube' },
    loaderService: this.loaderService,
  };

  private readonly store = inject(Store, { optional: true });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.sceneInjector.destroy());
  }

  /** Encerra a primeira navegação do roteador da cena `loader-sources`. */
  protected endInitialNavigation(): void {
    this.sceneRouter.navigated = true;
    this.sceneRouterEvents.next(new NavigationEnd(1, '/', '/'));
  }

  /** Cena `loader-overlay`: serviço com um `show()` do app, depois da carga inicial. */
  private shownLoader(): LayoutLoaderService {
    const loader = new LayoutLoaderService();
    loader.show();

    return loader;
  }

  /** Liga ou desliga o carregamento global do `@ngx-smz/core`, como o interceptor de requisições pendentes faz. */
  protected globalLoading(active: boolean): void {
    this.store?.dispatch(active ? new ApplicationActions.StartGlobalLoading() : new ApplicationActions.StopGlobalLoading());
  }
}
