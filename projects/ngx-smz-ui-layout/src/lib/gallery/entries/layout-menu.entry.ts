import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SMZ_GALLERY_SCENE, SmzGalleryCaseComponent, SmzGallerySectionComponent } from '@ngx-smz/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { SmzLayoutGalleryStageComponent, SmzLayoutGalleryStageConfig } from '../layout-gallery-stage.component';
import { GALLERY_MENU_SHORT, galleryDeepMenu, galleryMenu } from '../layout-gallery.fixtures';

/**
 * Galeria: menu lateral (`app-sidebar` com `app-menu`/`app-menuitem`). O submenu só expande por clique ou
 * pela rota ativa (`expanded` do item é ignorado), então o caso expandido usa um item cujo `routerLink` é a
 * rota da própria galeria. `disabled` não tem estilo próprio e `badge` não é desenhado pelo `app-menuitem`.
 *
 * Cenas dos outros modos de menu (`menuMode`), todas acima do ponto de quebra do menu (abaixo dele o painel é a
 * gaveta, que depende da viewport e não é coberta): `horizontal`, `horizontal-open` e `horizontal-string-links`
 * (barra abaixo da topbar; a última com `routerLink` em texto), `horizontal-overflow` (oito grupos em uma barra
 * estreita: a barra rola, e o painel aberto sai dela sem corte), `horizontal-open-root` (grupo aberto que não é o da
 * rota ativa, com a cor de grupo aberto), `horizontal-active-indicator` (indicador e fundo do item ativo da raiz,
 * na barra padrão de `4rem`, mais alta que o item; o `div` que troca os tokens precisa de `w-full`, porque o caso é
 * uma linha flex e a barra, fixa no palco, não dá largura ao `div`: sem isso a cena saía vazia, smarza/ng-smz#158),
 * `horizontal-active-indicator-open` (o mesmo traço com o painel do grupo ativo aberto, que começa na base da barra),
 * `slim` e `slim-hover` (só ícones) e `widths` (larguras pela configuração). Nesses modos o painel flutuante abre
 * por clique, por `:hover` (slim) ou já aberto com `expanded` no item, que é como as cenas o mostram.
 *
 * A cena `menu-from-api` mostra a forma dos menus que vêm de uma API: folha com `routerLink` e `items: []`, e
 * `queryParams` enviados como parâmetros de matriz.
 */
@Component({
  selector: 'smz-gallery-layout-menu-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzLayoutGalleryStageComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('horizontal') {
        <smz-gallery-section label="Menu horizontal: barra abaixo da topbar" [columns]="1">
          <smz-gallery-case label="menuMode horizontal · grupos da raiz na barra, o grupo da rota ativa (Cadastros) destacado, painéis fechados">
            <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontal" />
          </smz-gallery-case>
          <smz-gallery-case label="hover em um grupo" force="hover" target=".layout-menu > li:nth-child(1) > a">
            <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontal" />
          </smz-gallery-case>
          <smz-gallery-case label="foco em um grupo" force="focus" target=".layout-menu > li:nth-child(4) > a">
            <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontal" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-string-links') {
        <smz-gallery-section label="Menu horizontal: routerLink em texto" [columns]="1">
          <smz-gallery-case label="routerLink como texto ('/rota') em vez de lista · só o grupo que contém a rota ativa (Cadastros) fica destacado">
            <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontalStringLinks" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-open') {
        <smz-gallery-section label="Menu horizontal: painel de um grupo aberto" [columns]="1">
          <smz-gallery-case label="grupo Cadastros aberto (clique, ou expanded no item) · submenu da rota ativa expandido dentro do painel">
            <smz-gallery-layout-stage piece="sidebar" height="30rem" [config]="horizontalOpen" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-overflow') {
        <smz-gallery-section label="Menu horizontal: grupos que não cabem na barra" [columns]="1">
          <smz-gallery-case label="oito grupos em uma barra estreita · a barra rola na horizontal, sem cortar nem quebrar os grupos">
            <smz-gallery-layout-stage piece="sidebar" width="40rem" height="12rem" [config]="horizontalOverflow" />
          </smz-gallery-case>
          <smz-gallery-case label="painel de um grupo aberto na barra que rola · o painel sai da barra e não é cortado pela rolagem">
            <smz-gallery-layout-stage piece="sidebar" width="40rem" height="20rem" [config]="horizontalOverflowOpen" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-open-root') {
        <smz-gallery-section label="Menu horizontal: grupo aberto fora da rota ativa" [columns]="1">
          <smz-gallery-case label="grupo Início aberto (clique, ou expanded no item) · cor layout.menu.horizontal.item.open.color; Cadastros, da rota ativa, segue destacado">
            <smz-gallery-layout-stage piece="sidebar" height="16rem" [config]="horizontalOpenRoot" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-active-indicator') {
        <smz-gallery-section label="Menu horizontal: indicador e fundo do item ativo" [columns]="1">
          <smz-gallery-case label="layout.menu.horizontal.item.active.indicator.borderWidth 2px (cor padrão: a do item ativo) e item.active.background trocados pelo tema · traço na base da barra">
            <div class="w-full" [style.--smz-layout-menu-horizontal-item-active-indicator-border-width]="'2px'" [style.--smz-layout-menu-horizontal-item-active-background]="'rgb(var(--smz-color-primary) / 0.1)'">
              <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontal" />
            </div>
          </smz-gallery-case>
          <smz-gallery-case label="hover no item ativo · o fundo de hover vence item.active.background" force="hover" target=".layout-menuitem-route-active > a">
            <div class="w-full" [style.--smz-layout-menu-horizontal-item-active-indicator-border-width]="'2px'" [style.--smz-layout-menu-horizontal-item-active-background]="'rgb(var(--smz-color-primary) / 0.1)'">
              <smz-gallery-layout-stage piece="sidebar" height="12rem" [config]="horizontal" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('horizontal-active-indicator-open') {
        <smz-gallery-section label="Menu horizontal: indicador do item ativo com o painel dele aberto" [columns]="1">
          <smz-gallery-case label="grupo Cadastros (rota ativa) aberto, indicator.borderWidth 2px · o painel começa na base da barra e não cobre o traço">
            <div class="w-full" [style.--smz-layout-menu-horizontal-item-active-indicator-border-width]="'2px'">
              <smz-gallery-layout-stage piece="sidebar" height="30rem" [config]="horizontalOpen" />
            </div>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('slim') {
        <smz-gallery-section label="Menu slim: só ícones" [columns]="3">
          <smz-gallery-case label="menuMode slim · grupos sem título, item que contém a rota ativa (Produtos) destacado">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="slim" />
          </smz-gallery-case>
          <smz-gallery-case label="hasClaim negando tudo: itens com claims somem">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="slimDenied" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('slim-hover') {
        <smz-gallery-section label="Menu slim: rótulo e submenu ao lado do item" [columns]="3">
          <smz-gallery-case label="hover em item sem submenu: rótulo ao lado" force="hover" target=".layout-menu > li:nth-child(1) > ul > li:nth-child(1)">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="slimShort" />
          </smz-gallery-case>
          <smz-gallery-case label="hover em item com submenu: rótulo e painel do submenu" force="hover" target=".layout-menu > li:nth-child(1) > ul > li:nth-child(3)">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="slimShort" />
          </smz-gallery-case>
          <smz-gallery-case label="painel fixado (clique, ou expanded no item) com a rota ativa dentro">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="30rem" [config]="slimOpen" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('menu-from-api') {
        <smz-gallery-section label="Menu vindo de API: folhas com items vazio e queryParams" [columns]="1">
          <smz-gallery-case label="routerLink com items: [] é item final (sem seta nem submenu) · queryParams viram parâmetros de matriz (/rota;queryType=A), e o item só fica ativo com os mesmos parâmetros">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="fromApi" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('widths') {
        <smz-gallery-section label="Larguras pela configuração" [columns]="3">
          <smz-gallery-case label="menuMode static · sidebarWidth 14rem">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="narrow" />
          </smz-gallery-case>
          <smz-gallery-case label="menuMode slim · sidebarSlimWidth 4.5rem">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="slimNarrow" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Painel da sidebar (altura da viewport)" [columns]="3">
          <smz-gallery-case label="grupos, separador, rota ativa (Categorias) com submenu expandido, submenu recolhido, item desabilitado">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="full" />
          </smz-gallery-case>
          <smz-gallery-case label="hasClaim negando tudo: itens com claims somem, e o grupo sem filho visível também">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="denied" />
          </smz-gallery-case>
          <smz-gallery-case label="seis níveis de submenu, rota ativa no último">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="100vh" [config]="deep" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Estados de um item" [columns]="3">
          <smz-gallery-case label="padrão (sem rota ativa, submenu recolhido)">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
          </smz-gallery-case>
          <smz-gallery-case label="hover em item" force="hover" target=".layout-menu ul li:nth-child(1) > a">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
          </smz-gallery-case>
          <smz-gallery-case label="foco em item" force="focus" target=".layout-menu ul li:nth-child(2) > a">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
          </smz-gallery-case>
          <smz-gallery-case label="hover em item com submenu" force="hover" target=".layout-menu ul li:nth-child(3) > a">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="22rem" [config]="short" />
          </smz-gallery-case>
          <smz-gallery-case label="hover no item da rota ativa" force="hover" target=".layout-menu a.active-route">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="36rem" [config]="full" />
          </smz-gallery-case>
          <smz-gallery-case label="foco no item da rota ativa" force="focus" target=".layout-menu a.active-route">
            <smz-gallery-layout-stage piece="sidebar" width="24rem" height="36rem" [config]="full" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class LayoutMenuGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly path = inject(Router).url.split(/[?#]/)[0];

  protected readonly full: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path) };
  protected readonly denied: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path), hasClaim: (): boolean => false };
  protected readonly deep: SmzLayoutGalleryStageConfig = { sidebar: galleryDeepMenu(this.path) };
  protected readonly short: SmzLayoutGalleryStageConfig = { sidebar: GALLERY_MENU_SHORT };

  protected readonly horizontal: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path), layout: { menuMode: 'horizontal' } };
  protected readonly horizontalStringLinks: SmzLayoutGalleryStageConfig = { sidebar: this.menuWithStringLinks(), layout: { menuMode: 'horizontal' } };
  protected readonly horizontalOpen: SmzLayoutGalleryStageConfig = { sidebar: this.menuWithOpenGroup(), layout: { menuMode: 'horizontal' } };
  protected readonly horizontalOverflow: SmzLayoutGalleryStageConfig = { sidebar: this.menuWithManyGroups(), layout: { menuMode: 'horizontal' } };
  protected readonly horizontalOverflowOpen: SmzLayoutGalleryStageConfig = { sidebar: this.menuWithManyGroups('Vendas'), layout: { menuMode: 'horizontal' } };
  protected readonly horizontalOpenRoot: SmzLayoutGalleryStageConfig = {
    sidebar: galleryMenu(this.path).map((group) => (group.label === 'Início' ? { ...group, expanded: true } : group)),
    layout: { menuMode: 'horizontal' },
  };
  protected readonly slim: SmzLayoutGalleryStageConfig = { sidebar: galleryMenu(this.path), layout: { menuMode: 'slim' } };
  protected readonly slimDenied: SmzLayoutGalleryStageConfig = { ...this.slim, hasClaim: (): boolean => false };
  protected readonly slimShort: SmzLayoutGalleryStageConfig = { sidebar: GALLERY_MENU_SHORT, layout: { menuMode: 'slim' } };
  protected readonly slimOpen: SmzLayoutGalleryStageConfig = { sidebar: this.menuWithOpenItem(), layout: { menuMode: 'slim' } };
  protected readonly narrow: SmzLayoutGalleryStageConfig = { sidebar: GALLERY_MENU_SHORT, layout: { menuMode: 'static', sidebarWidth: '14rem' } };
  protected readonly fromApi: SmzLayoutGalleryStageConfig = { sidebar: this.menuFromApi() };
  protected readonly slimNarrow: SmzLayoutGalleryStageConfig = { sidebar: GALLERY_MENU_SHORT, layout: { menuMode: 'slim', sidebarSlimWidth: '4.5rem' } };

  /**
   * Forma dos menus que vêm de uma API ou do `MenuHelperService.setMenu` do core: folhas com `items: []`, e itens da
   * mesma rota com `queryParams` diferentes (parâmetros de matriz, como nos layouts do core).
   */
  private menuFromApi(): SmzUiMenuItem[] {
    const path = this.path.split(';')[0];

    return [
      {
        label: 'Consultas',
        items: [
          { label: 'Categorias', icon: 'fa-solid fa-fw fa-tags', routerLink: [path], items: [] },
          { label: 'Consulta A', icon: 'fa-solid fa-fw fa-magnifying-glass', routerLink: [path], queryParams: { queryType: 'A' }, items: [] },
          { label: 'Consulta B (Piping)', icon: 'fa-solid fa-fw fa-magnifying-glass', routerLink: path, queryParams: { queryType: 'B', group: 'Piping' }, items: [] },
        ],
      },
    ];
  }

  /**
   * Menu com `routerLink` em texto (`'/clientes'`), forma aceita pelo `[routerLink]` e comum nos apps: a rota ativa
   * (a da galeria) está em "Cadastros", e os outros grupos apontam para rotas que não são a atual.
   */
  private menuWithStringLinks(): SmzUiMenuItem[] {
    return [
      {
        label: 'Início',
        icon: 'fa-solid fa-fw fa-house',
        items: [
          { label: 'Painel', icon: 'fa-solid fa-fw fa-gauge', routerLink: '/painel' },
          { label: 'Agenda', icon: 'fa-solid fa-fw fa-calendar', routerLink: '/agenda' },
        ],
      },
      {
        label: 'Cadastros',
        icon: 'fa-solid fa-fw fa-folder',
        items: [
          { label: 'Clientes', icon: 'fa-solid fa-fw fa-users', routerLink: '/clientes' },
          { label: 'Categorias', icon: 'fa-solid fa-fw fa-tags', routerLink: this.path },
        ],
      },
      {
        label: 'Relatórios',
        icon: 'fa-solid fa-fw fa-chart-line',
        items: [{ label: 'Vendas', icon: 'fa-solid fa-fw fa-chart-column', routerLink: '/relatorios/vendas' }],
      },
    ];
  }

  /**
   * Oito grupos da raiz, como no app do `new-athena` que migrou (smarza/ng-smz#101): na barra estreita da cena eles
   * não cabem. `open` abre o painel do grupo com esse rótulo.
   */
  private menuWithManyGroups(open?: string): SmzUiMenuItem[] {
    const groups: [string, string][] = [
      ['Início', 'fa-house'], ['Cadastros', 'fa-folder'], ['Vendas', 'fa-cart-shopping'], ['Compras', 'fa-truck'],
      ['Estoque', 'fa-boxes-stacked'], ['Financeiro', 'fa-coins'], ['Relatórios', 'fa-chart-line'], ['Administração', 'fa-user-gear'],
    ];

    return groups.map(([label, icon]) => ({
      label,
      icon: `fa-solid fa-fw ${icon}`,
      expanded: label === open,
      items: [
        { label: `Painel de ${label}`, icon: 'fa-solid fa-fw fa-gauge', command: (): void => {} },
        { label: `Consultas de ${label}`, icon: 'fa-solid fa-fw fa-magnifying-glass', command: (): void => {} },
      ],
    }));
  }

  /** Menu completo com o grupo "Cadastros" (o da rota ativa) aberto: no menu horizontal, o painel dele. */
  private menuWithOpenGroup(): SmzUiMenuItem[] {
    return galleryMenu(this.path).map((group) => (group.label === 'Cadastros' ? { ...group, expanded: true } : group));
  }

  /** Só o grupo "Cadastros", com o item "Produtos" (o da rota ativa) aberto: no menu slim, o painel dele. */
  private menuWithOpenItem(): SmzUiMenuItem[] {
    return galleryMenu(this.path)
      .filter((group) => group.label === 'Cadastros')
      .map((group) => ({ ...group, items: group.items?.map((item) => (item.label === 'Produtos' ? { ...item, expanded: true } : item)) }));
  }
}
