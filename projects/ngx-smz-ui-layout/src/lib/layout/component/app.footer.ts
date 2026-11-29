import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, TemplateRef, WritableSignal } from '@angular/core';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config';

import { LayoutService } from '../service/layout.service';

@Component({
  standalone: true,
  selector: 'app-footer',
  imports: [NgTemplateOutlet],
  template: `
@if (data(); as footer) {
  <div class="flex items-center justify-between px-ui-layout-footer-x py-ui-layout-footer-y gap-4 border-t border-ui-layout-footer bg-ui-layout-footer">
    @if (footer.leftLogoPath?.light && !layoutService.isDarkTheme()) {
      <img [src]="footer.leftLogoPath?.light" [alt]="footer.leftLogoPath?.light" class="max-h-7" />
    }
    @if (footer.leftLogoPath?.dark && layoutService.isDarkTheme()) {
      <img [src]="footer.leftLogoPath?.dark" [alt]="footer.leftLogoPath?.dark" class="max-h-7" />
    }
    @if (footer.leftSideText) {
      <span class="hidden lg:inline font-ui-layout-footer text-ui-layout-footer-size leading-5" data-smz-part="left-text">{{ footer.leftSideText }}</span>
    }
    <div class="flex-1"></div>
    @if (footer.rightSideText) {
      <span class="hidden lg:inline font-ui-layout-footer text-ui-layout-footer-size leading-5" data-smz-part="right-text">{{ footer.rightSideText }}</span>
    }
    @if (footerExtras(); as extras) {
      <div class="flex items-center gap-4" data-smz-part="extras">
        <ng-container [ngTemplateOutlet]="extras"></ng-container>
      </div>
    }
    @if (footer.rightLogoPath?.light && !layoutService.isDarkTheme()) {
      <img [src]="footer.rightLogoPath?.light" [alt]="footer.rightLogoPath?.light" class="max-h-7" />
    }
    @if (footer.rightLogoPath?.dark && layoutService.isDarkTheme()) {
      <img [src]="footer.rightLogoPath?.dark" [alt]="footer.rightLogoPath?.dark" class="max-h-7" />
    }
    @for (image of footer.rightSideImages; track $index) {
      <img [src]="image" alt="" class="hidden lg:block min-w-ui-layout-footer-image-min max-h-7 object-contain" [class]="footer.rightSideImageStyleClass ?? 'max-w-24'" data-smz-part="right-image" />
    }
    @if (footer.version) {
      <span class="font-ui-layout-footer text-ui-layout-footer-size leading-5">{{ footer.version }}</span>
    }
    @if (footer.copyright) {
      <span class="font-ui-layout-footer text-ui-layout-footer-size leading-5">{{ footer.copyright }}</span>
    }
  </div>
}
`
})
export class AppFooter {
  public data: WritableSignal<Footer> = inject(SMZ_UI_LAYOUT_CONFIG).footer;
  public layoutService: LayoutService = inject(LayoutService);

  /** Conteúdo extra do rodapé (`<ng-template smzTemplate="footerExtras">` em `<app-layout>`), depois do texto da direita. */
  public readonly footerExtras = input<TemplateRef<unknown> | undefined>(undefined);
}

export interface Footer {
    leftLogoPath?: {
      light?: string;
      dark?: string;
    };
    rightLogoPath?: {
      light?: string;
      dark?: string;
    };
    version?: string;
    copyright?: string;
    /** Texto livre à esquerda, depois do logotipo. Some em telas estreitas, como nos layouts antigos. */
    leftSideText?: string;
    /** Texto livre à direita, antes do conteúdo extra e das imagens. Some em telas estreitas. */
    rightSideText?: string;
    /** Imagens de marca à direita (URLs), na ordem dada, depois do logotipo da direita. Somem em telas estreitas. */
    rightSideImages?: string[];
    /** Classe aplicada a cada imagem de `rightSideImages`. Padrão: `max-w-24`. */
    rightSideImageStyleClass?: string;
}
