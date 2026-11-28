import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { SMZ_DEFAULT_THEME, SmzCardComponent, SmzTheme } from '@ngx-smz/ui-kit';
import { SmzEndUserThemePanelComponent } from '../../../../smz-theme-editor/end-user/end-user-theme-panel.component';
import { SmzEndUserThemeConfig, SmzEndUserThemePreferences, SmzThemeStore } from '../../../../smz-theme-editor/end-user/end-user-theme.models';
import { SMZ_END_USER_THEME_CONFIG } from '../../../../smz-theme-editor/end-user/end-user-theme.providers';
import { SmzEndUserThemeService } from '../../../../smz-theme-editor/end-user/end-user-theme.service';
import { SmzThemeEditorPickerService } from '../../../../smz-theme-editor/preview/theme-editor-picker.service';
import { SmzThemeEditorPanelComponent } from '../../../../smz-theme-editor/shell/theme-editor-panel.component';
import { SmzThemeEditorService } from '../../../../smz-theme-editor/state/theme-editor.service';
import { SmzThemeEditorTarget } from '../../../../smz-theme-editor/state/theme-editor.state';
import { SMZ_THEME_EDITOR_CLOCK, SMZ_THEME_EDITOR_DRAFT_STORAGE, SMZ_THEME_EDITOR_TARGET } from '../../../../smz-theme-editor/state/theme-editor.tokens';
import { SmzThemeEditorButtonComponent } from '../../../../smz-theme-editor/theme-editor-button.component';
import { SmzThemeEditorLauncher } from '../../../../smz-theme-editor/theme-editor.launcher';
import { SmzThemeEditorConfig } from '../../../../smz-theme-editor/theme-editor.models';
import { SMZ_THEME_EDITOR_CONFIG } from '../../../../smz-theme-editor/theme-editor.options';
import { SmzThemeEditorTokensStore } from '../../../../smz-theme-editor/tokens/tokens-tab.store';
import { SMZ_THEME_EDITOR_FILE_HOST } from '../../../../smz-theme-editor/workflow/theme-editor-workflow.ui';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/** Theme held in memory: the editor of the gallery edits it and the page keeps the theme it has. */
function memoryTarget(): SmzThemeEditorTarget {
  let current: SmzTheme = SMZ_DEFAULT_THEME;

  return {
    theme: () => current,
    setTheme: (theme): void => {
      current = theme;
    },
  };
}

/** Fixed clock, in local time: the first history entry is recorded at 14:30 and each one after it a minute later. */
function fixedClock(): () => Date {
  let minute = 30;

  return (): Date => {
    const now = new Date(2026, 2, 10, 14, minute, 0);
    minute += 1;

    return now;
  };
}

/** Store of the end-user scene: nothing kept, nothing written anywhere. */
const MEMORY_STORE: SmzThemeStore = {
  load: (): Promise<SmzEndUserThemePreferences | null> => Promise.resolve(null),
  save: (): Promise<void> => Promise.resolve(),
  clear: (): Promise<void> => Promise.resolve(),
};

const GALLERY_CONFIG: SmzThemeEditorConfig = { enabled: true, themeFile: 'src/app/app.theme.ts' };

const END_USER_CONFIG: SmzEndUserThemeConfig = {
  enabled: true,
  tokens: ['color.primary.default', 'radius.control', 'mode', 'density', 'scale'],
  store: MEMORY_STORE,
};

/** Launcher of the gallery: enabled and closed, and the button does nothing. */
const GALLERY_LAUNCHER: Pick<SmzThemeEditorLauncher, 'enabled' | 'isOpen' | 'toggle'> = {
  enabled: true,
  isOpen: signal(false),
  toggle: () => Promise.resolve(),
};

interface SceneSetup {
  label: string;
  /** Pseudo-state the capture forces, and the element of the panel that receives it. */
  force?: string;
  target?: string;
}

const SCENES: Record<string, SceneSetup> = {
  default: { label: 'sem alterações' },
  draft: { label: 'rascunho com alterações não gravadas, contadores nas abas' },
  saved: { label: 'alterações gravadas no arquivo de tema' },
  sheet: { label: 'folha inferior (tela estreita)' },
  'tokens-color': { label: 'aba Tokens: controle de cor aberto, token alterado, hover no grupo', force: 'hover', target: '[data-smz-part="token-node"][data-kind="group"] [data-smz-part="token-node-toggle"]' },
  'tokens-search': { label: 'aba Tokens: busca por "paginator", hover na linha', force: 'hover', target: '[data-smz-part="token-row-main"]' },
  'tokens-radius': { label: 'aba Tokens: controle de raio' },
  'tokens-shadow': { label: 'aba Tokens: controle de sombra' },
  'tokens-duration': { label: 'aba Tokens: controle de duração' },
  inspector: { label: 'aba Inspetor: cartão selecionado, hover na linha', force: 'hover', target: '[data-smz-part="inspector-row"]' },
  palette: { label: 'aba Paleta' },
  contrast: { label: 'aba Contraste: pares abaixo de AA' },
  history: { label: 'aba Histórico: um passo desfeito' },
  presets: { label: 'aba Presets' },
  transfer: { label: 'aba Importar e exportar' },
  save: { label: 'aba Salvar: navegador sem acesso a arquivos' },
  'end-user': { label: 'tokens e ajustes liberados pelo app' },
};

/**
 * Gallery: the theme editor (`smz-theme-editor`), with the panel in the page flow.
 *
 * The editor here has its own state, on a theme in memory, without storage and with a fixed clock: nothing it does
 * reaches the theme of the page or `localStorage`. Scenes: the states of the shell (`draft`, `saved`, `sheet`), one
 * per tab and per control of the "Tokens" tab, and `end-user` (the appearance panel of the end user).
 */
@Component({
  selector: 'smz-gallery-smz-theme-editor-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzCardComponent, SmzEndUserThemePanelComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzThemeEditorButtonComponent, SmzThemeEditorPanelComponent],
  providers: [
    { provide: SMZ_THEME_EDITOR_CONFIG, useValue: GALLERY_CONFIG },
    { provide: SMZ_THEME_EDITOR_TARGET, useFactory: memoryTarget },
    { provide: SMZ_THEME_EDITOR_DRAFT_STORAGE, useValue: null },
    { provide: SMZ_THEME_EDITOR_CLOCK, useFactory: fixedClock },
    { provide: SMZ_THEME_EDITOR_FILE_HOST, useValue: {} },
    { provide: SmzThemeEditorLauncher, useValue: GALLERY_LAUNCHER },
    { provide: SMZ_END_USER_THEME_CONFIG, useValue: END_USER_CONFIG },
    SmzThemeEditorService,
    SmzThemeEditorTokensStore,
    SmzThemeEditorPickerService,
    SmzEndUserThemeService,
  ],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'end-user') {
      <smz-gallery-section label="Painel de aparência do usuário final" [columns]="1">
        <smz-gallery-case [label]="setup().label">
          <div class="w-96 max-w-full">
            <smz-end-user-theme-panel closable />
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      @if (scene() === 'inspector') {
        <smz-gallery-section label="Elemento do app" [columns]="1">
          <smz-gallery-case label="cartão selecionado pelo inspetor (contorno)">
            <ui-card #picked class="w-72" header="Pedido 1042" subheader="Aguardando aprovação">Entrega prevista para sexta-feira.</ui-card>
          </smz-gallery-case>
        </smz-gallery-section>
      }

      <smz-gallery-section label="Painel" [columns]="1">
        <smz-gallery-case [label]="setup().label" [force]="setup().force ?? ''" [target]="setup().target ?? ''">
          <smz-theme-editor-panel [layout]="scene() === 'sheet' ? 'sheet' : 'side'" />
        </smz-gallery-case>
      </smz-gallery-section>

      @if (scene() === 'default') {
        <smz-gallery-section label="Botão que abre o editor" [columns]="2">
          <smz-gallery-case label="na topbar ou em headerExtras (selo DEV)">
            <button smzThemeEditorButton class="inline-flex h-control items-center justify-center px-control-x text-ui-fg"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class SmzThemeEditorGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly setup = computed<SceneSetup>(() => SCENES[this.scene()] ?? { label: this.scene() });

  private readonly editor = inject(SmzThemeEditorService);
  private readonly tokens = inject(SmzThemeEditorTokensStore);
  private readonly picker = inject(SmzThemeEditorPickerService);
  private readonly picked = viewChild('picked', { read: ElementRef });

  constructor() {
    this.arrange(this.scene());
    afterNextRender(() => {
      const element = this.picked()?.nativeElement as Element | undefined;
      if (element != null) this.picker.select(element);
    });
  }

  private arrange(scene: string): void {
    const editor = this.editor;
    switch (scene) {
    case 'draft':
      editor.setToken('color.primary.default', '{blue.700}', 'light');
      editor.setToken('radius.control', '0.25rem');
      editor.setToken('button.radius', '{radius.pill}');
      editor.setDensity('compact');
      editor.selectTab('changes');
      break;
    case 'saved':
      editor.setToken('radius.control', '0.25rem');
      editor.markSaved();
      break;
    case 'tokens-color':
      editor.setToken('color.primary.hover', '{blue.800}');
      this.tokens.goToToken('color.primary.default');
      break;
    case 'tokens-search':
      this.tokens.query.set('paginator');
      break;
    case 'tokens-radius':
      this.tokens.goToToken('radius.control');
      break;
    case 'tokens-shadow':
      this.tokens.goToToken('shadow.card');
      break;
    case 'tokens-duration':
      this.tokens.goToToken('duration.default');
      break;
    case 'inspector':
      // The outline of the selected element exists only while the editor is open.
      editor.openPanel('inspector');
      break;
    case 'palette':
      editor.selectTab('palette');
      break;
    case 'contrast':
      editor.setToken('color.primary.contrast', '{blue.500}');
      editor.selectTab('contrast');
      break;
    case 'history':
      editor.setToken('color.primary.default', '{blue.700}', 'light');
      editor.setToken('radius.control', '0.25rem');
      editor.setDensity('compact');
      editor.undo();
      editor.selectTab('history');
      break;
    case 'presets':
      editor.selectTab('presets');
      break;
    case 'transfer':
      editor.setToken('color.primary.default', '{blue.700}', 'light');
      editor.setToken('radius.control', '0.25rem');
      editor.selectTab('transfer');
      break;
    case 'save':
      editor.setToken('color.primary.default', '{blue.700}', 'light');
      editor.setToken('radius.control', '0.25rem');
      editor.selectTab('save');
      break;
    default:
      break;
    }
  }
}
