import { Injectable, signal, WritableSignal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Footer } from '../layout/component/app.footer';
import { Topbar } from '../layout/component/app.topbar';
import { LayoutConfig, LayoutState } from '../layout/service/layout.service';

export interface SmzUILayoutConfigType {
  sidebar: WritableSignal<MenuItem[]>;
  footer: WritableSignal<Footer>;
  topbar: WritableSignal<Topbar>;
  layout: WritableSignal<LayoutConfig>;
  state: WritableSignal<LayoutState>;
  hasClaim?: (claims: string[]) => boolean;
}

@Injectable({ providedIn: 'root' })
export class SmzUILayout {
  public hasClaim?: (claims: string[]) => boolean;
  public sidebar: WritableSignal<MenuItem[]> = signal<MenuItem[]>([]);
  public footer = signal<Footer>({});
  public topbar = signal<Topbar>({
    showMenuToggle: true,
    showBackButton: true,
  });
  public layout = signal<LayoutConfig>({
    preset: 'Aura',
    primary: 'orange',
    surface: null,
    darkTheme: false,
    menuMode: 'static'
  });
  public state = signal<LayoutState>({
    staticMenuDesktopInactive: false,
    overlayMenuActive: false,
    configSidebarVisible: false,
    staticMenuMobileActive: false,
    menuHoverActive: false
  });
  public setConfig(config: SmzUILayoutConfigType): void {
    const { sidebar, footer, topbar, hasClaim } = config || {};

    if (sidebar) {
      this.sidebar = sidebar;
    }

    if (footer) {
      this.footer = footer;
    }

    if (topbar) {
      this.topbar = topbar;
    }

    if (hasClaim) {
      this.hasClaim = hasClaim;
    }
  }
}