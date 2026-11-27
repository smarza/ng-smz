import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Type, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzThemeEditorLauncher } from '@ngx-smz/core';
import { SmzDrawerComponent, SmzSelectButtonComponent, SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config/provide';
import { LayoutService } from '../service/layout.service';

/** Canto da tela em que o botão flutuante da assistência fica. */
export type LayoutAssistanceButtonPosition = 'left-top' | 'left-center' | 'left-bottom' | 'right-top' | 'right-center' | 'right-bottom';

/** Assistência montada pela casca (`configureSmzUILayout().withAssistance(...)`): botão flutuante e painel lateral. */
export interface LayoutAssistance {
  /** Mostra o botão flutuante. Padrão: `true` (a assistência só existe quando configurada). */
  isEnabled?: boolean;
  /** Abre o painel. Padrão: `false`; a casca atualiza o campo quando o painel abre e fecha. */
  isVisible?: boolean;
  /** Posição do botão flutuante. Padrão: `right-bottom`. */
  buttonPosition?: LayoutAssistanceButtonPosition;
  /** Lado em que o painel abre. Padrão: `right`. */
  position?: 'left' | 'right';
  /** Classe do ícone do botão. Padrão: `fa-solid fa-gear`. */
  icon?: string;
  /** Título do painel e rótulo acessível do botão. Padrão: `Assistência`. */
  title?: string;
  /** Mostra no painel os ajustes da casca (modo do menu e tema escuro). Padrão: `true`. */
  showLayoutOptions?: boolean;
  /** Componente do app desenhado no painel, abaixo dos ajustes da casca. */
  component?: Type<unknown>;
}

/**
 * Assistência da casca: botão flutuante que abre um painel lateral (`ui-drawer`) com os ajustes da casca e, se o
 * app informar, um componente próprio.
 */
@Component({
  selector: 'app-assistance',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NgComponentOutlet, SmzDrawerComponent, SmzSelectButtonComponent, SmzToggleSwitchComponent],
  template: `
    @if (enabled()) {
      <button
        type="button"
        class="layout-assistance-button"
        data-smz-part="assistance-button"
        [attr.data-position]="buttonPosition()"
        [style.margin-inline-end.px]="dockedMargin()"
        [attr.aria-label]="title()"
        [attr.aria-expanded]="visible()"
        (click)="setVisible(true)"
      >
        <i [class]="icon()" aria-hidden="true"></i>
      </button>
      <ui-drawer [visible]="visible()" (visibleChange)="setVisible($event)" [position]="position()" [header]="title()">
        @if (visible()) {
          <div class="flex flex-col gap-4 p-4" data-smz-part="assistance-panel">
            @if (showLayoutOptions()) {
              <div class="flex flex-col gap-2">
                <span class="text-ui-md leading-5 text-ui-fg-muted">Modo do menu</span>
                <ui-select-button [ngModel]="menuMode()" (ngModelChange)="onMenuModeChange($event)" [options]="menuModeOptions" [allowEmpty]="false" size="small"></ui-select-button>
              </div>
              <label class="flex items-center justify-between gap-4">
                <span class="text-ui-md leading-5 text-ui-fg-muted">Tema escuro</span>
                <ui-toggle-switch [ngModel]="darkTheme()" (ngModelChange)="onDarkThemeChange($event)"></ui-toggle-switch>
              </label>
            }
            @if (component(); as content) {
              <ng-container [ngComponentOutlet]="content" />
            }
          </div>
        }
      </ui-drawer>
    }
  `,
})
export class AppAssistance {
  protected readonly menuModeOptions = [
    { label: 'Estático', value: 'static' },
    { label: 'Overlay', value: 'overlay' },
  ];

  private readonly layoutService = inject(LayoutService);

  private readonly config = inject(SMZ_UI_LAYOUT_CONFIG).assistance;

  /** Painel aberto pelo botão; vale quando a configuração não é um signal gravável do app. */
  private readonly opened = signal(false);

  protected readonly enabled = computed(() => this.config != null && this.config().isEnabled !== false);

  protected readonly visible = computed(() => this.config?.().isVisible ?? this.opened());

  protected readonly buttonPosition = computed<LayoutAssistanceButtonPosition>(() => this.config?.().buttonPosition ?? 'right-bottom');

  private readonly themeEditor = inject(SmzThemeEditorLauncher);

  /** With the theme editor docked to the side, a button on the right moves out from under the panel. */
  protected readonly dockedMargin = computed(() => {
    const inset = this.themeEditor.dockedInset();

    return inset > 0 && this.buttonPosition().startsWith('right') ? inset : null;
  });

  protected readonly position = computed<'left' | 'right'>(() => (this.config?.().position === 'left' ? 'left' : 'right'));

  protected readonly icon = computed(() => this.config?.().icon ?? 'fa-solid fa-gear');

  protected readonly title = computed(() => this.config?.().title ?? 'Assistência');

  protected readonly showLayoutOptions = computed(() => this.config?.().showLayoutOptions !== false);

  protected readonly component = computed(() => this.config?.().component ?? null);

  protected readonly menuMode = computed(() => this.layoutService.layoutConfig().menuMode);

  protected readonly darkTheme = computed(() => this.layoutService.layoutConfig().darkTheme === true);

  protected setVisible(visible: boolean): void {
    this.opened.set(visible);
    this.config?.update((prev) => (prev.isVisible === visible ? prev : { ...prev, isVisible: visible }));
  }

  protected onMenuModeChange(menuMode: string): void {
    this.layoutService.layoutConfig.update((prev) => ({ ...prev, menuMode }));
  }

  protected onDarkThemeChange(darkTheme: boolean): void {
    this.layoutService.layoutConfig.update((prev) => ({ ...prev, darkTheme }));
  }
}
