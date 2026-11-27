import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzThemeEditorPlaceholderComponent } from '../shell/theme-editor-placeholder.component';

/**
 * Tab "presets" of the theme editor. Placeholder: the real content replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-presets-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorPlaceholderComponent],
  host: { class: 'contents' },
  template: '<smz-theme-editor-placeholder description="Galeria de presets do kit, para trocar o tema de partida." />',
})
export class SmzThemeEditorPresetsTabComponent {
}
