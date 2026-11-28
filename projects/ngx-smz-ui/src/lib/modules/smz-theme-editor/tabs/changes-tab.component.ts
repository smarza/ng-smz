/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SmzButtonComponent, SmzThemeMode, SmzThemeService, SmzTooltipDirective, smzLiteralTokenValue } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SMZ_TE_EMPTY_CLASS, SMZ_TE_INLINE_CODE_CLASS, SMZ_TE_SWATCH_CLASS } from '../workflow/theme-editor-workflow.ui';
import { SmzThemeChangeGroup, smzCountLabel, smzDraftWithoutPaths, smzGroupThemeChanges } from '../workflow/theme-editor-workflow.util';

const MODE_LABEL: Record<SmzThemeMode, string> = { light: 'Claro', dark: 'Escuro' };
const LAYER_LABEL: Record<string, string> = { semantic: 'Semânticos', primitive: 'Primitivos' };
const LAYER_NAME: Record<string, string> = { semantic: 'semânticos', primitive: 'primitivos' };

/**
 * Tab "Alterações" of the theme editor: what the draft changes against the base theme, grouped by layer and by
 * component, with the value before and after in each mode. Restores one token, one group or everything.
 */
@Component({
  selector: 'smz-theme-editor-changes-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzTooltipDirective],
  host: { class: 'contents' },
  template: `
    @if (editor.changeCount() === 0) {
      <div data-smz-part="changes-empty" [class]="emptyClass">
        <strong class="text-ui-fg">Nenhuma alteração ainda</strong>
        <span>O tema é igual ao tema de partida (<code [class]="codeClass">{{ editor.base().name }}</code>). Edite um token na aba Tokens, gere uma paleta ou escolha um preset.</span>
      </div>
    } @else {
      <div data-smz-part="changes-summary" class="flex flex-none flex-wrap items-center justify-between gap-2 text-ui-sm">
        <span><strong>{{ editor.changeCount() }}</strong> {{ editor.changeCount() === 1 ? 'alteração' : 'alterações' }} em relação a <code [class]="codeClass">{{ editor.base().name }}</code></span>
        <button smzButton type="button" outlined size="sm" severity="danger" icon="fa-solid fa-rotate-left" label="Restaurar tudo" data-smz-part="changes-reset-all" (click)="editor.resetAll('Restaurar tudo')"></button>
      </div>

      @if (editor.diff().density || editor.diff().scale) {
        <section data-smz-part="changes-group" data-group="config" class="flex-none rounded-control border border-ui-line">
          <header class="flex items-center justify-between gap-2 rounded-t-control border-b border-ui-line bg-ui-surface-0 py-2 pl-2.5 pr-1 text-ui-sm">
            <strong>Configuração</strong>
          </header>
          @if (editor.diff().density; as density) {
            <div data-smz-part="changes-row" class="flex items-start gap-1.5 py-2 pl-2.5 pr-1">
              <div class="flex min-w-0 flex-1 flex-col gap-1">
                <code [class]="codeClass">density</code>
                <div class="flex flex-wrap items-center gap-1.5 font-ui-mono text-ui-xs text-ui-fg-muted">
                  <del>{{ density.before }}</del><span aria-hidden="true">→</span><ins class="text-ui-fg no-underline"><strong>{{ density.after }}</strong></ins>
                </div>
              </div>
              <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-rotate-left" aria-label="Restaurar densidade" smzTooltip="Restaurar densidade" (click)="editor.setDensity(undefined, 'Restaurar densidade')"></button>
            </div>
          }
          @if (editor.diff().scale; as scale) {
            <div data-smz-part="changes-row" class="flex items-start gap-1.5 border-ui-line py-2 pl-2.5 pr-1" [class.border-t]="!!editor.diff().density">
              <div class="flex min-w-0 flex-1 flex-col gap-1">
                <code [class]="codeClass">base.scale</code>
                <div class="flex flex-wrap items-center gap-1.5 font-ui-mono text-ui-xs text-ui-fg-muted">
                  <del>{{ scale.before }}</del><span aria-hidden="true">→</span><ins class="text-ui-fg no-underline"><strong>{{ scale.after }}</strong></ins>
                </div>
              </div>
              <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-rotate-left" aria-label="Restaurar escala" smzTooltip="Restaurar escala" (click)="editor.setScale(undefined, 'Restaurar escala')"></button>
            </div>
          }
        </section>
      }

      @for (group of groups(); track group.key) {
        <section data-smz-part="changes-group" [attr.data-group]="group.key" class="flex-none rounded-control border border-ui-line">
          <header class="flex items-center justify-between gap-2 rounded-t-control border-b border-ui-line bg-ui-surface-0 py-1 pl-2.5 pr-1 text-ui-sm">
            <strong class="min-w-0 truncate">
              @if (group.layer === 'component') {
                Componente <code [class]="codeClass">{{ group.key }}</code>
              } @else {
                {{ layerLabel(group) }}
              }
              · {{ group.rows.length }}
            </strong>
            <button smzButton type="button" text size="sm" severity="secondary" icon="fa-solid fa-rotate-left" class="flex-none" data-smz-part="changes-reset-group" [label]="group.layer === 'component' ? 'Restaurar componente' : 'Restaurar camada'" (click)="resetGroup(group)"></button>
          </header>
          @for (row of group.rows; track row.path) {
            <div data-smz-part="changes-row" [attr.data-path]="row.path" class="flex items-start gap-1.5 border-ui-line py-2 pl-2.5 pr-1" [class.border-t]="!$first">
              <div class="flex min-w-0 flex-1 flex-col gap-1">
                <button type="button" class="cursor-pointer self-start border-0 bg-transparent p-0 text-left text-ui-fg hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ui-focus" title="Ir para o token" (click)="goToToken(row.path)">
                  <code [class]="codeClass">{{ row.path }}</code>
                </button>
                @for (value of row.values; track value.mode) {
                  <div data-smz-part="changes-value" class="flex flex-wrap items-center gap-1.5 font-ui-mono text-ui-xs text-ui-fg-muted">
                    @if (value.mode; as mode) {
                      <strong class="w-11 flex-none font-ui">{{ modeLabel(mode) }}</strong>
                    }
                    @if (row.isColor) {
                      <span aria-hidden="true" [class]="swatchClass" [style.background]="before(row.path, value.mode)"></span>
                    }
                    <del class="break-all">{{ value.before }}</del>
                    <span aria-hidden="true">→</span>
                    @if (row.isColor) {
                      <span aria-hidden="true" [class]="swatchClass" [style.background]="after(row.path, value.mode)"></span>
                    }
                    <ins class="break-all text-ui-fg no-underline"><strong>{{ value.after }}</strong></ins>
                  </div>
                }
              </div>
              <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-rotate-left" data-smz-part="changes-reset-token" [attr.aria-label]="'Restaurar ' + row.path" smzTooltip="Restaurar o valor de partida" (click)="editor.resetToken(row.path)"></button>
            </div>
          }
        </section>
      }
    }
  `,
})
export class SmzThemeEditorChangesTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly emptyClass = SMZ_TE_EMPTY_CLASS;
  protected readonly codeClass = SMZ_TE_INLINE_CODE_CLASS;
  protected readonly swatchClass = SMZ_TE_SWATCH_CLASS;

  protected readonly groups = computed(() => smzGroupThemeChanges(this.editor.diff().tokens));

  private readonly theme = inject(SmzThemeService);

  protected modeLabel(mode: SmzThemeMode): string {
    return MODE_LABEL[mode];
  }

  protected layerLabel(group: SmzThemeChangeGroup): string {
    return LAYER_LABEL[group.layer] ?? group.key;
  }

  /** Colour of the token in the base theme. A line that stands for both modes shows the mode in edit. */
  protected before(path: string, mode: SmzThemeMode | null): string {
    return smzLiteralTokenValue(this.editor.base(), path, mode ?? this.theme.mode());
  }

  protected after(path: string, mode: SmzThemeMode | null): string {
    return this.editor.resolvedValue(path, mode ?? this.theme.mode());
  }

  /** A component is one path prefix; a layer is reset as a single history entry. */
  protected resetGroup(group: SmzThemeChangeGroup): void {
    if (group.layer === 'component') {
      this.editor.resetGroup(group.key, 'component');

      return;
    }
    const paths = group.rows.map((row) => row.path);
    this.editor.loadDraft(smzDraftWithoutPaths(this.editor.draft(), paths), `Restaurar ${LAYER_NAME[group.layer] ?? group.key} (${smzCountLabel(paths.length, 'token', 'tokens')})`, 'replace');
  }

  protected goToToken(path: string): void {
    this.editor.goToToken(path);
  }
}
