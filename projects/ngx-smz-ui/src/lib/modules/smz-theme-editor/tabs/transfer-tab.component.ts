/* eslint-disable max-len -- Tailwind classes in the template */
import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzButtonComponent, SmzTextareaDirective, SmzMessageComponent, SmzSelectButtonComponent } from '@ngx-smz/ui-kit';
import { SMZ_THEME_EDITOR_PATCH_FILE } from '../persistence/theme-editor-file-writer';
import { smzDraftIsEmpty } from '../serialization/theme-editor-draft';
import { smzExportThemeCss, smzExportThemeDtcg, smzExportThemeJson, smzExportThemeTs } from '../serialization/theme-editor-export';
import { smzImportTheme } from '../serialization/theme-editor-import';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorIssue } from '../theme-editor.models';
import { SMZ_TE_ACTIONS_CLASS, SMZ_TE_CODE_CLASS, SMZ_TE_HINT_CLASS, SMZ_TE_INLINE_CODE_CLASS, SMZ_TE_SECTION_CLASS, smzCopyText, smzDownloadText } from '../workflow/theme-editor-workflow.ui';
import { smzCountLabel, smzFileBaseName, smzPresetIdentifier, smzPresetNameOf } from '../workflow/theme-editor-workflow.util';

type ExportFormat = 'ts' | 'json' | 'dtcg' | 'css';

interface ExportFormatInfo {
  value: ExportFormat;
  label: string;
  type: string;
  hint: string;
}

const FORMATS: ExportFormatInfo[] = [
  { value: 'ts', label: 'TypeScript', type: 'text/typescript', hint: 'Formato canônico: é este arquivo que o app passa a .setTheme(appTheme).' },
  { value: 'json', label: 'JSON', type: 'application/json', hint: 'Formato do comando smz-theme apply, que reescreve o arquivo de tema do projeto.' },
  { value: 'dtcg', label: 'DTCG', type: 'application/json', hint: 'Formato de intercâmbio (Design Tokens Community Group). Valores por modo vão em $extensions.' },
  { value: 'css', label: 'CSS', type: 'text/css', hint: 'Variáveis CSS do tema, para colar em uma folha de estilo ou conferir o resultado.' },
];

/** Outcome of the last import, as the tab shows it. */
interface ImportOutcome {
  severity: 'error' | 'warn' | 'success';
  title: string;
  issues: SmzThemeEditorIssue[];
  /** `true` when the draft received tokens: the "Ver alterações" button is shown. */
  applied: boolean;
}

/**
 * Tab "Importar e exportar" of the theme editor. Exports the draft as a theme file in TypeScript, as the JSON of
 * `smz-theme apply`, as DTCG JSON and as CSS variables (copy and download). Imports any of the formats the
 * serialization reads, pasted or from a file; a refused import never changes the draft.
 */
@Component({
  selector: 'smz-theme-editor-transfer-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzButtonComponent, SmzTextareaDirective, SmzMessageComponent, SmzSelectButtonComponent],
  host: { class: 'contents' },
  template: `
    <h3 [class]="sectionClass"><span>Exportar</span><span class="normal-case tracking-normal">{{ changesLabel() }}</span></h3>
    <ui-select-button class="flex-none self-start" size="sm" aria-label="Formato" [options]="formats" optionLabel="label" optionValue="value" [allowEmpty]="false" [ngModel]="format()" (ngModelChange)="selectFormat($event)" />
    <div class="flex flex-none flex-wrap items-center justify-between gap-2">
      <span class="flex min-w-0 items-center gap-2"><i class="fa-regular fa-file text-ui-fg-muted" aria-hidden="true"></i><code [class]="codeClass">{{ fileName() }}</code></span>
      <span [class]="actionsClass">
        <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-regular fa-copy" data-smz-part="export-copy" [label]="copied() ? 'Copiado' : 'Copiar'" (click)="copy()"></button>
        <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-download" label="Baixar" data-smz-part="export-download" (click)="download()"></button>
      </span>
    </div>
    <pre data-smz-part="export-code" tabindex="0" [class]="preClass" [attr.aria-label]="'Conteúdo de ' + fileName()">{{ content() }}</pre>
    <p [class]="hintClass">{{ info().hint }}</p>

    <h3 class="mt-2" [class]="sectionClass"><span>Importar</span></h3>
    <div data-smz-part="import" class="flex flex-none flex-col gap-2 rounded-control border border-dashed border-ui-line-strong p-3">
      <textarea smzTextarea rows="5" class="font-ui-mono" spellcheck="false" aria-label="Tema a importar" placeholder="Cole aqui o conteúdo de um tema.json, de um arquivo DTCG ou de um arquivo de tema (.ts)" data-smz-part="import-text" [value]="text()" (input)="onText($event)"></textarea>
      <div [class]="actionsClass">
        <button smzButton type="button" size="sm" icon="fa-solid fa-upload" label="Importar" data-smz-part="import-run" [disabled]="text().trim() === ''" (click)="importText(text())"></button>
        <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-regular fa-file" label="Escolher arquivo" (click)="picker.click()"></button>
        <input #picker type="file" class="hidden" accept=".json,.ts,.mts,.js,.mjs,application/json" aria-label="Arquivo a importar" data-smz-part="import-file" (change)="onFile($event)" />
      </div>
      <span [class]="hintClass">Token fora do catálogo é descartado; referência inexistente ou valor inválido recusa o arquivo inteiro.</span>
    </div>

    @if (outcome(); as result) {
      <ui-message data-smz-part="import-result" [attr.data-state]="result.severity" [severity]="result.severity" [icon]="result.severity === 'success' ? 'fa-solid fa-check' : 'fa-solid fa-triangle-exclamation'">
        <strong class="block">{{ result.title }}</strong>
        @for (issue of result.issues; track $index) {
          <span class="block break-words">{{ issue.message }}</span>
        }
        @if (!result.applied) {
          <span class="block">Nada foi alterado no rascunho.</span>
        } @else {
          <span class="mt-2 block">
            <button smzButton type="button" outlined size="sm" severity="secondary" label="Ver alterações" (click)="editor.selectTab('changes')"></button>
          </span>
        }
      </ui-message>
    }
  `,
})
export class SmzThemeEditorTransferTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly formats = FORMATS;
  protected readonly sectionClass = SMZ_TE_SECTION_CLASS;
  protected readonly hintClass = SMZ_TE_HINT_CLASS;
  protected readonly codeClass = SMZ_TE_INLINE_CODE_CLASS;
  protected readonly preClass = SMZ_TE_CODE_CLASS;
  protected readonly actionsClass = SMZ_TE_ACTIONS_CLASS;

  protected readonly format = signal<ExportFormat>('ts');
  protected readonly copied = signal(false);
  protected readonly text = signal('');
  protected readonly outcome = signal<ImportOutcome | null>(null);

  protected readonly info = computed(() => FORMATS.find((item) => item.value === this.format()) ?? FORMATS[0]);
  protected readonly changesLabel = computed(() => smzCountLabel(this.editor.changeCount(), 'alteração', 'alterações'));

  protected readonly fileName = computed(() => {
    const format = this.format();
    if (format === 'ts') return smzFileBaseName(this.editor.themeFile);
    if (format === 'json') return SMZ_THEME_EDITOR_PATCH_FILE;

    return format === 'dtcg' ? 'tema.tokens.json' : 'tema.css';
  });

  protected readonly content = computed(() => {
    const draft = this.editor.draft();
    const format = this.format();
    if (format === 'json') return smzExportThemeJson(draft);
    if (format === 'dtcg') return smzExportThemeDtcg(draft);
    if (format === 'css') return smzExportThemeCss(this.editor.base(), draft);
    // The file extends the preset the draft sits on; over the default preset (or the theme of the app) it has no `extends`.
    const preset = smzPresetNameOf(this.editor.base());

    return smzExportThemeTs(draft, {
      exportName: this.editor.config.themeExport,
      ...(preset != null && preset !== 'default' ? { extends: smzPresetIdentifier(preset) } : {}),
    });
  });

  private readonly document = inject(DOCUMENT);

  protected selectFormat(format: ExportFormat | null): void {
    if (format == null) return;
    this.format.set(format);
    this.copied.set(false);
  }

  protected async copy(): Promise<void> {
    this.copied.set(await smzCopyText(this.content()));
  }

  protected download(): void {
    smzDownloadText(this.document, this.fileName(), this.content(), this.info().type);
  }

  protected onText(event: Event): void {
    this.text.set((event.target as HTMLTextAreaElement).value);
  }

  protected async onFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    // Cleared so that picking the same file again fires `change`.
    input.value = '';
    if (file == null) return;
    try {
      this.importText(await file.text(), file.name);
    }
    catch {
      this.outcome.set({ severity: 'error', title: `Não foi possível ler ${file.name}`, issues: [], applied: false });
    }
  }

  /** Validates the text against the catalog and merges the accepted tokens into the draft, as one history entry. */
  protected importText(source: string, fileName?: string): void {
    const failure = fileName != null ? `Não foi possível ler ${fileName}` : 'Não foi possível importar';
    const result = smzImportTheme(source);
    if (result.blocked || smzDraftIsEmpty(result.draft)) {
      this.outcome.set({ severity: 'error', title: failure, issues: result.issues, applied: false });

      return;
    }
    const refused = this.editor.loadDraft(result.draft, `Importar tema (${smzCountLabel(result.imported, 'token', 'tokens')})`, 'merge');
    if (refused.length > 0) {
      this.outcome.set({ severity: 'error', title: failure, issues: refused, applied: false });

      return;
    }
    const discarded = result.issues.length;
    const imported = smzCountLabel(result.imported, 'token importado', 'tokens importados');
    this.outcome.set({
      severity: discarded > 0 ? 'warn' : 'success',
      title: discarded > 0 ? `${imported}, ${smzCountLabel(discarded, 'descartado', 'descartados')}` : imported,
      issues: result.issues,
      applied: true,
    });
  }
}
