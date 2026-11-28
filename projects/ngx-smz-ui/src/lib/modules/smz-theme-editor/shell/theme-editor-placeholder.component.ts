import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Body of a tab that is not built yet: says what the tab will hold. Used only by the placeholder tabs; a tab that
 * gets its real content stops importing this component.
 */
@Component({
  selector: 'smz-theme-editor-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col gap-1 font-ui', 'data-smz-part': 'placeholder' },
  template: `
    <p class="m-0 text-ui-sm text-ui-fg">Em construção</p>
    <p class="m-0 text-ui-sm text-ui-fg-muted">{{ description() }}</p>
  `,
})
export class SmzThemeEditorPlaceholderComponent {
  public readonly description = input.required<string>();
}
