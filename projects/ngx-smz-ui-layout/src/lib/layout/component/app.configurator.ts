import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SmzSelectButtonComponent, SmzThemeService, SmzTokenOverride } from '@ngx-smz/ui-kit';
import { LayoutService } from '../service/layout.service';
import { warnSmzConfiguratorDeprecated } from './configurator-deprecation';
import { NOIR_PALETTE_NAME, PRIMARY_PALETTE_NAMES, PaletteRole, SURFACE_PALETTE_NAMES, primaryPaletteRoles, resolvePalette, surfacePaletteRoles } from './primary-palettes';

interface SurfacesType {
    name?: string;
    palette?: {
        0?: string;
        50?: string;
        100?: string;
        200?: string;
        300?: string;
        400?: string;
        500?: string;
        600?: string;
        700?: string;
        800?: string;
        900?: string;
        950?: string;
    };
}

interface AppliedRole {
  /** O que o tema definia para o token antes de o configurador escrever (nada, se era o padrão do catálogo). */
  previous: SmzTokenOverride | undefined;
  written: PaletteRole;
}

/**
 * O que o configurador escreveu no tema, por token. Fica por serviço de tema, e não por instância, porque o
 * configurador da topbar e o flutuante aplicam a mesma configuração.
 */
const APPLIED = new WeakMap<SmzThemeService, Map<string, AppliedRole>>();

const sameOverride = (a: SmzTokenOverride | undefined, b: SmzTokenOverride | undefined): boolean => a?.light === b?.light && a?.dark === b?.dark;

/**
 * Atalho de cor primária, superfície e modo de menu do layout.
 *
 * @deprecated Use o editor de tema do `@ngx-smz/core`: `SmzUiBuilder.enableThemeEditor()` (ou `provideSmzThemeEditor()`)
 * e a opção `showThemeEditor` da topbar. Para o usuário final, `SmzUiBuilder.enableEndUserTheme()` com
 * `<smz-end-user-theme-panel />`. O configurador continua funcionando como antes até ser removido.
 */
@Component({
  selector: 'app-configurator',
  standalone: true,
  imports: [FormsModule, SmzSelectButtonComponent],
  template: `
        <div class="flex flex-col gap-4">
          <div>
            <span class="text-ui-md leading-5 text-ui-fg-muted font-ui-configurator-label">Primary</span>
            <div class="pt-2 flex gap-2 flex-wrap justify-start">
              @for (primaryColor of primaryColors(); track primaryColor.name) {
                <button
                  type="button"
                  [title]="primaryColor.name"
                  (click)="updateColors($event, 'primary', primaryColor)"
                  [class.outline-ui-primary]="primaryColor.name === selectedPrimaryColor()"
                  [class.bg-ui-fg]="primaryColor.name === 'noir'"
                  class="border-none w-5 h-5 rounded-pill p-0 cursor-pointer outline-none outline-offset-1"
                  [style.background]="primaryColor.palette?.['500']"
                ></button>
              }
            </div>
          </div>
          <div>
            <span class="text-ui-md leading-5 text-ui-fg-muted font-ui-configurator-label">Surface</span>
            <div class="pt-2 flex gap-2 flex-wrap justify-start">
              @for (surface of surfaces; track surface.name) {
                <button
                  type="button"
                  [title]="surface.name"
                  (click)="updateColors($event, 'surface', surface)"
                  [class.outline-ui-primary]="selectedSurfaceColor() ? selectedSurfaceColor() === surface.name : layoutService.layoutConfig().darkTheme ? surface.name === 'zinc' : surface.name === 'slate'"
                  class="border-none w-5 h-5 rounded-pill p-0 cursor-pointer outline-none outline-offset-1"
                  [style.background]="surface.palette?.['500']"
                ></button>
              }
            </div>
          </div>
          @if (showMenuModeButton()) {
            <div class="flex flex-col gap-2">
              <span class="text-ui-md leading-5 text-ui-fg-muted font-ui-configurator-label">Menu Mode</span>
              <ui-select-button [ngModel]="menuMode()" (ngModelChange)="onMenuModeChange($event)" [options]="menuModeOptions" [allowEmpty]="false" size="small"></ui-select-button>
            </div>
          }
        </div>
        `,
  host: {
    class: 'hidden absolute top-ui-configurator-offset right-0 w-72 p-4 bg-ui-surface-1 border border-ui-line rounded-control origin-top shadow-ui-configurator'
  }
})
export class AppConfigurator {
  public router = inject(Router);

  public layoutService: LayoutService = inject(LayoutService);

  private theme = inject(SmzThemeService);

  public showMenuModeButton = signal(!this.router.url.includes('auth'));

  public menuModeOptions = [
    { label: 'Static', value: 'static' },
    { label: 'Overlay', value: 'overlay' }
  ];

  constructor() {
    warnSmzConfiguratorDeprecated();

    // Aplica cor primária e superfície no tema quando a configuração muda. Os valores valem para os dois modos:
    // a troca de claro/escuro não precisa reaplicar nada.
    effect(() => {
      // A leitura do sinal registra a dependência: qualquer mudança da configuração passa por `applyCurrent`.
      this.layoutService.layoutConfig();
      queueMicrotask(() => this.applyCurrent());
    });
  }

  private readonly resolveToken = (path: string): string => this.theme.resolve(path);

  /** Paletas de superfície, com os tons resolvidos no tema aplicado (primitivos `<paleta>.<tom>` do catálogo). */
  private surfacePalettes = computed<SurfacesType[]>(() => SURFACE_PALETTE_NAMES.map((name) => ({ name, palette: resolvePalette(name, this.resolveToken, true) })));

  public get surfaces(): SurfacesType[] {
    return this.surfacePalettes();
  }

  public selectedPrimaryColor = computed(() => this.layoutService.layoutConfig().primary);

  public selectedSurfaceColor = computed(() => this.layoutService.layoutConfig().surface);

  public menuMode = computed(() => this.layoutService.layoutConfig().menuMode);

  /** Opções de cor primária: `noir` (sem paleta própria) e as paletas do catálogo, com os tons resolvidos no tema aplicado. */
  public primaryColors = computed<SurfacesType[]>(() => [
    { name: NOIR_PALETTE_NAME, palette: {} },
    ...PRIMARY_PALETTE_NAMES.map((name) => ({ name, palette: resolvePalette(name, this.resolveToken) })),
  ]);

  public updateColors(event: Event, type: string, color: SurfacesType): void {
    if (type === 'primary') {
      this.layoutService.layoutConfig.update((state) => ({ ...state, primary: color.name }));
    }
    else if (type === 'surface') {
      this.layoutService.layoutConfig.update((state) => ({ ...state, surface: color.name }));
    }
    event.stopPropagation();
  }

  public onMenuModeChange(event: string): void {
    this.layoutService.layoutConfig.update((prev) => ({ ...prev, menuMode: event }));
  }

  /**
   * Leva a escolha de cor primária e de superfície para o tema aplicado (`SmzThemeService.setTheme`), como
   * sobrescrita dos tokens semânticos com referências aos primitivos da paleta (`{emerald.500}`).
   *
   * Só mexe nos tokens que o próprio configurador escreveu: o resto do tema do app, o que outro código alterou
   * depois e as variáveis postas por `setColors`/`setVariable` ficam como estão. Sem escolha (ou com um nome que
   * não é de paleta), o token volta ao que o tema definia antes.
   */
  private applyCurrent(): void {
    const config = this.layoutService.layoutConfig();
    const wanted: Record<string, PaletteRole> = { ...primaryPaletteRoles(config.primary), ...surfacePaletteRoles(config.surface) };
    const current = this.theme.theme();
    const overrides: Record<string, SmzTokenOverride> = { ...current.overrides };
    const applied = APPLIED.get(this.theme) ?? new Map<string, AppliedRole>();
    APPLIED.set(this.theme, applied);

    // Desfaz a escolha anterior. Token que já não vale o que o configurador escreveu foi alterado por outro: fica.
    for (const [path, entry] of applied) {
      if (!sameOverride(overrides[path], entry.written)) continue;
      if (entry.previous == null) delete overrides[path];
      else overrides[path] = entry.previous;
    }
    applied.clear();

    for (const [path, value] of Object.entries(wanted)) {
      applied.set(path, { previous: overrides[path], written: value });
      overrides[path] = { ...value };
    }

    const paths = new Set([...Object.keys(current.overrides), ...Object.keys(overrides)]);
    if ([...paths].every((path) => sameOverride(overrides[path], current.overrides[path]))) return;
    this.theme.setTheme({ ...current, overrides });
  }
}
