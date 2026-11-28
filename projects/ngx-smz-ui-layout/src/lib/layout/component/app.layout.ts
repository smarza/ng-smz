import { Component, Renderer2, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { AppTopbar } from './app.topbar';
import { AppSidebar } from './app.sidebar';
import { AppFooter } from './app.footer';
import { LayoutService } from '../service/layout.service';
import { inject } from '@angular/core';
import { SmzToastContainerComponent } from '@ngx-smz/ui-kit';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config/provide';
import { RouteLayoutService } from '../service/route-layout.service';
import { AppAssistance } from './app.assistance';
import { AppLoader } from './app.loader';
import { contentChildren, TemplateRef } from '@angular/core';
import { SmzTemplateDirective, smzFindTemplate } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, AppTopbar, AppSidebar, RouterModule, AppFooter, AppAssistance, AppLoader, SmzToastContainerComponent],
  template: `<div class="layout-wrapper" [ngClass]="containerClass" [style.--smz-layout-sidebar-width]="layoutService.layoutConfig().sidebarWidth" [style.--smz-layout-sidebar-slim-width]="layoutService.layoutConfig().sidebarSlimWidth">
        @if (routeLayout.showTopbar()) {
        <app-topbar [headerExtras]="slot('headerExtras')" [headerExtrasLandscape]="slot('headerExtrasLandscape')" [headerExtrasPortrait]="slot('headerExtrasPortrait')"></app-topbar>
        }
        @if (routeLayout.showSidebar() && layoutService.layoutConfig().showSidebar !== false) {
          <app-sidebar></app-sidebar>
        }
        <div class="layout-main-container">
            <div class="layout-main relative" [ngClass]="routeLayout.layout().contentStyleClass" [style.padding]="routeLayout.layout().contentPadding">
                <router-outlet></router-outlet>
            </div>
            @if (routeLayout.showFooter()) {
            <app-footer [footerExtras]="slot('footerExtras')"></app-footer>
            }
        </div>
        <div class="layout-mask animate-fadein"></div>
        @if (shell.assistance != null && !routeLayout.pending()) {
          <app-assistance></app-assistance>
        }
        @if (shell.toast != null) {
          <ui-toast [position]="shell.toast().position ?? 'bottom-right'"></ui-toast>
        }
        @if (shell.loader != null) {
          <app-loader></app-loader>
        }
    </div> `
})
export class AppLayout implements OnDestroy {
  public overlayMenuOpenSubscription: Subscription;

  public menuOutsideClickListener: (() => void) | null;

  @ViewChild(AppSidebar) public appSidebar!: AppSidebar;

  @ViewChild(AppTopbar) public appTopBar!: AppTopbar;

  /**
   * Templates projetados pelo app em `<app-layout>` com `ng-template[smzTemplate]`: `headerExtras`,
   * `headerExtrasLandscape`, `headerExtrasPortrait` (topbar) e `footerExtras` (rodapé).
   */
  public readonly slotTemplates = contentChildren(SmzTemplateDirective);

  /**
   * Layout da rota ativa (`data.layout`): peças visíveis, espaçamento e classes da área de conteúdo. Até a primeira
   * navegação terminar (`pending`) a casca monta só o `router-outlet`, o loader e o toast: nada de topbar, menu,
   * rodapé, slots ou assistência.
   */
  public readonly routeLayout = inject(RouteLayoutService);

  /** Peças opcionais da casca (`loader`, `toast`, `assistance`); só são montadas quando configuradas. */
  protected readonly shell = inject(SMZ_UI_LAYOUT_CONFIG);

  constructor(
    public layoutService: LayoutService,
    public renderer: Renderer2,
    public router: Router
  ) {
    this.overlayMenuOpenSubscription = this.layoutService.overlayOpen$.subscribe(() => {
      if (!this.menuOutsideClickListener) {
        this.menuOutsideClickListener = this.renderer.listen('document', 'click', (event) => {
          if (this.isOutsideClicked(event)) {
            this.hideMenu();
          }
        });
      }

      if (this.layoutService.layoutState().staticMenuMobileActive) {
        this.blockBodyScroll();
      }
    });

    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.hideMenu();
    });
  }

  /** Template de slot projetado com o nome dado, ou `undefined`. */
  public slot(name: string): TemplateRef<unknown> | undefined {
    return smzFindTemplate(this.slotTemplates(), name);
  }

  public isOutsideClicked(event: MouseEvent): boolean {
    const sidebarEl = document.querySelector('.layout-sidebar');
    const topbarEl = document.querySelector('.layout-menu-button');
    const eventTarget = event.target as Node;

    return !(sidebarEl?.isSameNode(eventTarget) || sidebarEl?.contains(eventTarget) || topbarEl?.isSameNode(eventTarget) || topbarEl?.contains(eventTarget));
  }

  public hideMenu(): void {
    this.layoutService.layoutState.update((prev) => ({ ...prev, overlayMenuActive: false, staticMenuMobileActive: false, menuHoverActive: false }));
    if (this.menuOutsideClickListener) {
      this.menuOutsideClickListener();
      this.menuOutsideClickListener = null;
    }
    this.unblockBodyScroll();
  }

  public blockBodyScroll(): void {
    if (document.body.classList) {
      document.body.classList.add('blocked-scroll');
    }
    else {
      document.body.className += ' blocked-scroll';
    }
  }

  public unblockBodyScroll(): void {
    if (document.body.classList) {
      document.body.classList.remove('blocked-scroll');
    }
    else {
      document.body.className = document.body.className.replace(new RegExp('(^|\\b)' + 'blocked-scroll'.split(' ').join('|') + '(\\b|$)', 'gi'), ' ');
    }
  }

  public get containerClass(): Record<string, boolean> {
    return {
      'layout-overlay': this.layoutService.layoutConfig().menuMode === 'overlay',
      'layout-static': this.layoutService.layoutConfig().menuMode === 'static',
      'layout-horizontal': this.layoutService.layoutConfig().menuMode === 'horizontal',
      'layout-slim': this.layoutService.layoutConfig().menuMode === 'slim',
      'layout-static-inactive': this.layoutService.layoutState().staticMenuDesktopInactive && this.layoutService.layoutConfig().menuMode === 'static',
      'layout-overlay-active': this.layoutService.layoutState().overlayMenuActive,
      'layout-mobile-active': this.layoutService.layoutState().staticMenuMobileActive,
      'layout-sidebar-hidden': this.layoutService.layoutConfig().showSidebar === false || !this.routeLayout.showSidebar(),
      'layout-topbar-hidden': !this.routeLayout.showTopbar(),
      'layout-route-padding': this.routeLayout.layout().contentPadding != null
    };
  }

  public ngOnDestroy(): void {
    if (this.overlayMenuOpenSubscription) {
      this.overlayMenuOpenSubscription.unsubscribe();
    }

    if (this.menuOutsideClickListener) {
      this.menuOutsideClickListener();
    }
  }
}
