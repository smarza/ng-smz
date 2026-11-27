import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SMZ_DEFAULT_THEME, SmzTheme } from '@ngx-smz/ui-kit';
import { SmzThemeEditorPanelComponent } from '../../../../smz-theme-editor/shell/theme-editor-panel.component';
import { SmzThemeEditorService } from '../../../../smz-theme-editor/state/theme-editor.service';
import { SmzThemeEditorTarget } from '../../../../smz-theme-editor/state/theme-editor.state';
import { SMZ_THEME_EDITOR_DRAFT_STORAGE, SMZ_THEME_EDITOR_TARGET } from '../../../../smz-theme-editor/state/theme-editor.tokens';
import { SmzThemeEditorButtonComponent } from '../../../../smz-theme-editor/theme-editor-button.component';
import { SmzThemeEditorLauncher } from '../../../../smz-theme-editor/theme-editor.launcher';
import { SmzThemeEditorConfig } from '../../../../smz-theme-editor/theme-editor.models';
import { SMZ_THEME_EDITOR_CONFIG } from '../../../../smz-theme-editor/theme-editor.options';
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

const GALLERY_CONFIG: SmzThemeEditorConfig = { enabled: true, themeFile: 'src/app/app.theme.ts' };

/** Launcher of the gallery: enabled and closed, and the button does nothing. */
const GALLERY_LAUNCHER: Pick<SmzThemeEditorLauncher, 'enabled' | 'isOpen' | 'toggle'> = {
  enabled: true,
  isOpen: signal(false),
  toggle: () => Promise.resolve(),
};

const SCENE_LABELS: Record<string, string> = {
  default: 'sem alterações',
  draft: 'rascunho com alterações não gravadas, contadores nas abas',
  saved: 'alterações gravadas no arquivo de tema',
  sheet: 'folha inferior (tela estreita)',
};

/**
 * Gallery: shell of the theme editor (`smz-theme-editor`), with the panel in the page flow.
 *
 * The editor here has its own state, on a theme in memory and without storage: nothing it does reaches the theme of
 * the page or `localStorage`. Scenes: `draft` (pending changes), `saved` (changes written to the theme file) and
 * `sheet` (the panel as a bottom sheet). The tabs are the real ones; their content is whatever each tab renders.
 */
@Component({
  selector: 'smz-gallery-smz-theme-editor-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzThemeEditorButtonComponent, SmzThemeEditorPanelComponent],
  providers: [
    { provide: SMZ_THEME_EDITOR_CONFIG, useValue: GALLERY_CONFIG },
    { provide: SMZ_THEME_EDITOR_TARGET, useFactory: memoryTarget },
    { provide: SMZ_THEME_EDITOR_DRAFT_STORAGE, useValue: null },
    { provide: SmzThemeEditorLauncher, useValue: GALLERY_LAUNCHER },
    SmzThemeEditorService,
  ],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Painel" [columns]="1">
      <smz-gallery-case [label]="label()">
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
  `,
})
export class SmzThemeEditorGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly label = computed(() => SCENE_LABELS[this.scene()] ?? this.scene());

  private readonly editor = inject(SmzThemeEditorService);

  constructor() {
    const scene = this.scene();
    if (scene === 'draft') {
      this.editor.setToken('color.primary.default', '{blue.700}', 'light');
      this.editor.setToken('radius.control', '0.25rem');
      this.editor.setDensity('compact');
      this.editor.setTabBadge('contrast', 2);
      this.editor.selectTab('changes');
    }
    else if (scene === 'saved') {
      this.editor.setToken('radius.control', '0.25rem');
      this.editor.markSaved();
    }
  }
}
