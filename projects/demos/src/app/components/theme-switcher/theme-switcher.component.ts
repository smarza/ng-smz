import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SmzThemeEditorButtonComponent } from '@ngx-smz/core';
import { SmzPalette, SmzThemeService } from '@ngx-smz/ui-kit';
import { DEMOS_DEFAULT_PRESET, DemosThemePresetService } from './theme-preset.service';

interface PrimaryOption { name: string; palette: SmzPalette; }
type Radius = 'sharp' | 'default' | 'round';
type Density = 'compact' | 'default' | 'comfortable';

interface ThemeState { dark: boolean; primary: string; radius: Radius; density: Density; }

const STORAGE_KEY = 'demos-theme';
const DEFAULT_STATE: ThemeState = { dark: false, primary: 'default', radius: 'default', density: 'default' };

const PRIMARIES: PrimaryOption[] = [
  { name: 'blue', palette: { 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' } },
  { name: 'indigo', palette: { 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca' } },
  { name: 'violet', palette: { 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' } },
  { name: 'rose', palette: { 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c' } },
  { name: 'orange', palette: { 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c' } },
  { name: 'emerald', palette: { 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857' } },
  { name: 'teal', palette: { 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e' } },
  { name: 'slate', palette: { 300: '#cbd5e1', 400: '#94a3b8', 500: '#0f172a', 600: '#1e293b', 700: '#334155' } },
];

const RADII: Record<Radius, Record<string, string>> = {
  sharp: { '--smz-radius-control': '0.125rem', '--smz-radius-card': '0.25rem', '--smz-radius-overlay': '0.25rem' },
  default: {},
  round: { '--smz-radius-control': '1rem', '--smz-radius-card': '1.25rem', '--smz-radius-overlay': '1.25rem' },
};

const DENSITIES: Record<Density, Record<string, string>> = {
  compact: { '--smz-control-h': '2rem', '--smz-control-h-sm': '1.75rem', '--smz-control-h-lg': '2.5rem', '--smz-control-px': '0.75rem' },
  default: {},
  comfortable: { '--smz-control-h': '3rem', '--smz-control-h-sm': '2.5rem', '--smz-control-h-lg': '3.5rem', '--smz-control-px': '1.25rem' },
};

/**
 * Seletor de tema do demo: preset de base, modo claro/escuro, cor primaria, raio e densidade.
 * O preset fica dentro do painel (fechado por padrão): o cabeçalho não ganha nenhum elemento visível.
 * Serve para percorrer todas as paginas do demo e conferir os componentes em cada combinacao.
 */
@Component({
  selector: 'app-theme-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzThemeEditorButtonComponent],
  host: { class: 'relative inline-flex items-center gap-1' },
  template: `
    <button type="button" class="h-8 w-8 rounded-full text-ui-fg hover:bg-ui-surface-3" [attr.aria-label]="state().dark ? 'Tema claro' : 'Tema escuro'" data-testid="theme-dark-toggle" (click)="toggleDark()">
      <i class="fa-solid" [class.fa-moon]="!state().dark" [class.fa-sun]="state().dark"></i>
    </button>
    <button type="button" class="h-8 w-8 rounded-full text-ui-fg hover:bg-ui-surface-3" aria-label="Personalizar tema" data-testid="theme-panel-toggle" (click)="open.set(!open())">
      <i class="fa-solid fa-palette"></i>
    </button>

    @if (open()) {
      <div class="absolute right-0 top-10 z-50 w-72 rounded-overlay border border-ui-line bg-ui-surface-2 p-4 text-ui-fg shadow-overlay" data-testid="theme-panel">
        <p class="mb-2 text-ui-sm font-semibold text-ui-fg-muted">Preset</p>
        <div class="mb-4 flex flex-wrap gap-1" data-testid="theme-preset-selector">
          @for (name of presets.names; track name) {
            <button type="button" class="flex-1 rounded-control border px-2 py-1 text-ui-sm" [attr.data-testid]="'theme-preset-' + name" [attr.aria-pressed]="presets.selected() === name"
              [class]="presets.selected() === name ? 'border-ui-primary bg-ui-primary text-ui-on-primary' : 'border-ui-line-strong'" (click)="presets.select(name)">{{ name }}</button>
          }
        </div>

        <p class="mb-2 text-ui-sm font-semibold text-ui-fg-muted">Cor primária</p>
        <div class="mb-4 flex flex-wrap gap-2">
          <button type="button" class="h-6 w-6 rounded-full border border-ui-line-strong text-ui-xs"
            title="Padrão" [class.ring-2]="state().primary === 'default'" [class.ring-ui-focus]="state().primary === 'default'" (click)="setPrimary('default')">
            <i class="fa-solid fa-rotate-left"></i>
          </button>
          @for (option of primaries; track option.name) {
            <button type="button" class="h-6 w-6 rounded-full" [title]="option.name" [style.background-color]="option.palette[500]"
              [class.ring-2]="state().primary === option.name" [class.ring-offset-2]="state().primary === option.name" [class.ring-ui-focus]="state().primary === option.name"
              (click)="setPrimary(option.name)"></button>
          }
        </div>

        <p class="mb-2 text-ui-sm font-semibold text-ui-fg-muted">Raio dos cantos</p>
        <div class="mb-4 flex gap-1">
          @for (r of radii; track r) {
            <button type="button" class="flex-1 rounded-control border px-2 py-1 text-ui-sm"
              [class]="state().radius === r ? 'border-ui-primary bg-ui-primary text-ui-on-primary' : 'border-ui-line-strong'" (click)="setRadius(r)">{{ r }}</button>
          }
        </div>

        <p class="mb-2 text-ui-sm font-semibold text-ui-fg-muted">Densidade</p>
        <div class="mb-4 flex gap-1">
          @for (d of densities; track d) {
            <button type="button" class="flex-1 rounded-control border px-2 py-1 text-ui-sm"
              [class]="state().density === d ? 'border-ui-primary bg-ui-primary text-ui-on-primary' : 'border-ui-line-strong'" (click)="setDensity(d)">{{ d }}</button>
          }
        </div>

        <button type="button" class="w-full rounded-control border border-ui-line-strong px-2 py-1 text-ui-sm hover:bg-ui-surface-3" (click)="resetAll()">Restaurar tema padrão</button>
        <!-- Theme editor of the core. It sits inside the panel (closed by default) so the header gains no visible element. -->
        <button smzThemeEditorButton data-testid="theme-editor-toggle" (click)="open.set(false)"
          class="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-control border border-ui-line-strong px-2 py-1 text-ui-sm hover:bg-ui-surface-3">Editor de tema</button>
      </div>
    }
  `,
})
export class ThemeSwitcherComponent {
  private readonly theme = inject(SmzThemeService);
  /** Preset de base do tema. O serviço aplica o preset guardado ao nascer, com o painel fechado. */
  protected readonly presets = inject(DemosThemePresetService);

  protected readonly primaries = PRIMARIES;
  protected readonly radii: Radius[] = ['sharp', 'default', 'round'];
  protected readonly densities: Density[] = ['compact', 'default', 'comfortable'];
  protected readonly open = signal(false);
  protected readonly state = signal<ThemeState>(this.load());

  constructor() {
    this.apply();
  }

  protected toggleDark(): void { this.update({ dark: !this.state().dark }); }
  protected setPrimary(primary: string): void { this.update({ primary }); }
  protected setRadius(radius: Radius): void { this.update({ radius }); }
  protected setDensity(density: Density): void { this.update({ density }); }
  protected resetAll(): void {
    this.presets.select(DEMOS_DEFAULT_PRESET);
    this.update({ ...DEFAULT_STATE });
  }

  private update(patch: Partial<ThemeState>): void {
    this.state.update((current) => ({ ...current, ...patch }));
    this.apply();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state())); }
    catch { /* sem storage */ }
  }

  private apply(): void {
    const { dark, primary, radius, density } = this.state();
    this.theme.setMode(dark ? 'dark' : 'light');

    this.theme.reset();
    const option = PRIMARIES.find((p) => p.name === primary);
    if (option) this.theme.setPrimaryPalette(option.palette, dark);
    for (const [name, value] of Object.entries({ ...RADII[radius], ...DENSITIES[density] })) {
      this.theme.setVariable(name, value);
    }
  }

  private load(): ThemeState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<ThemeState>) } : { ...DEFAULT_STATE };
    }
    catch {
      return { ...DEFAULT_STATE };
    }
  }
}
