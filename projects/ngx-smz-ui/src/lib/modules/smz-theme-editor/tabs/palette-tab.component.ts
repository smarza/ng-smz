/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SmzButtonComponent,
  SmzCheckboxComponent,
  SmzColorPickerComponent,
  SmzInputTextDirective,
  SmzMessageComponent,
  SmzSelectComponent,
  SmzThemeMode,
  SmzThemeService,
  smzLuminance,
  smzParseColor,
} from '@ngx-smz/ui-kit';
import { smzThemeEditorColorContrast } from '../shared/theme-editor-contrast';
import {
  SMZ_THEME_EDITOR_PALETTE_ROLES,
  SmzThemeEditorPaletteRole,
  SmzThemeEditorPaletteRoles,
  SmzThemeEditorPaletteStep,
  smzThemeEditorPalette,
  smzThemeEditorPaletteEdits,
  smzThemeEditorPaletteRoleOf,
  smzThemeEditorPaletteRoles,
  smzThemeEditorParseSeed,
  smzThemeEditorToHex,
} from '../preview/theme-editor-palette';
import { SmzThemeEditorService } from '../state/theme-editor.service';

interface PaletteCell {
  step: SmzThemeEditorPaletteStep;
  color: string;
  /** Text colour readable on the tone: the lightest or the darkest tone of the same palette. */
  text: string;
  /** Role marked over the tone: a state of the primary colour, or `base` for the seed. */
  tag: string | null;
  /** Contrast with `color.primary.contrast`, one decimal. */
  ratio: string;
  title: string;
}

interface StepOption {
  step: SmzThemeEditorPaletteStep;
  label: string;
}

const MODE_LABEL: Record<SmzThemeMode, string> = { light: 'claro', dark: 'escuro' };
/** Above this luminance a tone takes dark text. */
const LIGHT_TONE = 0.4;
/** Seed used when the primary colour of the theme is not a literal colour: the blue of the default preset. */
const FALLBACK_SEED = smzThemeEditorToHex({ r: 37, g: 99, b: 235, a: 1 });

const decimal = (value: number, digits: number): string => value.toFixed(digits).replace('.', ',');

/**
 * Tab "Paleta" of the theme editor: 11 tones from one colour; three of them become the primary colour and its
 * hover and active states in the mode in edit, as a single history entry.
 */
@Component({
  selector: 'smz-theme-editor-palette-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzButtonComponent, SmzCheckboxComponent, SmzColorPickerComponent, SmzInputTextDirective, SmzMessageComponent, SmzSelectComponent],
  host: { class: 'contents' },
  template: `
    <p class="m-0 flex-none text-ui-sm text-ui-fg-muted">Escolha uma cor. O editor gera os 11 tons e você decide quais viram a primária e seus estados no modo {{ modeLabel() }}.</p>

    <div data-smz-part="palette-seed" class="flex flex-none items-end gap-3">
      <ui-color-picker aria-label="Cor base da paleta" [ngModel]="seedDigits()" (ngModelChange)="pickSeed($event)" />
      <label class="flex min-w-0 flex-1 flex-col gap-1">
        <span class="text-ui-xs uppercase tracking-wide text-ui-fg-muted">Cor base</span>
        <input smzInputText type="text" size="sm" class="w-full font-ui-mono" spellcheck="false" autocomplete="off" [invalid]="invalidSeed()" [ngModel]="seedText()" (ngModelChange)="setSeed($event)" />
      </label>
    </div>
    @if (invalidSeed()) {
      <p class="m-0 flex-none text-ui-sm text-ui-fg-muted" role="alert">Cor não reconhecida: use hexadecimal (seis dígitos) ou rgb(). A paleta mostra a última cor válida.</p>
    }

    <div data-smz-part="palette-shades" class="grid flex-none grid-cols-11 overflow-hidden rounded-ui-theme-editor-palette-shades border border-ui-theme-editor-palette-shades">
      @for (cell of cells(); track cell.step) {
        <div data-smz-part="palette-shade" [attr.title]="cell.title" [style.background]="cell.color" [style.color]="cell.text"
          class="relative flex min-w-0 flex-col items-center justify-end gap-px pb-1 h-ui-theme-editor-palette-shade font-ui-mono text-ui-theme-editor-palette-shade-size">
          @if (cell.tag; as tag) {
            <span data-smz-part="palette-shade-label" class="absolute top-1 font-ui uppercase text-ui-theme-editor-palette-shade-label-size font-ui-theme-editor-palette-shade-label">{{ tag }}</span>
          }
          <span>{{ cell.step }}</span>
          <span>{{ cell.ratio }}</span>
        </div>
      }
    </div>
    <p class="m-0 flex-none text-ui-sm text-ui-fg-muted">O número sob cada tom é o contraste com <code class="font-ui-mono">color.primary.contrast</code> no modo {{ modeLabel() }} (mínimo AA: 4,5).</p>

    <div data-smz-part="palette-roles" class="flex flex-none flex-col gap-2">
      @for (role of roleNames; track role) {
        <label class="flex min-w-0 items-center gap-2">
          <span class="w-28 flex-none truncate font-ui-mono text-ui-xs text-ui-fg-muted">primary.{{ role }}</span>
          <ui-select class="min-w-0 flex-1" optionLabel="label" optionValue="step" [ariaLabel]="'Tom de color.primary.' + role" [options]="stepOptions()" [ngModel]="roles()[role]" (ngModelChange)="setRole(role, $event)" />
        </label>
      }
    </div>

    <ui-checkbox class="flex-none" [binary]="true" label="Usar o mesmo tom no anel de foco (color.focus)" [ngModel]="focus()" (ngModelChange)="setFocus($event)" />

    <div class="flex flex-none flex-wrap items-center gap-2">
      <button smzButton type="button" size="sm" label="Aplicar à primária" data-smz-part="palette-apply" [disabled]="cells().length === 0" (click)="apply()"></button>
      <button smzButton type="button" outlined size="sm" severity="secondary" label="Ver contraste" (click)="editor.selectTab('contrast')"></button>
    </div>

    @if (errors().length > 0) {
      <ui-message class="flex-none" severity="error" icon="fa-solid fa-triangle-exclamation">
        <span class="flex flex-col gap-1">
          @for (message of errors(); track message) {
            <span>{{ message }}</span>
          }
        </span>
      </ui-message>
    } @else if (applied()) {
      <ui-message class="flex-none" severity="success" icon="fa-solid fa-check" [text]="'Paleta aplicada à primária no modo ' + modeLabel() + '. Uma entrada no histórico: Ctrl+Z desfaz tudo.'" />
    }
  `,
})
export class SmzThemeEditorPaletteTabComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  private readonly theme = inject(SmzThemeService);

  protected readonly roleNames = SMZ_THEME_EDITOR_PALETTE_ROLES;

  /** Starts from the primary colour of the theme in edit, in the mode in edit. */
  private readonly seed = signal(smzThemeEditorParseSeed(this.editor.resolvedValue('color.primary.default', this.theme.mode())) ?? FALLBACK_SEED);
  /** What is in the text field; may be half typed. */
  protected readonly seedText = signal(this.seed());
  /** Tones chosen by hand; `null` follows the suggestion for the seed and the mode. */
  private readonly chosenRoles = signal<SmzThemeEditorPaletteRoles | null>(null);
  protected readonly focus = signal(false);
  protected readonly applied = signal(false);
  protected readonly errors = signal<string[]>([]);

  protected readonly modeLabel = computed(() => MODE_LABEL[this.theme.mode()]);
  protected readonly invalidSeed = computed(() => smzThemeEditorParseSeed(this.seedText()) == null);
  /** Value of the colour picker of the kit: the digits without the hash sign. */
  protected readonly seedDigits = computed(() => this.seed().slice(1));
  private readonly shades = computed(() => smzThemeEditorPalette(this.seed()));
  protected readonly roles = computed(() => this.chosenRoles() ?? smzThemeEditorPaletteRoles(this.shades(), this.theme.mode()));
  protected readonly stepOptions = computed<StepOption[]>(() => this.shades().map((shade) => ({ step: shade.step, label: `${shade.step} · ${shade.color}` })));

  protected readonly cells = computed<PaletteCell[]>(() => {
    const shades = this.shades();
    if (shades.length === 0) return [];
    const roles = this.roles();
    const onPrimary = this.editor.resolvedValue('color.primary.contrast', this.theme.mode());
    const lightest = shades[0].color;
    const darkest = shades[shades.length - 1].color;

    return shades.map((shade) => {
      const parsed = smzParseColor(shade.color);
      const contrast = smzThemeEditorColorContrast(onPrimary, shade.color);

      return {
        step: shade.step,
        color: shade.color,
        text: parsed != null && smzLuminance(parsed) > LIGHT_TONE ? darkest : lightest,
        tag: smzThemeEditorPaletteRoleOf(roles, shade.step) ?? (shade.base ? 'base' : null),
        ratio: contrast == null ? 'n/d' : decimal(contrast, 1),
        title: `${shade.color} · contraste com o texto sobre a primária: ${contrast == null ? 'n/d' : `${decimal(contrast, 2)}:1`}`,
      };
    });
  });

  /** Seed from the colour picker of the kit, which sends the digits without the hash sign. */
  protected pickSeed(digits: string | null): void {
    const seed = smzThemeEditorParseSeed(digits);
    if (seed != null) this.setSeed(seed);
  }

  /** Seed from the text field, kept as typed. An invalid text keeps the last valid palette. */
  protected setSeed(value: string | null): void {
    const text = value ?? '';
    const seed = smzThemeEditorParseSeed(text);
    this.seedText.set(text);
    if (seed == null || seed === this.seed()) return;
    this.seed.set(seed);
    this.chosenRoles.set(null);
    this.changed();
  }

  protected setRole(role: SmzThemeEditorPaletteRole, step: SmzThemeEditorPaletteStep | null): void {
    if (step == null || step === this.roles()[role]) return;
    this.chosenRoles.set({ ...this.roles(), [role]: step });
    this.changed();
  }

  protected setFocus(value: boolean | null): void {
    this.focus.set(value === true);
    this.changed();
  }

  /** Applies the three tones (and the focus ring, when asked) to the mode in edit as one history entry. */
  protected apply(): void {
    const mode = this.theme.mode();
    const edits = smzThemeEditorPaletteEdits(this.shades(), this.roles(), mode, { focus: this.focus() });
    if (edits.length === 0) return;
    const issues = this.editor.setTokens(edits, `Paleta ${this.seed()} → primária (${MODE_LABEL[mode]})`);
    this.errors.set(issues.map((issue) => issue.message));
    this.applied.set(issues.length === 0);
  }

  private changed(): void {
    this.applied.set(false);
    this.errors.set([]);
  }
}
