import { Injectable, signal } from '@angular/core';
import { SMZ_TOKENS, smzFindToken } from '@ngx-smz/ui-kit';
import { smzBuildTokenTree, smzTokenTreeAncestors, smzTokenTreeGroupId, smzTokenTreeLayerId } from './token-tree';

/**
 * View state of the "Tokens" tab: the search text, the open groups of the tree and the selected token. It lives
 * outside the tab component because the tab is destroyed when another tab is shown, and because "go to token"
 * (inspector, contrast, changes) has to set it before the tab exists.
 *
 * It holds no theme data: values come from `SmzThemeEditorService`. Provide it next to an editor service that is
 * not the root one (the gallery entry), so each editor has its own view state.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeEditorTokensStore {
  /** The catalog as a tree, built once. */
  public readonly tree = smzBuildTokenTree(SMZ_TOKENS);

  public readonly query = signal('');
  /** Path of the token whose control is open, or `null`. */
  public readonly selected = signal<string | null>(null);
  /** Ids of the open nodes. Starts like the approved mockup: semantic colours, primary open. */
  public readonly open = signal<ReadonlySet<string>>(
    new Set([smzTokenTreeLayerId('semantic'), smzTokenTreeGroupId('semantic', 'color'), smzTokenTreeGroupId('semantic', 'color.primary')]),
  );
  /** Path of the row to scroll into view once it is rendered; the row clears it. */
  public readonly scrollTo = signal<string | null>(null);

  public isOpen(id: string): boolean {
    return this.open().has(id);
  }

  public toggle(id: string): void {
    this.open.update((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);

      return next;
    });
  }

  /** Opens the control of a token, or closes it when it is the selected one. */
  public select(path: string): void {
    this.selected.update((current) => (current === path ? null : path));
  }

  /**
   * Shows a token in the tree with its control open: clears the search, opens its layer and groups, selects it and
   * scrolls to it. Returns `false` for a path that is not in the catalog.
   *
   * Callers outside this folder go through the editor state (`SmzThemeEditorState.goToToken`); the tab forwards the
   * request here.
   */
  public goToToken(path: string): boolean {
    const token = smzFindToken(path);
    if (token == null) return false;
    this.query.set('');
    this.open.update((current) => new Set([...current, ...smzTokenTreeAncestors(token)]));
    this.selected.set(path);
    this.scrollTo.set(path);

    return true;
  }
}
