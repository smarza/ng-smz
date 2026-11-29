/* eslint-disable max-len -- Tailwind classes in the template */
import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { SMZ_THEME_MODES, SMZ_THEME_PRESETS, SmzButtonComponent, SmzMessageComponent, SmzTagComponent, SmzTheme } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorIssue } from '../theme-editor.models';
import { smzThemePreviewCss } from '../workflow/theme-preview-css';
import { SMZ_TE_ACTIONS_CLASS, SMZ_TE_HINT_CLASS, SMZ_TE_INLINE_CODE_CLASS } from '../workflow/theme-editor-workflow.ui';
import { smzCountLabel, smzPresetIdentifier, smzPresetNameOf } from '../workflow/theme-editor-workflow.util';

/** Attribute that scopes the CSS of one small preview: `<preset>-<mode>`. */
const PREVIEW_ATTRIBUTE = 'data-smz-preset-preview';

const DESCRIPTIONS: Record<string, string> = {
  default: 'O visual padrão das bibliotecas: azul sobre superfícies cinza-azuladas.',
  legacyPrime: 'Aproxima o tema Lara (azul) do PrimeNG, para quem migra e quer manter a cara antiga.',
  athena: 'Primária vinho sobre superfícies cinza-azuladas.',
  hephaestus: 'Primária âmbar, com texto escuro sobre ela.',
};

interface PresetCard {
  name: string;
  theme: SmzTheme;
  identifier: string;
  description: string;
}

/**
 * Tab "Presets" of the theme editor: the presets of the kit, each with a small preview in light and in dark.
 * Picking one makes it the base of the draft; with changes in the draft, the user chooses between discarding them
 * and keeping them on top of the new preset.
 */
@Component({
  selector: 'smz-theme-editor-presets-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzMessageComponent, SmzTagComponent],
  host: { class: 'contents' },
  template: `
    <p [class]="hintClass">O preset é a base do tema (<code [class]="codeClass">extends</code>). As alterações e o arquivo exportado contêm só o que difere dele.</p>

    @if (issues().length > 0) {
      <ui-message severity="error" icon="fa-solid fa-triangle-exclamation" data-smz-part="preset-error">
        <strong class="block">Não foi possível trocar de preset</strong>
        @for (issue of issues(); track $index) {
          <span class="block">{{ issue.message }}</span>
        }
      </ui-message>
    }

    @for (preset of presets; track preset.name) {
      <article
        data-smz-part="preset"
        [attr.data-preset]="preset.name"
        [attr.data-state]="preset.name === current() ? 'active' : 'inactive'"
        class="flex flex-none flex-col overflow-hidden rounded-card border"
        [class.border-ui-line-strong]="preset.name !== current()"
        [class.border-ui-primary]="preset.name === current()"
        [class.ring-1]="preset.name === current()"
        [class.ring-ui-primary]="preset.name === current()"
      >
        <div class="grid grid-cols-2" aria-hidden="true" inert>
          @for (mode of modes; track mode) {
            <div data-smz-part="preset-preview" [attr.data-smz-preset-preview]="preset.name + '-' + mode" class="flex flex-col gap-2 bg-ui-surface-0 pb-2.5 font-ui text-ui-xs text-ui-fg">
              <div class="flex h-4 items-center gap-1 border-b border-ui-line bg-ui-surface-1 px-2">
                <span class="h-1 w-8 rounded-pill bg-ui-fg"></span>
                <span class="ml-auto size-2 rounded-pill bg-ui-primary"></span>
              </div>
              <div class="flex flex-col items-start gap-1.5 px-2">
                <strong>Pedidos</strong>
                <span class="text-ui-fg-muted">42 em novembro</span>
                <span class="flex flex-wrap gap-1">
                  <button smzButton type="button" size="sm" label="Salvar" tabindex="-1"></button>
                  <button smzButton type="button" outlined size="sm" label="Limpar" tabindex="-1"></button>
                </span>
                <ui-tag value="Em análise" severity="primary" />
              </div>
            </div>
          }
        </div>
        <div class="flex flex-col gap-1.5 border-t border-ui-line px-3 py-2.5">
          <h4 class="m-0 flex items-center gap-2 text-ui-md">
            <code class="font-ui-mono">{{ preset.name }}</code>
            @if (preset.name === current()) {
              <ui-tag value="em uso" severity="primary" [rounded]="true" />
            }
          </h4>
          <span [class]="hintClass">{{ preset.description }}</span>
          @if (asking() === preset.name) {
            <ui-message severity="warn" icon="fa-solid fa-triangle-exclamation" data-smz-part="preset-confirm">
              <strong class="block">O rascunho tem {{ changesLabel() }}</strong>
              <span class="block">Elas foram feitas sobre o tema de partida atual ({{ editor.base().name }}).</span>
              <span class="mt-2" [class]="actionsClass">
                <button smzButton type="button" size="sm" label="Descartar e trocar" data-smz-part="preset-discard" (click)="apply(preset, false)"></button>
                <button smzButton type="button" outlined size="sm" severity="secondary" label="Manter sobre o novo preset" data-smz-part="preset-keep" (click)="apply(preset, true)"></button>
                <button smzButton type="button" text size="sm" severity="secondary" label="Cancelar" (click)="asking.set(null)"></button>
              </span>
            </ui-message>
          } @else {
            <div [class]="actionsClass">
              <button
                smzButton
                type="button"
                size="sm"
                data-smz-part="preset-apply"
                [outlined]="preset.name === current()"
                [severity]="preset.name === current() ? 'secondary' : 'primary'"
                [disabled]="preset.name === current()"
                [label]="preset.name === current() ? 'Preset atual' : 'Partir deste preset'"
                (click)="pick(preset)"
              ></button>
              <code [class]="codeClass">{{ preset.identifier }}</code>
            </div>
          }
        </div>
      </article>
    }
  `,
})
export class SmzThemeEditorPresetsTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  protected readonly modes = SMZ_THEME_MODES;
  protected readonly hintClass = SMZ_TE_HINT_CLASS;
  protected readonly codeClass = SMZ_TE_INLINE_CODE_CLASS;
  protected readonly actionsClass = SMZ_TE_ACTIONS_CLASS;

  protected readonly presets: PresetCard[] = Object.entries(SMZ_THEME_PRESETS).map(([name, theme]) => ({
    name,
    theme,
    identifier: smzPresetIdentifier(name),
    description: DESCRIPTIONS[name] ?? '',
  }));

  /** Preset the draft sits on, or `null` when the base is the theme of the app. */
  protected readonly current = computed(() => smzPresetNameOf(this.editor.base()));
  /** Preset waiting for the decision about the changes of the draft. */
  protected readonly asking = signal<string | null>(null);
  protected readonly issues = signal<SmzThemeEditorIssue[]>([]);
  protected readonly changesLabel = computed(() => smzCountLabel(this.editor.changeCount(), 'alteração', 'alterações'));

  constructor() {
    // The previews show each preset in a fixed mode, so their variables are declared on the preview itself.
    const document = inject(DOCUMENT);
    const style = document.createElement('style');
    style.setAttribute('data-smz-theme-editor-presets', '');
    style.textContent = this.presets
      .flatMap((preset) => SMZ_THEME_MODES.map((mode) => smzThemePreviewCss(preset.theme, mode, `[${PREVIEW_ATTRIBUTE}="${preset.name}-${mode}"]`)))
      .join('\n');
    document.head.appendChild(style);
    inject(DestroyRef).onDestroy(() => style.remove());
  }

  protected pick(preset: PresetCard): void {
    this.issues.set([]);
    if (this.editor.changeCount() > 0) {
      this.asking.set(preset.name);

      return;
    }
    this.apply(preset, false);
  }

  protected apply(preset: PresetCard, keepDraft: boolean): void {
    this.asking.set(null);
    this.issues.set(this.editor.setBase(preset.theme, { keepDraft }));
  }
}
