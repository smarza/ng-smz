import { Component, HostBinding, Input, OnInit, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../service/layout.service';
import { SmzRippleDirective, SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { MenuFlyoutController, menuDesktopViewport, menuFlyoutLevel } from './menu-flyout';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[app-menuitem]',
  imports: [CommonModule, RouterModule, SmzRippleDirective],
  template: `
        <ng-container>
          @if (root && item.visible !== false) {
            <div class="layout-menuitem-root-text">{{ item.label }}</div>
          }
          @if ((!item.routerLink || item.items) && item.visible !== false) {
            <a [attr.href]="item.url" (click)="itemClick($event)" [ngClass]="item.styleClass" [attr.target]="item.target" tabindex="0" smzRipple>
              <i [ngClass]="item.icon" class="layout-menuitem-icon"></i>
              <span class="layout-menuitem-text">{{ item.label }}</span>
              @if (item.items) {
                <i class="fa-solid fa-fw fa-angle-down layout-submenu-toggler"></i>
              }
            </a>
          }
          @if (item.routerLink && !item.items && item.visible !== false) {
            <a
              (click)="itemClick($event)"
              [ngClass]="item.styleClass"
              [routerLink]="item.routerLink"
              routerLinkActive="active-route"
              [routerLinkActiveOptions]="item.routerLinkActiveOptions || { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' }"
              [fragment]="item.fragment"
              [queryParamsHandling]="item.queryParamsHandling"
              [preserveFragment]="item.preserveFragment"
              [skipLocationChange]="item.skipLocationChange"
              [replaceUrl]="item.replaceUrl"
              [state]="item.state"
              [queryParams]="item.queryParams"
              [attr.target]="item.target"
              tabindex="0"
              smzRipple
              >
              <i [ngClass]="item.icon" class="layout-menuitem-icon"></i>
              <span class="layout-menuitem-text">{{ item.label }}</span>
              @if (item.items) {
                <i class="fa-solid fa-fw fa-angle-down layout-submenu-toggler"></i>
              }
            </a>
          }

          @if (flyout && !root && item.visible !== false) {
            <span class="layout-menuitem-flyout-label">{{ item.label }}</span>
          }

          @if (item.items && item.visible !== false) {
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

  private readonly subscriptions = new Subscription();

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
  }

  public updateActiveStateFromRoute(): void {
    const activeRoute = this.router.isActive((this.item.routerLink as string[])[0], { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' });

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
    if (this.item.items) {
      this.active = !this.active;

      if (this.flyout) {
        this.flyoutOpen = !this.flyoutOpen;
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
