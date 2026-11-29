import { Component, ElementRef, HostBinding, Injector, Input, OnInit, OnDestroy, afterNextRender, inject } from '@angular/core';
import { IsActiveMatchOptions, NavigationEnd, Router, RouterModule } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../service/layout.service';
import { SmzRippleDirective, SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { MenuFlyoutController, menuDesktopViewport, menuFlyoutLevel } from './menu-flyout';

const DEFAULT_ACTIVE_OPTIONS: IsActiveMatchOptions = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' };

/** Itens com `queryParams` (parâmetros de matriz): itens da mesma rota com parâmetros diferentes não ficam ativos juntos. */
const MATRIX_ACTIVE_OPTIONS: IsActiveMatchOptions = { ...DEFAULT_ACTIVE_OPTIONS, matrixParams: 'exact' };

export interface MenuItemLink {
  /** Valor do `[routerLink]`. */
  commands: string | readonly unknown[] | null | undefined;
  /** Valor do `[queryParams]`: `undefined` quando os parâmetros do item vão como parâmetros de matriz. */
  queryParams: Record<string, unknown> | undefined;
  /** Opções de rota ativa quando o item não define `routerLinkActiveOptions`. */
  activeOptions: IsActiveMatchOptions;
}

/** Link de um item final: `routerLink` (texto ou lista) mais os `queryParams` como parâmetros de matriz. */
function menuItemLink(item: SmzUiMenuItem): MenuItemLink {
  if (item.queryParams == null || item.routerLink == null) {
    return { commands: item.routerLink as MenuItemLink['commands'], queryParams: (item.queryParams as Record<string, unknown> | null) ?? undefined, activeOptions: DEFAULT_ACTIVE_OPTIONS };
  }
  const link = item.routerLink as string | readonly unknown[];
  const segments: readonly unknown[] = typeof link === 'string' ? [link] : link;

  return { commands: [...segments, item.queryParams as Record<string, unknown>], queryParams: undefined, activeOptions: MATRIX_ACTIVE_OPTIONS };
}

/** Opções de `Router.isActive` a partir do `routerLinkActiveOptions` do item, que aceita também a forma `{ exact }`. */
function routeMatchOptions(options: unknown, fallback: IsActiveMatchOptions): IsActiveMatchOptions | boolean {
  if (options == null) {
    return fallback;
  }
  const exact = (options as { exact?: unknown }).exact;

  return typeof exact === 'boolean' ? exact : options as IsActiveMatchOptions;
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[app-menuitem]',
  imports: [CommonModule, RouterModule, SmzRippleDirective],
  template: `
        <ng-container>
          @if (root && item.visible !== false) {
            <div class="layout-menuitem-root-text">{{ item.label }}</div>
          }
          @if ((!item.routerLink || hasChildren) && item.visible !== false) {
            <a [attr.href]="item.url" (click)="itemClick($event)" [ngClass]="item.styleClass" [attr.target]="item.target" tabindex="0" smzRipple>
              <i [ngClass]="item.icon" class="layout-menuitem-icon"></i>
              <span class="layout-menuitem-text">{{ item.label }}</span>
              @if (hasChildren) {
                <i class="fa-solid fa-fw fa-angle-down layout-submenu-toggler"></i>
              }
            </a>
          }
          @if (item.routerLink && !hasChildren && item.visible !== false) {
            <a
              (click)="itemClick($event)"
              [ngClass]="item.styleClass"
              [routerLink]="link.commands"
              routerLinkActive="active-route"
              [routerLinkActiveOptions]="item.routerLinkActiveOptions || link.activeOptions"
              [fragment]="item.fragment"
              [queryParamsHandling]="item.queryParamsHandling"
              [preserveFragment]="item.preserveFragment"
              [skipLocationChange]="item.skipLocationChange"
              [replaceUrl]="item.replaceUrl"
              [state]="item.state"
              [queryParams]="link.queryParams"
              [attr.target]="item.target"
              tabindex="0"
              smzRipple
              >
              <i [ngClass]="item.icon" class="layout-menuitem-icon"></i>
              <span class="layout-menuitem-text">{{ item.label }}</span>
            </a>
          }

          @if (flyout && !root && item.visible !== false) {
            <span class="layout-menuitem-flyout-label">{{ item.label }}</span>
          }

          @if (hasChildren && item.visible !== false) {
            <ul [@children]="submenuAnimation">
              @for (child of item.items; track child; let i = $index) {
                @if (child.visible !== false) {
                  <li app-menuitem [item]="child" [index]="i" [parentKey]="key" [class]="child['badgeClass']"></li>
                }
              }
            </ul>
          }
        </ng-container>
        `,
  animations: [
    trigger('children', [
      state(
        'collapsed',
        style({
          height: '0'
        })
      ),
      state(
        'expanded',
        style({
          height: '*'
        })
      ),
      transition('collapsed <=> expanded', animate('400ms cubic-bezier(0.86, 0, 0.07, 1)'))
    ])
  ],
  // providers: [LayoutService]
})
export class AppMenuitem implements OnInit, OnDestroy {
  @Input() public item!: SmzUiMenuItem;

  @Input() public index!: number;

  @Input() @HostBinding('class.layout-root-menuitem') public root!: boolean;

  @Input() public parentKey!: string;

  public active = false;

  /** Painel flutuante deste item aberto por clique (menu horizontal e slim). Começa em `item.expanded`. */
  public flyoutOpen = false;

  /** A rota ativa é este item ou um descendente dele. */
  @HostBinding('class.layout-menuitem-route-active') public routeActive = false;

  public menuSourceSubscription: Subscription;

  public menuResetSubscription: Subscription;

  public key = '';

  private readonly flyouts = inject(MenuFlyoutController, { optional: true });

  private readonly desktop = menuDesktopViewport();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly injector = inject(Injector);

  private readonly subscriptions = new Subscription();

  private linkCache: { item: SmzUiMenuItem; routerLink: unknown; queryParams: unknown; link: MenuItemLink } | null = null;

  constructor(
    public router: Router,
    private layoutService: LayoutService
  ) {
    this.menuSourceSubscription = this.layoutService.menuSource$.subscribe((value) => {
      Promise.resolve(null).then(() => {
        if (value.routeEvent) {
          this.active = value.key === this.key || value.key.startsWith(this.key + '-') ? true : false;
          this.routeActive = this.active;
        }
        else {
          if (value.key !== this.key && !value.key.startsWith(this.key + '-')) {
            this.active = false;
            this.flyoutOpen = false;
          }
        }
      });
    });

    this.menuResetSubscription = this.layoutService.resetSource$.subscribe(() => {
      this.active = false;
      this.flyoutOpen = false;
    });

    this.subscriptions.add(this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      // Navegar fecha o painel flutuante, como no menu horizontal dos layouts antigos.
      this.flyoutOpen = false;

      if (this.item.routerLink) {
        this.updateActiveStateFromRoute();
      }
    }));

    if (this.flyouts != null) {
      this.subscriptions.add(this.flyouts.close$.subscribe(() => {
        this.flyoutOpen = false;
      }));
      this.subscriptions.add(this.flyouts.reposition$.subscribe(() => this.positionFlyout()));
    }
  }

  /** Nível do item na árvore: `0` para os grupos da raiz. */
  public get level(): number {
    return this.key.split('-').length - 1;
  }

  /** Os filhos deste item abrem em painel flutuante (grupo da raiz no menu horizontal, item de grupo no slim). */
  public get flyout(): boolean {
    return menuFlyoutLevel(this.layoutService.layoutConfig().menuMode, this.desktop()) === this.level;
  }

  public ngOnInit(): void {
    this.key = this.parentKey ? this.parentKey + '-' + this.index : String(this.index);
    this.flyoutOpen = this.item.expanded === true;

    if (this.item.routerLink) {
      this.updateActiveStateFromRoute();
    }

    if (this.root) {
      // Painel aberto já na criação (`item.expanded`): o `left` depende do grupo desenhado.
      afterNextRender(() => this.positionFlyout(), { injector: this.injector });
    }
  }

  /**
   * Menu horizontal: alinha o painel do grupo da raiz à borda esquerda do grupo, descontada a rolagem da barra. O
   * painel tem como referência a barra (`.layout-sidebar`), fora da área que rola, para não ser cortado por ela
   * (`_menu.scss`); o grupo é medido nessa mesma referência, desfeita a escala de um `transform` (palco da galeria).
   * Nos outros modos o `left` em linha sai.
   */
  public positionFlyout(): void {
    const panel = this.host.nativeElement.querySelector<HTMLElement>(':scope > ul');
    if (panel == null) {
      return;
    }

    const reference = this.host.nativeElement.offsetParent as HTMLElement | null;
    if (!this.root || !this.flyout || reference == null) {
      panel.style.removeProperty('left');
      return;
    }

    // Posição visível do grupo (já descontada a rolagem), com fração de pixel, na escala de layout da referência.
    const box = reference.getBoundingClientRect();
    const scale = reference.offsetWidth > 0 ? box.width / reference.offsetWidth : 1;
    const left = (this.host.nativeElement.getBoundingClientRect().left - box.left) / (scale || 1) - reference.clientLeft;

    panel.style.left = `${left}px`;
  }

  /**
   * O item é um grupo só com filhos de verdade: `items: []` (folha vinda de uma API ou do `MenuHelperService.setMenu`
   * do core) é item final, com `routerLink`.
   */
  public get hasChildren(): boolean {
    return (this.item.items?.length ?? 0) > 0;
  }

  /**
   * Destino do link. Com `queryParams`, os parâmetros vão como parâmetros de matriz do último segmento
   * (`/query;queryType=Query`), como nos layouts do core (`new Navigate([link, item.queryParams])`), e a rota ativa
   * compara esses parâmetros exatamente. Sem `queryParams`, o link é o `routerLink` do item, como antes.
   */
  public get link(): MenuItemLink {
    if (this.linkCache?.item !== this.item || this.linkCache.routerLink !== this.item.routerLink || this.linkCache.queryParams !== this.item.queryParams) {
      this.linkCache = { item: this.item, routerLink: this.item.routerLink, queryParams: this.item.queryParams, link: menuItemLink(this.item) };
    }

    return this.linkCache.link;
  }

  /**
   * Avisa o menu quando a rota ativa é a deste item, com as mesmas opções do `routerLinkActive` do link. O destino é
   * montado a partir dos comandos do link: com `routerLink` em texto (`'/clientes'`), ler `routerLink[0]` dava `'/'`,
   * e o item contava como ativo na home e nunca na própria rota (smarza/ng-smz#101).
   */
  public updateActiveStateFromRoute(): void {
    const commands = this.link.commands;
    const tree = this.router.createUrlTree(typeof commands === 'string' ? [commands] : [...(commands ?? [])]);
    const options = routeMatchOptions(this.item.routerLinkActiveOptions, this.link.activeOptions);
    const activeRoute = typeof options === 'boolean' ? this.router.isActive(tree, options) : this.router.isActive(tree, options);

    if (activeRoute) {
      this.layoutService.onMenuStateChange({ key: this.key, routeEvent: true });
    }
  }

  public itemClick(event: Event): void {
    // avoid processing disabled items
    if (this.item.disabled) {
      event.preventDefault();
      return;
    }

    // execute command
    if (this.item.command) {
      this.item.command({ originalEvent: event, item: this.item });
    }

    // toggle active state
    if (this.hasChildren) {
      this.active = !this.active;

      if (this.flyout) {
        this.flyoutOpen = !this.flyoutOpen;
        this.positionFlyout();
      }
    }
    else if (this.insideFlyout) {
      // Item final dentro de um painel flutuante: a ação fecha os painéis.
      this.flyouts?.closeAll();
    }

    this.layoutService.onMenuStateChange({ key: this.key });
  }

  public get submenuAnimation(): string {
    // Com painel flutuante a lista fica sempre na altura natural: quem a mostra ou esconde é o CSS.
    return this.root || this.flyout ? 'expanded' : this.active ? 'expanded' : 'collapsed';
  }

  @HostBinding('class.active-menuitem')
  public get activeClass(): boolean {
    // No painel flutuante a rota ativa não abre nada sozinha: só o clique (ou `item.expanded`).
    return this.flyout ? this.flyoutOpen : this.active && !this.root;
  }

  private get insideFlyout(): boolean {
    const flyoutLevel = menuFlyoutLevel(this.layoutService.layoutConfig().menuMode, this.desktop());

    return flyoutLevel >= 0 && this.level > flyoutLevel;
  }

  public ngOnDestroy(): void {
    if (this.menuSourceSubscription) {
      this.menuSourceSubscription.unsubscribe();
    }

    if (this.menuResetSubscription) {
      this.menuResetSubscription.unsubscribe();
    }

    this.subscriptions.unsubscribe();
  }
}
