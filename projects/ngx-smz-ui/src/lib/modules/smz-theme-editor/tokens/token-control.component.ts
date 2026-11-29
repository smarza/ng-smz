/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzButtonComponent, SmzCatalogToken, SmzInputTextDirective, SmzRgba, SmzSelectButtonComponent, SmzSelectComponent, SmzThemeService, smzParseColor } from '@ngx-smz/ui-kit';
import { SmzThemeEditorService } from '../state/theme-editor.service';
import { SmzThemeEditorScope } from '../theme-editor.models';
import { SmzThemeEditorRangeFieldComponent, SmzThemeEditorTextFieldComponent } from './token-fields.component';
import {
  SmzShadowLayer,
  smzColorHex,
  smzColorRgbText,
  smzColorText,
  smzCssColor,
  smzFormatShadowLayers,
  smzParseShadowLayers,
  smzTokenControlKind,
  smzTokenRange,
  smzTokenSliderText,
  smzTokenSliderValue,
} from './token-values';

interface FamilyOption {
  label: string;
  value: string;
}

/** Font stacks offered by the family control. The first is the default of the kit. */
const FAMILIES: FamilyOption[] = [
  { label: 'Sistema (padrão do kit)', value: 'system-ui, -apple-system, \'Segoe UI\', Roboto, sans-serif' },
  { label: 'Lato', value: '\'Lato\', sans-serif' },
  { label: 'Serifada', value: 'Georgia, \'Times New Roman\', serif' },
  { label: 'Monoespaçada', value: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' },
];

const WEIGHTS = [
  { label: '400 regular', value: '400' },
  { label: '500 médio', value: '500' },
  { label: '600 seminegrito', value: '600' },
  { label: '700 negrito', value: '700' },
];

const RANGE_LABELS: Record<string, string> = {
  radius: 'Raio',
  fontSize: 'Tamanho',
  borderWidth: 'Largura da borda',
  dimension: 'Medida',
  opacity: 'Opacidade',
  lineHeight: 'Altura de linha',
  duration: 'Duração',
};

const OPAQUE_BLACK: SmzRgba = { r: 0, g: 0, b: 0, a: 1 };
const NEW_LAYER: SmzShadowLayer = { inset: false, x: '0', y: '1px', blur: '2px', spread: '0', color: 'currentColor' };
const SAMPLE_TEXT = 'Pedido 1042 aprovado';
/** Where the thumb of the duration sample stops: the end of the track minus its own width. */
const THUMB_END = 'calc(100% - 0.875rem)';

/**
 * Control of one token, by type: colour (picker, text, alpha), border colour and width, radius, font size, family,
 * weight and line height, layered box-shadow, duration, or a plain value field.
 *
 * A slider or the colour picker applies the value live with `previewToken` while it moves and records one history
 * entry with `commit` when it is released. A text field is applied and recorded when confirmed.
 * Samples show the edited theme, so they read the resolved value in a style binding.
 */
@Component({
  selector: 'smz-theme-editor-token-control',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzButtonComponent, SmzInputTextDirective, SmzSelectButtonComponent, SmzSelectComponent, SmzThemeEditorRangeFieldComponent, SmzThemeEditorTextFieldComponent],
  host: { class: 'flex flex-col gap-2', 'data-smz-part': 'token-control', '[attr.data-kind]': 'kind()' },
  template: `
    @switch (kind()) {
      @case ('color') {
        <span data-smz-part="color-sample" class="block w-full border h-ui-theme-editor-swatch-large rounded-ui-theme-editor-swatch-large border-ui-theme-editor-swatch" [style.background]="cssColor()"></span>
      }
      @case ('borderColor') {
        <span data-smz-part="border-sample" class="block h-11 w-16 border-2 border-solid bg-ui-theme-editor-control-preview" [style.borderColor]="cssColor()"></span>
      }
    }

    @if (kind() === 'color' || kind() === 'borderColor') {
      <div class="flex flex-wrap items-end gap-2">
        <input #picker type="color" data-smz-part="color-picker" class="h-control-sm w-12 flex-none cursor-pointer rounded-control border border-ui-line-strong bg-ui-surface-1 p-0.5" [value]="hex()" [attr.aria-label]="'Seletor de cor de ' + token().path" (input)="previewColor(picker.value)" (change)="commitColor(picker.value)" />
        <smz-theme-editor-text-field label="Hex" [value]="hex()" (entered)="apply($event)" />
        <smz-theme-editor-text-field label="RGB ou outra cor CSS" [value]="rgbText()" (entered)="apply($event)" />
      </div>
      <smz-theme-editor-range-field label="Alfa" [text]="alphaPercent() + '%'" [min]="0" [max]="100" [step]="1" [value]="alphaPercent()" (moved)="previewAlpha($event)" (released)="commitAlpha($event)" />
      @if (color() === null) {
        <p class="m-0 text-ui-xs text-ui-fg-muted">O valor atual é uma composição ({{ resolved() }}): o seletor e o alfa partem de preto. Edite o texto para manter a composição.</p>
      }
    }

    @if (range(); as slider) {
      <div class="flex flex-wrap items-end gap-2">
        @if (kind() === 'radius') {
          <span data-smz-part="radius-sample" class="h-11 w-16 flex-none border-2 border-solid bg-ui-theme-editor-control-preview border-ui-theme-editor-control-preview-accent" [style.border-radius]="resolved()"></span>
        }
        @if (kind() === 'borderWidth') {
          <span data-smz-part="border-width-sample" class="h-11 w-16 flex-none border-solid bg-ui-theme-editor-control-preview border-ui-theme-editor-control-preview-accent" [style.border-width]="resolved()"></span>
        }
        @if (position() !== null) {
          <smz-theme-editor-range-field [label]="rangeLabel()" [text]="resolved()" [min]="slider.min" [max]="slider.max" [step]="slider.step" [value]="position() ?? 0" (moved)="previewPosition($event)" (released)="commitPosition($event)" />
        }
        <smz-theme-editor-text-field [label]="valueLabel()" [value]="raw()" (entered)="apply($event)" />
      </div>
    }

    @switch (kind()) {
      @case ('fontWeight') {
        <div class="flex flex-col gap-1 font-ui text-ui-xs text-ui-fg-muted">
          <span>Peso</span>
          <ui-select-button [options]="weights" optionLabel="label" optionValue="value" [allowEmpty]="false" [ngModel]="resolved()" (ngModelChange)="apply($event)" />
        </div>
        <smz-theme-editor-text-field label="Valor" [value]="raw()" (entered)="apply($event)" />
      }
      @case ('fontFamily') {
        <div class="flex flex-col gap-1 font-ui text-ui-xs text-ui-fg-muted">
          <span>Família</span>
          <ui-select class="w-full" [options]="families()" optionLabel="label" optionValue="value" ariaLabel="Família" [ngModel]="raw()" (ngModelChange)="apply($event)" />
        </div>
        <smz-theme-editor-text-field label="Pilha de fontes" [value]="raw()" (entered)="apply($event)" />
      }
      @case ('boxShadow') {
        <smz-theme-editor-text-field label="Sombra (valor CSS completo)" [value]="raw()" (entered)="apply($event)" />
        <div data-smz-part="layers-sample" class="my-1 h-11 w-full border bg-ui-theme-editor-control-preview border-ui-theme-editor-control-preview rounded-ui-theme-editor-control-preview" [style.box-shadow]="resolved()"></div>
        @if (layers(); as list) {
          <div class="flex items-center justify-between gap-2 font-ui text-ui-xs text-ui-fg-muted">
            <span>Camadas</span>
            <button smzButton type="button" text size="sm" severity="secondary" icon="fa-solid fa-plus" label="Adicionar camada" data-smz-part="layer-add" (click)="addLayer()"></button>
          </div>
          @if (list.length > 0) {
            <div data-smz-part="layers" class="grid grid-cols-4 items-center gap-1 font-ui text-ui-xs text-ui-fg-muted">
              <span>X</span><span>Y</span><span>Desfoque</span><span>Espalha</span>
              @for (layer of list; track $index) {
                <input #x smzInputText type="text" size="sm" class="font-ui-mono" [value]="layer.x" [attr.aria-label]="'Deslocamento X da camada ' + ($index + 1)" (change)="setLayer($index, 'x', x.value)" />
                <input #y smzInputText type="text" size="sm" class="font-ui-mono" [value]="layer.y" [attr.aria-label]="'Deslocamento Y da camada ' + ($index + 1)" (change)="setLayer($index, 'y', y.value)" />
                <input #blur smzInputText type="text" size="sm" class="font-ui-mono" [value]="layer.blur" [attr.aria-label]="'Desfoque da camada ' + ($index + 1)" (change)="setLayer($index, 'blur', blur.value)" />
                <input #spread smzInputText type="text" size="sm" class="font-ui-mono" [value]="layer.spread" [attr.aria-label]="'Espalhamento da camada ' + ($index + 1)" (change)="setLayer($index, 'spread', spread.value)" />
                <input #tone smzInputText type="text" size="sm" class="col-span-3 font-ui-mono" [value]="layer.color" [attr.aria-label]="'Cor da camada ' + ($index + 1)" (change)="setLayer($index, 'color', tone.value)" />
                <button smzButton type="button" text [rounded]="true" size="sm" severity="secondary" icon="fa-solid fa-trash" class="justify-self-end" data-smz-part="layer-remove" [attr.aria-label]="'Remover camada ' + ($index + 1)" (click)="removeLayer($index)"></button>
              }
            </div>
          }
        }
        @else {
          <p class="m-0 text-ui-xs text-ui-fg-muted">Este valor não é uma lista de camadas simples: edite o valor CSS completo.</p>
        }
      }
      @case ('duration') {
        <div class="flex flex-wrap items-center gap-2">
          <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-play" label="Reproduzir" data-smz-part="duration-play" (click)="togglePlay()"></button>
          <span data-smz-part="duration-track" class="relative h-2.5 min-w-20 flex-1 bg-ui-theme-editor-control-track rounded-ui-theme-editor-control-track">
            <span data-smz-part="duration-thumb" class="absolute -top-0.5 size-3.5 transition-all ease-linear bg-ui-theme-editor-control-thumb rounded-ui-theme-editor-control-track" [style.left]="playing() ? thumbEnd : '0'" [style.transition-duration]="resolved()"></span>
          </span>
        </div>
      }
      @case ('text') {
        <smz-theme-editor-text-field label="Valor" [value]="raw()" (entered)="apply($event)" />
      }
    }

    @if (sample(); as style) {
      <div data-smz-part="type-sample" class="border px-2.5 py-2 text-ui-fg bg-ui-theme-editor-control-preview border-ui-theme-editor-control-preview rounded-ui-theme-editor-control-preview" [style.font-size]="style.fontSize" [style.font-family]="style.fontFamily" [style.font-weight]="style.fontWeight" [style.line-height]="style.lineHeight">{{ sampleText }}</div>
    }
  `,
})
export class SmzThemeEditorTokenControlComponent {
  public readonly token = input.required<SmzCatalogToken>();
  /** Modes the edits are written to. */
  public readonly scope = input<SmzThemeEditorScope>('both');

  /** Message of a refused value, or `null` when the last value was accepted. */
  public readonly refused = output<string | null>();

  protected readonly weights = WEIGHTS;
  protected readonly sampleText = SAMPLE_TEXT;
  protected readonly thumbEnd = THUMB_END;
  protected readonly playing = signal(false);

  private readonly editor = inject(SmzThemeEditorService);
  private readonly mode = inject(SmzThemeService).mode;

  protected readonly kind = computed(() => smzTokenControlKind(this.token()));
  protected readonly raw = computed(() => this.editor.rawValue(this.token().path, this.mode()));
  protected readonly resolved = computed(() => this.editor.resolvedValue(this.token().path, this.mode()));

  // Colour
  protected readonly color = computed<SmzRgba | null>(() => smzParseColor(this.resolved()));
  protected readonly cssColor = computed(() => smzCssColor(this.resolved()));
  protected readonly hex = computed(() => smzColorHex(this.color() ?? OPAQUE_BLACK));
  protected readonly rgbText = computed(() => smzColorRgbText(this.color() ?? OPAQUE_BLACK));
  protected readonly alphaPercent = computed(() => Math.round((this.color()?.a ?? 1) * 100));

  // Slider controls
  protected readonly range = computed(() => smzTokenRange(this.kind(), this.token().path));
  protected readonly position = computed(() => {
    const range = this.range();

    return range == null ? null : smzTokenSliderValue(this.resolved(), range);
  });
  protected readonly rangeLabel = computed(() => RANGE_LABELS[this.kind()] ?? 'Valor');
  protected readonly valueLabel = computed(() => {
    const unit = this.range()?.unit;

    return unit === 'ms' ? 'Valor (ms, s)' : unit === '' ? 'Valor' : 'Valor (rem, px, %)';
  });

  // Typography
  protected readonly families = computed<FamilyOption[]>(() => {
    const raw = this.raw();

    return FAMILIES.some((family) => family.value === raw) ? FAMILIES : [...FAMILIES, { label: 'Personalizada', value: raw }];
  });
  protected readonly sample = computed(() => {
    const kind = this.kind();
    if (kind !== 'fontSize' && kind !== 'fontFamily' && kind !== 'fontWeight' && kind !== 'lineHeight') return null;
    const value = this.resolved();

    return {
      fontSize: kind === 'fontSize' ? value : null,
      fontFamily: kind === 'fontFamily' ? value : null,
      fontWeight: kind === 'fontWeight' ? value : null,
      lineHeight: kind === 'lineHeight' ? value : null,
    };
  });

  // Layers of a box-shadow value
  protected readonly layers = computed(() => smzParseShadowLayers(this.resolved()));

  /** Applies a confirmed value (a text field, a choice) and records it. */
  protected apply(value: string | null): void {
    if (value == null || value.trim() === '' || value.trim() === this.raw()) return;
    const path = this.token().path;
    const issues = this.editor.setToken(path, value.trim(), this.scope(), `${path} → ${value.trim()}`);
    this.refused.emit(issues[0]?.message ?? null);
  }

  /** Applies a value live, without a history entry. */
  private preview(value: string): boolean {
    const issues = this.editor.previewToken(this.token().path, value, this.scope());
    this.refused.emit(issues[0]?.message ?? null);

    return issues.length === 0;
  }

  /** Applies the value a control was released on and records the edit as one history entry. */
  private commit(value: string): void {
    if (this.preview(value)) this.editor.commit(`${this.token().path} → ${value}`);
  }

  private pickedColor(hex: string): string {
    const picked = smzParseColor(hex) ?? OPAQUE_BLACK;

    return smzColorText({ ...picked, a: this.color()?.a ?? 1 });
  }

  protected previewColor(hex: string): void {
    this.preview(this.pickedColor(hex));
  }

  protected commitColor(hex: string): void {
    this.commit(this.pickedColor(hex));
  }

  private withAlpha(percent: number): string {
    return smzColorText({ ...(this.color() ?? OPAQUE_BLACK), a: Math.max(0, Math.min(100, percent)) / 100 });
  }

  protected previewAlpha(percent: number): void {
    this.preview(this.withAlpha(percent));
  }

  protected commitAlpha(percent: number): void {
    this.commit(this.withAlpha(percent));
  }

  protected previewPosition(position: number): void {
    const range = this.range();
    if (range != null) this.preview(smzTokenSliderText(position, range));
  }

  protected commitPosition(position: number): void {
    const range = this.range();
    if (range != null) this.commit(smzTokenSliderText(position, range));
  }

  protected setLayer(index: number, key: Exclude<keyof SmzShadowLayer, 'inset'>, value: string): void {
    const layers = this.layers();
    if (layers == null || value.trim() === '') return;
    this.apply(smzFormatShadowLayers(layers.map((layer, position) => (position === index ? { ...layer, [key]: value.trim() } : layer))));
  }

  protected addLayer(): void {
    this.apply(smzFormatShadowLayers([...(this.layers() ?? []), NEW_LAYER]));
  }

  protected removeLayer(index: number): void {
    const layers = this.layers();
    if (layers != null) this.apply(smzFormatShadowLayers(layers.filter((_, position) => position !== index)));
  }

  protected togglePlay(): void {
    this.playing.update((value) => !value);
  }
}
