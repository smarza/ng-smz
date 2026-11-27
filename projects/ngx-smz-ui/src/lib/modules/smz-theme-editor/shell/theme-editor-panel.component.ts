/* eslint-disable max-len -- Tailwind classes in the template */
import { BreakpointObserver } from '@angular/cdk/layout';
import { DOCUMENT, NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Type, afterRenderEffect, booleanAttribute, computed, effect, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  SMZ_DEFAULT_THEME,
  SMZ_THEME_SCOPE_ATTRIBUTE,
  SmzBadgeComponent,
  SmzButtonComponent,
  SmzTabComponent,
  SmzTabListComponent,
  SmzTabValue,
  SmzTabsComponent,
  SmzTooltipDirective,
  smzFindToken,
  smzThemeToCss,
} from '@ngx-smz/ui-kit';
import { map } from 'rxjs';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorStatus, SmzThemeEditorTabId } from '../theme-editor.models';
import { SmzThemeEditorToolbarComponent } from '../toolbar/theme-editor-toolbar.component';
import { SMZ_THEME_EDITOR_TABS } from './theme-editor-tabs';

/** `side`: docked to the right of the app. `sheet`: bottom sheet over the app (narrow screen). `auto`: by screen width. */
export type SmzThemeEditorPanelLayout = 'side' | 'sheet' | 'auto';

/** Below this width the panel becomes a bottom sheet. */
const SHEET_QUERY = '(max-width: 899.98px)';

const DOT_CLASS: Record<SmzThemeEditorStatus, string> = {
  clean: 'bg-ui-theme-editor-status-dot',
  draft: 'bg-ui-theme-editor-status-dot-draft',
  saved: 'bg-ui-theme-editor-status-dot-saved',
};

let nextScope = 0;

/**
 * Shell of the theme editor: header (title, draft status, undo, redo, discard, close), toolbar, tabs and the body of
 * the active tab. Loaded on demand by `SmzThemeEditorLauncher`, which appends it to `<body>` with `docked`.
 *
 * The panel does not follow the theme being edited, so it never becomes unreadable: it is a theme scope pinned to
 * the default preset of the kit (overlays opened from it inherit the scope).
 */
@Component({
  selector: 'smz-theme-editor-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgComponentOutlet, SmzBadgeComponent, SmzButtonComponent, SmzTabComponent, SmzTabListComponent, SmzTabsComponent, SmzTooltipDirective, SmzThemeEditorToolbarComponent],
  host: {
    role: 'complementary',
    'aria-label': 'Editor de tema',
    'data-smz-part': 'root',
    '[attr.data-smz-theme-scope]': 'scopeId',
    '[attr.data-layout]': 'resolvedLayout()',
    '[attr.data-state]': 'editor.isOpen() ? "open" : "closed"',
    '[class]': 'classes()',
    '(keydown)': 'onKeydown($event)',
  },
  template: `
    <header data-smz-part="header" class="flex flex-none items-center gap-ui-theme-editor-header border-b border-ui-theme-editor-header px-ui-theme-editor-header-x py-ui-theme-editor-header-y">
      <h2 data-smz-part="title" class="m-0 mr-auto min-w-0 truncate text-ui-theme-editor-title-size font-ui-theme-editor-title">Editor de tema</h2>
      <span data-smz-part="status" role="status" [attr.data-state]="editor.status()" class="inline-flex min-w-0 items-center gap-ui-theme-editor-status whitespace-nowrap text-ui-theme-editor-status-size font-ui-theme-editor-status text-ui-theme-editor-status">
        <span data-smz-part="status-dot" aria-hidden="true" [class]="dotClass()"></span>
        <span class="truncate">{{ statusText() }}</span>
      </span>
      <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-rotate-left" aria-label="Desfazer" smzTooltip="Desfazer" tooltipShortcut="Ctrl+Z" data-smz-part="undo" [disabled]="!editor.canUndo()" (click)="editor.undo()"></button>
      <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-rotate-right" aria-label="Refazer" smzTooltip="Refazer" tooltipShortcut="Ctrl+Y" data-smz-part="redo" [disabled]="!editor.canRedo()" (click)="editor.redo()"></button>
      <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-eraser" aria-label="Descartar alterações" smzTooltip="Descartar alterações" data-smz-part="reset" [disabled]="!editor.isDirty()" (click)="editor.resetAll()"></button>
      <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-xmark" aria-label="Fechar editor" smzTooltip="Fechar editor" data-smz-part="close" (click)="editor.closePanel()"></button>
    </header>

    <smz-theme-editor-toolbar />

    <ui-tabs class="flex-none" [value]="editor.activeTab()" (valueChange)="selectTab($event)">
      <ui-tab-list class="!flex-nowrap overflow-x-auto" aria-label="Seções do editor">
        @for (tab of tabs; track tab.id) {
          <ui-tab class="flex-none whitespace-nowrap" [value]="tab.id" [attr.data-tab]="tab.id">
            {{ tab.label }}
            @if (badges()[tab.id]; as count) {
              <ui-badge [value]="count" [severity]="tab.badgeSeverity ?? 'secondary'" />
            }
          </ui-tab>
        }
      </ui-tab-list>
    </ui-tabs>

    <div data-smz-part="body" role="tabpanel" [attr.data-tab]="editor.activeTab()" class="flex min-h-0 flex-1 flex-col gap-ui-theme-editor-body overflow-auto px-ui-theme-editor-body-x py-ui-theme-editor-body-y">
      @if (activeComponent(); as component) {
        <ng-container [ngComponentOutlet]="component" />
      }
    </div>
  `,
})
export class SmzThemeEditorPanelComponent {
  /** Fixed to the edge of the viewport and hidden while the editor is closed. Without it the panel flows where it is placed (gallery). */
  public readonly docked = input(false, { transform: booleanAttribute });
  public readonly layout = input<SmzThemeEditorPanelLayout>('auto');
  /** Width in pixels the docked panel takes beside the app (`0` when closed or as a bottom sheet), for elements with `position: fixed`. */
  public readonly dockedInsetChange = output<number>();

  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly tabs = SMZ_THEME_EDITOR_TABS;
  protected readonly scopeId = `smz-theme-editor-${(nextScope += 1)}`;

  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly narrow = toSignal(inject(BreakpointObserver).observe(SHEET_QUERY).pipe(map((state) => state.matches)), { initialValue: false });
  private readonly style: HTMLStyleElement = this.document.createElement('style');
  private dockedInset = 0;

  protected readonly resolvedLayout = computed<'side' | 'sheet'>(() => {
    const layout = this.layout();

    return layout === 'auto' ? (this.narrow() ? 'sheet' : 'side') : layout;
  });

  protected readonly classes = computed(() => {
    if (this.docked() && !this.editor.isOpen()) return 'hidden';
    const base = 'flex min-h-0 flex-col font-ui bg-ui-theme-editor text-ui-theme-editor border-ui-theme-editor z-ui-theme-editor ';
    if (this.resolvedLayout() === 'sheet') {
      return base + 'h-ui-theme-editor-sheet w-full border-t shadow-ui-theme-editor-sheet ' + (this.docked() ? 'fixed inset-x-0 bottom-0' : 'relative');
    }

    return base + 'w-ui-theme-editor max-w-full border-l ' + (this.docked() ? 'fixed bottom-0 right-0 top-0' : 'relative');
  });

  protected readonly dotClass = computed(() => 'inline-block flex-none size-ui-theme-editor-status-dot-size rounded-ui-theme-editor-status-dot ' + DOT_CLASS[this.editor.status()]);

  protected readonly statusText = computed(() => {
    const status = this.editor.status();
    if (status === 'clean') return 'sem alterações';
    if (status === 'saved') return `salvo em ${this.editor.themeFile.split(/[\\/]/).pop() ?? this.editor.themeFile}`;

    return `rascunho não salvo · ${this.editor.changeCount()}`;
  });

  /** Counters of the tabs: what the tabs registered, plus the number of changes on "Alterações". */
  protected readonly badges = computed<Partial<Record<SmzThemeEditorTabId, number>>>(() => {
    const changes = this.editor.changeCount();

    return { ...this.editor.tabBadges(), ...(changes > 0 ? { changes } : {}) };
  });

  protected readonly activeComponent = computed<Type<unknown> | null>(() => this.tabs.find((tab) => tab.id === this.editor.activeTab())?.component ?? null);

  constructor() {
    this.style.setAttribute('data-smz-theme-editor-scope-style', this.scopeId);
    this.document.head.appendChild(this.style);
    const scope = `[${SMZ_THEME_SCOPE_ATTRIBUTE}="${this.scopeId}"]`;
    const pinned = smzThemeToCss(SMZ_DEFAULT_THEME, { full: true, scope });
    effect(() => {
      // Component tokens are not declared by the preset: the ones the edited theme overrides are reset inside the
      // panel, so the utilities fall back to the catalog default.
      const reset = Object.keys(this.editor.theme().overrides)
        .map((path) => smzFindToken(path))
        .filter((item) => item?.layer === 'component')
        .map((item) => `  ${item?.cssVar}: initial;`);
      this.style.textContent = pinned + (reset.length > 0 ? `\n${scope} {\n${reset.join('\n')}\n}\n` : '');
    });
    // Docked to the side, the panel takes its width from the page so the app stays usable beside it.
    afterRenderEffect(() => {
      const beside = this.docked() && this.editor.isOpen() && this.resolvedLayout() === 'side';
      const width = beside ? this.host.nativeElement.offsetWidth : 0;
      this.document.body.style.marginInlineEnd = width > 0 ? `${width}px` : '';
      this.announceInset(width);
    });
    inject(DestroyRef).onDestroy(() => {
      this.style.remove();
      if (!this.docked()) return;
      this.document.body.style.marginInlineEnd = '';
      this.announceInset(0);
    });
  }

  private announceInset(width: number): void {
    if (width === this.dockedInset) return;
    this.dockedInset = width;
    this.dockedInsetChange.emit(width);
  }

  protected selectTab(value: SmzTabValue | null): void {
    const tab = this.tabs.find((candidate) => candidate.id === value);
    if (tab != null) this.editor.selectTab(tab.id);
  }

  /** Ctrl+Z and Ctrl+Y (or Ctrl+Shift+Z) inside the panel, except in a text field, which keeps its own undo. */
  protected onKeydown(event: KeyboardEvent): void {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || (target instanceof HTMLElement && target.isContentEditable)) return;
    const key = event.key.toLowerCase();
    const redo = key === 'y' || (key === 'z' && event.shiftKey);
    if (!redo && key !== 'z') return;
    event.preventDefault();
    if (redo) this.editor.redo();
    else this.editor.undo();
  }
}
