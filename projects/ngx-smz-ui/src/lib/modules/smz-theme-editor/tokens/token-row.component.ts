/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, ElementRef, afterRenderEffect, computed, inject, input, untracked } from '@angular/core';
import { SmzButtonComponent, SmzCatalogToken, SmzTagComponent, SmzThemeService, SmzTokenType, SmzTooltipDirective } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorTokenEditorComponent } from './token-editor.component';
import { SMZ_TOKEN_SEARCH_REASON_LABELS, SmzTokenSearchReason, smzHighlightToken } from './token-search';
import { smzTokenTreeState } from './token-tree';
import { smzCssColor } from './token-values';
import { SmzThemeEditorTokensStore } from './tokens-tab.store';

/** Glyph shown in place of the colour swatch for the other token types. */
const TYPE_GLYPH: Record<SmzTokenType, string> = {
  color: '',
  dimension: '↔',
  number: '#',
  shadow: '▣',
  duration: '◷',
  fontFamily: 'Aa',
  fontWeight: 'B',
  string: 'T',
};

/**
 * One token of the tree or of the search results: preview of the value, name, raw value, changed marker and reset.
 * A click opens the control of the token right under the row.
 */
@Component({
  selector: 'smz-theme-editor-token-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzTagComponent, SmzTooltipDirective, SmzThemeEditorTokenEditorComponent],
  host: { class: 'block' },
  template: `
    <div data-smz-part="token-row" [attr.data-token]="token().path" [attr.data-state]="selected() ? 'selected' : null" [class]="rowClass()">
      <button
        type="button"
        data-smz-part="token-row-main"
        class="flex min-w-0 flex-1 cursor-pointer items-center gap-2 border-0 bg-transparent p-1 text-left font-ui text-ui-fg rounded-ui-theme-editor-tree-node hover:bg-ui-theme-editor-tree-row-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ui-focus"
        [attr.aria-expanded]="selected()"
        (click)="store.select(token().path)"
      >
        <span data-smz-part="token-swatch" aria-hidden="true" class="relative inline-grid flex-none place-items-center overflow-hidden border font-ui-mono text-ui-xs text-ui-fg-muted size-ui-theme-editor-swatch-size rounded-ui-theme-editor-swatch border-ui-theme-editor-swatch">
          @if (token().$type === 'color') {
            <span class="absolute inset-0" [style.background]="swatch()"></span>
          }
          @else {
            {{ glyph() }}
          }
        </span>
        <span data-smz-part="token-name" class="min-w-0 break-all font-ui-mono text-ui-xs">
          @for (part of nameParts(); track $index) {
            @if (part.hit) {
              <mark class="text-inherit bg-ui-theme-editor-search-mark rounded-ui-theme-editor-search-mark">{{ part.text }}</mark>
            }
            @else {
              <span>{{ part.text }}</span>
            }
          }
        </span>
        @if (state(); as stateName) {
          <ui-tag class="flex-none" severity="primary" [rounded]="true" [value]="stateName" />
        }
        @if (reasonLabel(); as why) {
          <ui-tag class="flex-none" severity="secondary" [rounded]="true" [value]="why" data-smz-part="token-reason" />
        }
        <span data-smz-part="token-value" [class]="valueClass()">
          @for (part of valueParts(); track $index) {
            @if (part.hit) {
              <mark class="text-inherit bg-ui-theme-editor-search-mark rounded-ui-theme-editor-search-mark">{{ part.text }}</mark>
            }
            @else {
              <span>{{ part.text }}</span>
            }
          }
        </span>
      </button>
      @if (changed()) {
        <span data-smz-part="token-changed" role="img" aria-label="Alterado em relação ao preset" smzTooltip="Alterado em relação ao preset" class="mx-0.5 flex-none size-ui-theme-editor-tree-marker-size rounded-ui-theme-editor-tree-marker bg-ui-theme-editor-tree-marker"></span>
        <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-arrow-rotate-left" data-smz-part="token-reset" smzTooltip="Restaurar o valor do preset" [attr.aria-label]="'Restaurar ' + token().path" (click)="reset()"></button>
      }
    </div>
    @if (selected()) {
      <smz-theme-editor-token-editor [token]="token()" />
    }
  `,
})
export class SmzThemeEditorTokenRowComponent {
  public readonly token = input.required<SmzCatalogToken>();
  /** Text of the row. Default: the whole path. Inside a group it is the path without the prefix of the group. */
  public readonly label = input<string | null>(null);
  /** Normalized search text to highlight in the name and in the value. */
  public readonly query = input('');
  /** Why the row is a search result. */
  public readonly reason = input<SmzTokenSearchReason | null>(null);

  protected readonly store = inject(SmzThemeEditorTokensStore);
  private readonly editor = inject(SmzThemeEditorService);
  private readonly mode = inject(SmzThemeService).mode;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly selected = computed(() => this.store.selected() === this.token().path);
  protected readonly changed = computed(() => this.editor.changedPaths().has(this.token().path));
  protected readonly raw = computed(() => this.editor.rawValue(this.token().path, this.mode()));
  protected readonly swatch = computed(() => smzCssColor(this.editor.resolvedValue(this.token().path, this.mode())));
  protected readonly glyph = computed(() => TYPE_GLYPH[this.token().$type]);
  protected readonly text = computed(() => this.label() ?? this.token().path);
  protected readonly nameParts = computed(() => smzHighlightToken(this.text(), this.query()));
  protected readonly valueParts = computed(() => smzHighlightToken(this.raw(), this.query()));
  /** The state tag is for the tree; in the search results the reason tag takes its place. */
  protected readonly state = computed(() => (this.query() === '' ? smzTokenTreeState(this.text()) : null));
  protected readonly reasonLabel = computed(() => {
    const reason = this.reason();

    return reason == null ? null : SMZ_TOKEN_SEARCH_REASON_LABELS[reason];
  });

  /** A search result shows the whole path, so the value gives room to it. */
  protected readonly valueClass = computed(() => 'ml-auto flex-none truncate text-right font-ui-mono text-ui-xs text-ui-fg-muted ' + (this.query() === '' ? 'w-2/5' : 'w-1/4'));

  protected readonly rowClass = computed(() => 'flex items-center gap-0.5 rounded-ui-theme-editor-tree-node' + (this.selected() ? ' bg-ui-theme-editor-tree-row-selected' : ''));

  constructor() {
    // "Go to token": the row asked for scrolls itself into view once it is on screen.
    afterRenderEffect(() => {
      if (this.store.scrollTo() !== this.token().path) return;
      this.host.nativeElement.scrollIntoView?.({ block: 'nearest' });
      untracked(() => this.store.scrollTo.set(null));
    });
  }

  protected reset(): void {
    this.editor.resetToken(this.token().path, 'both');
  }
}
