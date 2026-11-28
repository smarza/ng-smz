/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { SMZ_TOKENS, SmzButtonComponent, SmzCatalogToken, SmzIconFieldComponent, SmzInputIconComponent, SmzInputTextDirective, SmzThemeService, smzParseColor } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorTokenRowComponent } from '../tokens/token-row.component';
import { smzNormalizeTokenQuery, smzSearchTokens, smzTokenSearchSummary } from '../tokens/token-search';
import { SmzThemeEditorTokenTreeNodeComponent } from '../tokens/token-tree-node.component';
import { smzColorHex } from '../tokens/token-values';
import { SmzThemeEditorTokensStore } from '../tokens/tokens-tab.store';

/** Search results rendered at once; beyond it the tab asks for a narrower search. */
const RESULT_LIMIT = 80;

/**
 * Tab "tokens" of the theme editor: search by path, component and value, and the three-layer token tree
 * (primitives, semantic, components) with the control of the selected token under its row.
 * View state (search text, open groups, selection) is in `SmzThemeEditorTokensStore`; values and edits go through
 * `SmzThemeEditorService`.
 */
@Component({
  selector: 'smz-theme-editor-tokens-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzIconFieldComponent, SmzInputIconComponent, SmzInputTextDirective, SmzThemeEditorTokenRowComponent, SmzThemeEditorTokenTreeNodeComponent],
  host: { class: 'contents' },
  template: `
    <ui-icon-field class="flex-none" data-smz-part="token-search">
      <ui-input-icon styleClass="fa-solid fa-magnifying-glass" />
      <input #search smzInputText type="search" size="sm" autocomplete="off" spellcheck="false" placeholder="Buscar por caminho, componente ou valor" aria-label="Buscar tokens" [value]="store.query()" (input)="store.query.set(search.value)" />
    </ui-icon-field>
    <div data-smz-part="token-search-examples" class="flex flex-none flex-wrap items-center gap-1">
      <span class="text-ui-xs text-ui-fg-muted">Exemplos:</span>
      @for (example of examples(); track example) {
        <button smzButton type="button" text size="sm" severity="secondary" [label]="example" [attr.data-example]="example" (click)="store.query.set(example)"></button>
      }
    </div>

    @if (result(); as found) {
      @if (found.matches.length === 0) {
        <div data-smz-part="token-search-empty" role="status" class="flex flex-col items-center gap-2 rounded-control border border-dashed border-ui-line-strong px-3 py-6 text-center text-ui-sm text-ui-fg-muted">
          <b class="break-all text-ui-fg">Nenhum token corresponde a "{{ store.query().trim() }}"</b>
          <span>A busca olha caminho, componente e valor (bruto ou resolvido).</span>
          <button smzButton type="button" outlined size="sm" severity="secondary" label="Limpar busca" data-smz-part="token-search-clear" (click)="store.query.set('')"></button>
        </div>
      }
      @else {
        <p data-smz-part="token-search-summary" role="status" class="m-0 flex-none uppercase tracking-wide text-ui-xs text-ui-fg-muted font-ui-theme-editor-search-summary">{{ summary() }}</p>
        <div data-smz-part="token-search-results" class="flex flex-col">
          @for (match of visible(); track match.token.path) {
            <smz-theme-editor-token-row [token]="match.token" [query]="found.query" [reason]="match.reason" />
          }
        </div>
        @if (found.matches.length > limit) {
          <p class="m-0 text-ui-sm text-ui-fg-muted">Mostrando os {{ limit }} primeiros. Refine a busca.</p>
        }
      }
    }
    @else {
      <div data-smz-part="token-tree" class="flex flex-col gap-1.5">
        @for (layer of store.tree; track layer.id) {
          <smz-theme-editor-token-tree-node [node]="layer" />
        }
      </div>
    }
  `,
})
export class SmzThemeEditorTokensTabComponent {
  protected readonly store = inject(SmzThemeEditorTokensStore);
  protected readonly limit = RESULT_LIMIT;

  private readonly editor = inject(SmzThemeEditorService);
  private readonly mode = inject(SmzThemeService).mode;

  constructor() {
    // "Go to token" asked by another tab (inspector, contrast, changes): the request waits in the state until this tab exists.
    effect(() => {
      const path = this.editor.tokenRequest();
      if (path == null) return;
      untracked(() => {
        this.store.goToToken(path);
        this.editor.clearTokenRequest();
      });
    });
  }

  /** Searches offered under the field: by path, by component, by resolved value, by reference, and one with no result. */
  protected readonly examples = computed(() => {
    const primary = smzParseColor(this.editor.resolvedValue('color.primary.default', this.mode()));

    return ['hover.background', 'table', ...(primary != null ? [smzColorHex(primary)] : []), '{color.primary', 'radius', 'primery'];
  });

  /** `null` while there is nothing typed: the tree is shown. */
  protected readonly result = computed(() => {
    if (smzNormalizeTokenQuery(this.store.query()) === '') return null;

    return smzSearchTokens(SMZ_TOKENS, this.store.query(), (token) => this.valuesOf(token));
  });

  protected readonly visible = computed(() => this.result()?.matches.slice(0, RESULT_LIMIT) ?? []);
  protected readonly summary = computed(() => {
    const result = this.result();

    return result == null ? '' : smzTokenSearchSummary(result);
  });

  /** Texts the search looks into for a token: raw and resolved value, in both modes. */
  private valuesOf(token: SmzCatalogToken): string[] {
    return [
      this.editor.rawValue(token.path, 'light'),
      this.editor.rawValue(token.path, 'dark'),
      this.editor.resolvedValue(token.path, 'light'),
      this.editor.resolvedValue(token.path, 'dark'),
    ];
  }
}
