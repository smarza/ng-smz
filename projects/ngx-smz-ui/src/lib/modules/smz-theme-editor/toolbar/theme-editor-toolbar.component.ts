import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Bar between the header and the tabs of the theme editor: mode, density, base scale, preset and preview target.
 * Placeholder: renders nothing until the real bar replaces this file (keep the class name and the selector).
 * State and actions come from inject(SmzThemeEditorService).
 */
@Component({
  selector: 'smz-theme-editor-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: '',
})
export class SmzThemeEditorToolbarComponent {
}
