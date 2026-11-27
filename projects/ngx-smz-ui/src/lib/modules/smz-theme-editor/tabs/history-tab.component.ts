/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzButtonComponent, SmzTagComponent } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SMZ_TE_ACTIONS_CLASS, SMZ_TE_EMPTY_CLASS, SMZ_TE_HINT_CLASS } from '../workflow/theme-editor-workflow.ui';
import { smzFormatClock } from '../workflow/theme-editor-workflow.util';

const ITEM_CLASS = 'flex w-full cursor-pointer items-center gap-2 rounded-control border-0 bg-transparent px-1.5 py-2 text-left font-ui text-ui-sm text-ui-fg transition-colors duration-ui ' +
  'hover:bg-ui-surface-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ui-focus';
const DOT_CLASS = 'mx-1 inline-block size-2.5 flex-none rounded-pill border-2';

/**
 * Tab "Histórico" of the theme editor: the confirmed edits of the session, oldest first. Clicking a point takes the
 * draft back (or forward) to it; undo and redo walk one point at a time.
 */
@Component({
  selector: 'smz-theme-editor-history-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzTagComponent],
  host: { class: 'contents' },
  template: `
    <div data-smz-part="history-actions" [class]="actionsClass">
      <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-rotate-left" label="Desfazer" data-smz-part="history-undo" [disabled]="!editor.canUndo()" (click)="editor.undo()"></button>
      <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-rotate-right" label="Refazer" data-smz-part="history-redo" [disabled]="!editor.canRedo()" (click)="editor.redo()"></button>
      <span [class]="hintClass">{{ editor.historyIndex() + 1 }} de {{ editor.history().length }}</span>
    </div>

    @if (editor.history().length <= 1) {
      <div data-smz-part="history-empty" [class]="emptyClass">
        <strong class="text-ui-fg">Só o ponto de partida</strong>
        <span>Cada edição confirmada aparece aqui. O histórico vale para a sessão; o rascunho guarda só o estado atual.</span>
      </div>
    }

    <ol data-smz-part="history-list" class="m-0 flex flex-none list-none flex-col p-0">
      @for (entry of editor.history(); track entry.id) {
        <li [attr.data-state]="$index === editor.historyIndex() ? 'current' : $index > editor.historyIndex() ? 'future' : 'past'" [class.opacity-ui-disabled]="$index > editor.historyIndex()">
          <button type="button" data-smz-part="history-item" [class]="itemClass" [attr.aria-current]="$index === editor.historyIndex() ? 'step' : null" (click)="editor.goTo($index)">
            <span aria-hidden="true" [class]="dotClass" [class.border-ui-line-strong]="$index !== editor.historyIndex()" [class.border-ui-primary]="$index === editor.historyIndex()" [class.bg-ui-primary]="$index === editor.historyIndex()"></span>
            <span class="min-w-0 flex-1 truncate">{{ entry.label }}</span>
            @if ($index === editor.historyIndex()) {
              <ui-tag value="atual" severity="primary" [rounded]="true" />
            }
            <time data-smz-part="history-time" class="flex-none font-ui-mono text-ui-xs text-ui-fg-muted" [attr.datetime]="entry.at">{{ clock(entry.at) }}</time>
          </button>
        </li>
      }
    </ol>
  `,
})
export class SmzThemeEditorHistoryTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly actionsClass = SMZ_TE_ACTIONS_CLASS;
  protected readonly hintClass = SMZ_TE_HINT_CLASS;
  protected readonly emptyClass = SMZ_TE_EMPTY_CLASS;
  protected readonly itemClass = ITEM_CLASS;
  protected readonly dotClass = DOT_CLASS;

  protected clock(at: string): string {
    return smzFormatClock(at);
  }
}
