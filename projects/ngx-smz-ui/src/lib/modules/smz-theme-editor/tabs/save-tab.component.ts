import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzThemeEditorPlaceholderComponent } from '../shell/theme-editor-placeholder.component';

/**
 * Tab "save" of the theme editor. Placeholder: the real content replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-save-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorPlaceholderComponent],
  host: { class: 'contents' },
  template: '<smz-theme-editor-placeholder description="Rascunho guardado no navegador e gravação no arquivo de tema do projeto." />',
})
export class SmzThemeEditorSaveTabComponent {
}
