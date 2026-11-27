import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzThemeEditorPlaceholderComponent } from '../shell/theme-editor-placeholder.component';

/**
 * Tab "history" of the theme editor. Placeholder: the real content replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-history-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorPlaceholderComponent],
  host: { class: 'contents' },
  template: '<smz-theme-editor-placeholder description="Histórico de edições da sessão, com retorno a qualquer ponto." />',
})
export class SmzThemeEditorHistoryTabComponent {
}
