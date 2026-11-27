/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SmzButtonComponent, SmzThemeService, SmzTokenLayer, SmzTooltipDirective, smzFindToken } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorTokenRowComponent } from './token-row.component';
import { SmzTokenTreeNode, smzTokenTreeContains } from './token-tree';
import { smzCssColor } from './token-values';
import { SmzThemeEditorTokensStore } from './tokens-tab.store';

const LAYER_TEXT: Record<SmzTokenLayer, { label: string; hint: string }> = {
  primitive: { label: 'Primitivos', hint: 'Paletas e escalas brutas' },
  semantic: { label: 'Semânticos', hint: 'Papéis: superfícies, texto, primária, raios' },
  component: { label: 'Componentes', hint: 'Partes e estados de cada componente' },
};

/** A palette of primitives shows its tones next to the name, when it has at most this many colours. */
const STRIP_LIMIT = 12;

/**
 * A collapsible node of the token tree: a layer or a group of a path prefix, with the number of tokens under it and
 * the number of changed ones. The children are only rendered while the node is open, so the tree stays light with
 * the whole catalog (a closed node costs one header).
 */
@Component({
  selector: 'smz-theme-editor-token-tree-node',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzTooltipDirective, SmzThemeEditorTokenRowComponent],
  host: { class: 'block' },
  template: `
    <div data-smz-part="token-node" [attr.data-node]="node().id" [attr.data-kind]="node().kind" [attr.data-state]="open() ? 'open' : 'closed'" [class]="isLayer() ? 'border p-1 border-ui-theme-editor-tree-layer rounded-ui-theme-editor-tree-layer' : ''">
      <div class="flex items-center gap-0.5">
        <button
          type="button"
          data-smz-part="token-node-toggle"
          class="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-1 py-1.5 text-left font-ui text-ui-fg rounded-ui-theme-editor-tree-node hover:bg-ui-theme-editor-tree-node-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ui-focus"
          [attr.aria-expanded]="open()"
          (click)="store.toggle(node().id)"
        >
          <i aria-hidden="true" class="w-3.5 flex-none text-center text-ui-xs text-ui-fg-subtle" [class]="open() ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-right'"></i>
          @if (isLayer()) {
            <span class="flex-none text-ui-md font-ui-theme-editor-tree-layer">{{ layerText().label }}</span>
            <span class="min-w-0 truncate text-ui-sm text-ui-fg-muted">· {{ layerText().hint }}</span>
          }
          @else {
            <span class="min-w-0 break-all font-ui-mono text-ui-sm">{{ node().label }}</span>
          }
          @if (strip(); as tones) {
            <span aria-hidden="true" class="ml-1 inline-flex flex-none overflow-hidden">
              @for (tone of tones; track $index) {
                <span class="h-3 w-1.5" [style.background]="tone"></span>
              }
            </span>
          }
          <span class="ml-auto flex flex-none items-center gap-1.5">
            @if (changedCount(); as count) {
              <span data-smz-part="token-node-changed" class="whitespace-nowrap text-ui-xs text-ui-theme-editor-tree-changed font-ui-theme-editor-tree-changed">{{ count }} {{ count > 1 ? 'alterados' : 'alterado' }}</span>
            }
            <span data-smz-part="token-node-count" class="px-1.5 text-ui-xs bg-ui-theme-editor-tree-count text-ui-theme-editor-tree-count rounded-ui-theme-editor-tree-count">{{ node().count }}</span>
          </span>
        </button>
        @if (!isLayer() && changedCount() > 0) {
          <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-arrow-rotate-left" data-smz-part="token-node-reset" smzTooltip="Restaurar este grupo" [attr.aria-label]="'Restaurar ' + node().prefix" (click)="resetGroup()"></button>
        }
      </div>
      @if (open()) {
        <div data-smz-part="token-node-body" [class]="isLayer() ? 'pl-1.5' : 'ml-2.5 border-l pl-3.5 border-ui-theme-editor-tree-branch'">
          @for (leaf of node().leaves; track leaf.token.path) {
            <smz-theme-editor-token-row [token]="leaf.token" [label]="leaf.label" />
          }
          @for (group of node().groups; track group.id) {
            <smz-theme-editor-token-tree-node [node]="group" />
          }
        </div>
      }
    </div>
  `,
})
export class SmzThemeEditorTokenTreeNodeComponent {
  public readonly node = input.required<SmzTokenTreeNode>();

  protected readonly store = inject(SmzThemeEditorTokensStore);
  private readonly editor = inject(SmzThemeEditorService);
  private readonly mode = inject(SmzThemeService).mode;

  protected readonly isLayer = computed(() => this.node().kind === 'layer');
  protected readonly layerText = computed(() => LAYER_TEXT[this.node().layer]);
  protected readonly open = computed(() => this.store.isOpen(this.node().id));

  /** Changed tokens under the node, counted from the (short) list of changes, not from the tokens of the node. */
  protected readonly changedCount = computed(() => {
    const node = this.node();
    let count = 0;
    for (const path of this.editor.changedPaths()) {
      const token = smzFindToken(path);
      if (token != null && smzTokenTreeContains(node, token)) count += 1;
    }

    return count;
  });

  /** Tones of a palette of primitives, in the edited theme. */
  protected readonly strip = computed<string[] | null>(() => {
    const node = this.node();
    if (node.kind !== 'group' || node.layer !== 'primitive' || node.count > STRIP_LIMIT || node.tokens.some((token) => token.$type !== 'color')) return null;
    const mode = this.mode();

    return node.tokens.map((token) => smzCssColor(this.editor.resolvedValue(token.path, mode)));
  });

  protected resetGroup(): void {
    this.editor.resetGroup(this.node().prefix, this.node().layer);
  }
}
