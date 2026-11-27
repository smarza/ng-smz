/* eslint-disable max-len -- Tailwind classes in the template */
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SmzButtonComponent, SmzMessageComponent } from '@ngx-smz/ui-kit';
import { SmzThemeEditorSaveResult, SmzThemeFileHandle, smzSaveThemeDraft, smzThemeEditorCliFallback, smzThemeFileAccessSupported } from '../persistence/theme-editor-file-writer';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SMZ_THEME_EDITOR_DRAFT_STORAGE } from '../state/theme-editor.tokens';
import {
  SMZ_TE_ACTIONS_CLASS,
  SMZ_TE_CODE_CLASS,
  SMZ_TE_HINT_CLASS,
  SMZ_TE_INLINE_CODE_CLASS,
  SMZ_TE_SECTION_CLASS,
  SMZ_THEME_EDITOR_FILE_HOST,
  smzCopyText,
  smzDownloadText,
} from '../workflow/theme-editor-workflow.ui';
import { smzCountLabel, smzFileBaseName, smzFormatClock, smzFormatDateTime } from '../workflow/theme-editor-workflow.util';

/** What the block of the theme file shows. */
type SaveView = 'idle' | 'written' | 'denied' | 'refused' | 'failed' | 'unsupported';

/**
 * Tab "Salvar" of the theme editor. Shows the draft kept in the browser (restore, discard) and writes the draft
 * into the theme file of the project through the File System Access API. Where the browser cannot write, or the
 * write fails, it gives the `smz-theme apply` command and the JSON to download.
 */
@Component({
  selector: 'smz-theme-editor-save-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, SmzButtonComponent, SmzMessageComponent],
  host: { class: 'contents' },
  template: `
    <h3 [class]="sectionClass"><span>Rascunho no navegador</span></h3>
    @if (editor.changeCount() > 0) {
      <ui-message data-smz-part="save-draft" [attr.data-state]="editor.status()" [severity]="editor.status() === 'saved' ? 'success' : 'warn'" [icon]="editor.status() === 'saved' ? 'fa-solid fa-check' : 'fa-solid fa-triangle-exclamation'">
        <strong class="block">{{ editor.status() === 'saved' ? 'Rascunho igual ao arquivo' : 'Rascunho não salvo' }} · {{ changesLabel() }}</strong>
        <span class="block">
          @if (restoredLabel(); as restored) {
            Restaurado do navegador (guardado em {{ restored }}).
          }
          @if (storage) {
            Guardado automaticamente a cada edição. Recarregar a página não perde o trabalho.
          } @else {
            Este editor não guarda o rascunho entre recargas da página.
          }
        </span>
        <span class="mt-2 block">
          <button smzButton type="button" outlined size="sm" severity="danger" label="Descartar rascunho" data-smz-part="save-discard" (click)="discard()"></button>
        </span>
      </ui-message>
    } @else if (stored()) {
      <ui-message severity="info" icon="fa-solid fa-circle-info" data-smz-part="save-draft" data-state="stored">
        <strong class="block">Há um rascunho guardado neste navegador</strong>
        <span class="block">{{ storedLabel() }} Ele não está aplicado.</span>
        <span class="mt-2" [class]="actionsClass">
          <button smzButton type="button" size="sm" label="Restaurar rascunho" data-smz-part="save-restore" (click)="restore()"></button>
          <button smzButton type="button" outlined size="sm" severity="danger" label="Descartar rascunho" data-smz-part="save-discard" (click)="discard()"></button>
        </span>
      </ui-message>
    } @else {
      <ui-message severity="info" icon="fa-solid fa-circle-info" data-smz-part="save-draft" data-state="clean">
        <strong class="block">Sem rascunho</strong>
        @if (storage; as store) {
          <span class="block">O rascunho é criado na primeira edição e guardado no <code [class]="codeClass">localStorage</code> (<code [class]="codeClass">{{ store.key }}</code>).</span>
        } @else {
          <span class="block">O rascunho é criado na primeira edição e vale só enquanto a página estiver aberta.</span>
        }
      </ui-message>
    }

    <h3 class="mt-2" [class]="sectionClass"><span>Arquivo de tema do projeto</span></h3>
    <span class="flex flex-none items-center gap-2"><i class="fa-regular fa-file text-ui-fg-muted" aria-hidden="true"></i><code [class]="codeClass">{{ editor.themeFile }}</code></span>

    @switch (view()) {
      @case ('unsupported') {
        <ui-message severity="warn" icon="fa-solid fa-circle-info" data-smz-part="save-result" data-state="unsupported">
          <strong class="block">Este navegador não grava arquivos direto</strong>
          <span class="block">A File System Access API existe no Chrome e no Edge, em página segura. Baixe o tema e aplique pela CLI, que reescreve o arquivo de tema:</span>
        </ui-message>
        <ng-container [ngTemplateOutlet]="cli" />
      }
      @case ('written') {
        <ui-message severity="success" icon="fa-solid fa-check" data-smz-part="save-result" data-state="written">
          <strong class="block">Salvo em {{ writtenFile() }}</strong>
          <span class="block">{{ savedLabel() }} Só o bloco <code [class]="codeClass">defineSmzTheme(&#123;…&#125;)</code> foi reescrito; o servidor de desenvolvimento recarrega o tema.</span>
        </ui-message>
      }
      @case ('denied') {
        <ui-message severity="error" icon="fa-solid fa-lock" data-smz-part="save-result" data-state="denied">
          <strong class="block">Permissão negada</strong>
          <span class="block">O arquivo {{ fileBaseName }} não foi alterado. O rascunho continua guardado neste navegador.</span>
          <span class="mt-2 block">
            <button smzButton type="button" outlined size="sm" severity="secondary" label="Tentar de novo" [loading]="saving()" (click)="save()"></button>
          </span>
        </ui-message>
        <ng-container [ngTemplateOutlet]="cli" />
      }
      @case ('refused') {
        <ui-message severity="error" icon="fa-solid fa-triangle-exclamation" data-smz-part="save-result" data-state="refused">
          <strong class="block">O editor não consegue reescrever {{ writtenFile() }}</strong>
          @for (issue of resultIssues(); track $index) {
            <span class="block break-words">{{ issue.message }}</span>
          }
          <span class="block">O arquivo não foi alterado.</span>
          <span class="mt-2 block">
            <button smzButton type="button" outlined size="sm" severity="secondary" label="Escolher outro arquivo" [loading]="saving()" (click)="save(true)"></button>
          </span>
        </ui-message>
        <ng-container [ngTemplateOutlet]="cli" />
      }
      @case ('failed') {
        <ui-message severity="error" icon="fa-solid fa-triangle-exclamation" data-smz-part="save-result" data-state="failed">
          <strong class="block">Não foi possível gravar o arquivo</strong>
          <span class="block break-words">{{ failureMessage() }}</span>
          <span class="mt-2 block">
            <button smzButton type="button" outlined size="sm" severity="secondary" label="Tentar de novo" [loading]="saving()" (click)="save()"></button>
          </span>
        </ui-message>
        <ng-container [ngTemplateOutlet]="cli" />
      }
      @default {
        <div data-smz-part="save-result" data-state="idle" [class]="actionsClass">
          <button smzButton type="button" icon="fa-regular fa-floppy-disk" data-smz-part="save-run" [label]="'Salvar em ' + fileBaseName" [disabled]="editor.status() !== 'draft'" [loading]="saving()" (click)="save()"></button>
          <span [class]="hintClass">{{ idleHint() }}</span>
        </div>
      }
    }

    <ng-template #cli>
      <pre data-smz-part="save-command" tabindex="0" aria-label="Comando da CLI" [class]="preClass">{{ fallback().command }}</pre>
      <div [class]="actionsClass">
        <button smzButton type="button" size="sm" icon="fa-solid fa-download" data-smz-part="save-download" [label]="'Baixar ' + fallback().jsonFileName" [disabled]="editor.changeCount() === 0" (click)="downloadJson()"></button>
        <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-regular fa-copy" data-smz-part="save-copy" [label]="copied() ? 'Comando copiado' : 'Copiar comando'" (click)="copyCommand()"></button>
      </div>
      @if (editor.diff().density || editor.diff().scale) {
        <p [class]="hintClass">O comando aplica só os tokens: a densidade e a escala do rascunho precisam ser escritas à mão no arquivo de tema (<code [class]="codeClass">density</code>, <code [class]="codeClass">base.scale</code>).</p>
      }
    </ng-template>
  `,
})
export class SmzThemeEditorSaveTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly storage = inject(SMZ_THEME_EDITOR_DRAFT_STORAGE);
  protected readonly sectionClass = SMZ_TE_SECTION_CLASS;
  protected readonly hintClass = SMZ_TE_HINT_CLASS;
  protected readonly codeClass = SMZ_TE_INLINE_CODE_CLASS;
  protected readonly preClass = SMZ_TE_CODE_CLASS;
  protected readonly actionsClass = SMZ_TE_ACTIONS_CLASS;
  protected readonly fileBaseName = smzFileBaseName(this.editor.themeFile);

  protected readonly saving = signal(false);
  protected readonly copied = signal(false);
  protected readonly result = signal<SmzThemeEditorSaveResult | null>(null);

  private readonly document = inject(DOCUMENT);
  private readonly host = inject(SMZ_THEME_EDITOR_FILE_HOST);
  private readonly supported = smzThemeFileAccessSupported(this.host);
  /** Bumped after an action on the storage, which is not a signal. */
  private readonly storageRead = signal(0);
  private readonly saved = signal<{ at: Date; changes: number } | null>(null);
  /** Kept after a successful save: the next one skips the file picker. */
  private handle: SmzThemeFileHandle | undefined;

  protected readonly changesLabel = computed(() => smzCountLabel(this.editor.changeCount(), 'alteração', 'alterações'));
  protected readonly restoredLabel = computed(() => smzFormatDateTime(this.editor.restoredAt()));
  protected readonly fallback = computed(() => smzThemeEditorCliFallback(this.editor.draft(), this.editor.themeFile));

  /** Draft in the storage that is not the one in edit (the app turned `restoreDraft` off, or the restore was refused). */
  protected readonly stored = computed(() => {
    this.storageRead();
    this.editor.draft();

    return this.storage?.read() ?? null;
  });

  protected readonly storedLabel = computed(() => {
    const stored = this.stored();
    if (stored == null) return '';
    const when = smzFormatDateTime(stored.savedAt);
    const count = smzCountLabel(Object.keys(stored.draft.overrides).length, 'token alterado', 'tokens alterados');

    return when === '' ? `${count}.` : `${count}, de ${when}.`;
  });

  protected readonly view = computed<SaveView>(() => {
    const result = this.result();
    if (result?.status === 'written') return this.editor.status() === 'saved' ? 'written' : 'idle';
    if (result?.status === 'denied' || result?.status === 'refused' || result?.status === 'failed' || result?.status === 'unsupported') return result.status;

    return this.supported ? 'idle' : 'unsupported';
  });

  protected readonly writtenFile = computed(() => {
    const result = this.result();

    return result != null && 'fileName' in result ? result.fileName : this.fileBaseName;
  });

  protected readonly resultIssues = computed(() => {
    const result = this.result();

    return result?.status === 'refused' ? result.issues : [];
  });

  protected readonly failureMessage = computed(() => {
    const result = this.result();

    return result?.status === 'failed' ? result.message : '';
  });

  protected readonly savedLabel = computed(() => {
    const saved = this.saved();
    if (saved == null) return '';

    return `${smzCountLabel(saved.changes, 'alteração gravada', 'alterações gravadas')} às ${smzFormatClock(saved.at)}.`;
  });

  protected readonly idleHint = computed(() => {
    if (this.result()?.status === 'cancelled') return 'Nenhum arquivo foi escolhido.';
    if (this.editor.changeCount() === 0) return 'Nada para salvar.';
    if (this.editor.status() === 'saved') return 'Tudo gravado.';

    return this.handle != null ? 'Grava de novo no mesmo arquivo.' : 'O navegador vai pedir o arquivo e a permissão para editá-lo.';
  });

  /** Writes the draft into the theme file. `pickAgain` forgets the file of the previous save. */
  protected async save(pickAgain: boolean = false): Promise<void> {
    if (this.saving()) return;
    if (pickAgain) this.handle = undefined;
    this.saving.set(true);
    const changes = this.editor.changeCount();
    const result = await smzSaveThemeDraft({ draft: this.editor.draft(), themeFile: this.editor.themeFile, handle: this.handle, host: this.host });
    this.saving.set(false);
    if (result.status === 'written') {
      this.handle = result.handle;
      this.saved.set({ at: new Date(), changes });
      this.editor.markSaved();
    }
    else if (result.status === 'denied') {
      // A handle whose permission was revoked would be refused again: the next attempt asks for the file.
      this.handle = undefined;
    }
    this.result.set(result);
  }

  protected restore(): void {
    this.editor.restoreDraft();
    this.storageRead.update((count) => count + 1);
  }

  protected discard(): void {
    this.editor.discardDraft();
    this.result.set(null);
    this.storageRead.update((count) => count + 1);
  }

  protected downloadJson(): void {
    const fallback = this.fallback();
    smzDownloadText(this.document, fallback.jsonFileName, fallback.json, 'application/json');
  }

  protected async copyCommand(): Promise<void> {
    this.copied.set(await smzCopyText(this.fallback().command));
  }
}
