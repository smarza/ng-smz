/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { SMZ_TOKENS, SmzButtonComponent, SmzCatalogToken, SmzMessageComponent, SmzTagComponent, SmzThemeService } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorTokenControlComponent } from './token-control.component';
import { SmzThemeEditorTextFieldComponent } from './token-fields.component';
import { SMZ_TOKEN_LAYER_LABELS, SMZ_TOKEN_TYPE_LABELS, smzCanReference, smzReadReferenceInput, smzReferenceChain, smzSingleReference, smzTokenEditScope } from './token-values';

const MODE_LABELS = { light: 'claro', dark: 'escuro' } as const;

let nextList = 0;

/**
 * Card of the selected token, under its row: path, type and layer, description, how the value is resolved, the
 * control of its type and the field that points the token to another token.
 */
@Component({
  selector: 'smz-theme-editor-token-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzMessageComponent, SmzTagComponent, SmzThemeEditorTextFieldComponent, SmzThemeEditorTokenControlComponent],
  host: { class: 'block' },
  template: `
    <div data-smz-part="token-editor" [attr.data-token]="token().path" class="mb-2.5 mt-1 flex flex-col border font-ui bg-ui-theme-editor-control border-ui-theme-editor-control rounded-ui-theme-editor-control p-ui-theme-editor-control gap-ui-theme-editor-control">
      <div class="flex flex-wrap items-center gap-1.5">
        <code data-smz-part="token-path" class="break-all font-ui-mono text-ui-sm text-ui-fg font-ui-theme-editor-control-path">{{ token().path }}</code>
        <ui-tag severity="secondary" [rounded]="true" [value]="typeLabel()" />
        <ui-tag severity="secondary" [rounded]="true" [value]="layerLabel()" />
        @if (changed()) {
          <ui-tag severity="warning" [rounded]="true" value="alterado" />
          <button smzButton type="button" text size="sm" severity="secondary" icon="fa-solid fa-arrow-rotate-left" label="Restaurar" data-smz-part="token-editor-reset" (click)="reset()"></button>
        }
      </div>
      <p class="m-0 text-ui-sm text-ui-fg-muted">{{ token().$description }}</p>
      @if (token().$deprecated; as deprecated) {
        <ui-message severity="warn" [text]="'Token mantido por compatibilidade. ' + deprecated" />
      }
      <div data-smz-part="token-chain" aria-label="Como o valor é resolvido" class="flex flex-wrap items-center gap-1.5 font-ui-mono text-ui-xs text-ui-fg">
        @for (step of chain(); track $index) {
          <code class="break-all">{{ step }}</code>
          @if (!$last) {
            <span aria-hidden="true" class="text-ui-fg-subtle">→</span>
          }
        }
      </div>

      <smz-theme-editor-token-control [token]="token()" [scope]="scope()" (refused)="error.set($event)" />

      <div class="flex">
        <smz-theme-editor-text-field label="Referência a outro token" [value]="reference()" [placeholder]="placeholder()" [invalid]="error() !== null" [list]="listId" (entered)="setReference($event)" />
      </div>
      <datalist [id]="listId">
        @for (option of references(); track option) {
          <option [value]="option"></option>
        }
      </datalist>
      @if (error(); as message) {
        <ui-message data-smz-part="token-error" severity="error" icon="fa-solid fa-triangle-exclamation" [text]="message" />
      }
      <p data-smz-part="token-meta" class="m-0 text-ui-xs text-ui-fg-muted">
        @if (scope() === 'both') {
          Vale nos dois modos.
        }
        @else {
          Editando o valor do modo <b>{{ modeLabel() }}</b>; o outro modo tem valor próprio.
        }
        Variável: <code class="font-ui-mono">{{ token().cssVar }}</code>
      </p>
    </div>
  `,
})
export class SmzThemeEditorTokenEditorComponent {
  public readonly token = input.required<SmzCatalogToken>();

  protected readonly listId = `smz-theme-editor-references-${(nextList += 1)}`;
  /** Message of the last refused value (a control or the reference field), until a value is accepted. */
  protected readonly error = signal<string | null>(null);

  private readonly editor = inject(SmzThemeEditorService);
  private readonly mode = inject(SmzThemeService).mode;

  protected readonly typeLabel = computed(() => SMZ_TOKEN_TYPE_LABELS[this.token().$type]);
  protected readonly layerLabel = computed(() => SMZ_TOKEN_LAYER_LABELS[this.token().layer]);
  protected readonly modeLabel = computed(() => MODE_LABELS[this.mode()]);
  protected readonly changed = computed(() => this.editor.changedPaths().has(this.token().path));
  protected readonly raw = computed(() => this.editor.rawValue(this.token().path, this.mode()));

  protected readonly scope = computed(() => {
    const path = this.token().path;

    return smzTokenEditScope(this.token(), this.editor.rawValue(path, 'light'), this.editor.rawValue(path, 'dark'), this.mode());
  });

  protected readonly chain = computed(() => {
    const mode = this.mode();

    return smzReferenceChain(this.token().path, (path) => this.editor.rawValue(path, mode), (path) => this.editor.resolvedValue(path, mode));
  });

  /** Text of the reference field: the raw value when it is one reference, empty otherwise. */
  protected readonly reference = computed(() => (smzSingleReference(this.raw()) == null ? '' : this.raw()));

  /** Tokens this one may point to: same type, same or earlier layer. */
  protected readonly references = computed(() => {
    const token = this.token();

    return SMZ_TOKENS.filter((item) => smzCanReference(token, item)).map((item) => `{${item.path}}`);
  });

  protected readonly placeholder = computed(() => this.references()[0] ?? '{caminho.do.token}');

  protected setReference(text: string): void {
    if (text.trim() === '') return;
    const token = this.token();
    const result = smzReadReferenceInput(token, text, SMZ_TOKENS);
    if (result.value == null) {
      this.error.set(result.message);

      return;
    }
    const issues = this.editor.setToken(token.path, result.value, this.scope(), `${token.path} → ${result.value}`);
    this.error.set(issues[0]?.message ?? null);
  }

  protected reset(): void {
    this.error.set(null);
    this.editor.resetToken(this.token().path, 'both');
  }
}
