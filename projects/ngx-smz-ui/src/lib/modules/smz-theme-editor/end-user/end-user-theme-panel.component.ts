/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SmzButtonComponent,
  SmzCatalogToken,
  SmzColorPickerComponent,
  SmzDensity,
  SmzInputTextDirective,
  SmzMessageComponent,
  SmzSelectButtonComponent,
  SmzThemeMode,
  SmzThemeService,
  smzFindToken,
} from '@ngx-smz/ui-kit';
import { smzEndUserColorHex } from './end-user-contrast';
import { SMZ_END_USER_SCALE } from './end-user-theme.logic';
import { SmzEndUserThemePending } from './end-user-theme.models';
import { SmzEndUserThemeService } from './end-user-theme.service';

/** A colour offered as a swatch: a value the theme accepts (a reference to a primitive, or a literal colour). */
export interface SmzEndUserThemeColorOption {
  value: string;
  label: string;
}

/** Swatches offered when the app gives none: tones of the palettes of the kit. */
export const SMZ_END_USER_THEME_COLORS: readonly SmzEndUserThemeColorOption[] = [
  { value: '{blue.600}', label: 'Azul' },
  { value: '{violet.600}', label: 'Violeta' },
  { value: '{teal.700}', label: 'Verde-azulado' },
  { value: '{rose.700}', label: 'Rosa-escuro' },
  { value: '{orange.700}', label: 'Laranja' },
  { value: '{yellow.400}', label: 'Amarelo' },
];

/** Names the end user reads in place of the token path. Other tokens show the description of the catalog. */
const TOKEN_LABELS: Record<string, string> = {
  'color.primary.default': 'Cor principal',
  'radius.control': 'Arredondamento dos controles',
};

const SECTION_CLASS = 'm-0 flex items-center justify-between gap-2 text-ui-xs uppercase tracking-wide text-ui-fg-muted';
const HINT_CLASS = 'm-0 text-ui-sm text-ui-fg-muted';
const SWATCH_CLASS = 'size-8 flex-none cursor-pointer rounded-pill border-2 border-ui-surface-1 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus';
const SAMPLE_CLASS = 'inline-block size-4 flex-none rounded-control border border-ui-line-strong';

/**
 * Appearance panel of the end user: the reduced mode of the theme editor. Shows only the tokens and settings the
 * app released (`enableEndUserTheme({ tokens })`), and renders nothing for a user without the claim.
 * A colour that breaks WCAG AA is refused or needs confirmation, with the closest tone that passes offered.
 *
 * The component is only the content: place it in a dialog, a drawer or a page of the app.
 *
 * ```html
 * <smz-end-user-theme-panel closable (closed)="dialog.close()" />
 * ```
 */
@Component({
  selector: 'smz-end-user-theme-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzButtonComponent, SmzColorPickerComponent, SmzInputTextDirective, SmzMessageComponent, SmzSelectButtonComponent],
  host: { class: 'block', 'data-smz-part': 'root' },
  template: `
    @if (service.canUse()) {
      <section class="flex flex-col gap-3 font-ui text-ui-md text-ui-fg" aria-label="Aparência">
        @if (header()) {
          <header data-smz-part="header" class="flex items-center justify-between gap-2">
            <h2 class="m-0 text-ui-lg">Aparência</h2>
            @if (closable()) {
              <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-xmark" aria-label="Fechar" data-smz-part="close" (click)="closed.emit()"></button>
            }
          </header>
        }
        <p [class]="hintClass">Estas preferências valem só para você.</p>

        @for (item of colorTokens; track item.path) {
          <h3 [class]="sectionClass">{{ label(item) }}</h3>
          <div data-smz-part="swatches" role="group" class="flex flex-wrap items-center gap-2" [attr.aria-label]="label(item)">
            @for (option of options(); track option.value) {
              <button
                type="button"
                data-smz-part="swatch"
                [class]="swatchClass"
                [class.ring-1]="service.value(item.path) !== option.value"
                [class.ring-ui-line-strong]="service.value(item.path) !== option.value"
                [class.ring-2]="service.value(item.path) === option.value"
                [class.ring-ui-fg]="service.value(item.path) === option.value"
                [style.background]="service.literal(item.path, option.value)"
                [attr.aria-label]="option.label"
                [attr.title]="option.label"
                [attr.aria-pressed]="service.value(item.path) === option.value"
                (click)="pick(item.path, option.value)"
              ></button>
            }
            <ui-color-picker aria-label="Outra cor" title="Outra cor" [ngModel]="hex(item.path)" (changed)="pick(item.path, '#' + $event.value)" />
          </div>
          @if (pendingFor(item.path); as pending) {
            <ui-message data-smz-part="contrast" [attr.data-state]="pending.policy" [severity]="pending.policy === 'block' ? 'error' : 'warn'" icon="fa-solid fa-triangle-exclamation">
              <strong class="block">{{ pending.policy === 'block' ? 'Esta cor não pode ser usada' : 'Esta cor dificulta a leitura' }}</strong>
              <span class="block">{{ contrastText(pending) }}</span>
              @if (pending.fix; as fix) {
                <span class="mt-2 flex flex-wrap items-center gap-2">
                  <span aria-hidden="true" [class]="sampleClass" [style.background]="pending.color"></span>
                  <span aria-hidden="true">→</span>
                  <span aria-hidden="true" [class]="sampleClass" [style.background]="fix"></span>
                  <span>tom mais próximo que passa: <code class="font-ui-mono">{{ fix }}</code></span>
                </span>
              }
              <span class="mt-2 flex flex-wrap items-center gap-2">
                @if (pending.fix) {
                  <button smzButton type="button" size="sm" label="Usar o tom ajustado" data-smz-part="contrast-fix" (click)="service.acceptFix()"></button>
                }
                @if (pending.policy === 'confirm') {
                  <button smzButton type="button" outlined size="sm" severity="secondary" label="Usar mesmo assim" data-smz-part="contrast-confirm" (click)="service.confirmPending()"></button>
                }
                <button smzButton type="button" text size="sm" severity="secondary" label="Cancelar" (click)="service.cancelPending()"></button>
              </span>
            </ui-message>
          }
        }

        @for (item of otherTokens; track item.path) {
          <label class="flex flex-col gap-1.5">
            <span [class]="sectionClass">{{ label(item) }}</span>
            <input smzInputText type="text" size="sm" spellcheck="false" data-smz-part="token-input" [value]="service.value(item.path)" (change)="type(item.path, $event)" />
          </label>
        }

        @if (rejected(); as message) {
          <ui-message severity="error" icon="fa-solid fa-triangle-exclamation" data-smz-part="rejected" [text]="message" />
        }

        @if (service.allowed.settings.has('mode')) {
          <h3 [class]="sectionClass">Modo</h3>
          <ui-select-button class="self-start" size="sm" aria-label="Modo" [options]="modes" [allowEmpty]="false" [ngModel]="theme.mode()" (ngModelChange)="setMode($event)" />
        }
        @if (service.allowed.settings.has('density')) {
          <h3 [class]="sectionClass">Densidade</h3>
          <ui-select-button class="self-start" size="sm" aria-label="Densidade" [options]="densities" [allowEmpty]="false" [ngModel]="theme.theme().density" (ngModelChange)="setDensity($event)" />
        }
        @if (service.allowed.settings.has('scale')) {
          <label class="flex flex-col gap-1.5">
            <span [class]="sectionClass"><span>Tamanho</span><output class="normal-case tracking-normal">{{ scaleLabel() }}</output></span>
            <input type="range" class="w-full cursor-pointer accent-ui-primary" aria-label="Tamanho da interface" data-smz-part="scale" [min]="scale.min" [max]="scale.max" [step]="scale.step" [value]="theme.theme().base.scale" (change)="setScale($event)" />
          </label>
        }

        @if (service.storeFailed()) {
          <ui-message severity="warn" icon="fa-solid fa-circle-info" data-smz-part="store-failed" text="Não foi possível guardar a preferência: ela vale até a página ser recarregada." />
        }

        <div class="mt-2 flex flex-wrap items-center gap-2">
          <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-rotate-left" label="Restaurar padrão" data-smz-part="restore" [disabled]="!service.isCustomized()" (click)="restore()"></button>
        </div>
        <p [class]="hintClass">Só o que o aplicativo liberou aparece aqui.</p>
      </section>
    }
  `,
})
export class SmzEndUserThemePanelComponent {
  /** Shows the "Aparência" title. Turn it off when the container already has one. */
  public readonly header = input(true, { transform: booleanAttribute });
  /** Shows a close button in the header, which emits `closed`. */
  public readonly closable = input(false, { transform: booleanAttribute });
  /** Swatches offered for the colour tokens. Default: `SMZ_END_USER_THEME_COLORS`. */
  public readonly colors = input<readonly SmzEndUserThemeColorOption[]>(SMZ_END_USER_THEME_COLORS);
  public readonly closed = output<void>();

  protected readonly service = inject(SmzEndUserThemeService);
  protected readonly theme = inject(SmzThemeService);
  protected readonly sectionClass = SECTION_CLASS;
  protected readonly hintClass = HINT_CLASS;
  protected readonly swatchClass = SWATCH_CLASS;
  protected readonly sampleClass = SAMPLE_CLASS;
  protected readonly scale = SMZ_END_USER_SCALE;
  protected readonly modes: { label: string; value: SmzThemeMode }[] = [{ label: 'Claro', value: 'light' }, { label: 'Escuro', value: 'dark' }];
  protected readonly densities: { label: string; value: SmzDensity }[] = [{ label: 'Compacta', value: 'compact' }, { label: 'Normal', value: 'normal' }, { label: 'Confortável', value: 'comfortable' }];

  protected readonly colorTokens: SmzCatalogToken[] = this.service.allowed.tokens.filter((item) => item.$type === 'color');
  protected readonly otherTokens: SmzCatalogToken[] = this.service.allowed.tokens.filter((item) => item.$type !== 'color');

  /** Message of the last value the service refused (not released, or not valid for the token). */
  protected readonly rejected = signal<string | null>(null);
  /** Swatches whose references exist in the catalog. */
  protected readonly options = computed(() => this.colors().filter((option) => !/^\{[^{}]+\}$/.test(option.value) || smzFindToken(option.value.slice(1, -1)) != null));
  protected readonly scaleLabel = computed(() => `${Math.round(this.theme.theme().base.scale * 100)}%`);

  constructor() {
    void this.service.start();
  }

  protected label(item: SmzCatalogToken): string {
    return TOKEN_LABELS[item.path] ?? item.$description;
  }

  protected pendingFor(path: string): SmzEndUserThemePending | null {
    const pending = this.service.pending();

    return pending?.path === path ? pending : null;
  }

  /** Value of the native colour input: the colour in effect, as six hexadecimal digits. */
  protected hex(path: string): string {
    return (smzEndUserColorHex(this.service.literal(path, this.service.value(path))) ?? '').replace('#', '');
  }

  protected contrastText(pending: SmzEndUserThemePending): string {
    const ratio = pending.failure.ratio.toFixed(2).replace('.', ',');
    const subject = pending.failure.background === pending.path
      ? 'O texto sobre ela fica'
      : pending.failure.foreground === pending.path ? 'Como texto, ela fica' : 'Com ela, um texto da interface fica';

    return `${subject} com contraste de ${ratio}:1; o mínimo recomendado (WCAG AA) é 4,5:1.`;
  }

  protected pick(path: string, value: string): void {
    const result = this.service.setToken(path, value);
    this.rejected.set(result.status === 'rejected' ? result.message : null);
  }

  protected type(path: string, event: Event): void {
    this.pick(path, (event.target as HTMLInputElement).value);
  }

  protected setMode(mode: SmzThemeMode | null): void {
    if (mode != null) this.service.setMode(mode);
  }

  protected setDensity(density: SmzDensity | null): void {
    if (density != null) this.service.setDensity(density);
  }

  protected setScale(event: Event): void {
    this.service.setScale(Number((event.target as HTMLInputElement).value));
  }

  protected restore(): void {
    this.rejected.set(null);
    void this.service.restoreDefault();
  }
}
