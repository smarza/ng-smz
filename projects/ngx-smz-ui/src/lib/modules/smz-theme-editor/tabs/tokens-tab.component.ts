import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzThemeEditorPlaceholderComponent } from '../shell/theme-editor-placeholder.component';

/**
 * Tab "tokens" of the theme editor. Placeholder: the real content replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-tokens-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorPlaceholderComponent],
  host: { class: 'contents' },
  template: '<smz-theme-editor-placeholder description="Árvore de tokens em três camadas (primitivos, semânticos e componentes), busca e controles por tipo de token." />',
})
export class SmzThemeEditorTokensTabComponent {
}
