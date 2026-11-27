/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, untracked } from '@angular/core';
import { SmzButtonComponent, SmzMessageComponent, SmzTagComponent, SmzThemeService } from '@ngx-smz/ui-kit';
import { smzThemeEditorGoToToken } from '../preview/theme-editor-go-to-token';
import { smzThemeEditorComponentLabel } from '../preview/theme-editor-inspector';
import { SmzThemeEditorPickerService } from '../preview/theme-editor-picker.service';
import { SmzThemeEditorService } from '../state/theme-editor.service';

interface InspectorRow {
  path: string;
  /** Path after the prefix of the group. */
  label: string;
  /** Raw value in the mode in edit, references kept. */
  raw: string;
  /** Resolved colour for the swatch; `null` for a token that is not a colour. */
  swatch: string | null;
  changed: boolean;
}

interface InspectorGroup {
  prefix: string;
  rows: InspectorRow[];
}

/**
 * Tab "Inspetor" of the theme editor: picks an element of the app and lists the component tokens that style it,
 * by part and variant, with the current values. A row leads to the token in the "Tokens" tab.
 */
@Component({
  selector: 'smz-theme-editor-inspector-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzMessageComponent, SmzTagComponent],
  host: { class: 'contents' },
  template: `
    <div data-smz-part="inspector-actions" class="flex flex-none flex-wrap items-center gap-2">
      <button smzButton type="button" size="sm" icon="fa-solid fa-crosshairs" data-smz-part="inspector-pick" [outlined]="!picker.active()" [attr.aria-pressed]="picker.active()" [label]="picker.active() ? 'Selecionando: clique num componente do app' : 'Selecionar elemento'" (click)="picker.toggle()"></button>
      @if (selection() != null) {
        <button smzButton type="button" text size="sm" severity="secondary" icon="fa-solid fa-xmark" label="Limpar" data-smz-part="inspector-clear" (click)="picker.clear()"></button>
      }
    </div>

    @if (picker.missed()) {
      <ui-message class="flex-none" severity="warn" icon="fa-solid fa-triangle-exclamation" text="Nenhum token de componente estiliza esse elemento. Clique em uma parte de um componente das bibliotecas (data-smz-part)." />
    }

    @if (selection(); as current) {
      <ui-message class="flex-none" severity="info" icon="fa-solid fa-crosshairs" data-smz-part="inspector-summary">
        <span class="flex flex-col gap-1">
          <span class="font-ui-mono text-ui-fg">{{ componentLabel() }}</span>
          <span>Parte <code class="font-ui-mono">data-smz-part="{{ current.part }}"</code>. {{ current.matchedPart ? 'Os tokens abaixo são os que estilizam este elemento, agrupados por parte e variante.' : 'A parte não tem tokens próprios: abaixo estão todos os tokens do componente.' }}</span>
        </span>
      </ui-message>

      @for (group of groups(); track group.prefix) {
        <section data-smz-part="inspector-group" class="flex flex-none flex-col gap-1">
          <h3 class="m-0 flex items-center justify-between gap-2 text-ui-xs uppercase tracking-wide text-ui-fg-muted">
            <span class="min-w-0 truncate font-ui-mono normal-case">{{ group.prefix }}</span>
            <span class="flex-none">{{ group.rows.length }} {{ group.rows.length === 1 ? 'token' : 'tokens' }}</span>
          </h3>
          @for (row of group.rows; track row.path) {
            <button type="button" data-smz-part="inspector-row" [attr.data-token]="row.path" [attr.title]="'Ir para o token ' + row.path"
              class="flex w-full min-w-0 cursor-pointer items-center gap-ui-theme-editor-inspector-row rounded-ui-theme-editor-inspector-row border-0 bg-transparent px-ui-theme-editor-inspector-row-x py-ui-theme-editor-inspector-row-y text-left font-ui text-ui-sm text-ui-fg hover:bg-ui-theme-editor-inspector-row-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ui-focus"
              (click)="goTo(row.path)">
              <span aria-hidden="true" data-smz-part="inspector-swatch" class="box-border flex-none size-ui-theme-editor-inspector-swatch-size rounded-ui-theme-editor-inspector-swatch" [class]="row.swatch == null ? 'invisible' : 'border border-ui-theme-editor-inspector-swatch'" [style.background]="row.swatch"></span>
              <span class="min-w-0 flex-1 truncate font-ui-mono">{{ row.label }}</span>
              @if (row.changed) {
                <ui-tag class="flex-none" severity="warning" value="alterado" />
              }
              <span class="w-2/5 min-w-0 flex-none truncate text-right font-ui-mono text-ui-xs text-ui-fg-muted">{{ row.raw }}</span>
            </button>
          }
        </section>
      }
    } @else {
      <div data-smz-part="inspector-empty" class="flex flex-none flex-col items-center gap-2 rounded-control border border-dashed border-ui-line-strong px-3 py-6 text-center text-ui-sm text-ui-fg-muted">
        <span class="text-ui-fg">Nenhum componente selecionado</span>
        <span>Ligue "Selecionar elemento" e clique em qualquer parte do app: botão, campo, linha da tabela, tag, topbar ou menu. Esc cancela.</span>
      </div>
    }
  `,
})
export class SmzThemeEditorInspectorTabComponent {
  protected readonly picker = inject(SmzThemeEditorPickerService);
  private readonly editor = inject(SmzThemeEditorService);
  private readonly theme = inject(SmzThemeService);

  protected readonly selection = this.picker.selection;
  protected readonly componentLabel = computed(() => smzThemeEditorComponentLabel(this.selection()?.component ?? ''));

  protected readonly groups = computed<InspectorGroup[]>(() => {
    const selection = this.selection();
    if (selection == null) return [];
    const mode = this.theme.mode();
    // Read here so the values follow every edit of the draft.
    this.editor.theme();

    return selection.groups.map((group) => ({
      prefix: group.prefix,
      rows: group.tokens.map((item) => ({
        path: item.path,
        label: item.path === group.prefix ? item.path : item.path.slice(group.prefix.length + 1),
        raw: this.editor.rawValue(item.path, mode),
        swatch: item.$type === 'color' ? this.editor.resolvedValue(item.path, mode) : null,
        changed: this.editor.isChanged(item.path),
      })),
    }));
  });

  constructor() {
    // The outline of the selected element and the picker exist only while this tab is on screen in an open editor.
    effect(() => {
      const open = this.editor.isOpen();
      untracked(() => {
        if (open) this.picker.attach();
        else this.picker.detach();
      });
    });
    inject(DestroyRef).onDestroy(() => this.picker.detach());
  }

  protected goTo(path: string): void {
    smzThemeEditorGoToToken(this.editor, path);
  }
}
