import { Signal, WritableSignal, computed, signal } from '@angular/core';
import { SmzDensity, SmzTheme, SmzThemeMode, SmzTokenLayer, smzFindToken, smzLiteralTokenValue, smzRawTokenValue } from '@ngx-smz/ui-kit';
import { SmzThemeEditorDraftStorage } from '../persistence/theme-editor-draft-storage';
import {
  smzCloneDraft,
  smzCountChanges,
  smzDiffDraft,
  smzDraftIsEmpty,
  smzDraftResetGroup,
  smzDraftResetToken,
  smzDraftSetToken,
  smzDraftToTheme,
  smzDraftsEqual,
  smzEmptyDraft,
  smzPathInGroup,
  smzPruneDraft,
  smzSerializeDraft,
} from '../serialization/theme-editor-draft';
import { smzThemeEditorIssue, smzValidateTokenValue } from '../serialization/theme-editor-validate';
import {
  SmzThemeEditorDiff,
  SmzThemeEditorDraft,
  SmzThemeEditorHistoryEntry,
  SmzThemeEditorIssue,
  SmzThemeEditorScope,
  SmzThemeEditorStatus,
  SmzThemeEditorTabId,
  SmzThemeEditorTokenEdit,
} from '../theme-editor.models';

/** Where the editor reads the app theme from and applies the edited one to. The app default is `SmzThemeService`. */
export interface SmzThemeEditorTarget {
  theme(): SmzTheme;
  setTheme(theme: SmzTheme): void;
}

export interface SmzThemeEditorStateDeps {
  target: SmzThemeEditorTarget;
  /** Draft storage; `null` keeps the draft in memory only. */
  storage?: SmzThemeEditorDraftStorage | null;
  /** Maximum number of history entries kept. Default: 100. */
  historyLimit?: number;
  /** Clock of the history entries. Default: the current date. */
  now?: () => Date;
}

const START_LABEL = 'Ponto de partida';

/**
 * State of the theme editor, on signals and free of Angular injection (the injectable is `SmzThemeEditorService`).
 *
 * The draft is what differs from the base theme, by token path and mode. Every change is validated against the
 * catalog and applied live to the target as `defineSmzTheme({ extends: base, …draft })`. Nothing here throws for
 * user input: methods that take a value return the list of issues, empty when the value was accepted.
 *
 * `preview*` methods apply without recording history (a control being dragged); `commit` records the current draft
 * as one history entry. The other mutators do both.
 */
export class SmzThemeEditorState {
  private readonly target: SmzThemeEditorTarget;
  private readonly storage: SmzThemeEditorDraftStorage | null;
  private readonly historyLimit: number;
  private readonly now: () => Date;
  private nextHistoryId = 1;
  /** Theme this state last sent to the target: any other theme found there was applied by someone else. */
  private lastApplied: SmzTheme;

  private readonly baseTheme: WritableSignal<SmzTheme>;
  private readonly currentDraft = signal<SmzThemeEditorDraft>(smzEmptyDraft());
  private readonly entries = signal<SmzThemeEditorHistoryEntry[]>([]);
  private readonly index = signal(0);
  private readonly savedText = signal<string | null>(null);
  private readonly open = signal(false);
  private readonly tab = signal<SmzThemeEditorTabId>('tokens');
  private readonly restored = signal<string | null>(null);
  private readonly badges = signal<Partial<Record<SmzThemeEditorTabId, number>>>({});
  private readonly requestedToken = signal<string | null>(null);

  /** Theme the draft is edited on top of: the app theme when the editor started, or the preset chosen since. */
  public readonly base: Signal<SmzTheme>;
  /** What differs from the base theme. Treat as immutable. */
  public readonly draft: Signal<SmzThemeEditorDraft> = this.currentDraft.asReadonly();
  /** Base theme with the draft on top: the theme applied to the app. */
  public readonly theme: Signal<SmzTheme>;
  /** Changes against the base theme, token by token and mode by mode. */
  public readonly diff: Signal<SmzThemeEditorDiff>;
  /** Number of changed tokens (plus density and scale): the counter of the header and of the "Alterações" tab. */
  public readonly changeCount: Signal<number>;
  /** Paths of the changed tokens, for the "changed" marker of the token tree. */
  public readonly changedPaths: Signal<ReadonlySet<string>>;
  public readonly isDirty: Signal<boolean>;
  /** `clean`: no changes. `draft`: changes not written to the theme file. `saved`: written (`markSaved`). */
  public readonly status: Signal<SmzThemeEditorStatus>;
  /** History of the session, oldest first. The first entry is the starting point. */
  public readonly history: Signal<readonly SmzThemeEditorHistoryEntry[]> = this.entries.asReadonly();
  /** Position of the current draft in `history`. Entries after it are the redo stack. */
  public readonly historyIndex: Signal<number> = this.index.asReadonly();
  public readonly canUndo: Signal<boolean> = computed(() => this.index() > 0);
  public readonly canRedo: Signal<boolean> = computed(() => this.index() < this.entries().length - 1);
  public readonly isOpen: Signal<boolean> = this.open.asReadonly();
  public readonly activeTab: Signal<SmzThemeEditorTabId> = this.tab.asReadonly();
  /** ISO date of the stored draft brought back by `restoreDraft`, until the next edit; `null` otherwise. */
  public readonly restoredAt: Signal<string | null> = this.restored.asReadonly();
  /** Counters shown next to tab titles (`setTabBadge`). The "Alterações" counter comes from `changeCount`. */
  public readonly tabBadges: Signal<Partial<Record<SmzThemeEditorTabId, number>>> = this.badges.asReadonly();
  /** Path of the token the "Tokens" tab was asked to show (`goToToken`), until the tab takes it; `null` otherwise. */
  public readonly tokenRequest: Signal<string | null> = this.requestedToken.asReadonly();

  constructor(deps: SmzThemeEditorStateDeps) {
    this.target = deps.target;
    this.storage = deps.storage ?? null;
    this.historyLimit = Math.max(2, deps.historyLimit ?? 100);
    this.now = deps.now ?? ((): Date => new Date());
    this.lastApplied = this.target.theme();
    this.baseTheme = signal<SmzTheme>(this.lastApplied);
    this.base = this.baseTheme.asReadonly();
    this.theme = computed(() => smzDraftToTheme(this.baseTheme(), this.currentDraft()).theme);
    this.diff = computed(() => smzDiffDraft(this.baseTheme(), this.currentDraft()));
    this.changeCount = computed(() => smzCountChanges(this.diff()));
    this.changedPaths = computed(() => new Set(this.diff().tokens.map((change) => change.path)));
    this.isDirty = computed(() => this.changeCount() > 0);
    this.status = computed(() => (!this.isDirty() ? 'clean' : this.savedText() === smzSerializeDraft(this.currentDraft()) ? 'saved' : 'draft'));
    this.entries.set([this.entry(START_LABEL, smzEmptyDraft())]);
  }

  // ---- Panel ----

  public openPanel(tab?: SmzThemeEditorTabId): void {
    if (tab != null) this.tab.set(tab);
    this.open.set(true);
  }

  public closePanel(): void {
    this.open.set(false);
  }

  public togglePanel(): void {
    this.open.update((value) => !value);
  }

  public selectTab(tab: SmzThemeEditorTabId): void {
    this.tab.set(tab);
  }

  /** Opens the "Tokens" tab on a token: the tab reads `tokenRequest`, shows the token and calls `clearTokenRequest`. */
  public goToToken(path: string): void {
    this.requestedToken.set(path);
    this.tab.set('tokens');
  }

  public clearTokenRequest(): void {
    this.requestedToken.set(null);
  }

  /** Counter next to a tab title (failing contrast pairs, for instance). `null` or `0` removes it. */
  public setTabBadge(tab: SmzThemeEditorTabId, count: number | null): void {
    this.badges.update((current) => {
      const next = { ...current };
      if (count == null || count <= 0) delete next[tab];
      else next[tab] = count;

      return next;
    });
  }

  // ---- Reading ----

  /** Raw value (references kept) of a token in the edited theme. Empty text for an unknown path. */
  public rawValue(path: string, mode: SmzThemeMode): string {
    const item = smzFindToken(path);

    return item == null ? '' : smzRawTokenValue(this.theme(), item, mode);
  }

  /** Literal value of a token in the edited theme, with every reference resolved. */
  public resolvedValue(path: string, mode: SmzThemeMode): string {
    return smzLiteralTokenValue(this.theme(), path, mode);
  }

  /** `true` when the draft changes the token (in the given mode, or in any). */
  public isChanged(path: string, mode?: SmzThemeMode): boolean {
    return this.diff().tokens.some((change) => change.path === path && (mode == null || change.mode === mode));
  }

  /** Number of changed tokens under a path prefix: a component (`button`) or a group (`color.primary`). */
  public changesIn(group: string): number {
    return new Set(this.diff().tokens.filter((change) => smzPathInGroup(change.path, group)).map((change) => change.path)).size;
  }

  // ---- Editing ----

  /** Applies a token value live, without a history entry. Call `commit` when the edit is confirmed. */
  public previewToken(path: string, value: string, scope: SmzThemeEditorScope = 'both'): SmzThemeEditorIssue[] {
    return this.previewTokens([{ path, value, scope }]);
  }

  /** Applies several token values live, all or none, without a history entry. */
  public previewTokens(edits: readonly SmzThemeEditorTokenEdit[]): SmzThemeEditorIssue[] {
    const issues = edits.flatMap((edit) => smzValidateTokenValue(edit.path, edit.value));
    if (issues.length > 0) return issues;
    let next = this.currentDraft();
    for (const edit of edits) next = smzDraftSetToken(next, edit.path, String(edit.value).trim(), edit.scope ?? 'both');

    return this.replace(next);
  }

  /** Sets a token value and records it in the history. */
  public setToken(path: string, value: string, scope: SmzThemeEditorScope = 'both', label?: string): SmzThemeEditorIssue[] {
    return this.setTokens([{ path, value, scope }], label ?? `Alterar ${path}`);
  }

  /** Sets several tokens as a single history entry (a generated palette, for instance). All or none. */
  public setTokens(edits: readonly SmzThemeEditorTokenEdit[], label: string): SmzThemeEditorIssue[] {
    const issues = this.previewTokens(edits);
    if (issues.length === 0) this.commit(label);

    return issues;
  }

  /** Density of the edited theme; `undefined` goes back to the density of the base theme. */
  public setDensity(density: SmzDensity | undefined, label: string = 'Alterar densidade'): void {
    this.replace({ ...smzCloneDraft(this.currentDraft()), density });
    this.commit(label);
  }

  /** Scale applied live, without a history entry (a slider being dragged). */
  public previewScale(scale: number | undefined): SmzThemeEditorIssue[] {
    if (scale != null && !(Number.isFinite(scale) && scale > 0)) return [smzThemeEditorIssue('invalid-value', `Escala inválida: ${String(scale)}. Use um número maior que zero.`)];

    return this.replace({ ...smzCloneDraft(this.currentDraft()), scale });
  }

  /** Scale factor of the dimensions; `undefined` goes back to the scale of the base theme. */
  public setScale(scale: number | undefined, label: string = 'Alterar escala'): SmzThemeEditorIssue[] {
    const issues = this.previewScale(scale);
    if (issues.length === 0) this.commit(label);

    return issues;
  }

  /** Restores one token to the base theme, in one mode or in both. */
  public resetToken(path: string, scope: SmzThemeEditorScope = 'both'): void {
    this.replace(smzDraftResetToken(this.currentDraft(), path, scope));
    this.commit(`Restaurar ${path}`);
  }

  /**
   * Restores every token under a path prefix: a component (`button`) or a group (`color.primary`). With `layer`,
   * only the tokens of that layer are restored (a component and a semantic group may share a name).
   */
  public resetGroup(group: string, layer?: SmzTokenLayer): void {
    this.replace(smzDraftResetGroup(this.currentDraft(), group, layer));
    this.commit(`Restaurar ${group}`);
  }

  /** Discards the whole draft: the app goes back to the base theme. Stays in the history, so it can be undone. */
  public resetAll(label: string = 'Descartar alterações'): void {
    this.replace(smzEmptyDraft());
    this.commit(label);
  }

  /**
   * Replaces the draft (import) or merges another draft into it, as one history entry. The draft is trusted to be
   * validated already (`smzImportTheme`); what the engine still rejects comes back as issues and nothing changes.
   */
  public loadDraft(draft: SmzThemeEditorDraft, label: string, mode: 'replace' | 'merge' = 'replace'): SmzThemeEditorIssue[] {
    const current = this.currentDraft();
    const next = mode === 'replace' ? draft : { ...current, ...draft, overrides: { ...current.overrides } };
    if (mode === 'merge') for (const [path, override] of Object.entries(draft.overrides)) next.overrides[path] = { ...(current.overrides[path] ?? {}), ...override };
    const issues = this.replace(next);
    if (issues.length === 0) this.commit(label);

    return issues;
  }

  /** Records the current draft as a history entry, unless it equals the entry the history is at. */
  public commit(label: string): void {
    const draft = this.currentDraft();
    const position = this.index();
    if (smzDraftsEqual(this.entries()[position].draft, draft)) return;
    const kept = [...this.entries().slice(0, position + 1), this.entry(label, draft)];
    const trimmed = kept.length > this.historyLimit ? [kept[0], ...kept.slice(kept.length - this.historyLimit + 1)] : kept;
    this.entries.set(trimmed);
    this.index.set(trimmed.length - 1);
    this.restored.set(null);
    this.persist();
  }

  // ---- History ----

  public undo(): void {
    if (this.canUndo()) this.goTo(this.index() - 1);
  }

  public redo(): void {
    if (this.canRedo()) this.goTo(this.index() + 1);
  }

  /** Moves the theme to a point of the history. Later entries stay as the redo stack until the next edit. */
  public goTo(index: number): void {
    const entry = this.entries()[index];
    if (entry == null) return;
    this.index.set(index);
    this.restored.set(null);
    this.replace(entry.draft);
    this.persist();
  }

  // ---- Base theme ----

  /**
   * Changes the theme the draft sits on (a preset picked in the editor). With `keepDraft`, the draft is kept on top
   * of the new base; without it, the draft is discarded. The history restarts either way.
   */
  public setBase(base: SmzTheme, options: { keepDraft?: boolean } = {}): SmzThemeEditorIssue[] {
    const draft = options.keepDraft ? smzPruneDraft(base, this.currentDraft()) : smzEmptyDraft();
    const { issues } = smzDraftToTheme(base, draft);
    if (issues.length > 0) return issues;
    this.baseTheme.set(base);
    this.currentDraft.set(draft);
    this.entries.set([this.entry(START_LABEL, draft)]);
    this.index.set(0);
    this.savedText.set(null);
    this.restored.set(null);
    this.apply();
    this.persist();

    return [];
  }

  /**
   * Reconciles with a theme found on the target that this state did not apply. A change of density or scale only
   * (`SmzThemeService.setDensity`, `setScale`) becomes an edit of the draft; any other theme becomes the new base,
   * with the draft kept on top.
   */
  public syncTarget(current: SmzTheme = this.target.theme()): void {
    if (current === this.lastApplied) return;
    if (current.overrides === this.lastApplied.overrides || JSON.stringify(current.overrides) === JSON.stringify(this.lastApplied.overrides)) {
      this.lastApplied = current;
      this.replace({ ...smzCloneDraft(this.currentDraft()), density: current.density, scale: current.base.scale });
      this.commit('Alterar densidade ou escala');

      return;
    }
    this.lastApplied = current;
    this.baseTheme.set(current);
    this.currentDraft.set(smzPruneDraft(current, this.currentDraft()));
    this.apply();
  }

  // ---- Persistence ----

  /** Marks the current draft as written to the theme file. The next edit turns the status back to `draft`. */
  public markSaved(): void {
    this.savedText.set(smzSerializeDraft(this.currentDraft()));
    this.persist();
  }

  /** Brings back the draft kept in the storage and applies it. Returns `false` when there is none to restore. */
  public restoreDraft(): boolean {
    const stored = this.storage?.read() ?? null;
    if (stored == null) return false;
    const draft = smzPruneDraft(this.baseTheme(), stored.draft);
    if (smzDraftIsEmpty(draft) || smzDraftToTheme(this.baseTheme(), draft).issues.length > 0) return false;
    this.currentDraft.set(draft);
    this.entries.set([this.entry(START_LABEL, smzEmptyDraft()), this.entry('Rascunho restaurado', draft)]);
    this.index.set(1);
    this.savedText.set(stored.saved ? smzSerializeDraft(draft) : null);
    this.restored.set(stored.savedAt);
    this.apply();

    return true;
  }

  /** Discards the draft and removes it from the storage. */
  public discardDraft(): void {
    this.resetAll('Descartar rascunho');
    this.storage?.clear();
  }

  // ---- Internals ----

  private entry(label: string, draft: SmzThemeEditorDraft): SmzThemeEditorHistoryEntry {
    const id = this.nextHistoryId;
    this.nextHistoryId += 1;

    return { id, label, at: this.now().toISOString(), draft: smzCloneDraft(draft) };
  }

  /** Makes `next` the draft and applies it, when the engine accepts it. */
  private replace(next: SmzThemeEditorDraft): SmzThemeEditorIssue[] {
    const pruned = smzPruneDraft(this.baseTheme(), next);
    const { issues } = smzDraftToTheme(this.baseTheme(), pruned);
    if (issues.length > 0) return issues;
    this.currentDraft.set(pruned);
    this.apply();

    return [];
  }

  private apply(): void {
    const theme = this.theme();
    if (theme === this.lastApplied) return;
    this.lastApplied = theme;
    this.target.setTheme(theme);
  }

  private persist(): void {
    this.storage?.write(this.currentDraft(), this.status() === 'saved');
  }
}
