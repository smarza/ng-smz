import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzThemeEditorPlaceholderComponent } from '../shell/theme-editor-placeholder.component';

/**
 * Tab "contrast" of the theme editor. Placeholder: the real content replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-contrast-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorPlaceholderComponent],
  host: { class: 'contents' },
  template: '<smz-theme-editor-placeholder description="Verificação de contraste WCAG AA dos pares de texto e fundo, nos dois modos." />',
})
export class SmzThemeEditorContrastTabComponent {
}
