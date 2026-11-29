/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SmzMessageComponent, SmzSeverity, SmzTagComponent, SmzThemeMode, SmzThemeService } from '@ngx-smz/ui-kit';
import {
  SmzThemeEditorContrastLevel,
  smzThemeEditorContrastFails,
  smzThemeEditorContrastLabel,
  smzThemeEditorContrastLevel,
  smzThemeEditorContrastPairs,
  smzThemeEditorSortContrastPairs,
} from '../shared/theme-editor-contrast';
import { smzThemeEditorGoToToken } from '../preview/theme-editor-go-to-token';
import { SmzThemeEditorService } from '../state/theme-editor.service';

interface ContrastBadge {
  text: string;
  severity: SmzSeverity;
}

interface ContrastRow {
  text: string;
  background: string;
  /** Below AA in the mode in edit. */
  fails: boolean;
  /** Resolved colours in the mode in edit, for the "Aa" sample. */
  sampleColor: string;
  sampleBackground: string;
  light: ContrastBadge;
  dark: ContrastBadge;
}

const MODE_LABEL: Record<SmzThemeMode, string> = { light: 'claro', dark: 'escuro' };

const LEVEL_SEVERITY: Record<SmzThemeEditorContrastLevel, SmzSeverity> = { pass: 'success', large: 'warning', fail: 'danger', unknown: 'secondary' };

const badge = (prefix: string, ratio: number | null): ContrastBadge => ({ text: `${prefix} ${smzThemeEditorContrastLabel(ratio)}`, severity: LEVEL_SEVERITY[smzThemeEditorContrastLevel(ratio)] });

/**
 * Tab "Contraste" of the theme editor: the text and background pairs the catalog declares (`$contrast`), with the
 * WCAG ratio of the theme in edit in both modes, lowest first. The counter of the tab is kept by the toolbar, which
 * is on screen whatever the active tab is.
 */
@Component({
  selector: 'smz-theme-editor-contrast-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzMessageComponent, SmzTagComponent],
  host: { class: 'contents' },
  template: `
    @if (failing().length > 0) {
      <ui-message class="flex-none" severity="error" icon="fa-solid fa-triangle-exclamation" data-smz-part="contrast-summary" data-state="fail">
        <span class="flex min-w-0 flex-col gap-1">
          <span class="text-ui-fg">{{ failing().length }} {{ failing().length === 1 ? 'par' : 'pares' }} abaixo de AA no modo {{ modeLabel() }}</span>
          @for (row of failing(); track row.text) {
            <span class="break-all font-ui-mono text-ui-xs">{{ row.text }} sobre {{ row.background }}</span>
          }
        </span>
      </ui-message>
    } @else {
      <ui-message class="flex-none" severity="success" icon="fa-solid fa-check" data-smz-part="contrast-summary" data-state="pass" [text]="'Todos os pares passam em AA no modo ' + modeLabel()" />
    }

    @if (otherFailures() > 0) {
      <p class="m-0 flex-none text-ui-sm text-ui-fg-muted">No modo {{ otherLabel() }}: {{ otherFailures() }} abaixo de AA.</p>
    }

    <h3 class="m-0 flex flex-none items-center justify-between gap-2 text-ui-xs uppercase tracking-wide text-ui-fg-muted">
      <span>Pares declarados no catálogo</span>
      <span>{{ rows().length }}</span>
    </h3>

    @for (row of rows(); track row.text) {
      <div data-smz-part="contrast-pair" [attr.data-state]="row.fails ? 'fail' : 'pass'"
        class="flex flex-none flex-wrap items-center gap-ui-theme-editor-contrast-pair rounded-ui-theme-editor-contrast-pair border p-ui-theme-editor-contrast-pair"
        [class]="row.fails ? 'border-ui-theme-editor-contrast-pair-fail' : 'border-ui-theme-editor-contrast-pair'">
        <span aria-hidden="true" data-smz-part="contrast-sample"
          class="box-border flex flex-none items-center justify-center h-ui-theme-editor-contrast-sample w-ui-theme-editor-contrast-sample rounded-ui-theme-editor-contrast-sample border border-ui-theme-editor-contrast-sample font-ui-theme-editor-contrast-sample"
          [style.background]="row.sampleBackground" [style.color]="row.sampleColor">Aa</span>
        <span class="flex min-w-0 flex-1 basis-48 flex-col items-start gap-1 text-ui-xs">
          <button type="button" [attr.title]="'Ir para o token ' + row.text" class="cursor-pointer break-words border-0 bg-transparent p-0 text-left font-ui-mono text-ui-xs text-ui-fg hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ui-focus" (click)="goTo(row.text)">{{ row.text }}</button>
          <span class="break-words text-ui-fg-muted">sobre <span class="font-ui-mono">{{ row.background }}</span></span>
        </span>
        <span class="ml-auto flex flex-none flex-col items-end gap-1">
          <ui-tag [severity]="row.light.severity" [value]="row.light.text" />
          <ui-tag [severity]="row.dark.severity" [value]="row.dark.text" />
        </span>
      </div>
    } @empty {
      <p class="m-0 flex-none text-ui-sm text-ui-fg-muted">O catálogo não declara pares de texto e fundo.</p>
    }

    <p class="m-0 flex-none text-ui-sm text-ui-fg-muted">WCAG 2.1 AA: 4,5:1 para texto normal, 3:1 para texto grande e ícones. O mesmo cálculo roda como teste nos presets oficiais e como aviso em desenvolvimento no tema do app.</p>
  `,
})
export class SmzThemeEditorContrastTabComponent {
  private readonly editor = inject(SmzThemeEditorService);
  private readonly theme = inject(SmzThemeService);

  private readonly pairs = computed(() => smzThemeEditorContrastPairs(this.editor.theme()));
  private readonly other = computed<SmzThemeMode>(() => (this.theme.mode() === 'light' ? 'dark' : 'light'));

  protected readonly modeLabel = computed(() => MODE_LABEL[this.theme.mode()]);
  protected readonly otherLabel = computed(() => MODE_LABEL[this.other()]);

  protected readonly rows = computed<ContrastRow[]>(() => {
    const mode = this.theme.mode();

    return smzThemeEditorSortContrastPairs(this.pairs(), mode).map((pair) => ({
      text: pair.text,
      background: pair.background,
      fails: smzThemeEditorContrastFails(pair, mode),
      sampleColor: this.editor.resolvedValue(pair.text, mode),
      sampleBackground: this.editor.resolvedValue(pair.background, mode),
      light: badge('Claro', pair.ratios.light),
      dark: badge('Escuro', pair.ratios.dark),
    }));
  });

  protected readonly failing = computed(() => this.rows().filter((row) => row.fails));
  protected readonly otherFailures = computed(() => this.pairs().filter((pair) => smzThemeEditorContrastFails(pair, this.other())).length);

  protected goTo(path: string): void {
    smzThemeEditorGoToToken(this.editor, path);
  }
}
