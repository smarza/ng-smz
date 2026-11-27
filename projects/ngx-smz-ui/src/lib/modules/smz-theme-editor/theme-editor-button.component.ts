/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzThemeEditorLauncher } from './theme-editor.launcher';

/**
 * Button that opens and closes the theme editor: the controls icon with the DEV badge.
 *
 * It only adds the icon, the badge and the behaviour: the shape comes from the classes of the place it sits in.
 * `@ngx-smz/layout` renders it with `Topbar.showThemeEditor`. In a legacy layout, or in a header of the app itself,
 * put it in the `headerExtras` template:
 *
 * ```html
 * <ng-template smzTemplate="headerExtras">
 *   <button smzThemeEditorButton class="…classes of the header actions…"></button>
 * </ng-template>
 * ```
 *
 * The button hides itself when the editor is not enabled (production build, or `enableThemeEditor()` not called).
 */
@Component({
  selector: 'button[smzThemeEditorButton]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    type: 'button',
    class: 'relative',
    'data-smz-part': 'theme-editor-button',
    'aria-label': 'Editor de tema (desenvolvimento)',
    title: 'Editor de tema',
    '[class.hidden]': '!launcher.enabled',
    '[attr.aria-pressed]': 'launcher.isOpen()',
    '(click)': 'toggle()',
  },
  template: `
    <i class="fa-solid fa-sliders" aria-hidden="true"></i>
    <small
      data-smz-part="theme-editor-badge"
      aria-hidden="true"
      class="pointer-events-none absolute -right-1 -top-1 leading-none rounded-ui-theme-editor-launcher-badge bg-ui-theme-editor-launcher-badge px-ui-theme-editor-launcher-badge-x font-ui text-ui-theme-editor-launcher-badge-size font-ui-theme-editor-launcher-badge text-ui-theme-editor-launcher-badge"
    >DEV</small>
    <ng-content />
  `,
})
export class SmzThemeEditorButtonComponent {
  protected readonly launcher = inject(SmzThemeEditorLauncher);

  protected toggle(): void {
    void this.launcher.toggle();
  }
}
